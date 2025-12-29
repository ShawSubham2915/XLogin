import { useState } from 'react';

export default function XLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username === 'user' && password === 'password') {
      setMessage('Welcome, user!');
      setIsLoggedIn(true);
    } else {
      setMessage('Invalid username or password');
      setIsLoggedIn(false);
    }
  };

  return (
    <div>
      <div >
        <h1>
          Login Page
        </h1>
        
        {!isLoggedIn ? (
          <div className="space-y-5">
            <div>
              <label 
                htmlFor="username" 
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label 
                htmlFor="password" 
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!username || !password}
            >
              Submit
            </button>

            {message && !isLoggedIn && (
              <div >
                {message}
              </div>
            )}
          </div>
        ) : (
          <div >
            <div>
              {message}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}