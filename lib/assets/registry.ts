/**
 * Centralized Nova product stills — one subject per chapter.
 * Never reuse the hero desktop across product chapters when a
 * dedicated still exists. Single-theme stills stay unfiltered;
 * the frame adapts to the page theme.
 */

export const brandAssets = {
  aether: {
    symbol: {
      light: "/brand/aether/aether-mark-on-light.png",
      dark: "/brand/aether/aether-mark-on-dark.png",
    },
    lockup: {
      light: "/brand/aether/aether-lockup-light.png",
      dark: "/brand/aether/aether-lockup-dark.png",
    },
    wave: {
      light: "/brand/aether/aether-wave-background-light.png",
      dark: "/brand/aether/aether-wave-background-dark.png",
    },
  },
  nova: {
    icon: {
      light: "/brand/nova/nova-icon-light.png",
      dark: "/brand/nova/nova-icon-dark.png",
    },
    /**
     * Scene map — 1024×576 masters in /public/brand/nova.
     * `pair`: swap by resolved theme.
     * `fixed`: one supplied subject (no silent substitute).
     */
    scenes: {
      hero: {
        kind: "pair" as const,
        light: "/brand/nova/nova-desktop-light.png",
        dark: "/brand/nova/nova-desktop-dark.png",
        labelKey: "hero" as const,
      },
      launcher: {
        kind: "fixed" as const,
        src: "/brand/nova/nova-desktop-dark-launcher.png",
        labelKey: "launcher" as const,
      },
      assistant: {
        kind: "fixed" as const,
        src: "/brand/nova/nova-desktop-dark-assistant.png",
        labelKey: "assistant" as const,
      },
      settings: {
        kind: "fixed" as const,
        src: "/brand/nova/nova-desktop-light-settings.png",
        labelKey: "settings" as const,
      },
      multitasking: {
        kind: "fixed" as const,
        src: "/brand/nova/nova-desktop-dark-workspace.png",
        labelKey: "multitasking" as const,
      },
      productivity: {
        kind: "fixed" as const,
        src: "/brand/nova/nova-desktop-light-productivity.png",
        labelKey: "productivity" as const,
      },
    },
    /** Emergency fallbacks if a scene asset fails to decode */
    legacy: {
      light: "/brand/nova/nova-desktop-light.png",
      dark: "/brand/nova/nova-desktop-dark.png",
    },
    wave: {
      light: "/brand/nova/nova-wave-light.png",
      dark: "/brand/nova/nova-wave-dark.png",
    },
  },
} as const;

export type NovaScene = keyof typeof brandAssets.nova.scenes;
export type ThemeMode = "light" | "dark";

export function resolveNovaSceneSrc(
  scene: NovaScene,
  theme: ThemeMode,
): { preview: string; full: string; fallback: string } {
  const entry = brandAssets.nova.scenes[scene];
  if (entry.kind === "pair") {
    const src = theme === "dark" ? entry.dark : entry.light;
    return {
      preview: src,
      full: src,
      fallback:
        theme === "dark"
          ? brandAssets.nova.legacy.dark
          : brandAssets.nova.legacy.light,
    };
  }
  return {
    preview: entry.src,
    full: entry.src,
    fallback:
      theme === "dark"
        ? brandAssets.nova.legacy.dark
        : brandAssets.nova.legacy.light,
  };
}
