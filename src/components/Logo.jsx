// Logo served from public/logo.svg (change the filename if yours is different)
export default function Logo({ className = "h-10" }) {
  return <img src="/logo.svg" alt="kloudspot" className={`w-auto ${className}`} />;
}