import React from 'react'
import { useState } from 'react'

const Login = ({ handleLogin }) => {

  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const submithandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setemail("")
    setpassword("")
  }
  return (
    <div className="min-h-screen bg-black flex">

      {/* LEFT SIDE - Branding */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-zinc-900 to-black items-center justify-center p-12">
        <div className="max-w-md text-white">

          <h1 className="text-4xl font-bold mb-6">
            Employee Management System
          </h1>

          <p className="text-gray-400 leading-relaxed mb-8">
            Manage tasks, monitor performance, and streamline employee workflow
            efficiently in one centralized dashboard.
          </p>

          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692"
            alt="office"
            className="rounded-2xl shadow-2xl"
          />

        </div>
      </div>

      {/* RIGHT SIDE - Login */}
      <div className="flex w-full md:w-1/2 items-center justify-center px-6">

        <div className="w-full max-w-md bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-white">
              Welcome Back
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              Sign in to access your dashboard
            </p>
          </div>

          <form onSubmit={submithandler} className="space-y-6">

            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-zinc-800 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Enter your password"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
            >
              Sign In
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login