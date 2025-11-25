import z from 'zod';


export const UserSchema = z.object({
    id:z.string().min(1,{message:"ID is required"}),
    username:z.string().min(1,{message:"username is required"}),
    email:z.email().min(1,{message:"username is required"}),
    name:z.string().min(1,{message:"Name  is required"}),
    age:z.string().min(1,{message:"age is required"}),




})

export type User = z.infer<typeof UserSchema>;