export const connectivityMessages = {
  offline: {
    title: "You're offline",
    body: "Films play again once you reconnect.",
  },
  online: {
    title: "Back online",
    body: "",
  },
  serverDown: {
    title: "We'll be right back",
    body: "Kissa isn't answering right now. This page reconnects on its own, so there's no need to refresh.",
    retry: "Try now",
  },
  actionNotSent: "You're offline, so that was not sent.",
  outcomeUnknown: "We couldn't confirm that. Please check before trying again.",
} as const;
