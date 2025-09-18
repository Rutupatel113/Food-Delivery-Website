import React, { useState } from "react";

const LogInPopup = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  if (!isOpen) return null;

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault(); // ❌ stop page reload

    if (isLogin) {
      console.log("Login Data:", {
        email: formData.email,
        password: formData.password,
      });
      alert("Login successful ✅");
    } else {
      console.log("Signup Data:", formData);
      alert("Account created 🎉");
    }

    onClose(); // popup close after submit
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop z-50">
      <div className="bg-white p-6 rounded-xl w-[350px] relative shadow-lg">
        <button
          className="absolute top-2 right-3 text-gray-500 text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-5 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="border p-2 rounded-md"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            className="border p-2 rounded-md"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="border p-2 rounded-md"
            required
          />
          <button
            type="submit"
            className="bg-orange-500 text-white py-2 rounded-md font-semibold"
          >
            {isLogin ? "Login" : "Create account"}
          </button>
        </form>

        <div className="flex items-start mt-3">
          <input type="checkbox" id="terms" className="mt-1 mr-2" />
          <label htmlFor="terms" className="text-xs text-gray-500">
            By continuing, I agree to the Terms of Use & Privacy Policy.
          </label>
        </div>

        <p className="text-sm mt-3 text-center">
          {isLogin ? (
            <>
              Create a new account?{" "}
              <span
                className="text-orange-500 cursor-pointer"
                onClick={() => setIsLogin(false)}
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="text-orange-500 cursor-pointer"
                onClick={() => setIsLogin(true)}
              >
                Login here
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default LogInPopup;
