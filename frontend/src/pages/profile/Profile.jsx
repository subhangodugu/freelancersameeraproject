import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    const navigate = useNavigate();

    if (!user) {
        navigate("/login");
        return null;
    }

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto", backgroundColor: "white", padding: "40px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
            <h1 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "20px", color: "#000" }}>My Profile</h1>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                    <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Full Name</label>
                    <div style={{ padding: "12px", backgroundColor: "#f9f9f9", border: "1px solid #eee", borderRadius: "8px", fontSize: "16px" }}>
                        {user.name}
                    </div>
                </div>

                <div>
                    <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Email Address</label>
                    <div style={{ padding: "12px", backgroundColor: "#f9f9f9", border: "1px solid #eee", borderRadius: "8px", fontSize: "16px" }}>
                        {user.email}
                    </div>
                </div>

                <div>
                    <label style={{ fontSize: "14px", color: "#666", fontWeight: "600", display: "block", marginBottom: "8px" }}>Account Type</label>
                    <div style={{
                        display: "inline-block",
                        padding: "6px 16px",
                        backgroundColor: user.role === "freelancer" ? "#e0f7fa" : "#fff3cd",
                        color: user.role === "freelancer" ? "#006064" : "#856404",
                        border: "1px solid",
                        borderColor: user.role === "freelancer" ? "#b2ebf2" : "#ffeeba",
                        borderRadius: "50px",
                        fontSize: "14px",
                        textTransform: "capitalize",
                        fontWeight: "600"
                    }}>
                        {user.role}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
