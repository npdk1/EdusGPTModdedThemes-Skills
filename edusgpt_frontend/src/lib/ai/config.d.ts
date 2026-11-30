// Frontend declarations extracted from the public AI status contract.
export declare const PROVIDER_IDS: readonly ["stealth", "groq", "nvidia", "tokenharbor", "antigravity"];

export type ProviderId = (typeof PROVIDER_IDS)[number];

export type ProviderKind = "cloud" | "cli";

export type KeySource = "env" | "file" | "env.local" | "none";

export declare function publicAiStatus(): Promise<{
    provider: "stealth" | "groq" | "nvidia" | "tokenharbor" | "antigravity";
    providerLabel: string;
    /** Lets the header badge describe a CLI provider without inventing a key. */
    providerKind: ProviderKind;
    /** Only set when the active provider is a CLI one. */
    cli: {
        available: boolean;
        version: string | null;
    } | null;
    configured: boolean;
    keyHint: string | null;
    keySource: KeySource;
    model: string;
    baseUrl: string;
    availableModels: string[];
    providers: {
        id: "stealth" | "groq" | "nvidia" | "tokenharbor" | "antigravity";
        kind: ProviderKind;
        label: string;
        keyHintPrefix: string | undefined;
        signupUrl: string;
        docs: string;
        defaultModel: string;
        modelChoices: string[];
        keyHint: string | null;
        keySource: KeySource;
        cli: {
            available: boolean;
            version: string | null;
        } | null;
        model: string;
        baseUrl: string;
        trustedModels: string[];
    }[];
    /**
     * CLI providers are grouped in the UI but not routable yet. Sent as data so
     * the setup screen renders the empty group rather than inventing the list.
     */
    plannedCliProviders: ({
        id: "claude-code";
        label: "Claude Code CLI";
        note: "chạy `claude` trên máy bạn";
    } | {
        id: "gemini-cli";
        label: "Gemini CLI";
        note: "chạy `gemini` trên máy bạn";
    } | {
        id: "codex-cli";
        label: "Codex CLI";
        note: "chạy `codex` trên máy bạn";
    } | {
        id: "ollama";
        label: "Ollama";
        note: "model chạy hoàn toàn offline";
    })[];
    lastValidatedAt: string | null;
    lastValidationOk: boolean | null;
    lastValidationMessage: string | null;
    envFile: string;
}>;

export type PublicAiStatus = Awaited<ReturnType<typeof publicAiStatus>>;
