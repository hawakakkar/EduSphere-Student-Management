
import { FaArrowRight, FaCalendar } from "react-icons/fa"
export default function RecentActivities() {
    return (
        <>
            <div className="bg-white w-84 h-34  shadow-md ml-40 rounded-md justify-between mt-4">
                    <div className="flex flex-row justify-between bg-white rounded-2xl shadow-2xl h-8">
                <div className="flex flex-row ml-6">
                <FaCalendar size={14} className="mt-1"/>
                <h1 className="text-[#082050] font-bold ml-1">Recent Activities</h1>
                </div>
                   <div className="flex flex-row">
                  
            <p className="text-blue-600 font-bold mr-2">View All</p>
            <FaArrowRight size={12} className="text-blue-600 mt-1.5 mr-3"/>
            </div>
           
                    </div>
                    
                    <div className="text-[#082050] flex flex-row ml-4 justify-between mt-4 mr-3 mb-2">
                    <p className="text-xs">Your completed: <span className="font-bold text-xs">Calculus Quiz</span></p>
                    <p className="text-[9px]">2 hours ago</p>
                    </div>

                    <div className="text-[#082050] flex flex-row ml-4 justify-between mr-3 mb-2">
                    <p className="text-xs">Assignment Submitted: <span className="font-bold text-xs">Physics Lab Report</span></p>
                    <p className="text-[9px]">1 day ago</p>
                    </div>

                    <div className="text-[#082050] flex flex-row ml-4 justify-between mr-3 mb-2">
                    <p className="text-xs">New annoucement: <span className="font-bold text-xs">Exam Schedule</span></p>
                    <p className="text-[9px]">2 days ago</p>
                    </div>
                </div>
                
            </>
            )
}