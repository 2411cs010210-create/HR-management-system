import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { month: "Jan", employees: 60 },
    { month: "Feb", employees: 75 },
    { month: "Mar", employees: 90 },
    { month: "Apr", employees: 110 },
    { month: "May", employees: 130 },
    { month: "Jun", employees: 150 }
];

function EmployeeChart() {

    return (

        <ResponsiveContainer width="100%" height={320}>

            <BarChart data={data}>

                <XAxis dataKey="month"/>

                <YAxis/>

                <Tooltip/>

                <Bar
                    dataKey="employees"
                    fill="#2563eb"
                />

            </BarChart>

        </ResponsiveContainer>

    );

}

export default EmployeeChart;