import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { useRowSelection } from "@/shared/hooks/useRowSelection";
import { useSortOrder } from "@/shared/hooks/useSortOrder";
import { DataTable } from "../data/DataTable";
import { Pager } from "../data/Pager";
import { SelectField } from "../form/SelectField";
import { Switch } from "../form/Switch";
import { ConfirmDialog } from "../overlay/ConfirmDialog";
import { Meter } from "../ui/Meter";
import { Tabs } from "../ui/Tabs";
import { TextField } from "../ui/TextField";

const FILMS = [
  { id: "tea", name: "Tea Hill", views: 1200 },
  { id: "market", name: "Night Market", views: 5400 },
];

function FilmTable() {
  const selection = useRowSelection<string>();
  const { sortOrder, sortBy } = useSortOrder({ sortBy: "name", direction: "asc" });

  return (
    <>
      <p>{selection.selectedCount} selected</p>
      <DataTable
        caption="Films"
        rows={FILMS}
        readRowId={(film) => film.id}
        sortOrder={sortOrder}
        onSort={sortBy}
        selection={selection}
        columns={[
          { key: "name", header: "Name", isSortable: true, renderCell: (film) => film.name },
          { key: "views", header: "Views", isNumeric: true, renderCell: (film) => film.views },
        ]}
      />
    </>
  );
}

function SwitchUnderTest() {
  const [isOn, setIsOn] = useState(false);
  return <Switch label="Allow comments" isOn={isOn} onToggle={setIsOn} />;
}

function TabsUnderTest() {
  const [activeId, setActiveId] = useState("videos");
  return (
    <Tabs
      label="Title sections"
      activeId={activeId}
      onSelect={setActiveId}
      tabs={[
        { id: "videos", label: "Videos" },
        { id: "details", label: "Details" },
      ]}
    />
  );
}

describe("fields", () => {
  it("ties the label, the hint and the error to the input", () => {
    render(<TextField label="Email" error="Enter a valid email" hint="We send a code here" />);
    const input = screen.getByLabelText("Email");

    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Enter a valid email");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
  });

  it("offers every option of a select", () => {
    render(
      <SelectField
        label="Language"
        defaultValue="ta"
        options={[
          { value: "hi", label: "Hindi" },
          { value: "ta", label: "Tamil" },
        ]}
      />,
    );

    expect(screen.getByLabelText("Language")).toHaveValue("ta");
    expect(screen.getAllByRole("option")).toHaveLength(2);
  });

  it("flips a switch", async () => {
    render(<SwitchUnderTest />);
    const control = screen.getByRole("switch", { name: "Allow comments" });

    await userEvent.click(control);

    expect(control).toBeChecked();
  });
});

describe("tabs and meter", () => {
  it("moves to the next tab with the arrow key", async () => {
    render(<TabsUnderTest />);
    screen.getByRole("tab", { name: "Videos" }).focus();

    await userEvent.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Details" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "Details" })).toHaveFocus();
  });

  it("reports how full a meter is", () => {
    render(<Meter label="Disk" value={1.42} max={2} valueText="1.42 of 2 TB" />);

    expect(screen.getByRole("meter", { name: "Disk" })).toHaveAttribute("aria-valuetext", "1.42 of 2 TB");
  });
});

describe("table", () => {
  it("lists the rows under their headers", () => {
    render(<FilmTable />);
    const table = screen.getByRole("table", { name: "Films" });

    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(within(table).getByText("Night Market")).toBeInTheDocument();
  });

  it("says which way a column is sorted, and flips it", async () => {
    render(<FilmTable />);
    const header = screen.getByRole("columnheader", { name: /Name/u });

    expect(header).toHaveAttribute("aria-sort", "ascending");
    await userEvent.click(within(header).getByRole("button"));
    expect(header).toHaveAttribute("aria-sort", "descending");
  });

  it("selects one row or every row", async () => {
    render(<FilmTable />);

    await userEvent.click(screen.getAllByRole("checkbox", { name: "Select this row" })[0] as HTMLElement);
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "Select every row" })).toBePartiallyChecked();

    await userEvent.click(screen.getByRole("checkbox", { name: "Select every row" }));
    expect(screen.getByText("2 selected")).toBeInTheDocument();
  });

  it("hides the pager when there is one page, and stops at the ends", async () => {
    const onGoToPage = vi.fn();
    const { rerender } = render(<Pager page={0} pageCount={1} onGoToPage={onGoToPage} />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();

    rerender(<Pager page={0} pageCount={3} onGoToPage={onGoToPage} />);
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onGoToPage).toHaveBeenCalledWith(1);
  });
});

describe("confirm dialog", () => {
  it("asks before a dangerous action and reports the answer", async () => {
    const onConfirm = vi.fn();
    const onCancel = vi.fn();
    render(
      <ConfirmDialog
        isOpen
        title="Delete this title?"
        message="Its videos are removed too."
        confirmLabel="Delete"
        isDangerous
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    );
    const dialog = screen.getByRole("dialog", { name: "Delete this title?" });

    await userEvent.click(within(dialog).getByRole("button", { name: "Delete" }));
    await userEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));

    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onCancel).toHaveBeenCalledOnce();
  });
});
