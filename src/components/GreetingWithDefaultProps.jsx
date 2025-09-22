// src/components/Greeting.jsx
import React from "react";

const GreetingWithDefaultProps = ({ message="Coucou", style }) => {
  // Application des styles en ligne
  return <h1 style={style}>{message}</h1>;
};

export default GreetingWithDefaultProps;
