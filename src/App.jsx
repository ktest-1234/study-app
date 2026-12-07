import Login from "./Login";
import Signup from "./Signup";
import VerticalNavigationBar from "./VerticalNavigationBar";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { checkAccessToken } from "./authTokenApi";
import LoadingPage from './LoadingPage'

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
            <VerticalNavigationBar authenticated={authState.isAuthenticated}/>
            <Routes>
                <Route element={ <ProtectedRoute isAuthenticated={authState.isAuthenticated} isCheckingAuth={isCheckingAuth} /> }>
                    <Route path="/" element={<Navigate to={'/dashboard'} replace/>}/>
                    <Route path="/dashboard" element={<h2>Dashboard</h2>} />
                    <Route path="/myCourses" element={<h2>My Courses</h2>} />
                    <Route path="/myLibrary" element={<h2>My Library</h2>} />
                    <Route path="/exploreCourses" element={<h2>Explore Courses</h2>} />
                    <Route path="/practise" element={<h2>Practise</h2>} />
                    <Route path="/mySettings" element={<h2>Settings</h2>} />
                </Route>
                <Route element={ <PublicRoute isAuthenticated={authState.isAuthenticated} isCheckingAuth={isCheckingAuth} /> }>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App