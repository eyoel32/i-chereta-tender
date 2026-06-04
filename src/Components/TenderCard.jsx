import { HiOutlineCalendar, HiOutlineBookmark } from "react-icons/hi"

export default function TenderCard({ tender }) {
  return (
    <div className="w-full flex flex-col bg-white rounded-md py-4 px-5 space-y-2 shadow text-[#3d5984]">
      <button className="w-full flex flex-col items-start">
        <div className="border-b border-b-gray-200/80 pb-2 text-sm sm:text-base font-semibold text-start w-full">
          <h1>{tender.title}</h1>
        </div>
        <div className="flex flex-col space-y-2 text-xs sm:text-sm items-start pt-2">
          <div className="flex items-start space-x-2">
            <h1 className="font-bold min-w-max">Bid Closing Date:</h1>
            <span>{tender.bid_closing_date ?? 'Login or Subscribe'}</span>
          </div>
          <div className="flex items-start space-x-2">
            <h1 className="font-bold min-w-max">Bid Opening Date:</h1>
            <span>{tender.bid_opening_date ?? 'Login or Subscribe'}</span>
          </div>
          <div className="flex items-start space-x-2">
            <h1 className="font-bold min-w-max">Published On:</h1>
            <span>{tender.published_on ?? 'Login or Subscribe'}</span>
          </div>
        </div>
      </button>
      <div className="flex flex-wrap items-center justify-between border-t border-t-gray-200/80 pt-2">
        <div className="space-x-2 md:space-x-6 text-xs sm:text-sm flex items-center">
          <div className={`flex items-center font-semibold space-x-2 px-2 py-1 text-xs
            ${tender.status === 'open' ? 'text-green-600' : 'text-red-500'}`}>
            <HiOutlineCalendar className={`w-5 h-5 ${tender.status === 'open' ? 'text-green-500' : 'text-red-400'}`} />
            <span>{tender.status === 'open' ? 'BIDDING OPEN' : 'BIDDING CLOSED'}</span>
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center justify-start space-x-2.5 text-[#664bc7] text-xs font-semibold w-[85px] pl-2 py-1 bg-white shadow rounded">
              <HiOutlineBookmark className="w-4 h-4 sm:w-5 sm:h-5 text-[#664bc7]" />
              <span className="transition-all duration-200">Save</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}