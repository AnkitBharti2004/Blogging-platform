import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import "./SingleBlog.css";
import { useNavigate } from "react-router-dom";

function SingleBlog() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);

    useEffect(() => {

        fetchBlog();

    }, []);

    const user = JSON.parse(localStorage.getItem("user"));

    const fetchBlog = async () => {

        try {

            const res = await api.get(`/blog/${id}`);

            setBlog(res.data.blog);

        } catch (error) {

            console.log(error);

        }

    };

    if (!blog) {

        return <h2>Loading...</h2>;

    }

    const handleDelete = async () => {

    const confirmDelete = window.confirm("Delete this blog?");

    if (!confirmDelete) return;

    try {

        await api.delete(`/blog/${blog._id}`);

        alert("Blog Deleted");

        navigate("/");

    } catch (error) {

        alert(error.response?.data?.message || "Delete Failed");

    }

};

    return (

        <div className="single-blog">

            <img src={blog.image || "https://picsum.photos/700/400"} alt="" />

            <h1>{blog.title}</h1>

            <p><strong>Category:</strong> {blog.category}</p>

            <p><strong>Author:</strong> {blog.author.name}</p>

            <p>{blog.content}</p>

            {
                user && user.id === blog.author._id && (

                    <div style={{marginTop:"20px"}}>

                        <button
                            onClick={() => navigate(`/edit/${blog._id}`)}
                        >
                            Edit
                        </button>

                        <button
                            style={{marginLeft:"10px"}}
                            onClick={handleDelete}
                        >
                            Delete
                        </button>

                    </div>

                )
            }

        </div>

    );

}

export default SingleBlog;