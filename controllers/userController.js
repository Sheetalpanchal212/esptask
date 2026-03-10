import { userLoginService, userRegisterService } from "../services/userService.js";

const userRegisterController = async (req, res) => {
    try {
        const result = await userRegisterService(req.body);
        return res.status(200).json(result);
    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({ success: false, message: "Registration failed" });
    }
}


const userLoginController = async(req,res)=>{
    try {
        const result = await userLoginService(req.body);
        return res.status(200).json(result);
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ success: false, message: "Login failed" });
    }
}


export { userRegisterController, userLoginController };

