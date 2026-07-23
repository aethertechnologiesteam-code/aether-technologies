"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type ShareControlsProps = {
  title: string;
  url: string;
};

type CopyState = "idle" | "copied" | "error";

export function ShareControls({ title, url }: ShareControlsProps) {
  const t = useTranslations("pages.insightArticle.share");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  async function share() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    await copyLink();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div aria-labelledby="insight-share-title">
      <h2 id="insight-share-title" className="eyebrow">
        {t("title")}
      </h2>
      <div className="mt-3 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={share}>
          {t("share")}
        </button>
        <button type="button" className="btn btn-secondary" onClick={copyLink}>
          {t("copy")}
        </button>
      </div>
      <p className="mt-2 min-h-6 text-[length:var(--text-small)] text-[var(--text-muted)]" role="status">
        {copyState === "copied"
          ? t("copied")
          : copyState === "error"
            ? t("copyError")
            : null}
      </p>
    </div>
  );
}
