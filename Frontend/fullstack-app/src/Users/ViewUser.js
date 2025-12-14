import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function ViewUser() {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, [id]);

  const loadUser = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/users/${id}`);
      setUser(result.data);
    } catch (error) {
      console.error("Error fetching user details:", error);
      alert("Failed to load user details!");
    }
  };

  const onBack = () => {
    navigate("/");
  };

  return (
    <div className="container py-4">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">User Details</h2>

          <div className="card">
            <div className="card-header">
              {/* <b>Details of User ID:</b> {id} */}
              <b>Details of User</b> 
            </div>
            <div className="card-body">
              <p className="card-text">
                <strong>Name:</strong> {user.name}
              </p>
              <p className="card-text">
                <strong>Username:</strong> {user.username}
              </p>
              <p className="card-text">
                <strong>Email:</strong> {user.email}
              </p>
            </div>
          </div>

          <div className="text-center mt-4">
            <button onClick={onBack} className="btn btn-outline-primary">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
