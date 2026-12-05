import { FaUserCircle, FaUser } from "react-icons/fa";
import { SettingsIcon, CircleHelp, LogOut, HelpCircle } from "lucide-react";
export default function dashboard(){
    return(
        <>
        <div className="bg-white rounded-lg shadow-md">
            <div className="flex flex-row">
                <FaUserCircle size={15}/>
                <p>Student</p>
            </div>
            <div className="flex flex-row">
                <FaUser size={12}/>
                <p>My Profile</p>
            </div>
            <div className="flex flex-row">
                <SettingsIcon size={12}/>
                <p>Seeting</p>
            </div>
            <div className="flex flex-row">
                <CircleHelp size={12}/>
                <p>Help & Support</p>
            </div>
            <div className="flex flex-row">
                <LogOut/>
                <p >LogOut</p>
            </div>
        </div>
        </>
    )
}