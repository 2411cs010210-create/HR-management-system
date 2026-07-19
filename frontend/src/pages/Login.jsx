import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const handleLogin = (e) => {

        e.preventDefault();

        navigate("/dashboard");

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <h1>HR Management</h1>

                <p>Welcome Back</p>

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Username"
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                    />

                    <button>

                        Login

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;