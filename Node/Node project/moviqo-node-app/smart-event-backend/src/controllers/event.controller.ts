import { Request, Response } from "express";
import { events } from "../data/event";


// GET all events
export const getAllEvents = (req: Request, res: Response) => {
  res.json(events);
};


// GET event by ID
export const getEventById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
 
  const event = events.find((e) => e.id === id);


  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }


  res.json(event);
};


// SEARCH events
export const searchEvents = (req: Request, res: Response) => {
  const keyword = String(req.query.q || "").toLowerCase();


  const result = events.filter(
    (event) =>
      event.name.toLowerCase().includes(keyword) ||
      event.category.toLowerCase().includes(keyword),
  );


  res.json(result);
};


