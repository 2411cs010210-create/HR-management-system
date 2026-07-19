function DashboardCard({ title, value, icon, color }) {
    return (
        <div
            className="card shadow border-0 h-100"
            style={{
                borderLeft: `6px solid ${color}`,
                borderRadius: "15px"
            }}
        >
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <h6 className="text-muted">{title}</h6>
                    <h2 className="fw-bold">{value}</h2>
                </div>
                <div className="chart-section">

                    <div className="chart-card">

                        <h3>Employee Growth</h3>

                        <EmployeeChart/>

                    </div>

                </div>
                <div
                    style={{
                        fontSize: "40px",
                        color: color
                    }}
                >
                    {icon}
                </div>
            </div>
        </div>
    );
}

export default DashboardCard;