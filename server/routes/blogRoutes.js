const express = require("express");
const protect = require("../middleware/authMiddleware");
const { createBlog ,getAllBlogs ,getSingleBlog ,updateBlog ,deleteBlog} = require("../controllers/blogController");

const router = express.Router();

// router.get("/create", protect, (req, res) => {

//     res.json({
//         success:true,
//         message:"Welcome, Authorized User",
//         user:req.user
//     });

// });
router.get("/",getAllBlogs);

router.get("/:id",getSingleBlog);

router.put("/:id",protect,updateBlog);

router.delete("/:id", protect ,deleteBlog);

router.post("/create",protect,createBlog);


module.exports = router;