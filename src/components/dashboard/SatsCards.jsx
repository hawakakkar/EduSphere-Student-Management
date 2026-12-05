import { FaBookOpen, FaTasks, FaCalendar, FaStar, FaArrowUp } from "react-icons/fa"
export default function SatsCards(){
    return(
        <>
        <div className="flex flex-row justify-between ml-40">
        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
        <FaBookOpen size={30} className="text-white"/>
        </div>
         <div className=" flex items-center flex-col p-3">
         <h1 className=" font-bold text-[#082050]">5</h1>
        <p className="text-[#082050] text-xs">My Courses</p>
        <div className="flex flex-row items-center">
        <FaArrowUp size={12} className="text-green-500 "/>
        <p className="text-[#082050] text-xs pl-1">1 new</p>
        </div>
         </div>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
            <FaCalendar size={30} className="text-white"/>
        </div>
            <div className="flex items-center flex-col p-3">
            <h1 className="text-[#082050] font-bold">12</h1>
            <p className="text-[#082050] text-xs">Upcoming Classes</p>
            <div>
                <div className="flex flex-row items-center">
            <FaArrowUp size={12} className="text-green-500 "/>
            <p className="text-[#082050] text-xs pl-1">2%</p>
                </div>
            </div>
            </div>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
            <FaTasks size={30} className="text-white"/>
        </div>
            <div className="flex flex-col p-3 items-center">
            <h1 className="text-[#082050] font-bold">3</h1>
            <p className="text-[#082050] text-xs">Assignments</p>

            <div className="flex flex-row items-center">
            <FaArrowUp size={12} className="text-green-500 "/>
            <p className="text-[#082050] text-xs pl-1">1 pending</p>
            </div>
            </div>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
        <FaStar size={30} className="text-white"/>
        </div>
       <div className="flex flex-col p-3 items-center">
       <h1 className="text-[#082050] font-bold">18.5</h1>
        <p className="text-[#082050] text-xs">My GPA</p>
        <div className="flex flex-row items-center">
        <FaArrowUp size={12} className="text-green-500 "/>
        <p className="text-[#082050] text-xs pl-1">2 pending</p>

        </div>
       </div>
        </div>
        </div>
        </>
    )
}