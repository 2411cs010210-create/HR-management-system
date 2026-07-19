import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Layout from "../components/Layout";
import "./Employees.css";

function Employees() {

    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const response = await API.get("/employees");
            setEmployees(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteEmployee = async (id) => {

        if(window.confirm("Delete Employee?")){

            await API.delete(`/employees/${id}`);

            loadEmployees();

        }

    };

    const filteredEmployees = employees.filter((emp)=>

        emp.name.toLowerCase().includes(search.toLowerCase()) ||

        emp.department.toLowerCase().includes(search.toLowerCase())

    );

    return (

        <Layout>

            <div className="employee-header">

                <h2>Employees</h2>

                <Link
                    className="add-btn"
                    to="/add-employee">

                    + Add Employee

                </Link>

            </div>

            <div className="search-box-employee">

                <input

                    type="text"

                    placeholder="Search Employee..."

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                />

            </div>

            <table className="employee-table">

                <thead>

                <tr>

                    <th>ID</th>

                    <th>Name</th>

                    <th>Email</th>

                    <th>Department</th>

                    <th>Salary</th>

                    <th>Status</th>

                    <th>Action</th>

                </tr>

                </thead>

                <tbody>

                {

                    filteredEmployees.map((emp)=>(

                        <tr key={emp.id}>

                            <td>{emp.id}</td>

                            <td>{emp.name}</td>

                            <td>{emp.email}</td>

                            <td>{emp.department}</td>

                            <td>₹ {emp.salary}</td>

                            <td>

                                <span className="active">

                                    Active

                                </span>

                            </td>

                            <td>

                                <Link

                                    className="edit-btn"

                                    to={`/edit-employee/${emp.id}`}>

                                    Edit

                                </Link>

                                <button

                                    className="delete-btn"

                                    onClick={()=>deleteEmployee(emp.id)}>

                                    Delete

                                </button>

                            </td>

                        </tr>

                    ))

                }

                </tbody>

            </table>

        </Layout>

    );

}

export default Employees;