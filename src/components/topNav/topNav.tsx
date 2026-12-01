import { Link } from "react-router";
import "./topNav.css";

export const TopNav = () => {
  return (
    <header>
      <Link to="/">Home</Link>
      <Link to="/dogs">Dogs</Link>
    </header>
  );
};
