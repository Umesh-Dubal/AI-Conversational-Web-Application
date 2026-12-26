
import { useState } from "react";
import { loginUser, signupUser } from "./services/auth.js";
import { useAuth } from "./context/AuthContext.jsx";

function Auth() {
    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (isSignup) {
                await signupUser({ name, email, password });

                alert("Signup successful! Please login.");
                setIsSignup(false);
            } else {
                const data = await loginUser({ email, password });

                login(data.user, data.token);
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-container">
            <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

            <form onSubmit={handleSubmit}>
                {isSignup && (
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    {isSignup ? "Signup" : "Login"}
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <p>
                {isSignup
                    ? "Already have an account?"
                    : "Don't have an account?"}

                <span
                    onClick={() => {
                        setIsSignup(!isSignup);
                        setError("");
                    }}
                    style={{ cursor: "pointer", color: "blue", marginLeft: "5px" }}
                >
                    {isSignup ? "Login" : "Signup"}
                </span>
            </p>
        </div>
    );
}

export default Auth;
