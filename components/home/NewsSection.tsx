"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

import { news } from "../../data/news";

export default function NewsSection() {
  return (
    <section className="bg-[#09090B] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        >

          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-green-400">
              Новости
            </span>

            <h2 className="mt-4 text-4xl font-black text-white">
              Последние новости
            </h2>

            <p className="mt-4 max-w-2xl text-zinc-400">
              Следите за обновлениями сервера, новыми событиями и изменениями.
            </p>
          </div>

          <Link
            href="/news"
            className="rounded-xl border border-white/10 px-5 py-3 text-white transition hover:border-green-500 hover:bg-green-500/10"
          >
            Все новости
          </Link>

        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">

          {news.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
            >

              <div className="relative h-60 overflow-hidden">

                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              <div className="p-6">

                <div className="mb-4 flex items-center gap-2 text-sm text-zinc-500">

                  <CalendarDays size={16} />

                  {article.createdAt}

                </div>

                <h3 className="text-2xl font-bold text-white">
                  {article.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-400">
                  {article.excerpt}
                </p>

                <Link
                  href={`/news/${article.slug}`}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-green-400 transition hover:text-green-300"
                >
                  Читать

                  <ArrowRight size={18} />

                </Link>

              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
}