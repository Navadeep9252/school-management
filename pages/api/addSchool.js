// pages/api/addSchool.js
import formidable from "formidable";
import path from "path";
import fs from "fs";
import { connectDB } from "@/lib/db";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    // ✅ Only create upload folder if it doesn’t exist
    const uploadDir = path.join(process.cwd(), "public", "schoolImages");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: 2 * 1024 * 1024,
      filter: (part) => part.mimetype?.startsWith("image/"),
      filename: (name, ext, part) => {
        const base = (part.originalFilename || "image")
          .toLowerCase()
          .replace(/\s+/g, "-");
        return `${Date.now()}-${base}`;
      },
    });

    const { fields, files } = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve({ fields, files });
      });
    });

    // normalize fields
    const get = (v) => (Array.isArray(v) ? v[0] : v);
    const name = get(fields.name);
    const email_id = get(fields.email_id);
    const address = get(fields.address);
    const city = get(fields.city);
    const state = get(fields.state);
    const contact = get(fields.contact);

    const imageFile = Array.isArray(files.image) ? files.image[0] : files.image;
    if (!imageFile) {
      return res.status(400).json({ error: "Image is required" });
    }

    const imageName = path.basename(imageFile.filepath);

    // ✅ Insert into DB
    const db = await connectDB();
    await db.execute(
      `INSERT INTO schools (name, email_id, address, city, state, contact, image) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, email_id, address, city, state, contact, imageName]
    );

    return res.status(200).json({ message: "School added successfully!" });
  } catch (err) {
    console.error("🔥 API error:", err);
    return res.status(500).json({ error: err.message || "Unknown server error" });
  }
}
