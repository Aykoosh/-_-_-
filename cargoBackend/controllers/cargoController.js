
const burtgel = require("../models/burModel");
// Бүх ачаа авах
// const Burtgel = require("../models/burModel"); // эхэнд нэмэх

const getAllburtgel = async (req, res) => {
  try {
      const burtgelList = await burtgel.find();  // burtgel модель ашиглаж өгөгдөл авна
      res.json(burtgelList);  // Хариу өгөгдлийг буцаах
  } catch (err) {
      res.status(400).json({ message: err.message });
  }
};

// TrackCodаар   ачаа авах
const getBurtgelByTrackCode = async (req, res) => {
  try {
    const bar = await burtgel.find({ trackCode: req.params.trackCode });

    if (!bar || bar.length === 0) {
      return res.status(404).json({ message: "Ачаа олдсонгүй" });
    }

    res.status(200).json({
      success: true,
      data: bar
    });

  } catch (err) {
    res.status(500).json({ message: "Серверийн алдаа: " + err.message });
  }
};

const getBurtgelByDugaar = async (req, res) => {
  try {
    const utas = req.params.utas?.trim();
    console.log("req.params", req.params);

    console.log("Хайж буй утас:", utas);

    const dugaar = await burtgel.find({ utas });

    if (!dugaar || dugaar.length === 0) {
      return res.status(404).json({ message: "Ачаа олдсонгүй" });
    }

    res.status(200).json({
      success: true,
      data: dugaar
    });

  } catch (err) {
    console.error("Серверийн алдаа:", err);
    res.status(500).json({ message: "Серверийн алдаа: " + err.message });
  }
};




// Шинэ ачаа нэмэх

const createburtgel = async(req,res)=>{
  const burtgelobj = await burtgel.create(req.body);
  res.status(200).json({
      success: true,
      data: burtgelobj
   });
  //  catch (err) {
    //         res.status(400).json({ message: err.message });
    //     }
}

// Ачаа засах
const updateburtgel = async (req, res) => {
    try {
        const updatedBurtgel = await burtgel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedBurtgel) {
            return res.status(404).json({ message: "Ачаа олдсонгүй" });
        }
        res.json(updatedBurtgel);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Ачаа устгах
const deleteburtgel = async (req, res) => {
    try {
        const deletedBurtgel = await burtgel.findByIdAndDelete(req.params.id);
        if (!deletedBurtgel) {
            return res.status(404).json({ message: "Acha not found" });
        }
        res.json({ message: "Acha deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = { getAllburtgel, getBurtgelByTrackCode, getBurtgelByDugaar, createburtgel, updateburtgel, deleteburtgel };
