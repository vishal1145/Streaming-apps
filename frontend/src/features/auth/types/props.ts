export type SignInPanelProps = Readonly<{ onSignedIn: () => void; problemCode?: string }>;

export type SignInScreenProps = Readonly<{ problemCode?: string }>;

export type SignInOptions = Readonly<{ googleSignIn: boolean }>;

export type EmailStepProps = Readonly<{ onCodeSent: (email: string) => void }>;

export type CodeStepProps = Readonly<{ email: string; onSignedIn: () => void; onUseAnotherEmail: () => void }>;

export type SignInCode = Readonly<{ email: string; code: string }>;
