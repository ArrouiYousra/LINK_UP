import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import usersRoutes from "./routes/users.routes.js";
import jobsRoutes from "./routes/jobs.routes.js";
import companiesRoutes from "./routes/companies.routes.js";
import applicationsRoutes from "./routes/applications.routes.js";
import messagesRoutes from "./routes/messages.routes.js";
import filtersRoutes from "./routes/filters.routes.js";
import adminRoutes from "./routes/admin.routes.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Santé
app.get("/health", (req, res) => {
	res.json({ status: "ok", uptime: process.uptime() });
});

// Route de test simple
app.post("/test", (req, res) => {
	res.json({ message: "Test réussi!", data: req.body });
});

// Routes API
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);
app.use("/jobs", jobsRoutes);
app.use("/companies", companiesRoutes);
app.use("/applications", applicationsRoutes);
app.use("/messages", messagesRoutes);
app.use("/filters", filtersRoutes);
app.use("/admin", adminRoutes);

export default app;
