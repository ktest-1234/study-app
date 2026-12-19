import { FaSearch, FaTasks, FaBookOpen, FaAngleDoubleRight, FaAngleDoubleLeft } from 'react-icons/fa'
import { GiProgression } from 'react-icons/gi'
import { MdOutlineDashboard, MdSettings, MdLogout, MdDragIndicator, MdOutlineExplore } from 'react-icons/md'
import { PiStudentFill } from 'react-icons/pi'
import { LuCalendarDays } from 'react-icons/lu'
import { FaBoltLightning } from 'react-icons/fa6'

import { useContext, useRef, useState } from 'react'
import { AuthContext } from './AuthContext'
import { handleDeleteRequest } from './fetch_api'
import { motion as m, useDragControls } from 'framer-motion'
import { div } from 'framer-motion/client'
import { Navigate, useNavigate } from 'react-router-dom'

function VerticalNavigationButton({ buttonLabel, buttonIcon: Icon, buttonOnClicked, isCollapsed, toDestination }){
    const navigate = useNavigate()
    const handleRouteChange = () => {
        navigate(toDestination);
    };
    if (!isCollapsed){
        return (
            <button className="inline-flex flex-row items-center gap-2 sm:gap-1 text-sm font-mono font-semibold bg-white text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200 h-10 rounded-md" onClick={!buttonOnClicked ? handleRouteChange : buttonOnClicked}>
                <Icon className='w-4 h-4 ml-2'/>
                {buttonLabel}
            </button>
        );
    } else {
        return (
            <button className='p-2 bg-white text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200 h-10 rounded-md' onClick={!buttonOnClicked ? handleRouteChange : buttonOnClicked}>
                <Icon className='w-4 h-4 ml-2'/>
            </button>
        );
    }
}


export default function VerticalNavigationBar({ authenticated }){
    const { authState, setIsAuthenticated, setTokens, setCurrentUser } = useContext(AuthContext);
    const [isCollapsed, setIsCollapsed] = useState(false)
    if (!authenticated){
        return <></>;
    }
    return (
        <div style={{"--nav-width": (!isCollapsed ? "300px" : "50px")}} className="flex flex-col gap-2 shadow-xl h-screen w-[--nav-width] sticky z-[1000] top-0">
            <div className="">

            </div>
            <VerticalNavigationButton buttonLabel='Dashboard' buttonIcon={MdOutlineDashboard} isCollapsed={isCollapsed} toDestination={'/dashboard'}/>
            <VerticalNavigationButton buttonLabel='My Courses' buttonIcon={FaTasks} isCollapsed={isCollapsed} toDestination={'/myCourses'}/>
            <VerticalNavigationButton buttonLabel='My Library' buttonIcon={FaBookOpen} isCollapsed={isCollapsed} toDestination={'/myLibrary'}/>
            <VerticalNavigationButton buttonLabel='Explore Courses' buttonIcon={MdOutlineExplore} isCollapsed={isCollapsed} toDestination={'/exploreCourses'}/>
            <VerticalNavigationButton buttonLabel='Practise' buttonIcon={FaBoltLightning} isCollapsed={isCollapsed} toDestination={'/practise'}/>

            <div className='h-10'></div>
            <div className='h-10'></div>
            <div className='h-10'></div>

            <VerticalNavigationButton buttonLabel='Settings' buttonIcon={MdSettings} isCollapsed={isCollapsed} toDestination={'/mySettings'}/>
            <VerticalNavigationButton buttonLabel='Logout' buttonIcon={MdLogout} isCollapsed={isCollapsed} buttonOnClicked={() => {
                async function Logout(){
                    setIsAuthenticated(false);
                    const response = await handleDeleteRequest({}, 'api/auth/users/logout/');
                };
                Logout();
            }}/>
            <button className='p-2 bg-white text-black hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600 hover:text-white hover:duration-200 h-10 rounded-md' onClick={() => setIsCollapsed(!isCollapsed)}>
                {isCollapsed ? <FaAngleDoubleRight className='w-4 h-4 ml-2' /> : <div className='inline-flex items-center gap-2 font-light'><FaAngleDoubleLeft className='w-4 h-4' /> Collapse Panel</div>}
            </button>
        </div>
    );
}
