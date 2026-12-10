import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, LayoutGridIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import type { Letter } from "@/types/content";
import { LetterPosition } from "@/types/content";
import { Namespace } from "@/config/i18n";
import { Routes } from "@/config/routes";
import { Button } from "@/components/ui/button";
import { LetterForm } from "@/components/arabic/letter-form";
import { useLetterText } from "@/features/lesson-blocks/text/use-content-text";

interface LetterPagerProps {
  prev?: Letter;
  next?: Letter;
}

export function LetterPager({ prev, next }: LetterPagerProps) {
  const { t } = useTranslation(Namespace.Alphabet);
  return (
    <nav aria-label={t("letter.pagerLabel")} className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
      {prev ? <PagerLink letter={prev} direction="prev" /> : <span />}
      <Button asChild variant="outline" className="h-auto self-center rounded-2xl px-4 py-3">
        <Link href={Routes.alphabet()}>
          <LayoutGridIcon />
          <span className="hidden sm:inline">{t("letter.backToGrid")}</span>
        </Link>
      </Button>
      {next ? <PagerLink letter={next} direction="next" /> : <span />}
    </nav>
  );
}

function PagerLink({ letter, direction }: { letter: Letter; direction: "prev" | "next" }) {
  const { t } = useTranslation(Namespace.Alphabet);
  const { displayName } = useLetterText(letter);
  const isNext = direction === "next";
  return (
    <Link
      href={Routes.letter(letter.id)}
      rel={direction}
      className="bg-card hover:border-primary/50 focus-visible:ring-ring/50 flex items-center gap-3 rounded-2xl border p-3 outline-none transition-colors focus-visible:ring-4 data-[next=true]:flex-row-reverse data-[next=true]:text-end"
      data-next={isNext}
    >
      {isNext ? <ArrowRightIcon className="size-4 shrink-0" /> : <ArrowLeftIcon className="size-4 shrink-0" />}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-muted-foreground text-xs">{t(isNext ? "letter.next" : "letter.prev")}</span>
        <span className="truncate text-sm font-semibold">{displayName}</span>
      </span>
      <LetterForm letter={letter} position={LetterPosition.Isolated} size="lg" className="leading-none" />
    </Link>
  );
}
