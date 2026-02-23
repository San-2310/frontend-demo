import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { AgGridReact } from "ag-grid-react";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { FiMaximize2, FiMinimize2, FiSearch } from "react-icons/fi";

export default function ResultsTable({
  rows = [],
  // eslint-disable-next-line no-unused-vars
  filename,
  onDownload,
  previewCount = 6,
}) {
  const [quickFilter, setQuickFilter] = useState("");
  const [open, setOpen] = useState(false);

  const columnDefs = useMemo(() => {
    const keys = new Set();
    rows.forEach((row) => {
      if (row && typeof row === "object" && !Array.isArray(row)) {
        Object.keys(row).forEach((k) => keys.add(k));
      }
    });

    return Array.from(keys).map((key) => ({
      headerName: key,
      field: key,
      sortable: true,
      resizable: true,
      flex: 1,
      minWidth: 140,
    }));
  }, [rows]);

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      flex: 1,
      minWidth: 140,
    }),
    [],
  );

  const previewRows = useMemo(
    () => rows.slice(0, previewCount),
    [rows, previewCount],
  );

  if (!rows.length) return null;

  return (
    <div className="tableCard">
      <div className="tableHeader">
        <div>
          {/* <p className="eyebrow">Interactive table</p> */}
          <h4>Insights snapshot</h4>
          <div className="tableMeta">
            <span>{rows.length} rows</span>
            <span>{columnDefs.length} columns</span>
          </div>
        </div>
        <div className="tableActions">
          <div className="filterInput">
            <FiSearch size={16} />
            <input
              value={quickFilter}
              onChange={(e) => setQuickFilter(e.target.value)}
              placeholder="Filter rows dynamically"
            />
          </div>
          <button
            className="ghost"
            onClick={() => setOpen(true)}
            title="Expand to fullscreen"
          >
            <FiMaximize2 />
            <span>Zoom</span>
          </button>
          {onDownload ? (
            <button className="secondary" onClick={onDownload}>
              Download CSV
            </button>
          ) : null}
        </div>
      </div>

      <div className="ag-theme-quartz compactGrid" data-color-layer="preview">
        <AgGridReact
          rowData={previewRows}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          animateRows
          suppressCellFocus
          pagination
          paginationPageSize={
            previewRows.length > 5 ? 5 : previewRows.length || 1
          }
          quickFilterText={quickFilter}
        />
      </div>

      {open
        ? createPortal(
            <div
              className="tableModalOverlay"
              role="dialog"
              aria-modal="true"
              onClick={() => setOpen(false)}
            >
              <div className="tableModal" onClick={(e) => e.stopPropagation()}>
                <div className="tableModalHeader">
                  <div>
                    <p className="eyebrow">Fullscreen view</p>
                    <h4>Explore every row</h4>
                  </div>
                  <div className="tableActions">
                    <div className="filterInput">
                      <FiSearch size={16} />
                      <input
                        value={quickFilter}
                        onChange={(e) => setQuickFilter(e.target.value)}
                        placeholder="Search & filter"
                        autoFocus
                      />
                    </div>
                    <button
                      className="ghost"
                      onClick={() => setOpen(false)}
                      title="Close fullscreen"
                    >
                      <FiMinimize2 />
                      <span>Close</span>
                    </button>
                    {onDownload ? (
                      <button className="secondary" onClick={onDownload}>
                        Download CSV
                      </button>
                    ) : null}
                  </div>
                </div>
                <div
                  className="ag-theme-quartz fullGrid"
                  data-color-layer="full"
                >
                  <AgGridReact
                    rowData={rows}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    animateRows
                    suppressCellFocus
                    pagination
                    paginationPageSize={12}
                    quickFilterText={quickFilter}
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
