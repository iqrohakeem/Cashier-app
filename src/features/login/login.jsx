import React from "react";
import style from "./login.module.css";
import RegulerButton from "../../components/atom/button/reguler-button";
import InputText from "../../components/atom/input/input-text";
import InputPassword from "../../components/atom/input/input-password";
import useLoginService from "../../hooks/login/useLoginService";

function Login() {
  const { username, setUsername, password, setPassword, handleLogin } =
    useLoginService();

  return (
    <div className={style.container}>
      <div className={style.loginContainer}>
        <div className={style.loginContent}>
          <span className={style.title}>User Login</span>
          <InputText
            placeholder={"Username"}
            onChange={(text) => setUsername(text.target.value)}
            value={username}
          />
          <InputPassword
            placeholder={"Password"}
            value={password}
            onChange={(value) => setPassword(value.target.value)}
          />
          <div className={style.loginBtnWrapper}>
            <RegulerButton text={`Login`} onClick={() => handleLogin()} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
