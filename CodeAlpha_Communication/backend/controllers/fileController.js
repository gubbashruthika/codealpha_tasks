const uploadFile = (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  res.json({
    filename: req.file.filename,
    originalname: req.file.originalname,
    size: req.file.size,
    url: `http://localhost:5003/uploads/${req.file.filename}`,
  });
};

module.exports = { uploadFile };