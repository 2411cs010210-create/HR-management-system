import { Link } from "react-router-dom";
import {
    FaHome,
    FaUsers,
    FaBuilding,
    FaCalendarCheck,
    FaMoneyBill,
    FaClipboardList,
    FaChartLine,
    FaUserCircle,
    FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {

    return (

        <div className="sidebar">

            <div className="logo">

                HRMS

            </div>

            <Link to="/dashboard">
                <FaHome />
                <span>Dashboard</span>
            </Link>

            <Link to="/employees">
                <FaUsers />
                <span>Employees</span>
            </Link>

            <Link to="/departments">
                <FaBuilding />
                <span>Departments</span>
            </Link>

            <Link to="/attendance">
                <FaCalendarCheck />
                <span>Attendance</span>
            </Link>

            <Link to="/leave">
                <FaClipboardList />
                <span>Leave</span>
            </Link>

            <Link to="/payroll">
                <FaMoneyBill />
                <span>Payroll</span>
            </Link>

            <Link to="/performance">
                <FaChartLine />
                <span>Performance</span>
            </Link>

            <Link to="/profile">
                <FaUserCircle />
                <span>Profile</span>
            </Link>

            <Link to="/">
                <FaSignOutAlt />
                <span>Logout</span>
            </Link>

        </div>

    );

}

export default Sidebar;