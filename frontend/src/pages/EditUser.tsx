import { useState } from "react";
import { Formik, Form } from "formik";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Avatar,
  CircularProgress,
  Divider,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DeleteDialogBox from "./DeleteDialogBox";
import { clearAuth, getStoredUser } from "../lib/auth";
import { disconnectSocket } from "../lib/socket";
import { getErrorMessage } from "../lib/get-error-message";
import { zodValidate } from "../lib/zod-formik";
import {
  UpdateUserSchema,
  type UpdateUserFormValues,
} from "../validation-schema/update-user.schema";
import {
  useDeleteUserMutation,
  useUpdateUserMutation,
  useUserQuery,
} from "../hooks/use-users";

/* ─── Inline styles ───────────────────────────────────────────────── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display&display=swap');

  .eu-root {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f7f6f3;
    padding: 24px;
    font-family: 'DM Sans', sans-serif;
  }

  .eu-card {
    width: 100%;
    max-width: 440px;
    background: #ffffff;
    border-radius: 20px;
    padding: 40px 36px 36px;
    box-shadow: 0 1px 3px rgba(0,0,0,.06), 0 8px 32px rgba(0,0,0,.06);
    animation: eu-rise .45s cubic-bezier(.22,.61,.36,1) both;
  }

  @keyframes eu-rise {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Header ── */
  .eu-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 32px;
  }

  .eu-avatar {
    width: 64px;
    height: 64px;
    border-radius: 18px;
    background: linear-gradient(135deg, #1C5E20 0%, #2e7d32 100%);
    color: #fff;
    font-family: 'DM Serif Display', serif;
    font-size: 1.6rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    box-shadow: 0 4px 16px rgba(28,94,32,.25);
  }

  .eu-title {
    font-family: 'DM Serif Display', serif;
    font-size: 1.65rem;
    color: #161613;
    line-height: 1.15;
    margin: 0 0 4px;
  }

  .eu-subtitle {
    font-size: 0.83rem;
    color: #8a8a82;
    margin: 0;
    letter-spacing: .01em;
  }

  /* ── Fields ── */
  .eu-fields {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .eu-field-group {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .eu-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .eu-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #6b6b64;
  }

  .eu-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.92rem;
    color: #161613;
    background: #f7f6f3;
    border: 1.5px solid transparent;
    border-radius: 10px;
    padding: 10px 13px;
    outline: none;
    transition: border-color .18s, background .18s, box-shadow .18s;
    width: 100%;
    box-sizing: border-box;
  }

  .eu-input:focus {
    background: #fff;
    border-color: #1C5E20;
    box-shadow: 0 0 0 3px rgba(28,94,32,.10);
  }

  .eu-input.error {
    border-color: #d32f2f;
    background: #fff8f8;
  }

  .eu-error-msg {
    font-size: 0.73rem;
    color: #d32f2f;
    margin: 0;
  }

  /* ── Actions ── */
  .eu-actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 24px;
  }

  .eu-btn-primary {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.88rem;
    font-weight: 600;
    letter-spacing: .02em;
    color: #fff;
    background: #1C5E20;
    border: none;
    border-radius: 10px;
    padding: 13px;
    cursor: pointer;
    transition: background .18s, transform .12s, box-shadow .18s;
    width: 100%;
  }

  .eu-btn-primary:hover:not(:disabled) {
    background: #144317;
    box-shadow: 0 4px 16px rgba(28,94,32,.22);
    transform: translateY(-1px);
  }

  .eu-btn-primary:active:not(:disabled) {
    transform: translateY(0);
  }

  .eu-btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .eu-btn-ghost {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    color: #8a8a82;
    background: none;
    border: none;
    padding: 8px;
    cursor: pointer;
    transition: color .15s;
  }

  .eu-btn-ghost:hover { color: #4a4a42; }

  /* ── Divider ── */
  .eu-divider {
    height: 1px;
    background: #ebebE6;
    margin: 28px 0;
  }

  /* ── Danger zone ── */
  .eu-danger-label {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: #c62828;
    margin: 0 0 6px;
  }

  .eu-danger-text {
    font-size: 0.82rem;
    color: #8a8a82;
    margin: 0 0 14px;
    line-height: 1.5;
  }

  .eu-btn-danger {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: .01em;
    color: #c62828;
    background: none;
    border: 1.5px solid #f5c6c6;
    border-radius: 10px;
    padding: 11px;
    cursor: pointer;
    transition: background .18s, border-color .18s;
    width: 100%;
  }

  .eu-btn-danger:hover {
    background: #fff5f5;
    border-color: #c62828;
  }

  /* ── Loader / Error states ── */
  .eu-state-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 16px;
    background: #f7f6f3;
    font-family: 'DM Sans', sans-serif;
  }
`;

/* ─── Tiny field component ─────────────────────────────────────────── */
function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  touched,
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur: React.FocusEventHandler<HTMLInputElement>;
  error?: string;
  touched?: boolean;
}) {
  const showError = touched && Boolean(error);
  return (
    <div className="eu-field">
      <label className="eu-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`eu-input${showError ? " error" : ""}`}
        autoComplete="off"
      />
      {showError && <p className="eu-error-msg">{error}</p>}
    </div>
  );
}

/* ─── Main component ───────────────────────────────────────────────── */
export default function EditUser() {
  const navigate = useNavigate();
  const storedUser = getStoredUser();
  const userId = storedUser?.id;
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: user, isLoading, isError } = useUserQuery(userId);
  const updateUserMutation = useUpdateUserMutation(userId ?? "");
  const deleteUserMutation = useDeleteUserMutation(userId ?? "");

  const handleUpdate = (values: UpdateUserFormValues) => {
    if (!userId) return;
    updateUserMutation.mutate(values, {
      onSuccess: () => {
        toast.success("Profile updated successfully!");
        navigate("/");
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, "Failed to update profile"));
      },
    });
  };

  const handleDeleteConfirm = () => {
    if (!userId) return;
    deleteUserMutation.mutate(undefined, {
      onSuccess: () => {
        clearAuth();
        disconnectSocket();
        toast.success("Account deleted successfully");
        navigate("/login");
      },
      onError: (error) => {
        toast.error(getErrorMessage(error, "Failed to delete account"));
      },
    });
  };

  if (!userId) {
    navigate("/login");
    return null;
  }

  if (isLoading) {
    return (
      <>
        <style>{styles}</style>
        <div className="eu-state-screen">
          <CircularProgress sx={{ color: "#1C5E20" }} size={28} />
        </div>
      </>
    );
  }

  if (isError || !user) {
    return (
      <>
        <style>{styles}</style>
        <div className="eu-state-screen">
          <Typography
            color="error"
            sx={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Failed to load profile
          </Typography>
          <button className="eu-btn-ghost" onClick={() => navigate("/")}>
            ← Back to chat
          </button>
        </div>
      </>
    );
  }

  const displayName = `${user.firstName} ${user.lastName}`.trim();
  const initials =
    [user.firstName?.[0], user.lastName?.[0]]
      .filter(Boolean)
      .join("")
      .toUpperCase() || "?";

  return (
    <>
      <style>{styles}</style>
      <div className="eu-root">
        <div className="eu-card">
          {/* Header */}
          <div className="eu-header">
            <div className="eu-avatar">{initials}</div>
            <h1 className="eu-title">Account Settings</h1>
            <p className="eu-subtitle">Update your profile information</p>
          </div>

          {/* Form */}
          <Formik
            enableReinitialize
            initialValues={{
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
            }}
            validate={zodValidate(UpdateUserSchema)}
            onSubmit={handleUpdate}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              isSubmitting,
            }) => (
              <Form>
                <div className="eu-fields">
                  <div className="eu-field-group">
                    <Field
                      label="First Name"
                      name="firstName"
                      value={values.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.firstName}
                      touched={touched.firstName}
                    />
                    <Field
                      label="Last Name"
                      name="lastName"
                      value={values.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.lastName}
                      touched={touched.lastName}
                    />
                  </div>

                  <Field
                    label="Email Address"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.email}
                    touched={touched.email}
                  />
                </div>

                <div className="eu-actions">
                  <button
                    type="submit"
                    className="eu-btn-primary"
                    disabled={isSubmitting || updateUserMutation.isPending}
                  >
                    {updateUserMutation.isPending ? "Saving…" : "Save Changes"}
                  </button>
                  <button
                    type="button"
                    className="eu-btn-ghost"
                    onClick={() => navigate("/")}
                  >
                    Cancel and go back
                  </button>
                </div>
              </Form>
            )}
          </Formik>

          {/* Danger zone */}
          <div className="eu-divider" />
          <p className="eu-danger-label">Danger zone</p>
          <p className="eu-danger-text">
            Permanently delete your account and all associated data.
          </p>
          <button className="eu-btn-danger" onClick={() => setDeleteOpen(true)}>
            Delete account
          </button>
        </div>
      </div>

      <DeleteDialogBox
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        loading={deleteUserMutation.isPending}
        title="Delete account"
        description="This will permanently delete your account. You will be logged out and cannot recover your profile. Are you sure?"
      />
    </>
  );
}
