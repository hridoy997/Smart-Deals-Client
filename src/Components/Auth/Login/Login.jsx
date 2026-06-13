import { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../../Contexts/AuthContext';
import GoogleLogo from '../../../Shared/Logo/GoogleLogo';

const Login = () => {
    const { signInUser, signInWithGoogle } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const from = location.state?.from?.pathname || '/';

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError('Please enter your email and password');
            return;
        }

        setLoading(true);
        try {
            await signInUser(formData.email, formData.password);
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Login error:', err);
            setError(err.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            await signInWithGoogle();
            navigate(from, { replace: true });
        } catch (err) {
            console.error('Google login error:', err);
            setError(err.message || 'Google sign-in failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 px-3 py-6 sm:px-4 sm:py-10 flex items-start sm:items-center justify-center overflow-y-auto">
            <div className="w-full max-w-[420px] bg-white rounded-lg shadow-lg p-5 sm:p-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2">
                    Welcome Back
                </h1>
                <p className="text-center text-slate-600 text-xs sm:text-sm mb-6 sm:mb-8">
                    Don&apos;t have an account?{' '}
                    <Link to="/register" className="text-blue-500 hover:text-blue-600 font-semibold">
                        Register Now
                    </Link>
                </p>

                <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 hover:text-slate-700"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full text-white font-semibold py-2 rounded-md transition duration-200 mt-5 sm:mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div className="flex items-center my-5 sm:my-6">
                    <div className="flex-1 border-t border-slate-300"></div>
                    <span className="px-3 text-slate-500 text-sm font-medium">OR</span>
                    <div className="flex-1 border-t border-slate-300"></div>
                </div>

                <button
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full btn bg-white text-black border-[#e5e5e5] text-sm sm:text-base disabled:opacity-50"
                >
                    <GoogleLogo />
                    Continue with Google
                </button>
            </div>
        </div>
    );
};

export default Login;