import { createFileRoute } from "@tanstack/react-router";
import { AtSignIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRequiredIndicator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/docs/forms")({
  component: FormsDocs,
});

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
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

function FormsDocs() {
  const [email, setEmail] = useState("not-an-email");
  const emailInvalid = !email.includes("@");

  return (
    <main className="p-10">
      <h1 className="text-3xl font-semibold tracking-tight">Form controls</h1>
      <p className="mt-2 text-muted-foreground">
        Input, Textarea, Label, Field and InputGroup. Inside a{" "}
        <code>Field</code>, controls pick up <code>invalid</code>,{" "}
        <code>disabled</code> and <code>required</code> automatically.
      </p>

      <Section id="input" title="Input">
        <Input aria-label="Default" placeholder="Default" type="text" />
        <Input aria-label="Small" placeholder="Small" size="sm" type="text" />
        <Input aria-label="Large" placeholder="Large" size="lg" type="text" />
        <Input
          aria-label="Disabled"
          disabled
          placeholder="Disabled"
          type="text"
        />
        <Input aria-label="File" type="file" />
      </Section>

      <Section id="textarea" title="Textarea">
        <Textarea aria-label="Message" placeholder="Write your message" />
        <Textarea aria-label="Small" placeholder="Small" size="sm" />
        <Textarea aria-label="Disabled" disabled placeholder="Disabled" />
      </Section>

      <Section id="label" title="Label">
        <div className="flex flex-col gap-2">
          <Label htmlFor="label-demo">Name</Label>
          <Input id="label-demo" placeholder="Ada Lovelace" type="text" />
        </div>
      </Section>

      <Section id="field" title="Field">
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input placeholder="ada" type="text" />
          <FieldDescription>Visible on your profile.</FieldDescription>
        </Field>
        <Field invalid={emailInvalid} required>
          <FieldLabel>
            Email <FieldRequiredIndicator />
          </FieldLabel>
          <Input
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            type="email"
            value={email}
          />
          <FieldError>Please enter a valid email.</FieldError>
        </Field>
        <Field disabled>
          <FieldLabel>Disabled</FieldLabel>
          <Input type="text" />
        </Field>
        <Field>
          <FieldLabel>Bio</FieldLabel>
          <Textarea placeholder="Tell us about yourself" />
          <FieldDescription>Max 500 characters.</FieldDescription>
        </Field>
      </Section>

      <Section id="input-group" title="Input group">
        <InputGroup>
          <InputGroupInput
            aria-label="Search"
            placeholder="Search"
            type="search"
          />
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Domain"
            placeholder="example"
            type="text"
          />
          <InputGroupAddon align="inline-end">
            <InputGroupText>.com</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupInput aria-label="Email" placeholder="name" type="text" />
          <InputGroupAddon>
            <AtSignIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Button aria-label="Verify" size="xs" variant="ghost">
              Verify
            </Button>
          </InputGroupAddon>
        </InputGroup>
        <InputGroup>
          <InputGroupTextarea
            aria-label="Comment"
            placeholder="Leave a comment"
          />
          <InputGroupAddon align="block-end">
            <InputGroupText>0 / 280</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </Section>
    </main>
  );
}
