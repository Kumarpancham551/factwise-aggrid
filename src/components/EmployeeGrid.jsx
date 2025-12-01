import React, { useState, useMemo, useRef } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { employees } from "../data/employees";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
  FaDownload,
} from "react-icons/fa";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeGrid = () => {
  const [rowData, setRowData] = useState(employees);
  const gridRef = useRef(null);

  // store API
  const [gridApi, setGridApi] = useState(null);

  const columnDefs = useMemo(
    () => [
      {
        headerName: "ID",
        field: "id",
        sortable: true,
        filter: true,
        checkboxSelection: true,
      },
      {
        headerName: "First Name",
        field: "firstName",
        sortable: true,
        filter: true,
      },
      {
        headerName: "Last Name",
        field: "lastName",
        sortable: true,
        filter: true,
      },
      { headerName: "Email", field: "email", sortable: true, filter: true },
      {
        headerName: "Department",
        field: "department",
        sortable: true,
        filter: true,
      },
      {
        headerName: "Position",
        field: "position",
        sortable: true,
        filter: true,
      },
      { headerName: "Salary", field: "salary", sortable: true, filter: true },
      {
        headerName: "Hire Date",
        field: "hireDate",
        sortable: true,
        filter: true,
      },
      { headerName: "Age", field: "age", sortable: true, filter: true },
      {
        headerName: "Location",
        field: "location",
        sortable: true,
        filter: true,
      },
      {
        headerName: "Performance Rating",
        field: "performanceRating",
        sortable: true,
        filter: true,
      },
      {
        headerName: "Projects Completed",
        field: "projectsCompleted",
        sortable: true,
        filter: true,
      },
      {
        headerName: "Active",
        field: "isActive",
        width: 120,
        cellRenderer: (params) =>
          params.value ? (
            <FaCheckCircle className="text-green-600" />
          ) : (
            <FaTimesCircle className="text-red-500" />
          ),
      },
      {
        headerName: "Skills",
        field: "skills",
        valueGetter: (p) => p.data.skills.join(", "),
      },
      { headerName: "Manager", field: "manager", sortable: true, filter: true },
    ],
    []
  );

  // store API on grid ready
  const onGridReady = (params) => {
    setGridApi(params.api);
  };

  const onSearch = (e) => {
    gridApi?.setQuickFilter(e.target.value);
  };

  const exportCSV = () => {
    gridApi?.exportDataAsCsv({
      fileName: "employees.csv",
    });
  };

  return (
    <div className="bg-white shadow-md rounded-2xl border p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div className="hidden lg:block">
          <h3 className="text-xl font-semibold text-gray-800">
            Employee Directory
          </h3>
          <p className="text-gray-500 text-sm">
            Search, filter, and export employee data
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              onChange={onSearch}
              className="pl-10 pr-3 py-2 w-64 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            <FaDownload /> Export CSV
          </button>
        </div>
      </div>

      <div className="ag-theme-alpine" style={{ height: 350 }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          animateRows={true}
          onGridReady={onGridReady}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
