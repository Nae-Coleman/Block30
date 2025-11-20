import { useAuth } from "../auth/AuthContext";
import { Link, useNavigate } from "react-router-dom";

/** Navbar with site navigation links */
export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login"); // this redirection after logging out
  }

  return (
    <header>
      <p>Fitness Trackr</p>
      <nav>
        <Link to="/activities">Activities</Link>
        <Link to="/routines">Routines</Link>

        {token ? (
          <button onClick={handleLogout}>Log out</button>
        ) : (
          <>
            <Link to="register">Register</Link>
            <Link to="login">Login</Link>
          </>
        )}
      </nav>
    </header>
  );
}

//The Navbar is a navigation header that lets users switch pages in your app without reloading the page.
//In React Router, navigation works using client-side routing.
//Clicking a link updates the URL
//React Router loads a different component
//The page does not reload
//Keeps the SPA (Single Page Application) feel
//
//Why We Use useNavigate()
//Sometimes you don't want a clickable link — you want to navigate after
// an action, like logout.

//The Navbar changes depending on whether the user is logged in:
//If the user has a token:
//Show:
//Activities
//Log out button
//If the user does not have a token:
//Show:
//Register
//Login

//Why Navbar Lives in <Layout>
//Because:
//It appears on every page
//You don’t want to rewrite it in every component
//React Router injects page content into <Outlet />
//Layout surrounds all routes

//The Role of AuthContext Inside Navbar
//Navbar needs:
//token
//To know if the user is logged in.
//logout()
//So it can run logout + redirect.
