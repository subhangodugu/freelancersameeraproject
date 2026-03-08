import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function RecruiterProfile() {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        API.get("/jobs/my/").then((res) => setJobs(res.data)).catch(() => { });
    }, []);

    if (!user) {
        navigate("/login");
        return null;
    }

    const totalApplicants = jobs.reduce((sum, j) => sum + (j.applicant_count || 0), 0);

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <div>
                    <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        Company Profile
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px" }}>Manage your recruiter settings and organization details.</p>
                </div>
                <button style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "10px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}>
                    Edit Details
                </button>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", overflow: "hidden" }}>
                {/* Dark banner */}
                <div style={{ backgroundColor: "#0F172A", padding: "40px 30px", position: "relative" }}>
                    <div style={{
                        position: "absolute", bottom: "-40px", left: "30px",
                        width: "80px", height: "80px",
                        backgroundColor: "#2563EB", borderRadius: "12px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "32px", color: "white", fontWeight: "800",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}>
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                </div>

                {/* Info section */}
                <div style={{ padding: "60px 30px 30px 30px" }}>
                    <h2 style={{ fontSize: "28px", fontWeight: "800", marginBottom: "5px", color: "#000" }}>{user.name}</h2>
                    <p style={{ color: "#666", fontSize: "15px", marginBottom: "20px" }}>{user.email}</p>

                    <span style={{ backgroundColor: "#EFF6FF", color: "#2563EB", padding: "6px 14px", borderRadius: "50px", fontSize: "13px", fontWeight: "600", letterSpacing: "0.5px" }}>
                        VERIFIED RECRUITER
                    </span>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "40px", borderTop: "1px solid #f0f0f0", paddingTop: "30px" }}>
                        <div>
                            <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Company Overview</label>
                            <p style={{ margin: 0, color: "#333", lineHeight: "1.6" }}>
                                Actively hiring top-tier freelance talent for technical projects.
                            </p>
                        </div>

                        <div>
                            <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Live Hiring Metrics</label>
                            <div style={{ display: "flex", gap: "16px" }}>
                                <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "8px", flex: 1, textAlign: "center" }}>
                                    <span style={{ display: "block", fontSize: "28px", fontWeight: "800", color: "#0F172A" }}>{jobs.length}</span>
                                    <span style={{ fontSize: "11px", color: "#666", fontWeight: "600", textTransform: "uppercase" }}>Jobs Posted</span>
                                </div>
                                <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "8px", flex: 1, textAlign: "center" }}>
                                    <span style={{ display: "block", fontSize: "28px", fontWeight: "800", color: "#2563EB" }}>{totalApplicants}</span>
                                    <span style={{ fontSize: "11px", color: "#666", fontWeight: "600", textTransform: "uppercase" }}>Total Applicants</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecruiterProfile;
