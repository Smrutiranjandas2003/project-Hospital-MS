import express from "express";
import {
  createAppointmentController,
  deleteAppointmentController,
  getAllAppointmentController,
  updateAppointmentController,
} from "../controller/appointmentController.js";
import { adminTokenAuth, patientTokenAuth } from "../middleware/auth.js";

const router = express.Router();

router.post(
  "/create-appointment",
  patientTokenAuth,
  createAppointmentController
);

router.get("/get-all-appiontment", adminTokenAuth, getAllAppointmentController);

router.delete(
  "/delete-appointment/:id",
  adminTokenAuth,
  deleteAppointmentController
);

router.put(
  "/update-status-appointment/:id",
  adminTokenAuth,
  updateAppointmentController
);
export default router;
