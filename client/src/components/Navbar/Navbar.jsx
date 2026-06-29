import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <nav className="navbar">

            <Link to="/" className="logo">
                BlogApp
            </Link>

            <div>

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