import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [storedData, setStoredData] = useState(null);

  // Load saved data on mount
  useEffect(() => {
    const saved = localStorage.getItem("userForm");
    if (saved) setStoredData(JSON.parse(saved));
  }, []);

  // Validate fields and update errors object
  const validate = (fieldValues = formData) => {
    const temp = { ...errors };

    if ("name" in fieldValues)
      temp.name =
        fieldValues.name.trim().length >= 3 ? "" : "Name must be at least 3 characters";

    if ("email" in fieldValues)
      temp.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValues.email)
        ? ""
        : "Invalid email format";

    if ("phone" in fieldValues)
      temp.phone = /^\d{10}$/.test(fieldValues.phone)
        ? ""
        : "Phone must be 10 digits";

    if ("age" in fieldValues)
      temp.age =
        /^\d+$/.test(fieldValues.age) &&
        Number(fieldValues.age) >= 18 &&
        Number(fieldValues.age) <= 60
          ? ""
          : "Age must be between 18 and 60";

    if ("message" in fieldValues)
      temp.message =
        fieldValues.message.length <= 200
          ? ""
          : "Message cannot exceed 200 characters";

    setErrors(temp);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    validate({ [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // final validation check
    validate();
    // only submit if no errors
    if (Object.values(errors).every((x) => x === "")) {
      localStorage.setItem("userForm", JSON.stringify(formData));
      setStoredData(formData);
      alert("Form submitted and saved!");
      setFormData({ name: "", email: "", phone: "", age: "", message: "" });
      setErrors({});
    }
  };

  // Derived boolean for enabling/disabling submit
  const isFormValid =
    Object.values(errors).every((x) => x === "") &&
    formData.name &&
    formData.email &&
    formData.phone &&
    formData.age;

  return (
    <div className="container">
      <h1>User Details Form</h1>

      <form onSubmit={handleSubmit} noValidate>
        {["name", "email", "phone", "age", "message"].map((field) => (
          <div className="form-group" key={field}>
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              type={field === "age" ? "number" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              className={errors[field] ? "invalid" : ""}
              placeholder={`Enter ${field}`}
            />
            {errors[field] && <span className="error">{errors[field]}</span>}
          </div>
        ))}

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>

      {storedData && (
        <div className="output">
          <h2>Stored User Details</h2>
          <pre>{JSON.stringify(storedData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
