const Item = require("../models/Item");

// ✅ Upload Item (Donor)
exports.uploadItem = async (req, res) => {
  try {
    const { name, category, description, condition, location } = req.body;

    const item = new Item({
      name,
      category,
      description,
      condition,
      location,
      image: req.file ? req.file.filename : "",
      status: "Pending"
    });

    await item.save();

    res.status(201).json({
      message: "Item uploaded successfully and waiting for approval"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get Approved Items (Receiver)
exports.getApprovedItems = async (req, res) => {
  try {
    const items = await Item.find({ status: "Approved" });

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get All Items (Admin)
exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.find();

    res.status(200).json(items);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Approve Item (Admin)
exports.approveItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status: "Approved" },
      { new: true }
    );

    res.json({
      message: "Item approved",
      item
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ❌ Reject Item (Admin)
exports.rejectItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status: "Rejected" },
      { new: true }
    );

    res.json({
      message: "Item rejected",
      item
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
