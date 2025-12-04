import React, { useState } from "react";
import { addUser, findUserByEmail, findUserByUsername } from "../../api/api";
import "./Register.css";

function validateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

export default function Register() {
  const [form, setForm] = useState({ fullName: "", email: "", username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSuccess("");
  }

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Nama lengkap wajib diisi";
    if (!form.email.trim()) e.email = "Email wajib diisi"; else if (!validateEmail(form.email)) e.email = "Format email tidak valid";
    if (!form.username.trim()) e.username = "Username wajib diisi"; else if (findUserByUsername(form.username)) e.username = "Username sudah digunakan";
    if (!form.password) e.password = "Password wajib diisi"; else if (form.password.length < 6) e.password = "Password minimal 6 karakter";
    if (findUserByEmail(form.email)) e.email = "Email sudah terdaftar";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eList = validate();
    if (Object.keys(eList).length) {
      setErrors(eList);
      return;
    }

    addUser(form);
    setSuccess("Registrasi berhasil — silakan login.");
    setForm({ fullName: "", email: "", username: "", password: "" });
  }

  return (
    <div className="register-card">
      <h3>Daftar Pengguna</h3>
      <form onSubmit={handleSubmit} className="register-form">
        <label>
          Nama Lengkap
          <input name="fullName" value={form.fullName} onChange={handleChange} />
          {errors.fullName && <small className="err">{errors.fullName}</small>}
        </label>

        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} />
          {errors.email && <small className="err">{errors.email}</small>}
        </label>

        <label>
          Username
          <input name="username" value={form.username} onChange={handleChange} />
          {errors.username && <small className="err">{errors.username}</small>}
        </label>

        <label>
          Password
          <input name="password" value={form.password} onChange={handleChange} type="password" />
          {errors.password && <small className="err">{errors.password}</small>}
        </label>

        <button className="btn btn-primary" type="submit">Register</button>
        {success && <div className="success">{success}</div>}
      </form>
    </div>
  );
}
