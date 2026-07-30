import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "../../../components/layout/Navbar";
import {
  ArrowLeft,
  CalendarDays,
  Sparkles
} from "lucide-react";
import AnimatedArticle from "../../../components/ui/AnimatedArticle";
import { prisma } from "../../../prisma/lib/prisma";



export default async function NewsPost({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {



  const { slug } = await params;



  const decodedSlug = decodeURIComponent(slug);



  const post = await prisma.news.findUnique({
    where: {
      slug: decodedSlug
    }
  });



  if (!post) {

    notFound();

  }





  return (

<main
className="
relative
min-h-screen
overflow-hidden
bg-[#050505]
text-white
"
>


<Navbar />





<div
className="
absolute
left-1/2
top-20
h-[500px]
w-[500px]
-translate-x-1/2
rounded-full
bg-green-500/20
blur-[160px]
"
/>







<section
className="
relative
z-10
mx-auto
max-w-5xl
px-6
pt-32
pb-20
"
>





<Link
href="/news"
className="
inline-flex
items-center
gap-2
rounded-xl
border
border-white/10
bg-white/5
px-4
py-2
text-zinc-400
transition
hover:text-green-400
hover:border-green-400/30
"
>

<ArrowLeft size={18}/>

Все новости

</Link>








<AnimatedArticle>





<div
className="
mt-8
flex
items-center
gap-2
text-sm
font-semibold
text-green-400
"
>

<CalendarDays size={17}/>



{
new Date(
post.createdAt
).toLocaleDateString(
"ru-RU",
{
day:"2-digit",
month:"long",
year:"numeric"
}
)
}


</div>








<h1
className="
mt-6
text-4xl
font-black
leading-tight
md:text-6xl
"
>

{post.title}

</h1>








<div
className="
mt-6
flex
items-center
gap-2
text-zinc-400
"
>

<Sparkles size={16}/>

FLORIDA UPDATE

</div>








<div
className="
my-10
h-px
bg-white/10
"
/>








{
post.image && (

<img
src={post.image}
alt={post.title}
className="
mb-10
w-full
rounded-3xl
border
border-white/10
"
/>

)
}








<p
className="
whitespace-pre-line
text-lg
leading-relaxed
text-zinc-300
"
>

{post.content}

</p>







</AnimatedArticle>







</section>



</main>

  );

}