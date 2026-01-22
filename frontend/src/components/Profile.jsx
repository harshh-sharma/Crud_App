import React, { useState } from 'react';
import AppLayout from '../layouts/layout';

const Profile = () => {
  // Sample user data
  const [user, setUser] = useState({
    name: "Harsh Sharma",
    email: "harsh@example.com",
    password: "********",
    role: "Admin"
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log("Profile saved:", user);
    alert("Profile saved!");
  };

  return (
    <AppLayout>
      <div style={styles.container}>
        <div style={styles.card}>
          {/* Avatar */}
          <div style={styles.avatarContainer}>
            <div style={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 style={styles.name}>{user.name}</h2>
          </div>

          {/* Profile Form */}
          <div style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                style={styles.input}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Role</label>
              <input
                type="text"
                name="role"
                value={user.role}
                readOnly
                style={{ ...styles.input, backgroundColor: "#f0f0f0" }}
              />
            </div>

            <button onClick={handleSave} style={styles.button}>
              Save Profile
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Profile;

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "50px",
  },
  card: {
    width: "400px",
    padding: "30px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#fff"
  },
  avatarContainer: {
    textAlign: "center",
    marginBottom: "20px"
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    backgroundColor: "#1976d2",
    color: "#fff",
    fontSize: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 10px"
  },
  name: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold"
  },
  form: {
    marginTop: "10px"
  },
  formGroup: {
    marginBottom: "15px"
  },
  label: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold"
  },
  input: {
    width: "100%",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc"
  },
  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    marginTop: "10px"
  }
};
