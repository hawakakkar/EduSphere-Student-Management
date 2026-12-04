import Welcombanner from "../components/dashboard/welcombanner";
import Library from "../components/dashboard/Library";
import AIAssistant from "../components/dashboard/AIAssistant";
import LearninProgress from "../components/dashboard/LearningProgress";
import UpcomingClasses from "../components/dashboard/UpcomingClasses";
import dashboard from "../components/dashboard/dashboard";
import SatsCards from "../components/dashboard/SatsCards";
import RecentActivities from "../components/dashboard/RecentActivities";
import Annoucements from "../components/dashboard/Annoucements";
export default function Dashboard(){
    return(
        <div className="p-6 space-y-6">
            <Welcombanner/>
            <SatsCards/>
            <div className="grid grid-cols-1 gap-5">
                <LearninProgress/>
                <AIAssistant/>
                <div className="grid grid-cols-1 gap-5">
                    <RecentActivities/>
                    <Annoucements/>
                    <Library/>
                </div>
            </div>
        </div>
    )
}