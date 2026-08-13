import "./Register.css";
import { useState } from "react";

const Register = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    console.log("Status:", response.status);

    const data = await response.json();

    console.log(data);

    alert(data.message);
  } catch (err) {
    console.error(err);
    alert("Server Error");
  }
};
  return (

    <main className="section">

      <div className="container">

        <div className="form-container">

          <h1>Create Account</h1>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              className="btn btn-primary"
              type="submit"
            >
              Register
            </button>

          </form>

        </div>

      </div>

    </main>

  );

};

export default Register;