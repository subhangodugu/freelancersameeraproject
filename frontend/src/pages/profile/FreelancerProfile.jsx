import { useState } from "react";
import { useNavigate } from "react-router-dom";

function FreelancerProfile() {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    const navigate = useNavigate();

    if (!user) {
        navigate("/login");
        return null;
    }

    return (
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <div>
                    <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        My Profile
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px" }}>Manage your public freelancer identity.</p>
                </div>
                <button style={{ backgroundColor: "#0B0B0B", color: "#FFC700", border: "none", padding: "10px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}>
                    Edit Profile
                </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "30px" }}>
                <div style={{ backgroundColor: "#0B0B0B", color: "white", padding: "30px", borderRadius: "16px", textAlign: "center" }}>
                    <div style={{ width: "100px", height: "100px", backgroundColor: "#333", borderRadius: "50%", margin: "0 auto 20px" }}></div>
                    <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "5px", color: "#FFC700" }}>{user.name}</h2>
                    <p style={{ color: "#aaa", fontSize: "14px", marginBottom: "20px" }}>{user.email}</p>
                    <div style={{ padding: "8px", backgroundColor: "rgba(255, 199, 0, 0.15)", color: "#FFC700", borderRadius: "8px", fontWeight: "600", fontSize: "14px", letterSpacing: "1px" }}>
                        FREELANCER
                    </div>
                </div>

                <div style={{ backgroundColor: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "20px", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>About Me</h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                        <div>
                            <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Bio</label>
                            <p style={{ margin: 0, color: "#333", lineHeight: "1.6" }}>
                                I am an experienced professional looking for exciting freelance opportunities. I specialize in delivering high-quality work on time. (Placeholder Bio)
                            </p>
                        </div>

                        <div>
                            <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Top Skills</label>
                            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                                {["React", "Node.js", "UI/UX", "Problem Solving"].map(skill => (
                                    <span key={skill} style={{ backgroundColor: "#f0f0f0", padding: "6px 14px", borderRadius: "50px", fontSize: "13px", fontWeight: "500" }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Hourly Rate</label>
                            <p style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: "#000" }}>$45 / hr</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default FreelancerProfile;
