import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/header";

const UserPage = () => {
  const [myCargos, setMyCargos] = useState([]);
  const [filter, setFilter] = useState("all");
  const allCount = myCargos.length;
  const irsenCount = myCargos.filter(c => c.tulub === "ирсэн").length;
  const olgosonCount = myCargos.filter(c => c.tulub === "олгосон").length;
  
  useEffect(() => {
    const phone = localStorage.getItem("userPhone");
    if (!phone) return;

    axios
      .get(`http://localhost:5000/api/cargo/utas/${phone}`)
      .then((res) => setMyCargos(res.data.data || []))
      .catch((err) => console.error("Алдаа:", err));
  }, []);

  const filteredCargos = myCargos.filter((cargo) => {
    if (filter === "all") return true;
    return cargo.tulub === filter;
  });


const totalTultur = filteredCargos.reduce((sum, cargo) => {
  
    if (cargo.tulub === "ирсэн") {
      return sum + cargo.tultur; 
    }
    return sum; 
  }, 0);


  return (
    <div>
 <Header />
   
    <div className="container mt-4">
       
      <h3 className="text-center mb-3">📦 Миний ачаанууд</h3>

      <div className="mb-4 text-center">
  <button
    className={`btn btn-outline-primary mx-1 ${filter === 'all' ? 'active' : ''}`}
    onClick={() => setFilter('all')}
  >
    Бүгд <span className="badge bg-success ms-1">{allCount}</span>
  </button>
  <button
    className={`btn btn-outline-primary mx-1 ${filter === 'ирсэн' ? 'active' : ''}`}
    onClick={() => setFilter('ирсэн')}
  >
    Ирсэн ачаа <span className="badge bg-success ms-1">{irsenCount}</span>
  </button>
  <button
    className={`btn btn-outline-primary mx-1 ${filter === 'олгосон' ? 'active' : ''}`}
    onClick={() => setFilter('олгосон')}
  >
    Олгосон ачаа <span className="badge bg-success ms-1">{olgosonCount}</span>
  </button>
</div>


      {filter === "ирсэн" && (
  <div className="alert alert-primary text-center fw-bold">
    Ирсэн ачааны нийт төлбөр: {totalTultur.toLocaleString()}₮
  </div>
)}

      {/* Ачаануудын картууд */}
      <div className="row">
        {filteredCargos.length > 0 ? (
          filteredCargos.map((cargo, index) => (
            <div className="col-md-4 mb-4" key={cargo._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">
                    №{index + 1} - {cargo.trackCode}
                  </h5>
                  <div className="row">
                    <div className="col-md-6">
                      <p className="card-text">
                        <strong>Огноо:</strong>{" "}
                        {new Date(cargo.ogno).toLocaleDateString()}
                      </p>
                      <p className="card-text">
                        <strong>Төлөв:</strong>{" "}
                        <span
                          className={`badge ${
                            cargo.tulub === "олгосон"
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {cargo.tulub}
                        </span>
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p className="card-text">
                        <strong>Салбар:</strong> {cargo.salbar}
                      </p>
                      <p className="card-text">
                        <strong>Төлбөр:</strong>{" "}
                        {cargo.tultur.toLocaleString()}₮
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-info text-center">Ачаа олдсонгүй</div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default UserPage;
