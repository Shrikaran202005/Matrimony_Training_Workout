import express from "express";
import type { Request, Response } from "express";


const app = express();


app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Express Server");
});


app.listen(3000, () => {
  console.log("Express server is running- http://localhost:3000");
});
