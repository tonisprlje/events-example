import { useState } from "react";
import CustomInput from "../CustomInput";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginCheck = () => {
    if (username === "admin" && password === "12345678") {
      alert("Uspjesno ste prijavljeni");
    } else {
      alert("Netocni podatci");
    }
  };

  return (
    <>
      <CustomInput
        value={username}
        label={"Username"}
        handleChange={(e) => setUsername(e.target.value)}
      ></CustomInput>

      <CustomInput
        value={password}
        label={"Password"}
        type="password"
        handleChange={(e) => setPassword(e.target.value)}
      ></CustomInput>
      <button onClick={loginCheck}>SUBMIT</button>
    </>
  );
}

export default LoginForm;
