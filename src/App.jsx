import { Routes, Route, Navigate } from "react-router-dom";

// import { usePage } from "./layout/PageContext";
import Layout from "./layout/Layout";
import Register from "./auth/Register";
import Login from "./auth/Login";
import ActivitiesPage from "./activities/ActivitiesPage";
import ActivityDetails from "./activities/ActivityDetails";
import Error404 from "./Error404.jsx";
import RoutinesPage from "./routines/RoutinesPage";
import RoutineDetails from "./routines/RoutinesDetails";
// import RoutinesPage from "./routines/RoutinesPage";
// import RoutineDetails from "./routines/RoutineDetails";

/**
 * Fitness Trackr is a platform where fitness enthusiasts can share their workouts and
 * discover new routines. Anyone can browse the site and make an account, and users with an
 * account will be able to upload and manage their own activities.
 */
// export default function App() {
//   const { page } = usePage();

//   if (page === "register") return <Register />;
//   if (page === "login") return <Login />;
//   if (page === "activities") return <ActivitiesPage />;

//   return <Error404 />;
// }

//You manually switched pages like this:
//if (page === "login") return <Login />;
//This is not real routing, just conditional rendering.

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/activities" />} />

        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="activities/:id" element={<ActivityDetails />} />

        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        <Route path="routines" element={<RoutinesPage />} />
        <Route path="routines/:id" element={<RoutineDetails />} />

        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}

//
//</Route>INSIDE the <Outlet /> inside Layout.jsx
//This creates a LAYOUT ROUTE.
//Everything inside <Route element={<Layout />}> will be rendered

//When someone visits "/", auto-redirect to /activities
