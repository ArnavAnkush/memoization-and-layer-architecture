import React, { useState } from "react";
import Home from "./components/Home";
import About from "./components/About";

const App = () => {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState({ name: "Raghav", id: 790 });

  console.log("App Rendering");
  return (
    <div>
      <h1>Memoization</h1>
      <h2>Count is {count} </h2>
      <h2>Name is {users.name}</h2>
      <button onClick={() => setUsers({ ...users, name: "Ranjeet" })}>
        Change Name{" "}
      </button>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Home users={users} />
      <About users={users} />
    </div>
  );
};

export default App;
