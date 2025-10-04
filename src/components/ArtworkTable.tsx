import React, { useState, useEffect } from "react";
import { DataTable, type DataTableSelectionSingleChangeEvent } from "primereact/datatable";
import { Column } from "primereact/column";
import "primereact/resources/themes/saga-blue/theme.css"; // theme
import "primereact/resources/primereact.min.css";           // core css
import "primeicons/primeicons.css";                         // icons

// Artwork interface
interface Artwork {
  id: string;
  title: string;
  place_of_origin?: string;
  artist_display?: string;
  date_start?: number;
  date_end?: number;
}

const ArtworkTable: React.FC = () => {
  // State
  const [rows, setRows] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [selectionForCurrentPage, setSelectionForCurrentPage] = useState<Artwork[]>([]);

  // Fake fetch function
  const fetchData = async (pageNumber: number, pageSize: number) => {
    setLoading(true);

    // Replace this with your real API call
    const start = (pageNumber - 1) * pageSize;
    const fakeData: Artwork[] = Array.from({ length: pageSize }, (_, i) => ({
      id: `${start + i + 1}`,
      title: `Artwork ${start + i + 1}`,
      place_of_origin: "Unknown",
      artist_display: "Artist Name",
      date_start: 1900 + i,
      date_end: 1900 + i + 5,
    }));

    setRows(fakeData);
    setTotalRecords(100); // example total records
    setLoading(false);
  };

  // Load data on page change
  useEffect(() => {
    fetchData(page, rowsPerPage);
  }, [page, rowsPerPage]);

  // Pagination event
  const onPage = (event: { first: number; rows: number }) => {
    const newPage = event.first / event.rows + 1;
    setPage(newPage);
  };

  // Selection change
  const onSelectionChange = (e: { value: Artwork[] }) => {
    setSelectionForCurrentPage(e.value);
  };

  return (
    <div>
      <DataTable
        value={rows}
        lazy
        paginator
        rows={rowsPerPage}
        first={(page - 1) * rowsPerPage}
        totalRecords={totalRecords}
        onPage={onPage}
        loading={loading}
        dataKey="id"
        selection={selectionForCurrentPage}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="id" header="Code" style={{ width: "8rem" }} />
        <Column field="title" header="Name" />
        <Column field="place_of_origin" header="Place" />
        <Column field="artist_display" header="Artist" />
        <Column
          header="Date"
          body={(row: Artwork) =>
            `${row.date_start ?? ""}${row.date_end ? " - " + row.date_end : ""}`
          }
        />
      </DataTable>
    </div>
  );
};

export default ArtworkTable;
