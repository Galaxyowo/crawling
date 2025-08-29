import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaFileAlt, FaChartBar } from "react-icons/fa";

const menuItems = [
  { icon: <FaHome />, label: "Crawling Form", to: "/" },
  { icon: <FaFileAlt />, label: "Crawling Categories", to: "/crawling-categories" },
    { icon: <FaChartBar />, label: "Data Categories", to: "/data-categories" },
];

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
      <div className="sidebar-wrapper py-3 px-2">
        <nav>
          <ul
            className="nav sidebar-menu flex-column"
            data-lte-toggle="treeview"
            role="menu"
            data-accordion="false"
          >
            <li className="nav-header">Crawling Management</li>

            {menuItems.map((item, index) => (
              <li className="nav-item" key={index}>
                <Link
                  to={item.to}
                  className={`nav-link ${location.pathname === item.to ? "active" : ""}`}
                >
                  <i className="nav-icon me-2">{item.icon}</i>
                  <p>{item.label}</p>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
