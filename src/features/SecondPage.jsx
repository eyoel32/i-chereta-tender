import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineMail, HiOutlineLockClosed } from 'react-icons/hi'
import { useSignup } from '../hooks/useSignup'
import SpinnerMini from '../Pages/SpinnerMini'

function InputField({ id, label, type = 'text', icon: Icon, value, onChange, disabled }) {
  return (
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />}
      <input
        id={id}
        name={id}
        type={type}
        value={value ?? ''}
        onChange={onChange}
        disabled={disabled}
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
  )
}

const plans = [
  { id: '3m', title: '3 months', price: '980 birr' },
  { id: '6m', title: '6 months', price: '1800 birr' },
  { id: '12m', title: '12 months', price: '2500 birr' },
]

function SecondPage() {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)   // ✅ tracks successful signup
  const { signup, isLoading, error } = useSignup()

  async function handleSubmit(e) {
    e.preventDefault()

    // --- validation ---
    const errs = {}
    if (!selectedPlan) errs.plan = 'Please select a plan'
    if (!email.trim()) errs.email = 'Email is required'
    if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email address'
    if (password.length < 8) errs.password = 'Min 8 characters'
    if (Object.keys(errs).length) { setErrors(errs); return }

    const step1 = JSON.parse(sessionStorage.getItem('signupStep1') || '{}')

    // --- call signup ---
    // useSignup must call supabase.auth.signUp() and return success/error
    await signup(
      {
        ...step1,
        email,
        password,
        plan: selectedPlan,
        // metadata stored on user profile — visible in email template
        options: {
          data: {
            full_name: step1.fullName || '',
            plan: selectedPlan,
          },
          // user lands here after clicking the email link
          emailRedirectTo: `${window.location.origin}/Tenders`,
        },
      },
      {
        // only show success screen if no error came back
        onSuccess: () => setSubmitted(true),
      }
    )
  }

  // ── SUCCESS / CHECK EMAIL SCREEN ──────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen w-full bg-slate-100 flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-sm text-center space-y-5">

          {/* icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
            <HiOutlineMail className="text-violet-700 text-3xl" />
          </div>

          {/* heading */}
          <h2 className="text-xl font-bold text-gray-800">ኢሜልዎን ያረጋግጡ</h2>
          <p className="text-sm text-gray-500">Check your email to verify your account</p>

          {/* detail */}
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-4 text-sm text-slate-600 space-y-1 text-left">
            <p>📧 A confirmation link was sent to:</p>
            <p className="font-semibold text-violet-700 break-all">{email}</p>
            <p className="pt-1 text-xs text-slate-400">
              Click the link in the email to activate your iChereta account.
              The link expires in 24 hours.
            </p>
          </div>

          {/* plan reminder */}
          <div className="rounded-lg bg-violet-50 border border-violet-200 px-4 py-3 text-sm text-violet-700">
            Selected plan: <span className="font-semibold">
              {plans.find(p => p.id === selectedPlan)?.title} —{' '}
              {plans.find(p => p.id === selectedPlan)?.price}
            </span>
          </div>

          {/* spam hint */}
          <p className="text-xs text-slate-400">
            Didn't receive it? Check your spam folder or{' '}
            <button
              className="text-violet-600 underline"
              onClick={() => setSubmitted(false)}
            >
              try again
            </button>
            .
          </p>

          <Link
            to="/login"
            className="block w-full rounded bg-gradient-to-r from-violet-700 to-violet-500 py-3 text-sm font-medium text-white transition hover:opacity-95"
          >
            ወደ መግቢያ ይሂዱ / Go to Login
          </Link>
        </div>
      </div>
    )
  }

  // ── MAIN FORM ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen w-full bg-slate-100 lg:grid lg:grid-cols-[650px_1fr]">
      <aside className="hidden bg-violet-700 p-8 text-white lg:flex lg:flex-col lg:justify-between">
        <div><h1 className="text-4xl font-bold">iChereta</h1></div>
        <div className="mx-auto flex w-full h-[55px] items-center justify-center rounded-full bg-violet-600/50">
          <img src="/girl.png" alt="girl looking pc" />
        </div>
        <div className="text-center text-sm text-violet-200">
          <p>© 2023 — iChereta</p>
          <p>Powered by <span className="font-semibold">HahuCloud Technologies PLC</span></p>
        </div>
      </aside>

      <section className="flex min-h-screen flex-col">
        <div className="flex items-center justify-end px-6 py-6 text-sm text-slate-700 sm:px-10">
          <span>Already have an iChereta account?</span>
          <Link to="/login" className="ml-4 rounded-full border border-slate-400 px-5 py-1.5 transition hover:bg-slate-100">
            Login
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <div className="w-full max-w-[600px] rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <p className="text-center text-lg text-violet-700 mb-3">አካውንት ይክፈቱ</p>

            {/* STEPPER */}
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-green-500 text-white flex justify-center items-center text-sm">✓</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-green-500 text-xs">First Step</span></div>
              </div>
              <div className="h-0.5 w-16 sm:w-24 bg-green-500 rounded" />
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-violet-700 text-white flex justify-center items-center text-sm">2</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-violet-700 text-xs">Second Step</span></div>
              </div>
              <div className="h-0.5 w-16 sm:w-24 bg-gray-300 rounded" />
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-gray-300 text-white flex justify-center items-center text-sm">3</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-gray-300 text-xs">Completed</span></div>
              </div>
            </div>

            <div className="mt-6 flex flex-col space-y-1">
              <span className="font-bold text-base text-gray-700">የአባልነት ጥቅል ይምረጡ</span>
              <span className="text-xs sm:text-sm text-green-600">የአመታዊ ጥቅል በመጠቀም አገልግሎቱን በቅናሽ ያግኙ።</span>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-3 gap-3">
                {plans.map(plan => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => { setSelectedPlan(plan.id); setErrors(p => ({ ...p, plan: '' })) }}
                    className={`h-[100px] flex flex-col items-center justify-center border rounded p-2 cursor-pointer transition-all duration-200
                    ${selectedPlan === plan.id
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-white text-gray-800 border-gray-300 hover:border-violet-700'}`}
                  >
                    <span className="text-sm">{plan.title}</span>
                    <span className="text-lg font-medium mt-1">{plan.price}</span>
                  </button>
                ))}
              </div>
              {errors.plan && <p className="text-red-500 text-xs">{errors.plan}</p>}

              <div>
                <InputField
                  id="email"
                  label="ኢሜል ያስገቡ"
                  icon={HiOutlineMail}
                  value={email}
                  onChange={e => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })) }}
                  disabled={isLoading}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <InputField
                  id="password"
                  type="password"
                  label="ፓስዎርድ ያስገቡ"
                  icon={HiOutlineLockClosed}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })) }}
                  disabled={isLoading}
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>

              {error && <p className="text-red-500 text-sm text-center">{error}</p>}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded bg-gradient-to-r from-violet-700 to-violet-500 py-3 text-lg font-medium text-white transition hover:opacity-95 disabled:opacity-60"
              >
                {isLoading ? <SpinnerMini /> : 'ጨርስ / Complete'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SecondPage
