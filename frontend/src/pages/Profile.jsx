import Layout from "../components/Layout";
import "./Profile.css";

function Profile() {

    return (

        <Layout>

            <div className="profile-container">

                <div className="profile-card">

                    <img
                        src="https://i.pravatar.cc/200"
                        alt="Employee"
                    />

                    <h2>John David</h2>

                    <p>Software Engineer</p>

                    <button>Edit Profile</button>

                </div>

                <div className="profile-details">

                    <h2>Employee Information</h2>

                    <table>

                        <tbody>

                        <tr>
                            <td>Employee ID</td>
                            <td>EMP001</td>
                        </tr>

                        <tr>
                            <td>Email</td>
                            <td>john@gmail.com</td>
                        </tr>

                        <tr>
                            <td>Department</td>
                            <td>IT</td>
                        </tr>

                        <tr>
                            <td>Phone</td>
                            <td>9876543210</td>
                        </tr>

                        <tr>
                            <td>Joining Date</td>
                            <td>15-06-2024</td>
                        </tr>

                        <tr>
                            <td>Salary</td>
                            <td>₹75,000</td>
                        </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </Layout>

    );

}

export default Profile;