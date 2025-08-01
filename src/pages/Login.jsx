import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { login } from "../utils/Constants";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/slice/userSlice";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(login, { email, password });

            localStorage.setItem("token", response.data.token);

            dispatch(
                loginSuccess({
                    token: response.data.token,
                    email: email,
                    user: response?.data?.user,
                    role: response?.data?.user?.role || "USER",
                })
            );

            toast.success("Login Successful!");
            if (response?.data?.user?.role === "ADMIN") {
                navigate("/admin/dashboard");
            } else if (response?.data?.user?.role === "SELLER") {
                navigate("/seller/dashboard");
            } else {
                navigate("/");
            }
        } catch (err) {
            toast.error("Invalid username or password");
        }
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{
                backgroundImage: "url('/banner4.png')",
            }}
        >
            {/* Glass Card */}
            <div className="w-full max-w-sm bg-white/20 backdrop-blur-md rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold text-center text-white mb-6">
                    Welcome Back
                </h2>

                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Email */}
                    <div>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/80 focus:ring-2 focus:ring-green-400 focus:outline-none"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/80 focus:ring-2 focus:ring-green-400 focus:outline-none"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition-all shadow-lg"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
