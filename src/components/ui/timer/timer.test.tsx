import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Timer } from "./timer";

const items = () =>
  [...document.querySelectorAll("[data-part=item]")].map((e) => e.textContent);

describe("Timer", () => {
  it("shows the start time of a countdown", () => {
    render(<Timer countdown startMs={90_000} />);
    expect(items()).toEqual(["00", "01", "30"]);
  });

  it("shows only the chosen units", () => {
    render(<Timer countdown startMs={90_000} units={["minutes", "seconds"]} />);
    expect(items()).toEqual(["01", "30"]);
    expect(screen.queryByText("hours")).toBeNull();
  });

  it("labels each unit", () => {
    render(<Timer countdown startMs={1000} />);
    expect(screen.getByText("hours")).toBeInTheDocument();
    expect(screen.getByText("seconds")).toBeInTheDocument();
  });

  it("controls: start, pause, resume and reset", async () => {
    render(<Timer controls countdown startMs={60_000} />);
    await userEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Pause" }));
    expect(screen.getByRole("button", { name: "Resume" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("button", { name: "Start" })).toBeInTheDocument();
  });

  it("has no buttons unless controls is set", () => {
    render(<Timer countdown startMs={1000} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
