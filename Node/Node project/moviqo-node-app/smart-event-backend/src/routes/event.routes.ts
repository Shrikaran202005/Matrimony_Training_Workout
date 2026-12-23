import { Router } from "express";
import {
  getAllEvents,
  getEventById,
  searchEvents,
} from "../controllers/event.controller";


const router = Router();


// GET all events
router.get("/", getAllEvents);//http://localhost:portno/api/events/


// GET event by id
router.get("/:id", getEventById);//http://localhost:portno/api/events/1


// SEARCH events
router.get("/search/query", searchEvents);//http://localhost:portno/api/events/search/query


export default router;
