export type EmailStepProps = Readonly<{ onCodeSent: (email: string) => void }>;

export type CodeStepProps = Readonly<{ email: string; onChangeEmail: () => void }>;
