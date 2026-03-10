import { blogCreateRepo, deleteBlogRepo, getBlog, listBlogRepo } from "../repositories/blogRpo.js"

const addUpdateService = async (data) => {
    const { id, title, description, image } = data
    const blogData = {
        id, title, description, image
    }

    const manageBlog = await blogCreateRepo(blogData)
    console.log("--manageBlog", manageBlog);
    return { success: true, message: manageBlog }
}

const deleteBlogService = async (data) => {
    const id = data.id
    const deleteData = await deleteBlogRepo(id)
    return { success: true, message: "Blog deleted successfully", data: result }
}

const listBlogService = async (req, res) => {
    const result = await listBlogRepo()
    return { success: true, message: "Blog list get successfully", result }
}

const getBlogService = async (blog_id) => {
    // just pass the ID to the repo/query
    const result = await getBlog(blog_id);
    return result;
};
export { addUpdateService, deleteBlogService, listBlogService, getBlogService }