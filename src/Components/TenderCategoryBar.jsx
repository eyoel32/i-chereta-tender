import { CATEGORY_BAR_ITEMS } from '../constants/tenderOptions'

export default function TenderCategoryBar({ activeCategory, onCategoryChange }) {
  return (
    <div className="w-full sticky top-[61px] z-10 sm:top-[73px] md:top-[69px] lg:top-[79px] left-0 bg-white">
      <div className="w-full flex items-center overflow-x-auto scrollbar-hide scroll-smooth space-x-4 bg-white border-b border-[#664bc7]/10 px-4 sm:px-6 h-[50px] md:h-[60px] shadow-sm">
        {CATEGORY_BAR_ITEMS.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`cursor-pointer border border-[#6D28D9]/30 font-medium pl-4 pr-5 min-w-max rounded py-1.5 flex items-center text-sm h-[30px] md:h-[35px] 
              ${activeCategory === cat ? "bg-[#6D28D9] text-white" : "bg-white text-[#6D28D9]"}`}>
            <span>{cat}</span>
          </button>
        ))}
      </div>
    </div>
  )
}