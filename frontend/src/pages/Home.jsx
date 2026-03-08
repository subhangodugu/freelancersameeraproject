import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
    const navigate = useNavigate();

    return (
        <section className="hero">
            {/* LEFT SIDE */}
            <div className="hero-left">
                <h1>
                    FreelanceHub <br /> Job Platform
                </h1>
                <p>Find freelancers or earn money with freelance work.</p>
                <div className="hero-buttons">
                    <button className="btn-black" onClick={() => navigate("/register")}>Hire a Freelancer</button>
                    <button className="btn-white" onClick={() => navigate("/register")}>Find Work</button>
                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hero-right">
                <img src="/hero_illustration.png" alt="freelance work" />
            </div>
        </section>
    );
}

export default Home;
