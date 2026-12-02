import { createFileRoute } from "@tanstack/react-router";
import { type FormEvent, type ReactNode, useState } from "react";
import { Example } from "@/components/docs/example";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DateInput } from "@/components/ui/date-input";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRequiredIndicator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { NumberInput } from "@/components/ui/number-input";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import {
  createListCollection,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toaster } from "@/components/ui/toast";

export const Route = createFileRoute("/docs/validation")({
  component: ValidationDocs,
});

const plans = createListCollection({
  items: [
    { label: "Free", value: "free" },
    { label: "Pro", value: "pro" },
    { label: "Team", value: "team" },
  ],
});

type StateName = "default" | "required" | "invalid" | "disabled" | "readOnly";
const states: { name: StateName; label: string }[] = [
  { label: "Default", name: "default" },
  { label: "Required", name: "required" },
  { label: "Invalid", name: "invalid" },
  { label: "Disabled", name: "disabled" },
  { label: "Read-only", name: "readOnly" },
];

/** One Field per state, so a control is shown in every state next to each other. */
function Matrix({
  render,
  error = "This value is not valid.",
}: {
  render: (state: StateName) => ReactNode;
  error?: string;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {states.map(({ name, label }) => (
        <Field
          disabled={name === "disabled"}
          invalid={name === "invalid"}
          key={name}
          readOnly={name === "readOnly"}
          required={name === "required"}
        >
          <FieldLabel>
            {label} {name === "required" && <FieldRequiredIndicator />}
          </FieldLabel>
          {render(name)}
          <FieldError>{error}</FieldError>
        </Field>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ live form */

interface Values {
  name: string;
  email: string;
  age: string;
  plan: string[];
  bio: string;
  contact: string;
  terms: boolean;
}

type Errors = Partial<Record<keyof Values, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter at least 2 characters.";
  if (!v.email) e.email = "Email is required.";
  else if (!emailRe.test(v.email))
    e.email = "Enter a valid email like name@company.com.";
  const age = Number(v.age);
  if (v.age === "") e.age = "Age is required.";
  else if (age < 18 || age > 120) e.age = "Age must be between 18 and 120.";
  if (v.plan.length === 0) e.plan = "Choose a plan.";
  if (v.bio.length > 120)
    e.bio = `Too long by ${v.bio.length - 120} characters.`;
  if (!v.contact) e.contact = "Choose how we should contact you.";
  if (!v.terms) e.terms = "You must accept the terms.";
  return e;
}

const empty: Values = {
  age: "",
  bio: "",
  contact: "",
  email: "",
  name: "",
  plan: [],
  terms: false,
};

function LiveForm() {
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<
    Partial<Record<keyof Values, boolean>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = validate(values);
  // Show an error once the field was left, or after a submit attempt.
  const show = (k: keyof Values) =>
    Boolean((touched[k] || submitted) && errors[k]);
  const touch = (k: keyof Values) => setTouched((t) => ({ ...t, [k]: true }));
  const set = <K extends keyof Values>(k: K, v: Values[K]) =>
    setValues((s) => ({ ...s, [k]: v }));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    setServerError(null);
    if (Object.keys(errors).length > 0) {
      return;
    }
    if (values.email.endsWith("@taken.dev")) {
      setServerError("That email is already registered.");
      return;
    }
    toaster.success({
      description: `Welcome, ${values.name}.`,
      title: "Account created",
    });
    setValues(empty);
    setTouched({});
    setSubmitted(false);
  }

  const errorList = Object.entries(errors);

  return (
    <form
      className="flex max-w-lg flex-col gap-5"
      noValidate
      onSubmit={onSubmit}
    >
      {submitted && errorList.length > 0 && (
        <div
          className="rounded-lg border border-destructive/40 bg-destructive/8 p-3 text-destructive-foreground text-sm"
          role="alert"
        >
          <p className="font-medium">
            Fix {errorList.length}{" "}
            {errorList.length === 1 ? "problem" : "problems"} to continue:
          </p>
          <ul className="mt-1 list-disc ps-5">
            {errorList.map(([k, msg]) => (
              <li key={k}>{msg}</li>
            ))}
          </ul>
        </div>
      )}
      {serverError && (
        <div
          className="rounded-lg border border-destructive/40 bg-destructive/8 p-3 text-destructive-foreground text-sm"
          role="alert"
        >
          {serverError}
        </div>
      )}

      <Field invalid={show("name")} required>
        <FieldLabel>
          Full name <FieldRequiredIndicator />
        </FieldLabel>
        <Input
          autoComplete="name"
          onBlur={() => touch("name")}
          onChange={(e) => set("name", e.target.value)}
          value={values.name}
        />
        <FieldError>{errors.name}</FieldError>
      </Field>

      <Field invalid={show("email")} required>
        <FieldLabel>
          Email <FieldRequiredIndicator />
        </FieldLabel>
        <Input
          autoComplete="email"
          onBlur={() => touch("email")}
          onChange={(e) => set("email", e.target.value)}
          placeholder="name@company.com"
          type="email"
          value={values.email}
        />
        <FieldDescription>
          Try an address ending in @taken.dev to see a server error.
        </FieldDescription>
        <FieldError>{errors.email}</FieldError>
      </Field>

      <Field invalid={show("age")} required>
        <FieldLabel>
          Age <FieldRequiredIndicator />
        </FieldLabel>
        <NumberInput
          onBlur={() => touch("age")}
          onValueChange={(d) => set("age", d.value)}
          value={values.age}
        />
        <FieldError>{errors.age}</FieldError>
      </Field>

      <Field invalid={show("plan")} required>
        <FieldLabel>
          Plan <FieldRequiredIndicator />
        </FieldLabel>
        <Select
          collection={plans}
          invalid={show("plan")}
          onInteractOutside={() => touch("plan")}
          onValueChange={(d) => {
            set("plan", d.value);
            touch("plan");
          }}
          value={values.plan}
        >
          <SelectTrigger>
            <SelectValue placeholder="Choose a plan" />
          </SelectTrigger>
          <SelectContent>
            {plans.items.map((item) => (
              <SelectItem item={item} key={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FieldError>{errors.plan}</FieldError>
      </Field>

      <Field invalid={show("bio")}>
        <FieldLabel>Short bio</FieldLabel>
        <Textarea
          onBlur={() => touch("bio")}
          onChange={(e) => set("bio", e.target.value)}
          rows={3}
          value={values.bio}
        />
        <FieldDescription>{values.bio.length} / 120</FieldDescription>
        <FieldError>{errors.bio}</FieldError>
      </Field>

      <Field invalid={show("contact")} required>
        <FieldLabel>
          Contact me by <FieldRequiredIndicator />
        </FieldLabel>
        <RadioGroup
          invalid={show("contact")}
          onValueChange={(d) => {
            set("contact", d.value ?? "");
            touch("contact");
          }}
          value={values.contact}
        >
          <Radio value="email">Email</Radio>
          <Radio value="phone">Phone</Radio>
        </RadioGroup>
        <FieldError>{errors.contact}</FieldError>
      </Field>

      <Field invalid={show("terms")}>
        <Checkbox
          checked={values.terms}
          invalid={show("terms")}
          onCheckedChange={({ checked }) => {
            set("terms", checked === true);
            touch("terms");
          }}
        >
          I accept the terms and conditions
        </Checkbox>
        <FieldError>{errors.terms}</FieldError>
      </Field>

      <div className="flex gap-2">
        <Button type="submit">Create account</Button>
        <Button
          onClick={() => {
            setValues(empty);
            setTouched({});
            setSubmitted(false);
            setServerError(null);
          }}
          type="button"
          variant="outline"
        >
          Reset
        </Button>
      </div>
    </form>
  );
}

function ValidationDocs() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-semibold">Validation and states</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Every form control in default, required, invalid, disabled and read-only
        states, and a full form that validates on blur and on submit. Wrap a
        control in <code>Field</code> and set <code>invalid</code>,{" "}
        <code>required</code>, <code>disabled</code> or <code>readOnly</code>;{" "}
        <code>FieldError</code> appears only while the field is invalid.
      </p>

      <Example
        id="input"
        note="Required adds an asterisk (FieldRequiredIndicator) and aria-required; invalid turns the border red and shows the error."
        title="Input"
      >
        <Matrix
          error="Enter a valid email."
          render={(s) => (
            <Input
              defaultValue={
                s === "invalid"
                  ? "name@"
                  : s === "readOnly"
                    ? "ada@acme.dev"
                    : ""
              }
              placeholder="name@company.com"
              type="email"
            />
          )}
        />
      </Example>

      <Example id="textarea" title="Textarea">
        <Matrix
          error="Write at least 10 characters."
          render={(s) => (
            <Textarea
              defaultValue={
                s === "invalid"
                  ? "Too short"
                  : s === "readOnly"
                    ? "Read-only text"
                    : ""
              }
              rows={2}
            />
          )}
        />
      </Example>

      <Example id="number" title="Number input">
        <Matrix
          error="Must be between 1 and 10."
          render={(s) => (
            <NumberInput
              defaultValue={
                s === "invalid" ? "42" : s === "readOnly" ? "3" : ""
              }
              disabled={s === "disabled"}
              readOnly={s === "readOnly"}
            />
          )}
        />
      </Example>

      <Example id="select" title="Select">
        <Matrix
          error="Choose a plan."
          render={(s) => (
            <Select
              collection={plans}
              defaultValue={s === "readOnly" ? ["pro"] : undefined}
              disabled={s === "disabled"}
              invalid={s === "invalid"}
              readOnly={s === "readOnly"}
              required={s === "required"}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose a plan" />
              </SelectTrigger>
              <SelectContent>
                {plans.items.map((item) => (
                  <SelectItem item={item} key={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </Example>

      <Example id="native-select" title="Native select">
        <Matrix
          error="Choose a plan."
          render={(s) => (
            <NativeSelect
              disabled={s === "disabled"}
              required={s === "required"}
            >
              <option value="">Choose a plan</option>
              <option value="free">Free</option>
              <option value="pro">Pro</option>
            </NativeSelect>
          )}
        />
      </Example>

      <Example id="date" title="Date input">
        <Matrix
          error="Pick a date in the future."
          render={(s) => (
            <DateInput
              disabled={s === "disabled"}
              invalid={s === "invalid"}
              readOnly={s === "readOnly"}
              required={s === "required"}
            />
          )}
        />
      </Example>

      <Example id="checkbox" title="Checkbox, radio and switch">
        <div className="grid gap-6 sm:grid-cols-3">
          {(["invalid", "disabled", "default"] as const).map((s) => (
            <div className="flex flex-col gap-4" key={s}>
              <span className="font-medium text-muted-foreground text-xs uppercase">
                {s}
              </span>
              <Checkbox disabled={s === "disabled"} invalid={s === "invalid"}>
                Checkbox
              </Checkbox>
              <RadioGroup disabled={s === "disabled"} invalid={s === "invalid"}>
                <Radio value="a">Radio</Radio>
              </RadioGroup>
              <Switch disabled={s === "disabled"} invalid={s === "invalid"}>
                Switch
              </Switch>
            </div>
          ))}
        </div>
      </Example>

      <Example
        id="live-form"
        note="Errors appear when you leave a field, and all at once on submit with a summary at the top. Fix them and submit."
        title="Live form"
      >
        <LiveForm />
      </Example>
    </main>
  );
}
