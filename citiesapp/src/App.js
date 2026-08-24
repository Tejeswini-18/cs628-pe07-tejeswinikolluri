import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import CitiesList from "./components/CitiesList";
import CityDetails from "./components/CityDetails";
import AddCity from "./components/AddCity";

import citiesData from "./data/cities";

import "./App.css";

function App() {
  const [cities, setCities] = useState(citiesData);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        <Route
          path="/cities"
          element={<CitiesList cities={cities} />}
        >
          <Route
            path=":id"
            element={<CityDetails cities={cities} />}
          />
        </Route>

        <Route
          path="/add-city"
          element={
            <AddCity
              cities={cities}
              setCities={setCities}
            />
          }
        />

        <Route
          path="*"
          element={<CitiesList cities={cities} />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;