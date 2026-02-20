import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingActivities = await storage.getActivities();
  if (existingActivities.length === 0) {
    await storage.createActivity({
      title: "Encuentro Republicano en Barrio Obrero",
      description: "Conversamos con los correligionarios sobre la importancia de la fiscalización municipal. ¡Unidad y compromiso!",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      imageUrl: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop"
    });
    await storage.createActivity({
      title: "Reunión de Seccional",
      description: "Planificando el trabajo territorial. La marea roja está más fuerte que nunca.",
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop"
    });
  }

  const currentCount = await storage.getSupportersCount();
  if (currentCount === 0) {
    await storage.createSupporter({
      name: "Ramón Benítez",
      neighborhood: "Sajonia",
      phone: "0981123456",
      message: "¡Firme con la Lista!"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed initial data
  await seedDatabase();

  app.post(api.supporters.create.path, async (req, res) => {
    try {
      const input = api.supporters.create.input.parse(req.body);
      const supporter = await storage.createSupporter(input);
      res.status(201).json(supporter);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path[0]?.toString(),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.supporters.count.path, async (req, res) => {
    try {
      const count = await storage.getSupportersCount();
      res.json({ count });
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.activities.list.path, async (req, res) => {
    try {
      const activities = await storage.getActivities();
      // Sort by date descending
      activities.sort((a, b) => b.date.getTime() - a.date.getTime());
      res.json(activities);
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post(api.activities.create.path, async (req, res) => {
    try {
      // For date we need coercion if it comes as string
      const bodySchema = api.activities.create.input.extend({
        date: z.coerce.date()
      });
      const input = bodySchema.parse(req.body);
      const activity = await storage.createActivity(input);
      res.status(201).json(activity);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path[0]?.toString(),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}