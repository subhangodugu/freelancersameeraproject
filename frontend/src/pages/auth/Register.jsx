import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../api/axios";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("freelancer");
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();

    const handleRegister = async () => {
        setMessage(null);
        try {
            const res = await API.post("/users/register/", {
                name,
                email,
                password,
                role,
            });

            localStorage.setItem("access_token", res.data.tokens.access);
            localStorage.setItem("refresh_token", res.data.tokens.refresh);
            localStorage.setItem("user", JSON.stringify(res.data.user));

            setMessage({ type: "success", text: "Account created! Redirecting to dashboard..." });
            setTimeout(() => navigate("/dashboard"), 800);
        } catch (error) {
            const detail = error?.response?.data?.error || error?.response?.data?.detail || "Registration failed. Please check your details.";
            setMessage({ type: "error", text: detail });
        }
    };

    return (
        <div style={{ backgroundColor: "#f5f5f5", minHeight: "calc(100vh - 80px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
            <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 10px 25px rgba(0,0,0,0.05)", width: "100%", maxWidth: "450px" }}>
                <h2 style={{ fontSize: "32px", fontWeight: "700", marginBottom: "24px", textAlign: "center" }}>Create Account</h2>

                {message && (
                    <div className={`toast-msg ${message.type}`} style={{ marginBottom: "16px" }}>
                        {message.text}
                    </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <input
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                    />
                    <input
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                    />
                    <input
                        placeholder="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                    />
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px", backgroundColor: "white" }}
                    >
                        <option value="freelancer">Freelancer</option>
                        <option value="recruiter">Recruiter</option>
                    </select>
                    <button
                        onClick={handleRegister}
                        style={{ backgroundColor: "#FFC700", border: "none", padding: "14px", borderRadius: "8px", fontSize: "16px", fontWeight: "700", cursor: "pointer", marginTop: "8px" }}
                    >
                        Register
                    </button>
                </div>

                <div className="auth-link">
                    Already have an account? <Link to="/login">Login here</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;
