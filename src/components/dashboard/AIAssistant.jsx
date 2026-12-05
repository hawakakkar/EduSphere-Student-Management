import backgroundImage from "../../assets/2b55810b7159212aeec64050a41ee9f1.jpg";
import {Send} from "lucide-react";
export default function AIAssistant(){
    return(
        <>
        <div className=" bg-white w-84 h-50 shadow-md  flex ml-18">
        <div style={{backgroundImage:`url(${backgroundImage})`}} className="items-center  w-full bg-no-repeat h-full boject-cover bg-cover rounded-xl">
            <div className="flex flex-row justify-between">
            <h1 className="text-white">AI Assistant</h1>
             <div>
                <h1 className="text-white">Online</h1>
            </div>
            </div>
             <div className="flex flex-col gap-2 mt-auto items-center">
                <p className="text-white bg-blue-900 rounded-xl">
                    Hello Sadaf! 
                    <br /> How I cna help you?
                </p>
                <p className="text-white bg-blue-700 rounded-xl">Check my grades</p>
                <p className="text-white bg-blue-700 rounded-xl">Study tips</p>
                <p className="text-white bg-blue-700 rounded-xl">Ask a question</p>
                 
                 
             </div>
             <div className="flex flex-row items-center  bg-[#082050] rounded-3xl p-1 w-60">
                    <input type="text" placeholder="Type your answer..."  className="text-white ml-3 focus:outline-none focus:border-0"/>
                    <Send size={15} className="text-white mr-3"/>
                 </div>
        </div>
        
        </div>
        </>
    )
}