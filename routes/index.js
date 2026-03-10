import express from "express"
const router = express.Router();
const app = express()
app.use("/api", router)
import multer from 'multer'
import { userLoginController, userRegisterController } from "../controllers/userController.js";
import { addUpdateBlogController, deleteBlogController, getBlogWithComment, listBlogController } from "../controllers/blogController.js";
import { commentController } from "../controllers/commentController.js";
// user routes
router.post("/user_registration", userRegisterController)
router.post("/user_login", userLoginController)

// blog routes

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, 'uploads/'); // Folder to save files
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // Unique filename
    }
  });
  const upload = multer({ storage: storage });
  

router.post("/manage_blog", upload.single("image"),addUpdateBlogController)
router.delete("/delete_blog",deleteBlogController )
router.get("/list_blog",listBlogController)
router.get("/get_blog/:blog_id",getBlogWithComment)


// comment blog
router.post ("/add_comment", commentController)

export default router