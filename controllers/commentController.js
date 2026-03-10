import { commentService } from "../services/commentService.js";

const commentController = async (req, res) => {
    try {
        const result = await commentService(req.body);
        return res.status(200).json(result);
    } catch (error) {
        console.error("error:", error);
        return res.status(500).json({ success: false, message: "error" });
    }
}

export {commentController}