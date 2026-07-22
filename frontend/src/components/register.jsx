import { useState } from "react";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    const user = {
      name,
      email,
      password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful");

    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="card">
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={() => alert("Button Working")}>
  Register
</button>
    </div>
  );
}

export default Register;
function Register() {
  return (
    <div>
      <h1>REGISTER PAGE</h1>
      <button>Click Me</button>
    </div>
  );
}

export default Register;