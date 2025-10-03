import { use } from "react";
import { Link } from "react-router-dom";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useUsers } from "../context/UsersContext";

export default function UserCard({ u }) {
  const { dispatch } = useUsers();

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this user?"))
      dispatch({ type: "DELETE_USER", payload: u.id });
    const saved = JSON.parse(localStorage.getItem("localUsers") || "[]");
    const next = saved.filter((user) => user.id !== u.id);
    localStorage.setItem("localUsers", JSON.stringify(next));
  };

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow">
      <div className="font-medium"> {u.name} </div>
      <div className="text-sm text-gray-600">{u.email}</div>
      <div className="text-sm">{u.company?.name || "-"}</div>
      <Link
        to={`/users/${u.id}`}
        className="text-blue-600 text-sm mt-2 inline-block"
      >
        Details{" "}
      </Link>
      <button
        onClick={handleDelete}
        className="text-red-600 text-sm mt-2 inline-block"
      >
        <DeleteOutlineIcon fontSize="small" sx={{ mr: 0.5 }} />
        Delete
      </button>
    </div>
  );
}
