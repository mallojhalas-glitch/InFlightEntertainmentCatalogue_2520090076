import { useState, useEffect } from "react";

function Sync() {
  const [lastSync, setLastSync] = useState("");

  useEffect(() => {
    const savedSync =
      localStorage.getItem("lastSync");

    if (savedSync) {
      setLastSync(savedSync);
    }
  }, []);

  const handleSync = () => {
    const currentTime =
      new Date().toLocaleString();

    localStorage.setItem(
      "lastSync",
      currentTime
    );

    setLastSync(currentTime);

    alert("Sync Completed");
  };

  return (
    <div className="container">
      <h1>Sync Mock</h1>

      <p>
        Last Sync:
        {" "}
        {lastSync || "No Sync Yet"}
      </p>

      <button onClick={handleSync}>
        Sync Now
      </button>
    </div>
  );
}

export default Sync;