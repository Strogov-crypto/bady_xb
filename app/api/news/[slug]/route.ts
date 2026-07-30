import { NextResponse } from "next/server";
import { prisma } from "../../../../prisma/lib/prisma";


export async function GET(
req:Request,
context:{
 params:{
  slug:string
 }
}
){

const post =
await prisma.news.findUnique({

where:{
 slug:context.params.slug
}

});


if(!post){

return NextResponse.json(
{
error:"Not found"
},
{
status:404
}
);

}


return NextResponse.json(post);

}