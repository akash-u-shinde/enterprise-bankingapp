import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/health")
      .then(res => res.json())
      .then(data => setMessage(data.status));
  }, []);

  return (
    <div>
      <h1>Enterprise Banking App</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
