import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const blog = sequelize.define("blog", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    image: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true
    },
    deletedAt: {
        type: DataTypes.INTEGER,
        allowNull: true
    }
})
export { blog }