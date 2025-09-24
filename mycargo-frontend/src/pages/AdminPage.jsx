import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/header";
import CargoModal from "./addPage";
import { FaPlus, FaTrash, FaExchangeAlt } from "react-icons/fa";

const AdminPage = () => {
  const [cargos, setCargos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [showModal, setShowModal] = useState(false);


  const handleAddCargo = () => {
    setShowModal(true);
  };
  
  

  const fetchCargos = () => {
    axios.get("http://localhost:5000/api/cargo")
      .then(res => setCargos(res.data))
      .catch(err => console.error("Алдаа:", err));
  };

  useEffect(() => {
    fetchCargos();
  }, []);

  const handleCheckboxChange = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return alert("Сонгосон бараа алга!");
    if (window.confirm("Сонгосон бараануудыг устгах уу?")) {
      await Promise.all(selectedIds.map(id =>
        axios.delete(`http://localhost:5000/api/cargo/${id}`)
      ));
      setSelectedIds([]);
      fetchCargos();
    }
  };
<CargoModal show={showModal} handleClose={() => setShowModal(false)} />
  const handleToggleStatusSelected = async () => {
    if (selectedIds.length === 0) return alert("Сонгосон бараа алга!");
  
    try {
      const updates = cargos
        .filter(c => selectedIds.includes(c._id))
        .map(c => {
          const newStatus = c.tulub === "олгосон" ? "ирсэн" : "олгосон";
          return axios.put(`http://localhost:5000/api/cargo/${c._id}`, {
            tulub: newStatus, 
          });
        });
  
      await Promise.all(updates);
      setSelectedIds([]);
      fetchCargos();
    } catch (error) {
      console.error("Төлөв өөрчлөх үед алдаа гарлаа:", error.response?.data || error.message);
      alert("Алдаа гарлаа: " + (error.response?.data?.message || "Төлөв шинэчилж чадсангүй."));
    }
  };
  

  const filteredCargos = cargos.filter((cargo) =>
    (cargo.trackCode?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
     cargo.utas?.includes(searchTerm))
  );

  
  const totalTultur = filteredCargos.reduce((sum, cargo) => {
  
    if (cargo.tulub === "ирсэн") {
      return sum + cargo.tultur; 
    }
    return sum; 
  }, 0);

  return (
    <>
     {showModal && (
      <CargoModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onCargoAdded={fetchCargos} 
      />
    )}
    
    <div>
 <Header />
    <div className="container mt-4">
      <h2 className="text-center mb-4">📦 Бүх барааны жагсаалт</h2>

    
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap">
  <div className="col-md-12 col-lg-4 mb-2">
    <input
      type="text"
      className="form-control"
      placeholder="Хайх (Track код эсвэл Утас)..."
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>

  <div className="d-flex  gap-3">
    <h5 className="mb-2">Нийт төлбөр: {totalTultur.toLocaleString()}₮</h5>
    <div className="d-flex gap-2">
      <button className="btn btn-primary" onClick={handleAddCargo}>
        <FaPlus className="me-1" /> Бараа нэмэх
      </button>
      <button className="btn btn-danger" onClick={handleDeleteSelected}>
        <FaTrash className="me-1" /> Устгах
      </button>
      <button className="btn btn-warning" onClick={handleToggleStatusSelected}>
        <FaExchangeAlt className="me-1" /> Төлөв солих
      </button>
    </div>
  </div>
</div>


      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-dark">
            <tr>
              <th><input type="checkbox" onChange={(e) => {
                const checked = e.target.checked;
                setSelectedIds(checked ? filteredCargos.map(c => c._id) : []);
              }} checked={selectedIds.length === filteredCargos.length && filteredCargos.length !== 0} /></th>
              <th>№</th>
              <th>Track код</th>
              <th>Утас</th>
              <th>Огноо</th>
              <th>Төлөв</th>
              <th>Төлбөр</th>
              <th>Салбар</th>
            </tr>
          </thead>
          <tbody>
            {filteredCargos.map((cargo, index) => (
              <tr key={cargo._id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(cargo._id)}
                    onChange={() => handleCheckboxChange(cargo._id)}
                  />
                </td>
                <td>{index + 1}</td>
                <td>{cargo.trackCode}</td>
                <td>{cargo.utas}</td>
                <td>{new Date(cargo.ogno).toLocaleDateString()}</td>
                <td>
                  <span
                    className={`badge ${cargo.tulub === "олгосон" ? "bg-success" : "bg-warning text-dark"}`}
                  >
                    {cargo.tulub}
                  </span>
                </td>
                <td>{cargo.tultur.toLocaleString()}₮</td>
                <td>{cargo.salbar}</td>
              </tr>
            ))}
            {filteredCargos.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center">Ачаа олдсонгүй</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
    </div>
    </>
  );
};

export default AdminPage;
