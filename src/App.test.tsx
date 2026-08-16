import { act, render, screen } from "@testing-library/react";
import App from "./App";

describe("SouzaLabz landing page", () => {
  it("renders the central next-phase message", () => {
    render(<App />);

    expect(screen.getByText("SOUZALABZ", { selector: ".hero-wordmark" })).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /things are\s*changing\./i }),
    ).toBeVisible();
    expect(
      screen.getByText("SouzaLabz is entering its next phase."),
    ).toBeVisible();
    expect(screen.getByText("Stay tuned.")).toBeVisible();
  });

  it("uses verified external destinations", () => {
    render(<App />);

    const telegram = screen.getByRole("link", { name: /^telegram:/i });
    const cults = screen.getByRole("link", { name: /^cults3d:/i });

    expect(telegram).toHaveAttribute("href", "https://t.me/souzalabzchat");
    expect(cults).toHaveAttribute(
      "href",
      "https://cults3d.com/en/users/NikkaSouza",
    );
    expect(telegram).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(cults).toHaveAttribute("target", "_blank");
  });

  it("keeps decorative depth out of the accessibility tree", () => {
    const { container } = render(<App />);

    expect(container.querySelector(".space-background")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(container.querySelector("main")).toBeInTheDocument();
    expect(container.querySelector(".lateral-transition")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    const destinations = container.querySelector<HTMLElement>(".destinations");
    const footer = container.querySelector<HTMLElement>(
      ".destinations__footer",
    );

    expect(destinations).toContainElement(footer);
  });

  it("does not introduce themed interface language", () => {
    const { container } = render(<App />);
    const copy = container.textContent?.toLowerCase() ?? "";

    expect(copy).not.toMatch(
      /\b(signal|transmission|void|mission|command|coordinates|frequency|beacon|telemetry|launch|spacecraft)\b/,
    );
  });

  it("responds when reduced motion changes while the page is open", () => {
    let prefersReducedMotion = false;
    const changeListeners = new Set<EventListener>();
    const matchMediaMock = vi.mocked(window.matchMedia);
    const originalImplementation = matchMediaMock.getMockImplementation();

    matchMediaMock.mockImplementation((query: string) =>
      ({
        get matches() {
          return query.includes("prefers-reduced-motion")
            ? prefersReducedMotion
            : false;
        },
        media: query,
        onchange: null,
        addEventListener: (
          eventName: string,
          listener: EventListenerOrEventListenerObject,
        ) => {
          if (eventName === "change" && typeof listener === "function") {
            changeListeners.add(listener);
          }
        },
        removeEventListener: (
          eventName: string,
          listener: EventListenerOrEventListenerObject,
        ) => {
          if (eventName === "change" && typeof listener === "function") {
            changeListeners.delete(listener);
          }
        },
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(() => true),
      }) as MediaQueryList,
    );

    const { container, unmount } = render(<App />);
    const transition = container.querySelector(".depth-transition");

    expect(transition).not.toHaveClass("is-reduced");

    act(() => {
      prefersReducedMotion = true;
      changeListeners.forEach((listener) => listener(new Event("change")));
    });

    expect(transition).toHaveClass("is-reduced");

    unmount();
    matchMediaMock.mockImplementation(originalImplementation!);
  });
});
