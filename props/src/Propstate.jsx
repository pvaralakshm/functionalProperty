import { useState } from "react";

function Propstate({ name, initialAge }) {
  const [age, setAge] = useState(initialAge);

  return (
    <>
      <h1>This is Props and State Component</h1>
      <p>The name: {name}</p>
      <p>Age: {age}</p>
      <button onClick={() => setAge(age + 1)}>Increase Age</button>
    </>
  );
}

export default Propstate;




