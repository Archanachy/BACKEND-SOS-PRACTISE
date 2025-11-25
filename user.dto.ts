import { UserSchema } from "../types/user.types";
import z from "zod";


export const CreateUserDTO= UserSchema.pick({
    id:true,
    username:true,
    email:true,
    name:true,
    age:true
})


export type CreateUserDTO =z.infer<typeof CreateUserDTO>;