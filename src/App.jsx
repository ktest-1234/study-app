import Login from "./LoginPage";
import Signup from "./SignupPage";
import VerticalNavigationBar from "./VerticalNavigationBar";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { checkAccessToken } from "./authTokenApi";
import LoadingPage from './LoadingPage'
import SettingsPage from "./SettingsPage";
import DashboardPage from "./DashboardPage"
import MyCoursesPage from "./MyCoursesPage"
import MyLibraryPage from "./MyLibraryPage"
import ExploreCoursesPage from "./ExploreCoursesPage"


const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function ProtectedRoute({ isAuthenticated, isCheckingAuth }) {
    if (isCheckingAuth){
        return (
            <LoadingPage>
                <h4>Please wait, we are trying to connect you to the server.... Thank you.</h4>
            </LoadingPage>
        )
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

function PublicRoute({ isAuthenticated, isCheckingAuth }) {
    if (isCheckingAuth){
        return (
            <LoadingPage>
                <h4>Please wait, we are trying to connect you to the server.... Thank you.</h4>
            </LoadingPage>
        )
    }

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }
    return <Outlet />;
}

function App() {
    const { authState, setIsAuthenticated, setCurrentUser } = useContext(AuthContext);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            await delay(2000);
            checkAccessToken(setIsAuthenticated, setIsCheckingAuth);
        }
        fetchData();
    }, []);

    return(
        <BrowserRouter>
            <div className="flex min-h-screen w-full">
                <VerticalNavigationBar authenticated={authState.isAuthenticated}/>
                <div className="flex-1 min-w-0 scroll-smooth">
                    <Routes>
                        <Route element={ <ProtectedRoute isAuthenticated={authState.isAuthenticated} isCheckingAuth={isCheckingAuth} /> }>
                            <Route path="/" element={<Navigate to={'/dashboard'} replace/>}/>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/myCourses" element={<MyCoursesPage />} />
                            <Route path="/myLibrary" element={<MyLibraryPage />} />
                            <Route path="/exploreCourses" element={<ExploreCoursesPage />} />
                            <Route path="/practise" element={<></>} />
                            <Route path="/mySettings" element={<SettingsPage />} />
                        </Route>
                        <Route element={ <PublicRoute isAuthenticated={authState.isAuthenticated} isCheckingAuth={isCheckingAuth} /> }>
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                        </Route>
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    )
}

export default App