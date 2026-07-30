"use client";

import {
  CalendarDays,
  Crown,
  ShoppingBag,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

type Purchase = {
  id: number;
  product: string;
  accessType: string;
  createdAt: string;

  user: {
    username: string;
  };
};

type ApiResponse = {
  purchases: Purchase[];
};

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat(
    "ru-RU",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    },
  ).format(new Date(dateString));
}

function PurchaseCard({
  purchase,
}: {
  purchase: Purchase;
}) {
  const isForever =
    purchase.accessType === "forever";

  return (
    <article
      className="
        flex
        shrink-0
        items-center
        gap-4
        rounded-2xl
        border
        border-white/10
        bg-white/[0.05]
        px-5
        py-4
        backdrop-blur-xl
      "
    >
      <div
        className="
          flex
          h-11
          w-11
          shrink-0
          items-center
          justify-center
          rounded-xl
        "
        style={
          isForever
            ? {
                backgroundColor:
                  "rgb(250 204 21 / 0.12)",
                color: "#fde047",
              }
            : {
                backgroundColor:
                  "rgb(var(--primary-rgb) / 0.12)",
                color:
                  "var(--primary-light)",
              }
        }
      >
        {isForever ? (
          <Crown size={21} />
        ) : (
          <CalendarDays size={21} />
        )}
      </div>

      <div className="whitespace-nowrap">
        <p className="text-sm text-zinc-400">
          Игрок{" "}
          <span className="font-bold text-white">
            {purchase.user.username}
          </span>{" "}
          приобрёл
        </p>

        <div className="mt-1 flex items-center gap-2">
          <span
            className="text-sm font-bold"
            style={{
              color: isForever
                ? "#fde047"
                : "var(--primary-light)",
            }}
          >
            {purchase.product}
          </span>

          <span className="text-zinc-700">
            •
          </span>

          <span className="text-xs text-zinc-500">
            {formatDate(
              purchase.createdAt,
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function LatestPurchasesTicker() {
  const [purchases, setPurchases] =
    useState<Purchase[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    let active = true;

    async function loadPurchases() {
      try {
        const response = await fetch(
          "/api/purchases/latest",
          {
            cache: "no-store",
          },
        );

        const data =
          (await response.json()) as ApiResponse;

        if (
          active &&
          response.ok &&
          Array.isArray(data.purchases)
        ) {
          setPurchases(
            data.purchases,
          );
        }
      } catch (error) {
        console.error(
          "Ошибка загрузки покупок:",
          error,
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPurchases();

    const timer =
      window.setInterval(
        loadPurchases,
        60_000,
      );

    return () => {
      active = false;

      window.clearInterval(timer);
    };
  }, []);

  if (loading) {
    return (
      <section className="border-y border-white/5 bg-[#070708] py-8">
        <div className="mx-auto max-w-7xl px-6">
          <div className="h-20 animate-pulse rounded-2xl bg-white/5" />
        </div>
      </section>
    );
  }

  if (purchases.length === 0) {
    return null;
  }

  const filledPurchases =
    purchases.length < 5
      ? [
          ...purchases,
          ...purchases,
          ...purchases,
          ...purchases,
        ]
      : purchases;

  const duration = Math.max(
    35,
    filledPurchases.length * 7,
  );

  return (
    <section
      className="
        relative
        overflow-hidden
        border-y
        border-white/5
        bg-[#070708]
        py-9
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-40
          w-[70%]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[100px]
        "
        style={{
          backgroundColor:
            "rgb(var(--primary-rgb) / 0.07)",
        }}
      />

      <div
        className="
          relative
          mb-6
          flex
          items-center
          justify-center
          gap-3
          px-6
        "
      >
        <ShoppingBag
          size={19}
          style={{
            color:
              "var(--primary-light)",
          }}
        />

        <p
          className="
            text-center
            text-sm
            font-bold
            uppercase
            tracking-[0.2em]
            text-zinc-400
          "
        >
          Последние покупки игроков
        </p>
      </div>

      <div className="purchase-ticker relative overflow-hidden">
        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            left-0
            z-10
            w-20
            bg-gradient-to-r
            from-[#070708]
            to-transparent
            sm:w-40
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            inset-y-0
            right-0
            z-10
            w-20
            bg-gradient-to-l
            from-[#070708]
            to-transparent
            sm:w-40
          "
        />

        <div
          className="
            purchase-ticker-track
            flex
            w-max
            gap-4
            pr-4
          "
          style={{
            animationDuration:
              `${duration}s`,
          }}
        >
          <div className="flex shrink-0 gap-4">
            {filledPurchases.map(
              (purchase, index) => (
                <PurchaseCard
                  key={`first-${purchase.id}-${index}`}
                  purchase={purchase}
                />
              ),
            )}
          </div>

          <div
            className="flex shrink-0 gap-4"
            aria-hidden="true"
          >
            {filledPurchases.map(
              (purchase, index) => (
                <PurchaseCard
                  key={`second-${purchase.id}-${index}`}
                  purchase={purchase}
                />
              ),
            )}
          </div>
        </div>
      </div>

      <style>{`
        .purchase-ticker-track {
          animation-name: purchaseTickerScroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        .purchase-ticker:hover
        .purchase-ticker-track {
          animation-play-state: paused;
        }

        @keyframes purchaseTickerScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .purchase-ticker-track {
            animation-play-state: paused;
          }
        }
      `}</style>
    </section>
  );
}