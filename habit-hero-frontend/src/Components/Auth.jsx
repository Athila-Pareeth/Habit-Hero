// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button, Toast, ToastContainer } from "react-bootstrap";
// import Dashboard from "./Dashboard";

// function Auth({ register }) {
//   const navigate = useNavigate();

//   const [userDetails, setUserDetails] = useState({
//     username: "",
//     email: "",
//     password: "",
//   });

//   const [toastMsg, setToastMsg] = useState("");
//   const [showToast, setShowToast] = useState(false);

//   const showMessage = (msg) => {
//     setToastMsg(msg);
//     setShowToast(true);
//     setTimeout(() => setShowToast(false), 3000);
//   };

//   // Simulated Register
//   const handleRegister = () => {
//     const { username, email, password } = userDetails;
//     if (!username || !email || !password) {
//       showMessage("Please fill all fields");
//       return;
//     }

//     const users = JSON.parse(sessionStorage.getItem("users") || "[]");
//     users.push(userDetails);
//     sessionStorage.setItem("users", JSON.stringify(users));

//     showMessage("Registration Successful!");
//     setTimeout(() => navigate("/login"), 2000);
//   };

//   // Simulated Login
//   const handleLogin = () => {
//     const { email, password } = userDetails;
//     if (!email || !password) {
//       showMessage("Please fill all fields");
//       return;
//     }

//     const users = JSON.parse(sessionStorage.getItem("users") || "[]");
//     const user = users.find((u) => u.email === email && u.password === password);

//     if (user) {
//       showMessage("Login Successful!");
//       sessionStorage.setItem("username", user.username);
//       setTimeout(() => navigate("/dashboard"), 2000);
//     } else {
//       showMessage("Invalid email or password");
//     }
//   };

//   return (
//     <div>
//       <div className="row">
//         {/* Left Image */}
//         <div className="col-6 text-center">
//           <img
//             style={{ width: "450px", height: "450px", marginTop: "20px" }}
//             src="https://media.tenor.com/p0G_bmA2vSYAAAAd/login.gif"
//             alt="auth img"
//           />
//         </div>

//         {/* Form Column */}
//         <div className="col-6" style={{ marginTop: "100px" }}>
//           <h3>Habit Hero</h3>
//           <h6>Sign {register ? "Up" : "In"}</h6>

//           {register && (
//             <input
//               type="text"
//               placeholder="Username"
//               className="form-control mb-3"
//               onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })}
//             />
//           )}

//           <input
//             type="email"
//             placeholder="Email"
//             className="form-control mb-3"
//             onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             className="form-control mb-3"
//             onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
//           />

//           {register ? (
//             <div>
//               <Button onClick={handleRegister} variant="dark" className="mx-2 my-2">
//                 Sign Up
//               </Button>
//               <p>
//                 Already registered? <Link to="/login">Login Now</Link>
//               </p>
//             </div>
//           ) : (
//             <div>
//                 {/* <Link to={'/dashboard'}> */}
//                  <Button onClick={handleLogin} variant="dark" className="mx-2 my-2">
//                 Sign In
//               </Button>
//                 {/* </Link> */}
             
//               <p>
//                 New here? <Link to="/register">Register Now</Link>
//               </p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* React Bootstrap Toast */}
//       <ToastContainer className="p-3" position="top-center">
//         <Toast show={showToast} onClose={() => setShowToast(false)} bg="dark" autohide delay={3000}>
//           <Toast.Body className="text-white">{toastMsg}</Toast.Body>
//         </Toast>
//       </ToastContainer>
//     </div>
//   );
// }

// export default Auth;



import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Toast, ToastContainer } from "react-bootstrap";
import axios from "axios";

function Auth({ register }) {
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);

  const showMessage = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleRegister = async () => {
    const { username, email, password } = userDetails;
    if (!username || !email || !password) {
      showMessage("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/register", {
        username,
        email,
        password,
      });
      showMessage(res.data.message);
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      showMessage(error.response?.data?.error || "Registration failed");
    }
  };

  const handleLogin = async () => {
    const { email, password } = userDetails;
    if (!email || !password) {
      showMessage("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:5000/login", { email, password });
      const { user_id, username } = res.data;
      // Save user data in sessionStorage for session persistence
      sessionStorage.setItem("user_id", user_id);
      sessionStorage.setItem("username", username);
      showMessage("Login Successful!");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (error) {
      showMessage(error.response?.data?.error || "Login failed");
    }
  };

  return (
    <div>
      <div className="row">
        <div className="col-6 text-center">
          <img
            style={{ width: "450px", height: "450px", marginTop: "20px" }}
            src="https://media.tenor.com/p0G_bmA2vSYAAAAd/login.gif"
            alt="auth img"
          />
        </div>
        <div className="col-6" style={{ marginTop: "100px" }}>
          <h3>Habit Hero</h3>
          <h6>Sign {register ? "Up" : "In"}</h6>
          {register && (
            <input
              type="text"
              placeholder="Username"
              className="form-control mb-3"
              onChange={(e) =>
                setUserDetails({ ...userDetails, username: e.target.value })
              }
            />
          )}
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
            onChange={(e) =>
              setUserDetails({ ...userDetails, email: e.target.value })
            }
          />
          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
            onChange={(e) =>
              setUserDetails({ ...userDetails, password: e.target.value })
            }
          />
          {register ? (
            <div>
              <Button onClick={handleRegister} variant="dark" className="mx-2 my-2">
                Sign Up
              </Button>
              <p>
                Already registered? <Link to="/login">Login Now</Link>
              </p>
            </div>
          ) : (
            <div>
              <Button onClick={handleLogin} variant="dark" className="mx-2 my-2">
                Sign In
              </Button>
              <p>
                New here? <Link to="/register">Register Now</Link>
              </p>
            </div>
          )}
        </div>
      </div>

      <ToastContainer className="p-3" position="top-center">
        <Toast
          show={showToast}
          onClose={() => setShowToast(false)}
          bg="dark"
          autohide
          delay={3000}
        >
          <Toast.Body className="text-white">{toastMsg}</Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
}

export default Auth;


