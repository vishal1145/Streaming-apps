import { fireEvent, render, screen } from "@testing-library/react";
import { TextField } from "../form/TextField";
import { Shelf } from "../layout/Shelf";
import { Dialog } from "../overlay/Dialog";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Poster } from "../ui/Poster";

describe("viewer building blocks", () => {
  it("shows the same title and label on every poster", () => {
    render(<Poster title="Tea Hill" imageUrl="http://localhost:4000/media/tea/poster.jpg" />);

    expect(screen.getByText("Tea Hill")).toBeInTheDocument();
    expect(screen.getByText("Kissa original")).toBeInTheDocument();
  });

  it("opens a shelf out and folds it back", () => {
    render(
      <Shelf title="Trending now" canShowAll>
        <p>First poster</p>
      </Shelf>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Show all" }));

    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });

  it("tells a screen reader whether a chip is pressed", () => {
    const onPress = jest.fn();
    render(<Chip label="Shorts" isPressed onPress={onPress} />);
    const chip = screen.getByRole("button", { name: "Shorts" });

    fireEvent.click(chip);

    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("cannot be pressed twice while it is busy", () => {
    render(<Button isBusy>Sign up free</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });

  it("ties an error to its field", () => {
    render(<TextField label="Email" error="Enter a valid email" />);

    expect(screen.getByLabelText("Email")).toBeInvalid();
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
  });

  it("opens a dialog under its title", () => {
    render(
      <Dialog isOpen title="Start watching" onClose={jest.fn()}>
        Make a free account to watch the full film.
      </Dialog>,
    );

    expect(screen.getByRole("dialog", { name: "Start watching" })).toBeInTheDocument();
  });
});
