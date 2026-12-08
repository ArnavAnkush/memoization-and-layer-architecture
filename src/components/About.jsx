import React from "react";

const About = ({ users, greet }) => {
  console.log("About rendering");
  greet();
  return (
    <div>
      <h1>About this side</h1>
    </div>
  );
};

export default React.memo(About, (prevProps, nextProps) => {
  return prevProps.users.name === nextProps.users.name;
});
