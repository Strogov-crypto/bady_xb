"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSettings } from "../../app/hooks/useSettings";

type User = {
  id: number;
  username: string;
  role: string;
  access: string;
};

export default function Navbar() {
  const settings = useSettings();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  console.log(settings);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          setUser(null);
          return;
        }

        const data = await res.json();
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  return (
    <div className="h-20">
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            href="/"
            className="text-3xl font-black tracking-widest text-white"
          >
            {settings?.projectName}
          </Link>

          <nav className="hidden gap-8 md:flex">
            <Link
              href="/"
              className="text-zinc-300 transition hover:text-green-400"
            >
              Главная
            </Link>

            <Link
              href="/news"
              className="text-zinc-300 transition hover:text-green-400"
            >
              Новости
            </Link>

            <Link
              href="/buy"
              className="text-zinc-300 transition hover:text-green-400"
            >
              Купить проходку
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {!loading && user?.role === "admin" && (
              <Link
                href="/admin"
                className="rounded-xl border border-green-500 px-5 py-2 font-semibold text-green-400 transition hover:bg-green-500 hover:text-black"
              >
                Админ
              </Link>
            )}

            {!loading &&
              (user ? (
                <Link
                  href="/profile"
                  className="rounded-xl bg-green-500 px-5 py-2 font-semibold text-black transition hover:bg-green-400"
                >
                  Личный кабинет
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="rounded-xl bg-green-500 px-5 py-2 font-semibold text-black transition hover:bg-green-400"
                >
                  Войти
                </Link>
              ))}
          </div>
        </div>
      </motion.header>
    </div>
  );
}