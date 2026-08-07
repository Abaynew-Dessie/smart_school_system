import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Shield,
  Zap,
  LineChart,
  HelpCircle,
  ArrowRight,
  LogIn,
} from "lucide-react";
import { SchoolLogo } from "../../../../components/common/SchoolLogo/SchoolLogo";
import styles from "./LoginForm.module.css";
import { getUTCYear } from "../../../../utils/dateTime";

export const LoginForm = ({ onLoginSubmit }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email address and password.");
      return;
    }
    setError("");
    if (onLoginSubmit) {
      onLoginSubmit({ email, password, rememberMe });
    }
  };

  return (
    <div className={styles.loginWrapper}>
      {/* Left Brand Panel with Image Background & Smart Blue Gradient */}
      <div className={styles.leftBanner}>
        <div className={styles.bannerOverlay}>
          {/* Brand Header */}
          <div className={styles.brandHeader}>
            <div className={styles.logoBadge}>
              <SchoolLogo size={30} />
            </div>
            <div>
              <h1 className={styles.schoolTitle}>Smart High School</h1>
              <p className={styles.schoolTagline}>Excellence in Education</p>
            </div>
          </div>

          {/* Welcome Text */}
          <div className={styles.welcomeTextGroup}>
            <h2 className={styles.welcomeTitle}>Welcome Back!</h2>
            <p className={styles.welcomeDesc}>
              Sign in to access your account and continue your journey with us.
            </p>
          </div>

          {/* Value Highlights */}
          <div className={styles.featureList}>
            <div className={styles.featureItem}>
              <div className={styles.featureIconBox}>
                <Shield size={18} />
              </div>
              <div>
                <h4 className={styles.featureTitle}>Secure & Protected</h4>
                <p className={styles.featureSub}>
                  Your data is encrypted and secure
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIconBox}>
                <Users size={18} />
              </div>
              <div>
                <h4 className={styles.featureTitle}>Role-based Access</h4>
                <p className={styles.featureSub}>
                  Students, Teachers, Parents & Admin
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIconBox}>
                <Zap size={18} />
              </div>
              <div>
                <h4 className={styles.featureTitle}>Smart & Integrated</h4>
                <p className={styles.featureSub}>
                  One platform for all school activities
                </p>
              </div>
            </div>

            <div className={styles.featureItem}>
              <div className={styles.featureIconBox}>
                <LineChart size={18} />
              </div>
              <div>
                <h4 className={styles.featureTitle}>Real-time Updates</h4>
                <p className={styles.featureSub}>Stay informed, always</p>
              </div>
            </div>
          </div>

          {/* Quote Card */}
          <div className={styles.quoteCard}>
            <p className={styles.quoteText}>
              “Education is the most powerful weapon which you can use to change
              the world.”
            </p>
            <p className={styles.quoteAuthor}>— Nelson Mandela</p>
          </div>
        </div>
      </div>

      {/* Right Login Form */}
      <div className={styles.rightFormContainer}>
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>Sign In</h2>
            <p className={styles.formSubtitle}>
              Welcome back! Sign in to access your account
            </p>
          </div>

          {/* Form Controls */}
          <form onSubmit={handleSubmit} className={styles.loginForm}>
            {error && <div className={styles.errorAlert}>{error}</div>}

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Email Address</label>
              <div className={styles.inputWrapper}>
                <Mail size={18} className={styles.inputIcon} />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={styles.textInput}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Password</label>
              <div className={styles.inputWrapper}>
                <Lock size={18} className={styles.inputIcon} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.textInput}
                />
                <button
                  type="button"
                  className={styles.togglePasswordBtn}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className={styles.flexRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>

              <a href="#forgot" className={styles.forgotLink}>
                Forgot Password?
              </a>
            </div>

            <button type="submit" className={styles.signInBtn}>
              <LogIn size={18} />
              <span>Sign In</span>
            </button>
          </form>

          {/* Signup Prompt */}
          <div className={styles.signupBox}>
            <p className={styles.signupText}>
              Don't have an account yet?
            </p>
            <Link to="/register" className={styles.signupLink}>
              Sign Up
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Help Box */}
          <div className={styles.helpBox}>
            <div className={styles.helpLeft}>
              <HelpCircle size={18} className={styles.helpIcon} />
              <div>
                <span className={styles.helpTitle}>Need help?</span>
                <p className={styles.helpSub}>
                  Contact our support team or visit our Help Center
                </p>
              </div>
            </div>
            <ArrowRight size={16} className={styles.arrowIcon} />
          </div>

          <p className={styles.copyrightText}>
            © {getUTCYear()} Smart High School. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
