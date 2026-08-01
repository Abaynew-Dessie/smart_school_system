import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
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
import styles from "./LoginForm.module.css";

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
              <GraduationCap size={28} />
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

          {/* Social Logins */}
          <div className={styles.divider}>
            <span>or continue with</span>
          </div>

          <div className={styles.socialGrid}>
            <button type="button" className={styles.socialBtn}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3h3.88c2.27-2.09 3.665-5.17 3.665-9.12z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.1 0-5.73-2.1-6.67-4.93H1.28v3.09C3.25 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.33 14.32c-.24-.72-.38-1.49-.38-2.32s.14-1.6.38-2.32V6.59H1.28C.46 8.21 0 10.05 0 12s.46 3.79 1.28 5.41l4.05-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.28 6.59l4.05 3.09c.94-2.83 3.57-4.93 6.67-4.93z"
                />
              </svg>
            </button>

            <button type="button" className={styles.socialBtn}>
              <svg width="18" height="18" viewBox="0 0 23 23">
                <path fill="#f35325" d="M1 1h10v10H1z" />
                <path fill="#81bc06" d="M12 1h10v10H12z" />
                <path fill="#05a6f0" d="M1 12h10v10H1z" />
                <path fill="#ffba08" d="M12 12h10v10H12z" />
              </svg>
            </button>

            <button type="button" className={styles.socialBtn}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.83 1.13-1.98.99-3.14-1 .04-2.22.67-2.92 1.48-.62.72-1.17 1.89-1.02 3.03 1.12.09 2.28-.54 2.95-1.37z" />
              </svg>
            </button>
          </div>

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
            © {new Date().getFullYear()} Smart High School. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
