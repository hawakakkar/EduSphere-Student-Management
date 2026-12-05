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
        <div className="p-3 space-y-2">
            <Welcombanner/>
            <SatsCards/>
            <div className="flex flex-row gap-y-2">
                <LearninProgress/>
                <UpcomingClasses/>
                <AIAssistant/>
            </div>

                <div className="flex flex-row gap-2">
                    <RecentActivities/>
                    <Library/>
                    <Annoucements/>
                </div>
        </div>
    )
}