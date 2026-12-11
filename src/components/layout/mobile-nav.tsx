import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { useTranslation } from "next-i18next/pages";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Namespace } from "@/config/i18n";
import { MainNav } from "@/components/layout/main-nav";

export function MobileNav() {
  const { t } = useTranslation(Namespace.Common);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-10 md:hidden" aria-label={t("nav.open")}>
          <MenuIcon />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72">
        <SheetHeader>
          <SheetTitle>{t("brand.name")}</SheetTitle>
        </SheetHeader>
        <div className="px-4">
          <MainNav orientation="vertical" onNavigate={() => setIsOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
