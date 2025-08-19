import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ProfileMenu from "./components/ProfileMenu";
import {
  ArrowBigDown,
  ArrowDownNarrowWide,
  ArrowDownWideNarrow,
  BarChart,
  BarChart2Icon,
  BarChartBig,
  BarChartBigIcon,
  BellRing,
  Book,
  BookPlus,
  Download,
  Filter,
  LucideArrowBigDown,
  LucideMenu,
  Menu,
  MenuIcon,
  MenuSquareIcon,
  Recycle,
  RecycleIcon,
} from "lucide-react";
import PaginationLink from "./components/Pagination";

const LeadsPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const tableData = [
    {
      id: "#3066",
      name: "Olivia Rhye",
      company: "Empire Mark",
      email: "rhye@mpicremark.io",
      phone: "+1 (218) 699-3149",
      value: "$1,821.02",
      tag: "Important",
      source: "Facebook",
      status: "Customer",
      created: "Just now",
      assigned: "https://i.pravatar.cc/40?img=1",
    },
    {
      id: "#3065",
      name: "Phoenix Baker",
      company: "Wit Ventures",
      email: "baker@witventures.com",
      phone: "+1 (326) 507-6709",
      value: "$8,398.70",
      tag: "Follow up",
      source: "Facebook",
      status: "Qualified",
      created: "44 mins ago",
      assigned: "https://i.pravatar.cc/40?img=2",
    },
    {
      id: "#3064",
      name: "Lana Steiner",
      company: "Factor Four",
      email: "steiner@factorfour.com",
      phone: "+1 (208) 608-6292",
      value: "$5,286.94",
      tag: "Review",
      source: "LinkedIn",
      status: "Working",
      created: "3 hr ago",
      assigned: "https://i.pravatar.cc/40?img=3",
    },
    {
      id: "#3063",
      name: "Demi Wilkinson",
      company: "Market Square",
      email: "wilkinson@marketsq.com",
      phone: "+1 (317) 234-6482",
      value: "$2,968.95",
      tag: "Follow up",
      source: "Dribbble",
      status: "Contacted",
      created: "7 hr ago",
      assigned: "https://i.pravatar.cc/40?img=4",
    },
    {
      id: "#3062",
      name: "Candice Wu",
      company: "Voice Firm",
      email: "candice@voicefirm.com",
      phone: "+1 (680) 539-0761",
      value: "$7,005.23",
      tag: "Review",
      source: "LinkedIn",
      status: "Qualified",
      created: "12 hr ago",
      assigned: "https://i.pravatar.cc/40?img=5",
    },
    {
      id: "#3061",
      name: "Natal Craig",
      company: "Maxus Media",
      email: "natal@maxusmedia.net",
      phone: "+1 (540) 683-1441",
      value: "$2,595.82",
      tag: "Review",
      source: "UpWork",
      status: "Proposal Sent",
      created: "Yesterday",
      assigned: "https://i.pravatar.cc/40?img=8",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
        background: "#f9fafb",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div
          style={{
            height: "50px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
            background: "#fff",
            borderBottom: "1px solid #eee",
          }}
        >
          {/* <i class="fa-solid fa-bars"></i> */}
          <LucideMenu />
          <input
            type="text"
            placeholder="Search"
            style={{
              padding: "6px 12px 6px 30px", // extra left padding for icon
              borderRadius: "6px",
              border: "1px solid #ddd",
              width: "250px",
              marginRight: "950px",
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='black' class='bi bi-search' viewBox='0 0 16 16'> <path d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.415l-3.85-3.85zm-5.242.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z'/></svg>\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "8px center",
              backgroundSize: "16px 16px",
            }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <BellRing />
            <ProfileMenu />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#fff",
            padding: "10px 20px",
            borderBottom: "1px solid #e5e7eb",
          }}
        >
          <div>
            <h2 style={{ margin: 0 }}>Leads Management</h2>
            <p>Organize leads and track their progress effectively here</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={() => setShowModal(true)}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              + New Lead
            </button>
            <button
              style={{
                background: "#e5e7eb",
                border: "none",
                padding: "8px 16px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              <i class="fa-solid fa-down-long"></i> Export
            </button>
            {/* <ProfileMenu /> */}
          </div>
        </div>

        {/* Stats */}
        {/* Stats Section - One Long Card */}
        <div
          style={{
            background: "#fff",
            margin: "20px",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            display: "flex",
            justifyContent: "space-around",
          }}
        >
          {[
            { label: "New", value: "127" },
            { label: "Contacted", value: "705k" },
            { label: "Qualified", value: "249k" },
            { label: "Working", value: "57k" },
            { label: "Proposal Sent", value: "1.1k" },
            { label: "Customer", value: "3.7k" },
            { label: "Lost Leads", value: "5.2k" },
          ].map((item, idx) => (
            <div key={idx} style={{ textAlign: "center", flex: 1 }}>
              <p
                style={{
                  margin: 0,
                  color:
                    item.label === "Customer"
                      ? "green"
                      : item.label === "Lost Leads"
                      ? "red"
                      : "#6b7280",
                  fontWeight: "600",
                }}
              >
                {item.label}
              </p>
              <h3 style={{ margin: 0, marginTop: "10px" }}>{item.value}</h3>
            </div>
          ))}
        </div>

        {/* Table */}
        <div
          style={{
            background: "#fff",
            margin: "20px",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <div>
              <button
                style={{
                  marginRight: "10px",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  cursor: "pointer",
                }}
              >
                <Filter size={15} /> Filter
              </button>
              <button
                style={{
                  marginRight: "10px",

                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  cursor: "pointer",
                }}
              >
                <BookPlus size={15} /> Bulk Actions
              </button>
              <button
                style={{
                  padding: "6px 12px",
                  borderRadius: "6px",
                  border: "1px solid #ddd",
                  cursor: "pointer",
                }}
              >
                <RecycleIcon size={15} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Search"
              style={{
                padding: "6px 12px 6px 30px",
                borderRadius: "6px",
                border: "1px solid #ddd",
                backgroundImage:
                  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='black' class='bi bi-search' viewBox='0 0 16 16'> <path d='M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001l3.85 3.85a1 1 0 0 0 1.415-1.415l-3.85-3.85zm-5.242.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z'/></svg>\")",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "8px center",

                marginLeft: "950px",
              }}
            />
            <button
              style={{
                padding: "6px 12px",
                borderRadius: "6px",
                border: "1px solid #ddd",
                cursor: "pointer",
              }}
            >
              <BarChartBig size={15} /> View
            </button>
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f3f4f6", textAlign: "left" }}>
                <th style={{ padding: "10px" }}>
                  <i class="fa-regular fa-square"></i>
                </th>
                <th style={{ padding: "10px" }}>Lead ID</th>
                <th style={{ padding: "10px" }}>Customer</th>
                <th style={{ padding: "10px" }}>Company</th>
                <th style={{ padding: "10px" }}>Email</th>
                <th style={{ padding: "10px" }}>Phone</th>
                <th style={{ padding: "10px" }}>Value</th>
                <th style={{ padding: "10px" }}>Tags</th>
                <th style={{ padding: "10px" }}>Source</th>
                <th style={{ padding: "10px" }}>Assigned</th>
                <th style={{ padding: "10px" }}>Status</th>
                <th style={{ padding: "10px" }}>Created </th>
                <th style={{ padding: "10px" }}> </th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "10px" }}>
                    <i class="fa-regular fa-square"></i>
                  </td>

                  <td style={{ padding: "10px" }}>{row.id}</td>
                  <td
                    style={{
                      padding: "10px",
                      color: "#2563eb",
                      cursor: "pointer",
                    }}
                  >
                    {row.name}
                  </td>
                  <td style={{ padding: "10px" }}>{row.company}</td>
                  <td style={{ padding: "10px", color: "#2563eb" }}>
                    {row.email}
                  </td>
                  <td style={{ padding: "10px", color: "#2563eb" }}>
                    {row.phone}
                  </td>
                  <td style={{ padding: "10px" }}>{row.value}</td>

                  {/* ✅ TAGS */}
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "2px 6px",
                        borderRadius: "6px",
                        ...(row.tag === "Important"
                          ? {
                              color: "red",
                              border: "1px solid red",
                              background: "transparent",
                            }
                          : row.tag === "Follow up"
                          ? {
                              background: "#fef3c7",
                              color: "#b45309",
                              border: "1px solid #f59e0b",
                            }
                          : {
                              background: "#f3f4f6",
                              color: "#374151",
                            }),
                      }}
                    >
                      {row.tag}
                    </span>
                  </td>

                  <td style={{ padding: "10px" }}>{row.source}</td>
                  <td style={{ padding: "10px" }}>
                    <img
                      src={row.assigned}
                      alt="assigned"
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                      }}
                    />
                  </td>

                  {/* ✅ STATUS */}
                  <td style={{ padding: "10px" }}>
                    <span
                      style={{
                        padding: "2px 6px",
                        borderRadius: "6px",
                        ...(row.tag === "Important"
                          ? {
                              color: "green",
                              border: "1px solid green",
                              background: "transparent",
                            }
                          : row.status === "Qualified"
                          ? {
                              background: "#fef3c7",
                              color: "#b45309",
                              border: "1px solid #f59e0b",
                            }
                          : {
                              background: "#f3f4f6",
                              color: "#374151",
                            }),
                      }}
                    >
                      {row.status}
                    </span>
                  </td>

                  <td style={{ padding: "10px" }}>{row.created} </td>
                  <td style={{ padding: "10px" }}>
                    <i class="fa-solid fa-ellipsis-vertical"></i>{" "}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <PaginationLink />
        </div>

        {/* Modal */}
        {showModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "8px",
                width: "400px",
              }}
            >
              <h3>Add New Lead</h3>
              <input
                placeholder="Name"
                style={{
                  width: "100%",
                  marginBottom: "10px",
                  padding: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                }}
              />
              <input
                placeholder="Email"
                style={{
                  width: "100%",
                  marginBottom: "10px",
                  padding: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                }}
              />
              <input
                placeholder="Phone"
                style={{
                  width: "100%",
                  marginBottom: "10px",
                  padding: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                }}
              />
              <input
                placeholder="Company"
                style={{
                  width: "100%",
                  marginBottom: "10px",
                  padding: "8px",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                }}
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    border: "1px solid #ddd",
                    cursor:"pointer"
                  }}
                >
                  Cancel
                </button>
                <button
                  style={{
                    padding: "8px 16px",
                    borderRadius: "6px",
                    background: "#2563eb",
                    color: "#fff",
                    border: "none",
                    cursor:"pointer"

                  }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadsPage;
