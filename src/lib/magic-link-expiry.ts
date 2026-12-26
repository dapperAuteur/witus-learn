// How long a sign-in link works, in one place. src/lib/auth.ts passes it to better-auth's magicLink
// plugin, and the email and the sign-in form state it, so the promise and the setting cannot drift.
// (2026-12-26: both said "10 minutes" while the plugin ran on its 5-minute default, because nothing
// passed expiresIn.) No server imports: the client form reads this too.

/** Lifetime of a magic link, in seconds (better-auth magicLink `expiresIn`). */
export const MAGIC_LINK_EXPIRES_IN_SECONDS = 10 * 60;

/** The same lifetime in words, for the email and the form: "10 minutes". */
export const MAGIC_LINK_EXPIRES_IN_WORDS = `${MAGIC_LINK_EXPIRES_IN_SECONDS / 60} minutes`;
