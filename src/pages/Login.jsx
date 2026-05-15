import { useState } from "react";
import { useAuth } from "../store/useAuth";

export default function Login() {

  const { login, error } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    login({ email, password });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-80"
      >

        <h2 className="text-2xl font-bold mb-4 text-center">
          Login
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-3 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white px-3 py-1 rounded
           hover:bg-blue-600 
           active:scale-95 
           transition"
        >
          Login
        </button>

        {/* Demo info */}
        <div className="text-xs text-gray-500 mt-4">
          <p>Candidate: candidate@gmail.com / 1234</p>
          <p>Recruiter: recruiter@gmail.com / 1234</p>
        </div>

      </form>
    </div>
  );
}

