// HTTP Server for MCP
// This listens for requests and uses the fuel-prices tools

import express, { Express, Request, Response } from "express";
import cors from "cors";
import {
  getFuelPrice,
  getAllFuelPrices,
  updateFuelPrice,
} from "./tools/fuel-prices";

const app: Express = express();
const PORT = 3001;

// Middleware: Allow requests from Rails (localhost:3000)
app.use(cors());

// Middleware: Parse JSON from request body
app.use(express.json());

// ============================================
// ENDPOINTS (Routes)
// ============================================

// 1. GET /health - Check if server is running
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 2. GET /fuel-price/:stationId - Get price for one station
app.get("/fuel-price/:stationId", async (req: Request, res: Response) => {
  try {
    const stationId = parseInt(req.params.stationId as string);

    if (isNaN(stationId)) {
      return res.status(400).json({ error: "Invalid station ID" });
    }

    const price = await getFuelPrice(stationId);

    if (!price) {
      return res.status(404).json({ error: "Station not found" });
    }

    res.json(price);
  } catch (error) {
    console.error("Error getting fuel price:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 3. GET /fuel-prices - Get ALL prices
app.get("/fuel-prices", async (req: Request, res: Response) => {
  try {
    const prices = await getAllFuelPrices();
    res.json({ prices, count: prices.length });
  } catch (error) {
    console.error("Error getting fuel prices:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// 4. POST /fuel-price/:stationId - Update price
app.post("/fuel-price/:stationId", async (req: Request, res: Response) => {
  try {
    const stationId = parseInt(req.params.stationId as string);
    const { price } = req.body;

    if (isNaN(stationId) || typeof price !== "number") {
      return res.status(400).json({ error: "Invalid input" });
    }

    const updated = await updateFuelPrice(stationId, price);

    if (!updated) {
      return res.status(404).json({ error: "Station not found" });
    }

    res.json(updated);
  } catch (error) {
    console.error("Error updating fuel price:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 - Route not found
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.path,
    method: req.method,
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`🚛 MCP Server running on http://localhost:${PORT}`);
  console.log(`📍 Endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/health`);
  console.log(`   GET  http://localhost:${PORT}/fuel-price/:stationId`);
  console.log(`   GET  http://localhost:${PORT}/fuel-prices`);
  console.log(`   POST http://localhost:${PORT}/fuel-price/:stationId`);
});