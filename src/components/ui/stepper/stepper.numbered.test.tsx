import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import {
  Stepper,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPrev,
} from "./stepper";

const titles = ["One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

function Windowed({ defaultStep = 2 }: { defaultStep?: number }) {
  return (
    <Stepper
      count={titles.length}
      defaultStep={defaultStep}
      maxVisible={6}
      variant="numbered"
    >
      <StepperList>
        {titles.map((t, i) => (
          <StepperItem index={i} key={t} title={t} />
        ))}
      </StepperList>
      <StepperPrev>Back</StepperPrev>
      <StepperNext>Next</StepperNext>
    </Stepper>
  );
}

describe("Stepper numbered", () => {
  it("keeps the number in finished steps and adds a tick badge", () => {
    const { container } = render(
      <Stepper count={3} defaultStep={1} variant="numbered">
        <StepperList>
          <StepperItem index={0} title="A" />
          <StepperItem index={1} title="B" />
          <StepperItem index={2} title="C" />
        </StepperList>
      </Stepper>,
    );
    const indicators = [
      ...container.querySelectorAll("[data-slot=stepper-indicator]"),
    ];
    expect(indicators[0]?.textContent).toBe("1");
    expect(
      indicators[0]?.querySelector("[data-slot=stepper-badge]"),
    ).not.toBeNull();
    expect(
      indicators[1]?.querySelector("[data-slot=stepper-badge]"),
    ).toBeNull();
    // one continuous line: a connector after every step but the last
    expect(
      container.querySelectorAll("[data-slot=stepper-separator]"),
    ).toHaveLength(2);
  });

  it("shows only maxVisible steps and a 'more steps' button", () => {
    render(<Windowed />);
    expect(screen.getAllByRole("tab")).toHaveLength(6);
    expect(screen.queryByText("Seven")).toBeNull();
    expect(
      screen.getByRole("button", { name: "2 more steps" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /previous/ })).toBeNull();
  });

  it("reveals the later steps and then offers the earlier ones", async () => {
    render(<Windowed />);
    await userEvent.click(screen.getByRole("button", { name: "2 more steps" }));
    expect(screen.getByText("Eight")).toBeInTheDocument();
    expect(screen.queryByText("One")).toBeNull();
    await userEvent.click(
      screen.getByRole("button", { name: "2 previous steps" }),
    );
    expect(screen.getByText("One")).toBeInTheDocument();
  });

  it("moves the window to follow the current step", async () => {
    render(<Windowed defaultStep={5} />);
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(await screen.findByText("Eight")).toBeInTheDocument();
  });

  it("uses singular wording for one hidden step", () => {
    render(
      <Stepper count={4} defaultStep={0} maxVisible={3} variant="numbered">
        <StepperList>
          {["A", "B", "C", "D"].map((t, i) => (
            <StepperItem index={i} key={t} title={t} />
          ))}
        </StepperList>
      </Stepper>,
    );
    expect(
      screen.getByRole("button", { name: "1 more step" }),
    ).toBeInTheDocument();
  });

  it("ignores maxVisible for other variants", () => {
    render(
      <Stepper count={4} defaultStep={0} maxVisible={2} variant="default">
        <StepperList>
          {["A", "B", "C", "D"].map((t, i) => (
            <StepperItem index={i} key={t} title={t} />
          ))}
        </StepperList>
      </Stepper>,
    );
    expect(screen.getAllByRole("tab")).toHaveLength(4);
  });
});

describe("Stepper vertical alignment", () => {
  it("centres the connector under the indicator", () => {
    for (const [variant, ms] of [
      ["default", "ms-[13.5px]"],
      ["icons", "ms-[19.5px]"],
      ["dots", "ms-[4.5px]"],
      ["centered", "ms-[15.5px]"],
    ] as const) {
      const { container, unmount } = render(
        <Stepper
          count={2}
          defaultStep={0}
          orientation="vertical"
          variant={variant}
        >
          <StepperList>
            <StepperItem index={0} title="A" />
            <StepperItem index={1} title="B" />
          </StepperList>
        </Stepper>,
      );
      expect(
        container.querySelector("[data-slot=stepper-separator]")?.className,
      ).toContain(ms);
      // vertical steps always lay the title beside the indicator
      expect(
        container.querySelector("[data-slot=stepper-trigger]")?.className,
      ).not.toContain("flex-col");
      unmount();
    }
  });
});
