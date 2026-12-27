import { describe, expect, it } from "vitest";
import { allowsCapability, grantsAdminAccess } from "../accessPolicy";

describe("accessPolicy", () => {
  it("lets admins and super admins into the console, and nobody else", () => {
    expect(grantsAdminAccess("ADMIN")).toBe(true);
    expect(grantsAdminAccess("SUPER_ADMIN")).toBe(true);
    expect(grantsAdminAccess("VIEWER")).toBe(false);
  });

  it("gives content work to admins and keeps account work for super admins", () => {
    expect(allowsCapability("ADMIN", "manageTitles")).toBe(true);
    expect(allowsCapability("ADMIN", "manageAdmins")).toBe(false);
    expect(allowsCapability("SUPER_ADMIN", "manageAdmins")).toBe(true);
    expect(allowsCapability("VIEWER", "manageTitles")).toBe(false);
  });
});
