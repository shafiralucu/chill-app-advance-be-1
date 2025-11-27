// src/controllers/upload.controller.js

export function done(req, res) {
  // Multer puts the uploaded file info on req.file
  if (!req.file) {
    return res.status(400).json({ error: "file is required" });
  }

  // File is stored in /uploads by multer, we just return an URL
  const fileUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

  return res.status(201).json({
    message: "File uploaded successfully",
    file_url: fileUrl,
  });
}
