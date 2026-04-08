import express, { Application, Request, Response } from "express";
const app: Application = express();
/**
 * Middleware to parse JSON bodies
 */
app.use(express.json());
/**
 * Route for the root path
 */

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server is running!");
});

app.get("/api/data", (req: Request, res: Response) => {
  res.json({ message: "This is some data from the server!", success: true });
});

app.post("/api/user", (req: Request, res: Response) => {
  const { name, email } = req.body;
  res.json({
    message: "user created successfully!",
    user: { name, email },
  });
});
export default app;
