import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

const App = () => {
  return (
    <Router>
      <header className="bg-primary text-white text-center py-3">
        <h1>My User App</h1>
        <nav>
          <Link to="/" className="text-white mx-2">
            Home
          </Link>
          <Link to="/users" className="text-white mx-2">
            Users
          </Link>
          <Link to="/about" className="text-white mx-2">
            About
          </Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
};

export default App;
