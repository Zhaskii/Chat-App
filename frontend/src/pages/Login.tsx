"use client";
import { Formik, Form } from "formik";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Link as MuiLink,
  Avatar,
} from "@mui/material";
import { LockOutlined as LockIcon } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LoginSchema } from "../validation-schema/login.user.schema";
import { useLoginMutation } from "../hooks/use-auth";
import { getErrorMessage } from "../lib/get-error-message";
import { zodValidate } from "../lib/zod-formik";
import type { LoginRequest } from "../types/auth.types";

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "2px",
    fontSize: "0.875rem",
    "&:hover fieldset": { borderColor: "#1C5E20" },
    "&.Mui-focused fieldset": { borderColor: "#1C5E20", borderWidth: "1.5px" },
  },
  "& .MuiInputLabel-root.Mui-focused": { color: "#1C5E20" },
};

export default function Login() {
  const navigate = useNavigate();
  const loginMutation = useLoginMutation();

  const handleLogin = (values: LoginRequest) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        toast.success("Welcome back!");
        navigate("/");
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, "Login failed"));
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
          maxWidth: "400px",
          border: "1px solid #e2e4e8",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        {/* Green accent strip */}
        <div className="h-[3px] bg-[#1C5E20] w-full" />

        <div className="px-8 py-9">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-7 gap-2.5">
            <Avatar
              sx={{
                bgcolor: "#1C5E20",
                width: 40,
                height: 40,
                boxShadow: "0 2px 12px rgba(28,94,32,0.25)",
              }}
            >
              <LockIcon sx={{ fontSize: 18 }} />
            </Avatar>
            <div>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  color: "#111",
                  letterSpacing: "-0.2px",
                }}
              >
                Sign In
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: "#999", mt: 0.3 }}>
                Enter your credentials to access the terminal
              </Typography>
            </div>
          </div>

          <div className="h-px bg-neutral-100 mb-7" />

          {/* Form */}
          <Formik
            initialValues={{ email: "", password: "" }}
            validate={zodValidate(LoginSchema)}
            onSubmit={handleLogin}
          >
            {({ values, errors, touched, handleChange, handleBlur }) => (
              <Form>
                <div className="flex flex-col gap-4">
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

                  <Box>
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
                  </Box>

                  <Button
                    fullWidth
                    type="submit"
                    variant="contained"
                    disabled={loginMutation.isPending}
                    sx={{
                      mt: 1,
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
                    {loginMutation.isPending ? "Verifying…" : "Sign In"}
                  </Button>

                  <div className="text-center">
                    <Typography sx={{ fontSize: "0.76rem", color: "#999" }}>
                      New to the platform?{" "}
                      <MuiLink
                        component={Link}
                        to="/register"
                        sx={{
                          color: "#1C5E20",
                          fontWeight: 700,
                          textDecoration: "none",
                          "&:hover": { textDecoration: "underline" },
                        }}
                      >
                        Create account
                      </MuiLink>
                    </Typography>
                  </div>
                </div>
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
