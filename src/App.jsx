import StatsCards from "./components/StatsCards";
import EmployeeGrid from "./components/EmployeeGrid";
import { employees } from "./data/employees";
import { FaUserTie } from "react-icons/fa";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
        <h1 className="text-xl font-bold flex items-center gap-2 mb-10">
          <FaUserTie className="text-blue-600" />
          FactWise Admin
        </h1>

        <nav>
          <ul className="space-y-4 text-gray-700">
            <li className="font-medium text-blue-600">Dashboard</li>
            <li className="hover:text-blue-600 cursor-pointer">Employees</li>
            <li className="hover:text-blue-600 cursor-pointer">Reports</li>
            <li className="hover:text-blue-600 cursor-pointer">Settings</li>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-8 ">
        <header className="mb-8 ">
          <h2 className="text-3xl font-bold text-gray-800">
            Employee Dashboard
          </h2>
          <p className="text-gray-500 mt-1">
            Complete overview of employee data & activity.
          </p>
        </header>
        <StatsCards data={employees} />
        <div className="mt-8">
          <EmployeeGrid />
        </div>
      </main>
    </div>
  );
}

export default App;
