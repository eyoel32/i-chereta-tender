import { Link } from "react-router-dom";
function Pricing() {
  return (
    
        <div className='w-full flex flex-col items-center'>
           <div className='flex flex-col items-center my-12 sm:my-16 md:my-20 lg:my-24 space-y-1 sm:space-y-3 text-gray-800'>
             <span className='text-[5vw] sm:text-3xl md:text-4xl font-medium'>
                Simple & StraightForward
              <span className='text-[#664bc7]'> Pricing.</span>
            </span>
          <span className='text-[3vw] sm:text-sm'>All Price Include 15% VAT</span>
         </div>

         <div className="w-[90%] max-w-[1500px] flex flex-col md:flex-row gap-8 justify-center items-stretch">
            <div className="flex flex-col w-full max-w-[400px] md:w-full md:max-w-full lg:w-[370px] pb-8  md:pb-12  border border-[#664bc7]/30 bg-white hover:bg-blue-50/5 transition-colors duration-100 text-center space-y-3 rounded-md shadow-md overflow-hidden ">
             <div className="flex flex-col md:flex-row  lg:flex-col px-10 space-y-5 sm:space-y-5 md:space-y-0 lg:space-y-8 pt-8  "> 
              <div className="w-full md:w-1/3 lg:w-full md:bg-blue-50/50  lg:bg-transparent md:p-3 lg:p-0 rounded flex flex-col justify-center md:mr-5 lg:mr-0 space-y-5 lg:space-y-7">
                 <div className="flex flex-col items-center w-full md:space-y-1">
                   <span className="text-xl md:text-2xl font-semibold mt-2 text-gray-700">6 Months</span>
                   <span className="text-2xl md:text-3xl font-semibold text-gray-800">1,480 birr</span>
                 </div>
               <Link to="/Signup">
                  <button className=" py-2 w-full transition-colors duration-200 border border-green-600 rounded text-green-600 hover:bg-green-600 hover:text-white ">
                    Get Started
                    </button>
               </Link>
              </div>
              <div className="space-y-3 md:space-y-0 lg:space-y-3 text-sm md:flex md:items-center lg:flex-col md:justify-between lg:items-start  md:w-2/3 lg:w-full"> 
                <div className="space-y-3">
                  <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Unlimited Tender access</span>
                    </div>
                    <div className='flex items-center'>
                     <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                     <span>Daily Email alert</span>
                    </div>
                    <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Daily SMS alert</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Daily Telegram Notification</span>
                     </div>
               </div>
                  <div className="transition-all duration-300 space-y-3">
                     <div className='flex items-center'>
                       <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                       <span>Save Tenders</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>4 Languages</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>From All Over Ethiopia</span>
                     </div>
                      <div className='flex items-center'>
                         <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                         <span>Support Service 24/7</span>
                      </div>
                 </div>
                 
              </div>
            </div>
           </div>
         
          
          <div className="flex flex-col w-full max-w-[400px] md:w-full md:max-w-full lg:w-[370px] pb-8  md:pb-12  border border-[#664bc7]/30 bg-white hover:bg-blue-50/5 transition-colors duration-100 text-center space-y-3 rounded-md shadow-md overflow-hidden lg:scale-110">
             <div className="bg-[#664bc7] text-white font-semibold py-4 text-center">Buy Yearly and Save 60%</div>
             <div className="flex flex-col md:flex-row  lg:flex-col px-10 space-y-5 sm:space-y-5 md:space-y-0 lg:space-y-8 pt-5 lg:pt-0 ">
              <div className="w-full md:w-1/3 lg:w-full md:bg-blue-50/50  lg:bg-transparent md:p-3 lg:p-0 rounded flex flex-col justify-center md:mr-5 lg:mr-0 space-y-5 lg:space-y-7">
               <div className='flex flex-col items-center w-full md:space-y-1'>
                 <span className='text-xl md:text-2xl font-semibold mt-2 text-gray-700'>1 year</span>
                 <span className='text-xl md:text-2xl font-semibold text-gray-800'>2,360</span>
               </div>
               <Link to="/Signup">
                  <button className=" py-2 w-full transition-colors duration-200 bg-green-600 text-white hover:bg-green-700">Get Started</button>
               </Link>
              </div>
              <div className="space-y-3 md:space-y-0 lg:space-y-3 text-sm md:flex md:items-center lg:flex-col md:justify-between lg:items-start  md:w-2/3 lg:w-full">
                 <div className="space-y-3">
                    <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Unlimited Tender access</span>
                    </div>
                    <div className='flex items-center'>
                     <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                     <span>Daily Email alert</span>
                    </div>
                    <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Daily SMS alert</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>Daily Telegram Notification</span>
                     </div>
                 </div>
                 <div className="transition-all duration-300 space-y-3">
                     <div className='flex items-center'>
                       <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                       <span>Save Tenders</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>4 Languages</span>
                     </div>
                     <div className='flex items-center'>
                      <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                      <span>From All Over Ethiopia</span>
                     </div>
                      <div className='flex items-center'>
                         <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                         <span>Support Service 24/7</span>
                      </div>
                 </div>
               </div>
             </div>
           </div>
           
                      <div className="flex flex-col w-full max-w-[400px] md:w-full md:max-w-full lg:w-[370px] pb-8  md:pb-12  border border-[#664bc7]/30 bg-white hover:bg-blue-50/5 transition-colors duration-100 text-center space-y-3 rounded-md shadow-md overflow-hidden ">
                       <div className="flex flex-col md:flex-row  lg:flex-col px-10 space-y-5 sm:space-y-5 md:space-y-0 lg:space-y-8 pt-8  "> 
                         <div className="w-full md:w-1/3 lg:w-full md:bg-blue-50/50  lg:bg-transparent md:p-3 lg:p-0 rounded flex flex-col justify-center md:mr-5 lg:mr-0 space-y-5 lg:space-y-7">
                           <div className="flex flex-col items-center w-full md:space-y-1">
                             <span className="text-xl md:text-2xl font-semibold mt-2 text-gray-700">6 Months</span>
                             <span className="text-2xl md:text-3xl font-semibold text-gray-800">1,480 birr</span>
                            </div>
                            <Link to="/Signup">
                              <button className=" py-2 w-full transition-colors duration-200 border border-green-600 rounded text-green-600 hover:bg-green-600 hover:text-white ">
                                Get Started
                               </button>
                            </Link>
                         </div>
                         <div className="space-y-3 md:space-y-0 lg:space-y-3 text-sm md:flex md:items-center lg:flex-col md:justify-between lg:items-start  md:w-2/3 lg:w-full"> 
                          <div className="space-y-3">
                             <div className='flex items-center'>
                                 <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                 <span>Unlimited Tender access</span>
                               </div>
                               <div className='flex items-center'>
                                <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                <span>Daily Email alert</span>
                               </div>
                               <div className='flex items-center'>
                                 <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                 <span>Daily SMS alert</span>
                                </div>
                                <div className='flex items-center'>
                                 <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                 <span>Daily Telegram Notification</span>
                                </div>
                            </div>
                             <div className="transition-all duration-300 space-y-3">
                                <div className='flex items-center'>
                                  <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                  <span>Save Tenders</span>
                                </div>
                                <div className='flex items-center'>
                                 <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                 <span>4 Languages</span>
                                </div>
                                <div className='flex items-center'>
                                 <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                 <span>From All Over Ethiopia</span>
                                </div>
                                 <div className='flex items-center'>
                                    <img className="w-4  mr-2 " src="download.png" alt="checked"/>
                                    <span>Support Service 24/7</span>
                                 </div>
                             </div>
                            </div>
                         </div>
                       </div>
                       </div>
                       </div>
    
  )
}

export default Pricing
