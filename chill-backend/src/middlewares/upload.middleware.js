export function done(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "file is required" });
  }
  const url = `${process.env.BASE_URL}/uploads/${req.file.filename}`;
  res.status(201).json({ file_url: url });
}
