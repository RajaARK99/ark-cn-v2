import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { QrCode } from "./qr-code";

describe("QrCode", () => {
  it("renders an image-like frame named by its label", () => {
    render(
      <QrCode label="QR code for the invoice" value="https://example.com" />,
    );
    expect(
      screen.getByRole("img", { name: "QR code for the invoice" }),
    ).toBeInTheDocument();
  });

  it("draws a pattern for the value", () => {
    const { container } = render(<QrCode value="hello" />);
    expect(container.querySelector("svg path")).not.toBeNull();
  });

  it("different values give different patterns", () => {
    const a = render(<QrCode value="aaaa" />);
    const b = render(<QrCode value="zzzz-longer-value" />);
    expect(a.container.querySelector("svg path")?.getAttribute("d")).not.toBe(
      b.container.querySelector("svg path")?.getAttribute("d"),
    );
  });

  it("sizes the code in pixels", () => {
    render(<QrCode label="q" size={200} value="x" />);
    expect(screen.getByRole("img", { name: "q" })).toHaveStyle({
      height: "200px",
      width: "200px",
    });
  });

  it("shows an overlay in the middle", () => {
    render(<QrCode overlay={<span>logo</span>} value="x" />);
    expect(screen.getByText("logo")).toBeInTheDocument();
  });

  it("has a download button when given a file name", () => {
    render(<QrCode downloadName="invoice" value="x" />);
    expect(
      screen.getByRole("button", { name: "Download QR code" }),
    ).toBeInTheDocument();
  });

  it("has no download button by default", () => {
    render(<QrCode value="x" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("QrCode colours", () => {
  it("colours the pattern and the background", () => {
    const { container } = render(
      <QrCode background="#fef3c7" color="#b45309" value="x" />,
    );
    expect(container.querySelector("svg path")).toHaveStyle({
      fill: "#b45309",
    });
    expect(container.querySelector("[data-slot=qr-code] > div")).toHaveStyle({
      background: "#fef3c7",
    });
  });

  it("a gradient defines a linear gradient and fills with it", () => {
    const { container } = render(
      <QrCode gradient={["#ef4444", "#3b82f6"]} value="x" />,
    );
    expect(container.querySelector("linearGradient")).not.toBeNull();
    expect(
      container.querySelector("svg path")?.getAttribute("style"),
    ).toContain("url(");
  });

  it("rounded and padding", () => {
    const { container } = render(
      <QrCode padding={20} rounded={false} value="x" />,
    );
    const box = container.querySelector(
      "[data-slot=qr-code] > div",
    ) as HTMLElement;
    expect(box.className).toContain("rounded-none");
    expect(box).toHaveStyle({ padding: "20px" });
  });
});
