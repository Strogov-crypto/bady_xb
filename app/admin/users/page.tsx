"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "../../../components/layout/Navbar";

import {
    ArrowLeft,
    Search,
    Users,
    Shield,
    Ban,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

export default function UsersPage() {

    const [users,setUsers] = useState<any[]>([]);
    const [search,setSearch] = useState("");

    const [page,setPage] = useState(1);
    const [pages,setPages] = useState(1);

    const loadUsers = async()=>{

        const res = await fetch(
            `/api/admin/users?page=${page}&search=${search}`
        );

        const data = await res.json();

        setUsers(data.users);
        setPages(data.pages);

    }

    useEffect(()=>{

        loadUsers();

    },[page,search]);

    return(

<main className="min-h-screen bg-[#050505] text-white">

<Navbar/>

<section className="mx-auto max-w-7xl px-6 pt-32 pb-20">

<Link
href="/admin"
className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition"
>

<ArrowLeft size={18}/>

Назад

</Link>


<div className="mt-10 flex items-center justify-between">

<div>

<h1 className="text-5xl font-black">

Пользователи

</h1>

<p className="mt-2 text-zinc-400">

Управление аккаунтами игроков

</p>

</div>

<div className="rounded-2xl bg-green-500/20 px-5 py-3">

<Users className="text-green-400"/>

</div>

</div>

<div className="mt-10 relative">

<Search
size={20}
className="absolute left-4 top-4 text-zinc-500"
/>

<input
value={search}
onChange={(e)=>{

setPage(1);

setSearch(e.target.value);

}}
placeholder="Поиск пользователя..."
className="w-full rounded-2xl border border-white/10 bg-white/5 py-4 pl-12 pr-5 outline-none focus:border-green-400"
/>

</div>

<div className="mt-8 overflow-hidden rounded-3xl border border-white/10">

<table className="w-full">

<thead className="bg-white/5">

<tr>

<th className="p-5 text-left">

Ник

</th>

<th className="text-left">

Email

</th>

<th>

Роль

</th>

<th>

Статус

</th>

<th>

Дата

</th>

<th>

</th>

</tr>

</thead>

<tbody>

{

users.map((user)=>{

return(

<tr
key={user.id}
className="border-t border-white/5 hover:bg-white/5 transition"
>

<td className="p-5 font-semibold">

{user.username}

</td>

<td>

{user.email}

</td>

<td>

<span className="rounded-full bg-green-500/20 px-3 py-1 text-green-400">

{user.role}

</span>

</td>

<td>

{

user.blocked ?

<span className="inline-flex items-center gap-2 text-red-400">

<Ban size={16}/>

Заблокирован

</span>

:

<span className="inline-flex items-center gap-2 text-green-400">

<Shield size={16}/>

Активен

</span>

}

</td>

<td>

{

new Date(user.createdAt).toLocaleDateString()

}

</td>

<td>

<Link

href={`/admin/users/${user.id}`}

className="rounded-xl bg-green-500 px-4 py-2 font-semibold text-black hover:bg-green-400 transition"

>

Открыть

</Link>

</td>

</tr>

)

})

}

</tbody>

</table>

</div>

<div className="mt-8 flex items-center justify-center gap-3">

<button

disabled={page===1}

onClick={()=>setPage(page-1)}

className="rounded-xl border border-white/10 p-3 disabled:opacity-40"

>

<ChevronLeft/>

</button>

<span>

Страница {page} из {pages}

</span>

<button

disabled={page===pages}

onClick={()=>setPage(page+1)}

className="rounded-xl border border-white/10 p-3 disabled:opacity-40"

>

<ChevronRight/>

</button>

</div>

</section>

</main>

)

}