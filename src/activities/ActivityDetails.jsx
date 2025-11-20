import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { id } = useParams(); // get dynamic segment from URL
  const navigate = useNavigate(); // redirect after delete
  const { token } = useAuth(); // know if user is logged in

  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  // Fetch activity on page load
  useEffect(() => {
    async function load() {
      try {
        const data = await getActivity(id);
        setActivity(data);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, [id]);

  // Delete handler
  async function tryDelete() {
    try {
      await deleteActivity(token, id);
      navigate("/activities"); // redirect after delete
    } catch (err) {
      alert(err.message);
    }
  }

  if (error) return <p>Error: {error}</p>;
  if (!activity) return <p>Loading...</p>;

  return (
    <section>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <p>
        <strong>Created by:</strong> {activity.creatorName}
      </p>

      {token && <button onClick={tryDelete}>Delete Activity</button>}

      <button onClick={() => navigate("/activities")}>
        Back to Activities
      </button>
    </section>
  );
}

//Imports:
//useParams() → grabs the id from the URL (/activities/:id).
//useNavigate() → lets you programmatically redirect after deleting.
//getActivity() → fetches one activity’s data.
//deleteActivity() → deletes it (requires a valid token).
//useAuth() → provides access to the logged-in user’s token.

//Fetching the Activity: useeffect
//runs once on mount (and again if the id changes).
//Fetches the specific activity by ID from the API.
//Updates state or shows an error if something fails.

//Deleting the Activity:
//Only logged-in users see the delete button.
//If clicked, calls the API to delete the activity.
//Then redirects back to the list (/activities).

//Rendering the Page:
//Shows: The activity’s name, description, and creator.
//“Delete” button only if logged in.
//“Loading...” or error if something goes wrong.
