const express = require('express');
const router = express.Router();
const multer = require('multer');
const XLSX = require('xlsx');
const Dataset = require('../models/Dataset');
const auth = require('../middleware/auth');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file' });
    const buffer = req.file.buffer;
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const sheets = workbook.SheetNames;
    const data = {};
    sheets.forEach(name => {
      const ws = workbook.Sheets[name];
      const json = XLSX.utils.sheet_to_json(ws, { defval: null });
      data[name] = json;
    });
    const dataset = new Dataset({ user: req.user.id, filename: req.file.originalname, sheets, data });
    await dataset.save();
    res.json({ message: 'Uploaded', datasetId: dataset._id, sheets });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/:id', auth, async (req, res) => {
  const ds = await Dataset.findById(req.params.id);
  if (!ds) return res.status(404).json({ message: 'Not found' });
  res.json(ds);
});

router.post('/:id/query', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { sheet, xCol, yCol } = req.body;
    const ds = await Dataset.findById(id);
    if (!ds) return res.status(404).json({ message: 'Not found' });
    const rows = ds.data[sheet] || [];
    const filtered = rows.map(r => ({ x: r[xCol], y: r[yCol], raw: r })).filter(p => p.x != null && p.y != null);
    res.json({ rows: filtered });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;