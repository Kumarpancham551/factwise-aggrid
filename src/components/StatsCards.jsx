import { FaUsers, FaMoneyBillWave, FaUserCheck } from "react-icons/fa";

const StatsCards = ({ data }) => {
  const total = data.length;
  const avgSalary = Math.round(data.reduce((a, b) => a + b.salary, 0) / total);
  const active = data.filter((e) => e.isActive).length;

  const stats = [
    { label: "Total Employees", value: total, icon: <FaUsers /> },
    {
      label: "Average Salary",
      value: `$${avgSalary}`,
      icon: <FaMoneyBillWave />,
    },
    { label: "Active Employees", value: active, icon: <FaUserCheck /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((item, i) => (
        <div
          key={i}
          className="bg-white shadow-sm border p-6 rounded-2xl flex items-center gap-4"
        >
          <div className="text-blue-600 text-3xl">{item.icon}</div>
          <div>
            <p className="text-gray-500 text-sm">{item.label}</p>
            <h3 className="text-2xl font-bold">{item.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
