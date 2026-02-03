import CustomButton from "./components/CustomButton";
import CustomInput from "./components/CustomInput";
import { useState } from "react";
import LoginForm from "./components/LoginForm/LoginForm";

function App() {
  const [newUser, setNewUser] = useState({
    firstname: "",
    lastname: "",
    age: 0,
    username: "",
    email: "",
    password: "",
    passwordConfirmation: "",
  });
  const [isPassVisible, setIsPassVisible] = useState(false);

  function onChange(val, key) {
    setNewUser((prev) => ({ ...prev, [key]: val }));
  }
  return (
    <>
      <h1>Registration</h1>
      <CustomInput
        value={newUser.firstname}
        label={"Firstname"}
        handleChange={(e) => onChange(e.target.value, "firstname")}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.lastname}
        label={"Lastname"}
        handleChange={(e) => onChange(e.target.value, "lastname")}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.age}
        label={"Age"}
        handleChange={(e) => onChange(e.target.value, "age")}
        type={"number"}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.username}
        label={"Username"}
        handleChange={(e) => onChange(e.target.value, "username")}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.email}
        label={"Email"}
        handleChange={(e) => onChange(e.target.value, "email")}
        type={"email"}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.password}
        label={"Password"}
        handleChange={(e) => onChange(e.target.value, "password")}
        type={!isPassVisible ? "password" : "text"}
        hasButton={true}
        buttonLabel={!isPassVisible ? "Show" : "Hide"}
        handleClick={() => setIsPassVisible(!isPassVisible)}
      ></CustomInput>
      <br />
      <CustomInput
        value={newUser.passwordConfirmation}
        label={"Password confirmation"}
        handleChange={(e) => onChange(e.target.value, "passwordConfirmation")}
        type={!isPassVisible ? "password" : "text"}
        hasButton={true}
        buttonLabel={!isPassVisible ? "Show" : "Hide"}
        handleClick={() => setIsPassVisible(!isPassVisible)}
      ></CustomInput>
      <br />
      <CustomButton
        label={"Register"}
        clickHandler={() => console.log("User:", newUser)}
      />
      <br />
      <br />
      ispod ovoga je zadatak sa Slacka
      <br />
      <LoginForm />
    </>
  );
}

export default App;
