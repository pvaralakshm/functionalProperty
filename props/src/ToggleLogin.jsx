import { useState } from "react";
export function ToggleLogin({  }) {
    const [login,setlogin]=useState(false);
    return (
        <>
        <h1>{ login ? "Loggedin successfully" :"login fali"}</h1>
        <button onClick={()=>setlogin(!login)}>{login ? "logout" :"Login"}</button>
        </>
    )
}