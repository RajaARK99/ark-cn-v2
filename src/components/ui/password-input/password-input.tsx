import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "../button";
import {
  type InputSize,
  inputFieldClass,
  inputShellClass,
  inputSizeClass,
} from "../input";

export type PasswordInputProps = Omit<
  ComponentProps<typeof ArkPasswordInput.Root>,
  "children"
> & {
  size?: InputSize;
  /** Props for the underlying `<input>` (placeholder, autoComplete, id, ...). */
  inputProps?: ComponentProps<typeof ArkPasswordInput.Input>;
};

const toggleSize = {
  default: "icon-xs",
  lg: "icon-sm",
  sm: "icon-xs",
} as const;

/**
 * Password field with a show/hide toggle. The toggle's accessible name and
 * visibility state come from Ark, so the label updates with the state.
 */
export function PasswordInput({
  className,
  size = "default",
  inputProps,
  ...props
}: PasswordInputProps) {
  const { className: inputClassName, ...restInputProps } = inputProps ?? {};
  return (
    <ArkPasswordInput.Root
      className={cn("w-full", className)}
      data-size={size}
      data-slot="password-input"
      {...props}
    >
      <ArkPasswordInput.Control className={inputShellClass}>
        <ArkPasswordInput.Input
          className={cn(
            inputFieldClass,
            inputSizeClass[size],
            "pe-1",
            inputClassName,
          )}
          data-slot="input"
          {...restInputProps}
        />
        <ArkPasswordInput.VisibilityTrigger asChild>
          <Button
            className="my-auto me-1"
            size={toggleSize[size]}
            variant="ghost"
          >
            <ArkPasswordInput.Indicator
              fallback={<EyeIcon aria-hidden="true" />}
            >
              <EyeOffIcon aria-hidden="true" />
            </ArkPasswordInput.Indicator>
          </Button>
        </ArkPasswordInput.VisibilityTrigger>
      </ArkPasswordInput.Control>
    </ArkPasswordInput.Root>
  );
}
