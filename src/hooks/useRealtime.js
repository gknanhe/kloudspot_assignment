import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createSocket } from "../services/socket";
import { matchesSite, normalizeAlert } from "../lib/alerts";
import { addAlert } from "../redux/features/alerts/alertsSlice";
import { setLiveOccupancy } from "../redux/features/overview/overviewSlice";
import { expireSession } from "../services/session";




export default function useRealtime() {

    const dispatch = useDispatch();
    const token = useSelector((state)=> state.auth.token);
const site = useSelector((state) =>
    state.sites.items.find((x) => x.siteId === state.sites.selectedSiteId)
  );
    // keep the latest site in a ref so changing site doesn't reconnect the socket
  const siteRef = useRef(site);
  siteRef.current = site;

  useEffect(() => {
    if(!token ) return;

    const socket = createSocket(token);

    socket.on("connect", () => console.log("socket connected", socket.id));
    socket.on("connect_error", (err) => {
      const message = `${err.message || ""} ${err.data?.message || ""}`;
      if (/token.*(?:invalid|expired)|(?:invalid|expired).*token|jwt.*expired/i.test(message)) {
        expireSession();
        return;
      }
      console.error("socket connect error", err.message || err);
    });

    socket.on("alert", (payload) => {
      if (!matchesSite(payload, siteRef.current?.siteId)) return;
      dispatch(addAlert(normalizeAlert(payload, siteRef.current)));
    });

    socket.on("live_occupancy",(payload)=>{
        if (!matchesSite(payload, siteRef.current?.siteId)) return;
        if (
          typeof payload.siteOccupancy === "number" ||
          (typeof payload.genderCount?.male === "number" &&
            typeof payload.genderCount?.female === "number")
        ) {
          dispatch(setLiveOccupancy({
            siteOccupancy: payload.siteOccupancy,
            genderCount: payload.genderCount,
          }));
        }
    })


    return () => socket.disconnect();
  },[token, dispatch]);

}
