import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
}

interface ChoiceToggleProps<T extends string> {
  options: ReadonlyArray<ChoiceOption<T>>;
  value: T | null;
  onChange: (value: T) => void;
  ariaLabel: string;
}

const ITEM_CLASS =
  "min-h-10 min-w-12 px-4 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary/90";

/** Single-choice pill group (a selection can never be cleared, only changed). */
export function ChoiceToggle<T extends string>({ options, value, onChange, ariaLabel }: ChoiceToggleProps<T>) {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      aria-label={ariaLabel}
      value={value ?? ""}
      onValueChange={(next) => next && onChange(next as T)}
      className="flex-wrap"
    >
      {options.map((o) => (
        <ToggleGroupItem key={o.value} value={o.value} className={ITEM_CLASS}>
          {o.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
