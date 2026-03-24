const express = require("express");
const router = express.Router();

const {
  uploadItem,
  getApprovedItems,
  getAllItems,
  approveItem,
  rejectItem
} = require("../controllers/itemControllers"); // ✅ correct name

const upload = require("../middleware/uploadMiddleware");
const auth = require("../middleware/authMiddleware");

// ✅ Upload item (Donor)
router.post("/upload", auth, upload.single("image"), uploadItem);

// ✅ Get approved items (Receiver)
router.get("/", getApprovedItems);

// ✅ Get all items (Admin)
router.get("/all", getAllItems);

// ✅ Approve item (Admin)
router.put("/approve/:id", approveItem);

// ✅ Reject item (Admin)
router.put("/reject/:id", rejectItem);

// ✅ EXPORT (VERY IMPORTANT)
module.exports = router;
