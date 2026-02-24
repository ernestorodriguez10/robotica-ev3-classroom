import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Practices table - stores all robotics practices
 */
export const practices = mysqlTable("practices", {
  id: int("id").autoincrement().primaryKey(),
  courseYear: mysqlEnum("courseYear", ["1eso", "2eso", "3eso"]).notNull(),
  practiceNumber: varchar("practiceNumber", { length: 10 }).notNull(), // e.g., "1.1", "2.15"
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  block: varchar("block", { length: 100 }).notNull(), // e.g., "Programació Seqüencial"
  difficulty: mysqlEnum("difficulty", ["fàcil", "mitjana", "difícil"]).notNull(),
  objectives: text("objectives"), // JSON array of objectives
  evaluationCriteria: text("evaluationCriteria"),
  extensionContent: text("extensionContent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Practice = typeof practices.$inferSelect;
export type InsertPractice = typeof practices.$inferInsert;

/**
 * Files table - stores uploaded practice materials
 */
export const files = mysqlTable("files", {
  id: int("id").autoincrement().primaryKey(),
  practiceId: int("practiceId").notNull(),
  fileName: varchar("fileName", { length: 255 }).notNull(),
  fileType: varchar("fileType", { length: 50 }).notNull(), // e.g., "pdf", "ev3", "zip"
  fileKey: varchar("fileKey", { length: 500 }).notNull(), // S3 key
  fileUrl: text("fileUrl").notNull(), // S3 public URL
  fileSize: int("fileSize"), // in bytes
  uploadedBy: int("uploadedBy").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type File = typeof files.$inferSelect;
export type InsertFile = typeof files.$inferInsert;

/**
 * Student submissions - tracks practice submissions and grades
 */
export const submissions = mysqlTable("submissions", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  practiceId: int("practiceId").notNull(),
  submissionDate: timestamp("submissionDate").defaultNow().notNull(),
  assemblyGrade: int("assemblyGrade"), // 0-4
  programmingGrade: int("programmingGrade"), // 0-4
  criteriaGrade: int("criteriaGrade"), // 0-4
  extensionGrade: int("extensionGrade"), // 0-4
  finalGrade: int("finalGrade"), // calculated average
  comments: text("comments"),
  submissionFileUrl: text("submissionFileUrl"), // Link to student's submitted file
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Submission = typeof submissions.$inferSelect;
export type InsertSubmission = typeof submissions.$inferInsert;

/**
 * Downloads log - tracks file downloads for analytics
 */
export const downloads = mysqlTable("downloads", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  fileId: int("fileId").notNull(),
  downloadedAt: timestamp("downloadedAt").defaultNow().notNull(),
});

export type Download = typeof downloads.$inferSelect;
export type InsertDownload = typeof downloads.$inferInsert;