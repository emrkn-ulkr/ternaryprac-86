import { useState } from "react";

export default function App() {

  const [favBeverage, setFavBeverage] = useState("");
  const handleBeverageChange = (event) => {
    setFavBeverage(event.target.value);
  };

  return (
    <div>
      <h3>Favori içeceğiniz nedir?</h3>
      <form>
        <label>
          <input
            type="radio"
            name="favBeverage"
            value="Gazoz"
            onChange={handleBeverageChange}
          />
          Gazoz
        </label>
        <label>
          <input
            type="radio"
            name="favBeverage"
            value="Ayran"
            onChange={handleBeverageChange}
          />
          Ayran
        </label>
      </form>
      <label>
        <input
          type="radio"
          name="favBeverage"
          value="limonata"
          onChange={handleBeverageChange}
        />Limonata
      </label>
      <p>
        {favBeverage === "" ? "Seçim yapılmadı!" : `Favori içeceğiniz:${favBeverage}`}

      </p>
    </div>
  );
}

