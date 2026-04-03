import React from "react";

function Health() {
  const status = { status: "ok" };

  return (
    <div className="container">
      <h1>Health Check</h1>
      <pre>{JSON.stringify(status, null, 2)}</pre>
    </div>
  );
}

export default Health;
