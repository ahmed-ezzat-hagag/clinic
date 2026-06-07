const asyncHandler = require('../middleware/asyncHandler');
const billingService = require('../services/billingService');
const { generateInvoicePdf } = require('../utils/pdfGenerator');

exports.createInvoice = asyncHandler(async (req, res) => {
  const invoice = await billingService.createInvoice(req.body);
  res.status(201).json(invoice);
});

exports.getInvoices = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.patient) filter.patient = req.query.patient;
  if (req.query.doctor) filter.doctor = req.query.doctor;
  if (req.query.status) filter.status = req.query.status;
  const invoices = await billingService.getInvoices(filter);
  res.json(invoices);
});

exports.getInvoiceById = asyncHandler(async (req, res) => {
  const invoice = await billingService.getInvoiceById(req.params.id);
  if (!invoice) return res.status(404).json({ error: true, message: 'Invoice not found' });
  res.json(invoice);
});

exports.updateInvoice = asyncHandler(async (req, res) => {
  const invoice = await billingService.updateInvoice(req.params.id, req.body);
  res.json(invoice);
});

exports.payInvoice = asyncHandler(async (req, res) => {
  const invoice = await billingService.payInvoice(req.params.id);
  res.json(invoice);
});

exports.downloadPdf = asyncHandler(async (req, res) => {
  const invoice = await billingService.getInvoiceById(req.params.id);
  if (!invoice) return res.status(404).json({ error: true, message: 'Invoice not found' });
  await invoice.populate('patient doctor');
  const doc = generateInvoicePdf(invoice);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice._id}.pdf`);
  doc.pipe(res);
});
