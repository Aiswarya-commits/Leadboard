import * as React from "react";
import { Link, MemoryRouter, Route, Routes, useLocation } from "react-router";
import Pagination from "@mui/material/Pagination";
import PaginationItem from "@mui/material/PaginationItem";
import { Button } from "@mui/material";

function Content() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const page = parseInt(query.get("page") || "1", 10);
  return (
    <div style={{ display: "flex" }}>
      <Button
        style={{
          marginTop: "20px",
          color: "black",
          backgroundColor: "#f0f0f0",
        }}
      >
        <i class="fa-solid fa-arrow-left"></i> Previous
      </Button>
      <Pagination
        style={{ marginLeft: "400px", marginTop: "20px" }}
        page={page}
        count={10}
        renderItem={(item) => (
          <PaginationItem
            component={Link}
            to={`/inbox${item.page === 1 ? "" : `?page=${item.page}`}`}
            {...item}
          />
        )}
      />
      <Button
        style={{
          marginLeft: "550px",
          marginTop: "20px",
          color: "black",
          backgroundColor: "#f0f0f0",
        }}
      >
        Next <i class="fa-solid fa-arrow-right"></i>
      </Button>
    </div>
  );
}

export default function PaginationLink() {
  return (
    <MemoryRouter initialEntries={["/inbox"]} initialIndex={0}>
      <Routes>
        <Route path="*" element={<Content />} />
      </Routes>
    </MemoryRouter>
  );
}
