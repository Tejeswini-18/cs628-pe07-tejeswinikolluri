import { Link, Outlet } from "react-router-dom";

function CitiesList({ cities }) {
  return (
    <div className="card">
      <h2>Cities List</h2>

      <ul>
        {cities.map((city) => (
          <li key={city.id}>
            <Link to={`${city.id}`}>
              {city.name}
            </Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
}

export default CitiesList;