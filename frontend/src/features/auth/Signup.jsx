import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "./authService";
import { Input } from "../../components/forms/Input";
import { Button } from "../../components/common/Button";
import { Eye, EyeOff, FolderKanban } from "lucide-react";

// Schema validation using Zod
const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const Signup = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError("");
    try {
      await authService.signup(data.name, data.email, data.password);
      // Redirect to login with success message
      navigate("/login", {
        state: { message: "Account created successfully! Please log in." },
      });
    } catch (err) {
      setError(
        err.response?.data?.detail || "Signup failed. Please try again."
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
        <h2 className="text-2xl font-bold text-primaryText">Create Account</h2>
        <p className="text-xs text-secondaryText mt-1">
          Scaffold your professional portfolio on AssetFlow
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-error rounded-card text-xs font-semibold">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register("name")}
          disabled={isLoading}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="employee@assetflow.com"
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

        <div className="relative">
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
            disabled={isLoading}
          />
          <button
            type="button"
            className="absolute right-3 top-[38px] text-slate-400 hover:text-slate-600 focus:outline-none"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <Button
          type="submit"
          className="w-full justify-center"
          isLoading={isLoading}
        >
          Sign Up
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-secondaryText">
        Already have an account?{" "}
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
export default Signup;
