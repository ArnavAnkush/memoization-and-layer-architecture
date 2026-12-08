import React, { useCallback, useState } from "react";
import Home from "./components/Home";
import About from "./components/About";

const App = () => {
  console.log("App Rendering");
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState({ name: "Raghav", id: 790 });

  let greet = useCallback(() => {
    console.log("good evening ...");
  }, []);
  return (
    <div>
      <h1>Memoization</h1>
      <h2>Count is {count} </h2>
      <h2>Name is {users.name}</h2>
      <button onClick={() => setUsers({ ...users, name: "Ranjeet" })}>
        Change Name{" "}
      </button>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Home greet={greet} users={users} />
      <About greet={greet} users={users} />
    </div>
  );
};

export default App;
