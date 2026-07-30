import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../../../prisma/lib/prisma";


export async function POST(req:Request){

const {
 email,
 password
}=await req.json();



const user = await prisma.user.findUnique({

where:{
 email
}

});


if(!user){

return NextResponse.json(
{
error:"Неверный email или пароль"
},
{
status:401
}
);

}



const valid =
await bcrypt.compare(
password,
user.password
);



if(!valid){

return NextResponse.json(
{
error:"Неверный email или пароль"
},
{
status:401
}
);

}



const token = jwt.sign(

{
id:user.id,
role:user.role
},

process.env.JWT_SECRET!,

{
expiresIn:"7d"
}

);



const response = NextResponse.json({
  success: true,
  user: {
    id: user.id,
    username: user.username,
    role: user.role,
    access: user.access || "none",
  },
});

response.cookies.set("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 24 * 7,
});

return response;


}