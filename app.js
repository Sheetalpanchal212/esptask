import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import sequelize from "./db.js";
import router from "./routes/index.js";
dotenv.config();

const app = express()
// const router = express.Router()
app.use(express.json())
app.use(cors())
app.use("/api", router)

try {
    sequelize.authenticate()
    console.log("Database connected")
    sequelize.sync()
    console.log("Tables synced");
} catch (error) {
    console.log("error", error);

}

const port = process.env.PORT || 8000

app.listen(port, () => {
    console.log(`server is up on ${port}`);

})
