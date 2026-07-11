import express from "express";

const router = express.Router();

// POST /api/admin/login — simple shared-password check
router.post("/login", (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ message: "Password is required" });
  }

  if (password === process.env.ADMIN_PASSWORD) {
    return res.json({ success: true });
  }

  return res.status(401).json({ success: false, message: "Incorrect password" });
});

export default router;
