import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import ChatBox from "../../components/ChatBox";

function Applicants() {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeChat, setActiveChat] = useState(null); // { receiverId, receiverName, roomName }

    useEffect(() => {
        API.get(`/applications/job/${jobId}/`)
            .then((res) => {
                setApplicants(res.data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Failed to fetch applicants", error);
                setLoading(false);
            });
    }, [jobId]);

    const handleStatusUpdate = (appId, newStatus) => {
        API.put(`/applications/${appId}/status/`, { status: newStatus })
            .then(() => {
                setApplicants((prev) =>
                    prev.map((app) =>
                        app.id === appId ? { ...app, status: newStatus } : app
                    )
                );
            })
            .catch((error) => {
                console.error("Failed to update status", error);
                alert("Failed to update status.");
            });
    };

    return (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <div>
                    <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        Applicants Review
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px" }}>Reviewing candidates for Job #{jobId}</p>
                </div>
            </div>

            {loading ? (
                <p>Loading applicants...</p>
            ) : applicants.length === 0 ? (
                <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "16px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
                    <p style={{ fontSize: "18px", color: "#666" }}>No one has applied to this job yet.</p>
                </div>
            ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: "24px" }}>
                    {applicants.map((app) => (
                        <div key={app.id} style={{ backgroundColor: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column", gap: "15px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", borderBottom: "1px solid #eee", paddingBottom: "15px" }}>
                                <div>
                                    <h3 style={{ fontSize: "22px", fontWeight: "700", color: "#000", margin: "0 0 5px 0" }}>{app.freelancer_name}</h3>
                                    <p style={{ color: "#666", fontSize: "14px", margin: 0 }}>{app.freelancer_email}</p>
                                </div>
                                <span style={{
                                    fontWeight: "600",
                                    color: app.status === "pending" ? "#856404" : app.status === "accepted" ? "#155724" : "#721c24",
                                    backgroundColor: app.status === "pending" ? "#fff3cd" : app.status === "accepted" ? "#d4edda" : "#f8d7da",
                                    padding: "6px 12px",
                                    borderRadius: "50px",
                                    fontSize: "12px",
                                    textTransform: "capitalize"
                                }}>
                                    {app.status}
                                </span>
                            </div>

                            <div>
                                <p style={{ fontSize: "14px", color: "#333", margin: "0 0 10px 0" }}>
                                    <strong>Applied on:</strong> {new Date(app.applied_at).toLocaleDateString()}
                                </p>
                                {app.resume_snapshot && (
                                    <a href={app.resume_snapshot} target="_blank" rel="noreferrer" style={{ color: "#0056b3", textDecoration: "none", fontSize: "14px", display: "inline-block", backgroundColor: "#f0f7ff", padding: "8px 12px", borderRadius: "4px" }}>
                                        📄 View Resume
                                    </a>
                                )}
                            </div>

                            <div style={{ display: "flex", gap: "10px", marginTop: "auto", paddingTop: "15px" }}>
                                <button
                                    onClick={() => handleStatusUpdate(app.id, 'accepted')}
                                    disabled={app.status === 'accepted'}
                                    style={{ flex: 1, backgroundColor: app.status === 'accepted' ? "#ccc" : "#155724", color: "white", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "600", cursor: app.status === 'accepted' ? "not-allowed" : "pointer" }}
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={() => handleStatusUpdate(app.id, 'rejected')}
                                    disabled={app.status === 'rejected'}
                                    style={{ flex: 1, backgroundColor: app.status === 'rejected' ? "#ccc" : "#721c24", color: "white", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "600", cursor: app.status === 'rejected' ? "not-allowed" : "pointer" }}
                                >
                                    Reject
                                </button>
                                <button
                                    onClick={() => setActiveChat({
                                        receiverId: app.freelancer_id,
                                        receiverName: app.freelancer_name,
                                        roomName: `job_${jobId}_user_${app.freelancer_id}`
                                    })}
                                    style={{ flex: 1, backgroundColor: "#2563EB", color: "white", border: "none", padding: "10px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}
                                >
                                    💬 Message
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ChatBox Overlay */}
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

export default Applicants;
