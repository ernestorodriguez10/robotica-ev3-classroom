import { describe, it, expect, beforeAll, afterAll } from "vitest";
import {
  getPracticesByCourse,
  getPracticeById,
  createPractice,
  getFilesByPractice,
  getStudentSubmissions,
  upsertSubmission,
  getDownloadStats,
} from "./practices.db";
import { getDb } from "./db";

describe("Practices Database Functions", () => {
  let practiceId: number;
  let userId: number = 1; // Mock user ID

  beforeAll(async () => {
    // Create a test practice
    const result = await createPractice({
      courseYear: "1eso",
      practiceNumber: "1.1",
      title: "Test Practice",
      description: "Test Description",
      block: "Test Block",
      difficulty: "fàcil",
      objectives: JSON.stringify(["Objective 1", "Objective 2"]),
      evaluationCriteria: "Test Criteria",
      extensionContent: "Test Extension",
    });

    if (result) {
      practiceId = result.insertId as number;
    }
  });

  afterAll(async () => {
    // Cleanup: delete test practice
    const db = await getDb();
    if (db && practiceId) {
      // Note: In production, use proper deletion with drizzle-orm
      console.log("Test practice created with ID:", practiceId);
    }
  });

  it("should get practices by course", async () => {
    const practices = await getPracticesByCourse("1eso");
    expect(Array.isArray(practices)).toBe(true);
    expect(practices.length).toBeGreaterThan(0);
  });

  it("should get a practice by ID", async () => {
    if (!practiceId) return;
    const practice = await getPracticeById(practiceId);
    expect(practice).toBeDefined();
    expect(practice?.title).toBe("Test Practice");
  });

  it("should get files for a practice", async () => {
    if (!practiceId) return;
    const files = await getFilesByPractice(practiceId);
    expect(Array.isArray(files)).toBe(true);
  });

  it("should get student submissions", async () => {
    const submissions = await getStudentSubmissions(userId);
    expect(Array.isArray(submissions)).toBe(true);
  });

  it("should upsert a submission", async () => {
    if (!practiceId) return;
    
    await upsertSubmission({
      studentId: userId,
      practiceId,
      assemblyGrade: 3,
      programmingGrade: 3,
      criteriaGrade: 3,
      extensionGrade: 2,
      comments: "Good work",
    });

    const submissions = await getStudentSubmissions(userId);
    expect(submissions.length).toBeGreaterThan(0);
  });

  it("should get download statistics", async () => {
    const stats = await getDownloadStats(1);
    expect(typeof stats).toBe("number");
    expect(stats).toBeGreaterThanOrEqual(0);
  });
});
