// import Navbar from "../../components/Navbar/Navbar";
// import Hero from "../../components/Hero/Hero";
// import BlogCard from "../../components/BlogCard/BlogCard";
// import Categories from "../../components/Categories/Categories";
// import Footer from "../../components/Footer/Footer";
 import "./Home.css";

import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import BlogCard from "../../components/BlogCard/BlogCard";

function Home() {

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {

        fetchBlogs();

    }, []);

    const fetchBlogs = async () => {

        try {

            const res = await api.get("/blog");

            setBlogs(res.data.blogs);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <>
            <Navbar />

            <div className="blog-container">

                {
                    blogs.map((blog) => (

                        <BlogCard
                            key={blog._id}
                            blog={blog}
                        />

                    ))
                }

            </div>

        </>

    );

}

export default Home;