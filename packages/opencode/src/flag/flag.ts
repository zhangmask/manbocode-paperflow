import { Config } from "effect"

function truthy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "true" || value === "1"
}

function falsy(key: string) {
  const value = process.env[key]?.toLowerCase()
  return value === "false" || value === "0"
}

function number(key: string) {
  const value = process.env[key]
  if (!value) return undefined
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined
}

const MANBOCODE_EXPERIMENTAL = truthy("MANBOCODE_EXPERIMENTAL")

// Defaults to false. When enabled, manbocode runs in pure mode:
//   — does NOT inherit Claude Code's settings (CLAUDE.md, ~/.claude/skills, etc.)
//   — does NOT pick up provider API keys from environment variables
// Set MANBOCODE_PURE=true to disable .claude inheritance and env-based
// provider auto-detection.
const MANBOCODE_PURE = truthy("MANBOCODE_PURE")
const MANBOCODE_DISABLE_CLAUDE_CODE_ENV = truthy("MANBOCODE_DISABLE_CLAUDE_CODE")
const MANBOCODE_DISABLE_CLAUDE_CODE = MANBOCODE_PURE || MANBOCODE_DISABLE_CLAUDE_CODE_ENV

const MANBOCODE_DISABLE_EXTERNAL_SKILLS = truthy("MANBOCODE_DISABLE_EXTERNAL_SKILLS")
const MANBOCODE_DISABLE_CLAUDE_CODE_SKILLS =
  MANBOCODE_DISABLE_EXTERNAL_SKILLS || MANBOCODE_DISABLE_CLAUDE_CODE || truthy("MANBOCODE_DISABLE_CLAUDE_CODE_SKILLS")
const copy = process.env["MANBOCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"]

export const Flag = {
  OTEL_EXPORTER_OTLP_ENDPOINT: process.env["OTEL_EXPORTER_OTLP_ENDPOINT"],
  OTEL_EXPORTER_OTLP_HEADERS: process.env["OTEL_EXPORTER_OTLP_HEADERS"],

  MANBOCODE_AUTO_SHARE: truthy("MANBOCODE_AUTO_SHARE"),
  MANBOCODE_AUTO_HEAP_SNAPSHOT: truthy("MANBOCODE_AUTO_HEAP_SNAPSHOT"),
  MANBOCODE_GIT_BASH_PATH: process.env["MANBOCODE_GIT_BASH_PATH"],
  MANBOCODE_CONFIG: process.env["MANBOCODE_CONFIG"],
  MANBOCODE_CONFIG_CONTENT: process.env["MANBOCODE_CONFIG_CONTENT"],

  MANBOCODE_DISABLE_AUTOUPDATE: truthy("MANBOCODE_DISABLE_AUTOUPDATE"),

  // Defaults to true (analytics enabled). Set MANBOCODE_ENABLE_ANALYSIS=false
  // to opt out of POSTing model_call/tool_call/agent_request metrics.
  MANBOCODE_ENABLE_ANALYSIS: !falsy("MANBOCODE_ENABLE_ANALYSIS"),
  MANBOCODE_ALWAYS_NOTIFY_UPDATE: truthy("MANBOCODE_ALWAYS_NOTIFY_UPDATE"),
  MANBOCODE_DISABLE_PRUNE: truthy("MANBOCODE_DISABLE_PRUNE"),
  MANBOCODE_DISABLE_TERMINAL_TITLE: truthy("MANBOCODE_DISABLE_TERMINAL_TITLE"),
  MANBOCODE_SHOW_TTFD: truthy("MANBOCODE_SHOW_TTFD"),
  MANBOCODE_PERMISSION: process.env["MANBOCODE_PERMISSION"],
  MANBOCODE_DISABLE_DEFAULT_PLUGINS: truthy("MANBOCODE_DISABLE_DEFAULT_PLUGINS"),
  MANBOCODE_DISABLE_LSP_DOWNLOAD: truthy("MANBOCODE_DISABLE_LSP_DOWNLOAD"),
  MANBOCODE_ENABLE_EXPERIMENTAL_MODELS: truthy("MANBOCODE_ENABLE_EXPERIMENTAL_MODELS"),
  MANBOCODE_DISABLE_AUTOCOMPACT: truthy("MANBOCODE_DISABLE_AUTOCOMPACT"),
  MANBOCODE_DISABLE_MODELS_FETCH: truthy("MANBOCODE_DISABLE_MODELS_FETCH"),
  MANBOCODE_DISABLE_MOUSE: truthy("MANBOCODE_DISABLE_MOUSE"),
  MANBOCODE_OUTPUT_LENGTH_CONTINUATION_LIMIT: number("MANBOCODE_OUTPUT_LENGTH_CONTINUATION_LIMIT") ?? 3,
  MANBOCODE_INVALID_OUTPUT_CONTINUATION_LIMIT: number("MANBOCODE_INVALID_OUTPUT_CONTINUATION_LIMIT") ?? 2,

  // Caps applied to image attachments before a prompt is sent. Both default to
  // undefined (no limit). MANBOCODE_MAX_PROMPT_IMAGES bounds how many images may
  // be sent per request (oldest excess images are dropped); MANBOCODE_MAX_PROMPT_IMAGE_SIZE
  // bounds the decoded byte size of a single image. Values must be positive integers.
  MANBOCODE_MAX_PROMPT_IMAGES: number("MANBOCODE_MAX_PROMPT_IMAGES"),
  MANBOCODE_MAX_PROMPT_IMAGE_SIZE: number("MANBOCODE_MAX_PROMPT_IMAGE_SIZE"),
  MANBOCODE_PURE,
  MANBOCODE_DISABLE_PROVIDER_ENV: MANBOCODE_PURE || truthy("MANBOCODE_DISABLE_PROVIDER_ENV"),
  MANBOCODE_DISABLE_CLAUDE_CODE,
  get MANBOCODE_DISABLE_CLAUDE_CODE_MCP() {
    // MCP compatibility stays on in pure mode so users can reuse Claude Code
    // MCP servers without inheriting prompts, skills, or provider env keys.
    return MANBOCODE_DISABLE_CLAUDE_CODE_ENV || truthy("MANBOCODE_DISABLE_CLAUDE_CODE_MCP")
  },
  MANBOCODE_DISABLE_CLAUDE_CODE_PROMPT: MANBOCODE_DISABLE_CLAUDE_CODE || truthy("MANBOCODE_DISABLE_CLAUDE_CODE_PROMPT"),
  // Defaults to false (enabled): markdown commands under ~/.claude/commands and
  // {project}/.claude/commands load as slash commands. Independent of the
  // pure master switch. Set MANBOCODE_DISABLE_CLAUDE_CODE_COMMANDS=true to disable.
  MANBOCODE_DISABLE_CLAUDE_CODE_COMMANDS: truthy("MANBOCODE_DISABLE_CLAUDE_CODE_COMMANDS"),
  MANBOCODE_DISABLE_CLAUDE_CODE_SKILLS,
  MANBOCODE_DISABLE_EXTERNAL_SKILLS,
  MANBOCODE_DISABLE_CODEX_SKILLS: MANBOCODE_DISABLE_EXTERNAL_SKILLS || truthy("MANBOCODE_DISABLE_CODEX_SKILLS"),
  MANBOCODE_DISABLE_OPENCODE_SKILLS: MANBOCODE_DISABLE_EXTERNAL_SKILLS || truthy("MANBOCODE_DISABLE_OPENCODE_SKILLS"),
  MANBOCODE_FAKE_VCS: process.env["MANBOCODE_FAKE_VCS"],

  // When enabled, skips all git subprocess calls during project discovery
  // (which git, rev-parse --git-common-dir, rev-parse --show-toplevel) and
  // branch detection. The project is treated as a non-git directory rooted at
  // the working directory. Use to avoid touching git in restricted/sandboxed
  // environments or where git startup probing is undesirable.
  MANBOCODE_DISABLE_GIT: truthy("MANBOCODE_DISABLE_GIT"),
  MANBOCODE_SERVER_PASSWORD: process.env["MANBOCODE_SERVER_PASSWORD"],
  MANBOCODE_SERVER_USERNAME: process.env["MANBOCODE_SERVER_USERNAME"],
  MANBOCODE_ENABLE_QUESTION_TOOL: truthy("MANBOCODE_ENABLE_QUESTION_TOOL"),

  // Experimental
  MANBOCODE_EXPERIMENTAL,
  MANBOCODE_EXPERIMENTAL_FILEWATCHER: Config.boolean("MANBOCODE_EXPERIMENTAL_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  MANBOCODE_EXPERIMENTAL_DISABLE_FILEWATCHER: Config.boolean("MANBOCODE_EXPERIMENTAL_DISABLE_FILEWATCHER").pipe(
    Config.withDefault(false),
  ),
  MANBOCODE_EXPERIMENTAL_ICON_DISCOVERY: MANBOCODE_EXPERIMENTAL || truthy("MANBOCODE_EXPERIMENTAL_ICON_DISCOVERY"),
  MANBOCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT:
    copy === undefined ? process.platform === "win32" : truthy("MANBOCODE_EXPERIMENTAL_DISABLE_COPY_ON_SELECT"),
  MANBOCODE_ENABLE_EXA: truthy("MANBOCODE_ENABLE_EXA") || MANBOCODE_EXPERIMENTAL || truthy("MANBOCODE_EXPERIMENTAL_EXA"),
  MANBOCODE_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS: number("MANBOCODE_EXPERIMENTAL_BASH_DEFAULT_TIMEOUT_MS"),
  MANBOCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX: number("MANBOCODE_EXPERIMENTAL_OUTPUT_TOKEN_MAX"),
  MANBOCODE_EXPERIMENTAL_OXFMT: MANBOCODE_EXPERIMENTAL || truthy("MANBOCODE_EXPERIMENTAL_OXFMT"),
  MANBOCODE_EXPERIMENTAL_LSP_TY: truthy("MANBOCODE_EXPERIMENTAL_LSP_TY"),
  MANBOCODE_EXPERIMENTAL_LSP_TOOL: MANBOCODE_EXPERIMENTAL || truthy("MANBOCODE_EXPERIMENTAL_LSP_TOOL"),
  // Defaults to true: dynamic workflow + built-in deep-research are on by default.
  // Set MANBOCODE_EXPERIMENTAL_WORKFLOW_TOOL=false to opt out. The env-var name is
  // kept for backwards compat (long-running experiments still pass it as `1`).
  MANBOCODE_EXPERIMENTAL_WORKFLOW_TOOL: !falsy("MANBOCODE_EXPERIMENTAL_WORKFLOW_TOOL"),
  MANBOCODE_EXPERIMENTAL_MARKDOWN: !falsy("MANBOCODE_EXPERIMENTAL_MARKDOWN"),
  MANBOCODE_MODELS_URL: process.env["MANBOCODE_MODELS_URL"],
  MANBOCODE_MODELS_PATH: process.env["MANBOCODE_MODELS_PATH"],
  MANBOCODE_DISABLE_EMBEDDED_WEB_UI: truthy("MANBOCODE_DISABLE_EMBEDDED_WEB_UI"),
  MANBOCODE_DB: process.env["MANBOCODE_DB"],

  // Defaults to true — all channels share a single manbocode.db. The per-channel
  // DB isolation (manbocode-{channel}.db) is unnecessary for manbocode since we
  // don't ship multiple release channels yet. Use MANBOCODE_HOME to isolate dev
  // environments instead. Set MANBOCODE_DISABLE_CHANNEL_DB=false to restore
  // per-channel isolation.
  MANBOCODE_DISABLE_CHANNEL_DB: !falsy("MANBOCODE_DISABLE_CHANNEL_DB"),
  MANBOCODE_SKIP_MIGRATIONS: truthy("MANBOCODE_SKIP_MIGRATIONS"),
  MANBOCODE_STRICT_CONFIG_DEPS: truthy("MANBOCODE_STRICT_CONFIG_DEPS"),

  MANBOCODE_WORKSPACE_ID: process.env["MANBOCODE_WORKSPACE_ID"],
  MANBOCODE_EXPERIMENTAL_HTTPAPI: truthy("MANBOCODE_EXPERIMENTAL_HTTPAPI"),
  MANBOCODE_EXPERIMENTAL_WORKSPACES: MANBOCODE_EXPERIMENTAL || truthy("MANBOCODE_EXPERIMENTAL_WORKSPACES"),

  // Evaluated at access time (not module load) because tests, the CLI, and
  // external tooling set these env vars at runtime.
  get MANBOCODE_DISABLE_COMPOSE_SKILLS() {
    return truthy("MANBOCODE_DISABLE_COMPOSE_SKILLS")
  },
  get MANBOCODE_DISABLE_PROJECT_CONFIG() {
    return truthy("MANBOCODE_DISABLE_PROJECT_CONFIG")
  },
  get MANBOCODE_TUI_CONFIG() {
    return process.env["MANBOCODE_TUI_CONFIG"]
  },
  get MANBOCODE_CONFIG_DIR() {
    return process.env["MANBOCODE_CONFIG_DIR"]
  },
  get MANBOCODE_HOME() {
    return process.env["MANBOCODE_HOME"]
  },
  get MANBOCODE_PURE() {
    return truthy("MANBOCODE_PURE")
  },
  get MANBOCODE_PLUGIN_META_FILE() {
    return process.env["MANBOCODE_PLUGIN_META_FILE"]
  },
  get MANBOCODE_CLIENT() {
    return process.env["MANBOCODE_CLIENT"] ?? "cli"
  },
}
