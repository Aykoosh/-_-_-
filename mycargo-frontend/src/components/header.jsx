import React from "react";

const Header = () => {
  const userPhone = localStorage.getItem("utas") || "Хэрэглэгч";

  const handleLogout = () => {
    localStorage.removeItem("userPhone");
    localStorage.removeItem("utas"); // утас хадгалсан нэр байж магад
    window.location.href = "/";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm mb-4">
      <div className="container">
        <span className="navbar-brand">📦 Карго систем</span>
        <div className="d-flex align-items-center">
          <span className="me-3 fw-bold">👤 {userPhone}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
            Гарах
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
