import { useState, useRef, useEffect } from 'react'
import { HiChevronDown } from 'react-icons/hi'

export default function FilterDropdown({ label, icon: Icon, options, value, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  return (
    <div className='flex flex-col w-full mb-4' ref={ref}>
      <div className='flex items-center mb-2'>
        <Icon className='w-4 h-4 mr-2 text-violet-500' />
        <span className='font-medium text-sm text-gray-500'>{label}</span>
      </div>
      <div className='w-full relative'>
        <button
          type='button'
          onClick={() => setOpen(o => !o)}
          className="w-full border border-violet-100 h-[42px] flex items-center justify-between rounded-lg px-4 bg-violet-50/40 hover:bg-violet-50 hover:border-violet-300 transition-colors text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-200"
        >
          <span>{value}</span>
          <HiChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <ul
            onMouseDown={(e) => e.stopPropagation()}
            className="absolute top-full left-0 mt-1 w-full bg-white z-50 shadow-lg border border-gray-100 rounded-lg max-h-[200px] overflow-y-auto text-sm py-1"
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type='button'
                  onClick={() => { onChange(opt); setOpen(false) }}
                  className={`w-full text-left px-4 py-2 hover:bg-violet-50 transition-colors
                    ${value === opt ? 'text-violet-700 font-semibold bg-violet-50/60' : 'text-gray-700'}`}
                >
                  {opt}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
