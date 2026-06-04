import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { HiOutlineUser, HiOutlinePhone, HiOutlineOfficeBuilding, HiOutlineArrowRight } from 'react-icons/hi'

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

function SignupPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', company: '', phone: '' })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handleNext(e) {
    e.preventDefault()
    const errs = {}
    if (!form.firstName.trim()) errs.firstName = 'First name is required'
    if (!form.lastName.trim()) errs.lastName = 'Last name is required'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    if (Object.keys(errs).length) { setErrors(errs); return }

    sessionStorage.setItem('signupStep1', JSON.stringify(form))
    navigate('/signup/step2')
  }

  return (
    <div className="h-screen w-full bg-slate-100 lg:grid lg:grid-cols-[650px_1fr] overflow-hidden">
      <aside className="hidden h-full bg-violet-700 px-6 py-6 text-white lg:flex lg:flex-col lg:justify-between overflow-hidden">
        <div><h1 className="text-4xl font-bold">iChereta</h1></div>
        <div className="mx-auto flex w-full h-[50px] items-center justify-center rounded-full bg-violet-600/50">
          <img className="h-[550px] object-contain" src="girl.png" alt="girl looking pc" />
        </div>
        <div className="text-center text-sm text-violet-200">
          <p>© 2023 — iChereta</p>
          <p>Powered by <span className="font-semibold">HahuCloud Technologies PLC</span></p>
        </div>
      </aside>

      <section className="flex h-full flex-col">
        <div className="flex items-center justify-end px-6 py-6 text-sm text-slate-700 sm:px-10">
          <span>Already have an iChereta account?</span>
          <Link to="/login" className="ml-4 rounded-full border border-slate-400 px-5 py-1.5 transition hover:bg-slate-100">
            Login
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <div className="w-full max-w-[600px] rounded-xl bg-white p-6 shadow-lg sm:p-8">
            <p className="text-center text-lg text-violet-700 mb-7">አካውንት ይክፈቱ</p>

            {/* STEPPER */}
            <div className="flex items-center justify-center space-x-3 mb-8">
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-violet-700 text-white flex justify-center items-center text-sm">1</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-violet-700 text-xs">First Step</span></div>
              </div>
              <div className="h-0.5 w-16 sm:w-24 bg-gray-300 rounded" />
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-gray-300 text-white flex justify-center items-center text-sm">2</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-gray-300 text-xs">Second Step</span></div>
              </div>
              <div className="h-0.5 w-16 sm:w-24 bg-gray-300 rounded" />
              <div className="relative flex justify-center">
                <div className="w-7 h-7 rounded-full bg-gray-300 text-white flex justify-center items-center text-sm">3</div>
                <div className="absolute top-9 w-24 text-center"><span className="text-gray-300 text-xs">Completed</span></div>
              </div>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleNext}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <InputField id="firstName" label="ስም" icon={HiOutlineUser} value={form.firstName} onChange={handleChange} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <InputField id="lastName" label="የአባት ስም" icon={HiOutlineUser} value={form.lastName} onChange={handleChange} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
              </div>
              <InputField id="company" label="የድርጅት ስም (ካሎት)" icon={HiOutlineOfficeBuilding} value={form.company} onChange={handleChange} />
              <div>
                <InputField id="phone" label="የሞባይል ቁጥር" type="tel" icon={HiOutlinePhone} value={form.phone} onChange={handleChange} />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <button type="submit" className="w-full flex items-center justify-center gap-2 rounded bg-gradient-to-r from-violet-700 to-violet-500 py-3 text-lg font-medium text-white transition hover:opacity-95">
                ይቀጥሉ <HiOutlineArrowRight className="text-xl" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SignupPage