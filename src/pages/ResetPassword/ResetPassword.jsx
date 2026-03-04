import PageMetaTags from "./../PageMetaTags/PageMetaTags";
import { resetPassword } from "../../services/auth-service";
import { useFormik } from "formik";
import * as yup from "yup";
import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import logo from "../../assets/images/mini-logo.png";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const passwordRegex =
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

  const validationSchema = yup.object({
    email: yup.string().required("email is required").email("invalid email"),
    newPassword: yup
      .string()
      .required("password is required")
      .matches(
        passwordRegex,
        "password should be at least eight characters, at least one upper case English letter, one lower case English letter, one number and one special character",
      ),
  });

  async function handleResetPassword(values) {
    try {
      const response = await resetPassword(values);

      if (response.success) {
        toast.success("Welcome Back!");
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (error) {
      setError(error.message);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: "",
      newPassword: "",
    },
    validationSchema,
    onSubmit: handleResetPassword,
  });

  return (
    <>
      <PageMetaTags title="FreshCart | Reset-Password" />

      <div className="container min-h-screen px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md">
          <div className="p-8">
            <div className="mb-8 text-center">
              <img src={logo} alt="FreshCart" className="mx-auto mb-4 h-12" />
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Reset Your Password
              </h2>
              <p className="text-gray-600">
                Please enter your email and create a new password for your
                account
              </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    className="focus:ring-primary-500 focus:border-primary-500 block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:outline-none"
                    name="email"
                    value={formik.values.email}
                    onChange={(e) => {
                      setError(null);
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.email && formik.errors.email && (
                  <p className="mt-2 text-sm text-red-600">
                    *{formik.errors.email}
                  </p>
                )}
                {error && <p className="mt-2 text-sm text-red-600">*{error}</p>}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    id="password"
                    placeholder="Create a strong password"
                    className="focus:ring-primary-500 focus:border-primary-500 block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:outline-none"
                    name="newPassword"
                    value={formik.values.newPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                </div>
                {formik.touched.newPassword && formik.errors.newPassword && (
                  <p className="mt-2 max-w-md text-sm text-red-600">
                    *{formik.errors.newPassword}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-600 focus:ring-primary-500 flex w-full justify-center rounded-md border border-transparent px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                >
                  Reset Password
                </button>
              </div>

              <div className="text-center">
                <a
                  href="/login"
                  className="text-primary-600 hover:text-primary-500 text-sm"
                >
                  Back to Login
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
