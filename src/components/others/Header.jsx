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
    <header className="w-full border-b border-white/10 bg-[#020202]/80 backdrop-blur-xl">
      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left - Welcome Text */}
        <div>
          <p className="text-sm text-zinc-400">Welcome back,</p>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            {user?.firstName}
          </h2>
        </div>

        {/* Center - Project Name */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#DE9C4B]/20 to-[#F0C95C]/10 border border-[#DE9C4B]/30 flex items-center justify-center">
              <svg className="w-4 h-4 text-[#DE9C4B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-white">
              EnergyFlow
            </h1>
          </div>
        </div>

        {/* Right - Logout */}
        <button
          onClick={handleLogout}
          className="
          px-5 py-2
          rounded-xl
          bg-[#702226]/30
          hover:bg-[#702226]/50
          border border-[#9B4C3E]/40
          text-[#F0C95C]
          text-sm font-medium
          transition-all duration-300
          hover:scale-105
          focus:outline-none focus:ring-2 focus:ring-[#DE9C4B]/50 focus:ring-offset-2 focus:ring-offset-[#020202]
        "
        >
          Logout
        </button>

      </div>
      <div className="h-px bg-gradient-to-r from-transparent via-[#DE9C4B]/30 to-transparent mx-6" />
    </header>
  );
}

export default Header