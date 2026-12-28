import { APP_ROUTES } from "@/shared/constants/appRoutes";
import type { HomeIntroText } from "../types/home";

export const HOME_INTRO_BY_STATUS: Readonly<Record<"signedIn" | "guest", HomeIntroText>> = {
  signedIn: {
    heading: "Welcome back",
    explanation: "Your list and the films you have started are kept for you on every device.",
    action: "Open My list",
    address: APP_ROUTES.myList,
    tone: "solid",
  },
  guest: {
    heading: "Original stories, free to watch",
    explanation: "Browse everything without an account. Make a free one to watch full films and keep your place.",
    action: "Sign up free",
    address: APP_ROUTES.signIn,
    tone: "accent",
  },
};
