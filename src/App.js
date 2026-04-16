import React from "react";
import Dashboard from "./components/Dashboard";
import Purchases from "./components/Purchases";
import Transfers from "./components/Transfers";
import Assignments from "./components/Assignments";
import "./App.css";

function App() {
  return (
    <div>
      <h1>Military Asset Management</h1>
      <Dashboard />
      <Purchases />
      <Transfers />
      <Assignments />
    </div>
  );
}

export default App;