import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Timeline, TimelineItem } from "./timeline";

describe("Timeline", () => {
  it("is an ordered list of events", () => {
    render(
      <Timeline>
        <TimelineItem time="9:00" title="Order placed" />
        <TimelineItem status="current" title="Packed" />
        <TimelineItem status="upcoming" title="Delivered" />
      </Timeline>,
    );
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByText("9:00")).toBeInTheDocument();
  });

  it("marks only the current item with aria-current", () => {
    render(
      <Timeline>
        <TimelineItem title="A" />
        <TimelineItem status="current" title="B" />
      </Timeline>,
    );
    const [a, b] = screen.getAllByRole("listitem");
    expect(a).not.toHaveAttribute("aria-current");
    expect(b).toHaveAttribute("aria-current", "step");
  });

  it("complete items show a tick, upcoming are empty, icon overrides", () => {
    const { container } = render(
      <Timeline>
        <TimelineItem title="A" />
        <TimelineItem status="upcoming" title="B" />
        <TimelineItem icon={<svg data-testid="custom" />} title="C" />
      </Timeline>,
    );
    const markers = container.querySelectorAll("[data-slot=timeline-marker]");
    expect(markers[0]?.querySelector("svg")).not.toBeNull();
    expect(markers[1]?.querySelector("svg")).toBeNull();
    expect(markers[2]?.querySelector("[data-testid=custom]")).not.toBeNull();
  });

  it("shows a description", () => {
    render(
      <Timeline>
        <TimelineItem description="Left the warehouse" title="Shipped" />
      </Timeline>,
    );
    expect(screen.getByText("Left the warehouse")).toBeInTheDocument();
  });
});
