import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import performanceMiddleware from "./middlewares/performance.js";

import authUserRoutes from "./routes/auth.users.routes.js";
import usersRoutes from "./routes/users.routes.js";
import jobsRoutes from "./routes/jobs.routes.js";
import companiesRoutes from "./routes/companies.routes.js";
import applicationsRoutes from "./routes/applications.routes.js";
import applicationDocumentsRoutes from "./routes/applicationDocuments.routes.js";
import messagesRoutes from "./routes/messages.routes.js";
import filtersRoutes from "./routes/filters.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import authCompanyRoutes from "./routes/auth.companies.routes.js";
import userFilesRoutes from "./routes/userFiles.routes.js";
import matchingRoutes from "./routes/matching.routes.js";
import jobSaveRoutes from "./routes/jobSave.routes.js";
import statsRoutes from "./routes/stats.routes.js";
import companyStatsRoutes from "./routes/companyStats.routes.js";
import forgottenPasswordRoutes from "./routes/forgottenPassword.routes.js";
import resetPasswordRoutes from "./routes/resetPassword.routes.js";

const app = express();

app.use(cors({ 
  origin: ["http://localhost:3001", "http://localhost:3002"], // Frontend URLs
  credentials: true // Permettre les cookies
}));
app.use(express.json());
app.use(cookieParser());
app.use(performanceMiddleware); // Monitoring des performances

// Santé
app.get("/health", (req, res) => {
	res.json({ status: "ok", uptime: process.uptime() });
});

// Route de test simple
app.post("/test", (req, res) => {
	res.json({ message: "Test réussi!", data: req.body });
});

// Routes API
// Authentification
app.use("/auth/users", authUserRoutes);
app.use("/auth/companies", authCompanyRoutes);

// Entités principales
app.use("/reset-password", resetPasswordRoutes);
app.use("/forgotten-password", forgottenPasswordRoutes);
app.use("/saved-jobs", jobSaveRoutes);
app.use("/user-files", userFilesRoutes);
app.use("/matching", matchingRoutes);
app.use("/users", usersRoutes);
app.use("/jobs", jobsRoutes);
app.use("/companies", companiesRoutes);
app.use("/applications", applicationsRoutes);
app.use("/application-documents", applicationDocumentsRoutes);
app.use("/messages", messagesRoutes);
app.use("/filters", filtersRoutes);
app.use("/admin", adminRoutes);
app.use("/stats", statsRoutes);
app.use("/company-stats", companyStatsRoutes);

export default app;