import { useTranslation } from "next-i18next/pages";
import { SlidersHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Namespace } from "@/config/i18n";
import { ArabicFontScale } from "@/config/learning";
import { ArabicFont, type BooleanSettingKey, useSettingsStore } from "@/stores/settings-store";
import { ArabicText } from "@/components/arabic/arabic-text";

const BOOLEAN_SETTINGS: readonly BooleanSettingKey[] = [
  "shouldShowTransliteration",
  "shouldShowHarakat",
  "shouldColorForms",
  "isSoundEnabled",
];

const SAMPLE_KEY = "settings.sampleArabic";

export function SettingsSheet() {
  const { t } = useTranslation(Namespace.Common);
  const settings = useSettingsStore();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="size-10 md:size-8" aria-label={t("settings.open")}>
          <SlidersHorizontalIcon />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{t("settings.title")}</SheetTitle>
          <SheetDescription>{t("settings.description")}</SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-6 px-4 pb-8">
          {BOOLEAN_SETTINGS.map((key) => (
            <label key={key} className="flex items-start justify-between gap-4">
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{t(`settings.${key}.label`)}</span>
                <span className="text-xs text-muted-foreground">{t(`settings.${key}.hint`)}</span>
              </span>
              <Switch checked={settings[key]} onCheckedChange={() => settings.toggle(key)} />
            </label>
          ))}
          <Separator />
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium">{t("settings.arabicFont.label")}</span>
            <ToggleGroup
              type="single"
              variant="outline"
              value={settings.arabicFont}
              onValueChange={(v) => v && settings.setSetting("arabicFont", v as ArabicFont)}
            >
              {Object.values(ArabicFont).map((font) => (
                <ToggleGroupItem key={font} value={font}>
                  {t(`settings.arabicFont.options.${font}`)}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-sm font-medium">{t("settings.arabicFontScale.label")}</span>
            <Slider
              min={ArabicFontScale.min}
              max={ArabicFontScale.max}
              step={ArabicFontScale.step}
              value={[settings.arabicFontScale]}
              onValueChange={([v]) => settings.setSetting("arabicFontScale", v)}
            />
            <div className="rounded-lg bg-muted/50 p-4 text-center">
              <ArabicText text={t(SAMPLE_KEY)} size="lg" respectHarakatSetting />
            </div>
          </div>
          <Separator />
          <Button variant="outline" onClick={settings.reset}>
            {t("settings.reset")}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
