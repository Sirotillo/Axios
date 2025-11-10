import { useState } from "react";
import { Login } from "../components/login";
import { Register } from "../components/register";

export const Auth = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow relative">
        {toggle ? <Login /> : <Register />}
        <button
          onClick={() => setToggle(!toggle)}
          className="w-full p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          {toggle ? "Go to Register" : "Go to Login"}
        </button>
      </div>
    </div>
  );
};
