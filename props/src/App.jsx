import { Condition } from "./Condition.jsx";
import Props from "./Props.jsx";
import Propstate from "./Propstate.jsx";
import { ConditionLogic } from "./ConditionLogic.jsx";
import { ToggleLogin } from "./ToggleLogin.jsx";
import { Highlight } from "./highlight.jsx";

function App() {
  return (
    <>
      <Props name="John Doe" />
      <Propstate name="John Doe" initialAge={25} />
      <Condition fever={false} />
      <ConditionLogic money={false} />
      <ToggleLogin />
      <Highlight />
    </>
  );
}

export default App;
