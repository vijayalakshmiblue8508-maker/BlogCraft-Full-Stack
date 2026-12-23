import { useEffect, useState } from "react";

function App() {
  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => response.json())
      .then((data) => {
        setApiStatus(data.ok ? "API Connected" : "API Error");
      })
      .catch(() => {
        setApiStatus("API Connection Failed");
      });
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>BlogCraft</h1>
      <p>Full Stack Blog Application</p>
      <h3>{apiStatus}</h3>
    </div>
  );
}

export default App;