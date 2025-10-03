import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
  Tooltip,
  IconButton,
} from "@mui/material";
import { Link } from "react-router-dom";
import BusinessIcon from "@mui/icons-material/Business";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { useUsers } from "../context/UsersContext";

export default function UserTable({ users }) {
  const { dispatch } = useUsers();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch({ type: "DELETE_USER", payload: id });
      const saved = JSON.parse(localStorage.getItem("localUsers") || "[]");
      const next = saved.filter((u) => u.id !== id);
      localStorage.setItem("localUsers", JSON.stringify(next));
    }
  };

  return (
    <TableContainer
      component={Paper}
      elevation={4}
      sx={{ borderRadius: 3, overflow: "hidden" }}
    >
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "primary.main" }}>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              <PersonIcon fontSize="small" sx={{ mr: 1 }} /> <b>Name</b>
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              <EmailIcon fontSize="small" sx={{ mr: 1 }} /> <b>Email</b>
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              <BusinessIcon fontSize="small" sx={{ mr: 1 }} /> <b>Company</b>
            </TableCell>
            <TableCell
              sx={{ color: "white", fontWeight: "bold" }}
              align="right"
            >
              <b>Details</b>
            </TableCell>
            <TableCell
              sx={{ color: "white", fontWeight: "bold" }}
              align="right"
            >
              <b>Delete</b>
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((u, index) => (
            <TableRow
              key={u.id}
              hover
              sx={{
                backgroundColor: index % 2 === 0 ? "grey.50" : "white",
                "&:last-child td, &:last-child th": { border: 0 },
              }}
            >
              <TableCell>
                <Typography fontWeight="500">{u.name}</Typography>
              </TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.company?.name || "-"}</TableCell>

              {/* Details column RIGHT aligned (matches header) */}
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                <Button
                  component={Link}
                  to={`/users/${u.id}`}
                  variant="outlined"
                  size="small"
                >
                  Details
                </Button>
              </TableCell>

              {/* Delete column RIGHT aligned (matches header) */}
              <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                <Tooltip title="Delete">
                  <IconButton onClick={() => handleDelete(u.id)}>
                    <DeleteOutlinedIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}

          {users.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                <Typography variant="body2" color="text.secondary">
                  No users found
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
