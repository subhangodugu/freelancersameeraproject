import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import ChatBox from "../../components/ChatBox";

function FreelancerDashboard() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeChat, setActiveChat] = useState(null);
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/applications/my/")
            .then((res) => {
                setApplications(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div style={{ marginBottom: "40px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                    <h1 style={{ fontSize: "40px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        Hey {user?.name?.split(' ')[0] || "Freelancer"} 👋
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px", margin: "0" }}>Track your applications and explore new opportunities.</p>
                </div>
                <button
                    onClick={() => navigate("/freelancer/jobs")}
                    style={{ backgroundColor: "#0B0B0B", color: "#FFC700", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "8px" }}
                >
                    <span style={{ fontSize: "18px" }}>🚀</span> Find More Work
                </button>
            </div>

            {/* Activity Overview Header Section */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "40px" }}>
                <div style={{ backgroundColor: "#0B0B0B", padding: "30px", borderRadius: "16px", color: "white", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", right: "-20px", top: "-20px", fontSize: "120px", opacity: "0.05" }}>💼</div>
                    <p style={{ fontSize: "15px", color: "#a0a0a0", fontWeight: "600", textTransform: "uppercase", marginBottom: "15px", letterSpacing: "1px" }}>Total Applications</p>
                    <h2 style={{ fontSize: "48px", fontWeight: "800", margin: "0", color: "#FFC700" }}>{applications.length}</h2>
                </div>
                <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", border: "1px solid #f0f0f0" }}>
                    <p style={{ fontSize: "15px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "15px", letterSpacing: "1px" }}>Pending Replies</p>
                    <h2 style={{ fontSize: "48px", fontWeight: "800", margin: "0", color: "#000" }}>
                        {applications.filter(app => app.status === 'pending').length}
                    </h2>
                </div>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: "16px", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", border: "1px solid #f0f0f0", overflow: "hidden" }}>
                <div style={{ padding: "24px 30px", borderBottom: "1px solid #f0f0f0", backgroundColor: "#fff" }}>
                    <h2 style={{ fontSize: "20px", fontWeight: "800", margin: "0", color: "#000" }}>Recent Activity</h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    {loading ? (
                        <div className="loading-spinner">Loading your applications...</div>
                    ) : applications.length === 0 ? (
                        <div style={{ padding: "60px 40px", textAlign: "center" }}>
                            <p style={{ fontSize: "16px", color: "#666", marginBottom: "20px" }}>You haven't applied to any jobs yet.</p>
                            <button
                                onClick={() => navigate("/freelancer/jobs")}
                                style={{ backgroundColor: "#0B0B0B", color: "#FFC700", border: "none", padding: "10px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}
                            >
                                Find Work Now
                            </button>
                        </div>
                    ) : (
                        applications.map((app) => (
                            <div key={app.id} style={{ padding: "24px 30px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                    <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "6px", color: "#000" }}>
                                        {app.job_title || `Application #${app.id}`}
                                    </h3>
                                    <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>
                                        {app.location && `📍 ${app.location}  ·  `}Applied: {new Date(app.applied_at).toLocaleDateString()}
                                    </p>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                    <span style={{
                                        fontWeight: "600",
                                        color: app.status === "pending" ? "#856404" : app.status === "accepted" ? "#155724" : "#721c24",
                                        backgroundColor: app.status === "pending" ? "#fff3cd" : app.status === "accepted" ? "#d4edda" : "#f8d7da",
                                        padding: "6px 14px",
                                        borderRadius: "50px",
                                        fontSize: "13px",
                                        textTransform: "capitalize"
                                    }}>
                                        {app.status}
                                    </span>
                                    <button
                                        onClick={() => setActiveChat({
                                            receiverId: app.recruiter_id,
                                            receiverName: app.recruiter_name || "Recruiter",
                                            roomName: `job_${app.job}_user_${user?.id}`
                                        })}
                                        style={{ backgroundColor: "#2563EB", color: "#fff", border: "none", padding: "6px 14px", borderRadius: "50px", fontWeight: "600", fontSize: "13px", cursor: "pointer" }}
                                    >
                                        💬 Chat
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {activeChat && (
                <ChatBox
                    roomName={activeChat.roomName}
                    receiverId={activeChat.receiverId}
                    receiverName={activeChat.receiverName}
                    onClose={() => setActiveChat(null)}
                />
            )}
        </div>
    );
}

export default FreelancerDashboard;
