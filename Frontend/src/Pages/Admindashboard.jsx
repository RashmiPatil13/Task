import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

const Admindashboard = () => {
  const [user, setUser] = useState({});
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) navigate("/login");
    setUser(storedUser);
  }, []);

  return (
    <div className="admin-container">
      <div className="top-bar">
        <h1>Admin Dashboard</h1>

        <div className="profile-area">
          <span className="user-name">👤 {user.name}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="card-container">
        <div className="card blue">
          <h3>Total Coaches</h3>
          <p>12</p>
        </div>
        <div className="card green">
          <h3>Total Athletes</h3>
          <p>85</p>
        </div>
        <div className="card orange">
          <h3>Active Plans</h3>
          <p>24</p>
        </div>
        <div className="card red">
          <h3>Feedbacks</h3>
          <p>150</p>
        </div>
      </div>

      {/* User Table */}
      <div className="table-box">
        <h2>User Management</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>Coach</td>
              <td>john@gmail.com</td>
              <td>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>
            <tr>
              <td>Ravi Kumar</td>
              <td>Athlete</td>
              <td>ravi@gmail.com</td>
              <td>
                <button className="edit">Edit</button>
                <button className="delete">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admindashboard;
