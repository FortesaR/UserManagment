import { useParams } from "react-router-dom";
import { useUsers } from "../context/UsersContext";
import { useEffect, useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Stack,
  Divider,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import BusinessIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";
import { Link as RouterLink } from "react-router-dom";
export default function UserDetails() {
  const { id } = useParams();
  const { state, dispatch } = useUsers();
  const [u, setU] = useState(() =>
    state.users.find((x) => String(x.id) === id)
  );

  useEffect(() => {
    async function loadf() {
      if (!u) {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        const data = await res.json();
        setU(data);
        if (!state.users.some((x) => x.id === data.id)) {
          dispatch({ type: "ADD_USER", payload: [data, ...state.users] });
        }
      }
    }
    loadf();
  }, [id]);
  if (!u) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: "center" }}>
        <CircularProgress />
        <Typography variant="body1" sx={{ mt: 2 }}>
          Loading the user
        </Typography>
      </Container>
    );
  }
  const addr = u.address || {};
  const comp = u.company || {};
  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Card elevation={6} sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack spacing={2}>
            <Button
              component={RouterLink}
              to="/"
              variant="contained"
              color="primary"
              size="small"
              sx={{ alignSelf: "flex-start" }}
            >
              Back to list
            </Button>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              {u.name}
            </Typography>
            <Divider />

            <Stack spacing={1} sx={{ mt: 2 }}>
              <Typography>
                <EmailIcon fontSize="small" sx={{ mr: 1, color: "gray" }} />
                {u.email}
              </Typography>
              <Typography>
                <PhoneIcon fontSize="small" sx={{ mr: 1, color: "gray" }} />
                {u.phone || "-"}
              </Typography>
              <Typography>
                <LanguageIcon fontSize="small" sx={{ mr: 1, color: "gray" }} />
                {u.website || "-"}
              </Typography>
              <Typography>
                <BusinessIcon fontSize="small" sx={{ mr: 1, color: "gray" }} />
                {comp.name || "-"}
              </Typography>
              <Typography>
                <HomeIcon fontSize="small" sx={{ mr: 1, color: "gray" }} />
                {[addr.street, addr.suite, addr.city, addr.zipcode]
                  .filter(Boolean)
                  .join(", ") || "-"}
              </Typography>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
