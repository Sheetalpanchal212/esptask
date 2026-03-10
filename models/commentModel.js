import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import { blog } from "./blogModel.js";

const comment = sequelize.define("comment", {
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "users", // table name for users
            key: "id"
        }
    },
    blog_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "blogs", // table name for blogs
            key: "id"
        }
    },
    comment: {
        type: DataTypes.STRING,
        allowNull: false
    }
})

comment.belongsTo(blog, { foreignKey: "blog_id" });
blog.hasMany(comment, { foreignKey: "blog_id" });

export { comment }