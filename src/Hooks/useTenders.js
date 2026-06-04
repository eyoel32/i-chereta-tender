import { useState, useEffect } from 'react'
import { fetchTendersFromDB } from '../Service/ApiTenders'

export function useTenders() {
  const [open, setOpen]                     = useState(false)
  const [selected, setSelected]             = useState("All")
  const [regionOpen, setRegionOpen]         = useState(false)
  const [region, setRegion]                 = useState("All")
  const [catagoryOpen, setCatagoryOpen]     = useState(false)
  const [catagory, setCatagory]             = useState("All")
  const [publishedOpen, setPublishedOpen]   = useState(false)
  const [published, setPublished]           = useState("All")
  const [activeCategory, setActiveCategory] = useState("All Tenders")
  const [title, setTitle]                   = useState("")
  const [status, setStatus]                 = useState("All")   // ← new
  const [tenders, setTenders]               = useState([])
  const [loading, setLoading]               = useState(true)
  const [error, setError]                   = useState(null)

  async function runFetch({ r = region, c = catagory, p = published, t = title, s = status }) {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTendersFromDB({ region: r, catagory: c, published: p, title: t, status: s })
      setTenders(data)
    } catch (err) {
      setError('Failed to load tenders. Please check your connection and try again.')
      console.error('[useTenders]', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    runFetch({ r: region, c: catagory, p: published, t: title, s: status })
  }, [region, catagory, published])

  function handleCategoryChange(cat) {
    setActiveCategory(cat)
    const resolved = cat === "All Tenders" ? "All" : cat
    runFetch({ c: resolved, t: title, s: status })
  }

  function handleSearch() {
    runFetch({ r: region, c: catagory, p: published, t: title, s: status })
  }

  return {
    open, setOpen,
    selected, setSelected,
    regionOpen, setRegionOpen,
    region, setRegion,
    catagoryOpen, setCatagoryOpen,
    catagory, setCatagory,
    publishedOpen, setPublishedOpen,
    published, setPublished,
    activeCategory, handleCategoryChange,
    title, setTitle,
    status, setStatus,                    
    tenders, loading, error,
    fetchTenders: handleSearch,
  }
}