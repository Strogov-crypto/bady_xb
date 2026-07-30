import { NextResponse } from "next/server";
import { status } from "minecraft-server-util";


export async function GET() {

  try {

    const server = await status(
      "florida.servop.ru",
      25565,
      {
        timeout: 3000
      }
    );


    const motd = server.motd.clean;


    const isOffline =
      motd
        ?.toLowerCase()
        .includes("сервер недоступен");


    return NextResponse.json({

      online: isOffline ? 0 : server.players.online,

      maxPlayers: server.players.max,

      version: server.version.name,

      motd,


      onlineStatus: !isOffline,

    });


  } catch (error) {


    console.log("Minecraft offline:", error);


    return NextResponse.json({

      online: 0,

      maxPlayers: 0,

      version: null,

      motd: null,

      onlineStatus: false,

    });

  }

}