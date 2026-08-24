import { useParams } from "react-router-dom";

function CityDetails({ cities }) {
  const { id } = useParams();

  const city = cities.find(
    (city) => city.id === parseInt(id)
  );

  if (!city) {
    return <p>Select a city.</p>;
  }

  return (
    <div>
      <h2>{city.name} Details</h2>

      <p>
        <strong>Country:</strong> {city.country}
      </p>

      <p>
        <strong>Population:</strong> {city.population}
      </p>
    </div>
  );
}

export default CityDetails;