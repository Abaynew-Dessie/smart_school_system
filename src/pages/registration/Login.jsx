import React from "react";
import LoginForm from "../../features/registration/components/LoginForm/LoginForm";

export const Login = () => {
  const handleLoginSubmit = (credentials) => {
    console.log("User Login Payload:", credentials);
    // Execute backend API login request here
  };

  return <LoginForm onLoginSubmit={handleLoginSubmit} />;
};

export default Login;
