import * as React from "react";

const Salutations = ({ nom, age, style }) => {
  // Application des styles en ligne
  return (
    <p style={style}>
      Il me semble que tu es {nom} et que tu as {age}
    </p>
  );
};

export default Salutations;
