import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BsTelephoneFill, BsPersonFill, BsLockFill, BsEye, BsEyeSlash } from 'react-icons/bs';

const LoginForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        utas: "",
        pass: ""
      });


  const [utas, setUtas] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const [cargoInfo, setCargoInfo] = useState(null);
  const [trackCode, setTrackCode] = useState('');

//   localStorage.setItem("utas", res.data.utas);
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString();
  };
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", { utas, pass });
      if (res.data.success) {
        localStorage.setItem("userPhone", utas);
        navigate(res.data.redirect);
      } else {
        alert(res.data.message);
      }
    } catch (err) {
      alert("Алдаа гарлаа: " + err.response?.data?.message || err.message);
    }
  };


  const handleRegister = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post("http://localhost:5000/api/user/register", formData);
  
      if (response.status === 200 || response.status === 201) {
        alert("Амжилттай бүртгэгдлээ!");
        document.getElementById("closeModalBtn").click();
      } else {
        alert("Бүртгэл амжилтгүй боллоо.");
      }
    } catch (error) {
      if (error.response) {
        alert("Алдаа: " + error.response.data.message);
      } else {
        alert("Сервертэй холбогдоход алдаа гарлаа.");
      }
      console.error("Бүртгэхэд алдаа гарлаа:", error);
    }
  };



  const handleTrackSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:5000/api/cargo/${trackCode}`);
      console.log(res.data); 
      if (res.data.success && res.data.data.length > 0) {
        setCargoInfo(res.data.data[0]); 
      } else {
        setCargoInfo(null); 
      }
    } catch (err) {
      console.error("Алдаа гарлаа:", err.message);
      setCargoInfo(null); 
    }
  };
  
  
  return (
    <>
    <div 
//   className="container mt-4" 
  style={{
    backgroundImage: 'url("https://u-bag.co.za/wp-content/uploads/2023/04/transportation-logistics-container-cargo-ship-cargo-plane-3d-rendering-illustration.webp")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    padding: '20px' 
  }}
>
   
      <div className="container mr-12">
    
        <div  style={{
                backgroundColor: "rgba(248, 249, 250, 0.9)", 
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", 
                // maxWidth: "400px",
                width: "100%",
                // textAlign: "center"
              }}>
          <h1>MyCargo</h1>
          <h4 className="text-center mt-4">Манай системд тавтай морилно уу!</h4>
        </div>
      </div>
      <div className="container mt-5">
      <div className="row">
   
      <div className="col-md-6 d-flex align-items-center">
        <div style={{ maxWidth: "300px", margin: "auto"}}>
          <div
            style={{
                backgroundColor: "rgba(248, 249, 250, 0.9)", 
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", 
                maxWidth: "400px",
                width: "100%",
                textAlign: "center"
              }}
          >
            <h3 className="text-center mb-4">Нэвтрэх</h3>
            <form onSubmit={handleLogin}>
            
              <div className="input-group mb-3">
                <span className="input-group-text">
                  <BsTelephoneFill />
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Утасны дугаар"
                  value={utas}
                  onChange={(e) => setUtas(e.target.value)}
                  required
                />
              </div>

              <div className="input-group mb-3">
                <span className="input-group-text">
                  <BsLockFill />
                </span>
                <input
                  type={showPass ? "text" : "password"}
                  className="form-control"
                  placeholder="Нууц үг"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <BsEyeSlash /> : <BsEye />}
                </button>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary w-50">
                    Нэвтрэх
                </button>
                <button type="button" className="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#registerModal">
                        Бүртгүүлэх
                    </button>
                </div>

            </form>
            <form onSubmit={handleTrackSearch}>
              <div className="mb-3">
                <label htmlFor="trackCode" className="form-label">
                  Track кодаар ачаа хайх
                </label>
                <input
                    type="text"
                    className="form-control"
                    id="trackCode"
                    placeholder="Track код оруулна уу"
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    />
                    </div>
                    <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={trackCode.trim() === ''}
                    >
                    Хайх
                    </button>

            </form>
         
            {cargoInfo === null ? (
  <div className="mt-4 text-center">
    <p>Ачаа ирээгүй байна.</p>
  </div>
) : cargoInfo && (
    <div className="mt-4 border rounded p-3 bg-light">
    <h5 className="mb-3">Ачааны мэдээлэл</h5>
    <p><strong>Ирсэн огноо:</strong> {formatDate(cargoInfo.ogno) || 'Мэдээлэл байхгүй'}</p>
    <p><strong>Салбар:</strong> {cargoInfo.salbar || 'Мэдээлэл байхгүй'}</p>
    <p><strong>Төлбөр:</strong> {cargoInfo.tultur || 'Мэдээлэл байхгүй'}</p>
  </div>
)}

          </div>
          
        </div>
        
        </div>

       
    <div className="col-md-6 d-flex align-items-center">
      <div
            style={{
                backgroundColor: "rgba(248, 249, 250, 0.9)", // 50% тунгалаг цайвар саарал дэвсгэр
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)", // Зөөлөн сүүдэр
                maxWidth: "400px",
                width: "100%",
                textAlign: "center"
              }}
          >
      <h4>Танд хэрэгтэй бараа бүтээгдэхүүнийг хамгийн найдвартай, хурдан хугацаанд хүргэнэ</h4>
       <p> Та Хятадаас Монгол руу бараа бүтээгдэхүүн захиалж байгаа бол бидний тээврийн үйлчилгээ хамгийн оновчтой сонголт байх болно. Бид таны захиалгыг: </p> 
       <ul> <li><strong>Энгийн тээврээр</strong> 4-10 хоногийн дотор,</li> <li><strong>Шуурхай тээврээр</strong> ердөө 2-3 хоногийн дотор хүргэж өгнө.</li> </ul> 
      <p>  Ачааг тань бүрэн бүтэн, аюулгүй, түргэн шуурхай хүргэхийг бид зорьдог. </p> 
      <p> <strong>MyCargo</strong> танд хялбар, ойлгомжтой, найрсаг үйлчилгээ үзүүлж, аливаа асуудлыг хурдан шуурхай шийдвэрлэхийг эрхэмлэдэг. </p> 
     
      </div>
    </div>

        </div>
      </div>
      </div>

      <div className="modal fade" id="registerModal" tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Бүртгүүлэх</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" id="closeModalBtn"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleRegister}>

              <div className="input-group mb-3">
              <span className="input-group-text">
                    <BsPersonFill />
                </span>
                <input
                  className="form-control my-2"
                  name="name"
                  placeholder="Нэр"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                </div>
                <div className="input-group mb-3">
                <span className="input-group-text">
                  <BsTelephoneFill />
                </span>
                <input
                  className="form-control my-2"
                  name="utas"
                  placeholder="Утас"
                  onChange={(e) => setFormData({ ...formData, utas: e.target.value })}
                />
                </div>
                <div className="input-group mb-3">
                <span className="input-group-text">
                  <BsLockFill />
                </span>
                <input
                
                  className="form-control my-2"
                  name="pass"
                  type={showPass ? "text" : "password"}
                  placeholder="Нууц үг"
                  onChange={(e) => setFormData({ ...formData, pass: e.target.value })}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? <BsEyeSlash /> : <BsEye />}
                </button>
                </div>
                <button type="submit" className="btn btn-primary w-100">Бүртгүүлэх</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
