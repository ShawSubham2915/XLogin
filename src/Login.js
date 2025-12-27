import React, { useState } from "react";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassowrd] = useState("");
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "user" && password === "password") {
      setMessage("Welcome, user!");
      setIsLoggedIn(true);
    } else {
      setMessage("Invalid username or password");
      setIsLoggedIn(false);
    }
  };

  return (
    <div>
      <h1>Login Page</h1>

      {!isLoggedIn ? (
        <div>
          {message && !isLoggedIn && (
            <div>
              <p>{message}</p>
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="username"
              required
            />
            <br />
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              placeholder="password"
              value={password}
              onChange={(e) => setPassowrd(e.target.value)}
              required
            />
            <br />
            <button type="submit">Submit</button>
          </form>
        </div>
      ) : (
        <div>{message}</div>
      )}
    </div>
  );
};

export default Login;
