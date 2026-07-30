import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "./prisma";


export async function requireAdmin() {

  const token =
    (await cookies()).get("token")?.value;


  if (!token) {
    throw new Error("Unauthorized");
  }



  const payload =
    jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as {
      id:number;
    };



  const user =
    await prisma.user.findUnique({
      where:{
        id:payload.id
      }
    });



  if(!user){
    throw new Error("User not found");
  }



  if(user.role !== "admin"){
    throw new Error("Forbidden");
  }



  return user;

}