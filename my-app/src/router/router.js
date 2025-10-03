import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import UsersList from "../pages/UsersList";
import UserDetails from "../pages/UserDetails";
import NewUser from "../pages/NewUser";

function rot() {
  return <div className="pt-4">Hello</div>;
}
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <UsersList /> },
      { path: "users/:id", element: <UserDetails /> },
      { path: "new", element: <NewUser /> },
    ],
  },
]);
