const PDFDocument = require('pdfkit');

exports.generateInvoicePdf = (invoice) => {
  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  doc.fontSize(20).text('Clinic Invoice', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Invoice ID: ${invoice._id}`);
  doc.text(`Patient: ${invoice.patient.name}`);
  doc.text(`Doctor: ${invoice.doctor.name}`);
  doc.text(`Status: ${invoice.status}`);
  doc.text(`Due: ${invoice.dueDate ? new Date(invoice.dueDate).toLocaleDateString() : 'N/A'}`);
  doc.moveDown();
  doc.text('Items:', { underline: true });
  invoice.items.forEach((item, idx) => {
    doc.text(`${idx + 1}. ${item.description} - $${item.price.toFixed(2)}`);
  });
  doc.moveDown();
  doc.fontSize(14).text(`Total: $${invoice.total.toFixed(2)}`);
  doc.end();
  return doc;
};
