import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function PostJob() {
    const navigate = useNavigate();
    const [message, setMessage] = useState(null);
    const [jobData, setJobData] = useState({
        job_title: "",
        job_description: "",
        location: "",
        salary_min: "",
        salary_max: "",
        experience_required_years: "",
    });

    const handleChange = (e) => {
        setJobData({ ...jobData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            await API.post("/jobs/create/", jobData);
            setMessage({ type: "success", text: "Job posted successfully! Redirecting..." });
            setTimeout(() => navigate("/recruiter/my-jobs"), 1000);
        } catch (error) {
            setMessage({ type: "error", text: "Failed to post job. Please check your data." });
        }
    };

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px 0" }}>
            <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.06)", width: "100%" }}>
                <h2 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "30px", textAlign: "center", letterSpacing: "-1px" }}>Post a New Job</h2>

                {message && (
                    <div className={`toast-msg ${message.type}`} style={{ marginBottom: "20px" }}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontWeight: "600", color: "#333" }}>Job Title</label>
                        <input
                            name="job_title"
                            placeholder="e.g. Senior React Developer"
                            onChange={handleChange}
                            required
                            style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontWeight: "600", color: "#333" }}>Location</label>
                        <input
                            name="location"
                            placeholder="e.g. Remote / New York"
                            onChange={handleChange}
                            required
                            style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                        />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <label style={{ fontWeight: "600", color: "#333" }}>Salary Min ($)</label>
                            <input
                                name="salary_min"
                                type="number"
                                placeholder="40000"
                                onChange={handleChange}
                                style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                            />
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                            <label style={{ fontWeight: "600", color: "#333" }}>Salary Max ($)</label>
                            <input
                                name="salary_max"
                                type="number"
                                placeholder="80000"
                                onChange={handleChange}
                                style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px" }}
                            />
                        </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{ fontWeight: "600", color: "#333" }}>Job Description</label>
                        <textarea
                            name="job_description"
                            placeholder="Describe the role and requirements..."
                            rows="4"
                            onChange={handleChange}
                            style={{ padding: "12px 16px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px", resize: "none" }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "16px", borderRadius: "8px", fontSize: "18px", fontWeight: "700", cursor: "pointer", marginTop: "10px", transition: "background 0.2s" }}
                    >
                        Publish Job Listing
                    </button>
                </form>
            </div>
        </div>
    );
}

export default PostJob;
