import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Carousel,
  CarouselControls,
  CarouselItem,
  CarouselSlides,
} from "./carousel";

function Demo(props: Partial<React.ComponentProps<typeof Carousel>>) {
  return (
    <Carousel slideCount={3} {...props}>
      <CarouselSlides>
        {["One", "Two", "Three"].map((t, i) => (
          <CarouselItem index={i} key={t}>
            {t}
          </CarouselItem>
        ))}
      </CarouselSlides>
      <CarouselControls />
    </Carousel>
  );
}

const dots = () => screen.getAllByRole("button", { name: /^Go to slide/ });

describe("Carousel", () => {
  it("renders every slide and a dot per page", () => {
    render(<Demo />);
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.getByText("Three")).toBeInTheDocument();
    expect(dots()).toHaveLength(3);
  });

  // Moving between pages scrolls the track, which needs real layout, so these tests
  // check the state the page prop produces rather than the scrolling itself.
  it("marks the dot of the current page", () => {
    render(<Demo page={1} />);
    const current = dots().filter((d) => d.hasAttribute("data-current"));
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveAccessibleName("Go to slide 2");
  });

  it("loop keeps both buttons enabled", () => {
    render(<Demo loop page={0} />);
    expect(
      screen.getByRole("button", { name: "Previous slide" }),
    ).not.toHaveAttribute("data-disabled");
  });

  it("dots can be hidden", () => {
    render(
      <Carousel slideCount={2}>
        <CarouselSlides>
          <CarouselItem index={0}>A</CarouselItem>
          <CarouselItem index={1}>B</CarouselItem>
        </CarouselSlides>
        <CarouselControls showDots={false} />
      </Carousel>,
    );
    expect(
      screen.queryAllByRole("button", { name: /^Go to slide/ }),
    ).toHaveLength(0);
  });

  it("labels can be translated", () => {
    render(
      <Carousel slideCount={2}>
        <CarouselSlides>
          <CarouselItem index={0}>A</CarouselItem>
          <CarouselItem index={1}>B</CarouselItem>
        </CarouselSlides>
        <CarouselControls nextLabel="Suivant" previousLabel="Précédent" />
      </Carousel>,
    );
    expect(screen.getByRole("button", { name: "Suivant" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Précédent" }),
    ).toBeInTheDocument();
  });
});
