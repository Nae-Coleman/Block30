const API = import.meta.env.VITE_API;

// Get all routines
export async function getRoutines() {
  const response = await fetch(API + "/routines");
  return response.json();
}

// Get single routine
export async function getRoutine(id) {
  const response = await fetch(API + "/routines/" + id);
  return response.json();
}

// Create a new routine
export async function createRoutine(token, routine) {
  const response = await fetch(API + "/routines", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(routine),
  });
  return response.json();
}

// Delete routine
export async function deleteRoutine(token, id) {
  const response = await fetch(API + "/routines/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });
  return response.json();
}

// Add set to a routine
export async function addSet(token, routineId, set) {
  const response = await fetch(`${API}/routines/${routineId}/activities`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(set),
  });
  return response.json();
}

// Delete a set
export async function deleteSet(token, routineActivityId) {
  const response = await fetch(
    API + "/routine_activities/" + routineActivityId,
    {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    }
  );
  return response.json();
}
