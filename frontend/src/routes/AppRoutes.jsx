import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import BrowseJobs from "../pages/freelancer/BrowseJobs";
import PostJob from "../pages/recruiter/PostJob";

import Applicants from "../pages/recruiter/Applicants";
import MyJobs from "../pages/recruiter/MyJobs";
import FreelancerDashboard from "../pages/dashboard/FreelancerDashboard";
import RecruiterDashboard from "../pages/dashboard/RecruiterDashboard";
import FreelancerProfile from "../pages/profile/FreelancerProfile";
import RecruiterProfile from "../pages/profile/RecruiterProfile";

const DashboardRouter = () => {
    const userString = localStorage.getItem("user");
    if (!userString) return <Navigate to="/login" replace />;

    const user = JSON.parse(userString);
    return user.role === "recruiter" ? <Navigate to="/recruiter/dashboard" replace /> : <Navigate to="/freelancer/dashboard" replace />;
};

const ProtectedRoute = ({ children }) => {
    const user = localStorage.getItem("user");
    if (!user) return <Navigate to="/login" replace />;

    return <DashboardLayout>{children}</DashboardLayout>;
};

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes with standard Navbar */}
                <Route path="/" element={<MainLayout><Home /></MainLayout>} />
                <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
                <Route path="/register" element={<MainLayout><Register /></MainLayout>} />

                {/* Public Browse Jobs (linked in Navbar as "Find Work") */}
                <Route path="/jobs" element={<MainLayout><BrowseJobs /></MainLayout>} />

                {/* Central Traffic Director */}
                <Route path="/dashboard" element={<DashboardRouter />} />

                {/* Freelancer Namespace */}
                <Route path="/freelancer/dashboard" element={<ProtectedRoute><FreelancerDashboard /></ProtectedRoute>} />
                <Route path="/freelancer/jobs" element={<ProtectedRoute><BrowseJobs /></ProtectedRoute>} />
                <Route path="/freelancer/profile" element={<ProtectedRoute><FreelancerProfile /></ProtectedRoute>} />

                {/* Recruiter Namespace */}
                <Route path="/recruiter/dashboard" element={<ProtectedRoute><RecruiterDashboard /></ProtectedRoute>} />
                <Route path="/recruiter/post-job" element={<ProtectedRoute><PostJob /></ProtectedRoute>} />
                <Route path="/recruiter/my-jobs" element={<ProtectedRoute><MyJobs /></ProtectedRoute>} />
                <Route path="/recruiter/applicants/:jobId" element={<ProtectedRoute><Applicants /></ProtectedRoute>} />
                <Route path="/recruiter/profile" element={<ProtectedRoute><RecruiterProfile /></ProtectedRoute>} />

                {/* 404 Catch-all → redirect to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
