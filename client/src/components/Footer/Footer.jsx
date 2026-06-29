// import
// function Footer(){

// return(

// <footer>

// <h3>

// © 2026 BlogHub

// </h3>

// </footer>

// )

// }

// export default Footer;
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>My Blogging Platform</h3>
        <p>Share your thoughts with the world.</p>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;