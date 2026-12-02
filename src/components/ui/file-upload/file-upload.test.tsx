import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadList,
  FileUploadTrigger,
} from "./file-upload";

function Demo(props: {
  onFileAccept?: (d: unknown) => void;
  maxFiles?: number;
}) {
  return (
    <FileUpload {...props}>
      <FileUploadDropzone>Drop files here</FileUploadDropzone>
      <FileUploadTrigger>Browse</FileUploadTrigger>
      <FileUploadList />
    </FileUpload>
  );
}

const file = (name: string, size = 2048) =>
  new File([new Uint8Array(size)], name, { type: "text/plain" });

describe("FileUpload", () => {
  it("renders the dropzone and trigger", () => {
    render(<Demo />);
    expect(screen.getByText("Drop files here")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Browse" })).toBeInTheDocument();
  });

  it("lists accepted files with a formatted size", async () => {
    const onFileAccept = vi.fn();
    const { container } = render(<Demo onFileAccept={onFileAccept} />);
    const input = container.querySelector(
      "input[type=file]",
    ) as HTMLInputElement;
    await userEvent.upload(input, file("report.txt"));
    expect(await screen.findByText("report.txt")).toBeInTheDocument();
    expect(screen.getByText("2.0 KB")).toBeInTheDocument();
    expect(onFileAccept).toHaveBeenCalled();
  });

  it("removes a file with its delete button", async () => {
    const { container } = render(<Demo />);
    const input = container.querySelector(
      "input[type=file]",
    ) as HTMLInputElement;
    await userEvent.upload(input, file("a.txt"));
    await userEvent.click(
      await screen.findByRole("button", { name: "Remove a.txt" }),
    );
    expect(screen.queryByText("a.txt")).not.toBeInTheDocument();
  });
});
