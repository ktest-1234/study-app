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


// function NavigationButton({ icon: Icon, name, path }){
//     function handleRouteChange(e, path){
//         e.preventDefault();
//         <Navigate to={path}/>
//     }
//     return (
//         <button className='col-start-1 bg-blue-700 hover:bg-blue-950 inline-flex items-baseline h-[50px] hover:cursor-pointer transition-colors duration-100 gap-1' onClick={(e) => handleRouteChange(e, path)}>
//             <Icon className='w-3 h-3 ml-2' />
//             {name}
//         </button>
//     )
// }

// function LogoutButton(){
//     const { authState, setIsAuthenticated, setTokens, setCurrentUser } = useContext(AuthContext);
//     async function Logout(){
//         setIsAuthenticated(false);
//         const response = await handleDeleteRequest({}, 'api/auth/users/logout/');
//     }
//     return(
//         <button className='col-start-1 bg-blue-700 hover:bg-blue-950 inline-flex items-baseline h-[50px] hover:cursor-pointer transition-colors duration-100 gap-1 ' onClick={() => {
//             Logout();
//         }}>
//             <MdLogout className='w-3 h-3 ml-2' />
//             Logout
//         </button>
//     )
// }

// function ProfileSection({ username, picture }){
//     return (
//         <div className='col-start-1 rounded-full w-6 h-6 m-3'>
//             {picture ? picture : <PiStudentFill className='w-5 h-5' />}
//             <br />
//             {username}
//         </div>
//     );
// }

// function HeroSection({ onDrag, dragRef }){
//     const dragControls = useDragControls()
//     return (
//         <m.aside
//             className="col-start-1 row-start-1 w-[250px] z-20 grid grid-rows-11 grid-cols-[230px_20px] bg-blue-700 text-white drop-shadow-lg font-light rounded-md font-mono touch-none"
//             drag='x'
//             dragConstraints={{left:-230, right:0}}
//             dragElastic={0}
//             dragMomentum={false}
//             dragControls={dragControls}
//             dragListener={false}
//             onDrag={onDrag}
//         >   
//             <ProfileSection username={JSON.parse(localStorage.getItem('currentUser'))?.username} picture={null} />
            
//             <div className='col-start-1'></div>

//             <NavigationButton icon={MdOutlineDashboard} name='Dashboard'/>
//             <NavigationButton icon={MdOutlineDashboard} name='My Library'/>
//             <NavigationButton icon={FaTasks} name='My Courses'/>
//             <NavigationButton icon={FaSearch} name='Find Courses' />
//             <NavigationButton icon={GiProgression} name='My Progress' />

//             <div className='col-start-1'></div>
//             <div className='col-start-1'></div>

//             <NavigationButton icon={MdSettings} name='Settings' />
//             <LogoutButton />

//             <MdDragIndicator
//                 className='col-start-2 row-span-full flex justify-center items-center h-screen touch-none bg-blue-700'
//                 onPointerDown={(e) => dragControls.start(e)}
//             />
//         </m.aside>
//     );
// }

// function MainWindow(){
//     return (
//         <main className="grid grid-rows-3 grid-cols-3">
//             <div className="col-span-full row-span-1 drop-shadow-xl rounded-md bg-slate-100 m-3 flex items-center justify-center">
//                 <p className='font-bold font-mono text-black'>
//                     Welcome Back, User!
//                     <br /> Let's continue where you have left off!
//                 </p>
//             </div>
//             <h2>Recommended Courses</h2>
//             <h2>Current Courses</h2>
//         </main>
//     );
// }

// export default function HomeProfile(){
//     const [heroOnScreen, setHeroOnScreen] = useState(250)
//     return(
//         <div className='grid'>
//             <HeroSection onDrag={(event, info) => {
//                 if (info.point.x <= 20){
//                     setHeroOnScreen(20 + 5);
//                 } else if (info.point.x >= 250){
//                     setHeroOnScreen(250);
//                 } else {
//                     setHeroOnScreen(info.point.x + 5);
//                 }
//             }} />
//             <div style={{"--hero":`${heroOnScreen}px`}} className={"col-start-1 row-start-1 z-0 grid grid-cols-[var(--hero)_1fr] min-h-screen bg-white w-screen"}>
//                 <div className='h-screen'></div>
//                 <MainWindow />
//             </div>
//         </div>
//     )
// }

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
