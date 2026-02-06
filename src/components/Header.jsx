import { Link } from "react-router-dom";

const Header = () => (
  <header
    className="font-serif flex items-center justify-between px-8 py-4 
                     bg-gradient-to-b from-purple-200 to-white border-b-2 border-purple-300 shadow"
  >
    <Link to="/" className="text-4xl font-bold cursor-pointer text-purple-700">
      Task App
    </Link>

    <Link
      to="/tasks"
      className="border-2 border-purple-300 px-6 py-2 rounded text-purple-700 
                 hover:bg-purple-100 transition-colors font-medium"
    >
      All Task
    </Link>
  </header>
);

export default Header;
