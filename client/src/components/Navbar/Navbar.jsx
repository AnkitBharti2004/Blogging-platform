import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (
           
        <nav className="navbar">
          
            <Link to="/" className="logo">
                <img src= "/uqby13m1.png"  alt="logo" className="logo-img"/>
            </Link>

            <div>
                <button onClick={() => {
                        if (window.history.state && window.history.state.idx > 0) {
                            navigate(-1);
                        } else {
                            navigate("/");
                        }
                    }}>
                     ← Back
                </button>

                {
                    user ? (
                        <>
                            <Link to="/create-blog">Create Blog</Link>

                            <button
                                onClick={() => {

                                    localStorage.clear();

                                    window.location.reload();

                                }}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>

                            <Link to="/register">Register</Link>
                        </>
                    )
                }

            </div>

        </nav>

    );

}

export default Navbar;