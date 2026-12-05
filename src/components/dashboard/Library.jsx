import { FaBookOpen, FaArrowRight, FaReact } from "react-icons/fa"
import { Laptop, Presentation, LibraryBig } from "lucide-react"
export default function Library(){
    return(
        <>
        <div className="bg-white w-98 h-26 h-auto shadow-md rounded-md ml-4 mt-4">
            <div className="flex flex-row justify-between mb-2">
            <div className="flex flex-row">
            <LibraryBig size={18} className="ml-4 mr-1 mt-1"/>
            <h1 className="text-[#082050] font-bold">Library</h1>
            </div>
<div className="flex flex-row ">
                 
           <p className="text-blue-600 font-bold mr-2">View All</p>
           <FaArrowRight size={12} className="text-blue-600 mt-1.5 mr-3"/>
           </div>
            </div>
            <div className="flex flex-row justify-around pb-2">
            <div className="flex flex-col bg-gray-100 w-20 h-24 rounded-2xl justify-center items-center">
            <FaBookOpen size={38} className="text-blue-600"/>
            <h1 className="font-bold text-[#082050] text-xs">Calculus</h1>
            <p className="text-xs text-[#082050]">PDF</p>
            </div>

            <div className="flex flex-col bg-gray-100 w-20 h-24 rounded-2xl justify-center items-center">
            <FaReact size={38} className="text-blue-600"/>
            <h1 className="font-bold text-[#082050] text-xs">Physic</h1>
            <p className="text-xs text-[#082050]">PDF</p>
            </div>

            <div className="flex flex-col bg-gray-100 w-20 h-24 rounded-2xl justify-center items-center">
            <Laptop size={40} className="text-blue-600"/>
            <h1 className="font-bold text-[#082050] text-xs">Computer</h1>
            <p className="text-xs text-[#082050]">Scince PDF</p>
            </div>

            <div className="flex flex-col bg-gray-100 w-20 h-24 rounded-2xl justify-center items-center">
            <Presentation size={34} className="text-blue-600"/>
            <h1 className="font-bold text-[#082050] text-xs">Mathematics</h1>
            <p className="text-xs text-[#082050]">Slides</p>
            </div>
            </div>
        </div>
        </>
    )
}