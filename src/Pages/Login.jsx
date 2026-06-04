import { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMail, HiOutlineLockClosed } from "react-icons/hi";
import { useLogin } from "./useLogin";
import SpinnerMini from "./SpinnerMini";

function InputField({ id, label, type = "text", icon: Icon, value, onChange, disabled, autoComplete }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled}
        autoComplete={autoComplete}
        className="peer h-12 w-full rounded border border-slate-300 bg-white px-4 pl-10 text-sm text-slate-800 outline-none transition focus:border-violet-500 disabled:opacity-50"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className="absolute left-10 top-1/2 -translate-y-1/2 bg-white px-1 text-sm text-slate-500 transition-all
        peer-focus:top-0 peer-focus:text-xs peer-focus:text-violet-600
        peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
      >
        {label}
      </label>
    </div>
  );
}

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading } = useLogin();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    login({ email, password }, {
      onSettled: () => {
        setEmail("");
        setPassword("");
      },
    });
  }

  return (
    <div className="min-h-screen w-full bg-slate-100 lg:grid lg:grid-cols-[650px_1fr]">
      <aside className="hidden bg-violet-700 p-8 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold">iChereta</h1>
        </div>
        <div className="mx-auto flex w-full h-[55px] items-center justify-center rounded-full bg-violet-600/50">
          <img className="text-7xl" aria-hidden src="girl.png" alt="girl looking at pc" />
        </div>
        <div className="text-center text-sm text-violet-200">
          <p>© 2023 — iChereta</p>
          <p>Powered by <span className="font-semibold">HahuCloud Technologies PLC</span></p>
        </div>
      </aside>

      <section className="flex min-h-screen flex-col">
        <div className="flex items-center justify-end px-6 py-6 text-sm text-slate-700 sm:px-10">
          <span>Don't have an account?</span>
          <Link
            to="/signup"
            className="ml-4 rounded-full border border-slate-400 px-5 py-1.5 text-slate-700 transition hover:bg-slate-100"
          >
            Sign Up
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-4 py-8">
          <div className="w-full max-w-[460px] rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <p className="text-center text-lg text-violet-700">ሰላም 🙌 Welcome Back!</p>
            <h2 className="mt-1 text-center text-4xl font-semibold text-violet-700">
              Login to iChereta
            </h2>

            <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
              <InputField
                id="email"
                label="Email"
                icon={HiOutlineMail}
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
              <InputField
                id="password"
                type="password"
                label="Password"
                icon={HiOutlineLockClosed}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
              <div className="text-right">
                <button type="button" className="text-sm text-violet-600 hover:underline">
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded bg-gradient-to-r from-violet-700 to-violet-500 py-3 text-lg font-medium text-white transition hover:opacity-95 disabled:opacity-60"
              >
                {!isLoading ? "Log in" : <SpinnerMini />}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;