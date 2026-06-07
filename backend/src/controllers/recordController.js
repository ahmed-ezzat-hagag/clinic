const asyncHandler = require('../middleware/asyncHandler');
const recordService = require('../services/recordService');

exports.createRecord = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (req.files && req.files.length) {
    payload.files = req.files.map((file) => ({ filename: file.filename, url: `/uploads/${file.filename}`, mimeType: file.mimetype }));
  }
  const record = await recordService.createRecord(payload);
  res.status(201).json(record);
});

exports.getRecords = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.patient) filter.patient = req.query.patient;
  if (req.query.doctor) filter.doctor = req.query.doctor;
  const records = await recordService.getRecords(filter);
  res.json(records);
});

exports.getRecordById = asyncHandler(async (req, res) => {
  const record = await recordService.getRecordById(req.params.id);
  if (!record) return res.status(404).json({ error: true, message: 'Medical record not found' });
  res.json(record);
});

exports.updateRecord = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  const record = await recordService.updateRecord(req.params.id, payload);
  res.json(record);
});

exports.deleteRecord = asyncHandler(async (req, res) => {
  await recordService.deleteRecord(req.params.id);
  res.status(204).end();
});
