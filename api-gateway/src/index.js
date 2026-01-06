const express = require("express");
require("dotenv").config();

const authMiddleware = require("./middleware/auth.middleware");
const rateLimiter = require("./middleware/rateLimit.middleware");
const logger = require("./middleware/logger.middleware");
const proxyRoutes = require("./routes/proxy.routes");

const app = express();

app.use(express.json());
app.use(logger);
app.use(rateLimiter);

// Public routes (auth)
app.use("/auth", proxyRoutes);

// Protected routes
app.use("/users", authMiddleware, proxyRoutes);

app.get("/health", (req, res) => {
  res.send("API Gateway healthy");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
