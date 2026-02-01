import { useCallback, useEffect, useRef, useState } from "react";
import { handleSubmit } from './helper'
import "./login.css"

function Login() {
  const [state, setState] = useState({ username: "", password: "", confim: "", mobileNumber: "", name: "" });
  const handleState = (value: any, field: any) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };    
  const referArray = useRef<HTMLInputElement[]>([]);
  useEffect(() => {
    console.log("re-rendered");
  });
  const setRef = useCallback((ref: any) => ref && referArray.current.push(ref), []);
  return (
    <div className="container">
      <div className="login-container">

      {/* <input type="text" name="username" id="" onChange={(e) => handleState(e.target.value, "username")} />
      <input type="text" name="password" id="" onChange={(e) => handleState(e.target.value, "password")} />
      <input type="text" name="confim" id="" onChange={(e) => handleState(e.target.value, "confirm")} />
      <input type="text" name="mobileNumber" id="" onChange={(e) => handleState(e.target.value, "mobileNumber")} />
      <input type="text" name="name" id="" onChange={(e) => handleState(e.target.value, "name")} /> */}

        <input type="text" name="username" ref={setRef} placeholder="Enter username" className="login-input" />

        <input type="password" name="password" ref={setRef} placeholder="Enter password" className="login-input" />

        <input type="password" name="confim" ref={setRef} placeholder="Confirm password" className="login-input" />

        <input type="tel" name="mobileNumber" ref={setRef} placeholder="Enter mobile number" className="login-input" />

        <input type="text" name="name" ref={setRef} placeholder="Enter full name" className="login-input" />

        <button className="login-button" onClick={() => handleSubmit(referArray)}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default Login;