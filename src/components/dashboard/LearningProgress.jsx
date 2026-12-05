import { TrendingUp} from "lucide-react"
import { FaChevronDown } from "react-icons/fa"
export default function LearninProgress({Percentage=76}){
    const radius = 48;
    const circuference = 2*Math.PI*radius;
    const strockDashoffest = circuference -(Percentage / 100)* circuference;
    return(
        <>
        <div className=" bg-white w-100 h-50 shadow-md flex flex-col ml-40 rounded-xl relative">
                <div className="ml-6 mt-2 flex flex-row ">
                <TrendingUp size={20} className="text-[#082050] mr-2 mt-1"/>
                <p className="text-[#082050] font-bold mr-6">My Learning Progress</p>
                
                  <div className="bg-gray-200 rounded-4xl w-[120px] h-8 flex items-center pl-2 justify-between pr-2 text-xs">
                    <p> This semester</p>
                        <FaChevronDown size={10}/>
                    </div>

                    </div>
                     


                   <div className="flex items-center gap-6 px-6 justify-between">
                   <div className="flex relative items-center justify-center w-[120px] h-[120px] shrink-0">
                    <svg className="w-[120px] h-[120px]">
                    <circle cx={60} cy={60} r={radius} fill="transparent" stroke="#082050" strokeWidth={12} strokeDashoffset={strockDashoffest} strokeDasharray={circuference} strokeLinecap="round" className="transition-all duration-700 ease-out"/>
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                    <p className="text-[#082050] text-xl font-bold">
                            {Percentage}%
                        </p>
                        <p className="text-[10px] text-[#082050]">
                            Overall Progress
                        </p>    
                  
                    </div >
                </div>
                <div className="flex flex-col gap-3">
                        <div className="flex flex-row ">
                        <p className="text-xs text-[#082050]">completed</p>
                        <p className="text-xs text-[#082050] font-bold ml-4">76%</p>
                        </div>
                        <div  className="flex flex-row ">
                        <p className="text-xs text-[#082050]">In Progress</p>
                        <p className="text-xs text-[#082050] font-bold ml-4">14%</p>
                        </div>
                       <div  className="flex flex-row ">
                       <p className="text-xs text-[#082050]">Not Started</p>
                       <p className="text-xs text-[#082050] font-bold ml-4">10%</p>
                       </div>
                    </div>
                   </div>
                      


        </div>
        </>
    )
}