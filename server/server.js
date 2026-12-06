import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const app = express();
const PORT = Number(process.env.PORT || 5000);

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      formAction: ["'self'"],
      frameAncestors: ["'self'"],
      frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
      imgSrc: ["'self'", 'data:', 'https://images.unsplash.com', 'https://*.unsplash.com'],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      ...(process.env.NODE_ENV === 'production' ? { upgradeInsecureRequests: [] } : {})
    }
  },
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(express.json({ limit: '10kb' }));

const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 12,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Too many requests from this connection. Please try again later or contact the clinic.' }
});
app.use('/api/appointments', formLimiter);
app.use('/api/enquiries', formLimiter);

let dbReady = false;
let transporter = null;
const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_FROM && process.env.CLINIC_EMAIL);
if (smtpConfigured) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
}

const appointmentSchema = new mongoose.Schema({
  fullName: { type: String, required: true, maxlength: 100 },
  phone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
  email: { type: String, maxlength: 150, default: '' },
  treatment: { type: String, required: true, maxlength: 120 },
  dentist: { type: String, maxlength: 100, default: '' },
  date: { type: String, required: true },
  time: { type: String, required: true, maxlength: 60 },
  message: { type: String, maxlength: 1000, default: '' },
  consent: { type: Boolean, required: true },
  status: { type: String, enum: ['requested', 'confirmed', 'cancelled'], default: 'requested' }
}, { timestamps: true, versionKey: false });

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: 100 },
  phone: { type: String, maxlength: 16, default: '' },
  email: { type: String, maxlength: 150, default: '' },
  message: { type: String, required: true, maxlength: 1500 },
  consent: { type: Boolean, required: true }
}, { timestamps: true, versionKey: false });

const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);
const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

function clean(value, maxLength = 500) {
  if (typeof value !== 'string') return '';
  return value.replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}
function validEmail(value) {
  return !value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  const todayInIndia = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  return parsed.toISOString().slice(0, 10) === value && value >= todayInIndia;
}
async function sendClinicEmail(subject, textBody, replyTo) {
  if (!transporter) return false;
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.CLINIC_EMAIL,
    subject,
    text: textBody,
    ...(replyTo && validEmail(replyTo) ? { replyTo } : {})
  });
  return true;
}
function canAcceptRequest() { return dbReady || Boolean(transporter); }

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', appointmentDeliveryConfigured: canAcceptRequest(), databaseConnected: dbReady, emailConfigured: Boolean(transporter) });
});

app.post('/api/appointments', async (req, res, next) => {
  try {
    const body = req.body || {};
    // Honeypot: silently ignore automated submissions.
    if (clean(body.website, 120)) return res.status(202).json({ message: 'Your request has been received. The clinic will contact you if further information is needed.' });

    const fullName = clean(body.fullName, 100);
    const phone = clean(body.phone, 20).replace(/\D/g, '');
    const email = clean(body.email, 150);
    const treatment = clean(body.treatment, 120);
    const dentist = clean(body.dentist, 100);
    const date = clean(body.date, 10);
    const time = clean(body.time, 60);
    const message = clean(body.message, 1000);
    const consent = body.consent === true;

    if (!fullName || !/^[6-9]\d{9}$/.test(phone) || !treatment || !validDate(date) || !time || !consent || !validEmail(email)) {
      return res.status(400).json({ message: 'Please check the required fields and enter valid contact details.' });
    }
    if (!canAcceptRequest()) {
      return res.status(503).json({ message: 'Online booking is not configured yet. Please call or message the clinic directly.' });
    }

    const record = { fullName, phone, email, treatment, dentist, date, time, message, consent };
    let saved = false;
    let emailed = false;
    if (dbReady) { await Appointment.create(record); saved = true; }
    if (transporter) {
      try {
        emailed = await sendClinicEmail(
          `New appointment request — ${fullName}`,
          `A new appointment request was submitted.\n\nName: ${fullName}\nMobile: ${phone}\nEmail: ${email || 'Not provided'}\nTreatment: ${treatment}\nPreferred dentist: ${dentist || 'No preference'}\nPreferred date: ${date}\nPreferred time: ${time}\nMessage: ${message || 'None'}\n\nStatus: REQUESTED — this is not a confirmed appointment. Contact the patient to confirm availability.`,
          email
        );
      } catch (mailError) {
        console.error('Appointment email notification failed:', mailError.message);
        if (!saved) throw new Error('The clinic notification service is temporarily unavailable. Please contact the clinic directly.');
      }
    }
    if (!saved && !emailed) return res.status(503).json({ message: 'The clinic could not receive your request. Please contact the clinic directly.' });
    return res.status(201).json({ message: 'Your appointment request has been received. The clinic will contact you to confirm the date and time.' });
  } catch (error) { next(error); }
});

app.post('/api/enquiries', async (req, res, next) => {
  try {
    const body = req.body || {};
    if (clean(body.website, 120)) return res.status(202).json({ message: 'Your message has been received.' });
    const name = clean(body.name, 100);
    const phone = clean(body.phone, 20);
    const email = clean(body.email, 150);
    const message = clean(body.message, 1500);
    const consent = body.consent === true;
    if (!name || !message || !consent || !validEmail(email) || (phone && !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '')))) {
      return res.status(400).json({ message: 'Please check your name, message and contact details.' });
    }
    if (!canAcceptRequest()) return res.status(503).json({ message: 'The enquiry form is not configured yet. Please contact the clinic by phone or WhatsApp.' });
    let saved = false;
    let emailed = false;
    if (dbReady) { await Enquiry.create({ name, phone, email, message, consent }); saved = true; }
    if (transporter) {
      try {
        emailed = await sendClinicEmail(`Website enquiry — ${name}`, `A new website enquiry was submitted.\n\nName: ${name}\nMobile: ${phone || 'Not provided'}\nEmail: ${email || 'Not provided'}\n\nMessage:\n${message}`, email);
      } catch (mailError) {
        console.error('Enquiry email notification failed:', mailError.message);
        if (!saved) throw new Error('The clinic notification service is temporarily unavailable. Please try again later.');
      }
    }
    if (!saved && !emailed) return res.status(503).json({ message: 'The clinic could not receive your enquiry. Please contact the clinic directly.' });
    return res.status(201).json({ message: 'Your enquiry has been received. The clinic will get back to you.' });
  } catch (error) { next(error); }
});

app.use('/api', (_req, res) => res.status(404).json({ message: 'API endpoint not found.' }));

const distPath = path.join(projectRoot, 'dist');
if (existsSync(distPath)) {
  app.use(express.static(distPath, { maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0 }));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.use((error, _req, res, _next) => {
  console.error('Request failed:', error.message);
  if (res.headersSent) return;
  const status = error.status || (error.type === 'entity.too.large' ? 413 : 500);
  res.status(status).json({ message: status >= 500 ? 'Something went wrong. Please try again or contact the clinic directly.' : error.message });
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
      dbReady = true;
      console.info('MongoDB connected.');
    } catch (error) {
      console.error('MongoDB connection unavailable:', error.message);
      console.warn('Appointment forms can still use the configured email service, if available.');
    }
  } else {
    console.warn('MONGODB_URI is not configured. Appointment requests will not be stored in a database.');
  }
  if (!transporter) console.warn('SMTP is not configured. Email notifications are disabled.');
  app.listen(PORT, () => console.info(`Dental clinic server listening on http://localhost:${PORT}`));
}

start();
