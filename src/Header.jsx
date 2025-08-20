import "./Header.css";

function Header({ setActiveSection }) {
  return (
    <div className="nav">
      <div>
        <h3>My Portfolio
        </h3>
      </div>
      <div>
        <ul>
          <li onClick={() => setActiveSection("Home")}>Home</li>
          <li onClick={() => setActiveSection("Projects")}>Projects</li>
          <li onClick={() => setActiveSection("Blog")}>Blog</li>
          <li onClick={() => setActiveSection("Contact")}>Contact</li>
        </ul>
      </div>
    </div>
  );
}

export default Header;
