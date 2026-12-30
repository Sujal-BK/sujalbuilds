import nextJest from "next/jest.js";

export default nextJest({ dir: "./" })({ coverageProvider: "v8" });
