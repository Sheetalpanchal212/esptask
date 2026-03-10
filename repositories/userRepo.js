import { user } from "../models/userModel.js"

const userFind = async (email) => {
    const result = await user.findOne({ where: {email} })
    return result
}

const userRegisterRepo = async (data) => {
    const result = await user.create(data)
    return result
}
export { userFind, userRegisterRepo };