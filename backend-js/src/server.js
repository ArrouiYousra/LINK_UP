import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Charger les variables d'environnement
dotenv.config();

const app = express();

// Middleware global
app.use(cors());
app.use(express.json());

// Import des routes
import usersRoutes from "./routes/users.js";
import jobOffersRoutes from "./routes/jobOffers.js";
import companiesRoutes from "./routes/companies.js";
import applicationsRoutes from "./routes/applications.js";
import rolesRoutes from "./routes/roles.js";

// Définition des routes
app.use("/users", usersRoutes);
app.use("/job-offers", jobOffersRoutes);
app.use("/companies", companiesRoutes);
app.use("/applications", applicationsRoutes);
app.use("/roles", rolesRoutes);

// Test simple
app.get("/", (req, res) => {
	res.json({ message: "🚀 Backend Express opérationnel" });
});

// Lancer le serveur
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
	console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
