
import React, { useState } from "react";
import axios from "axios";
import { Modal, Button, Form } from "react-bootstrap";

const AchaaNem = ({ show, handleClose }) => {
  const [formData, setFormData] = useState({
    trackCode: "",
    utas: "",
    ogno: new Date().toISOString().split("T")[0],
    tulub: "ирсэн",
    tultur: 0,
    salbar: "Салбар 1"
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/cargo", formData);
      alert("Бараа нэмэгдлээ");
      handleClose();
    } catch (err) {
      alert("Алдаа гарлаа: " + err.message);
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton><Modal.Title>Бараа нэмэх</Modal.Title></Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
        <Form.Group className="mb-3">
              <Form.Label>Tracking код</Form.Label>
              <Form.Control
                type="text"
                name="trackCode"
                placeholder="Тrac кодоо зөв оруулна уу"
                required
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Утас</Form.Label>
              <Form.Control
                type="text"
                name="utas"
                placeholder="Утасны дугаар"
                required
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Төлбөр</Form.Label>
              <Form.Control
                type="number"
                name="tultur"
                placeholder="₮ төлбөр"
                required
                onChange={handleChange}
              />
            </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Болих</Button>
          <Button variant="primary" type="submit">Нэмэх</Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default AchaaNem;
