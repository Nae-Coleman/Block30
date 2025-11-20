import { Link } from "react-router-dom";

export default function ActivityList({ activities }) {
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          {/* Each activity name links to its own detail page */}
          <Link to={`/activities/${activity.id}`}>{activity.name}</Link>
        </li>
      ))}
    </ul>
  );
}

//Now, this file’s only job is to list clickable activities that lead to a new route (like /activities/3).
