import { FaSearch,FaBell, FaSun, FaUserCircle, FaChevronDown,FaArrowRight } from "react-icons/fa"
import backgroundImage from "../../assets/IMG-20261204-WA0002.jpg"
import { ArrowRight } from "lucide-react"
export default function Welcombanner(){
    return(
       <>
        <div className="flex flex-row justify-between ">
        <div className="flex items-center bg-gray-100 px-4 w-90 rounded-4xl ml-40">
            <FaSearch className="text-gray-500"/>
            <input type="text" placeholder="Search anythings..." className="bg-transparent outline-0 px-3 w-full"/>
        </div>
    <div className="flex items-center gap-3">
    <div className="bg-gray-200 rounded-4xl w-10 h-10 flex justify-center items-center">
        <FaSun size={25}/>
        </div>
        <div className="bg-gray-200 rounded-4xl w-10 h-10 flex justify-center items-center">
        <FaBell size={25}/>
        </div>
        <div className="bg-gray-200 rounded-4xl w-[150px] h-11 flex items-center pl-2 justify-between pr-2">
        <FaUserCircle size={30}/>
        <FaChevronDown size={13}/>

    </div>
    
    </div>
        </div>
        <div style={{backgroundImage:`url(${backgroundImage})`}}  className='bg-no-repeat h-40 flex flex-col overflow-hidden rounded-2xl ml-40 justify-center px-8 my-6 bg-[size:100%_100%] shadow-md'>
            <h1 className="text-white text-3xl font-bold">Sadaf Rahimi👋</h1>
            <p className="text-white textxs pb-2">Keep going! You're deing great this semestar</p>
            <button className=" bg-white rounded-4xl w-45 flex flex-row justify-center items-center p-2">
               <p className="font-bold">
               View My Courses
               </p>
                <FaArrowRight size={20} className="text-[#082050 ] pl-2"/>
            </button>
            
            </div>
       </>
    )
}