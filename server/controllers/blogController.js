const Blog = require("../models/Blog");

const createBlog = async (req, res) => {
  try {
    const { title, content, category, image } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields"
      });
    }

    const blog = await Blog.create({
      title,
      content,
      category,
      image,
      author: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Blog Created Successfully",
      blog
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("author", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: blogs.length,
      blogs,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getSingleBlog = async (req, res) => {
    try {

        const blog = await Blog.findById(req.params.id)
            .populate("author", "name email");

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        res.status(200).json({
            success: true,
            blog
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

const updateBlog = async (req, res) => {
    try {

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        // Sirf owner update kar sakta hai
        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized"
            });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Blog Updated Successfully",
            blog: updatedBlog
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

const deleteBlog = async (req, res) => {
    try {

        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: "Blog not found"
            });
        }

        // Sirf blog owner delete kar sakta hai
        if (blog.author.toString() !== req.user.id) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized"
            });
        }

        await Blog.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Blog Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

module.exports = {
  createBlog ,
  getAllBlogs,
  getSingleBlog ,
  updateBlog ,
  deleteBlog
};