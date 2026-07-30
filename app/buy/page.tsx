"use client";

import {
  Check,
  Crown,
  CalendarDays,
  ArrowLeft,
  ShieldCheck,
  Zap,
  Users,
  Sparkles
} from "lucide-react";

import Link from "next/link";
import Navbar from "../../components/layout/Navbar";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";


const products = [
  {
    id: "season",
    title: "Сезонный Ключ",
    subtitle: "Доступ на текущий сезон",
    price: "299 ₽",
    oldPrice: "499 ₽",
    icon: CalendarDays,
    badge: "Популярно",
    color: "green",
    features: [
    ],
  },


  {
    id: "forever",
    title: "Ключ Навсегда",
    subtitle: "Один раз купил — играешь всегда",
    price: "599 ₽",
    oldPrice: "999 ₽",
    icon: Crown,
    badge: "Лучший выбор",
    color: "gold",
    features: [
    ],
  },
];



export default function BuyPage() {


  const router = useRouter();


  const [loading, setLoading] =
    useState<string | null>(null);



  async function buy(product: typeof products[number]) {
    setLoading(product.id);

    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: product.id,
        }),
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Ошибка создания платежа");
        return;
      }

      window.location.href = data.url;
    } catch {
      alert("Ошибка соединения");
    } finally {
      setLoading(null);
    }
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
        pointer-events-none
        absolute
        inset-0
        "
      >

        <div
          className="
          absolute
          left-1/2
          top-0
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-green-500/20
          blur-[160px]
          "
        />


        <div
          className="
          absolute
          right-0
          top-1/3
          h-[400px]
          w-[400px]
          rounded-full
          bg-yellow-500/10
          blur-[140px]
          "
        />

      </div>
      <section
        className="
        relative
        mx-auto
        max-w-6xl
        px-6
        pt-32
        pb-24
        "
      >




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
            duration:.6
          }}

          className="
          mt-14
          text-center
          "

        >


          <h1
            className="
            mt-8
            text-5xl
            font-black
            md:text-7xl
            "
          >

            Получи доступ

            <br/>


            <span
              className="
                bg-clip-text
                text-transparent
              "
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--primary-light), var(--primary-lighter))",
              }}
            >
              к миру FLORIDA
            </span>


          </h1>




          <p
            className="
            mx-auto
            mt-6
            max-w-2xl
            text-lg
            text-zinc-400
            "
          >

            Купи проходку, оплати через ЮKassa
            и получи автоматический доступ к серверу.

          </p>


        </motion.div>





        <div
          className="
          mt-16
          grid
          gap-8
          lg:grid-cols-2
          "
        >


        {
          products.map(
            (product,index)=>{


            const Icon =
              product.icon;


            const isGold =
              product.color === "gold";



            return (

              <motion.div

                key={product.id}


                initial={{
                  opacity:0,
                  y:40
                }}


                whileInView={{
                  opacity:1,
                  y:0
                }}


                viewport={{
                  once:true
                }}


                transition={{
                  delay:index * .15
                }}


                whileHover={{
                  y:-10
                }}



                className={`
                relative
                overflow-hidden
                rounded-[32px]
                border
                p-8
                backdrop-blur-xl

                ${
                  isGold

                  ?

                  `
                  border-yellow-400/40
                  bg-gradient-to-b
                  from-yellow-500/20
                  to-black/40
                  shadow-[0_0_80px_rgba(250,204,21,.15)]
                  `

                  :

                  `
                  border-green-400/20
                  bg-white/5
                  `
                }

                `}
              >



                <div
                  className={`
                  absolute
                  -right-20
                  -top-20
                  h-60
                  w-60
                  rounded-full
                  blur-[100px]

                  ${
                    isGold
                    ?
                    "bg-yellow-400/30"
                    :
                    "bg-green-400/20"
                  }

                  `}
                />





                <div
                  className={`
                  absolute
                  right-6
                  top-6
                  rounded-full
                  px-4
                  py-1
                  text-xs
                  font-bold

                  ${
                    isGold
                    ?
                    "bg-yellow-400 text-black"
                    :
                    "bg-green-400 text-black"
                  }

                  `}
                >

                  {product.badge}

                </div>





                <div
                  className="
                  relative
                  "
                >



                  <div
                    className="
                    flex
                    items-center
                    gap-5
                    "
                  >



                    <div
                      className={`
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl

                      ${
                        isGold
                        ?
                        "bg-yellow-400 text-black"
                        :
                        "bg-green-400 text-black"
                      }

                      `}
                    >

                      <Icon size={32}/>


                    </div>




                    <div>

                      <h2
                        className="
                        text-3xl
                        font-black
                        "
                      >

                        {product.title}

                      </h2>


                      <p
                        className="
                        mt-1
                        text-zinc-400
                        "
                      >

                        {product.subtitle}

                      </p>


                    </div>



                  </div>





                  <div
                    className="
                    mt-10
                    flex
                    items-end
                    gap-4
                    "
                  >

                    <span
                      className="
                      text-6xl
                      font-black
                      "
                    >

                      {product.price}

                    </span>


                    <span
                      className="
                      mb-3
                      text-xl
                      text-zinc-500
                      line-through
                      "
                    >

                      {product.oldPrice}

                    </span>


                  </div>
                  <div
                    className="
                    mt-10
                    space-y-4
                    "
                  >

                    {
                      product.features.map(
                        (feature)=>(
                          
                          <div
                            key={feature}
                            className="
                            flex
                            items-center
                            gap-3
                            text-zinc-300
                            "
                          >

                            <div
                              className="
                              flex
                              h-6
                              w-6
                              items-center
                              justify-center
                              rounded-full
                              bg-green-400/20
                              "
                            >

                              <Check
                                size={15}
                                className="
                                text-green-400
                                "
                              />

                            </div>


                            {feature}


                          </div>

                        )
                      )
                    }

                  </div>





                  <button

                    disabled={
                      loading !== null
                    }


                    onClick={() =>
                      buy(product)
                    }


                    className={`
                    mt-10
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-2xl
                    py-5
                    text-lg
                    font-black
                    transition
                    hover:scale-[1.03]
                    disabled:opacity-50

                    ${
                      isGold

                      ?

                      "bg-yellow-400 text-black hover:bg-yellow-300"

                      :

                      "bg-green-400 text-black hover:bg-green-300"

                    }

                    `}
                  >

                    {
                      loading === product.id

                      ?

                      (
                        <>
                          <Zap
                            size={20}
                            className="animate-spin"
                          />

                          Создаем платеж...
                        </>
                      )

                      :

                      (
                        <>
                          Купить доступ

                          <Zap size={20}/>

                        </>
                      )
                    }


                  </button>



                </div>


              </motion.div>


            );


          })

        }


        </div>





        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          className="
          mt-20
          grid
          gap-5
          md:grid-cols-3
          "
        >



          <div
            className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
            backdrop-blur-xl
            "
          >

            <ShieldCheck
              size={32}
              className="text-green-400"
            />


            <h3
              className="
              mt-5
              text-xl
              font-bold
              "
            >

              Безопасная оплата

            </h3>


            <p
              className="
              mt-2
              text-zinc-400
              "
            >

              Оплата проходит через ЮKassa.
              Данные защищены.

            </p>


          </div>






          <div
            className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
            backdrop-blur-xl
            "
          >

            <Zap
              size={32}
              className="text-green-400"
            />


            <h3
              className="
              mt-5
              text-xl
              font-bold
              "
            >

              Мгновенная активация

            </h3>


            <p
              className="
              mt-2
              text-zinc-400
              "
            >

              После оплаты доступ выдаётся автоматически.

            </p>


          </div>






          <div
            className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-6
            backdrop-blur-xl
            "
          >

            <Users
              size={32}
              className="text-green-400"
            />


            <h3
              className="
              mt-5
              text-xl
              font-bold
              "
            >

              Доступ к FLORIDA

            </h3>


            <p
              className="
              mt-2
              text-zinc-400
              "
            >

              Игровой мир, обновления и события.

            </p>


          </div>


        </motion.div>







        <motion.div

          initial={{
            opacity:0,
            scale:.95
          }}

          whileInView={{
            opacity:1,
            scale:1
          }}

          viewport={{
            once:true
          }}

          className="
          mt-20
          rounded-[40px]
          border
          border-green-400/20
          bg-gradient-to-r
          from-green-500/10
          via-white/5
          to-yellow-500/10
          p-10
          text-center
          "
        >


          <h2
            className="
            text-4xl
            font-black
            "
          >

            Готов начать играть?

          </h2>



          <p
            className="
            mx-auto
            mt-4
            max-w-xl
            text-zinc-400
            "
          >

            Покупка занимает меньше минуты.
            После оплаты система сама выдаст доступ.

          </p>




          <div
            className="
            mt-8
            flex
            flex-wrap
            justify-center
            gap-4
            "
          >

            <div
              className="
              rounded-full
              border
              border-white/10
              bg-black/30
              px-5
              py-2
              text-sm
              "
            >
              ✓ Автоматический whitelist
            </div>


            <div
              className="
              rounded-full
              border
              border-white/10
              bg-black/30
              px-5
              py-2
              text-sm
              "
            >
              ✓ Minecraft 1.21.1
            </div>


            <div
              className="
              rounded-full
              border
              border-white/10
              bg-black/30
              px-5
              py-2
              text-sm
              "
            >
              ✓ Поддержка Discord
            </div>


          </div>


        </motion.div>



      </section>


    </main>

  );

}