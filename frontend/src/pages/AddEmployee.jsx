import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "./EmployeeForm.css";

function AddEmployee() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const saveEmployee = async (e) => {

        e.preventDefault();

        try{

            await API.post("/employees", employee);

            alert("Employee Added Successfully");

            navigate("/employees");

        }catch(error){

            console.log(error);

        }

    };

    return (

        <Layout>

            <div className="form-container">

                <h2>Add Employee</h2>

                <form onSubmit={saveEmployee}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Employee Name"
                        value={employee.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={employee.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="department"
                        placeholder="Department"
                        value={employee.department}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="salary"
                        placeholder="Salary"
                        value={employee.salary}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">

                        Save Employee

                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default AddEmployee;