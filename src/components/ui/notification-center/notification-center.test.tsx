import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  NotificationCenter,
  type NotificationItem,
} from "./notification-center";

const items: NotificationItem[] = [
  {
    description: "Pay by Friday",
    id: "1",
    read: false,
    time: "5m ago",
    title: "Invoice due",
  },
  { id: "2", read: false, title: "New comment" },
  { id: "3", read: true, title: "Welcome", href: "/welcome" },
];

function Stateful() {
  const [list, setList] = useState(items);
  return (
    <NotificationCenter
      notifications={list}
      onClear={() => setList([])}
      onDismiss={(id) => setList((l) => l.filter((n) => n.id !== id))}
      onMarkAllRead={() => setList((l) => l.map((n) => ({ ...n, read: true })))}
      onMarkRead={(id) =>
        setList((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n)))
      }
      onMarkUnread={(id) =>
        setList((l) => l.map((n) => (n.id === id ? { ...n, read: false } : n)))
      }
    />
  );
}

const open = async () =>
  userEvent.click(screen.getByRole("button", { name: /^Notifications/ }));

describe("NotificationCenter", () => {
  it("the bell announces the unread count and shows a badge", () => {
    const { container } = render(<Stateful />);
    expect(
      screen.getByRole("button", { name: "Notifications (2 Unread)" }),
    ).toBeInTheDocument();
    expect(
      container.querySelector("[data-slot=notification-badge]"),
    ).toHaveTextContent("2");
  });

  it("has no badge when everything is read", () => {
    const { container } = render(
      <NotificationCenter
        notifications={items.map((n) => ({ ...n, read: true }))}
      />,
    );
    expect(
      container.querySelector("[data-slot=notification-badge]"),
    ).toBeNull();
    expect(
      screen.getByRole("button", { name: "Notifications" }),
    ).toBeInTheDocument();
  });

  it("opens a list of notifications", async () => {
    render(<Stateful />);
    await open();
    expect(await screen.findByText("Invoice due")).toBeInTheDocument();
    expect(screen.getByText("Pay by Friday")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Welcome" })).toHaveAttribute(
      "href",
      "/welcome",
    );
  });

  it("marks one as read and updates the badge", async () => {
    render(<Stateful />);
    await open();
    const row = (await screen.findByText("Invoice due")).closest(
      "li",
    ) as HTMLElement;
    await userEvent.click(
      within(row).getByRole("button", { name: "Mark as read" }),
    );
    expect(
      screen.getByRole("button", { name: "Notifications (1 Unread)" }),
    ).toBeInTheDocument();
    expect(
      within(row).getByRole("button", { name: "Mark as unread" }),
    ).toBeInTheDocument();
  });

  it("marks all as read", async () => {
    render(<Stateful />);
    await open();
    await userEvent.click(
      await screen.findByRole("button", { name: "Mark all as read" }),
    );
    expect(
      screen.getByRole("button", { name: "Notifications" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mark all as read" }),
    ).toBeDisabled();
  });

  it("filters to unread", async () => {
    render(<Stateful />);
    await open();
    await userEvent.click(
      await screen.findByRole("button", { name: /^Unread \(2\)/ }),
    );
    expect(screen.queryByText("Welcome")).toBeNull();
    expect(screen.getByText("New comment")).toBeInTheDocument();
  });

  it("dismisses a notification", async () => {
    render(<Stateful />);
    await open();
    const row = (await screen.findByText("New comment")).closest(
      "li",
    ) as HTMLElement;
    await userEvent.click(within(row).getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByText("New comment")).toBeNull();
  });

  it("clears all and shows the empty state", async () => {
    render(<Stateful />);
    await open();
    await userEvent.click(
      await screen.findByRole("button", { name: "Clear all" }),
    );
    expect(screen.getByText("You are all caught up.")).toBeInTheDocument();
  });

  it("calls handlers without owning state", async () => {
    const onMarkRead = vi.fn();
    render(
      <NotificationCenter notifications={items} onMarkRead={onMarkRead} />,
    );
    await open();
    const row = (await screen.findByText("Invoice due")).closest(
      "li",
    ) as HTMLElement;
    await userEvent.click(
      within(row).getByRole("button", { name: "Mark as read" }),
    );
    expect(onMarkRead).toHaveBeenCalledWith("1");
  });
});
