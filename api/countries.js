// Vercel serverless function: GET /api/countries
// The REST Countries key lives in the REST_COUNTRIES_KEY environment variable,
// so it never reaches the browser.
import process from "node:process";
import { countriesResponse } from "../server/countries.js";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { status, headers, body } = await countriesResponse(process.env.REST_COUNTRIES_KEY);
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  res.status(status).send(body);
}
