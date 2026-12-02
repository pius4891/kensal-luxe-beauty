import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import nodemailer from "nodemailer";
import "dotenv/config";

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); 
app.use(express.json());

const db = new Database("bookings.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service TEXT NOT NULL,
    date TEXT,
    message TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

// Setup Email Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

app.post("/api/bookings", async (req, res) => {
  const { name, email, phone, service, date, message } = req.body;

  if (!name || !email || !phone || !service) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // 1. Check if the day is fully booked (we limit to 3 bookings per day for this example)
  if (date) {
    const existingBookings = db
      .prepare("SELECT COUNT(*) as count FROM bookings WHERE date = ?")
      .get(date);
      
    if (existingBookings.count >= 3) {
      return res.status(409).json({ 
        error: "Sorry, this day is fully booked. Please choose another date." 
      });
    }
  }

  try {
    // 2. Save to database
    const result = db
      .prepare(
        `INSERT INTO bookings (name, email, phone, service, date, message)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(name, email, phone, service, date || null, message || null);

    // 3. Send Confirmation Email
    if (email) {
      const mailOptions = {
        from: `"Kensal Luxe Beauty" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Booking Confirmed - Kensal Luxe Beauty",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h2 style="color: #c7a55b;">Booking Confirmed!</h2>
            <p>Hi ${name},</p>
            <p>Thank you for booking with Kensal Luxe Beauty. We are excited to see you!</p>
            <div style="background-color: #fdfaf7; padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="margin: 5px 0;"><strong>Service:</strong> ${service}</p>
              <p style="margin: 5px 0;"><strong>Date:</strong> ${date || "To be discussed"}</p>
              <p style="margin: 5px 0;"><strong>Location:</strong> Kasarani Mwiki, Kensal Beauty Shop</p>
            </div>
            <p>If you need to reschedule, please reply to this email or contact us on WhatsApp at 0114230433.</p>
            <p>See you soon!</p>
          </div>
        `,
      };

      try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent to ${email}`);
      } catch (emailError) {
        console.error("Failed to send email, but booking was saved:", emailError.message);
      }
    }

    res.status(201).json({ id: result.lastInsertRowid, success: true });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save booking" });
  }
});

// Admin routes (Keep these as they were)
app.get("/api/bookings", (req, res) => {
  const adminSecret = req.headers["x-admin-secret"];
  if (adminSecret !== "kensal-admin-2024") {
    return res.status(401).json({ error: "Unauthorized access" });
  }
  const rows = db.prepare("SELECT * FROM bookings ORDER BY id DESC").all();
  res.json(rows);
});

app.delete("/api/bookings/:id", (req, res) => {
  const adminSecret = req.headers["x-admin-secret"];
  if (adminSecret !== "kensal-admin-2024") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const result = db.prepare("DELETE FROM bookings WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Booking API running on http://localhost:${PORT}`));