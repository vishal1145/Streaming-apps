import { classNames } from "../classNames";
import { formatClock, formatDuration, shortenText } from "../formatters";
import { notify } from "../notify";
import { readInitials } from "../readInitials";
import { useToastStore } from "../toastStore";

describe("shared lib", () => {
  it("joins only the class names that apply", () => {
    expect(classNames("poster", false, null, undefined, "is-wide")).toBe("poster is-wide");
  });

  it("writes a running time and a timecode", () => {
    expect(formatDuration(6720)).toBe("1 h 52 min");
    expect(formatDuration(840)).toBe("14 min");
    expect(formatClock(724)).toBe("12:04");
    expect(formatClock(6724)).toBe("1:52:04");
  });

  it("shortens long text cleanly without trailing symbols", () => {
    expect(shortenText("Test Film", 38)).toBe("Test Film");
    expect(shortenText("LAAVAN (Music Video) Jasmine Sandlas _ Mofusion _ Pro", 38)).toBe(
      "LAAVAN (Music Video) Jasmine Sandlas\u00A0 .\u00A0.\u00A0.",
    );
    expect(shortenText("Hello world foo", 11)).toBe("Hello world\u00A0 .\u00A0.\u00A0.");
    expect(shortenText("OneSuperLongWordWithoutSpaces", 10)).toBe("OneSuperLo\u00A0 .\u00A0.\u00A0.");
  });

  it("reads initials from a name", () => {
    expect(readInitials("chandan kumar")).toBe("CK");
    expect(readInitials("  ")).toBe("K");
  });

  it("shows a toast, then takes it away", () => {
    jest.useFakeTimers();
    notify("Added to My list");

    expect(useToastStore.getState().toasts.map((toast) => toast.text)).toEqual(["Added to My list"]);
    jest.runAllTimers();
    expect(useToastStore.getState().toasts).toEqual([]);
    jest.useRealTimers();
  });
});
