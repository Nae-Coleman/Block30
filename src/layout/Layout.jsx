import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";

/** The shared layout for all pages of the app */
export default function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

//<Outlet /> is where the child route appears.
//Layout is the wrapper around every page (Navbar + content).
//No more {children} — React Router handles content placement.
