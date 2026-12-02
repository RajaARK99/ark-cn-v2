import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stat } from "./stat";

describe("Stat", () => {
  it("shows label and value", () => {
    render(<Stat label="Revenue" value="$45,231" />);
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("$45,231")).toBeInTheDocument();
  });

  it("positive trend reads as up", () => {
    const { container } = render(
      <Stat label="x" trend={12.5} trendLabel="vs last month" value="1" />,
    );
    const trend = container.querySelector("[data-slot=stat-trend]");
    expect(trend).toHaveAttribute("data-trend", "up");
    expect(trend).toHaveTextContent("Up 12.5%");
    expect(screen.getByText("vs last month")).toBeInTheDocument();
  });

  it("negative trend reads as down with the absolute value", () => {
    const { container } = render(<Stat label="x" trend={-3} value="1" />);
    const trend = container.querySelector("[data-slot=stat-trend]");
    expect(trend).toHaveAttribute("data-trend", "down");
    expect(trend).toHaveTextContent("Down 3%");
  });

  it("omits the footer without trend or description", () => {
    const { container } = render(<Stat label="x" value="1" />);
    expect(container.querySelector("[data-slot=stat-trend]")).toBeNull();
  });

  it("shows a description", () => {
    render(<Stat description="Last 30 days" label="x" value="1" />);
    expect(screen.getByText("Last 30 days")).toBeInTheDocument();
  });
});
