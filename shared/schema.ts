import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(), // 'food', 'snack', 'game', 'band', 'gallery', 'letter'
  title: text("title").notNull(),
  description: text("description"),
  content: text("content"),
  imageUrl: text("image_url"),
  icon: text("icon"),
  funFact: text("fun_fact"),
  order: integer("order").default(0),
});

export const insertItemSchema = createInsertSchema(items).omit({ id: true });
export type InsertItem = z.infer<typeof insertItemSchema>;
export type Item = typeof items.$inferSelect;

export type ItemResponse = Item;
export type ItemsListResponse = Item[];
