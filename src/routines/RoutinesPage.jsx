import { useEffect, useState } from "react";
import { getRoutines, createRoutine } from "../api/routines";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

/** Displays all routines and lets logged-in users create new ones */
export default function RoutinesPage() {
  const { token } = useAuth(); // know if user is logged in
  const [routines, setRoutines] = useState([]);
  const [error, setError] = useState(null);

  // form state
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");

  // load routines on page load
  useEffect(() => {
    async function loadRoutines() {
      try {
        const data = await getRoutines();
        setRoutines(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadRoutines();
  }, []);

  // handle form submit
  async function handleCreate(e) {
    e.preventDefault();
    setError(null);
    try {
      await createRoutine(token, { name, goal });
      setName("");
      setGoal("");
      const updated = await getRoutines(); // refresh list
      setRoutines(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Routines</h1>

      {error && <p role="alert">{error}</p>}

      {/* Form visible only when logged in */}
      {token && (
        <form onSubmit={handleCreate}>
          <label>
            Name:
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
          <label>
            Goal:
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              required
            />
          </label>
          <button>Create Routine</button>
        </form>
      )}

      {/* List of all routines */}
      <ul>
        {routines.map((routine) => (
          <li key={routine.id}>
            <Link to={`/routines/${routine.id}`}>{routine.name}</Link>
            <p>{routine.goal}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

//React Hooks
//useState → Stores routines, form inputs, and errors.
//useEffect → Loads all routines once when the component mounts.

//API Functions
// getRoutines() → Fetches all routines from the backend.
// createRoutine() → Creates a new routine (token required).

// Conditionals
// The <form> only appears if the user is logged in (checks token).

// React Router
// <Link to={/routines/${routine.id}}>
// Lets you click any routine name to go to its detail page.
