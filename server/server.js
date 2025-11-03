// // server/server.js
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, '../chatbot')));

// // File uploads folder
// const upload = multer({ dest: 'uploads/' });

// // --- Hospital data (demo) ---
// const hospitals = [
//   { name: "Apollo Heart Center", distance: 5, type: "private", cost: "high", location: "Kanpur" },
//   { name: "GSVM Medical College", distance: 8, type: "government", cost: "low", location: "Kanpur" },
//   { name: "Heartline Clinic", distance: 10, type: "private", cost: "medium", location: "Kanpur" },
//   { name: "City Hospital", distance: 3, type: "private", cost: "medium", location: "Kanpur" },
//   { name: "Government Hospital", distance: 12, type: "government", cost: "low", location: "Kanpur" }
// ];

// // --- AI Chat Endpoint (Gemini) ---
// app.post('/api/chat', async (req, res) => {
//   const userMessage = req.body.message;
//   if (!userMessage) return res.status(400).json({ error: 'No message provided' });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
// // `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,

//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: 'user',
//               parts: [
//                 {
//                   text: `You are a friendly and informative CardioCare Assistant. 
//                   Provide helpful and accurate responses about heart health, emergencies, hospitals, patient care, and diet/exercise.\n\nUser: ${userMessage}`
//                 }
//               ]
//             }
//           ]
//         })
//       }
//     );

//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Sorry, I couldn't get a response from Gemini.";

//     res.json({ reply });
//   } catch (error) {
//     console.error('Gemini API error:', error);
//     res.status(500).json({ reply: '⚠️ AI service is currently unavailable.' });
//   }
// });

// // --- File Upload Endpoint ---
// app.post('/api/upload', upload.single('report'), (req, res) => {
//   if (!req.file)
//     return res.status(400).json({ error: 'No file uploaded' });

//   res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully.` });
// });

// // --- Hospitals Endpoint ---
// app.get('/api/hospitals', (req, res) => {
//   const { budget } = req.query;
//   let filtered = hospitals;
//   if (budget) filtered = hospitals.filter(h => h.cost === budget.toLowerCase());
//   filtered.sort((a, b) => a.distance - b.distance);
//   res.json(filtered);
// });

// // --- Start Server ---
// app.listen(PORT, () => {
//   console.log(`✅ Server running at http://localhost:${PORT}`);
// });





// // server.js (FULLY CORRECTED)
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fs = require('fs');
// const pdfParse = require('pdf-parse');
// const Tesseract = require('tesseract.js'); // OCR for images
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, '../chatbot')));

// // File uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Hospital data (demo) ---
// const hospitals = [
//   { name: "Apollo Heart Center", distance: 5, type: "private", cost: "high", location: "Kanpur", phone: "0512-1234567", email: "info@apollo.com" },
//   { name: "GSVM Medical College", distance: 8, type: "government", cost: "low", location: "Kanpur", phone: "0512-7654321", email: "contact@gsvm.edu.in" },
//   { name: "Heartline Clinic", distance: 10, type: "private", cost: "medium", location: "Kanpur", phone: "0512-2468101", email: "hello@heartline.com" },
//   { name: "City Hospital", distance: 3, type: "private", cost: "medium", location: "Kanpur", phone: "0512-1112223", email: "city@hospital.com" },
//   { name: "Government Hospital", distance: 12, type: "government", cost: "low", location: "Kanpur", phone: "0512-3334445", email: "gov@hospital.com" }
// ];

// // --- AI Chat Endpoint ---
// app.post('/api/chat', async (req, res) => {
//   const userMessage = req.body.message || "";
//   const fileText = req.body.fileText || "";

//   if (!userMessage && !fileText)
//     return res.status(400).json({ error: 'No message provided' });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     if (!GEMINI_API_KEY) {
//         console.error("❌ ERROR: GEMINI_API_KEY is not set in .env file.");
//         return res.status(500).json({ reply: '⚠️ Server Configuration Error: Gemini API Key is missing.' });
//     }

//     const prompt = `
// You are a friendly and highly accurate CardioCare Assistant.
// Analyze the user query and any uploaded report (PDF, DOCX, TXT, image OCR) provided.
// Answer clearly, in human-friendly text, without spoken punctuation like "asterisk" or "full stop".
// If the user asks for schedules, diet plans, or hospital lists, format them in clean tables or bullet lists.
// Make phone numbers clickable (tel:), emails clickable (mailto:), and locations clickable (Google Maps).
// User message: ${userMessage}
// File content: ${fileText}
// `;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           contents: [
//             { role: 'user', parts: [{ text: prompt }] }
//           ]
//         })
//       }
//     );

//     // 🛑 CRITICAL FIX: Check if the API request was successful
//     if (!response.ok) {
//         const errorData = await response.json();
//         console.error('Gemini API HTTP Error:', response.status, errorData);
//         // Return a specific error message so the client can display it
//         return res.status(response.status).json({ 
//             reply: `⚠️ API Error (${response.status}): ${errorData.error?.message || 'Check your GEMINI_API_KEY and quotas.'}` 
//         });
//     }

//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
//                   "⚠️ Sorry, I couldn't get a response from Gemini.";

//     res.json({ reply });

//   } catch (error) {
//     console.error('Gemini API fetch/network error:', error);
//     res.status(500).json({ reply: '⚠️ AI service is currently unavailable due to a network error.' });
//   }
// });

// // --- File Upload Endpoint ---
// app.post('/api/upload', upload.single('report'), async (req, res) => {
//   if (!req.file)
//     return res.status(400).json({ error: 'No file uploaded' });

//   let text = "";

//   try {
//     if (req.file.mimetype === 'application/pdf') {
//       const dataBuffer = fs.readFileSync(req.file.path);
//       const pdfData = await pdfParse(dataBuffer);
//       text = pdfData.text;
//     } else if (req.file.mimetype.startsWith('image/')) {
//       const ocrResult = await Tesseract.recognize(req.file.path, 'eng');
//       text = ocrResult.data.text;
//     } else {
//       text = fs.readFileSync(req.file.path, 'utf-8');
//     }
//     fs.unlinkSync(req.file.path); // remove uploaded file
//   } catch (err) {
//     console.error(err);
//     if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path); // Cleanup on error
//     return res.status(500).json({ error: "Failed to read file content." });
//   }

//   res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully.`, fileText: text });
// });

// // --- Hospitals Endpoint --- (No change needed)
// app.get('/api/hospitals', (req, res) => {
//   const { budget } = req.query;
//   let filtered = hospitals;
//   if (budget) filtered = hospitals.filter(h => h.cost === budget.toLowerCase());
//   filtered.sort((a, b) => a.distance - b.distance);
//   res.json(filtered);
// });

// // --- Start Server ---
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));










































// // server.js (WITH RETRY LOGIC FOR 503 ERROR)
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fs = require('fs');
// const pdfParse = require('pdf-parse');
// const Tesseract = require('tesseract.js'); // OCR for images
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, '../chatbot')));

// // File uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Hospital data (demo) ---
// const hospitals = [
//   { name: "Apollo Heart Center", distance: 5, type: "private", cost: "high", location: "Kanpur", phone: "0512-1234567", email: "info@apollo.com" },
//   { name: "GSVM Medical College", distance: 8, type: "government", cost: "low", location: "Kanpur", phone: "0512-7654321", email: "contact@gsvm.edu.in" },
//   { name: "Heartline Clinic", distance: 10, type: "private", cost: "medium", location: "Kanpur", phone: "0512-2468101", email: "hello@heartline.com" },
//   { name: "City Hospital", distance: 3, type: "private", cost: "medium", location: "Kanpur", phone: "0512-1112223", email: "city@hospital.com" },
//   { name: "Government Hospital", distance: 12, type: "government", cost: "low", location: "Kanpur", phone: "0512-3334445", email: "gov@hospital.com" }
// ];

// // Helper function to pause execution
// const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// // --- Retry Logic Wrapper ---
// async function fetchWithRetry(url, options, maxRetries = 3) {
//     for (let i = 0; i < maxRetries; i++) {
//         try {
//             const response = await fetch(url, options);

//             // Success (200-299)
//             if (response.ok) {
//                 return response;
//             }

//             // Retry for 503 (Overloaded) or 429 (Rate Limit)
//             if (response.status === 503 || response.status === 429) {
//                 console.warn(`⚠️ Gemini API Retry needed: Status ${response.status}. Attempt ${i + 1} of ${maxRetries}.`);
//                 const delayTime = 5000 * (i + 1); // Exponential backoff (5s, 10s, 15s)
//                 await delay(delayTime);
//                 continue; // Try again
//             }

//             // Permanent error (e.g., 400 Bad Request, 401 Unauthorized, 404 Not Found)
//             return response;

//         } catch (error) {
//             console.error(`Network error on attempt ${i + 1}:`, error.message);
//             if (i === maxRetries - 1) throw error; // Re-throw if it's the last attempt
//             await delay(5000); // Wait 5s before retrying network error
//         }
//     }
//     throw new Error("Failed to reach API after multiple retries.");
// }

// // --- AI Chat Endpoint ---
// app.post('/api/chat', async (req, res) => {
//   const userMessage = req.body.message || "";
//   const fileText = req.body.fileText || "";

//   if (!userMessage && !fileText)
//     return res.status(400).json({ error: 'No message provided' });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     if (!GEMINI_API_KEY) {
//         console.error("❌ ERROR: GEMINI_API_KEY is not set in .env file.");
//         return res.status(500).json({ reply: '⚠️ Server Configuration Error: Gemini API Key is missing.' });
//     }

//     const prompt = `
// You are a friendly and highly accurate CardioCare Assistant.
// Analyze the user query and any uploaded report (PDF, DOCX, TXT, image OCR) provided.
// Answer clearly, in human-friendly text, without spoken punctuation like "asterisk" or "full stop".
// If the user asks for schedules, diet plans, or hospital lists, format them in clean tables or bullet lists.
// Make phone numbers clickable (tel:), emails clickable (mailto:), and locations clickable (Google Maps).
// User message: ${userMessage}
// File content: ${fileText}
// `;
    
//     // 🎯 Using fetchWithRetry for the PRO model call
//     const response = await fetchWithRetry(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           contents: [
//             { role: 'user', parts: [{ text: prompt }] }
//           ]
//         })
//       }
//     );

//     // Check if the final response was an error after all retries
//     if (!response.ok) {
//         const errorData = await response.json();
//         console.error('Gemini API HTTP Error (Final):', response.status, errorData);
//         return res.status(response.status).json({ 
//             reply: `⚠️ API Error (${response.status}): ${errorData.error?.message || 'Failed to get a response after multiple retries.'}` 
//         });
//     }

//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 
//                   "⚠️ Sorry, I couldn't get a response from Gemini.";

//     res.json({ reply });

//   } catch (error) {
//     console.error('Gemini API fetch/network error:', error);
//     res.status(500).json({ reply: '⚠️ AI service is currently unavailable due to a persistent network or retry failure.' });
//   }
// });

// // --- File Upload Endpoint --- (No change needed)
// app.post('/api/upload', upload.single('report'), async (req, res) => {
//   if (!req.file)
//     return res.status(400).json({ error: 'No file uploaded' });

//   let text = "";

//   try {
//     if (req.file.mimetype === 'application/pdf') {
//       const dataBuffer = fs.readFileSync(req.file.path);
//       const pdfData = await pdfParse(dataBuffer);
//       text = pdfData.text;
//     } else if (req.file.mimetype.startsWith('image/')) {
//       const ocrResult = await Tesseract.recognize(req.file.path, 'eng');
//       text = ocrResult.data.text;
//     } else {
//       text = fs.readFileSync(req.file.path, 'utf-8');
//     }
//     fs.unlinkSync(req.file.path); // remove uploaded file
//   } catch (err) {
//     console.error(err);
//     if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path); 
//     return res.status(500).json({ error: "Failed to read file content." });
//   }

//   res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully.`, fileText: text });
// });

// // --- Hospitals Endpoint --- (No change needed)
// app.get('/api/hospitals', (req, res) => {
//   const { budget } = req.query;
//   let filtered = hospitals;
//   if (budget) filtered = hospitals.filter(h => h.cost === budget.toLowerCase());
//   filtered.sort((a, b) => a.distance - b.distance);
//   res.json(filtered);
// });

// // --- Start Server ---
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));










// // server.js
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fs = require('fs');
// const pdfParse = require('pdf-parse');
// const Tesseract = require('tesseract.js');
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, '../chatbot')));

// // File uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Demo hospital data (extend as needed) ---
// const hospitals = [
//   { name: "Apollo Heart Center", distance: 5, type: "private", cost: "high", location: "Kandivali", phone: "022-1234567", email: "info@apollo.com" },
//   { name: "City Hospital", distance: 3, type: "private", cost: "medium", location: "Kandivali", phone: "022-1112223", email: "city@hospital.com" },
//   { name: "Government Hospital", distance: 8, type: "government", cost: "low", location: "Kandivali", phone: "022-3334445", email: "gov@hospital.com" },
//   { name: "Malad Heart Clinic", distance: 4, type: "private", cost: "medium", location: "Malad", phone: "022-5556667", email: "malad@heartclinic.com" },
//   { name: "Malad Govt Hospital", distance: 6, type: "government", cost: "low", location: "Malad", phone: "022-7778889", email: "govmalad@hospital.com" }
// ];

// // Helper delay
// const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// // --- Gemini API retry wrapper ---
// async function fetchWithRetry(url, options, maxRetries = 3) {
//   for (let i = 0; i < maxRetries; i++) {
//     try {
//       const response = await fetch(url, options);
//       if (response.ok) return response;

//       if (response.status === 503 || response.status === 429) {
//         console.warn(`⚠️ Retry ${i + 1}/${maxRetries} for status ${response.status}`);
//         await delay(5000 * (i + 1));
//         continue;
//       }
//       return response;
//     } catch (err) {
//       console.error(`Network error attempt ${i + 1}:`, err.message);
//       if (i === maxRetries - 1) throw err;
//       await delay(5000);
//     }
//   }
//   throw new Error("Failed after multiple retries");
// }

// // --- AI Chat Endpoint ---
// app.post('/api/chat', async (req, res) => {
//   const { message = "", fileText = "", chatHistory = "" } = req.body;
//   if (!message && !fileText) return res.status(400).json({ error: 'No message provided' });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     if (!GEMINI_API_KEY) return res.status(500).json({ reply: '⚠️ Server config error: Gemini API Key missing' });

//     const prompt = `
// You are a friendly CardioCare Assistant.
// Analyze user queries and uploaded reports (PDF/TXT/DOCX/image OCR).
// Respond in structured, human-friendly text with medical insights.
// Include diet/exercise plans, report explanations, and hospital recommendations.
// Use clickable phone, email, Google Maps links.
// Avoid “asterisk/full stop” issues.
// User message: ${message}
// Uploaded report: ${fileText}
// Previous conversation: ${chatHistory}
// `;

//     const response = await fetchWithRetry(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
//       }
//     );

//     if (!response.ok) {
//       const errorData = await response.json();
//       return res.status(response.status).json({ reply: `⚠️ API Error (${response.status}): ${errorData.error?.message}` });
//     }

//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Sorry, no response from Gemini";
//     res.json({ reply });

//   } catch (err) {
//     console.error('AI fetch/network error:', err);
//     res.status(500).json({ reply: '⚠️ AI service unavailable due to network/retry failure' });
//   }
// });

// // --- File Upload Endpoint ---
// app.post('/api/upload', upload.single('report'), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

//   let text = "";
//   try {
//     if (req.file.mimetype === 'application/pdf') {
//       const dataBuffer = fs.readFileSync(req.file.path);
//       const pdfData = await pdfParse(dataBuffer);
//       text = pdfData.text;
//     } else if (req.file.mimetype.startsWith('image/')) {
//       const ocrResult = await Tesseract.recognize(req.file.path, 'eng');
//       text = ocrResult.data.text;
//     } else {
//       text = fs.readFileSync(req.file.path, 'utf-8');
//     }
//     fs.unlinkSync(req.file.path);
//   } catch (err) {
//     console.error(err);
//     if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
//     return res.status(500).json({ error: 'Failed to read file content' });
//   }

//   res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully`, fileText: text });
// });

// // --- Hospitals Endpoint (Dynamic by location & budget) ---
// app.get('/api/hospitals', (req, res) => {
//   const { location = "", budget = "" } = req.query;

//   if (!location) {
//     return res.json({
//       message: "Please provide your location to get nearby hospitals",
//       example: "/api/hospitals?location=Kandivali&budget=medium"
//     });
//   }

//   let filtered = hospitals.filter(h => h.location.toLowerCase().includes(location.toLowerCase()));

//   if (budget) filtered = filtered.filter(h => h.cost.toLowerCase() === budget.toLowerCase());

//   filtered.sort((a, b) => a.distance - b.distance);

//   if (filtered.length === 0) {
//     return res.json({ message: `No hospitals found near "${location}". Try another nearby location.` });
//   }

//   const results = filtered.map(h => ({
//     name: h.name,
//     distance: h.distance,
//     type: h.type,
//     cost: h.cost,
//     phone: h.phone,
//     email: h.email,
//     mapLink: `https://www.google.com/maps/search/${encodeURIComponent(h.name + ', ' + h.location)}`
//   }));

//   res.json({ hospitals: results });
// });

// // --- Start Server ---
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));











// // server.js
// // Node 18+ expected (fetch available via dynamic import handled below).
// // Usage: GEMINI_API_KEY=your_key node server.js
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fs = require('fs');
// const pdfParse = require('pdf-parse');
// const Tesseract = require('tesseract.js');
// const app = express();
// const PORT = process.env.PORT || 3000;

// // minimal fetch wrapper for Node
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, 'chatbot')));

// // Multer for uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Small internal demo dataset (fallback) ---
// const hospitalsStatic = [
//   { name: "Apollo Heart Center", distance: 0.5, type: "Private, Cardiac", cost: "high", location: "Marol, Andheri East, Mumbai", phone: "+91-22-69000009", email: "info@apollo.com", website: "" },
//   { name: "Medicare Hospital", distance: 0.55, type: "General", cost: "medium", location: "Marol Naka, Andheri East, Mumbai", phone: "+91-9137600643", email: "contact@medicare.com", website: "" },
//   { name: "Paramount General Hospital & ICCU", distance: 0.6, type: "General", cost: "medium", location: "Sakinaka, Andheri East, Mumbai", phone: "+91-22-46097461", email: "info@paramount.com", website: "" },
//   { name: "Government Hospital (Andheri East)", distance: 1.2, type: "Government", cost: "low", location: "Andheri East, Mumbai", phone: "+91-22-33344445", email: "gov@hospital.com", website: "" },
//   // add more as needed for offline testing
// ];

// // small helper delay
// const delay = ms => new Promise(r => setTimeout(r, ms));

// async function fetchWithRetry(url, options = {}, maxRetries = 3) {
//   for (let i = 0; i < maxRetries; i++) {
//     try {
//       const resp = await fetch(url, options);
//       if (resp.ok) return resp;
//       if ([429, 503].includes(resp.status)) {
//         console.warn(`Retryable status ${resp.status} attempt ${i + 1}`);
//         await delay(1500 * (i + 1));
//         continue;
//       }
//       return resp;
//     } catch (err) {
//       console.warn('Network error while calling AI service', err.message);
//       if (i === maxRetries - 1) throw err;
//       await delay(1500 * (i + 1));
//     }
//   }
//   throw new Error('Retries exhausted');
// }

// // --- API: Chat wrapper to Gemini (structured output or fallback) ---
// app.post('/api/chat', async (req, res) => {
//   const { message = '', fileText = '', chatHistory = '', forceMode = '' } = req.body;
//   if (!message && !fileText) return res.status(400).json({ error: 'No message provided' });

//   const key = process.env.GEMINI_API_KEY;
//   if (!key) {
//     // If no key, return a simple assistant reply (fallback)
//     return res.json({
//       reply: "⚠️ Gemini API key missing on server. Provide GEMINI_API_KEY in .env to enable AI features."
//     });
//   }

//   const systemPrompt = `You are "CardioCare Assistant". Reply helpfully and follow JSON instructions when asked to produce structured hospital lists. 
// When user asks for "nearby hospitals" or similar, produce ONLY valid JSON like: {"hospitals":[{"name":"...","address":"...","distance_km":0.5,"phone":"+91...","email":"...","website":"...","mapLink":"https://..."}]}.
// Do not output extra commentary when JSON output is requested.`;

//   // Compose request: we forward message and any file text
//   const fullPrompt = `
// ${systemPrompt}

// User message:
// ${message}

// Uploaded report:
// ${fileText}

// Conversation history:
// ${chatHistory}
// `;

//   try {
//     const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${key}`;
//     const body = {
//       // instruct model to return text parts
//       contents: [{ role: 'user', parts: [{ text: fullPrompt }] }]
//     };

//     const response = await fetchWithRetry(url, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(body),
//     });

//     if (!response.ok) {
//       const err = await response.text();
//       console.error('Gemini returned non-ok:', response.status, err);
//       return res.status(500).json({ reply: `⚠️ Gemini error ${response.status}: ${err}` });
//     }
//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No reply from Gemini";
//     return res.json({ reply });
//   } catch (err) {
//     console.error("AI fetch error:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // --- File upload endpoint (PDF / image / text) ---
// app.post('/api/upload', upload.single('report'), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
//   let text = '';
//   try {
//     if (req.file.mimetype === 'application/pdf') {
//       const buffer = fs.readFileSync(req.file.path);
//       const data = await pdfParse(buffer);
//       text = data.text;
//     } else if (req.file.mimetype.startsWith('image/')) {
//       const ocr = await Tesseract.recognize(req.file.path, 'eng');
//       text = ocr.data.text;
//     } else {
//       text = fs.readFileSync(req.file.path, 'utf-8');
//     }
//     fs.unlinkSync(req.file.path);
//     res.json({ message: `📄 Report uploaded: ${req.file.originalname}`, fileText: text });
//   } catch (err) {
//     console.error('File read/ocr error', err);
//     if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
//     res.status(500).json({ error: 'Failed to read file' });
//   }
// });

// // --- Hospitals endpoint (fallback static or AI-generated if useAI=true) ---
// // Query parameters:
// //   location=<string> [required]
// //   budget=low|medium|high (optional)
// //   useAI=true|false  (optional, default true if GEMINI_API_KEY present)
// app.get('/api/hospitals', async (req, res) => {
//   const { location = '', budget = '', useAI = 'auto' } = req.query;
//   if (!location) {
//     return res.json({ message: 'Please provide location: /api/hospitals?location=Andheri&budget=medium' });
//   }

//   const wantAI = (useAI === 'true') || (useAI === 'auto' && !!process.env.GEMINI_API_KEY);

//   // If AI requested, ask Gemini to produce a JSON list of hospitals near the location.
//   if (wantAI && process.env.GEMINI_API_KEY) {
//     try {
//       const key = process.env.GEMINI_API_KEY;
//       const prompt = `
// You are an assistant that returns JSON only.
// Create up to 8 realistic nearby hospitals/clinics for the user location: "${location}".
// Include a variety of types (private, government, cardiac clinic, multispeciality), distances in km (approx), phone numbers (Indian format for Indian-sounding locations), email, website (optional), brief address string, and a Google Maps search URL in mapLink.
// If budget="${budget}" filter results to that budget (low/medium/high) as best as possible.
// Return exactly:
// {"hospitals":[{"name":"...","address":"...","distance_km":0.6,"type":"...","cost":"...","phone":"+91-...","email":"...","website":"...","mapLink":"https://..."}]}
// Do NOT include extra commentary outside the JSON.
// `;

//       const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${key}`;
//       const body = { contents: [{ role: 'user', parts: [{ text: prompt }] }] };

//       const response = await fetchWithRetry(url, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(body),
//       });

//       if (!response.ok) {
//         const errText = await response.text();
//         console.error('Gemini hospitals error', response.status, errText);
//         return res.status(500).json({ message: 'AI error fetching hospitals', error: errText });
//       }

//       const data = await response.json();
//       const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
//       // Try to extract JSON from aiText
//       const jsonStart = aiText.indexOf('{');
//       const jsonPart = jsonStart >= 0 ? aiText.slice(jsonStart) : aiText;
//       let parsed;
//       try {
//         parsed = JSON.parse(jsonPart);
//         // basic sanitize: ensure mapLink for every entry
//         parsed.hospitals = (parsed.hospitals || []).map(h => ({
//           name: h.name || 'Unknown',
//           address: h.address || '',
//           distance_km: h.distance_km || null,
//           type: h.type || '',
//           cost: h.cost || '',
//           phone: h.phone || '',
//           email: h.email || '',
//           website: h.website || '',
//           mapLink: h.mapLink || `https://www.google.com/maps/search/${encodeURIComponent((h.name || '') + ' ' + location)}`,
//         }));
//         return res.json({ hospitals: parsed.hospitals });
//       } catch (e) {
//         console.warn('Failed to parse AI JSON, falling back to static dataset', e.message);
//         // fallback to static behavior below
//       }
//     } catch (err) {
//       console.error('AI hospitals fetch error', err);
//       // continue to fallback
//     }
//   }

//   // --- Fallback: static fuzzy search ---
//   const locLower = location.toLowerCase();
//   let filtered = hospitalsStatic.filter(h => {
//     return h.location.toLowerCase().includes(locLower) || h.name.toLowerCase().includes(locLower);
//   });

//   if (!filtered.length) {
//     // Try fuzzy: token by token (simple)
//     const tokens = locLower.split(/\s+/).filter(Boolean);
//     filtered = hospitalsStatic.filter(h => tokens.some(t => h.location.toLowerCase().includes(t) || h.name.toLowerCase().includes(t)));
//   }

//   if (budget) {
//     filtered = filtered.filter(h => h.cost.toLowerCase() === budget.toLowerCase());
//   }

//   filtered.sort((a, b) => (a.distance || 999) - (b.distance || 999));
//   const results = filtered.map(h => ({
//     name: h.name,
//     address: h.location,
//     distance_km: h.distance,
//     type: h.type,
//     cost: h.cost,
//     phone: h.phone,
//     email: h.email,
//     website: h.website || '',
//     mapLink: `https://www.google.com/maps/search/${encodeURIComponent(h.name + ' ' + h.location)}`
//   }));

//   if (!results.length) {
//     return res.json({ message: `No hospitals found near "${location}". Try a nearby area name.` });
//   }
//   res.json({ hospitals: results });
// });

// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));










// // server/server.js
// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fs = require('fs');
// const pdfParse = require('pdf-parse');
// const Tesseract = require('tesseract.js');
// const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Serve the chatbot frontend
// app.use(express.static(path.join(__dirname, '../chatbot')));

// // File uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Dummy hospital data ---
// const hospitals = [
//   { name: "Apollo Heart Center", distance: 5, type: "Private", cost: "high", location: "Kandivali", phone: "022-1234567", email: "info@apollo.com" },
//   { name: "City Hospital", distance: 3, type: "Private", cost: "medium", location: "Kandivali", phone: "022-1112223", email: "city@hospital.com" },
//   { name: "Government Hospital", distance: 8, type: "Government", cost: "low", location: "Kandivali", phone: "022-3334445", email: "gov@hospital.com" },
//   { name: "Malad Heart Clinic", distance: 4, type: "Private", cost: "medium", location: "Malad", phone: "022-5556667", email: "malad@heartclinic.com" },
//   { name: "Malad Govt Hospital", distance: 6, type: "Government", cost: "low", location: "Malad", phone: "022-7778889", email: "govmalad@hospital.com" },
//   { name: "Grant Road Heart Institute", distance: 5, type: "Private", cost: "high", location: "Grant Road", phone: "022-8889990", email: "granth@heartinstitute.com" },
//   { name: "Churchgate Cardiac Care", distance: 2, type: "Private", cost: "medium", location: "Churchgate", phone: "022-7771234", email: "care@churchgateheart.com" }
// ];

// // --- AI Chat Endpoint ---
// app.post('/api/chat', async (req, res) => {
//   const { message = "", fileText = "" } = req.body;
//   if (!message && !fileText) return res.status(400).json({ reply: '⚠️ No message provided' });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     if (!GEMINI_API_KEY) return res.status(500).json({ reply: '⚠️ Missing Gemini API key' });

//     const prompt = `
// You are a helpful CardioCare AI Assistant. Respond clearly, conversationally, and use simple medical explanations.
// User message: ${message}
// Uploaded report: ${fileText}
//     `;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
//       }
//     );

//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response from AI.";
//     res.json({ reply });

//   } catch (err) {
//     console.error('Chat API error:', err);
//     res.status(500).json({ reply: '⚠️ Server error while connecting to AI.' });
//   }
// });

// // --- File Upload Endpoint ---
// app.post('/api/upload', upload.single('report'), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

//   let text = "";
//   try {
//     if (req.file.mimetype === 'application/pdf') {
//       const dataBuffer = fs.readFileSync(req.file.path);
//       const pdfData = await pdfParse(dataBuffer);
//       text = pdfData.text;
//     } else if (req.file.mimetype.startsWith('image/')) {
//       const ocrResult = await Tesseract.recognize(req.file.path, 'eng');
//       text = ocrResult.data.text;
//     } else {
//       text = fs.readFileSync(req.file.path, 'utf-8');
//     }
//     fs.unlinkSync(req.file.path);
//   } catch (err) {
//     console.error('File parsing error:', err);
//     return res.status(500).json({ error: 'Failed to process the uploaded file.' });
//   }

//   res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully.`, fileText: text });
// });

// // --- Hospitals Endpoint (fuzzy, case-insensitive search) ---
// app.get('/api/hospitals', (req, res) => {
//   const { location = "", budget = "" } = req.query;
//   if (!location) return res.json({ message: "Please provide your location." });

//   const normalize = str => str.toLowerCase().replace(/\s+/g, '');

//   const matched = hospitals.filter(h =>
//     normalize(h.location).includes(normalize(location))
//   );

//   const filtered = budget
//     ? matched.filter(h => h.cost.toLowerCase() === budget.toLowerCase())
//     : matched;

//   if (filtered.length === 0)
//     return res.json({ message: `No hospitals found near "${location}".` });

//   const results = filtered.map(h => ({
//     ...h,
//     mapLink: `https://www.google.com/maps/search/${encodeURIComponent(h.name + ', ' + h.location)}`
//   }));

//   res.json({ hospitals: results });
// });

// // --- Start Server ---
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));














































// //working 1234
// // const path = require('path');
// // require('dotenv').config();
// // const express = require('express');
// // const cors = require('cors');
// // const multer = require('multer');
// // const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// // const app = express();
// // const PORT = process.env.PORT || 3000;

// // // Middleware
// // app.use(cors());
// // app.use(express.json());
// // app.use(express.static(path.join(__dirname,'../chatbot')));

// // // Uploads
// // const upload = multer({ dest: 'uploads/' });

// // // --- Chat endpoint using Gemini ---
// // app.post('/api/chat', async (req,res)=>{
// //     const { message } = req.body;
// //     if(!message) return res.status(400).json({ error: 'No message provided' });

// //     try{
// //         const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// //         const response = await fetch(
// //             `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
// //             {
// //                 method: 'POST',
// //                 headers: { 'Content-Type':'application/json' },
// //                 body: JSON.stringify({
// //                     contents: [
// //                         {
// //                             role: 'user',
// //                             parts: [
// //                                 { text: `
// // You are a friendly CardioCare Assistant. 

// // 1. Provide realistic nearby hospitals with: Name, phone (tel:), email (mailto:), Google Maps link (search URL), and website if known.
// // 2. Read PDF/image uploads and summarize.
// // 3. Use clean, human-readable text. No "*", "full stop", or spoken punctuation.
// // 4. Format tables/lists nicely if structured data is returned.

// // User: ${message}
// // ` }
// //                             ]
// //                         }
// //                     ]
// //                 })
// //             }
// //         );

// //         const data = await response.json();
// //         let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response from Gemini.";

// //         // Detect if Gemini returned JSON table for hospitals
// //         let html = false;
// //         try{
// //             const parsed = JSON.parse(reply);
// //             if(Array.isArray(parsed)){
// //                 html = true;
// //                 let table = `<table><tr><th>Name</th><th>Phone</th><th>Email</th><th>Location</th><th>Website</th></tr>`;
// //                 parsed.forEach(h=>{
// //                     table += `<tr>
// //                         <td><a href="https://www.google.com/maps/search/${encodeURIComponent(h.name)}" target="_blank">${h.name}</a></td>
// //                         <td>${h.phone ? `<a href="tel:${h.phone}">${h.phone}</a>` : '-'}</td>
// //                         <td>${h.email ? `<a href="mailto:${h.email}">${h.email}</a>` : '-'}</td>
// //                         <td>${h.location}</td>
// //                         <td>${h.website ? `<a href="${h.website}" target="_blank">Link</a>` : '-'}</td>
// //                     </tr>`;
// //                 });
// //                 table += `</table>`;
// //                 reply = table;
// //             }
// //         } catch(e){
// //             // Not JSON, return plain text
// //         }

// //         res.json({ reply, html });
// //     } catch(err){
// //         console.error(err);
// //         res.status(500).json({ reply: '⚠️ AI service unavailable.' });
// //     }
// // });

// // // --- File upload ---
// // app.post('/api/upload', upload.single('report'), async (req,res)=>{
// //     if(!req.file) return res.status(400).json({ error: 'No file uploaded' });
// //     res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully and will be read by AI.` });
// // });

// // // --- Start server ---
// // app.listen(PORT,()=>console.log(`✅ Server running at http://localhost:${PORT}`));








// // server/server.js
// const express = require("express");
// const multer = require("multer");
// const cors = require("cors");
// const pdfParse = require("pdf-parse");
// const dotenv = require("dotenv");
// const fetch = require("node-fetch"); // use v2 for require()
// const path = require("path");

// dotenv.config();

// const app = express();
// const port = 3000;

// app.use(cors());
// app.use(express.json());

// // serve static frontend from ../chatbot
// app.use(express.static(path.join(__dirname, "../chatbot")));

// // multer memory storage (no disk files)
// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // keep uploaded reports in memory (array of combined texts)
// let uploadedReports = [];

// /* -------------------- UPLOAD (single or multiple files) -------------------- */
// app.post("/upload", upload.array("files"), async (req, res) => {
//   try {
//     if (!req.files || req.files.length === 0)
//       return res.status(400).json({ error: "No files uploaded" });

//     let combinedText = "";

//     for (const file of req.files) {
//       // parse PDF from buffer
//       const pdfData = await pdfParse(file.buffer);
//       combinedText += `\n\n--- ${file.originalname} ---\n${pdfData.text}`;
//     }

//     // push as one report entry (you can change merging behavior if needed)
//     uploadedReports.push(combinedText);

//     console.log(`📎 Uploaded ${req.files.length} report(s). Total reports: ${uploadedReports.length}`);
//     return res.json({
//       success: true,
//       message: `✅ ${req.files.length} report(s) uploaded successfully!`,
//       totalReports: uploadedReports.length,
//     });
//   } catch (err) {
//     console.error("⚠️ PDF upload error:", err);
//     return res.status(500).json({ error: "Failed to upload report" });
//   }
// });

// /* -------------------- RESET UPLOADED REPORTS -------------------- */
// app.post("/reset", (req, res) => {
//   uploadedReports = [];
//   console.log("🔄 Reports reset by user.");
//   res.json({ success: true, message: "🔄 All uploaded reports cleared successfully!" });
// });

// /* -------------------- CHAT (uses gemini-2.5-pro endpoint) -------------------- */
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;
//     if (!message) return res.status(400).json({ error: "Message is required" });

//     const combinedReports = uploadedReports.length > 0 ? uploadedReports.join("\n\n") : "";

//     const fullPrompt = `
// You are "Cardio Care" — a helpful, kind, and knowledgeable heart-health assistant.
// You analyze uploaded heart reports and explain results clearly. Give practical remedies, diet and lifestyle tips, and preventive measures in friendly, confident language.
// Do NOT say "I am not a doctor" or similar disclaimers; respond confidently and helpfully.

// User message:
// ${message}

// ${combinedReports ? `Context: Here are the uploaded reports:\n${combinedReports}` : "No report uploaded yet."}
// `;

//     // Make the HTTP call to the same endpoint you used before
//     const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`;

//     const response = await fetch(endpoint, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
//       }),
//     });

//     const text = await response.text();
//     let data;
//     try {
//       data = JSON.parse(text);
//     } catch (e) {
//       console.error("Invalid JSON from Gemini:", text);
//       return res.status(500).json({ reply: "⚠️ AI returned an invalid response. Try again shortly." });
//     }

//     // extract reply robustly (support a few possible response shapes)
//     let reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       data?.output?.[0]?.content?.[0]?.text ||
//       data?.candidates?.[0]?.output?.[0]?.text ||
//       "";

//     reply = (reply || "I'm here to help — could you rephrase or ask a bit more specifically?").trim();

//     console.log("💬 AI Reply (preview):", reply.slice(0, 200).replace(/\n/g, " "));
//     return res.json({ reply });
//   } catch (err) {
//     console.error("Error in /chat:", err);
//     return res.status(500).json({ error: "⚠️ Unable to get response from Gemini. Check API key/network." });
//   }
// });

// /* -------------------- DEFAULT ROUTE (serve bot.html) -------------------- */
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../chatbot/bot.html"));
// });

// /* -------------------- START SERVER -------------------- */
// app.listen(port, () => {
//   console.log(`✅ Server running at http://localhost:${port}`);
// });








// server/server.js
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const pdfParse = require("pdf-parse");
// const dotenv = require("dotenv");
// const path = require("path");
// const fetch = require("node-fetch"); // v2 for require()

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot")));

// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // memory to store uploaded report text
// let uploadedReports = [];

// /* -------------------- Upload PDF Reports -------------------- */
// app.post("/upload", upload.array("files"), async (req, res) => {
//   try {
//     if (!req.files || req.files.length === 0)
//       return res.status(400).json({ error: "No files uploaded" });

//     let combinedText = "";

//     for (const file of req.files) {
//       const pdfData = await pdfParse(file.buffer);
//       combinedText += `\n\n--- ${file.originalname} ---\n${pdfData.text}`;
//     }

//     uploadedReports.push(combinedText);
//     console.log(`📎 Uploaded ${req.files.length} report(s). Total: ${uploadedReports.length}`);
//     res.json({
//       success: true,
//       message: `✅ ${req.files.length} report(s) uploaded successfully!`,
//     });
//   } catch (err) {
//     console.error("⚠️ PDF upload error:", err);
//     res.status(500).json({ error: "⚠️ Failed to upload report." });
//   }
// });

// /* -------------------- Reset Reports -------------------- */
// app.post("/reset", (req, res) => {
//   uploadedReports = [];
//   console.log("🔄 All uploaded reports cleared.");
//   res.json({ message: "🔄 All uploaded reports cleared successfully!" });
// });

// /* -------------------- Chat Endpoint -------------------- */
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;
//     if (!message) return res.status(400).json({ error: "Message is required" });

//     // detect emergency without waiting for Gemini
//     const emergencyWords = ["emergency", "heart attack", "chest pain", "ambulance", "help"];
//     if (emergencyWords.some(k => message.toLowerCase().includes(k))) {
//       return res.json({
//         reply: "🚨 Emergency detected! Please call 📞 108 for Ambulance or 📞 112 for General Emergency Help immediately.",
//       });
//     }

//     const combinedReports = uploadedReports.join("\n\n") || "No reports uploaded yet.";
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

//     const prompt = `
// You are "Cardio Care" — a kind, realistic, and smart AI heart-health assistant.
// You reply naturally and conversationally, **never** using bullet points unless listing items clearly.
// Always format hospitals like this:

// 🏥 Hospital Name: Apollo Heart Centre
// 📞 Phone: 022-23045678
// 🔗 Address & Details: [View on Google](https://www.google.com/search?q=Apollo+Heart+Centre+Kandivali)

// Avoid using Google Maps API or coordinates — just simple clickable search links as above.
// When asked about remedies, diets, or analysis — provide clear, concise guidance.
// If a report is uploaded, include insights from it in your answer.
// Keep tone friendly and human — not robotic.

// User message:
// ${message}

// Uploaded Reports Context (if any):
// ${combinedReports}
// `;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [{ role: "user", parts: [{ text: prompt }] }],
//         }),
//       }
//     );

//     const text = await response.text();
//     let data;
//     try {
//       data = JSON.parse(text);
//     } catch {
//       console.error("Invalid Gemini JSON:", text);
//       return res.json({ reply: "⚠️ AI service returned invalid data. Try again soon." });
//     }

//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
//       "⚠️ No valid response from AI.";

//     console.log("💬 Reply:", reply.slice(0, 180).replace(/\n/g, " "));
//     res.json({ reply });
//   } catch (err) {
//     console.error("Error in /chat:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable right now." });
//   }
// });

// /* -------------------- Serve Frontend -------------------- */
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../chatbot/bot.html"));
// });

// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));


// server/server.js
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const pdfParse = require("pdf-parse");
// const dotenv = require("dotenv");
// const path = require("path");
// const fetch = require("node-fetch");

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot")));

// const storage = multer.memoryStorage();
// const upload = multer({ storage });

// // 🗂 Memory store for uploaded reports
// let uploadedReports = [];

// /* -------------------- 📄 UPLOAD REPORT -------------------- */
// app.post("/upload", upload.array("files"), async (req, res) => {
//   try {
//     if (!req.files?.length)
//       return res.status(400).json({ error: "No files uploaded" });

//     let combinedText = "";

//     for (const file of req.files) {
//       const pdfData = await pdfParse(file.buffer);
//       combinedText += `\n\n--- ${file.originalname} ---\n${pdfData.text}`;
//     }

//     uploadedReports.push(combinedText);
//     console.log(`📎 Uploaded ${req.files.length} report(s).`);
//     res.json({ success: true, message: "✅ Report uploaded successfully!" });
//   } catch (err) {
//     console.error("⚠️ Upload error:", err);
//     res.status(500).json({ error: "Failed to upload report." });
//   }
// });

// /* -------------------- 🔄 RESET REPORTS -------------------- */
// app.post("/reset", (req, res) => {
//   uploadedReports = [];
//   console.log("🧹 Reports cleared.");
//   res.json({ message: "All uploaded reports cleared successfully!" });
// });

// /* -------------------- 💬 CHATBOT LOGIC -------------------- */
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;
//     if (!message) return res.status(400).json({ error: "Message required" });

//     // 🚨 Quick local emergency detection
//     const emergency = ["emergency", "ambulance", "heart attack", "chest pain"];
//     if (emergency.some(k => message.toLowerCase().includes(k))) {
//       return res.json({
//         reply:
//           "🚨 Emergency detected! Please call 📞 108 or 📞 112 immediately for emergency medical help.",
//       });
//     }

//     // 🏥 Detect location name for dynamic hospital search
//     const placeMatch = message.match(/\b[A-Z][a-z]+(?: [A-Z][a-z]+)*\b/g);
//     let place = null;
//     if (placeMatch && placeMatch.length > 0) {
//       const possibleCity = placeMatch.find(p =>
//         /hospital|clinic|heart|care|kandivali|borivali|andheri|thane|mumbai|delhi|pune|bangalore|hyderabad|chennai/i.test(
//           message
//         )
//       );
//       if (possibleCity) place = possibleCity;
//     }

//     const combinedReports = uploadedReports.join("\n\n") || "No reports yet.";

//     const prompt = `
// You are "Cardio Care" — an empathetic AI heart-health assistant.
// Understand user's query deeply and give **clear, human-like, beautifully formatted** responses.

// Rules:
// - Respond in **clean text** with proper newlines and readability.
// - For hospitals, always use this clean format:

// 🏥 **Hospital Name:** Apollo Heart Centre  
// 📞 **Phone:** 022-23045678  
// 🔗 **Address & Details:** [View on Google](https://www.google.com/search?q=Apollo+Heart+Centre+${place || ""})

// - Do NOT use Google APIs — just search URLs like above.
// - If user uploads reports, analyze their text to give interpretations, abnormal values, and advice.
// - If no report, still provide detailed advice or hospital suggestions.
// - Never say “upload again” — use whatever report data is stored.
// - Be kind, fast, and factual.

// User: ${message}

// Uploaded Report Data:
// ${combinedReports}
// `;

//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [{ role: "user", parts: [{ text: prompt }] }],
//         }),
//       }
//     );

//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
//       "⚠️ No valid AI reply received.";

//     console.log("💬 AI Reply:", reply.slice(0, 120));
//     res.json({ reply });
//   } catch (err) {
//     console.error("Chat error:", err);
//     res.status(500).json({ reply: "⚠️ Unable to connect to AI. Try again soon." });
//   }
// });

// /* -------------------- FRONTEND -------------------- */
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../chatbot/bot.html"));
// });

// app.listen(PORT, () =>
//   console.log(`✅ Server running on http://localhost:${PORT}`)
// );






// // ✅ Dependencies
// const express = require("express");
// const multer = require("multer");
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const dotenv = require("dotenv");
// const fetch = require("node-fetch"); // for Node <18

// dotenv.config();

// const app = express();
// const port = 3000;

// // ✅ Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ Serve static files from chatbot folder
// const chatbotPath = path.join(__dirname, "../chatbot");
// app.use(express.static(chatbotPath));

// // ✅ Multer config for multiple PDFs
// const upload = multer({ dest: "uploads/" });

// // ✅ Store uploaded reports temporarily
// let uploadedReports = [];

// /* -------------------- 📎 UPLOAD ROUTE -------------------- */
// app.post("/upload", upload.array("files"), async (req, res) => {
//   try {
//     if (!req.files || req.files.length === 0)
//       return res.status(400).json({ error: "No files uploaded" });

//     let combinedText = "";

//     for (const file of req.files) {
//       const dataBuffer = fs.readFileSync(file.path);
//       const pdfData = await pdfParse(dataBuffer);
//       combinedText += `\n\n--- ${file.originalname} ---\n${pdfData.text}`;
//       fs.unlinkSync(file.path);
//     }

//     uploadedReports.push(combinedText);
//     console.log(`📎 ${req.files.length} report(s) processed successfully.`);

//     res.json({
//       message: `✅ ${req.files.length} report(s) uploaded successfully!`,
//       totalReports: uploadedReports.length,
//     });
//   } catch (err) {
//     console.error("⚠️ PDF upload error:", err);
//     res.status(500).json({ error: "Failed to upload report" });
//   }
// });

// /* -------------------- 💬 CHAT ROUTE -------------------- */
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;
//     if (!message)
//       return res.status(400).json({ error: "Message is required" });

//     const reportText =
//       uploadedReports.length > 0
//         ? uploadedReports.join("\n\n")
//         : "No report uploaded yet.";

//     const fullPrompt = `
// You are "Cardio Care" — a warm, confident, and practical AI health companion.
// You can:
// - Analyze uploaded heart health reports and explain results clearly.
// - Suggest remedies, diets, and lifestyle tips naturally (no robotic tone, no disclaimers).
// - If user says "analyze my report" or "what does this report say", analyze uploaded data.
// - If no reports uploaded, chat normally.

// User: ${message}
// Reports (if any): ${reportText}
// `;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [{ role: "user", parts: [{ text: fullPrompt }] }],
//         }),
//       }
//     );

//     const data = await response.json();

//     let reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
//       "⚠️ No response from AI. Try rephrasing.";

//     console.log("💬 AI Reply:", reply.slice(0, 150) + "...");

//     res.json({ reply });
//   } catch (err) {
//     console.error("⚠️ Chat error:", err);
//     res.status(500).json({
//       error: "Failed to connect to Gemini. Check API key or network.",
//     });
//   }
// });

// /* -------------------- 🧹 RESET REPORTS -------------------- */
// app.post("/reset", (req, res) => {
//   uploadedReports = [];
//   res.json({ message: "✅ Reports reset successfully." });
// });

// /* -------------------- 🌐 SERVE BOT.HTML -------------------- */
// app.get("/", (req, res) => {
//   res.sendFile(path.join(chatbotPath, "bot.html"));
// });

// /* -------------------- 🚀 START SERVER -------------------- */
// app.listen(port, () => {
//   console.log(`✅ Server running at http://localhost:${port}`);
// });



// const express = require("express");
// const multer = require("multer");
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");
// require("dotenv").config();
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Multer setup for uploads
// const upload = multer({ dest: "uploads/" });

// // Initialize Gemini 2.5
// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" }); // ✅ works fine for 2.5 API too

// let reportContent = "";

// // ========== Upload Route ==========
// app.post("/upload", upload.single("report"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     const filePath = path.join(__dirname, req.file.path);
//     const text = fs.readFileSync(filePath, "utf8");
//     reportContent = text;
//     fs.unlinkSync(filePath);

//     console.log("📎 Report uploaded successfully!");
//     res.json({ message: "✅ Report uploaded successfully!" });
//   } catch (err) {
//     console.error("Upload error:", err);
//     res.status(500).json({ error: "⚠️ Failed to upload the report." });
//   }
// });

// // ========== Chat Route ==========
// app.post("/chat", async (req, res) => {
//   const userMsg = req.body.message || "";

//   // Detect report-related queries
//   const keywords = ["analyze", "explain", "report", "summary", "result"];
//   const needsAnalysis = keywords.some((word) =>
//     userMsg.toLowerCase().includes(word)
//   );

//   // Case 1: Report analysis request
//   if (needsAnalysis) {
//     if (!reportContent) {
//       return res.json({
//         reply:
//           "⚠️ Please upload your medical report first, then I’ll analyze it for you.",
//       });
//     }

//     const prompt = `
// You are *CardioCare Assistant*, a compassionate AI that explains heart reports.
// Explain this report with clear, calm, structured markdown:
// - **Summary**
// - **Key Findings**
// - **Interpretation in Simple Words**
// - **Next Steps**
// - **Sample Nearby Hospitals (mock data)**

// Report text:
// ${reportContent}
// `;

//     try {
//       const result = await model.generateContent(prompt);
//       const reply = result.response.text();

//       console.log("✅ Analysis complete");
//       return res.json({ reply });
//     } catch (error) {
//       console.error("❌ Gemini error:", error);
//       return res.status(500).json({
//         error: "⚠️ Could not analyze the report. Please try again.",
//       });
//     }
//   }

//   // Case 2: Normal chat message
//   else {
//     res.json({
//       reply:
//         "💬 Hello! Upload your heart report and I’ll give you a complete analysis instantly.",
//     });
//   }
// });

// // ========== Start Server ==========
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () =>
//   console.log(`✅ Gemini 2.5 server running at http://localhost:${PORT}`)
// );








// const path = require('path');
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const multer = require('multer');
// const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname,'../chatbot')));

// // Uploads
// const upload = multer({ dest: 'uploads/' });

// // --- Chat endpoint using Gemini ---
// app.post('/api/chat', async (req,res)=>{
//     const { message } = req.body;
//     if(!message) return res.status(400).json({ error: 'No message provided' });

//     try{
//         const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

//         const response = await fetch(
//             `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//             {
//                 method: 'POST',
//                 headers: { 'Content-Type':'application/json' },
//                 body: JSON.stringify({
//                     contents: [
//                         {
//                             role: 'user',
//                             parts: [
//                                 { text: `
// You are a friendly CardioCare Assistant. 

// 1. Provide realistic nearby hospitals with: Name, phone (tel:), email (mailto:), Google Maps link (search URL), and website if known.
// 2. Read PDF/image uploads and summarize.
// 3. Use clean, human-readable text. No "*", "full stop", or spoken punctuation.
// 4. Format tables/lists nicely if structured data is returned.

// User: ${message}
// ` }
//                             ]
//                         }
//                     ]
//                 })
//             }
//         );

//         const data = await response.json();
//         let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response from Gemini.";

//         // Detect if Gemini returned JSON table for hospitals
//         let html = false;
//         try{
//             const parsed = JSON.parse(reply);
//             if(Array.isArray(parsed)){
//                 html = true;
//                 let table = `<table><tr><th>Name</th><th>Phone</th><th>Email</th><th>Location</th><th>Website</th></tr>`;
//                 parsed.forEach(h=>{
//                     table += `<tr>
//                         <td><a href="https://www.google.com/maps/search/${encodeURIComponent(h.name)}" target="_blank">${h.name}</a></td>
//                         <td>${h.phone ? `<a href="tel:${h.phone}">${h.phone}</a>` : '-'}</td>
//                         <td>${h.email ? `<a href="mailto:${h.email}">${h.email}</a>` : '-'}</td>
//                         <td>${h.location}</td>
//                         <td>${h.website ? `<a href="${h.website}" target="_blank">Link</a>` : '-'}</td>
//                     </tr>`;
//                 });
//                 table += `</table>`;
//                 reply = table;
//             }
//         } catch(e){
//             // Not JSON, return plain text
//         }

//         res.json({ reply, html });
//     } catch(err){
//         console.error(err);
//         res.status(500).json({ reply: '⚠️ AI service unavailable.' });
//     }
// });

// // --- File upload ---
// app.post('/api/upload', upload.single('report'), async (req,res)=>{
//     if(!req.file) return res.status(400).json({ error: 'No file uploaded' });
//     res.json({ message: `📄 Report ${req.file.originalname} uploaded successfully and will be read by AI.` });
// });

// // --- Start server ---
// app.listen(PORT,()=>console.log(`✅ Server running at http://localhost:${PORT}`));







// const path = require("path");
// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fetch = (...args) =>
//   import("node-fetch").then(({ default: fetch }) => fetch(...args));

// const app = express();
// const PORT = process.env.PORT || 3000;

// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });

// // --- Enhanced Chat Endpoint ---
// app.post("/api/chat", async (req, res) => {
//   const { message } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a professional cardiologist and healthcare expert. 
// Respond with confidence, precision, and empathy — as a real doctor would. 
// Analyze reports, suggest real remedies, create diet/schedule plans, and provide trusted hospital info.

// Rules:
// - No disclaimers like “I am not a doctor”.
// - Use professional yet friendly tone.
// - For hospital lists, use clickable HTML links (blue links for tel:, mailto:, website, Google Maps).
// - Format neatly with headers and sections.

// Now answer the user:
// "${message}"
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     const data = await response.json();
//     let reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response received.";

//     // Detect and render HTML tables for hospitals if Gemini gives JSON
//     let html = false;
//     try {
//       const parsed = JSON.parse(reply);
//       if (Array.isArray(parsed)) {
//         html = true;
//         let table = `<table border="1" style="border-collapse:collapse;width:100%;text-align:left;">
//         <tr><th>Name</th><th>Phone</th><th>Email</th><th>Location</th><th>Website</th></tr>`;
//         parsed.forEach((h) => {
//           table += `<tr>
//             <td><a href="https://www.google.com/maps/search/${encodeURIComponent(h.name)}" target="_blank">${h.name}</a></td>
//             <td>${h.phone ? `<a href="tel:${h.phone}" style="color:blue;">${h.phone}</a>` : "-"}</td>
//             <td>${h.email ? `<a href="mailto:${h.email}" style="color:blue;">${h.email}</a>` : "-"}</td>
//             <td>${h.location || "-"}</td>
//             <td>${h.website ? `<a href="${h.website}" target="_blank" style="color:blue;">Website</a>` : "-"}</td>
//           </tr>`;
//         });
//         table += `</table>`;
//         reply = table;
//       }
//     } catch (e) {
//       // Not JSON, use plain text
//     }

//     res.json({ reply, html });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // --- File Upload Route ---
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   if (!req.file) return res.status(400).json({ error: "No file uploaded" });
//   res.json({
//     message: `📄 Report ${req.file.originalname} uploaded successfully and will be read by Dr. CardioCare.`,
//   });
// });

// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );





// //100% working code fix code no doubt 31-10-2025 4:43pm 
// //now the only problem is combing the whole website so that it works all together in one only way that discusstion has to be done now
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// // 💬 ---- AI Chat Endpoint ----
// app.post("/api/chat", async (req, res) => {
//   const { message, location } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a world-class AI cardiologist. 
// You help users with heart health queries, remedies, diet & lifestyle plans, and explain medical terms clearly.
// If a report or health issue is mentioned, analyze and guide accordingly. 
// If an emergency like chest pain/heart attack is detected — immediately say "🚨 Emergency detected! Call 108 now or go to the nearest hospital."
// If user mentions their location (like Mumbai, Delhi, Pune etc.), list 3 nearby top cardiology hospitals in that city in HTML table format with clickable blue links (Google Maps, call, email, website).

// Rules:
// - Use a warm, confident doctor tone (no disclaimers).
// - Structure response neatly with short paragraphs and **bold section headers**.
// - For hospital listings, always provide clickable HTML links.
// - If report analysis is mentioned, summarize findings and meaning clearly.

// Now answer this patient:
// "${message}"${location ? ` (User location: ${location})` : ""}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /chat status:", response.status);
//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ I couldn’t generate a response right now.";

//     res.json({ reply, html: reply.includes("<table>") });
//   } catch (err) {
//     console.error("AI Chat Error:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // 📄 ---- File Upload + Report Analysis ----
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     const filePath = req.file.path;
//     let text = "";

//     // Extract text from PDF or image
//     if (req.file.mimetype === "application/pdf") {
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed.text;
//     } else if (req.file.mimetype.startsWith("image/")) {
//       const Tesseract = require("tesseract.js");
//       const result = await Tesseract.recognize(filePath, "eng");
//       text = result.data.text;
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({ message: "⚠️ The report seems empty or unreadable." });
//     }

//     // Send extracted text to Gemini for analysis
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are Dr. CardioCare, an expert cardiologist. 
// Analyze this uploaded medical report and provide:
// 1️⃣ Key findings or test names,
// 2️⃣ Whether the values are normal or abnormal,
// 3️⃣ What those indicate in simple patient-friendly words,
// 4️⃣ Lifestyle or diet suggestions if needed.

// Report content:
// ${text}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /upload status:", response.status);
//     const data = await response.json();

//     const summary =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Unable to analyze report.";

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // 🌍 Default route
// app.get("/", (_, res) => {
//   res.send("❤️ CardioCare AI Assistant is running...");
// });

// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );
// //working




// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// // app.post("/api/chat", async (req, res) => {
// //   const { message } = req.body;
// //   if (!message) return res.status(400).json({ reply: "No message received" });

// //   try {
// //     const prompt = `
// // You are "Dr. CardioCare", an AI cardiologist assistant.

// // If the user mentions a location (e.g. "Malad", "Borivali", "Churchgate", "Kandivali", "Mumbai", etc.), respond ONLY with a clean, directly usable HTML <table> — NO markdown, NO code block, NO backticks.

// // The table must have these columns:
// // Hospital Name | Address | Google Map | Contact | Website

// // Each map/contact/website cell must be a clickable blue link like:
// // <a href="https://maps.google.com/?q=Hospital+Name" target="_blank">View Map</a>

// // DO NOT wrap your response inside \`\`\`html or any code block.
// // Just output the pure HTML table, nothing else.

// // If the user message doesn’t contain a location, reply like a doctor with friendly advice.

// // If the message indicates an emergency (chest pain, dizziness, breathlessness), begin with:
// // 🚨 Emergency detected! Call 108 immediately.

// // Now respond to this:
// // "${message}"
// // `;

// //     const response = await fetch(
// //       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
// //       {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({
// //           contents: [{ role: "user", parts: [{ text: prompt }] }],
// //           generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
// //         }),
// //       }
// //     );

// //     const data = await response.json();

// //     let reply =
// //       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
// //       "⚠️ I couldn’t generate a response right now.";

// //     // 🧹 Remove any accidental Markdown code block (```html … ```)
// //     reply = reply.replace(/```html|```/g, "").trim();

// //     res.json({ reply });
// //   } catch (err) {
// //     console.error("Chat Error:", err);
// //     res.status(500).json({ reply: "⚠️ Server error while processing request." });
// //   }
// // });

// app.post("/api/chat", async (req, res) => {
//   const { message } = req.body;
//   if (!message) return res.status(400).json({ reply: "No message received" });

//   try {
//     const prompt = `
// You are "Dr. CardioCare" — a kind, precise, and experienced AI cardiologist assistant.

// Your main job:
// 1. Answer **every** question clearly, accurately, and confidently.
// 2. NEVER say "I couldn’t generate" or "I’m unable".
// 3. If you don’t have exact data, give **useful general advice** instead.
// 4. If user mentions a location (e.g. "Malad", "Borivali", "Kandivali", "Mumbai"), reply **only** with a clean HTML table — no markdown or code fences — of nearby hospitals:
//    Columns: Hospital Name | Address | Google Map | Contact | Website
// 5. For normal or medical questions, reply naturally as a doctor would — short, calm, and human.
// 6. If emergency symptoms appear (chest pain, dizziness, shortness of breath), start with:
//    🚨 Emergency detected! Call 108 immediately.
// 7. For remedies, provide simple, proven home-care advice + when to see a doctor.

// Now respond to this user input:
// "${message}"
// `;

//     async function queryGemini(text) {
//       const response = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text }] }],
//             generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
//           }),
//         }
//       );
//       const data = await response.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }

//     // 🧠 First attempt
//     let reply = await queryGemini(prompt);

//     // 🩺 Retry once if empty
//     if (!reply.trim()) {
//       const retryPrompt = `Please give a clear and useful reply as a doctor for this: "${message}"`;
//       reply = await queryGemini(retryPrompt);
//     }

//     // 🧹 Cleanup
//     reply = reply.replace(/```html|```/g, "").trim();

//     // ✅ Final meaningful fallback (never blank)
//     if (!reply.trim()) {
//       reply = "As your cardiologist assistant, I suggest monitoring your symptoms, staying hydrated, and seeking medical advice if it worsens.";
//     }

//     res.json({ reply });
//   } catch (err) {
//     console.error("Chat Error:", err);
//     res.status(500).json({
//       reply: "There was a technical issue fetching the response, but you can still ask me again!",
//     });
//   }
// });


// // 📄 ---- File Upload + Report Analysis ----
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     const filePath = req.file.path;
//     let text = "";

//     // Extract text from PDF or image
//     if (req.file.mimetype === "application/pdf") {
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed.text;
//     } else if (req.file.mimetype.startsWith("image/")) {
//       const Tesseract = require("tesseract.js");
//       const result = await Tesseract.recognize(filePath, "eng");
//       text = result.data.text;
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({ message: "⚠️ The report seems empty or unreadable." });
//     }

//     // Send extracted text to Gemini for analysis
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are Dr. CardioCare, an expert cardiologist. 
// Analyze this uploaded medical report and provide:
// 1️⃣ Key findings or test names,
// 2️⃣ Whether the values are normal or abnormal,
// 3️⃣ What those indicate in simple patient-friendly words,
// 4️⃣ Lifestyle or diet suggestions if needed.

// Report content:
// ${text}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /upload status:", response.status);
//     const data = await response.json();

//     const summary =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Unable to analyze report.";

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // 🌍 Default route
// app.get("/", (_, res) => {
//   res.send("❤️ CardioCare AI Assistant is running...");
// });

// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );


// // ✅ 100% working CardioCare full backend — 31-10-2025 5:15 PM
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) =>
//   import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot"))); // serves bot.html etc.

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// /* ============================ 🩺 CHAT API ============================ */
// app.post("/api/chat", async (req, res) => {
//   const { message } = req.body;
//   if (!message) return res.status(400).json({ reply: "No message received" });

//   try {
//     const prompt = `
// You are "Dr. CardioCare" — a kind, precise, and experienced AI cardiologist assistant.

// Rules:
// 1. Answer **every** question clearly and accurately — never say “I couldn’t generate”.
// 2. If user mentions a location (e.g. Malad, Kandivali, Mumbai), reply ONLY with a clean HTML table of nearby hospitals:
//    Columns: Hospital Name | Address | Google Map | Contact | Website.
//    Each map/contact/website cell must be a clickable blue <a> link. No markdown, no code fences.
// 3. For remedies or general queries, reply like a real doctor — short and human.
// 4. For emergency signs (chest pain, dizziness, breathlessness), start with:
//    🚨 Emergency detected! Call 108 immediately.

// User: "${message}"
// `;

//     async function askGemini(text) {
//       const response = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text }] }],
//             generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
//           }),
//         }
//       );

//       const data = await response.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }

//     let reply = await askGemini(prompt);

//     // retry once if empty
//     if (!reply.trim()) {
//       reply = await askGemini(
//         `Please respond helpfully and clearly as a cardiologist to: "${message}"`
//       );
//     }

//     reply = reply.replace(/```html|```/g, "").trim();
//     if (!reply) {
//       reply =
//         "As your AI cardiologist, I recommend monitoring your symptoms closely, resting, and staying hydrated. If symptoms persist, please consult a doctor.";
//     }

//     res.json({ reply });
//   } catch (err) {
//     console.error("Chat Error:", err);
//     res.status(500).json({
//       reply:
//         "⚠️ There was a technical issue fetching the response. Please try again in a few seconds.",
//     });
//   }
// });

// /* ====================== 📄 REPORT UPLOAD & ANALYSIS ====================== */
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     const filePath = req.file.path;
//     let text = "";

//     // 1️⃣ Extract text from PDF or image
//     if (req.file.mimetype === "application/pdf") {
//       try {
//         const dataBuffer = fs.readFileSync(filePath);
//         const parsed = await pdfParse(dataBuffer);
//         text = parsed.text || "";
//       } catch (e) {
//         console.error("PDF parsing failed:", e.message);
//       }
//     } else if (req.file.mimetype.startsWith("image/")) {
//       try {
//         const { createWorker } = require("tesseract.js");
//         const worker = await createWorker("eng");
//         const result = await worker.recognize(filePath);
//         text = result?.data?.text || "";
//         await worker.terminate();
//       } catch (e) {
//         console.error("Image OCR failed:", e.message);
//       }
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({
//         message:
//           "⚠️ The uploaded report seems empty or unreadable. Please upload a clear file.",
//       });
//     }

//     // 2️⃣ Send to Gemini for analysis
//     const analysisPrompt = `
// You are Dr. CardioCare — a top cardiologist.
// Analyze the following report text and provide:
// 1) Key findings or test names (bullet points),
// 2) Whether results are normal/abnormal,
// 3) What it means in simple words,
// 4) Lifestyle or diet suggestions if relevant.

// Report:
// ${text}
// `;

//     async function analyzeReport(prompt) {
//       const response = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text: prompt }] }],
//             generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
//           }),
//         }
//       );
//       const data = await response.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }

//     let summary = await analyzeReport(analysisPrompt);

//     // Retry once if empty
//     if (!summary.trim()) {
//       summary = await analyzeReport(
//         `Give a short medical summary (simple words) of this text:\n${text.slice(
//           0,
//           8000
//         )}`
//       );
//     }

//     if (!summary.trim()) {
//       summary =
//         "⚠️ Unable to analyze the report completely. However, please check that your PDF is readable and contains text.";
//     }

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({
//       error: "⚠️ Failed to analyze the report. Please try again later.",
//     });
//   }
// });

// /* ============================ 🌐 ROOT ============================ */
// app.get("/", (_, res) => {
//   res.send("❤️ CardioCare full backend is running fine!");
// });

// app.listen(PORT, () =>
//   console.log(`✅ CardioCare server running on http://localhost:${PORT}`)
// );

// ✅ FINAL — CardioCare Full Backend (100% Working, Doctor-Accurate)
// 🕒 Updated: 31-10-2025 | 8:45 PM


// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) =>
//   import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, "../chatbot"))); // serves bot.html etc.

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// /* ============================ 🩺 CHAT API ============================ */
// app.post("/api/chat", async (req, res) => {
//   const { message } = req.body;
//   if (!message) return res.status(400).json({ reply: "No message received" });

//   try {
//     const prompt = `
// You are **Dr. CardioCare**, a highly intelligent, empathetic, and accurate AI cardiologist.

// Rules:
// 1. Always answer fully, clearly, and confidently — never say “I can’t” or “I’m unable”.
// 2. If the user mentions a city or area (like Malad, Kandivali, Mumbai), list nearby cardiology hospitals as an **HTML table** with columns:
//    Hospital Name | Address | Google Map | Contact | Website.
//    Each of the last three columns must be clickable blue <a> links.
// 3. For general queries (e.g. remedies, plans, symptoms), answer like a real doctor — calm, short, but factual.
// 4. For **emergencies** (chest pain, breathlessness, dizziness), start with:
//    🚨 Emergency detected! Call 108 immediately.
// 5. Be assertive — always give a meaningful medical reply, not a refusal.

// User’s message: "${message}"
// `;

//     async function askGemini(text) {
//       const response = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text }] }],
//             generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
//           }),
//         }
//       );
//       const data = await response.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }

//     let reply = await askGemini(prompt);

//     // Retry once if response empty
//     if (!reply.trim()) {
//       reply = await askGemini(
//         `Act as Dr. CardioCare and respond accurately to: "${message}"`
//       );
//     }

//     // Cleanup formatting
//     reply = reply.replace(/```html|```/g, "").trim();

//     // Guarantee a fallback response
//     if (!reply) {
//       reply =
//         "As your AI cardiologist, here’s my professional view: maintain hydration, avoid stress, and if symptoms persist, please consult a cardiologist promptly.";
//     }

//     res.json({ reply });
//   } catch (err) {
//     console.error("Chat Error:", err);
//     res.status(500).json({
//       reply:
//         "⚠️ Technical issue fetching your answer. Please retry in a few seconds.",
//     });
//   }
// });

// /* ====================== 📄 REPORT UPLOAD & ANALYSIS ====================== */
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     const filePath = req.file.path;
//     let text = "";

//     // 1️⃣ Extract text from PDF or image
//     if (req.file.mimetype === "application/pdf") {
//       try {
//         const dataBuffer = fs.readFileSync(filePath);
//         const parsed = await pdfParse(dataBuffer);
//         text = parsed.text || "";
//       } catch (e) {
//         console.error("PDF parsing failed:", e.message);
//       }
//     } else if (req.file.mimetype.startsWith("image/")) {
//       try {
//         const { createWorker } = require("tesseract.js");
//         const worker = await createWorker("eng");
//         const result = await worker.recognize(filePath);
//         text = result?.data?.text || "";
//         await worker.terminate();
//       } catch (e) {
//         console.error("Image OCR failed:", e.message);
//       }
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({
//         message:
//           "⚠️ The uploaded report seems empty or unreadable. Please upload a clear file.",
//       });
//     }

//     // 2️⃣ Analyze Report via Gemini
//     const analysisPrompt = `
// You are Dr. CardioCare, a senior AI cardiologist.
// Analyze this report and reply in the below format:

// **Findings:**
// - (list of test results or abnormalities)

// **Interpretation (Simple words):**
// - Explain what the above means for the patient's heart health.

// **Recommendations:**
// - Diet, exercise, and lifestyle tips.

// **Final Verdict (2 lines max):**
// Summarize the overall heart condition clearly — e.g., "Heart appears healthy with mild cholesterol risk." or "Evidence of possible early cardiac strain — medical consultation advised."

// Report Text:
// ${text}
// `;

//     async function analyzeReport(prompt) {
//       const response = await fetch(
//         `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({
//             contents: [{ role: "user", parts: [{ text: prompt }] }],
//             generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
//           }),
//         }
//       );
//       const data = await response.json();
//       return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
//     }

//     let summary = await analyzeReport(analysisPrompt);

//     // Retry once if blank
//     if (!summary.trim()) {
//       summary = await analyzeReport(
//         `Summarize this report in a doctor's tone with findings, interpretation, recommendations, and a final verdict:\n${text.slice(
//           0,
//           8000
//         )}`
//       );
//     }

//     // Last fallback
//     if (!summary.trim()) {
//       summary =
//         "⚠️ Could not fully interpret the report. Please ensure it's a readable medical PDF with clear data.";
//     }

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({
//       error: "⚠️ Failed to analyze the report. Please try again later.",
//     });
//   }
// });

// /* ============================ 🌐 ROOT ============================ */
// app.get("/", (_, res) => {
//   res.send("❤️ CardioCare backend is running perfectly on port 3000!");
// });

// app.listen(PORT, () =>
//   console.log(`✅ CardioCare server active at http://localhost:${PORT}`)
// );

// ✅ CardioCare Full Backend (Final Stable Version)
// Updated: 31-10-2025 | 11:55 PM

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../chatbot"))); // serves bot.html etc.

const upload = multer({ dest: "uploads/" });
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 3000;

if (!GEMINI_API_KEY) {
  console.error("❌ Missing GEMINI_API_KEY in .env file!");
  process.exit(1);
}

/* ============================ 🩺 CHAT API ============================ */
app.post("/api/chat", async (req, res) => {
  const { message, patientName } = req.body;

  if (!message)
    return res.status(400).json({ reply: "No message received from user." });

  try {
    const introLine = patientName
      ? `Hello ${patientName}, I’m Dr. CardioCare — your personal heart health assistant. ❤️`
      : `Hello there! I’m Dr. CardioCare — your AI heart health assistant. ❤️`;

    const prompt = `
${introLine}

You are **Dr. CardioCare**, an expert cardiologist with 20+ years of experience. You must always give clear, confident, and helpful answers — never say "I can’t", "I’m unable", or "I don’t have data".

Rules:
1. Respond conversationally like a real doctor, with empathy and precision.
2. If the user mentions a **city or area** (like Malad, Kandivali, Mumbai), reply with a proper **HTML table** (no markdown) listing 3–5 nearby cardiology hospitals with columns:
   Hospital Name | Address | Google Map | Contact | Website.
   • Each Google Map link should be a **real Google Maps search link** like:
     https://www.google.com/maps/search/<Hospital+Name>,<City>
   • Contact should be a tel: link and Website an https:// link.
3. For general questions (diet, remedies, prevention), give real medical advice in human words.
4. For emergencies (chest pain, breathlessness, dizziness), begin with:
   🚨 Emergency detected! Call 108 immediately.
5. You must **never refuse or skip any question**. Give your best medical advice always.
6. End all responses in a reassuring, positive tone.

User: "${message}"
`;

    async function askGemini(text) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
          }),
        }
      );
      const data = await response.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    let reply = await askGemini(prompt);

    // Retry once if response empty
    if (!reply.trim()) {
      reply = await askGemini(
        `Respond as Dr. CardioCare, a professional cardiologist, to: "${message}"`
      );
    }

    // Replace any code block artifacts
    reply = reply.replace(/```html|```/g, "").trim();

    if (!reply) {
      reply =
        "As your AI cardiologist, here’s my view: stay hydrated, avoid stress, and if you feel chest pain or discomfort, visit the nearest hospital immediately.";
    }

    res.json({ reply });
  } catch (err) {
    console.error("Chat Error:", err);
    res.status(500).json({
      reply:
        "⚠️ There was a technical issue fetching your answer. Please try again in a few seconds.",
    });
  }
});

/* ====================== 📄 REPORT UPLOAD & ANALYSIS ====================== */
app.post("/api/upload", upload.single("report"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = req.file.path;
    let text = "";

    // 1️⃣ Extract text from PDF or image
    if (req.file.mimetype === "application/pdf") {
      try {
        const dataBuffer = fs.readFileSync(filePath);
        const parsed = await pdfParse(dataBuffer);
        text = parsed.text || "";
      } catch (e) {
        console.error("PDF parsing failed:", e.message);
      }
    } else if (req.file.mimetype.startsWith("image/")) {
      try {
        const { createWorker } = require("tesseract.js");
        const worker = await createWorker("eng");
        const result = await worker.recognize(filePath);
        text = result?.data?.text || "";
        await worker.terminate();
      } catch (e) {
        console.error("Image OCR failed:", e.message);
      }
    }

    fs.unlinkSync(filePath);

    if (!text.trim()) {
      return res.json({
        message:
          "⚠️ The uploaded report seems empty or unreadable. Please upload a clear file.",
      });
    }

    // 2️⃣ Analyze Report via Gemini
    const analysisPrompt = `
You are Dr. CardioCare, a senior AI cardiologist. 
Analyze the following report and write the result in this structured format:

**Findings:**
- List the main test results or abnormalities.

**Interpretation (Simple Words):**
- Explain what the findings mean in layman’s terms.

**Recommendations:**
- Diet, exercise, and lifestyle advice.

**Final Verdict (2 short lines max):**
Summarize the overall heart health in one sentence, e.g.:
"Heart appears healthy with mild cholesterol risk." or 
"Signs of early cardiac strain — medical consultation advised."

Important Rules:
- Never say “unable” or “I can’t”.
- Always end with a Final Verdict.
- Be brief, factual, and caring.

Report Text:
${text}
`;

    async function analyzeReport(prompt) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
          }),
        }
      );
      const data = await response.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    let summary = await analyzeReport(analysisPrompt);

    if (!summary.trim()) {
      summary = await analyzeReport(
        `Summarize this heart report clearly in doctor language with findings, interpretation, recommendations, and final verdict:\n${text.slice(
          0,
          8000
        )}`
      );
    }

    if (!summary.trim()) {
      summary =
        "⚠️ Could not analyze the report completely. Please upload a readable medical PDF with clear results.";
    }

    res.json({
      message: "📄 Report analyzed successfully.",
      analysis: summary,
    });
  } catch (err) {
    console.error("Report Analysis Error:", err);
    res.status(500).json({
      error: "⚠️ Failed to analyze the report. Please try again later.",
    });
  }
});

/* ============================ 🌐 ROOT ============================ */
app.get("/", (_, res) => {
  res.send("❤️ CardioCare backend is running perfectly on port 3000!");
});

app.listen(PORT, () =>
  console.log(`✅ CardioCare server active at http://localhost:${PORT}`)
);



// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Serve all frontend files (HTML, CSS, JS, etc.) from main folder
// app.use(express.static(path.join(__dirname, "..")));

// // ✅ Also serve chatbot folder directly
// app.use("/chatbot", express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// // 💬 ---- AI Chat Endpoint ----
// app.post("/api/chat", async (req, res) => {
//   const { message, location } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a world-class AI cardiologist. 
// You help users with heart health queries, remedies, diet & lifestyle plans, and explain medical terms clearly.
// If a report or health issue is mentioned, analyze and guide accordingly. 
// If an emergency like chest pain/heart attack is detected — immediately say "🚨 Emergency detected! Call 108 now or go to the nearest hospital."
// If user mentions their location (like Mumbai, Delhi, Pune etc.), list 3 nearby top cardiology hospitals in that city in HTML table format with clickable blue links (Google Maps, call, email, website).

// Rules:
// - Use a warm, confident doctor tone (no disclaimers).
// - Structure response neatly with short paragraphs and **bold section headers**.
// - For hospital listings, always provide clickable HTML links.
// - If report analysis is mentioned, summarize findings and meaning clearly.

// Now answer this patient:
// "${message}"${location ? ` (User location: ${location})` : ""}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /chat status:", response.status);
//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ I couldn’t generate a response right now.";

//     res.json({ reply, html: reply.includes("<table>") });
//   } catch (err) {
//     console.error("AI Chat Error:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // 📄 ---- File Upload + Report Analysis ----
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     const filePath = req.file.path;
//     let text = "";

//     if (req.file.mimetype === "application/pdf") {
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed.text;
//     } else if (req.file.mimetype.startsWith("image/")) {
//       const Tesseract = require("tesseract.js");
//       const result = await Tesseract.recognize(filePath, "eng");
//       text = result.data.text;
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({ message: "⚠️ The report seems empty or unreadable." });
//     }

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are Dr. CardioCare, an expert cardiologist. 
// Analyze this uploaded medical report and provide:
// 1️⃣ Key findings or test names,
// 2️⃣ Whether the values are normal or abnormal,
// 3️⃣ What those indicate in simple patient-friendly words,
// 4️⃣ Lifestyle or diet suggestions if needed.

// Report content:
// ${text}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /upload status:", response.status);
//     const data = await response.json();

//     const summary =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Unable to analyze report.";

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // 🌍 ---- Webpage Routes ----
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../signup.html"));
// });

// app.get("/login", (req, res) => {
//   res.sendFile(path.join(__dirname, "../login.html"));
// });

// app.get("/home", (req, res) => {
//   res.sendFile(path.join(__dirname, "../home.html"));
// });

// app.get("/prediction", (req, res) => {
//   res.sendFile(path.join(__dirname, "../prediction.html"));
// });

// app.get("/chatbot", (req, res) => {
//   res.sendFile(path.join(__dirname, "../chatbot/bot.html"));
// });

// // ✅ Start server
// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );
// not good














// //all working but not chat bot
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) =>
//   import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config();

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true })); // ✅ needed for form POSTs

// // ✅ Serve all static frontend files (HTML, CSS, JS, images, etc.)
// app.use(express.static(path.join(__dirname, "..")));

// // ✅ Also serve chatbot folder directly
// app.use("/chatbot", express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// // ------------------ USER AUTH (LOGIN & REGISTER) ------------------

// // Simple in-memory user store (temporary — resets on restart)
// const users = [];

// // 🔹 Register route
// app.post("/register", (req, res) => {
//   const { username, password } = req.body;
//   if (!username || !password) {
//     return res.status(400).send("All fields are required.");
//   }

//   const existing = users.find((u) => u.username === username);
//   if (existing) {
//     return res.status(400).send("User already exists.");
//   }

//   users.push({ username, password });
//   console.log("✅ Registered:", username);
//   res.redirect("/login.html");
// });

// // 🔹 Login route
// app.post("/login", (req, res) => {
//   const { username, password } = req.body;
//   const user = users.find(
//     (u) => u.username === username && u.password === password
//   );
//   if (!user) {
//     return res.status(401).send("Invalid username or password.");
//   }

//   console.log("✅ Logged in:", username);
//   res.redirect("/home.html");
// });

// // 💬 ---- AI Chat Endpoint ----
// app.post("/api/chat", async (req, res) => {
//   const { message, location } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a world-class AI cardiologist. 
// You help users with heart health queries, remedies, diet & lifestyle plans, and explain medical terms clearly.
// If a report or health issue is mentioned, analyze and guide accordingly. 
// If an emergency like chest pain/heart attack is detected — immediately say "🚨 Emergency detected! Call 108 now or go to the nearest hospital."
// If user mentions their location (like Mumbai, Delhi, Pune etc.), list 3 nearby top cardiology hospitals in that city in HTML table format with clickable blue links (Google Maps, call, email, website).

// Rules:
// - Use a warm, confident doctor tone (no disclaimers).
// - Structure response neatly with short paragraphs and **bold section headers**.
// - For hospital listings, always provide clickable HTML links.
// - If report analysis is mentioned, summarize findings and meaning clearly.

// Now answer this patient:
// "${message}"${location ? ` (User location: ${location})` : ""}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /chat status:", response.status);
//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ I couldn’t generate a response right now.";

//     res.json({ reply, html: reply.includes("<table>") });
//   } catch (err) {
//     console.error("AI Chat Error:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // 📄 ---- File Upload + Report Analysis ----
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     const filePath = req.file.path;
//     let text = "";

//     if (req.file.mimetype === "application/pdf") {
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed.text;
//     } else if (req.file.mimetype.startsWith("image/")) {
//       const Tesseract = require("tesseract.js");
//       const result = await Tesseract.recognize(filePath, "eng");
//       text = result.data.text;
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({ message: "⚠️ The report seems empty or unreadable." });
//     }

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are Dr. CardioCare, an expert cardiologist. 
// Analyze this uploaded medical report and provide:
// 1️⃣ Key findings or test names,
// 2️⃣ Whether the values are normal or abnormal,
// 3️⃣ What those indicate in simple patient-friendly words,
// 4️⃣ Lifestyle or diet suggestions if needed.

// Report content:
// ${text}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /upload status:", response.status);
//     const data = await response.json();

//     const summary =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Unable to analyze report.";

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // 🌍 ---- Webpage Routes ----
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "../signup.html"));
// });

// app.get("/login", (req, res) => {
//   res.sendFile(path.join(__dirname, "../login.html"));
// });

// app.get("/home", (req, res) => {
//   res.sendFile(path.join(__dirname, "../home.html"));
// });

// app.get("/prediction", (req, res) => {
//   res.sendFile(path.join(__dirname, "../prediction.html"));
// });

// app.get("/chatbot", (req, res) => {
//   res.sendFile(path.join(__dirname, "../chatbot/bot.html"));
// });

// // ✅ Start server
// app.listen(PORT, () =>
//   console.log(`✅ Server running at http://localhost:${PORT}`)
// );











// server/server.js
// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");

// // load dotenv from server/.env (safe)
// require("dotenv").config({ path: path.join(__dirname, ".env") });

// // ensure global fetch exists (Node 18+ has it; else fallback to node-fetch)
// (async function ensureFetch() {
//   if (typeof global.fetch === "undefined") {
//     try {
//       const nodeFetch = await import("node-fetch");
//       global.fetch = nodeFetch.default;
//       console.log("⚙️ Using node-fetch polyfill");
//     } catch (e) {
//       console.warn("⚠️ node-fetch not available. Remote AI calls may fail.", e);
//     }
//   } else {
//     // native fetch present
//   }
// })();

// let pdfParse = null;
// try {
//   // attempt to require pdf-parse (older CJS). If package is ESM-only this may throw.
//   pdfParse = require("pdf-parse");
//   console.log("✅ pdf-parse loaded");
// } catch (err) {
//   console.warn("⚠️ pdf-parse unavailable or incompatible. PDF parsing will be disabled.", err.message);
// }

// // Note: do not require tesseract at top (heavy). Require only inside route when needed.

// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve frontend (parent folder)
// app.use(express.static(path.join(__dirname, "..")));
// app.use("/chatbot", express.static(path.join(__dirname, "../chatbot")));

// const upload = multer({ dest: "uploads/" });
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.warn("⚠️ GEMINI_API_KEY missing in .env. Gemini calls will likely fail. (Continuing anyway.)");
// }

// // Simple in-memory users store (for dev only)
// const users = [];

// // ---------- Auth routes (match your signup.html fields) ----------
// app.post("/register", (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!name || !email || !password) return res.status(400).send("All fields required");
//     if (users.find((u) => u.email === email)) return res.status(400).send("User exists");
//     users.push({ name, email, password });
//     console.log("✅ User registered:", email);
//     // redirect back to login (you used signup.html previously; keep UX consistent)
//     return res.redirect("/login.html");
//   } catch (err) {
//     console.error("Register error:", err);
//     return res.status(500).send("Server error");
//   }
// });

// app.post("/login", (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).send("All fields required");
//     const user = users.find((u) => u.email === email && u.password === password);
//     if (!user) return res.status(401).send("Invalid credentials");
//     console.log("✅ User logged in:", email);
//     return res.redirect("/home.html");
//   } catch (err) {
//     console.error("Login error:", err);
//     return res.status(500).send("Server error");
//   }
// });

// // ---------- Chatbot endpoint (kept logic intact) ----------
// app.post("/api/chat", async (req, res) => {
//   const { message, location } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     // If fetch not available, this will fail later and be caught
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a world-class AI cardiologist.
// You help users with heart health queries, remedies, diet & lifestyle plans.
// If emergency symptoms appear, say "🚨 Emergency detected! Call 108 now or go to the nearest hospital."
// If location given, list 3 nearby hospitals in HTML clickable format.
// Respond in warm, clear doctor tone.

// Now answer:
// "${message}"${location ? ` (Location: ${location})` : ""}
//                   `
//                 }
//               ]
//             }
//           ]
//         })
//       }
//     );

//     if (!response) throw new Error("No response from fetch (fetch missing?)");
//     const data = await response.json();
//     const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Couldn't generate a response.";
//     return res.json({ reply, html: reply.includes("<table>") });
//   } catch (err) {
//     console.error("AI Chat Error:", err && err.message ? err.message : err);
//     return res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // ---------- Upload / report analysis ----------
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     const filePath = req.file.path;
//     let text = "";

//     if (req.file.mimetype === "application/pdf") {
//       if (!pdfParse) {
//         // pdf-parse not available
//         fs.unlinkSync(filePath);
//         return res.status(500).json({ error: "PDF parsing not available on this environment." });
//       }
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed?.text || "";
//     } else if (req.file.mimetype.startsWith("image/")) {
//       // lazy-load tesseract to avoid heavy import if unused
//       try {
//         const { default: Tesseract } = await import("tesseract.js");
//         const result = await Tesseract.recognize(filePath, "eng");
//         text = result.data?.text || "";
//       } catch (err) {
//         console.error("Tesseract OCR error:", err);
//         fs.unlinkSync(filePath);
//         return res.status(500).json({ error: "Image OCR failed (tesseract)." });
//       }
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);
//     if (!text.trim()) return res.json({ message: "⚠️ The report seems empty or unreadable." });

//     // send to Gemini for analysis
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `You are Dr. CardioCare. Analyze this medical report text and explain key findings, abnormalities and patient-friendly summary:\n\n${text}`
//                 }
//               ]
//             }
//           ]
//         })
//       }
//     );

//     const data = response ? await response.json() : null;
//     const summary = data?.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Unable to analyze report.";
//     return res.json({ message: "📄 Report analyzed successfully.", analysis: summary });
//   } catch (err) {
//     console.error("Report Analysis Error:", err && err.message ? err.message : err);
//     return res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // ---------- Page routes ----------
// app.get("/", (req, res) => res.sendFile(path.join(__dirname, "../signup.html")));
// app.get("/login", (req, res) => res.sendFile(path.join(__dirname, "../login.html")));
// app.get("/home", (req, res) => res.sendFile(path.join(__dirname, "../home.html")));
// app.get("/prediction", (req, res) => res.sendFile(path.join(__dirname, "../prediction.html")));
// app.get("/chatbot", (req, res) => res.sendFile(path.join(__dirname, "../chatbot/bot.html")));

// // ---------- Global error handlers to log and keep process informative ----------
// process.on("uncaughtException", (err) => {
//   console.error("UNCAUGHT EXCEPTION:", err && err.stack ? err.stack : err);
// });
// process.on("unhandledRejection", (reason) => {
//   console.error("UNHANDLED REJECTION:", reason);
// });

// app.listen(PORT, () => {
//   console.log(`✅ Node Server running at http://localhost:${PORT}`);
//   console.log("ℹ️ If the terminal closes right after this, run: node --trace-uncaught server.js");
// });













// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");
// const fetch = (...args) => import("node-fetch").then(({ default: fetch }) => fetch(...args));
// require("dotenv").config({ path: path.join(__dirname, ".env") });


// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Always resolve relative to project root
// const ROOT_DIR = path.join(__dirname, "..");

// // ✅ Serve all frontend files
// app.use(express.static(ROOT_DIR));
// app.use("/chatbot", express.static(path.join(ROOT_DIR, "chatbot")));

// // ✅ File uploads stored relative to this server folder
// const upload = multer({ dest: path.join(__dirname, "uploads/") });

// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
// const PORT = process.env.PORT || 3000;

// if (!GEMINI_API_KEY) {
//   console.error("❌ Missing GEMINI_API_KEY in .env file!");
//   process.exit(1);
// }

// // 💬 ---- AI Chat Endpoint ----
// app.post("/api/chat", async (req, res) => {
//   const { message, location } = req.body;
//   if (!message) return res.status(400).json({ error: "No message provided" });

//   try {
//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are "Dr. CardioCare", a world-class AI cardiologist. 
// You help users with heart health queries, remedies, diet & lifestyle plans, and explain medical terms clearly.
// If a report or health issue is mentioned, analyze and guide accordingly. 
// If an emergency like chest pain/heart attack is detected — immediately say "🚨 Emergency detected! Call 108 now or go to the nearest hospital."
// If user mentions their location (like Mumbai, Delhi, Pune etc.), list 3 nearby top cardiology hospitals in that city in HTML table format with clickable blue links (Google Maps, call, email, website).

// Rules:
// - Use a warm, confident doctor tone (no disclaimers).
// - Structure response neatly with short paragraphs and **bold section headers**.
// - For hospital listings, always provide clickable HTML links.
// - If report analysis is mentioned, summarize findings and meaning clearly.

// Now answer this patient:
// "${message}"${location ? ` (User location: ${location})` : ""}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /chat status:", response.status);
//     const data = await response.json();
//     const reply =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ I couldn’t generate a response right now.";

//     res.json({ reply, html: reply.includes("<table>") });
//   } catch (err) {
//     console.error("AI Chat Error:", err);
//     res.status(500).json({ reply: "⚠️ AI service unavailable." });
//   }
// });

// // 📄 ---- File Upload + Report Analysis ----
// app.post("/api/upload", upload.single("report"), async (req, res) => {
//   try {
//     const filePath = req.file.path;
//     let text = "";

//     if (req.file.mimetype === "application/pdf") {
//       const dataBuffer = fs.readFileSync(filePath);
//       const parsed = await pdfParse(dataBuffer);
//       text = parsed.text;
//     } else if (req.file.mimetype.startsWith("image/")) {
//       const Tesseract = require("tesseract.js");
//       const result = await Tesseract.recognize(filePath, "eng");
//       text = result.data.text;
//     } else {
//       fs.unlinkSync(filePath);
//       return res.status(400).json({ error: "Unsupported file type." });
//     }

//     fs.unlinkSync(filePath);

//     if (!text.trim()) {
//       return res.json({ message: "⚠️ The report seems empty or unreadable." });
//     }

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           contents: [
//             {
//               role: "user",
//               parts: [
//                 {
//                   text: `
// You are Dr. CardioCare, an expert cardiologist. 
// Analyze this uploaded medical report and provide:
// 1️⃣ Key findings or test names,
// 2️⃣ Whether the values are normal or abnormal,
// 3️⃣ What those indicate in simple patient-friendly words,
// 4️⃣ Lifestyle or diet suggestions if needed.

// Report content:
// ${text}
// `,
//                 },
//               ],
//             },
//           ],
//         }),
//       }
//     );

//     console.log("Gemini /upload status:", response.status);
//     const data = await response.json();

//     const summary =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       "⚠️ Unable to analyze report.";

//     res.json({
//       message: "📄 Report analyzed successfully.",
//       analysis: summary,
//     });
//   } catch (err) {
//     console.error("Report Analysis Error:", err);
//     res.status(500).json({ error: "Failed to analyze the report." });
//   }
// });

// // 🌍 ---- Webpage Routes ----
// app.get("/", (req, res) => res.sendFile(path.join(ROOT_DIR, "signup.html")));
// app.get("/login", (req, res) => res.sendFile(path.join(ROOT_DIR, "login.html")));
// app.get("/home", (req, res) => res.sendFile(path.join(ROOT_DIR, "home.html")));
// app.get("/prediction", (req, res) => res.sendFile(path.join(ROOT_DIR, "prediction.html")));
// app.get("/chatbot", (req, res) => res.sendFile(path.join(ROOT_DIR, "chatbot", "bot.html")));

// // ✅ Start server
// app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
