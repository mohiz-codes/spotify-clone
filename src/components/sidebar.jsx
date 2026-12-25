import { House,Search,Library } from "lucide-react"; 
import Plus from "../assets/plus.png";
import Heart from "../assets/heart.png";
import Save from "../assets/save.png";
import { FaSpotify } from "react-icons/fa";

const mainLinks = [
    { name: "Home", icon: House },
    { name: "Search", icon: Search },
    { name: "Your Library", icon: Library }
];

const libraryLinks = [
  { name: "Create Playlist", img: Plus },
  { name: "Liked Songs", img: Heart },
  { name: "Your Episodes", img: Save }
];

function Sidebar () {
    return (
        <div className="flex flex-col gap-6 max-w-[241px] min-h-[603px] h-full w-full bg-black ">

            <div className="max-w-[131px] justify-end flex items-center gap-2 pt-6 ">
                <FaSpotify size={43} className="text-white" />
                <span className="text-white font-bold text-xl">Spotify</span>
                
            </div>

            <div className="px-2 ">
                {mainLinks.map((item) => (
                    <div className="group flex items-center  gap-3 py-2 px-2 ">
                        <item.icon size={24} className="text-[#B3B3B3] group-hover:text-white" />
                        <span className="text-[#B3B3B3] font-medium group-hover:text-white">{item.name}</span>
                    </div>
                ))}
            </div>


            <div>

            <div className="px-2 ">
               {libraryLinks.map((item) => (
                    <div className="flex items-center gap-3 py-2 px-2 ">
                        <img src={item.img} alt={item.name} className="w-6 h-6" />
                        <span className="text-[#B3B3B3] font-medium hover:text-white">{item.name}</span>
                    </div>
                ))}
            </div>


            <div></div>

            </div>
        </div>
    )}
    export default Sidebar;