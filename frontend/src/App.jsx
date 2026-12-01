import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function App() {
  const [page, setPage] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/register`, formData);

      setMessage(response.data.message);
      setPage("login");
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    }
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/login`, {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", response.data.token);

      setMessage(response.data.message);
      getProfile();
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  // Get Protected Profile
  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUser(response.data.user);
      setPage("profile");
    } catch (error) {
      setMessage("Please login again", error.message);
      localStorage.removeItem("token");
      setPage("login");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setFormData({ name: "", email: "", password: "" });
    setMessage("Logged out successfully");
    setPage("login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Authentication System
        </h1>

        <p className="mb-5 text-center text-sm font-medium text-blue-600">
          {message}
        </p>

        {/* Register */}
        {page === "register" && (
          <form onSubmit={handleRegister} className="space-y-5">
            <h2 className="text-center text-2xl font-semibold text-gray-700">
              Create Account
            </h2>

            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
            >
              Register
            </button>

            <p className="text-center text-sm text-gray-600">
              Already have an account?
              <button
                type="button"
                onClick={() => setPage("login")}
                className="ml-1 font-semibold text-blue-600 hover:text-blue-800"
              >
                Login
              </button>
            </p>
          </form>
        )}

        {/* Login */}
        {page === "login" && (
          <form onSubmit={handleLogin} className="space-y-5">
            <h2 className="text-center text-2xl font-semibold text-gray-700">
              Welcome Back
            </h2>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.98]"
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-600">
              Don't have an account?
              <button
                type="button"
                onClick={() => setPage("register")}
                className="ml-1 font-semibold text-blue-600 hover:text-blue-800"
              >
                Register
              </button>
            </p>
          </form>
        )}

        {/* Profile */}
        {page === "profile" && user && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              Welcome, {user.name}
            </h2>

            <p className="text-gray-600">Email: {user.email}</p>

            <button
              onClick={handleLogout}
              className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700 active:scale-[0.98]"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
