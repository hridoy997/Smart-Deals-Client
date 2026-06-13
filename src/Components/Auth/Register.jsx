import { use, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import GoogleLogo from '../../Shared/Logo/GoogleLogo';
import { GrFormView, GrView } from 'react-icons/gr';
import { AuthContext } from '../../Contexts/AuthContext';

const Register = () => {

    const { signInWithGoogle, createUser } = use(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        imageUrl: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validate form data
        if (!formData.name || !formData.email || !formData.password || !formData.imageUrl) {
            setError('Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            // Step 1: Create user in Firebase
            console.log('Creating Firebase user...');
            await createUser(formData.email, formData.password);
            console.log('Firebase user created successfully');

            // Step 2: Save user data to MongoDB
            console.log('Saving user to MongoDB...');
            const registerUrl = `${import.meta.env.VITE_SERVER_BASE_URL}/users`;
            const response = await fetch(registerUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    imageUrl: formData.imageUrl,
                    password: formData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.error || 'Failed to save user data');
            }

            setSuccess('Registration successful! You can now login.');
            console.log('User registered successfully:', data);
            
            // Clear form
            setFormData({
                name: '',
                email: '',
                imageUrl: '',
                password: '',
            });

            navigate('/login');

        } catch (err) {
            console.error('Registration error:', err);
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignUp = () => {
        signInWithGoogle()
        .then(result => {
            const user = result.user;
            console.log('Google Sign-In successful:', user);

            const newUser = {
                name: user.displayName,
                email: user.email,
                imageUrl: user.photoURL
            };

            // console.log('Register URL:', registerUrl);
            fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/users`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newUser)
            })
            .then(res =>  res.json())
            .then(data => {
                // console.log('User registered:', data);
                navigate('/login');
            })
            .catch(error => {
                console.error('Error registering user:', error);
            });

        })
        .catch(error => {
            console.error('Google Sign-In error:', error);
        });
    };

    return (
        <div className="min-h-dvh bg-gradient-to-br from-slate-50 to-slate-100 px-3 py-6 sm:px-4 sm:py-10 flex items-start sm:items-center justify-center overflow-y-auto">
            <div className="w-full max-w-[420px] bg-white rounded-lg shadow-lg p-5 sm:p-8">
                {/* Header */}
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2">
                    Register Now!
                </h1>
                <p className="text-center text-slate-600 text-xs sm:text-sm mb-6 sm:mb-8">
                    Already have an account?{' '}
                    <NavLink to="/login" className="text-blue-500 hover:text-blue-600 font-semibold">
                        Login Now
                    </NavLink>
                </p>

                {/* Form */}
                <form onSubmit={handleRegister} className="space-y-4 sm:space-y-5">
                    {error && (
                        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm">
                            {success}
                        </div>
                    )}
                    {/* Name Field */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50"
                            required
                        />
                    </div>

                    {/* Email Field */}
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

                    {/* Image URL Field */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                            Image-URL
                        </label>
                        <input
                            type="url"
                            name="imageUrl"
                            placeholder="https://example.com/image.jpg"
                            value={formData.imageUrl}
                            onChange={handleInputChange}
                            className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50"
                            required
                        />
                    </div>

                    {/* Password Field */}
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
                                {showPassword ?  <GrView /> : <GrFormView /> }
                            </button>
                        </div>
                    </div>

                    {/* Register Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full text-white font-semibold py-2 rounded-md transition duration-200 mt-5 sm:mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center my-5 sm:my-6">
                    <div className="flex-1 border-t border-slate-300"></div>
                    <span className="px-3 text-slate-500 text-sm font-medium">OR</span>
                    <div className="flex-1 border-t border-slate-300"></div>
                </div>

                {/* Google Sign Up */}
                {/* Google */}
                <button
                    onClick={handleGoogleSignUp}
                    className="w-full btn bg-white text-black border-[#e5e5e5] text-sm sm:text-base">
                    <GoogleLogo />
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Register;