import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../features/login";
import { useFormik } from "formik";
import * as Yup from "yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router";
import type { AppDispatch } from "../store/store";

const Login = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values, { resetForm }) => {
      dispatch(loginUser(values));
      resetForm();
      navigate("/layout");
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#e9eded] to-[#d0dce8] dark:from-[#060a13] dark:to-[#0f172a] transition-colors duration-300">
      <div className="w-full max-w-md px-4">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1 text-3xl font-black">
            <span className="text-gray-900 dark:text-white">Linked</span>
            <span className="bg-blue-600 text-white px-2 rounded-md text-2xl font-black">in</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Sign in to your account</p>
        </div>

        <form
          onSubmit={formik.handleSubmit}
          className="bg-white dark:bg-[#0f172a] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-8 space-y-4 transition-colors duration-300"
        >
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
              Email
            </label>
            <input
              name="email"
              placeholder="you@example.com"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className="w-full border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-500 p-2.5 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-600 transition"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.password}
                className="w-full border border-gray-300 dark:border-gray-600 dark:bg-[#1e293b] dark:text-white dark:placeholder-gray-500 p-2.5 pr-10 rounded-lg outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-600 transition"
              />
              <div
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 cursor-pointer text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
              >
                {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
              </div>
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.password}</p>
            )}
          </div>

          {/* Forgot password */}
          <div className="text-right">
            <span
              onClick={() => navigate("/forgot-password")}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Forgot password?
            </span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition duration-200"
          >
            Sign In
          </button>

          {/* Register link */}
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
            >
              Register
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;