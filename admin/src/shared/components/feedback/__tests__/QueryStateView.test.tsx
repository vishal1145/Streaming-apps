import { useQuery } from "@tanstack/react-query";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@test/renderWithProviders";
import { describe, expect, it } from "vitest";
import { QueryStateView } from "../QueryStateView";

function Films({ load }: { load: () => Promise<string[]> }) {
  const filmsQuery = useQuery({ queryKey: ["films"], queryFn: load });

  return (
    <QueryStateView query={filmsQuery} isEmpty={(films) => films.length === 0}>
      {(films) => <p>{films.join(", ")}</p>}
    </QueryStateView>
  );
}

describe("QueryStateView", () => {
  it("shows the data once it loads", async () => {
    renderWithProviders(<Films load={() => Promise.resolve(["Tea Hill"])} />);

    expect(screen.getByText("Loading…")).toBeInTheDocument();
    expect(await screen.findByText("Tea Hill")).toBeInTheDocument();
  });

  it("shows an empty message when there is nothing", async () => {
    renderWithProviders(<Films load={() => Promise.resolve([])} />);

    expect(await screen.findByText("Nothing to show yet.")).toBeInTheDocument();
  });

  it("shows the error with a retry button", async () => {
    renderWithProviders(<Films load={() => Promise.reject(new Error("The server ran into a problem."))} />);

    expect(await screen.findByRole("alert")).toHaveTextContent("The server ran into a problem.");
    expect(screen.getByRole("button", { name: "Retry" })).toBeInTheDocument();
  });
});
