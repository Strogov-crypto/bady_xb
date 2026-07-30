"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

type ThemeProviderProps = {
  children: React.ReactNode;
};

type PublicSettings = {
  primaryColor?: string;
};

const DEFAULT_COLOR = "#22c55e";

function normalizeHex(
  value: unknown
): string {
  if (typeof value !== "string") {
    return DEFAULT_COLOR;
  }

  const color = value.trim();

  if (
    /^#[0-9a-fA-F]{6}$/.test(color)
  ) {
    return color.toLowerCase();
  }

  if (
    /^#[0-9a-fA-F]{3}$/.test(color)
  ) {
    const r = color[1];
    const g = color[2];
    const b = color[3];

    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }

  return DEFAULT_COLOR;
}

function hexToRgb(hex: string) {
  const normalized =
    normalizeHex(hex).slice(1);

  return {
    r: Number.parseInt(
      normalized.slice(0, 2),
      16
    ),

    g: Number.parseInt(
      normalized.slice(2, 4),
      16
    ),

    b: Number.parseInt(
      normalized.slice(4, 6),
      16
    ),
  };
}

function mixColor(
  color: string,
  target: "#ffffff" | "#000000",
  amount: number
) {
  const base = hexToRgb(color);
  const targetRgb = hexToRgb(target);

  const mixChannel = (
    start: number,
    end: number
  ) =>
    Math.round(
      start +
        (end - start) * amount
    );

  const r = mixChannel(
    base.r,
    targetRgb.r
  );

  const g = mixChannel(
    base.g,
    targetRgb.g
  );

  const b = mixChannel(
    base.b,
    targetRgb.b
  );

  return `#${[r, g, b]
    .map((channel) =>
      channel
        .toString(16)
        .padStart(2, "0")
    )
    .join("")}`;
}

function getContrastColor(
  color: string
): "#000000" | "#ffffff" {
  const { r, g, b } =
    hexToRgb(color);

  const luminance =
    (0.299 * r +
      0.587 * g +
      0.114 * b) /
    255;

  return luminance > 0.62
    ? "#000000"
    : "#ffffff";
}

export function applyPrimaryColor(
  value: string
) {
  const color =
    normalizeHex(value);

  const { r, g, b } =
    hexToRgb(color);

  const light =
    mixColor(
      color,
      "#ffffff",
      0.18
    );

  const lighter =
    mixColor(
      color,
      "#ffffff",
      0.32
    );

  const dark =
    mixColor(
      color,
      "#000000",
      0.18
    );

  const darker =
    mixColor(
      color,
      "#000000",
      0.32
    );

  const contrast =
    getContrastColor(color);

  const root =
    document.documentElement;

  root.style.setProperty(
    "--primary",
    color
  );

  root.style.setProperty(
    "--primary-light",
    light
  );

  root.style.setProperty(
    "--primary-lighter",
    lighter
  );

  root.style.setProperty(
    "--primary-dark",
    dark
  );

  root.style.setProperty(
    "--primary-darker",
    darker
  );

  root.style.setProperty(
    "--primary-rgb",
    `${r} ${g} ${b}`
  );

  root.style.setProperty(
    "--primary-contrast",
    contrast
  );

  root.style.setProperty(
    "--primary-soft",
    `rgb(${r} ${g} ${b} / 0.1)`
  );

  root.style.setProperty(
    "--primary-soft-15",
    `rgb(${r} ${g} ${b} / 0.15)`
  );

  root.style.setProperty(
    "--primary-soft-20",
    `rgb(${r} ${g} ${b} / 0.2)`
  );

  root.style.setProperty(
    "--primary-soft-30",
    `rgb(${r} ${g} ${b} / 0.3)`
  );

  root.style.setProperty(
    "--primary-border",
    `rgb(${r} ${g} ${b} / 0.35)`
  );

  root.style.setProperty(
    "--primary-glow",
    `rgb(${r} ${g} ${b} / 0.4)`
  );

  try {
    localStorage.setItem(
      "florida-primary-color",
      color
    );
  } catch {
    // localStorage может быть недоступен
  }

  return color;
}

export default function ThemeProvider({
  children,
}: ThemeProviderProps) {
  const [
    initialized,
    setInitialized,
  ] = useState(false);

  const loadTheme =
    useCallback(async () => {
      try {
        const response =
          await fetch(
            "/api/settings",
            {
              cache: "no-store",
            }
          );

        if (!response.ok) {
          throw new Error(
            "Не удалось загрузить тему"
          );
        }

        const data =
          (await response.json()) as PublicSettings;

        applyPrimaryColor(
          data.primaryColor ??
            DEFAULT_COLOR
        );
      } catch (error) {
        console.error(
          "THEME LOAD ERROR:",
          error
        );

        let savedColor =
          DEFAULT_COLOR;

        try {
          savedColor =
            localStorage.getItem(
              "florida-primary-color"
            ) ?? DEFAULT_COLOR;
        } catch {
          // localStorage недоступен
        }

        applyPrimaryColor(
          savedColor
        );
      } finally {
        setInitialized(true);
      }
    }, []);

  useEffect(() => {
    let savedColor =
      DEFAULT_COLOR;

    try {
      savedColor =
        localStorage.getItem(
          "florida-primary-color"
        ) ?? DEFAULT_COLOR;
    } catch {
      // localStorage недоступен
    }

    applyPrimaryColor(
      savedColor
    );

    loadTheme();

    function handleThemeChange(
      event: Event
    ) {
      const customEvent =
        event as CustomEvent<{
          color?: string;
        }>;

      if (
        customEvent.detail?.color
      ) {
        applyPrimaryColor(
          customEvent.detail.color
        );
      } else {
        loadTheme();
      }
    }

    window.addEventListener(
      "site-theme-change",
      handleThemeChange
    );

    return () => {
      window.removeEventListener(
        "site-theme-change",
        handleThemeChange
      );
    };
  }, [loadTheme]);

  return (
    <div
      data-theme-ready={
        initialized
          ? "true"
          : "false"
      }
    >
      {children}
    </div>
  );
}