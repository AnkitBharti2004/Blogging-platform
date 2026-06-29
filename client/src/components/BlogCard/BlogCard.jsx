import "./BlogCard.css";
import { Link } from "react-router-dom";

function BlogCard({ blog }) {

    return (
      
        <Link to={`/blog/${blog._id}` } className="blog-link">
        <div className="card">

            <img
                src={blog.image || "https://picsum.photos/400/250"}
                alt={blog.title}
            />

            <h2>{blog.title}</h2>

            <p>

                {blog.content.substring(0,100)}...

            </p>

            <h4>

                {blog.category}

            </h4>

            <small>

                By {blog.author.name}

            </small>
            
        </div>
         </Link>
    );
}

export default BlogCard;