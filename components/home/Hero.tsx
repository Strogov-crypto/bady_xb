"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import {
  ArrowRight,
  Copy,
  Check,
  Users,
  Server,
  Wifi,
  Gamepad2,
  Sparkles
} from "lucide-react";

import { useEffect, useState } from "react";



export default function Hero() {


  const [online,setOnline] =
    useState<number | null>(null);


  const [copied,setCopied] =
    useState(false);


  const [status, setStatus] = useState<boolean | null>(null);
  const [settings,setSettings] = useState<any>(null);

  const ip =
    "florida.servop.ru";




  useEffect(()=>{


  async function loadStatus(){


  try{


  const res =
  await fetch("/api/server/status",{
  cache:"no-store"
  });


  const data =
  await res.json();



  setOnline(data.online);

  setStatus(data.onlineStatus);



  }catch{


  setOnline(0);

  setStatus(false);


  }


  }





  async function loadSettings(){


  try{


  const res =
  await fetch("/api/settings",{
  cache:"no-store"
  });


  const data =
  await res.json();



  setSettings(data);



  }catch{


  console.log(
  "Settings load error"
  );


  }


  }





  loadStatus();

  loadSettings();



  const timer =
  setInterval(
  loadStatus,
  30000
  );



  return ()=>clearInterval(timer);



  },[]);




  function copyIP(){

    navigator.clipboard.writeText(ip);

    setCopied(true);


    setTimeout(
      ()=>setCopied(false),
      2000
    );

  }






  return (

<section
className="
relative
min-h-screen
overflow-hidden
flex
items-center
"
>



{/* BACKGROUND */}


<div
className="
absolute
inset-0
"
>


<motion.img

src="/gallery/spawn.webp"

animate={{
scale:[1,1.08,1]
}}

transition={{
duration:20,
repeat:Infinity
}}

className="
h-full
w-full
object-cover
"

/>



<div
className="
absolute
inset-0
bg-gradient-to-b
from-black/20
via-black/70
to-[#050505]
"
/>



<div
className="
absolute
left-1/2
top-1/3
h-[600px]
w-[600px]
-translate-x-1/2
rounded-full
bg-green-500/20
blur-[180px]
"
/>



</div>





{/* CONTENT */}


<div
className="
relative
z-10
mx-auto
max-w-7xl
px-6
pt-24
"
>


<motion.div

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.8
}}

>


<h1
className="
text-7xl
font-black
tracking-tighter
md:text-[150px]
leading-none
"
>


<span className="primary-text-gradient">
  {settings?.projectName ?? "FLORIDA"}
</span>


</h1>





<p
className="
mt-8
max-w-2xl
text-xl
text-zinc-300
md:text-2xl
"
>

{settings?.description ??
"Приватный Minecraft сервер нового поколения, где каждый игрок создаёт свою историю."}


</p>






<p
className="
mt-4
text-lg
font-semibold
text-green-400
"
>

Создавай.
Развивайся.
Побеждай.

</p>



</motion.div>






{/* BUTTONS */}



<div
className="
mt-10
flex
flex-wrap
gap-5
"
>



<Link

href="/buy"

className="
group
flex
items-center
gap-3
rounded-2xl
bg-green-400
px-8
py-4
font-black
text-black
transition
hover:scale-105
hover:bg-green-300
"
>

Купить доступ


<ArrowRight
className="
transition
group-hover:translate-x-1
"
/>


</Link>





<a

href="https://discord.gg/bdDuX6HAUK"

target="_blank"

className="
flex
items-center
gap-3
rounded-2xl
border
border-white/20
bg-black/40
px-8
py-4
font-bold
backdrop-blur-xl
transition
hover:border-[#5865F2]
hover:bg-[#5865F2]
"
>

Discord

<Gamepad2/>

</a>




</div>








{/* SERVER HUD */}



<motion.div

initial={{
opacity:0,
y:40
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:.3
}}

className="
mt-16
grid
gap-5
md:grid-cols-3
max-w-5xl
"
>





<div
className="
rounded-3xl
border
border-white/10
bg-black/50
p-6
backdrop-blur-xl
"
>


<div
className="
flex
items-center
gap-3
text-zinc-400
"
>

<Server
className="text-green-400"
/>

Сервер

</div>



<div
className="
mt-5
flex
items-center
gap-4
"
>

<span
className="
text-xl
font-bold
"
>
{ip}
</span>


<button
onClick={copyIP}
className="
rounded-xl
bg-white/10
p-2
hover:bg-white/20
transition
"
>
{
copied
?
<Check size={16}/>
:
<Copy size={16}/>
}
</button>

</div>




</div>









<div
className="
rounded-3xl
border
border-white/10
bg-black/50
p-6
backdrop-blur-xl
"
>


<div
className="
flex
items-center
gap-3
text-zinc-400
"
>

<Users
className="text-green-400"
/>

Онлайн

</div>



<div
className="
mt-5
text-5xl
font-black
text-green-400
"
>

{
online ?? "..."
}

/50


</div>


</div>








<div
className="
rounded-3xl
border
border-green-400/20
bg-green-400/10
p-6
backdrop-blur-xl
"
>


<div
className="
flex
items-center
gap-3
text-zinc-300
"
>

<Wifi
className="text-green-400"
/>


Статус


</div>



<h2

className={`
mt-5
text-2xl
font-black

${
status
?
"text-green-400"
:
"text-red-400"
}

`}

>

{
status === null

?

"Проверка..."

:

status

?

"🟢 ONLINE"

:

"🔴 OFFLINE"

}

</h2>



<p
className="
mt-2
text-zinc-400
"
>

Minecraft 1.21.1

</p>



</div>





</motion.div>






</div>





</section>


  );

}