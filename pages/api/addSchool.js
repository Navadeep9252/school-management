// pages/api/addSchool.js
import { connectDB } from "../../connectDB";

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const { name, address, city, image } = req.body;

      if (!name || !address || !city) {
        return res.status(400).json({ error: "Missing fields" });
      }

      const pool = await connectDB();
      const [result] = await pool.query(
        "INSERT INTO schools (name, address, city, image) VALUES (?, ?, ?, ?)",
        [name, address, city, image || ""]
      );

      const newSchool = {
        id: result.insertId,
        name,
        address,
        city,
        image: image || "",
      };

      res.status(201).json(newSchool);
    } catch (err) {
      console.error("DB Error:", err);
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
