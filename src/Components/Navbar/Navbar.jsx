import { NavLink } from "react-router";
import Logo from "../../Shared/Logo/Logo";
import { AuthContext } from "../../Contexts/AuthContext";
import { use } from "react";

const Navbar = () => {
    const { user, logOutUser } = use(AuthContext);

    const navLinkClass = ({ isActive }) =>
        `text-sm font-medium transition-colors ${isActive ? "text-purple-600" : "text-slate-700 hover:text-purple-600"
        }`;

    const authLinkClass = ({ isActive }) =>
        `rounded-md border px-5 py-2 text-sm font-medium transition ${isActive
            ? "border-purple-500 bg-purple-500 text-white"
            : "border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white"
        }`;

    const menuItems = (
        <>
            <li>
                <NavLink to="/" className={navLinkClass}>
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink to="/all-products" className={navLinkClass}>
                    All Products
                </NavLink>
            </li>
            {user && (
                <>
                    <li>
                        <NavLink to="/my-products" className={navLinkClass}>
                            My Products
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/my-bids" className={navLinkClass}>
                            My Bids
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/create-product" className={navLinkClass}>
                            Create Product
                        </NavLink>
                    </li>
                </>
            )}
            {/* <li>
                <NavLink to="/dashboard" className={navLinkClass}>
                    Dashboard
                </NavLink>
            </li> */}
        </>
    );

    const logOutHandler = () => {
        logOutUser()
            .then(() => {
                // console.log("User logged out successfully");
            })
            .catch((error) => {
                // console.error("Error logging out:", error);
            });
    };

    return (
        <div className="navbar border-b border-slate-200 bg-white/95 backdrop-blur px-4 lg:px-8">
            {/* LEFT */}
            <div className="navbar-start gap-4">
                {/* Mobile menu */}
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M4 6h16M4 12h8m-8 6h16"
                            />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-white rounded-box z-50 mt-3 w-52 p-3 shadow-md"
                    >
                        {menuItems}
                    </ul>
                </div>

                {/* Logo */}
                <Logo to="/" as="span" className="text-2xl font-bold text-slate-900" />
            </div>

            {/* CENTER (Desktop Menu) */}
            <div className="navbar-center hidden lg:flex">
                <ul className="flex items-center gap-8">{menuItems}</ul>
            </div>

            {/* RIGHT */}
            {user ? (
                <div className="navbar-end">
                    <button
                        onClick={logOutHandler}
                        className="btn btn-outline btn-primary text-sm font-medium"
                    >
                        Logout
                    </button>
                </div>
            ) : (
                <div className="navbar-end flex gap-3">
                    <NavLink to="/login" className={authLinkClass}>
                        Login
                    </NavLink>
                    <NavLink to="/register" className={authLinkClass}>
                        Register
                    </NavLink>
                </div>
            )}
        </div>
    );
};

export default Navbar;
