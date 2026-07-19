import Layout from "../components/Layout";
import EmployeeChart from "../components/EmployeeChart";
import {
    FaUsers,
    FaBuilding,
    FaMoneyBillWave,
    FaClipboardCheck
} from "react-icons/fa";

import "./Dashboard.css";

function Dashboard() {

    return (

        <Layout>

            {/* Header */}

            <div className="dashboard-header">

                <div>

                    <h2>Dashboard</h2>

                    <p>Welcome back, Admin 👋</p>

                </div>

                <button className="export-btn">

                    Export Report

                </button>

            </div>

            {/* Welcome Banner */}

            <div className="welcome-banner">

                <h2>Welcome Back 👋</h2>

                <p>Manage Employees, Payroll, Attendance and Departments from one place.</p>

            </div>

            {/* Cards */}

            <div className="dashboard-cards">

                <div className="dashboard-card blue">

                    <FaUsers className="dash-icon"/>

                    <h4>Total Employees</h4>

                    <h2>120</h2>

                    <small>+12 this month</small>

                </div>

                <div className="dashboard-card green">

                    <FaBuilding className="dash-icon"/>

                    <h4>Departments</h4>

                    <h2>8</h2>

                    <small>4 New</small>

                </div>

                <div className="dashboard-card orange">

                    <FaMoneyBillWave className="dash-icon"/>

                    <h4>Payroll</h4>

                    <h2>₹25L</h2>

                    <small>This Month</small>

                </div>

                <div className="dashboard-card red">

                    <FaClipboardCheck className="dash-icon"/>

                    <h4>Attendance</h4>

                    <h2>96%</h2>

                    <small>Today's Attendance</small>

                </div>

            </div>

            {/* Chart */}

            <div className="chart-section">

                <div className="chart-card">

                    <h3>Employee Growth</h3>

                    <EmployeeChart/>

                </div>

            </div>

            {/* Quick Actions */}

            <div className="quick-actions">

                <div className="action-card">

                    <h4>Add Employee</h4>

                    <p>Create a new employee record.</p>

                </div>

                <div className="action-card">

                    <h4>Attendance</h4>

                    <p>Mark today's attendance.</p>

                </div>

                <div className="action-card">

                    <h4>Payroll</h4>

                    <p>Generate monthly payroll.</p>

                </div>

            </div>

            {/* Bottom Section */}

            <div className="dashboard-bottom">

                <div className="recent-card">

                    <h3>Recent Employees</h3>

                    <table>

                        <thead>

                        <tr>

                            <th>Name</th>

                            <th>Department</th>

                            <th>Status</th>

                        </tr>

                        </thead>

                        <tbody>

                        <tr>

                            <td>John</td>

                            <td>HR</td>

                            <td><span className="badge-green">Active</span></td>

                        </tr>

                        <tr>

                            <td>David</td>

                            <td>IT</td>

                            <td><span className="badge-green">Active</span></td>

                        </tr>

                        <tr>

                            <td>Sophia</td>

                            <td>Finance</td>

                            <td><span className="badge-red">Leave</span></td>

                        </tr>

                        </tbody>

                    </table>

                </div>

                <div className="activity-card">

                    <h3>Recent Activity</h3>

                    <ul>

                        <li>✔ Employee Added</li>

                        <li>✔ Payroll Generated</li>

                        <li>✔ Leave Approved</li>

                        <li>✔ Attendance Updated</li>

                        <li>✔ Department Created</li>

                    </ul>

                </div>

            </div>

        </Layout>

    );

}

export default Dashboard;