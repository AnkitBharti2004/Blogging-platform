import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import "./CreateBlog.css";

function CreateBlog() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        category: "",
        image: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await api.post("/blog/create", formData);

            alert(res.data.message);

            navigate("/");

        // } catch (error) {

        //     alert(error.response?.data?.message || "Something went wrong");

         }catch (error) {

            console.log(error);

            console.log(error.response);

            console.log(error.response?.data);

            alert(error.response?.data?.message || error.message);

        }
    };

    return (

        <div className="create-blog">

            <form onSubmit={handleSubmit}>

                <h2>Create Blog</h2>

                <input
                    type="text"
                    name="title"
                    placeholder="Blog Title"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="image"
                    placeholder="Image URL"
                    onChange={handleChange}
                />

                <textarea
                    name="content"
                    placeholder="Write your blog..."
                    rows="10"
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Publish Blog
                </button>

            </form>

        </div>

    );

}

export default CreateBlog;