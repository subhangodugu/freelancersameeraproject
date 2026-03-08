import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function MyJobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/jobs/my/")
            .then((res) => {
                setJobs(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
                <div>
                    <h1 style={{ fontSize: "36px", fontWeight: "800", marginBottom: "8px", letterSpacing: "-1px" }}>
                        My Posted Jobs
                    </h1>
                    <p style={{ color: "#666", fontSize: "16px" }}>Manage all your job listings and track applicants.</p>
                </div>
                <button
                    onClick={() => navigate("/recruiter/post-job")}
                    style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer", boxShadow: "0 4px 10px rgba(37,99,235,0.2)" }}
                >
                    + Post New Job
                </button>
            </div>

            {/* Stats Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", marginBottom: "40px" }}>
                <div style={{ backgroundColor: "white", padding: "20px 24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", borderLeft: "4px solid #2563EB" }}>
                    <p style={{ fontSize: "13px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "6px" }}>Total Listings</p>
                    <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0, color: "#0F172A" }}>{jobs.length}</h2>
                </div>
                <div style={{ backgroundColor: "white", padding: "20px 24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", borderLeft: "4px solid #10B981" }}>
                    <p style={{ fontSize: "13px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "6px" }}>Total Applicants</p>
                    <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0, color: "#0F172A" }}>{jobs.reduce((sum, j) => sum + (j.applicant_count || 0), 0)}</h2>
                </div>
                <div style={{ backgroundColor: "white", padding: "20px 24px", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.04)", borderLeft: "4px solid #F59E0B" }}>
                    <p style={{ fontSize: "13px", color: "#666", fontWeight: "600", textTransform: "uppercase", marginBottom: "6px" }}>Avg. Applicants/Job</p>
                    <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0, color: "#0F172A" }}>
                        {jobs.length > 0 ? (jobs.reduce((sum, j) => sum + (j.applicant_count || 0), 0) / jobs.length).toFixed(1) : "0"}
                    </h2>
                </div>
            </div>

            {/* Job Cards */}
            {loading ? (
                <p style={{ textAlign: "center", color: "#999" }}>Loading your jobs...</p>
            ) : jobs.length === 0 ? (
                <div style={{ backgroundColor: "white", padding: "60px 40px", borderRadius: "16px", textAlign: "center", boxShadow: "0 4px 15px rgba(0,0,0,0.03)" }}>
                    <p style={{ fontSize: "18px", color: "#666", marginBottom: "20px" }}>You haven't posted any jobs yet.</p>
                    <button
                        onClick={() => navigate("/recruiter/post-job")}
                        style={{ backgroundColor: "#2563EB", color: "white", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "600", cursor: "pointer" }}
                    >
                        Post Your First Job
                    </button>
                </div>
            ) : (
                <div style={{ backgroundColor: "white", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", overflow: "hidden" }}>
                    <div style={{ padding: "20px 28px", borderBottom: "1px solid #f0f0f0", backgroundColor: "#0F172A", color: "white" }}>
                        <h3 style={{ margin: 0, fontWeight: "700", fontSize: "16px" }}>All Listings</h3>
                    </div>
                    {jobs.map((job) => (
                        <div key={job.id} style={{ padding: "24px 28px", borderBottom: "1px solid #f5f5f5", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                                <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "6px", color: "#000" }}>{job.job_title}</h3>
                                <p style={{ color: "#888", fontSize: "14px", margin: 0 }}>
                                    📍 {job.location} &nbsp;·&nbsp; 📅 Posted: {new Date(job.created_at).toLocaleDateString()} &nbsp;·&nbsp;
                                    <strong style={{ color: "#2563EB" }}>👥 {job.applicant_count || 0} applicant(s)</strong>
                                </p>
                            </div>
                            <button
                                onClick={() => navigate(`/recruiter/applicants/${job.id}`)}
                                style={{ backgroundColor: "#F0F7FF", color: "#2563EB", border: "1px solid #BFDBFE", padding: "8px 20px", borderRadius: "8px", fontWeight: "600", cursor: "pointer", fontSize: "14px" }}
                            >
                                Review Applicants →
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyJobs;
