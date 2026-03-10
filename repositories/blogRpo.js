import { blog } from "../models/blogModel.js"
import { comment } from "../models/commentModel.js";

const blogCreateRepo = async (data) => {
    console.log("data", data);

    if (data.id) {
        const result = await blog.update(data, { where: { id: data.id } })
        return "blog updated"
    } else {
        const result = await blog.create(data)
        // return result
        return "blog created"
    }

}


const deleteBlogRepo = async (id) => {
    const result = await blog.update({ deletedAt: 0 }, { where: { id: id } })
    return result
}

const listBlogRepo = async () => {
    const result = await blog.findAll({ where: { deletedAt: null } })
    return result
}


const getBlog = async (blog_id) => {
    const result = await blog.findOne({
        where: { id: blog_id },
        include: [
            {
                model: comment,
                attributes: ["user_id", "comment", "createdAt"],
            }
        ]
    });

    return result;
};

export { blogCreateRepo, deleteBlogRepo, listBlogRepo, getBlog }