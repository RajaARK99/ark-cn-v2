import { createFileRoute } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { type ReactNode, useState } from "react";
import { IconButton } from "@/components/ui/button";
import { Checkbox, CheckboxGroup } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
  FileUploadTrigger,
} from "@/components/ui/file-upload";
import { NativeSelect } from "@/components/ui/native-select";
import { NumberInput } from "@/components/ui/number-input";
import { OTPInput } from "@/components/ui/otp-input";
import { PasswordInput } from "@/components/ui/password-input";
import { Radio, RadioGroup } from "@/components/ui/radio-group";
import { SearchInput } from "@/components/ui/search-input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/docs/controls")({
  component: ControlsDocs,
});

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-10">
      <h2 className="text-lg font-medium" id={id}>
        {title}
      </h2>
      <div className="mt-3 flex max-w-sm flex-col gap-4">{children}</div>
    </section>
  );
}

function ControlsDocs() {
  const [all, setAll] = useState<boolean | "indeterminate">("indeterminate");
  const [query, setQuery] = useState("");

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Controls</h1>
      <p className="mt-2 text-muted-foreground">
        Checkbox, Radio, Switch, Select, Native select, Password and Search
        input, Icon button.
      </p>

      <Section id="checkbox" title="Checkbox">
        <Checkbox>Accept terms and conditions</Checkbox>
        <Checkbox defaultChecked>Checked by default</Checkbox>
        <Checkbox disabled>Disabled</Checkbox>
        <Checkbox
          checked={all}
          onCheckedChange={({ checked }) => setAll(checked)}
        >
          Indeterminate (click to cycle)
        </Checkbox>
        <Field invalid>
          <Checkbox>I agree</Checkbox>
          <FieldError>You must agree to continue.</FieldError>
        </Field>
      </Section>

      <Section id="checkbox-group" title="Checkbox group">
        <CheckboxGroup defaultValue={["email"]} name="notify">
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="sms">SMS</Checkbox>
          <Checkbox value="push">Push</Checkbox>
        </CheckboxGroup>
      </Section>

      <Section id="radio-group" title="Radio group">
        <RadioGroup aria-label="Plan" defaultValue="free" name="plan">
          <Radio value="free">Free</Radio>
          <Radio value="pro">Pro</Radio>
          <Radio disabled value="team">
            Team (unavailable)
          </Radio>
        </RadioGroup>
      </Section>

      <Section id="switch" title="Switch">
        <Switch>Airplane mode</Switch>
        <Switch defaultChecked>Notifications</Switch>
        <Switch disabled>Disabled</Switch>
      </Section>

      <Section id="native-select" title="Native select">
        {(["sm", "default", "lg"] as const).map((size) => (
          <Field key={size}>
            <FieldLabel>Size: {size}</FieldLabel>
            <NativeSelect defaultValue="us" size={size}>
              <option value="us">United States</option>
              <option value="de">Germany</option>
              <option value="eg">Egypt</option>
            </NativeSelect>
          </Field>
        ))}
      </Section>

      <Section id="password-input" title="Password input">
        {(["sm", "default", "lg"] as const).map((size) => (
          <Field key={size}>
            <FieldLabel>Size: {size}</FieldLabel>
            <PasswordInput
              inputProps={{ placeholder: "Enter a password" }}
              size={size}
            />
          </Field>
        ))}
      </Section>

      <Section id="search-input" title="Search input">
        <SearchInput
          aria-label="Search components"
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery("")}
          placeholder="Search components"
          value={query}
        />
      </Section>

      <Section id="number-input" title="Number input">
        <Field>
          <FieldLabel>Number field (End)</FieldLabel>
          <NumberInput controls="end" />
        </Field>
        <Field>
          <FieldLabel>Number field (Between)</FieldLabel>
          <NumberInput controls="between" />
        </Field>
        {(["sm", "default", "lg"] as const).map((size) => (
          <Field key={size}>
            <FieldLabel>Size: {size}</FieldLabel>
            <NumberInput
              controls={size === "lg" ? "end" : "between"}
              defaultValue="5"
              max={10}
              min={0}
              size={size}
            />
          </Field>
        ))}
        <Field invalid>
          <FieldLabel>Invalid</FieldLabel>
          <NumberInput controls="end" defaultValue="42" />
          <FieldError>Must be 10 or less.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Disabled</FieldLabel>
          <NumberInput defaultValue="3" />
        </Field>
      </Section>

      <Section id="otp-input" title="OTP input">
        <p className="text-muted-foreground text-sm">Separated (default)</p>
        <OTPInput groupSize={3} length={6} />
        <OTPInput length={4} size="lg" />
        <p className="text-muted-foreground text-sm">Grouped (shadcn style)</p>
        <OTPInput groupSize={3} length={6} variant="grouped" />
        <OTPInput length={4} type="numeric" variant="grouped" />
        <OTPInput length={6} type="alphanumeric" variant="grouped" />
        <OTPInput disabled groupSize={3} length={8} variant="grouped" />
        <OTPInput groupSize={2} invalid length={6} variant="grouped" />
      </Section>

      <Section id="slider" title="Slider">
        <Slider defaultValue={[40]} label="Temperature" showValue />
        <Slider
          aria-label={["Minimum price", "Maximum price"]}
          defaultValue={[20, 80]}
          label="Price range"
          showValue
        />
        <Slider
          aria-label={["Volume"]}
          defaultValue={[50]}
          label="Volume"
          max={100}
          min={10}
          showValue
        />
        <Slider
          aria-label={["Steps"]}
          defaultValue={[6]}
          label="With marks"
          max={12}
          showMarkers
          showValue
        />
        <Slider
          aria-label={["Every other mark"]}
          defaultValue={[4]}
          label="Labelled every 2nd mark"
          markerInterval={2}
          max={10}
          showMarkers
          showValue
        />
        <Slider
          aria-label={["Storage"]}
          defaultValue={[25]}
          label="Storage"
          markerLabels={["0GB", "25GB", "50GB", "75GB", "100GB"]}
          showMarkers
          showValue
          step={25}
        />
        <Slider
          aria-label={["Disabled"]}
          defaultValue={[60]}
          disabled
          label="Disabled"
        />
        <div className="h-48">
          <Slider
            aria-label={["Vertical"]}
            defaultValue={[40]}
            orientation="vertical"
          />
        </div>
      </Section>

      <Section id="file-upload" title="File upload">
        <FileUpload maxFiles={5}>
          <FileUploadDropzone>
            <span>Drag and drop files here</span>
            <FileUploadTrigger>Browse files</FileUploadTrigger>
          </FileUploadDropzone>
          <FileUploadList />
        </FileUpload>
      </Section>

      <Section id="icon-button" title="Icon button">
        <div className="flex items-center gap-2">
          <IconButton aria-label="Add" size="icon-sm">
            <PlusIcon aria-hidden="true" />
          </IconButton>
          <IconButton aria-label="Add" variant="outline">
            <PlusIcon aria-hidden="true" />
          </IconButton>
          <IconButton aria-label="Add" size="icon-lg" variant="secondary">
            <PlusIcon aria-hidden="true" />
          </IconButton>
        </div>
      </Section>
    </main>
  );
}
