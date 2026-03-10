import { addUpdateService, deleteBlogService, getBlogService, listBlogService } from "../services/blogService.js";
import { userLoginService, userRegisterService } from "../services/userService.js";

const addUpdateBlogController = async (req, res) => {
    try {
        const data = req.body
        if (req.file) {
            data.image = req.file.filename; // Save filename to DB
        }
        const result = await addUpdateService(req.body);

        return res.status(200).json(result);
    } catch (error) {
        console.error("error:", error);
        return res.status(500).json({ success: false, message: "error" });
    }
}


const deleteBlogController = async (req, res) => {
    try {
        const result = await deleteBlogService(req.body);
        return res.status(200).json(result);
    } catch (error) {
        console.error("error:", error);
        return res.status(500).json({ success: false, message: "error" });
    }
}

const listBlogController = async (req, res) => {
    try {
        const result = await listBlogService(req.body);
        return res.status(200).json(result);
    } catch (error) {
        console.error("error:", error);
        return res.status(500).json({ success: false, message: "error" });
    }
}

const getBlogWithComment = async (req, res) => {
    try {
        const result = await getBlogService(req.params.blog_id);
        return res.status(200).json(result);
    } catch (error) {
        console.error("error:", error);
        return res.status(500).json({ success: false, message: "error" });
    }
}



export { addUpdateBlogController, deleteBlogController, listBlogController, getBlogWithComment };

