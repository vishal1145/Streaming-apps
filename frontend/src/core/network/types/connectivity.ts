export type ConnectivityStatus = "online" | "offline" | "serverDown";

export type Connectivity = Readonly<{ status: ConnectivityStatus }>;
