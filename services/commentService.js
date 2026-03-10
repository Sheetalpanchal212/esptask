import { createCommentRepo } from "../repositories/commentRepo.js";

const commentService = async (data) => {
    if (!data.user_id || !data.blog_id) {
        return { success: false, message: "blog_id and user_id required" }
    }
    const result = await createCommentRepo(data)
    return result
}

const getCommentsService = async (blogId) => {
    const comments = await Comment.findAll({
        where: { blogId },
        order: [["createdAt", "DESC"]]
    });
    return comments;
};

export { commentService }