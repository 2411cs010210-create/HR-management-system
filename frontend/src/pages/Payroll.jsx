import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./Payroll.css";

function Payroll() {

    const [payrolls, setPayrolls] = useState([]);

    useEffect(() => {

        fetch("http://localhost:8080/api/payroll")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch payroll data");
                }
                return response.json();
            })
            .then((data) => {
                setPayrolls(data);
            })
            .catch((error) => {
                console.error("Error:", error);
            });

    }, []);

    return (

        <Layout>

            <div className="payroll-header">

                <h2>Payroll Management</h2>

            </div>

            <table className="payroll-table">

                <thead>

                <tr>

                    <th>ID</th>
                    <th>Employee Name</th>
                    <th>Department</th>
                    <th>Basic Salary</th>
                    <th>Bonus</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Payment Date</th>

                </tr>

                </thead>

                <tbody>

                {

                    payrolls.length > 0 ? (

                        payrolls.map((payroll) => (

                            <tr key={payroll.id}>

                                <td>{payroll.id}</td>

                                <td>{payroll.employeeName}</td>

                                <td>{payroll.department}</td>

                                <td>₹ {payroll.basicSalary}</td>

                                <td>₹ {payroll.bonus}</td>

                                <td>₹ {payroll.deductions}</td>

                                <td><strong>₹ {payroll.netSalary}</strong></td>

                                <td>{payroll.paymentDate}</td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td colSpan="8" style={{ textAlign: "center" }}>

                                No Payroll Records Found

                            </td>

                        </tr>

                    )

                }

                </tbody>

            </table>

        </Layout>

    );

}

export default Payroll;