import React, { useState } from "react";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

function App() {
  const [tab, setTab] = useState("text");

  return (
    <div style={{ padding: 20 }}>
      <h1>Pear Media AI Lab</h1>

      <button onClick={() => setTab("text")}>Creative Studio</button>
      <button onClick={() => setTab("image")}>Style Lab</button>

      {tab === "text" ? <WorkflowText /> : <WorkflowImage />}
    </div>
  );
}

export default App;