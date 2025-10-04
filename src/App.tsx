import React from "react";
import ArtworkTable from "./components/ArtworkTable";
import "primereact/resources/themes/saga-blue/theme.css"; // PrimeReact theme
import "primereact/resources/primereact.min.css";           // PrimeReact core css
import "primeicons/primeicons.css";                         // PrimeIcons

const App: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Artwork Data Table</h1>
      <ArtworkTable />
    </div>
  );
};

export default App;
