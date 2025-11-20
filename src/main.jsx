import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./auth/AuthContext";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>
);

//Browser router must wrap the entire app. Because React Router needs to “take control” of navigation.
//Everything inside it becomes part of the routing system
//PageProvider is removed because we are removing pagecontext and react router takes place of that
//Layout will be handled inside the App.jsx using Routes
//PageContext existed only to simulate a router
//BrowserRouter turns your app into a multi-page application without actually reloading the page.
//When the URL changes, React Router changes the component shown.

//Why wrap the whole app?
//Routing must see everything, including:
//Navigation bar
//Pages
//AuthProvider
//All nested routes

//Why we removed PageContext?
//Because
//PageContext was a fake router
//React Router is a real router
//Routes change the screen automatically

//
