const express = require("express");
const router = express.Router();

const electionController = require("../controllers/electionController");
const authMiddleware = require("../middlewares/authMiddleware");

// ==============================
// Public Routes
// ==============================

// Get all elections
router.get("/", electionController.getElections);

// Get election by ID
router.get("/:id", electionController.getElectionById);

// ==============================
// Protected Routes
// ==============================

// Create a new election (Admin)
router.post(
    "/create",
    authMiddleware,
    electionController.createElection
);

// Vote in an election
router.post(
    "/:id/vote",
    authMiddleware,
    electionController.voteInElection
);

module.exports = router;
