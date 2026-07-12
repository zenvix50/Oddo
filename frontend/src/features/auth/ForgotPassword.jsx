import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "./authService";
import { Input } from "../../components/forms/Input";
import { Button } from "../../components/common/Button";
import { FolderKanban } from "lucide-react";

const emailSchema = z.object({
  email: z.string().email("Invalid email address"),
});

const resetSchema = z
  .object({
    token: z.string().min(1, "Reset token is required"),
    newPassword: z.string().min(6, "Password must be at least 6 characters"),
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1); // 1 = request reset token, 2 = execute reset password
  const [resetToken, setResetToken] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Email form resolver
  const emailForm = useForm({
    resolver: zodResolver(emailSchema),
  });

  // Password reset form resolver
  const resetForm = useForm({
    resolver: zodResolver(resetSchema),
  });

  const onRequestToken = async (data) => {
    setIsLoading(true);
    setError("");
    setMessage("");
    try {
      const response = await authService.forgotPassword(data.email);
      setResetToken(response.reset_token);
      setMessage("Recovery token generated! Copy the token below to reset your password.");
      setStage(2);
      // Auto-populate the token in stage 2 form
      resetForm.setValue("token", response.reset_token);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Could not generate recovery token. Email may not exist."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const onResetPassword = async (data) => {
    setIsLoading(true);
    setError("");
    setMessage("");
    try {
      await authService.resetPassword(data.token, data.newPassword);
      // Navigate to login with success message
      navigate("/login", {
        state: { message: "Password reset successfully! Please log in with your new credentials." },
      });
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to reset password. Token may be expired or invalid."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-card shadow-subtle border border-customBorder">
      <div className="flex flex-col items-center mb-6">
        <div className="p-3 bg-blue-50 text-primaryAccent rounded-card mb-3">
          <FolderKanban className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-primaryText">Reset Password</h2>
        <p className="text-xs text-secondaryText mt-1">
          Recover your AssetFlow user account credentials
        </p>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 text-primaryAccent rounded-card text-xs font-semibold break-all">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-error rounded-card text-xs font-semibold">
          {error}
        </div>
      )}

      {stage === 1 ? (
        <form onSubmit={emailForm.handleSubmit(onRequestToken)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@assetflow.com"
            error={emailForm.formState.errors.email?.message}
            {...emailForm.register("email")}
            disabled={isLoading}
          />

          <Button
            type="submit"
            className="w-full justify-center"
            isLoading={isLoading}
          >
            Request Reset Token
          </Button>
        </form>
      ) : (
        <form onSubmit={resetForm.handleSubmit(onResetPassword)} className="space-y-4">
          {/* Display token box */}
          <div className="p-3 bg-slate-50 border border-customBorder rounded-card text-xs text-secondaryText mb-2">
            <span className="font-bold text-primaryText block mb-1">Reset Token (Generated):</span>
            <code className="break-all select-all font-mono font-bold block">{resetToken}</code>
          </div>

          <Input
            label="Reset Token"
            error={resetForm.formState.errors.token?.message}
            {...resetForm.register("token")}
            disabled={true} // prefilled and locked
          />

          <Input
            label="New Password"
            type="password"
            placeholder="••••••••"
            error={resetForm.formState.errors.newPassword?.message}
            {...resetForm.register("newPassword")}
            disabled={isLoading}
          />

          <Input
            label="Confirm New Password"
            type="password"
            placeholder="••••••••"
            error={resetForm.formState.errors.confirmNewPassword?.message}
            {...resetForm.register("confirmNewPassword")}
            disabled={isLoading}
          />

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              className="w-1/2 justify-center"
              onClick={() => setStage(1)}
              disabled={isLoading}
            >
              Back
            </Button>
            <Button
              type="submit"
              className="w-1/2 justify-center"
              isLoading={isLoading}
            >
              Reset Password
            </Button>
          </div>
        </form>
      )}

      <div className="mt-6 text-center text-xs text-secondaryText">
        Remember your password?{" "}
        <Link
          to="/login"
          className="font-medium text-primaryAccent hover:underline"
        >
          Log In
        </Link>
      </div>
    </div>
  );
};
export default ForgotPassword;
