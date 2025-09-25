// import React, { useState, useEffect } from "react";
// import Button from 'react-bootstrap/Button';

// function Dashboard() {
//   const [habits, setHabits] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     frequency: "daily",
//     category: "health",
//     startDate: "",
//   });
//   const [username, setUsername] = useState("");
//   const [editingIndex, setEditingIndex] = useState(null);

//   useEffect(() => {
//     const storedUser = sessionStorage.getItem("username");
//     if (storedUser) setUsername(storedUser);
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Add or Update habit
//   const saveHabit = () => {
//     if (!form.name || !form.startDate) {
//       alert("Please fill all fields");
//       return;
//     }
//     if (editingIndex !== null) {
//       const updated = [...habits];
//       updated[editingIndex] = {
//         ...form,
//         checkIns: updated[editingIndex].checkIns,
//         streak: updated[editingIndex].streak,
//       };
//       setHabits(updated);
//       setEditingIndex(null);
//     } else {
//       setHabits([...habits, { ...form, streak: 0, checkIns: [] }]);
//     }
//     setForm({ name: "", frequency: "daily", category: "health", startDate: "" });
//   };

//   const deleteHabit = (index) => {
//     setHabits(habits.filter((_, i) => i !== index));
//   };

//   const editHabit = (habit, index) => {
//     setForm(habit);
//     setEditingIndex(index);
//   };

//   // Check-in habit
//   const checkIn = (index) => {
//     const newHabits = [...habits];
//     const today = new Date().toDateString();

//     if (!newHabits[index].checkIns.includes(today)) {
//       newHabits[index].checkIns.push(today);
//       newHabits[index].streak = newHabits[index].checkIns.length;
//     }

//     setHabits(newHabits);
//   };

//   // Analytics calculation
//   const getAnalytics = (habit) => {
//     const totalDays =
//       (new Date() - new Date(habit.startDate)) / (1000 * 60 * 60 * 24);
//     const successRate =
//       totalDays > 0
//         ? Math.round((habit.checkIns.length / totalDays) * 100)
//         : 0;

//     const dayCount = {};
//     habit.checkIns.forEach((date) => {
//       const day = new Date(date).toLocaleDateString("en-US", { weekday: "long" });
//       dayCount[day] = (dayCount[day] || 0) + 1;
//     });
//     const bestDay =
//       Object.keys(dayCount).length > 0
//         ? Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0][0]
//         : "N/A";

//     return { successRate, bestDay };
//   };

//   const groupedByCategory = habits.reduce((acc, habit) => {
//     acc[habit.category] = acc[habit.category] || [];
//     acc[habit.category].push(habit);
//     return acc;
//   }, {});

//   return (
//     <div style={{ padding: "20px", textAlign: "center" }}>
//       <h1 style={{ fontFamily: "Bodoni Moda, serif" }}>Welcome {username || "Hero"}!</h1>
//       <p style={{ fontSize: "18px", maxWidth: "600px", margin: "10px auto" }}>
//         Great to see you back. Track your habits and keep building the life you want.
//       </p>

//       {/* Habit Form */}
//       <div style={{ margin: "20px auto", maxWidth: "400px" }}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Habit Name"
//           value={form.name}
//           onChange={handleChange}
//           style={{ margin: "5px", padding: "8px", width: "100%" }}
//         />
//         <select
//           name="frequency"
//           value={form.frequency}
//           onChange={handleChange}
//           style={{ margin: "5px", padding: "8px", width: "100%" }}
//         >
//           <option value="daily">Daily</option>
//           <option value="weekly">Weekly</option>
//         </select>
//         <select
//           name="category"
//           value={form.category}
//           onChange={handleChange}
//           style={{ margin: "5px", padding: "8px", width: "100%" }}
//         >
//           <option value="health">Health</option>
//           <option value="work">Work</option>
//           <option value="learning">Learning</option>
//           <option value="productivity">Productivity</option>
//           <option value="mental">Mental Health</option>
//         </select>
//         <input
//           type="date"
//           name="startDate"
//           value={form.startDate}
//           onChange={handleChange}
//           style={{ margin: "5px", padding: "8px", width: "100%" }}
//         />

//               <Button onClick={saveHabit} style={{ marginTop: "10px", padding: "10px" }} variant="outline-info">{editingIndex !== null ? "✏️ Update Habit" : "➕ Add Habit"}</Button>

//       </div>

//       {/* Habit List */}
//       <h2 style={{ fontFamily: "Bodoni Moda, serif" }}>Your Habits</h2> <hr />
//       {habits.length === 0 ? (
//         <p>No habits yet. Add one above </p>
//       ) : (
//         Object.keys(groupedByCategory).map((category, i) => (
//           <div key={i} style={{ marginTop: "20px", textAlign: "left" }}>
//             <h3 style={{ fontFamily: "Bodoni Moda, serif" }}>🏷 {category.toUpperCase()}</h3>
//             <div style={{ display: "flex", overflowX: "auto", gap: "15px", padding: "10px" }}>
//               {groupedByCategory[category].map((habit, index) => {
//                 const { successRate, bestDay } = getAnalytics(habit);
//                 const globalIndex = habits.indexOf(habit);
//                 return (
//                   <div
//                     key={index}
//                     style={{
//                       minWidth: "250px",
//                       border: "1px solid #ccc",
//                       borderRadius: "10px",
//                       padding: "15px",
//                       background: "#f9f9f9",
//                       flexShrink: 0,
//                     }}
//                   >
//                     <h3>{habit.name}</h3>
//                     <p>📅 {habit.frequency} | ⏳ Start: {habit.startDate}</p>
//                     <p>🔥 Streak: {habit.streak} days</p>
//                     <p>✅ Success Rate: {successRate}%</p>
//                     <p>⭐ Best Day: {bestDay}</p>

//                     <div style={{ marginTop: "10px" }}>
    
//                     <Button onClick={() => checkIn(globalIndex)} variant="outline-success">Check-In</Button>
//                     <Button onClick={() => editHabit(habit, globalIndex)} variant="outline-light">Edit</Button>
//                     <Button onClick={() => deleteHabit(globalIndex)} variant="outline-danger"> 🗑 Delete</Button>

//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Dashboard;



import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import axios from "axios";

function Dashboard() {
  const [habits, setHabits] = useState([]);
  const [form, setForm] = useState({ name: "", frequency: "daily", category: "health", startDate: "" });
  const [username, setUsername] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const user_id = sessionStorage.getItem("user_id");

  useEffect(() => {
    const storedUser = sessionStorage.getItem("username");
    if (storedUser) setUsername(storedUser);

    if (user_id) fetchHabits();
  }, [user_id]);

  const fetchHabits = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:5000/habits/${user_id}`);
      setHabits(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveHabit = async () => {
    if (!form.name || !form.startDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      if (editingIndex !== null) {
        const habit = habits[editingIndex];
        await axios.put(`http://127.0.0.1:5000/habit/${habit.id}`, {
          ...form,
          streak: habit.streak,
          checkIns: habit.checkIns,
        });
        setEditingIndex(null);
      } else {
        await axios.post(`http://127.0.0.1:5000/habit/${user_id}`, form);
      }
      setForm({ name: "", frequency: "daily", category: "health", startDate: "" });
      fetchHabits();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHabit = async (habitId) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/habit/${habitId}`);
      fetchHabits();
    } catch (error) {
      console.log(error);
    }
  };

  const editHabit = (habit, index) => {
    setForm(habit);
    setEditingIndex(index);
  };

  const checkIn = async (habitId) => {
    try {
      await axios.post(`http://127.0.0.1:5000/habit/checkin/${habitId}`);
      fetchHabits();
    } catch (error) {
      console.log(error);
    }
  };

  // Analytics calculation
  const getAnalytics = (habit) => {
    const totalDays = (new Date() - new Date(habit.startDate)) / (1000 * 60 * 60 * 24);
    const successRate = totalDays > 0 ? Math.round((habit.checkIns.length / totalDays) * 100) : 0;
    const dayCount = {};
    habit.checkIns.forEach((date) => {
      const day = new Date(date).toLocaleDateString("en-US", { weekday: "long" });
      dayCount[day] = (dayCount[day] || 0) + 1;
    });
    const bestDay = Object.keys(dayCount).length > 0 ? Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0][0] : "N/A";
    return { successRate, bestDay };
  };

  const groupedByCategory = habits.reduce((acc, habit) => {
    acc[habit.category] = acc[habit.category] || [];
    acc[habit.category].push(habit);
    return acc;
  }, {});

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ fontFamily: "Bodoni Moda, serif" }}>Welcome {username || "Hero"}!</h1>
      <div style={{ margin: "20px auto", maxWidth: "400px" }}>
        <input type="text" name="name" placeholder="Habit Name" value={form.name} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} />
        <select name="frequency" value={form.frequency} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
        <select name="category" value={form.category} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }}>
          <option value="health">Health</option>
          <option value="work">Work</option>
          <option value="learning">Learning</option>
          <option value="productivity">Productivity</option>
          <option value="mental">Mental Health</option>
        </select>
        <input type="date" name="startDate" value={form.startDate} onChange={handleChange} style={{ margin: "5px", padding: "8px", width: "100%" }} />
        <Button onClick={saveHabit} style={{ marginTop: "10px", padding: "10px" }} variant="outline-info">{editingIndex !== null ? "✏️ Update Habit" : "➕ Add Habit"}</Button>
      </div>

      <h2 style={{ fontFamily: "Bodoni Moda, serif" }}>Your Habits</h2>
      <hr />
      {habits.length === 0 ? (
        <p>No habits yet. Add one above</p>
      ) : (
        Object.keys(groupedByCategory).map((category, i) => (
          <div key={i} style={{ marginTop: "20px", textAlign: "left" }}>
            <h3 style={{ fontFamily: "Bodoni Moda, serif" }}>🏷 {category.toUpperCase()}</h3>
            <div style={{ display: "flex", overflowX: "auto", gap: "15px", padding: "10px" }}>
              {groupedByCategory[category].map((habit, index) => {
                const { successRate, bestDay } = getAnalytics(habit);
                const globalIndex = habits.indexOf(habit);
                return (
                  <div key={index} style={{ minWidth: "250px", border: "1px solid #ccc", borderRadius: "10px", padding: "15px", background: "#f9f9f9", flexShrink: 0 }}>
                    <h3>{habit.name}</h3>
                    <p>📅 {habit.frequency} | ⏳ Start: {habit.startDate}</p>
                    <p>🔥 Streak: {habit.streak} days</p>
                    <p>✅ Success Rate: {successRate}%</p>
                    <p>⭐ Best Day: {bestDay}</p>
                    <div style={{ marginTop: "10px" }}>
                      <Button style={{margin:"5px"}} onClick={() => checkIn(habit.id)} variant="outline-success">Check-In</Button>
                      <Button style={{margin:"5px"}} onClick={() => editHabit(habit, globalIndex)} variant="outline-dark">Edit</Button>
                      <Button style={{margin:"5px"}} onClick={() => deleteHabit(habit.id)} variant="outline-danger">🗑 Delete</Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
