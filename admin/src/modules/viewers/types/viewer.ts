export type Viewer = Readonly<{
  id: string;
  name: string;
  email: string;
  signsInWith: "Google" | "Email code";
  country: string;
  joinedAt: string;
  lastSeenAt: string;
  watchHours: number;
  isBlocked: boolean;
}>;
