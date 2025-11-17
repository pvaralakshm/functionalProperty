import { useState } from "react";

export function Highlight() {
  const [state, setState] = useState(false);

  return (
    <>
      <h2 style={{ color: state ? "blue" : "red" }}>
        {state ? "Active" : "Inactive"}
      </h2>

      <button onClick={() => setState(!state)}>
        {state ? "Deactivate" : "Activate"}
      </button>
    </>
  );
}
