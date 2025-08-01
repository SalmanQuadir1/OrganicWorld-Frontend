import { useState, useEffect, useRef } from "react";
import { FaBell, FaBars } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/slice/userSlice";
import { useNavigate } from "react-router-dom";

const AdminNavbar = ({ toggleSidebar }) => {
    const { user } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Dropdown open state
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // Ref for click outside to close dropdown
    const dropdownRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <header
            className='
        flex justify-between items-center
        bg-gradient-to-r from-gray-900 via-gray-950 to-gray-900
        text-gray-100
        px-5 py-2
        border-b border-gray-800
        shadow-[0_4px_15px_rgba(0,0,0,0.25)]
        font-sans
        z-40
        select-none
      '
            style={{ fontFamily: "'Inter','Poppins','Montserrat',sans-serif" }}
        >
            {/* Sidebar Toggle */}
            <button
                onClick={toggleSidebar}
                aria-label='Toggle sidebar'
                className='
          text-gray-400 hover:text-green-400
          text-xl
          rounded-md
          p-2
          focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-1
          hover:bg-gray-900/60
          transition
          shadow-sm
          active:scale-95
        '
            >
                <FaBars />
            </button>

            {/* Right Side */}
            <nav className='flex items-center gap-5 relative'>
                {/* Notifications */}
                <button
                    aria-label='Notifications'
                    className='relative focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-1 rounded-md p-1'
                    type='button'
                >
                    <FaBell className='text-gray-400 hover:text-green-400 text-xl transition' />
                    <span
                        aria-live='polite'
                        className='
              absolute -top-1 -right-2
              bg-gradient-to-r from-pink-500 to-red-500
              text-white text-[10px] font-semibold
              px-1.5 rounded-full shadow
              animate-pulse
              select-none
              pointer-events-none
            '
                    >
                        4
                    </span>
                </button>

                {/* Profile dropdown with Avatar + Username */}
                <div
                    className='relative flex items-center cursor-pointer select-none'
                    ref={dropdownRef}
                >
                    {/* Trigger (avatar + username) */}
                    <button
                        type='button'
                        aria-haspopup='true'
                        aria-expanded={dropdownOpen}
                        onClick={() => setDropdownOpen((open) => !open)}
                        className={`
              flex items-center gap-3 rounded-md
              focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-1
              p-1
              bg-gradient-to-tr from-gray-800 to-gray-900
              border border-gray-800 shadow-md
              hover:border-green-400
              active:scale-95
              transition
            `}
                    >
                        <h1 className='w-8 h-8 bg-white  text-gray-700 p-1 font-bold rounded-full object-cover'>{user.fullName.charAt(0)}</h1>
                        <span className='text-sm font-medium max-w-[120px] truncate text-gray-100'>
                            {user?.fullName || "Admin User"}
                        </span>
                        {/* Optional caret icon for dropdown, you can add if desired */}
                    </button>

                    {/* Dropdown Menu */}
                    {dropdownOpen && (
                        <div
                            role='menu'
                            tabIndex={-1}
                            className='
    absolute right-0 top-full mt-1 w-44
    bg-gray-900/95 backdrop-blur-sm
    text-gray-100
    rounded-xl shadow-2xl border border-gray-800
    transition-opacity duration-300 ease-in-out
    origin-top-right
    z-50
  '
                        >

                            <a
                                href='#profile'
                                role='menuitem'
                                tabIndex={0}
                                className='
                  block px-4 py-2 text-sm
                  hover:bg-green-900/40 hover:text-green-400
                  transition rounded cursor-pointer
                  select-none
                '
                            >
                                Profile
                            </a>
                            <button
                                type='button'
                                className='
                  block w-full text-left px-4 py-2 text-sm
                  hover:bg-red-900/40 hover:text-red-400
                  transition rounded cursor-pointer
                  select-none
                '
                                onClick={handleLogout}
                                role='menuitem'
                                tabIndex={0}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </nav>
        </header>
    );
};

export default AdminNavbar;
