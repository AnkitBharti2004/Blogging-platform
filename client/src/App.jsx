import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import CreateBlog from "./pages/CreateBlog/CreateBlog";
import SingleBlog from "./pages/SingleBlog/SingleBlog";
import Profile from "./pages/Profile/Profile";
import EditBlog from "./pages/EditBlog/EditBlog";
import Footer from  "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      
      <Route path="/register" element={<Register />} />
      
      <Route path="/create-blog" element={<CreateBlog />} />
      
      <Route path="/blog/:id" element={<SingleBlog />} />
      
      <Route path="/profile" element={<Profile />} />

      <Route path="/edit/:id" element={<EditBlog />} />
    </Routes>
    <Footer/>
    </>
  );
}

export default App;

