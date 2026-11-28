import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Alert, SocialSignIn, useToast } from "../../components";
import { clearAuthError, signUpUser } from "../../store/slices/authSlice";
import {
  AuthField,
  PasswordField,
  AuthSubmit,
  AuthSwitch,
} from "./AuthFields";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { pending, error } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [touched, setTouched] = useState({});

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const nameError =
    touched.name && name.trim().length < 2
      ? "Enter your full name (at least 2 characters)."
      : "";
  const emailError =
    touched.email && !EMAIL_PATTERN.test(email.trim())
      ? "Enter a valid email address, such as name@university.edu."
      : "";
  const passwordError =
    touched.password && password.length < 8
      ? "Choose a password that is at least 8 characters long."
      : "";
  const mismatch =
    (touched.confirmation || confirmation.length > 0) &&
    confirmation !== password;
  const confirmationError = mismatch
    ? "Passwords don't match—re-enter the exact password above."
    : "";

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmation: true,
    });
    if (
      name.trim().length < 2 ||
      !EMAIL_PATTERN.test(email.trim()) ||
      password.length < 8 ||
      confirmation !== password
    ) {
      return;
    }

    const action = await dispatch(
      signUpUser({
        name: name.trim(),
        email: email.trim(),
        password,
      })
    );
    if (signUpUser.fulfilled.match(action)) {
      toast({
        variant: "success",
        title: "Account created",
        message: "Welcome to Verity. Your private study library is ready.",
      });
      navigate("/dashboard", { replace: true });
    }
  }

  return (
    <div>
      <p className="auth-form-description text-[10px] font-medium tracking-[0.16em] text-muted-foreground">
        JOIN THE CONVERSATION
      </p>
      <h1
        tabIndex={-1}
        className="auth-form-title mt-4 font-display text-[clamp(2.4rem,3.2vw,3.1rem)] leading-[1.08] focus:outline-none"
      >
        Create your account.
      </h1>
      <p className="auth-form-description mt-4 max-w-[350px] text-[13px] leading-6 text-muted-foreground">
        Your own space for course material, thoughtful questions, and answers
        you can trust.
      </p>
      <SocialSignIn />
      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
        <AuthField
          id="signup-name"
          name="name"
          label="Full name"
          number="01"
          autoComplete="name"
          placeholder="Your full name"
          required
          minLength={2}
          maxLength={100}
          value={name}
          error={nameError}
          onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
          onChange={(e) => {
            setName(e.target.value);
            if (error) dispatch(clearAuthError());
          }}
        />
        <AuthField
          id="signup-email"
          name="email"
          label="Email address"
          number="02"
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
          id="signup-password"
          name="password"
          label="Password"
          number="03"
          autoComplete="new-password"
          placeholder="Create a password"
          required
          minLength={8}
          value={password}
          error={passwordError}
          onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
          onChange={(event) => {
            setPassword(event.target.value);
            if (error) dispatch(clearAuthError());
          }}
          hint="At least 8 characters. A longer password is even better."
        />
        <PasswordField
          id="signup-confirmation"
          name="confirmation"
          label="Confirm password"
          number="04"
          autoComplete="new-password"
          placeholder="Enter your password again"
          required
          value={confirmation}
          error={confirmationError}
          onBlur={() => setTouched((prev) => ({ ...prev, confirmation: true }))}
          onChange={(event) => setConfirmation(event.target.value)}
        />

        {error && (
          <Alert variant="error" onDismiss={() => dispatch(clearAuthError())}>
            {error}
          </Alert>
        )}

        <div className="pt-1">
          <AuthSubmit>{pending ? "Creating account…" : "Create account"}</AuthSubmit>
        </div>
      </form>
      <AuthSwitch signUp />
    </div>
  );
}
