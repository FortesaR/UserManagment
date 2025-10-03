import { useForm } from "react-hook-form";
import { useUsers } from "../context/UsersContext";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Divider,
  TextField,
  Button,
  Stack,
  LinearProgress,
  InputAdornment,
} from "@mui/material";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";

const schema = z.object({
  name: z
    .string()
    .trim()
    .min(3, { message: "Name must be at least 3 characters" })
    .max(50, { message: "Name must be 50 characters or fewer" }),
  email: z.string().trim().email("Invalid email address"),
  company: z.string().trim().optional(),
});

export default function NewUser() {
  const { dispatch } = useUsers();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", company: "" },
    mode: "onBlur",
  });

  function onSubmit(values) {
    const now = Date.now();
    const newUser = {
      id: -now,
      createdAt: now,
      name: values.name.trim(),
      email: values.email.trim(),
      company: { name: (values.company || "").trim() },
      username: "",
      phone: "",
      website: "",
      address: {},
    };

    dispatch({ type: "ADD_USERS", payload: newUser });
    navigate("/");
  }

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <Card variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
          {isSubmitting && <LinearProgress />}

          <CardHeader
            title="Add new user"
            subheader="Name and email are required. Company is optional."
            sx={{ pb: 0 }}
          />
          <Divider />

          <CardContent>
            <Stack spacing={2.5}>
              <TextField
                label="Full name"
                placeholder="e.g. Alex Johnson"
                fullWidth
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Email"
                type="email"
                placeholder="e.g. alex@example.com"
                fullWidth
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                label="Company (optional)"
                placeholder="e.g. Acme Inc."
                fullWidth
                {...register("company")}
                error={!!errors.company}
                helperText={errors.company?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BusinessOutlinedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>
          </CardContent>

          <CardActions sx={{ px: 3, pb: 3 }}>
            <Button
              type="submit"
              variant="contained"
              disableElevation
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving…" : "Save"}
            </Button>
            <Button variant="outlined" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Box sx={{ flexGrow: 1 }} />
            <Button variant="text" size="small" onClick={() => reset()}>
              Reset
            </Button>
          </CardActions>
        </Card>
      </Box>
    </Box>
  );
}
