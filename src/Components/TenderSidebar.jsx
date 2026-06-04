import { useState, useRef, useEffect } from 'react'
import { HiOutlineSearch, HiOutlineGlobeAlt, HiChevronRight, HiOutlineTag, HiOutlineCalendar, HiOutlineFilter, HiX } from "react-icons/hi"
import { LANGUAGES, REGIONS, CATEGORIES, PUBLISHED_OPTIONS } from '../constants/tenderOptions'

// Reusable hook for click-outside detection
function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return
      handler()
    }
    document.addEventListener('mousedown', listener)
    document.addEventListener('touchstart', listener)
    return () => {
      document.removeEventListener('mousedown', listener)
      document.removeEventListener('touchstart', listener)
    }
  }, [ref, handler])
}

function SidebarContent({
  open, setOpen, selected, setSelected,
  regionOpen, setRegionOpen, region, setRegion,
  catagoryOpen, setCatagoryOpen, catagory, setCatagory,
  publishedOpen, setPublishedOpen, published, setPublished,
  title, setTitle,
  status, setStatus,
  fetchTenders,
}) {
  // Refs for each dropdown
  const langRef = useRef(null)
  const regionRef = useRef(null)
  const categoryRef = useRef(null)
  const publishedRef = useRef(null)

  // Close each dropdown when clicking outside it
  useClickOutside(langRef,      () => setOpen(false))
  useClickOutside(regionRef,    () => setRegionOpen(false))
  useClickOutside(categoryRef,  () => setCatagoryOpen(false))
  useClickOutside(publishedRef, () => setPublishedOpen(false))

  return (
    <form onSubmit={(e) => { e.preventDefault(); fetchTenders() }} className="w-full flex flex-col">

      <div className="w-full md:h-[60px] mb-5 hidden md:flex items-center justify-center bg-[#6D28D9]/5 text-[#6D28D9]/70 text-lg rounded-b-md font-semibold">
        <h1>Search Tenders</h1>
      </div>

      {/* Title Search */}
      <div className='w-full'>
        <div className='relative flex items-center border border-slate-300 rounded-full h-[45px] sm:h-[50px]'>
          <HiOutlineSearch className="w-6 h-6 mx-3 text-slate-400" />
          <input
            type="text"
            id="searchText"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="block pr-2.5 bg-transparent w-full h-full text-[14px] md:text-base text-gray-900 rounded-full appearance-none focus:outline-none focus:ring-0 focus:border-[#664bc7] peer"
            placeholder=" "
            name="searchText"
          />
          <label
            htmlFor="searchText"
            className="absolute text-[14px] md:text-base text-gray-500 bg-white duration-200 transform -translate-y-5 md:-translate-y-6 scale-90 top-2 left-10 md:left-12 z-10 origin-[0] px-2 peer-focus:px-2 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-90 peer-focus:-translate-y-5 md:peer-focus:-translate-y-6">
            Title
          </label>
        </div>
        <div className="h-5 w-full flex justify-end" />
      </div>

      {/* Language */}
      <div className='flex flex-col w-full space-y-1 text-gray-500'>
        <div className='flex flex-col space-y-3'>
          <div className='flex items-center'>
            <HiOutlineGlobeAlt className='w-4 h-4 mr-2' />
            <h1 className='font-medium text-sm text-gray-500'>Language</h1>
          </div>
          <div ref={langRef} className='w-full relative flex flex-col justify-center'>
            <HiChevronRight className="w-3.5 h-3.5 text-black transform transition-transform duration-200 rotate-90 absolute right-4" />
            <div onClick={() => setOpen(!open)} className="border border-blue-100 h-[45px] flex items-center rounded px-5 cursor-pointer bg-blue-50/50">{selected}</div>
            {open && (
              <ul
                onMouseDown={(e) => e.stopPropagation()}
                className="border border-slate-100 absolute top-full left-0 mt-1 px-5 w-full bg-white z-40 shadow rounded-b-md max-h-[200px] overflow-y-auto divide-y divide-blue-100/50 text-sm"
              >
                {LANGUAGES.map((lang) => (
                  <li key={lang} className="py-2 hover:bg-slate-50/50 bg-white">
                    <button type="button" onClick={() => { setSelected(lang); setOpen(false) }} className='text-start'>{lang}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="h-5 w-full flex justify-end" />
      </div>

      {/* Regions */}
      <div className='flex flex-col w-full space-y-2 text-gray-500'>
        <div className='flex flex-col space-y-3'>
          <div className='flex items-center'>
            <HiOutlineTag className='w-4 h-4 mr-2' />
            <h1 className='font-medium text-sm text-gray-500'>Regions</h1>
          </div>
          <div ref={regionRef} className='w-full relative flex flex-col justify-center'>
            <HiChevronRight className="w-3.5 h-3.5 text-black transform transition-transform duration-200 rotate-90 absolute right-4" />
            <div onClick={() => setRegionOpen(!regionOpen)} className="border border-blue-100 h-[45px] flex items-center rounded px-5 cursor-pointer bg-blue-50/50">{region}</div>
            {regionOpen && (
              <ul
                onMouseDown={(e) => e.stopPropagation()}
                className="border border-slate-100 absolute top-full left-0 mt-1 px-5 w-full bg-white z-40 shadow rounded-b-md max-h-[200px] overflow-y-auto divide-y divide-blue-100/50 text-sm"
              >
                {REGIONS.map((r) => (
                  <li key={r} className="py-2 hover:bg-slate-50/50 bg-white">
                    <button type="button" onClick={() => { setRegion(r); setRegionOpen(false) }} className='text-start'>{r}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="h-5 w-full flex justify-end" />
      </div>

      {/* Category */}
      <div className='flex flex-col w-full space-y-2 text-gray-500'>
        <div className='flex flex-col space-y-3'>
          <div className='flex items-center'>
            <HiOutlineTag className='w-4 h-4 mr-2' />
            <h1 className='font-medium text-sm text-gray-500'>Category</h1>
          </div>
          <div ref={categoryRef} className='w-full relative flex flex-col justify-center'>
            <HiChevronRight className="w-3.5 h-3.5 text-black transform transition-transform duration-200 rotate-90 absolute right-4" />
            <div onClick={() => setCatagoryOpen(!catagoryOpen)} className="border border-blue-100 h-[45px] flex items-center rounded px-5 cursor-pointer bg-blue-50/50">{catagory}</div>
            {catagoryOpen && (
              <ul
                onMouseDown={(e) => e.stopPropagation()}
                className="border border-slate-100 absolute top-full left-0 mt-1 px-5 w-full bg-white z-40 shadow rounded-b-md max-h-[200px] overflow-y-auto divide-y divide-blue-100/50 text-sm"
              >
                {CATEGORIES.map((cat) => (
                  <li key={cat} className="py-2 hover:bg-slate-50/50 bg-white">
                    <button type="button" onClick={() => { setCatagory(cat); setCatagoryOpen(false) }} className='text-start'>{cat}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="h-5 w-full flex justify-end" />
      </div>

      {/* Published On */}
      <div className='flex flex-col w-full space-y-2 text-gray-500'>
        <div className='flex flex-col space-y-3'>
          <div className='flex items-center'>
            <HiOutlineCalendar className='w-4 h-4 mr-2' />
            <h1 className='font-medium text-sm text-gray-500'>Published on</h1>
          </div>
          <div ref={publishedRef} className='w-full relative flex flex-col justify-center'>
            <HiChevronRight className="w-3.5 h-3.5 text-black transform transition-transform duration-200 rotate-90 absolute right-4" />
            <div onClick={() => setPublishedOpen(!publishedOpen)} className="border border-blue-100 h-[45px] flex items-center rounded px-5 cursor-pointer bg-blue-50/50">{published}</div>
            {publishedOpen && (
              <ul
                onMouseDown={(e) => e.stopPropagation()}
                className="border border-slate-100 absolute top-full left-0 mt-1 px-5 w-full bg-white z-40 shadow rounded-b-md max-h-[200px] overflow-y-auto divide-y divide-blue-100/50 text-sm"
              >
                {PUBLISHED_OPTIONS.map((p) => (
                  <li key={p} className="py-2 hover:bg-slate-50/50 bg-white">
                    <button type="button" onClick={() => { setPublished(p); setPublishedOpen(false) }} className='text-start'>{p}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* All / Open / Closed */}
        <div className='grid grid-cols-3 gap-3'>
          {[
            { value: 'All',    label: 'All'    },
            { value: 'open',   label: 'Open'   },
            { value: 'closed', label: 'Closed' },
          ].map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value)}
              className={`h-[60px] flex flex-col justify-center items-center border rounded p-2 cursor-pointer transition-colors duration-200 text-sm font-medium
                  ${status === value
                    ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                    : 'bg-white text-gray-700 border-gray-200'
                   }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="w-full h-12 md:h-[52px] bg-violet-700 hover:bg-violet-800 text-white transition-colors duration-200 text-base md:text-lg rounded">
          Search
        </button>
      </div>

    </form>
  )
}

export default function TenderSidebar(props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Desktop sidebar */}
      <div className='bg-white w-full sm:w-[350px] pr-5 hidden lg:flex flex-col sticky top-0 z-50 h-screen sm:h-auto sm:top-[73px] md:top-[69px] lg:top-[79px] left-0'>
        <SidebarContent {...props} />
      </div>

      {/* Mobile filter button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-violet-700 hover:bg-violet-800 text-white px-5 py-3 rounded-full shadow-lg flex items-center gap-2 text-sm font-semibold transition-colors"
      >
        <HiOutlineFilter className="w-5 h-5" />
        Filters
      </button>

      {/* Backdrop */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/40 z-50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div className={`lg:hidden fixed top-0 left-0 h-full w-[85%] max-w-[350px] bg-white z-50 shadow-xl overflow-y-auto transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-[#6D28D9]/5">
          <h2 className="text-[#6D28D9] font-semibold text-base">Search Tenders</h2>
          <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-gray-600">
            <HiX className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 py-4">
          <SidebarContent
            {...props}
            fetchTenders={() => { props.fetchTenders(); setMobileOpen(false) }}
          />
        </div>
      </div>
    </>
  )
}
