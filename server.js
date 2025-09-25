import multer from "multer";
const upload = multer(); // memory storage

app.post("/api/incidents", async (req, res) => {
  const { text, location } = req.body || {};
  // TODO: classify, store, emit socket events, etc.
  const caseId = "RX-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  io.emit("incident-updated", { caseId, status: "RECEIVED", via: "text" });
  res.json({ ok: true, caseId, received: { text, location } });
});

app.post("/api/incidents/voice", upload.single("audio"), async (req, res) => {
  const { buffer, mimetype } = req.file || {};
  const { lat, lng } = req.body || {};
  const caseId = "RX-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  // TODO: STT, classify, store, emit events
  io.emit("incident-updated", { caseId, status: "RECEIVED", via: "voice" });
  res.json({ ok: true, caseId, bytes: buffer?.length || 0, mimetype, location: lat && lng ? { lat, lng } : null });
});

app.get("/api/incidents/:id/status", (req, res) => {
  // TODO: return real status; for demo:
  res.json({ caseId: req.params.id, status: "DISPATCH_PENDING" });
});