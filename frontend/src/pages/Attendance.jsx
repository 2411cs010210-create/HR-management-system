import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./Attendance.css";

function Attendance() {

    const [attendance, setAttendance] = useState([]);

    useEffect(() => {

        fetch("http://localhost:8080/api/attendance")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch attendance");
                }
                return response.json();
            })
            .then((data) => {
                setAttendance(data);
            })
            .catch((error) => {
                console.error("Error:", error);
            });

    }, []);

    return (

        <Layout>

            <div className="attendance-header">
                <h2>Attendance</h2>
            </div>

            <table className="attendance-table">

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Attendance Date</th>
                    <th>Status</th>

                </tr>

                </thead>

                <tbody>

                {attendance.map((item) => (

                    <tr key={item.id}>

                        <td>{item.id}</td>

                        <td>{item.employeeName}</td>

                        <td>{item.attendanceDate}</td>

                        <td>
                            {item.status === "Present" ? (
                                <span className="present">
                                        Present
                                    </span>
                            ) : (
                                <span className="absent">
                                        Absent
                                    </span>
                            )}
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </Layout>

    );
}

export default Attendance;