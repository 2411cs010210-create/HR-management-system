import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "./EmployeeForm.css";

function EditEmployee() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        salary: ""
    });

    useEffect(() => {
        loadEmployee();
    }, []);

    const loadEmployee = async () => {
        try {
            const response = await API.get(`/employees/${id}`);
            setEmployee(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const updateEmployee = async (e) => {
        e.preventDefault();

        try {

            await API.put(`/employees/${id}`, employee);

            alert("Employee Updated Successfully");

            navigate("/employees");

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <Layout>

            <div className="form-container">

                <h2>Edit Employee</h2>

                <form onSubmit={updateEmployee}>

                    <input
                        type="text"
                        name="name"
                        value={employee.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        value={employee.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="department"
                        value={employee.department}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="salary"
                        value={employee.salary}
                        onChange={handleChange}
                        required
                    />

                    <button>

                        Update Employee

                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default EditEmployee;