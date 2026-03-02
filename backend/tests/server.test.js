const request = require("supertest");
const app = require("../src/server");

describe("Health Check", () => {
  it("should return 200", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toEqual(200);
  });
});
