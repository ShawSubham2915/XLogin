import { useState } from "react";

export default function XLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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
      <div>
        <h1>Login Page</h1>

        {message && !isLoggedIn && (
          <div>
            <p>{message}</p>
          </div>
        )}

        {!isLoggedIn ? (
          <form onSubmit={handleSubmit}>
            <div>
              <div>
                <label htmlFor="username">Username:</label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  required
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="password">Password:</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit">Submit</button>
            </div>
          </form>
        ) : (
          <div>
            <div>{message}</div>
          </div>
        )}
      </div>
    </div>
  );
}
