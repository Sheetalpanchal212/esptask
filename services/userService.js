import { userFind, userRegisterRepo } from "../repositories/userRepo.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const userRegisterService = async (data) => {
    const { user_name, email, password, country } = data
    const checkExist = await userFind(email)
    if (checkExist) {
        // return "Email already exist" 
        return {
            "success": false,
            "message": "Email already exist."
        }
    }
    const hashedPassword = await bcrypt.hash(password, 10)

    const result = await userRegisterRepo({
        user_name: user_name,
        email: email,
        password: hashedPassword,
        country: country
    })

    // return  "User registered successfully"
    return {
        "success": true,
        "message": "User registered successfully."
    }
}

// Log in with email and password

const userLoginService = async (data) => {
    const { email, password } = data
    const user = await userFind(email)
    if (!user) {
        // return "User not found" 
        return {
            "success": false,
            "message": "User not found."
        }
    }
    const userData = await bcrypt.compare(password, user.password)
    if (!userData) {
        // return  "Password incorrect"
        return {
            "success": false,
            "message": "Password incorrect."
        }
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },  // payload
        process.env.JWT_SECRET,              // secret from env
        { expiresIn: "1h" }                  // token expires in 1 hour
    );

    // return  "User logged in successfully."
    return {
        "success": true,
        "message": "User logged in successfully."
    }
}
export { userRegisterService, userLoginService }