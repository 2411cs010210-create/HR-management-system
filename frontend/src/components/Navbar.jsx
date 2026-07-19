import {
    FaSearch,
    FaBell,
    FaUserCircle
} from "react-icons/fa";

import "./Navbar.css";

function Navbar() {

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (

        <div className="navbar">

            <div className="navbar-left">

                <div className="search-box">

                    <FaSearch className="search-icon"/>

                    <input
                        type="text"
                        placeholder="Search Employees..."
                    />

                </div>

            </div>

            <div className="navbar-right">

                <div className="today-date">

                    {today}

                </div>

                <div className="notification">

                    <FaBell/>

                    <span className="notification-count">

                        3

                    </span>

                </div>

                <div className="admin-profile">

                    <FaUserCircle className="profile-icon"/>

                    <div>

                        <h4>Admin</h4>

                        <small>HR Manager</small>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Navbar;