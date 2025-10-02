import { Link } from "react-router-dom";
import * as ROUTER from "../const/routes";
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-4 py-2 border-b border-gray-900">
      <Link to={ROUTER.HOME}>Home</Link>
      <Link to={ROUTER.CREATE}>Create</Link>
      <Link to={ROUTER.READ}>Read</Link>
    </nav>
  );
}
