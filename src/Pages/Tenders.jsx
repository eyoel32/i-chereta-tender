import { useTenders } from '../hooks/useTenders'
import TenderSidebar from '../components/TenderSidebar'
import TenderCategoryBar from '../components/TenderCategoryBar'
import TenderCard from '../components/TenderCard'

export default function Tenders() {
  const {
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
    tenders, loading,
    error,
    fetchTenders,
  } = useTenders()

  return (
    <div className="flex items-start relative lg:pl-10 w-full sm:w-[94%] max-w-[1500px]">

      <TenderSidebar
        open={open} setOpen={setOpen}
        selected={selected} setSelected={setSelected}
        regionOpen={regionOpen} setRegionOpen={setRegionOpen}
        region={region} setRegion={setRegion}
        catagoryOpen={catagoryOpen} setCatagoryOpen={setCatagoryOpen}
        catagory={catagory} setCatagory={setCatagory}
        publishedOpen={publishedOpen} setPublishedOpen={setPublishedOpen}
        published={published} setPublished={setPublished}
        status={status} setStatus={setStatus}
        title={title} setTitle={setTitle}
        fetchTenders={fetchTenders}
      />

      <div className='flex flex-col relative items-center justify-start w-full lg:w-[400px] flex-grow bg-[#f8f8ff]/70 lg:pr-10'>

        <TenderCategoryBar
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="w-full flex flex-col items-center h-[calc(100vh-141px)] sm:h-[calc(100vh-153px)] md:h-[calc(100vh-69px)] lg:h-[calc(100vh-79px)]">
          <div className="w-full space-y-4 overflow-y-auto overflow-x-hidden scrollbar-hide flex flex-col items-center h-full px-2 py-3 sm:py-5 sm:px-5 pb-4">

            {/* Error state */}
            {error && (
              <div className="w-full bg-red-50 border border-red-200 rounded-md px-5 py-4 mt-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-red-500 text-xl">⚠️</span>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
                <button
                  onClick={fetchTenders}
                  className="text-xs font-semibold text-red-600 border border-red-300 px-3 py-1.5 rounded hover:bg-red-100 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Loading state */}
            {loading && !error && (
              <p className="text-center text-gray-400 mt-10">Loading...</p>
            )}

            {/* Empty state */}
            {!loading && !error && tenders.length === 0 && (
              <div className="flex flex-col items-center justify-center mt-20 text-center px-4">
                <span className="text-5xl mb-4">📋</span>
                <p className="text-gray-500 font-medium text-base">No tenders found</p>
                <p className="text-gray-400 text-sm mt-1">
                  {activeCategory !== "All Tenders" || region !== "All" || catagory !== "All" || published !== "All" || title !== ""
                    ? "No tenders match your current filters. Try adjusting them."
                    : "There are no tenders available right now. Check back later."
                  }
                </p>
               
              </div>
            )}

            {/* Tender cards */}
            {!loading && !error && tenders.map((tender) => (
              <TenderCard key={tender.id} tender={tender} />
            ))}

          </div>
        </div>

      </div>
    </div>
  )
}