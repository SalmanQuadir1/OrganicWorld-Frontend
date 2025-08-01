import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import { useSelector } from "react-redux";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const AdminDashboard = () => {

    const { user } = useSelector(state => state.user);
    const data = {
        labels: ["Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"],
        datasets: [
            {
                label: "Earnings",
                data: [30, 40, 35, 50, 45, 55, 60],
                borderColor: "black",
                backgroundColor: "transparent",
                tension: 0.4,
            },
            {
                label: "Costs",
                data: [20, 25, 20, 30, 35, 40, 45],
                borderColor: "#d1d5db",
                backgroundColor: "transparent",
                tension: 0.4,
            },
        ],
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold capitalize">Welcome back, {user?.userName}</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black text-white p-6 rounded-lg shadow">
                    <h2 className="text-sm">Total Sales</h2>
                    <p className="text-3xl font-bold mt-2">$9,328.55</p>
                    <p className="text-green-400 mt-1">+15.6% this week</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-sm">Visitors</h2>
                    <p className="text-3xl font-bold mt-2">12,302</p>
                    <p className="text-green-400 mt-1">+12.7% this week</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-sm">Refunds</h2>
                    <p className="text-3xl font-bold mt-2">963</p>
                    <p className="text-red-400 mt-1">-12.7% this week</p>
                </div>
            </div>

            {/* Sales Performance Chart */}
            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-4">Sales Performance</h2>
                <Line data={data} />
            </div>
        </div>
    );
};

export default AdminDashboard;
