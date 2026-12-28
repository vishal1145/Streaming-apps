export type SignInStage = "email" | "code";

export type SignInCode = Readonly<{ email: string; code: string }>;

export type SignInOptions = Readonly<{ googleSignIn: boolean }>;
