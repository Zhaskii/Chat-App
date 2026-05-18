"use client";

import { Formik, Form } from "formik";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Stack,
  Link as MuiLink,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { RegisterSchema } from "../validation-schema/register.user.schema";
import { useRegisterMutation } from "../hooks/use-auth";
import { getErrorMessage } from "../lib/get-error-message";
import { zodValidate } from "../lib/zod-formik";
import type { RegisterRequest } from "../types/auth.types";

interface RegisterFormValues extends RegisterRequest {
  confirmPassword: string;
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "2px",
    fontSize: "0.875rem",
    "&:hover fieldset": { borderColor: "#1C5E20" },
    "&.Mui-focused fieldset": { borderColor: "#1C5E20", borderWidth: "1.5px" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1C5E20" },
};

export default function Register() {
  const navigate = useNavigate();
  const registerMutation = useRegisterMutation();

  const handleRegister = (values: RegisterFormValues) => {
    const { confirmPassword: _, ...payload } = values;
    registerMutation.mutate(payload, {
      onSuccess: () => {
        toast.success("Account created successfully!");
        navigate("/login");
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, "Registration failed"));
      },
    });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        bgcolor: "#f4f5f7",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "460px",
          border: "1px solid #e2e4e8",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        {/* Accent strip */}
        <div className="h-[3px] bg-[#1C5E20] w-full" />

        <div className="px-8 py-9">
          {/* Header */}
          <div className="text-center mb-7">
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "1.1rem",
                color: "#111",
                letterSpacing: "-0.2px",
              }}
            >
              Create Account
            </Typography>
            <Typography sx={{ fontSize: "0.78rem", color: "#999", mt: 0.4 }}>
              Join the real-time chat platform
            </Typography>
          </div>

          <div className="h-px bg-neutral-100 mb-7" />

          {/* Form */}
          <Formik
            initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validate={zodValidate(RegisterSchema)}
            onSubmit={handleRegister}
          >
            {({ values, errors, touched, handleChange, handleBlur }) => (
              <Form>
                <Stack spacing={3}>
                  {/* Name row */}
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      fullWidth
                      label="First Name"
                      name="firstName"
                      variant="outlined"
                      size="small"
                      value={values.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.firstName && Boolean(errors.firstName)}
                      helperText={touched.firstName && errors.firstName}
                      sx={fieldSx}
                    />
                    <TextField
                      fullWidth
                      label="Last Name"
                      name="lastName"
                      variant="outlined"
                      size="small"
                      value={values.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.lastName && Boolean(errors.lastName)}
                      helperText={touched.lastName && errors.lastName}
                      sx={fieldSx}
                    />
                  </Stack>

                  {/* Email */}
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    variant="outlined"
                    size="small"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email && errors.email}
                    sx={fieldSx}
                  />

                  {/* Password row */}
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      fullWidth
                      label="Password"
                      name="password"
                      type="password"
                      variant="outlined"
                      size="small"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.password && Boolean(errors.password)}
                      helperText={touched.password && errors.password}
                      sx={fieldSx}
                    />
                    <TextField
                      fullWidth
                      label="Confirm"
                      name="confirmPassword"
                      type="password"
                      variant="outlined"
                      size="small"
                      value={values.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={
                        touched.confirmPassword &&
                        Boolean(errors.confirmPassword)
                      }
                      helperText={
                        touched.confirmPassword && errors.confirmPassword
                      }
                      sx={fieldSx}
                    />
                  </Stack>

                  {/* Submit */}
                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    disabled={registerMutation.isPending}
                    sx={{
                      mt: 0.5,
                      bgcolor: "#1C5E20",
                      py: 1.2,
                      borderRadius: "2px",
                      fontWeight: 700,
                      fontSize: "0.72rem",
                      letterSpacing: "0.12em",
                      boxShadow: "none",
                      "&:hover": {
                        bgcolor: "#155218",
                        boxShadow: "0 4px 14px rgba(28,94,32,0.22)",
                      },
                      "&:disabled": { bgcolor: "#a8c8aa", color: "white" },
                      transition: "all 0.2s ease",
                    }}
                  >
                    {registerMutation.isPending
                      ? "Creating…"
                      : "Create Account"}
                  </Button>

                  {/* Login link */}
                  <div className="text-center">
                    <Typography sx={{ fontSize: "0.76rem", color: "#999" }}>
                      Already have an account?{" "}
                      <MuiLink
                        component={Link}
                        to="/login"
                        sx={{
                          color: "#1C5E20",
                          fontWeight: 700,
                          textDecoration: "none",
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        Sign in
                      </MuiLink>
                    </Typography>
                  </div>
                </Stack>
              </Form>
            )}
          </Formik>
        </div>

        {/* Footer strip */}
        <div className="bg-neutral-50 border-t border-neutral-100 py-3 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#1C5E20] opacity-60" />
          <span
            className="text-neutral-400 font-medium tracking-[0.18em] uppercase"
            style={{ fontSize: "0.42rem" }}
          >
            Secure · Encrypted · Protected
          </span>
        </div>
      </Paper>
    </Box>
  );
}
