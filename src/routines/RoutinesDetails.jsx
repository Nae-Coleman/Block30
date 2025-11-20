import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRoutine, deleteRoutine, addSet, deleteSet } from "../api/routines";
import { getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function RoutineDetails() {
  const { id } = useParams(); // from the URL (like /routines/2)
  const navigate = useNavigate();
  const { token } = useAuth();

  const [routine, setRoutine] = useState(null);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState(null);
  const [activityId, setActivityId] = useState("");
  const [count, setCount] = useState("");

  // Load the routine details and available activities
  useEffect(() => {
    async function load() {
      try {
        const [routineData, activityData] = await Promise.all([
          getRoutine(id),
          getActivities(),
        ]);
        setRoutine(routineData);
        setActivities(activityData);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, [id]);

  // Delete the routine
  async function handleDelete() {
    try {
      await deleteRoutine(token, id);
      navigate("/routines"); // Go back after deleting
    } catch (err) {
      setError(err.message);
    }
  }

  // Add a new set to the routine
  async function handleAddSet(e) {
    e.preventDefault();
    try {
      await addSet(token, id, { activityId, count });
      const updated = await getRoutine(id); // refresh the routine
      setRoutine(updated);
      setActivityId("");
      setCount("");
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete an individual set
  async function handleDeleteSet(routineActivityId) {
    try {
      await deleteSet(token, routineActivityId);
      const updated = await getRoutine(id);
      setRoutine(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  if (error) return <p>Error: {error}</p>;
  if (!routine) return <p>Loading...</p>;

  return (
    <section>
      <h1>{routine.name}</h1>
      <p>
        <strong>Goal:</strong> {routine.goal}
      </p>
      <p>
        <strong>Created by:</strong> {routine.creatorName}
      </p>

      {/* Delete routine button for logged-in user */}
      {token && <button onClick={handleDelete}>Delete Routine</button>}

      <h2>Sets</h2>
      {routine.activities?.length > 0 ? (
        <ul>
          {routine.activities.map((set) => (
            <li key={set.routineActivityId}>
              {set.name} - {set.count}
              {token && (
                <button onClick={() => handleDeleteSet(set.routineActivityId)}>
                  Delete Set
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No sets yet — add one below!</p>
      )}

      {/* Add Set Form */}
      {token && (
        <form onSubmit={handleAddSet}>
          <select
            value={activityId}
            onChange={(e) => setActivityId(e.target.value)}
            required
          >
            <option value="">Select an activity</option>
            {activities.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            placeholder="Reps"
            required
          />

          <button>Add Set</button>
        </form>
      )}
    </section>
  );
}

//React Router
// useParams() → grabs the :id part of the URL (like /routines/2).
// useNavigate() → allows redirecting programmatically (after delete).

//API Functions
// getRoutine(id) → loads one routine and its sets.
// addSet() → attaches a new activity to this routine.
// deleteSet() → removes a single set.
// deleteRoutine() → removes the entire routine.

//React State
// routine → stores the current routine.
// activities → used to populate the dropdown.
// activityId and count → represent the form fields for adding a set.

//Conditional Rendering
//The "delete" buttons and form are only shown if token exists (user logged in).
