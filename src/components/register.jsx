import { useForm } from "react-hook-form";
import { request } from "../config/request";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export const Register = () => {
  const { handleSubmit, register, reset } = useForm();
  const navigate = useNavigate();

  const submit = (data) => {
    request.post("/users", data).then((res) => {
      if (res?.data?.accessToken) {
        Cookies.set("token", res?.data?.accessToken);
        navigate("/profile");
      }
    });
    reset();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(submit)}
        className="w-full max-w-sm p-6 bg-white rounded-2xl shadow"
      >
        <h2 className="text-2xl font-semibold mb-5 text-center">Register</h2>

        <div className="mb-4">
          <input
            {...register("username")}
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          Send
        </button>
      </form>
    </div>
  );
};
