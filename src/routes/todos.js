import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { getAuth } from "@clerk/express";

const router = Router();
const prisma = new PrismaClient();

// 1. GET ALL TODOS FOR LOGGED-IN USER
router.get("/", async (req, res) => {
  const { userId } = getAuth(req);
  try {
    const todos = await prisma.todo.findMany({
      where: { userId: userId },
    });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch todos" });
  }
});

// 2. CREATE A NEW TODO
router.post("/", async (req, res) => {
  const { userId } = getAuth(req);
  const { title } = req.body;
  try {
    const newTodo = await prisma.todo.create({
      data: {
        title,
        userId,
        completed: false,
      },
    });
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: "Failed to create todo" });
  }
});

// 3. TOGGLE TODO COMPLETION STATUS (Fixes your Checkbox)
router.patch("/:id", async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  try {
    const updatedTodo = await prisma.todo.update({
      where: { id: id },
      data: { completed: completed },
    });
    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: "Failed to update todo" });
  }
});

// 4. DELETE A TODO (Fixes your Delete Button)
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.todo.delete({
      where: { id: id },
    });
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete todo" });
  }
});

export default router;