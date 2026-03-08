import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function RecruiterDashboard() {
    const [jobs, setJobs] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/jobs/my/").then((res) => setJobs(res.data));
    }, []);

    return (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div style={{ marginBottom: "40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                    <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        Recruiter Dashboard
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px" }}>Manage your job postings and applicant pipeline.</p>
                </div>
                <button
                    onClick={() => navigate("/recruiter/post-job")}
                    style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 10px rgba(37,99,235,0.2)" }}
                >
                    + Post New Job
                </button>
            </div>

            {/* Analytics Header Section */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" }}>
                <div style={{ backgroundColor: "white", padding: "24px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", borderLeft: "4px solid #2563EB" }}>
                    <p style={{ fontSize: "14px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "10px" }}>Total Jobs Posted</p>
                    <h2 style={{ fontSize: "32px", fontWeight: "800", margin: "0", color: "#0F172A" }}>{jobs.length}</h2>
                </div>
                <div style={{ backgroundColor: "white", padding: "24px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", borderLeft: "4px solid #10B981" }}>
                    <p style={{ fontSize: "14px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "10px" }}>Active Listings</p>
                    <h2 style={{ fontSize: "32px", fontWeight: "800", margin: "0", color: "#0F172A" }}>{jobs.length}</h2>
                </div>
                <div style={{ backgroundColor: "white", padding: "24px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", borderLeft: "4px solid #F59E0B" }}>
                    <p style={{ fontSize: "14px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "10px" }}>Total Applicants</p>
                    <h2 style={{ fontSize: "32px", fontWeight: "800", margin: "0", color: "#0F172A" }}>{jobs.reduce((sum, job) => sum + (job.applicant_count || 0), 0)}</h2>
                </div>
            </div>

            <div style={{ backgroundColor: "white", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", overflow: "hidden" }}>
                <div style={{ padding: "24px 30px", borderBottom: "1px solid #f0f0f0", backgroundColor: "#0F172A", color: "white" }}>
                    <h2 style={{ fontSize: "18px", fontWeight: "700", margin: "0" }}>My Posted Jobs Pipeline</h2>
                </div>

                <div style={{ display: "flex", flexDirection: "column" }}>
                    {jobs.length === 0 ? (
                        <div style={{ padding: "60px 40px", textAlign: "center" }}>
                            <p style={{ fontSize: "16px", color: "#666", marginBottom: "20px" }}>You haven't posted any jobs yet.</p>
                            <button
                                onClick={() => navigate("/recruiter/post-job")}
                                style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "10px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}
                            >
                                Post a Job
                            </button>
                        </div>
                    ) : (
                        jobs.map((job) => (
                            <div key={job.id} style={{ padding: "24px 30px", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <div>
                                    <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "6px", color: "#000" }}>{job.job_title}</h3>
                                    <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>{job.location} | Posted: {new Date(job.created_at).toLocaleDateString()}</p>
                                </div>
                                <div style={{ display: "flex", gap: "12px" }}>
                                    <button
                                        onClick={() => navigate(`/recruiter/applicants/${job.id}`)}
                                        style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}
                                    >
                                        View Applicants
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecruiterDashboard;
