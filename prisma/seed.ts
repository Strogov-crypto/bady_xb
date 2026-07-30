import { prisma } from "../prisma/lib/prisma";


async function main(){

  const settings = await prisma.siteSettings.findFirst();


  if(!settings){

    await prisma.siteSettings.create({

      data:{
        projectName:"FLORIDA",
        description:"Игровой Minecraft проект нового поколения",
      }

    });

  }


  console.log("Seed completed");

}


main()
.then(()=>process.exit())
.catch((e)=>{
 console.error(e);
 process.exit(1);
});