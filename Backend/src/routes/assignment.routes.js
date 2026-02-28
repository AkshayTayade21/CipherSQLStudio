import express from 'express';
import { getAssignments,getAssignmentById,executeQuery, getSampleData, getHint } from '../controllers/assignment.controller.js';

const router = express.Router();

router.get("/", getAssignments);
router.post("/execute", executeQuery);
router.get('/sample-data',getSampleData);
router.get("/:id", getAssignmentById);
router.post('/hint',getHint);


export default router;