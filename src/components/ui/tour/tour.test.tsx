import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tour, type TourStep, useTour } from "./tour";

const steps: TourStep[] = [
  {
    actions: [{ action: "next", label: "Start" }],
    description: "A quick look around.",
    id: "welcome",
    title: "Welcome",
    type: "dialog",
  },
  {
    actions: [
      { action: "prev", label: "Back" },
      { action: "dismiss", label: "Finish" },
    ],
    description: "You are done.",
    id: "done",
    title: "All set",
    type: "dialog",
  },
];

function Demo() {
  const tour = useTour({ steps });
  return (
    <>
      <button onClick={() => tour.start()} type="button">
        Begin
      </button>
      <Tour tour={tour} />
    </>
  );
}

const closed = () => {
  const content = document.querySelector("[data-slot=tour-content]");
  return !content || content.getAttribute("data-state") === "closed";
};

describe("Tour", () => {
  it("is closed until started", () => {
    render(<Demo />);
    expect(screen.queryByText("Welcome")).toBeNull();
  });

  it("starts on the first step with title, description and actions", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    expect(await screen.findByText("Welcome")).toBeInTheDocument();
    expect(screen.getByText("A quick look around.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });

  it("moves forward and back with the actions", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    await userEvent.click(await screen.findByRole("button", { name: "Start" }));
    expect(await screen.findByText("All set")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(await screen.findByText("Welcome")).toBeInTheDocument();
  });

  it("finishing dismisses the tour", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    await userEvent.click(await screen.findByRole("button", { name: "Start" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Finish" }),
    );
    await waitFor(() => expect(closed()).toBe(true));
  });

  it("the close button is named and closes the tour", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    await userEvent.click(
      await screen.findByRole("button", { name: "Close tour" }),
    );
    await waitFor(() => expect(closed()).toBe(true));
  });
});

describe("Tour buttons", () => {
  it("the forward action is the primary button even when Skip comes last", async () => {
    function Skipper() {
      const tour = useTour({
        steps: [
          {
            actions: [
              { action: "next", label: "Go" },
              { action: "skip", label: "Skip" },
            ],
            description: "d",
            id: "a",
            title: "A",
            type: "dialog",
          },
          {
            actions: [{ action: "dismiss", label: "Done" }],
            description: "d",
            id: "b",
            title: "B",
            type: "dialog",
          },
        ],
      });
      return (
        <>
          <button onClick={() => tour.start()} type="button">
            Begin
          </button>
          <Tour tour={tour} />
        </>
      );
    }
    render(<Skipper />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    const go = await screen.findByRole("button", { name: "Go" });
    expect(go.className).toContain("bg-primary");
    expect(
      screen.getByRole("button", { name: "Skip" }).className,
    ).not.toContain("bg-primary");
  });

  it("the card is layered above the backdrop", async () => {
    render(<Demo />);
    await userEvent.click(screen.getByRole("button", { name: "Begin" }));
    await screen.findByText("Welcome");
    expect(document.querySelector("[data-part=backdrop]")?.className).toContain(
      "z-100!",
    );
    expect(
      document.querySelector("[data-part=positioner]")?.className,
    ).toContain("z-101!");
  });
});
