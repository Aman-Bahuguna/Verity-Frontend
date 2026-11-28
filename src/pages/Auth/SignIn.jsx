import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, SocialSignIn, useToast } from "../../components";
import { clearAuthError, signInUser } from "../../store/slices/authSlice";
import {
  AuthField,
  PasswordField,
  AuthSubmit,
  AuthSwitch,
} from "./AuthFields";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { pending, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({});

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const emailError =
    touched.email && !EMAIL_PATTERN.test(email.trim())
      ? "Enter a valid email address, such as name@university.edu."
      : "";
  const passwordError =
    touched.password && password.length === 0
      ? "Enter your password to continue."
      : "";

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (!EMAIL_PATTERN.test(email.trim()) || password.length === 0) return;

    const action = await dispatch(signInUser({ email: email.trim(), password }));
    if (signInUser.fulfilled.match(action)) {
      toast({
        variant: "success",
        title: "Signed in",
        message: "Welcome back to your Verity study workspace.",
      });
      const target = location.state?.from || "/dashboard";
      navigate(target, { replace: true });
    }
  }

  return (
    <div>
      <p className="auth-form-description text-[10px] font-medium tracking-[0.16em] text-muted-foreground">
        A THOUGHT, CONTINUED
      </p>
      <h1
        tabIndex={-1}
        className="auth-form-title mt-4 font-display text-[clamp(2.4rem,3.2vw,3.1rem)] leading-[1.08] focus:outline-none"
      >
        Welcome back.
      </h1>
      <p className="auth-form-description mt-4 max-w-[350px] text-[13px] leading-6 text-muted-foreground">
        Your courses, questions, and conversations.
        <br />
        Pick up right where your curiosity left off.
      </p>
      <SocialSignIn />
      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <AuthField
          id="signin-email"
          name="email"
          label="Email address"
          number="01"
          type="email"
          autoComplete="email"
          placeholder="you@university.edu"
          required
          maxLength={254}
          value={email}
          error={emailError}
          onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) dispatch(clearAuthError());
          }}
        />
        <PasswordField
          id="signin-password"
          name="password"
          label="Password"
          number="02"
          autoComplete="current-password"
          placeholder="Enter your password"
          required
          value={password}
          error={passwordError}
          onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
          onChange={(e) => {
            setPassword(e.target.value);
            if (error) dispatch(clearAuthError());
          }}
        />

        {error && (
          <Alert variant="error" onDismiss={() => dispatch(clearAuthError())}>
            {error}
          </Alert>
        )}

        <div className="pt-2">
          <AuthSubmit>{pending ? "Signing in…" : "Sign in"}</AuthSubmit>
        </div>
      </form>
      <AuthSwitch />
    </div>
  );
}
