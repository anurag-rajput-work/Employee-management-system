import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../context/AuthSlice';

function Header() {

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const handleLogout = () => {
    localStorage.removeItem("authUser");
    dispatch(logout());
  };
  return (
    <header className="w-full border-b border-white/10 bg-zinc-900/60 backdrop-blur-md">
      <div className="relative max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left - Welcome Text */}
        <div>
          <p className="text-sm text-gray-400">Welcome back,</p>
          <h2 className="text-3xl md:italic not-italic text-white">
            {user?.firstName}
          </h2>
        </div>

        {/* Center - Project Name */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white">
            TaskFlow
          </h1>
        </div>

        {/* Right - Logout */}
        <button
          onClick={handleLogout}
          className="
          px-5 py-2
          rounded-full
          bg-red-500/90
          hover:bg-red-600
          text-white
          text-sm font-medium
          transition-all duration-300
          hover:scale-105
        "
        >
          Logout
        </button>

      </div>
    </header>
  );
}

export default Header