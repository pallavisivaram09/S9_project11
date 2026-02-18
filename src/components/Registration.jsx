import React, { useState } from 'react';

const Registration = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [passStatus, setPassStatus] = useState("...");

  const validatePasswordMatch = (pwd, cpwd) => {
    if (pwd === cpwd && pwd !== "") {
      setPassStatus("Password Correct");
    } else {
      setPassStatus("Password Incorrect");
    }
  };

  const handleReset = () => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setEmail("");
    setPassStatus("...");
  };

  return (
    <div>
      <table border="2">
        <tr>
          <td><h5>Registration</h5></td>
        </tr>

        <tr>
          <td>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePasswordMatch(e.target.value, confirmPassword);
              }}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="password"
              placeholder="Retype password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                validatePasswordMatch(password, e.target.value);
              }}
            />
          </td>
        </tr>

        <tr>
          <td>
            <input
              type="email"
              placeholder="Enter email id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </td>
        </tr>

        <tr>
          <td>
            <button>submit</button>&nbsp;
            <button onClick={handleReset}>Reset</button>
          </td>
        </tr>

        <tr>
          <td>
            <h5>{passStatus}</h5>
          </td>
        </tr>

      </table>
    </div>
  );
}

export default Registration;
