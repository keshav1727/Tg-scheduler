import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [newName, setNewName] = useState("");
  const [newTelegramId, setNewTelegramId] = useState("");

  const [message, setMessage] = useState("");
  const [selectedTelegramId, setSelectedTelegramId] = useState("");
  const [repeat, setRepeat] = useState("once");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [repeatInterval, setRepeatInterval] = useState("");
  const [repeatType, setRepeatType] = useState("minutes");

  const [userList, setUserList] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3000/users");
    setUserList(res.data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/add-user", {
        name: newName,
        telegramId: newTelegramId,
      });
      alert("User added!");
      setNewName("");
      setNewTelegramId("");
      fetchUsers();
    } catch (err) {
      alert("Error adding user.");
      console.error(err);
    }
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    const payload = {
      message,
      telegramUserId: selectedTelegramId,
      repeat,
      startDate,
      startTime,
      endDate,
      endTime,
      repeatInterval: repeat !== "once" ? parseInt(repeatInterval) : 0,
      repeatType,
    };

    try {
      await axios.post("http://localhost:3000/schedule", payload);
      alert("Message scheduled!");
      setMessage("");
      setStartDate("");
      setStartTime("");
      setEndDate("");
      setEndTime("");
      setRepeatInterval("");
    } catch (err) {
      alert("Error scheduling message");
      console.error(err);
    }
  };

  const inputStyle = {
    padding: "10px",
    marginBottom: "10px",
    width: "100%",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const labelStyle = {
    fontWeight: "bold",
    marginTop: "10px",
  };

  const formStyle = {
    maxWidth: "600px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    background: "#f9f9f9",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
  };

  const sectionTitle = {
    textAlign: "center",
    marginTop: "40px",
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "bold",
  };

  const buttonStyle = {
    background: "#007bff",
    color: "white",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  };

  return (
    <div style={{ padding: 20 }}>
      <h2 style={sectionTitle}>👤 Add Telegram User</h2>
      <form onSubmit={handleAddUser} style={formStyle}>
        <input
          style={inputStyle}
          placeholder="Full Name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          required
        />
        <input
          style={inputStyle}
          placeholder="Telegram ID"
          type="number"
          value={newTelegramId}
          onChange={(e) => setNewTelegramId(e.target.value)}
          required
        />
        <button style={buttonStyle} type="submit">Add User</button>
      </form>

      <h2 style={sectionTitle}>📨 Schedule a Message</h2>
      <form onSubmit={handleSchedule} style={formStyle}>
        <textarea
          style={{ ...inputStyle, height: "100px" }}
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <select
          style={inputStyle}
          value={selectedTelegramId}
          onChange={(e) => setSelectedTelegramId(e.target.value)}
          required
        >
          <option value="">Select User</option>
          {userList.map((user, idx) => (
            <option key={idx} value={user.telegramId}>
              {user.name} ({user.telegramId})
            </option>
          ))}
        </select>

        <select
          style={inputStyle}
          value={repeat}
          onChange={(e) => setRepeat(e.target.value)}
        >
          <option value="once">Once</option>
          <option value="repeat">Repeat</option>
        </select>

        {repeat === "once" && (
          <>
            <label style={labelStyle}>Date:</label>
            <input
              style={inputStyle}
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <label style={labelStyle}>Time:</label>
            <input
              style={inputStyle}
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </>
        )}

        {repeat === "repeat" && (
          <>
            <label style={labelStyle}>Repeat From:</label>
            <input
              style={inputStyle}
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <input
              style={inputStyle}
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
            <label style={labelStyle}>Repeat Until:</label>
            <input
              style={inputStyle}
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
            <input
              style={inputStyle}
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />
            <label style={labelStyle}>Repeat Every:</label>
            <input
              style={inputStyle}
              type="number"
              min={1}
              value={repeatInterval}
              onChange={(e) => setRepeatInterval(e.target.value)}
              placeholder="e.g. 10"
              required
            />
            <select
              style={inputStyle}
              value={repeatType}
              onChange={(e) => setRepeatType(e.target.value)}
            >
              <option value="minutes">Minutes</option>
              <option value="hours">Hours</option>
            </select>
          </>
        )}

        <button style={buttonStyle} type="submit">Schedule Message</button>
      </form>
    </div>
  );
}

export default App;
