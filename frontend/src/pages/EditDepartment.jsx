import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "./DepartmentForm.css";

function EditDepartment() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [department, setDepartment] = useState({
        departmentName: "",
        description: ""
    });

    useEffect(() => {
        loadDepartment();
    }, []);

    const loadDepartment = async () => {

        const response = await API.get(`/departments/${id}`);

        setDepartment(response.data);

    };

    const handleChange = (e) => {

        setDepartment({
            ...department,
            [e.target.name]: e.target.value
        });

    };

    const updateDepartment = async (e) => {

        e.preventDefault();

        await API.put(`/departments/${id}`, department);

        alert("Department Updated Successfully");

        navigate("/departments");

    };

    return (

        <Layout>

            <div className="department-form">

                <h2>Edit Department</h2>

                <form onSubmit={updateDepartment}>

                    <input
                        type="text"
                        name="departmentName"
                        value={department.departmentName}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        rows="5"
                        name="description"
                        value={department.description}
                        onChange={handleChange}
                    />

                    <button>

                        Update Department

                    </button>

                </form>

            </div>

        </Layout>

    );

}

export default EditDepartment;