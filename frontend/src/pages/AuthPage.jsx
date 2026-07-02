import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login, register } = useAuth();

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (isRegister) {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
      navigate("/browse");
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded border border-white/10 bg-panel p-8 shadow-2xl">
        <h1 className="text-3xl font-black">{isRegister ? "Create account" : "Welcome back"}</h1>
        {isRegister ? (
          <label className="mt-6 block text-sm font-semibold">
            Name
            <input name="name" value={form.name} onChange={updateField} className="mt-2 h-12 w-full rounded border border-white/10 bg-ink px-3 outline-none focus:border-accent" required />
          </label>
        ) : null}
        <label className="mt-4 block text-sm font-semibold">
          Email
          <input name="email" type="email" value={form.email} onChange={updateField} className="mt-2 h-12 w-full rounded border border-white/10 bg-ink px-3 outline-none focus:border-accent" required />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input name="password" type="password" value={form.password} onChange={updateField} className="mt-2 h-12 w-full rounded border border-white/10 bg-ink px-3 outline-none focus:border-accent" required minLength={6} />
        </label>
        {error ? <p className="mt-4 text-sm text-red-300">{error}</p> : null}
        <button type="submit" disabled={isSubmitting} className="mt-6 w-full rounded bg-accent px-5 py-3 font-bold text-white shadow-glow">
          {isSubmitting ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
        <p className="mt-5 text-center text-sm text-slate-400">
          {isRegister ? "Already have an account?" : "New here?"}{" "}
          <Link to={isRegister ? "/login" : "/register"} className="font-bold text-white">
            {isRegister ? "Log in" : "Create one"}
          </Link>
        </p>
      </form>
    </section>
  );
}
