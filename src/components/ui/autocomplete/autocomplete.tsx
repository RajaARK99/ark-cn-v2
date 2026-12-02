import { Combobox, type ComboboxProps } from "../combobox";

export type AutocompleteProps = Omit<
  ComboboxProps,
  | "showTrigger"
  | "allowCustomValue"
  | "multiple"
  | "trigger"
  | "searchPlaceholder"
>;

/**
 * Free-text input with suggestions. Unlike `Combobox`, any typed text is valid;
 * read it with `onInputValueChange` (or `inputValue` / `defaultInputValue`).
 */
export function Autocomplete(props: AutocompleteProps) {
  return (
    <Combobox
      allowCustomValue
      openOnClick={false}
      showTrigger={false}
      {...props}
    />
  );
}
