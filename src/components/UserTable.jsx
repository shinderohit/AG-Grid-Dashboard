import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { useEffect, useMemo, useRef } from "react";

ModuleRegistry.registerModules([AllCommunityModule]);

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

function UserTable({ rowData, exportTrigger }) {
  const gridRef = useRef();

  const columnDefs = useMemo(
    () => [
      {
        headerName: "ID",
        field: "id",
        sortable: true,
        filter: true,
        width: 80,
      },
      {
        headerName: "First Name",
        field: "firstName",
        sortable: true,
        filter: true,
        flex: 1,
      },
      {
        headerName: "Last Name",
        field: "lastName",
        sortable: true,
        filter: true,
        flex: 1,
      },
      {
        headerName: "Email",
        field: "email",
        sortable: true,
        filter: true,
        flex: 1.5,
      },
      {
        headerName: "Department",
        field: "department",
        sortable: true,
        filter: true,
        flex: 1,
      },
      {
        headerName: "Position",
        field: "position",
        sortable: true,
        filter: true,
        flex: 1.5,
      },
      {
        headerName: "Location",
        field: "location",
        sortable: true,
        filter: true,
        flex: 1,
      },
      {
        headerName: "Salary",
        field: "salary",
        sortable: true,
        filter: true,
        flex: 1,
      },
      {
        headerName: "Status",
        field: "isActive",
        cellRenderer: (params) => {
          const color = params.value ? "green" : "red";
          const status = params.value ? "Active" : "Inactive";

          return (
            <span
              style={{
                backgroundColor: color,
                color: "white",
                padding: "4px 10px",
                borderRadius: "20px",
                fontSize: "12px",
              }}
            >
              {status}
            </span>
          );
        },
      },
    ],
    [],
  );

  const defaultColDef = useMemo(
    () => ({
      resizable: true,
      floatingFilter: true,
    }),
    [],
  );

  const exportCSV = () => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv();
    }
  };

  useEffect(() => {
    if (exportTrigger > 0) {
      exportCSV();
    }
  }, [exportTrigger]);

  return (
    <div className="bg-white rounded-xl shadow-md p-4">
      <div className="flex justify-end mb-4">
        <button
          onClick={exportCSV}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Export CSV
        </button>
      </div>

      <div className="ag-theme-alpine" style={{ height: 500, width: "100%" }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={5}
          paginationPageSizeSelector={false}
          rowSelection={{ mode: "multiRow" }}
          theme="legacy"
          animateRows={true}
        />
      </div>
    </div>
  );
}

export default UserTable;
