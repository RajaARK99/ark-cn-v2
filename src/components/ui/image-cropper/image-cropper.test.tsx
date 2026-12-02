import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ImageCropper } from "./image-cropper";

const src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg'/>";

describe("ImageCropper", () => {
  it("renders the image with its description", () => {
    render(<ImageCropper alt="Sunset" src={src} />);
    expect(screen.getByAltText("Sunset")).toBeInTheDocument();
  });

  it("has a selection with eight handles", () => {
    const { container } = render(<ImageCropper alt="x" src={src} />);
    expect(container.querySelector("[data-part=selection]")).not.toBeNull();
    expect(container.querySelectorAll("[data-part=handle]")).toHaveLength(8);
  });

  it("circle shape marks the selection", () => {
    const { container } = render(
      <ImageCropper alt="x" shape="circle" src={src} />,
    );
    expect(container.querySelector("[data-part=selection]")).toHaveAttribute(
      "data-shape",
      "circle",
    );
  });

  it("has rule-of-thirds grid lines", () => {
    const { container } = render(<ImageCropper alt="x" src={src} />);
    expect(container.querySelectorAll("[data-part=grid]")).toHaveLength(2);
  });

  it("merges custom classes", () => {
    const { container } = render(
      <ImageCropper alt="x" className="max-w-sm" src={src} />,
    );
    expect(
      container.querySelector("[data-slot=image-cropper]")?.className,
    ).toContain("max-w-sm");
  });
});
