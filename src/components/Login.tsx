import { useState } from "react";
import { Scale } from "lucide-react";

interface LoginProps {
    onViewChange?: (view: 'signUp' | 'home') => void;
}

export default function Login({ onViewChange }: LoginProps) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ email, password });
    };

    return (
        <section className="min-h-screen pt-20 flex items-center justify-center bg-[#2952C2] px-4">
            <div className="w-full max-w-3xl">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="grid md:grid-cols-2">

                        {/* Left Image */}
                        <div className="hidden md:block">
                            <img
                                src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg"
                                className="h-full w-full object-cover"
                            />
                        </div>

                        {/* Right Form */}
                        <div className="flex items-center">
                            <div className="w-full p-8 md:p-10">

                                {/* Logo */}
                                <div className="flex items-center mb-4">
                                    <Scale size={28} className="text-orange-500 mr-3" />
                                    <span className="text-2xl font-bold">LegalGuide AI</span>
                                </div>

                                <h5 className="text-lg font-normal mb-6 tracking-wide">
                                    Sign into your account
                                </h5>

                                <form onSubmit={handleLogin} className="space-y-4">

                                    {/* Email */}
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email address"
                                            className="w-full px-4 py-3 border rounded-md text-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <input
                                            type="password"
                                            placeholder="Password"
                                            className="w-full px-4 py-3 border rounded-md text-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {/* Button */}
                                    <button
                                        type="submit"
                                        className="w-full bg-black text-white py-3 rounded-md text-lg hover:bg-gray-800 transition"
                                    >
                                        Login
                                    </button>
                                </form>

                                {/* Links */}
                                <div className="mt-4 space-y-2 text-sm">
                                    <button className="text-gray-500 hover:underline">
                                        Forgot password?
                                    </button>

                                    <p className="text-gray-600">
                                        Don’t have an account?{" "}
                                        <button
                                            onClick={() => onViewChange?.('signUp')}
                                            className="text-blue-600 hover:underline"
                                        >
                                            Register here
                                        </button>
                                    </p>

                                    <div className="flex gap-4 text-gray-400 text-xs">
                                        <button>Terms of use</button>
                                        <button>Privacy policy</button>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}