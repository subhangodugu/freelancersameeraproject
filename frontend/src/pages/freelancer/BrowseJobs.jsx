import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function BrowseJobs() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [applyMsg, setApplyMsg] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        API.get("/jobs/")
            .then((res) => {
                setJobs(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const handleApply = async (jobId) => {
        const token = localStorage.getItem("access_token");
        if (!token) {
            setApplyMsg({ [jobId]: { type: "error", text: "Please log in to apply." } });
            setTimeout(() => navigate("/login"), 1200);
            return;
        }

        try {
            await API.post("/applications/apply/", {
                job: jobId,
                resume_snapshot: "https://example.com/resume.pdf"
            });
            setApplyMsg({ [jobId]: { type: "success", text: "Application submitted! ✓" } });
        } catch (error) {
            const msg = error?.response?.data?.error || "You may have already applied to this job.";
            setApplyMsg({ [jobId]: { type: "error", text: msg } });
        }
    };

    const filteredJobs = jobs.filter((job) => {
        const q = search.toLowerCase();
        return (
            job.job_title?.toLowerCase().includes(q) ||
            job.location?.toLowerCase().includes(q)
        );
    });

    return (
        <div style={{ backgroundColor: "#f5f5f5", minHeight: "calc(100vh - 80px)", padding: "60px 20px" }}>
            <div style={{ maxWidth: "1200px", margin: "auto" }}>
                <h1 style={{ fontSize: "48px", fontWeight: "800", marginBottom: "16px", letterSpacing: "-1px" }}>Browse Available Jobs</h1>

                {/* Search Bar */}
                <div style={{ marginBottom: "40px", position: "relative" }}>
                    <input
                        type="text"
                        placeholder="🔍 Search by title or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "14px 20px",
                            borderRadius: "12px",
                            border: "1px solid #e0e0e0",
                            fontSize: "16px",
                            backgroundColor: "white",
                            boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                            outline: "none",
                            boxSizing: "border-box",
                        }}
                    />
                </div>

                {loading ? (
                    <div className="loading-spinner">Loading jobs...</div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "24px" }}>
                        {filteredJobs.length === 0 ? (
                            <p style={{ gridColumn: "1/-1", color: "#999", padding: "20px 0" }}>{search ? `No jobs matching "${search}"` : "No jobs available."}</p>
                        ) : (
                            filteredJobs.map((job) => (
                                <div key={job.id} style={{ backgroundColor: "white", padding: "30px", borderRadius: "16px", boxShadow: "0 4px 15px rgba(0,0,0,0.03)", transition: "transform 0.2s, box-shadow 0.2s" }}
                                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)"; }}
                                    onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.03)"; }}
                                >
                                    <h2 style={{ fontSize: "24px", fontWeight: "700", marginBottom: "12px", color: "#000" }}>{job.job_title}</h2>
                                    <p style={{ color: "#666", marginBottom: "20px", lineHeight: "1.6" }}>{job.job_description || "No description provided."}</p>

                                    {applyMsg[job.id] && (
                                        <div className={`toast-msg ${applyMsg[job.id].type}`} style={{ marginBottom: "16px" }}>
                                            {applyMsg[job.id].text}
                                        </div>
                                    )}

                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #eee", paddingTop: "20px" }}>
                                        <span style={{ fontWeight: "600", color: "#333", backgroundColor: "#FFC700", padding: "4px 12px", borderRadius: "50px", fontSize: "14px" }}>
                                            {job.location}
                                        </span>
                                        <button
                                            onClick={() => handleApply(job.id)}
                                            style={{ color: "#000", fontWeight: "700", border: "none", background: "none", cursor: "pointer", fontSize: "15px", transition: "color 0.2s" }}
                                            onMouseEnter={(e) => e.target.style.color = "#2563EB"}
                                            onMouseLeave={(e) => e.target.style.color = "#000"}
                                        >
                                            Apply Now →
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default BrowseJobs;
