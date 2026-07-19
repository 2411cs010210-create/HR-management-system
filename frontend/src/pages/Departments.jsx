import { useEffect, useState } from "react";6
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import API from "../services/api";
import "./Departments.css";

function Departments() {

    const [departments, setDepartments] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {

        const response = await API.get("/departments");

        setDepartments(response.data);

    };

    const deleteDepartment = async (id) => {

        if(window.confirm("Delete Department?")){

            await API.delete(`/departments/${id}`);

            loadDepartments();

        }

    };

    const filteredDepartments = departments.filter((department)=>

        department.departmentName
            .toLowerCase()
            .includes(search.toLowerCase())

    );

    return(

        <Layout>

            <div className="department-header">

                <h2>Departments</h2>

                <Link
                    to="/add-department"
                    className="add-department">

                    + Add Department

                </Link>

            </div>

            <input

                className="department-search"

                placeholder="Search Department..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />

            <table className="employee-table">

                <thead>

                <tr>

                    <th>ID</th>

                    <th>Department</th>

                    <th>Description</th>

                    <th>Action</th>

                </tr>

                </thead>

                <tbody>

                {

                    filteredDepartments.map((department)=>(

                        <tr key={department.id}>

                            <td>{department.id}</td>

                            <td>{department.departmentName}</td>

                            <td>{department.description}</td>

                            <td>

                                <Link

                                    to={`/edit-department/${department.id}`}

                                    className="edit-btn"

                                >

                                    Edit

                                </Link>
                                <button

                                    className="delete-btn"

                                    onClick={()=>deleteDepartment(department.id)}>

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

export default Departments;