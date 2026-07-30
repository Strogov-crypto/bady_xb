import { NextResponse } from "next/server";
import { prisma } from "../../../prisma/lib/prisma";


export async function GET() {

  try {

    const news = await prisma.news.findMany({

      orderBy:{
        createdAt:"desc"
      }

    });


    return NextResponse.json(news);


  } catch(error){

    console.error(error);

    return NextResponse.json(
      {
        error:"Ошибка загрузки новостей"
      },
      {
        status:500
      }
    );

  }

}