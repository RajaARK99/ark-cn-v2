import { SearchIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "../button";
import type { InputProps } from "../input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group";

export interface SearchInputProps
  extends Omit<InputProps, "type" | "unstyled"> {
  /** Accessible name for the clear button. */
  clearLabel?: string;
  /** Called when the clear button is pressed. In controlled mode, reset your `value` here. */
  onClear?: () => void;
}

/** Search field with a leading icon and a clear button that appears while it has text. */
export function SearchInput({
  className,
  clearLabel = "Clear search",
  onClear,
  value,
  defaultValue,
  onChange,
  ...props
}: SearchInputProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = useState(String(defaultValue ?? ""));
  const current = controlled ? String(value) : inner;

  function clear() {
    if (!controlled) setInner("");
    onClear?.();
  }

  return (
    <InputGroup className={className}>
      <InputGroupInput
        onChange={(e) => {
          if (!controlled) setInner(e.target.value);
          onChange?.(e);
        }}
        type="search"
        value={current}
        {...props}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      {current !== "" && (
        <InputGroupAddon align="inline-end">
          <Button
            aria-label={clearLabel}
            onClick={clear}
            size="icon-xs"
            variant="ghost"
          >
            <XIcon aria-hidden="true" />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
