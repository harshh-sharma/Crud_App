import React, { useState } from "react";
import AppLayout from "../layouts/layout";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleOnChange = (e) => {
    const {value , name} = e.target;
    setUser({
        ...user,
        [name]:value
    })
  };

  const handleSubmit = async (e) => {
     const data = await dispatch(login(user));
     console.log("data",data)
     if(data?.payload?.success){
       navigate('/dashboard')
     }
  };

  return (
    <AppLayout>
      <div className="flex flex-col">
        <div>Login</div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="text"
            name="email"
            value={user.email}
            onChange={handleOnChange}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="text"
            name="password"
            onChange={handleOnChange}
            value={user.password}
          />
        </div>
        <button onClick={handleSubmit}>Submit</button>
        <Link to={'/register'}>Register</Link>
      </div>
    </AppLayout>
  );
};

export default Login;
