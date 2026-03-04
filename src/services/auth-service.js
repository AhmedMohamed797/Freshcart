import { apiClient } from "./api-client";

//* Signup
export async function sendDataToSignup(values) {
  const options = {
    method: "POST",
    url: `/auth/signup`,
    data: {
      name: values.name,
      email: values.email,
      password: values.password,
      rePassword: values.rePassword,
      phone: values.phone,
    },
  };
  const response = await apiClient.request(options);
  return response;
}

//? Login
export async function sendDataToLogin(values) {
  const options = {
    method: "POST",
    url: `/auth/signin`,
    data: {
      email: values.email,
      password: values.password,
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//^ Forget Password
export async function forgetPassword(values) {
  const options = {
    url: "/auth/forgotPasswords",
    method: "POST",
    data: {
      email: values.email,
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//~ Verify reset code
export async function resetCode(values) {
  const options = {
    url: "/auth/verifyResetCode",
    method: "POST",
    data: {
      resetCode: String(values.code),
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//& Reset Password
export async function resetPassword(values) {
  const options = {
    url: "/auth/resetPassword",
    method: "PUT",
    data: {
      email: values.email,
      newPassword: values.newPassword,
    },
  };

  const response = await apiClient.request(options);
  return response;
}

//* Verify Token
export async function verifyToken() {
  const options = {
    method: "GET",
    url: "/auth/verifyToken",
  };

  const response = await apiClient.request(options);
  return response;
}
