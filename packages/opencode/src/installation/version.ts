declare global {
  const MANBOCODE_VERSION: string
  const MANBOCODE_CHANNEL: string
}

export const InstallationVersion = typeof MANBOCODE_VERSION === "string" ? MANBOCODE_VERSION : "local"
export const InstallationChannel = typeof MANBOCODE_CHANNEL === "string" ? MANBOCODE_CHANNEL : "local"
export const InstallationLocal = InstallationChannel === "local"
