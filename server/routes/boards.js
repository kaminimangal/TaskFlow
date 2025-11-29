const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth"); // Import the Guard
const Board = require("../models/Board");
const User = require("../models/User");

// @route   GET /api/boards
// @desc    Get all boards for the LOGGED IN user
router.get("/", auth, async (req, res) => {
  try {
    // Find boards where user matches the ID in the token
    const boards = await Board.find({ user: req.user.id }).sort({ date: -1 });
    res.json(boards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   POST /api/boards
// @desc    Create a new board
router.post("/", auth, async (req, res) => {
  try {
    const newBoard = new Board({
      title: req.body.title,
      user: req.user.id, // We get this ID from the token!
    });

    const board = await newBoard.save();
    res.json(board);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   GET /api/boards/:id
// @desc    Get a specific board by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);

    // 1. Check if board exists
    if (!board) {
      return res.status(404).json({ msg: "Board not found" });
    }

    // 2. Security Check: Does this board belong to the logged-in user?
    if (board.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    res.json(board);
  } catch (err) {
    console.error(err.message);
    if (err.kind === "ObjectId") {
      return res.status(404).json({ msg: "Board not found" });
    }
    res.status(500).send("Server Error");
  }
});

// @route   POST /api/boards/:id/lists
// @desc    Add a List to a Board
router.post("/:id/lists", auth, async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ msg: "Board Not Found" });
    if (board.user.toString() !== req.user.id)
      return res.status(401).json({ msg: "Unathorized" });

    //push new list to the array
    board.lists.push({ title: req.body.title, cards: [] });
    await board.save();
    res.json(board);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// @route   POST /api/boards/:id/lists/:listId/cards
// @desc    Add a Card to a specific List
router.post("/:id/lists/:listId/cards", auth, async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ msg: "Board not found" });
    if (board.user.toString() !== req.user.id)
      return res.status(401).json({ msg: "Unauthorized" });
    // Find the specific list
    const listIndex = board.lists.findIndex(
      (l) => l._id.toString() === req.params.listId
    );
    if (listIndex === -1)
      return res.status(404).json({ msg: "List not found" });

    // Push card to that list
    board.lists[listIndex].cards.push({ title: req.body.title });
    await board.save();
    res.json(board);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});
module.exports = router;
