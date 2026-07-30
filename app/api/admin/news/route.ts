import { NextResponse } from "next/server";
import { prisma } from "../../../../prisma/lib/prisma";
import { requireAdmin } from "../../../../prisma/lib/auth";


// генерация slug из заголовка

function createSlug(text: string) {

  return text
    .toLowerCase()
    .replace(/[^a-zа-я0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "");

}




// получить новости

export async function GET() {

  try {

    const news =
      await prisma.news.findMany({

        orderBy:{
          createdAt:"desc"
        }

      });


    return NextResponse.json(news);


  } catch(error) {


    console.error(error);


    return NextResponse.json(
      {
        error:"Ошибка получения новостей"
      },
      {
        status:500
      }
    );


  }

}








// создать новость

export async function POST(
  req:Request
) {


  try {


    await requireAdmin();



    const body =
      await req.json();



    if(
      !body.title ||
      !body.content
    ){

      return NextResponse.json(
        {
          error:"Заполните обязательные поля"
        },
        {
          status:400
        }
      );

    }



    let slug = createSlug(
      body.slug || body.title
    );



    // если вдруг одинаковый заголовок

    const exists =
      await prisma.news.findUnique({

        where:{
          slug
        }

      });



    if(exists){

      slug += "-" + Date.now();

    }




    const news =
      await prisma.news.create({

        data:{


          title:
            body.title,


          slug,


          excerpt:
            body.excerpt || "",


          content:
            body.content,


          image:
            body.image || null


        }

      });




    return NextResponse.json(news);



  } catch(error:any) {


    console.error(
      "CREATE NEWS ERROR:",
      error
    );



    return NextResponse.json(
      {
        error:error.message || "Ошибка создания новости"
      },
      {
        status:500
      }
    );


  }

}









// удалить новость

export async function DELETE(
  req:Request
) {


  try {


    await requireAdmin();



    const {id} =
      await req.json();



    await prisma.news.delete({

      where:{
        id
      }

    });



    return NextResponse.json({

      success:true

    });



  } catch(error:any) {


    console.error(
      "DELETE NEWS ERROR:",
      error
    );



    return NextResponse.json(
      {
        error:error.message || "Ошибка удаления"
      },
      {
        status:500
      }
    );


  }

}