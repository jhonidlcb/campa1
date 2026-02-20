import {
  supporters,
  activities,
  type InsertSupporter,
  type Supporter,
  type InsertActivity,
  type Activity,
} from "@shared/schema";
import { db } from "./db";
import { count } from "drizzle-orm";

export interface IStorage {
  createSupporter(supporter: InsertSupporter): Promise<Supporter>;
  getSupportersCount(): Promise<number>;
  
  createActivity(activity: InsertActivity): Promise<Activity>;
  getActivities(): Promise<Activity[]>;
}

export class DatabaseStorage implements IStorage {
  async createSupporter(supporter: InsertSupporter): Promise<Supporter> {
    const [newSupporter] = await db.insert(supporters).values(supporter).returning();
    return newSupporter;
  }

  async getSupportersCount(): Promise<number> {
    const [result] = await db.select({ value: count() }).from(supporters);
    return result.value;
  }

  async createActivity(activity: InsertActivity): Promise<Activity> {
    const [newActivity] = await db.insert(activities).values(activity).returning();
    return newActivity;
  }

  async getActivities(): Promise<Activity[]> {
    return await db.select().from(activities);
  }
}

export const storage = new DatabaseStorage();