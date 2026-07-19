import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./Leave.css";

function Leave() {

    const [leaves, setLeaves] = useState([]);

    useEffect(() => {

        fetch("http://localhost:8080/api/leaves")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch leave data");
                }
                return response.json();
            })
            .then((data) => {
                setLeaves(data);
            })
            .catch((error) => {
                console.error("Error:", error);
            });

    }, []);

    return (

        <Layout>

            <div className="leave-header">
                <h2>Leave Management</h2>
            </div>

            <table className="leave-table">

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Leave Type</th>
                    <th>From Date</th>
                    <th>To Date</th>
                    <th>Reason</th>
                    <th>Status</th>

                </tr>

                </thead>

                <tbody>

                {leaves.length > 0 ? (

                    leaves.map((leave) => (

                        <tr key={leave.id}>

                            <td>{leave.id}</td>

                            <td>{leave.employeeName}</td>

                            <td>{leave.leaveType}</td>

                            <td>{leave.fromDate}</td>

                            <td>{leave.toDate}</td>

                            <td>{leave.reason}</td>

                            <td>

                                {leave.status === "Approved" ? (

                                    <span className="approved">
                                            Approved
                                        </span>

                                ) : leave.status === "Rejected" ? (

                                    <span className="rejected">
                                            Rejected
                                        </span>

                                ) : (

                                    <span className="pending">
                                            Pending
                                        </span>

                                )}

                            </td>

                        </tr>

                    ))

                ) : (

                    <tr>
                        <td colSpan="7" style={{ textAlign: "center" }}>
                            No Leave Records Found
                        </td>
                    </tr>

                )}

                </tbody>

            </table>

        </Layout>

    );

}

export default Leave;