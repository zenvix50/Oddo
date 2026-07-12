import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../store/AuthContext";
import { authService } from "./authService";
import { Input } from "../../components/forms/Input";
import { Button } from "../../components/common/Button";
import { Eye, EyeOff, FolderKanban } from "lucide-react";

// Validation schema
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Success redirect message (e.g. from signup page)
  const successMessage = location.state?.message || "";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError("");
    try {
      const response = await authService.login(data.email, data.password);
      login(response.access_token, response.user);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.detail || "Invalid email or password. Please try again."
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
        <h2 className="text-2xl font-bold text-primaryText">AssetFlow</h2>
        <p className="text-xs text-secondaryText mt-1">
          Sign in to access your enterprise dashboard
        </p>
      </div>

      {successMessage && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-success rounded-card text-xs font-semibold">
          {successMessage}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-error rounded-card text-xs font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="admin@assetflow.com"
          error={errors.email?.message}
          {...register("email")}
          disabled={isLoading}
        />

        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
            disabled={isLoading}
          />
          <button
            type="button"
            className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <div className="flex items-center justify-end text-xs">
          <Link
            to="/forgot-password"
            className="font-medium text-primaryAccent hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full justify-center"
          isLoading={isLoading}
        >
          Sign In
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-secondaryText">
        Don't have an account?{" "}
        <Link
          to="/signup"
          className="font-medium text-primaryAccent hover:underline"
        >
          Create account
        </Link>
      </div>
    </div>
  );
};
export default Login;
