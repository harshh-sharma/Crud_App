import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../store/slices/authSlice";

const AppLayout = ({ children }) => {
  const isLoggedIn = useSelector((store) => store?.auth?.isLoggedIn);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login')
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">My App</h1>
      </header>

      {/* Main content area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-200 p-4">
          <nav>
            <ul className="space-y-2">
              <Link to={'/dashboard'}><li className="hover:bg-gray-300 p-2 rounded cursor-pointer">Dashboard</li></Link>
              <Link to={'/profile'}><li className="hover:bg-gray-300 p-2 rounded cursor-pointer">Profile</li></Link>
              <li className="hover:bg-gray-300 p-2 rounded cursor-pointer">
                {isLoggedIn ? <p onClick={handleLogout}>Logout</p> : <Link to={'/login'}>Login</Link>}
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 bg-gray-50">{children}</main>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        &copy; 2026 My App. All rights reserved.
      </footer>
    </div>
  );
};

export default AppLayout;
