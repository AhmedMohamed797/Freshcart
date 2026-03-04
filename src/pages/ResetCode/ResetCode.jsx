import { useFormik } from "formik";
import PageMetaTags from "../PageMetaTags/PageMetaTags";
import * as yup from "yup";
import { resetCode } from "../../services/auth-service";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import logo from "../../assets/images/mini-logo.png";

export default function ResetCode() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const validationSchema = yup.object({
    code: yup
      .string()
      .required("code is required")
      .matches(/^[0-9]{4,6}$/, "invalid code"),
  });

  async function handleResetCode(values) {
    try {
      const response = await resetCode(values);

      if (response.success) {
        toast.success("Insert a new password");
        setTimeout(() => {
          navigate("/reset-password");
        }, 2000);
      }
    } catch (error) {
      setError(error.message);
    }
  }

  const formik = useFormik({
    initialValues: {
      code: "",
    },
    validationSchema,
    onSubmit: handleResetCode,
  });

  return (
    <>
      <PageMetaTags title="FreshCart | Reset-Code" />

      <div className="container px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md">
          <div className="p-8">
            <div className="mb-8 text-center">
              <img src={logo} alt="FreshCart" className="mx-auto mb-4 h-12" />
              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Enter Reset Code
              </h2>
              <p className="text-gray-600">
                We've sent a verification code to your email address. Please
                enter it below.
              </p>
            </div>

            <form onSubmit={formik.handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="code"
                  className="block text-sm font-medium text-gray-700"
                >
                  Verification Code
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    maxLength={6}
                    id="code"
                    placeholder="Enter 6-digit code"
                    className="focus:ring-primary-500 focus:border-primary-500 block w-full appearance-none rounded-md border border-gray-300 px-3 py-3 text-center text-lg tracking-[0.5em] placeholder-gray-400 shadow-sm focus:outline-none"
                    name="code"
                    value={formik.values.code}
                    onChange={(e) => {
                      setError(null);
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                  />
                </div>

                {formik.touched.code && formik.errors.code && (
                  <p className="mt-2 text-sm text-red-600">
                    *{formik.errors.code}
                  </p>
                )}

                {error && <p className="mt-2 text-sm text-red-600">*{error}</p>}
              </div>

              <div>
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-600 focus:ring-primary-500 flex w-full justify-center rounded-md border border-transparent px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors duration-200 focus:ring-2 focus:ring-offset-2 focus:outline-none"
                >
                  Verify Code
                </button>
              </div>

              <div className="space-y-2 text-center">
                <p className="text-sm text-gray-600">
                  Didn't receive the code?
                </p>
                <Link
                  to="/forget-password"
                  className="text-primary-600 hover:text-primary-500 text-sm"
                >
                  Resend Code
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
