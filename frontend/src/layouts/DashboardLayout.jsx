import { Link, useLocation, useNavigate } from "react-router-dom";
import "./DashboardLayout.css";

function DashboardLayout({ children }) {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
        navigate("/");
    };

    if (!user) return <>{children}</>;

    const freelancerLinks = [
        { name: "Dashboard", path: "/freelancer/dashboard", icon: "📊" },
        { name: "Browse Jobs", path: "/freelancer/jobs", icon: "🔍" },
        { name: "My Profile", path: "/freelancer/profile", icon: "👤" },
    ];

    const recruiterLinks = [
        { name: "Dashboard", path: "/recruiter/dashboard", icon: "📊" },
        { name: "Post Job", path: "/recruiter/post-job", icon: "➕" },
        { name: "My Posted Jobs", path: "/recruiter/my-jobs", icon: "📋" },
        { name: "My Profile", path: "/recruiter/profile", icon: "👤" },
    ];

    const sidebarLinks = user.role === "recruiter" ? recruiterLinks : freelancerLinks;

    return (
        <div className={`dashboard-layout theme-${user.role}`}>
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h2>FreelanceHub</h2>
                    <span className="role-badge">{user.role}</span>
                </div>

                <nav className="sidebar-nav">
                    {sidebarLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`nav-item ${location.pathname === link.path ? "active" : ""}`}
                        >
                            <span className="nav-icon">{link.icon}</span>
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="logout-btn">
                        <span className="nav-icon">🚪</span> Logout
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                {children}
            </main>
        </div>
    );
}

export default DashboardLayout;
