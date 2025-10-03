import { Link, NavLink } from "react-router-dom";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";

export default function Header() {
  const linkClasses = ({ isActive }) =>
    "px-3 py-2 rounded " +
    (isActive ? "bg-blue-600 text-white" : "hover:bg-blue-50");

  return (
    <header className="bg-white border-b">
      <div className="max-w-5xl mx-auto p-3 flex items-center justify-between">
        <Link
          to="/"
          className="font-semibold flex item-center gap-1 text-blue-600"
        >
          <PersonOutlineIcon fontSize="small" />
          User Management
        </Link>
        <nav className="flex gap-2">
          <NavLink to="/" className={linkClasses}>
            Users
          </NavLink>
          <NavLink to="/new" className={linkClasses}>
            Add
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
