import { useFormik } from "formik";
import PageMetaTags from "../PageMetaTags/PageMetaTags";
import * as yup from "yup";
import { forgetPassword } from "../../services/auth-service";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { useState } from "react";
import { Link } from "react-router";
import logo from "../../assets/images/mini-logo.png";

export default function ForgetPassword() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const savedEmail = sessionStorage.getItem("forgotEmail") || "";

  const validationSchema = yup.object({
    email: yup.string().required("email is required").email("email is invalid"),
  });

  async function handleForgetPassword(values) {
    try {
      const response = await forgetPassword(values);

      if (response.success) {
        toast.success(response.data.message);

        setTimeout(() => {
          navigate("/reset-code");
        }, 2000);
      }
    } catch (error) {
      setError(error.message);
    }
  }

  const formik = useFormik({
    initialValues: {
      email: savedEmail,
    },
    validationSchema,
    onSubmit: handleForgetPassword,
  });

  return (
    <>
      <PageMetaTags title="FreshCart | Forget-Password" />

      <div className="container px-4 py-25 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md">
          <div className="p-8">
            <div className="mb-8 text-center">
              <img src={logo} alt="FreshCart" className="mx-auto mb-4 h-12" />
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Forgot Password?
              </h2>
              <p className="text-gray-600">
                No worries! Enter your email and we'll send you reset
                instructions.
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
                    placeholder="Enter your email address"
                    className="focus:ring-primary-500 focus:border-primary-500 block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:outline-none"
                    name="email"
                    value={formik.values.email}
                    onChange={(e) => {
                      setError(null);
                      formik.handleChange(e);
                      sessionStorage.setItem("forgotEmail", e.target.value);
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
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-600 focus:ring-primary-500 flex w-full justify-center rounded-md border border-transparent px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                >
                  Send Reset Instructions
                </button>
              </div>

              <div className="text-center">
                <Link
                  to="/login"
                  className="text-primary-600 hover:text-primary-500 text-sm"
                >
                  Back to Login
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
