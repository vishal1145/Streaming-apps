import { describe, expect, it } from "vitest";
import { listNavigation } from "../listNavigation";
import type { AdminModule } from "../types/module";

function Icon() {
  return null;
}

const MODULES: AdminModule[] = [
  { name: "dashboard", routes: [], navigation: [{ label: "Dashboard", path: "/", icon: Icon, group: "content" }] },
  {
    name: "titles",
    routes: [],
    capability: "manageTitles",
    navigation: [{ label: "Titles", path: "/titles", icon: Icon, group: "content" }],
  },
  {
    name: "admins",
    routes: [],
    capability: "manageAdmins",
    navigation: [{ label: "Admins", path: "/admins", icon: Icon, group: "content" }],
  },
  { name: "auth", routes: [] },
];

function labels(role: Parameters<typeof listNavigation>[1]) {
  return listNavigation(MODULES, role).map((entry) => entry.label);
}

describe("listNavigation", () => {
  it("shows an admin only the areas their role allows", () => {
    expect(labels("ADMIN")).toEqual(["Dashboard", "Titles"]);
  });

  it("shows a super admin every area", () => {
    expect(labels("SUPER_ADMIN")).toEqual(["Dashboard", "Titles", "Admins"]);
  });

  it("shows only open areas when nobody is signed in", () => {
    expect(labels(null)).toEqual(["Dashboard"]);
  });
});
