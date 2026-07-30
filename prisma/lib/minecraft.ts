import { Rcon } from "rcon-client";


export async function addWhitelist(username:string){

  const rcon = await Rcon.connect({

    host: process.env.MC_HOST!,

    port: Number(process.env.MC_RCON_PORT),

    password: process.env.MC_RCON_PASSWORD!

  });


  await rcon.send(
    `cwhitelist add name ${username}`
  );


  await rcon.end();


}