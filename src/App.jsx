import { useState } from "react";
import "./App.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Home from "./Home.jsx";
import Projects from "./Projects.jsx";
import Blog from "./Blog.jsx";
import Contact from "./Contact.jsx";

function App() {
  const [activeSection, setActiveSection] = useState("Home");

  return (
    <div className="first">
      <Header setActiveSection={setActiveSection} />

      <div className="main">
        {activeSection === "Home" && <Home />}
        {activeSection === "Projects" && <Projects />}
        {activeSection === "Blog" && <Blog />}
        {activeSection === "Contact" && <Contact />}
      </div>

      <Footer className="footer" />
    </div>
  );
}

export default App;
