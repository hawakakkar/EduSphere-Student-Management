import { FaBookOpen, FaTasks, FaCalendar, FaStar } from "react-icons/fa"
export default function SatsCards(){
    return(
        <>
        <div className="flex flex-row justify-between ml-40">
        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
        <FaBookOpen size={30} className="text-white"/>
        </div>
        <h1>5</h1>
        <p>My Courses</p>
        <p>1 new</p>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
            <FaCalendar size={30} className="text-white"/>
        </div>
            <h1>12</h1>
            <p>Upcoming Classes</p>
            <p>2%</p>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
            <FaTasks size={30} className="text-white"/>
        </div>
            <h1>3</h1>
            <p>Assignments</p>
            <p>1 pending</p>
        </div>

        <div className=" bg-white w-66 h-26 shadow-md rounded-xl flex items-center">
        <div className="bg-[#082050] rounded-full w-14 h-14 flex justify-center items-center ml-8">
        <FaStar size={30} className="text-white"/>
        </div>
        <h1>18.5</h1>
        <p>My GPA</p>
        <p>2 pending</p>
        </div>
        </div>
        </>
    )
}