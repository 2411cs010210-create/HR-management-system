import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "./DepartmentForm.css";

function AddDepartment() {

    const navigate = useNavigate();

    const [department, setDepartment] = useState({
        departmentName: "",
        description: ""
    });

    const handleChange = (e) => {
        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });
    };

    const saveDepartment = async (e) => {

        e.preventDefault();

        try {

            await API.post("/departments", department);

            alert("Department Added Successfully");

            navigate("/departments");

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <Layout>

            <div className="department-form">

                <h2>Add Department</h2>

                <form onSubmit={saveDepartment}>

                    <input
                        type="text"
                        name="departmentName"
                        placeholder="Department Name"
                        value={department.departmentName}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Department Description"
                        value={department.description}
                        onChange={handleChange}
                        rows="5"
                    />

                    <button type="submit">

                        Save Department

                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default AddDepartment;