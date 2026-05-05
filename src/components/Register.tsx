import React from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../features/register";
import { useFormik } from "formik";
import * as Yup from "yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useNavigate } from "react-router";

const Register = () => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      role: "",
    },

    validationSchema: Yup.object({
      fullName: Yup.string()
        .required("Full name is required"),

      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),

      phoneNumber: Yup.string()
        .required("Phone number is required"),

      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

      role: Yup.string()
        .oneOf(["Candidate", "Organization", "Admin"], "Select valid role")
        .required("Role is required"),
    }),

    onSubmit: (values, { resetForm }) => {
      dispatch(registerUser(values));
      resetForm();
      navigate("/login");
    },
  });

  return (
    <div className="min-h-screen bg-[#E9EDED] flex items-center justify-center">
      <form onSubmit={formik.handleSubmit} className="space-y-3 w-80 bg-white p-6 rounded-lg shadow-md">


        <input
          name="fullName"
          placeholder="Full Name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.fullName}
          className="w-full border p-2 rounded-lg shadow-md"
        />
        {formik.touched.fullName && formik.errors.fullName && (
          <p className="text-red-500 text-sm">{formik.errors.fullName}</p>
        )}

        <input
          name="phoneNumber"
          placeholder="Phone Number"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.phoneNumber}
          className="w-full border p-2 rounded-lg shadow-md"
        />
        {formik.touched.phoneNumber && formik.errors.phoneNumber && (
          <p className="text-red-500 text-sm">{formik.errors.phoneNumber}</p>
        )}

        <input
          name="email"
          placeholder="Email"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.email}
          className="w-full border p-2 rounded-lg shadow-md"
        />
        {formik.touched.email && formik.errors.email && (
          <p className="text-red-500 text-sm">{formik.errors.email}</p>
        )}


        <div className="relative">
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Password"
    onChange={formik.handleChange}
    onBlur={formik.handleBlur}
    value={formik.values.password}
    className="w-full border p-2 pr-10 rounded-lg shadow-md"
  />

  <div
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-2 top-2 cursor-pointer text-gray-600"
  >
    {showPassword ? <VisibilityOff /> : <Visibility />}
  </div>
</div>
        {formik.touched.password && formik.errors.password && (
          <p className="text-red-500 text-sm">{formik.errors.password}</p>
        )}


        <select
          name="role"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          value={formik.values.role}
          className="w-full border p-2 rounded-lg shadow-md"
        >
          <option value="">Select Role</option>
          <option value="Candidate">Candidate</option>
          <option value="Organization">Organization</option>
          <option value="Admin">Admin</option>
        </select>
        {formik.touched.role && formik.errors.role && (
          <p className="text-red-500 text-sm">{formik.errors.role}</p>
        )}

        <button type="submit" className="bg-blue-500 text-white w-full p-2 rounded-lg shadow-md">
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;