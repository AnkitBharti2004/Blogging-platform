import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import "./EditBlog.css";

function EditBlog() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        image: "",
        content: ""
    });

    useEffect(() => {
        fetchBlog();
    }, []);

    const fetchBlog = async () => {

        try {

            const res = await api.get(`/blog/${id}`);

            setFormData({
                title: res.data.blog.title,
                category: res.data.blog.category,
                image: res.data.blog.image,
                content: res.data.blog.content
            });

        } catch (error) {
            console.log(error);
        }

    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.put(`/blog/${id}`, formData);

            alert("Blog Updated Successfully");

            navigate(`/blog/${id}`);

        } catch (error) {

            alert(error.response?.data?.message || "Update Failed");

        }

    };

    return (

        <div className="edit-blog">

            <form onSubmit={handleSubmit}>

                <h2>Edit Blog</h2>

                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Title"
                />

                <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                />

                <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Image URL"
                />

                <textarea
                    rows="10"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Content"
                />

                <button type="submit">

                    Update Blog

                </button>

            </form>

        </div>

    );

}

export default EditBlog;