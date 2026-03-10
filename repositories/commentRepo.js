import { comment } from "../models/commentModel.js"

const createCommentRepo = async (data) => {
    const result = await comment.create(data)
    return result
}

export { createCommentRepo }