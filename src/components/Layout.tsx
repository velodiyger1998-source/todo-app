import React from "react";
import { Link, Outlet } from "react-router-dom";

export const Layout: React.FC = () => {
  return (
    <div>
      <nav
        style={{ padding: "10px", background: "#f0f0f0", marginBottom: "20px" }}
      >
        <Link to="/" style={{ marginRight: "15px" }}>
          Главная
        </Link>
        <Link to="/about">О проекте</Link>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};
