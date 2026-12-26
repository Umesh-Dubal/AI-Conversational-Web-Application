import express from "express";
import Thread from "../models/thread.js";
import getOpenAPIResponse from "../utils/openai.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware);

router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadId: "xyz",
            userId: req.userId,
            title: "Testing new thread2"
        });

        const response = await thread.save();

        return res.send(response);

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            error: "failed to connect database"
        });
    }
});


router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread
        .find({ userId: req.userId })
        .sort({ updatedAt: -1 });

        return res.json(threads);

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            error: "failed to fetch threads"
        });
    }
});


router.get("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;

    try {
        const thread = await Thread.findOne({
            threadId,
            userId: req.userId
        });

        if (!thread) {
            return res.status(404).json({
                error: "Thread not found"
            });
        }

        return res.json(thread.messages);

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            error: "failed to fetch chat"
        });
    }
});


router.delete("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;

    try {
        const deletedThread = await Thread.findOneAndDelete({
            threadId,
            userId: req.userId
        });

        if (!deletedThread) {
            return res.status(404).json({
                error: "Thread not found"
            });
        }

        return res.status(200).json({
            success: "thread deleted successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            error: "failed to delete chat"
        });
    }
});


router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({
            error: "chat not found"
        });
    }

    try {
        let threadid = await Thread.findOne({
            threadId,
            userId: req.userId
        });

        if (!threadid) {

            threadid = new Thread({
                threadId,
                userId: req.userId,
                title: message,
                messages: [
                    {
                        role: "user",
                        content: message
                    }
                ]
            });
        } else {

            threadid.messages.push({
                role: "user",
                content: message
            });

        }

        // Get response from Groq
        const assistantreply = await getOpenAPIResponse(message);

        // Save assistant response
        threadid.messages.push({
            role: "assistant",
            content: assistantreply
        });

        threadid.updatedAt = new Date();

        // Save thread
        await threadid.save();

        return res.json({
            assistantreply
        });

    } catch (err) {

        console.error("Chat Error:", err);

        return res.status(500).json({
            error: err.message || "Something went wrong"
        });
    }
});


export default router;