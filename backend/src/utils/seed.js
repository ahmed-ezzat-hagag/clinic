require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const connectDB = require('../config/db');

const seed = async () => {
  try {
    await connectDB();
    const adminEmail = 'admin@clinic.local';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      const hash = await bcrypt.hash('Password123!', 10);
      admin = await User.create({ name: 'Admin', email: adminEmail, password: hash, role: 'admin' });
      console.log('Created admin user ->', adminEmail);
    } else {
      console.log('Admin user already exists');
    }

    const hasDocs = await Doctor.countDocuments();
    let doc1;
    let doc2;
    if (!hasDocs) {
      doc1 = await Doctor.create({ name: 'Dr. Alice Smith', specialization: 'Cardiology', workingHours: [{ day: 'Mon', from: '09:00', to: '17:00' }] });
      doc2 = await Doctor.create({ name: 'Dr. Bob Lee', specialization: 'Dermatology', workingHours: [{ day: 'Tue', from: '10:00', to: '16:00' }] });
      console.log('Seeded sample doctors');
    } else {
      console.log('Doctors already exist');
      const docs = await Doctor.find().limit(2);
      [doc1, doc2] = docs;
    }

    const hasPatients = await Patient.countDocuments();
    let patient;
    if (!hasPatients) {
      patient = await Patient.create({
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1234567890',
        gender: 'male',
        dob: '1985-05-12',
        address: '123 Main St',
        emergencyContact: { name: 'Jane Doe', phone: '+1234567891', relation: 'Spouse' },
        medicalHistory: [{ condition: 'Hypertension', notes: 'Taking medication', diagnosedOn: '2018-02-01' }]
      });
      console.log('Seeded sample patient');
    } else {
      patient = await Patient.findOne();
      console.log('Patients already exist');
    }

    const hasAppointments = await Appointment.countDocuments();
    let appointment;
    if (!hasAppointments) {
      appointment = await Appointment.create({ patient: patient._id, doctor: doc1._id, appointmentDate: new Date(Date.now() + 86400000), reason: 'Routine checkup' });
      console.log('Seeded sample appointment');
    } else {
      appointment = await Appointment.findOne();
      console.log('Appointments already exist');
    }

    const hasRecords = await MedicalRecord.countDocuments();
    if (!hasRecords) {
      await MedicalRecord.create({
        patient: patient._id,
        doctor: doc1._id,
        appointment: appointment._id,
        notes: 'Patient shows healthy vital signs.',
        diagnosis: 'General wellness',
        prescriptions: ['Vitamin D 1000 IU']
      });
      console.log('Seeded sample medical record');
    } else {
      console.log('Medical records already exist');
    }

    const hasInvoices = await Invoice.countDocuments();
    if (!hasInvoices) {
      await Invoice.create({
        appointment: appointment._id,
        patient: patient._id,
        doctor: doc1._id,
        items: [{ description: 'Consultation fee', price: 80 }, { description: 'Blood pressure test', price: 30 }],
        total: 110,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      });
      console.log('Seeded sample invoice');
    } else {
      console.log('Invoices already exist');
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
