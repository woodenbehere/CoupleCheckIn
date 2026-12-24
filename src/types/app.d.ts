/* The shape of what the app saves, for autocomplete in VS Code only. The build ignores this file. */

/** One answer from each of you. */
interface Pair<T = string> {
  him?: T | null;
  her?: T | null;
}

/** One day's check-in, saved under its date key ("2026-12-24"). */
interface Entry {
  settled?: boolean; // 1. Settle in
  appreciation?: Pair; // 2. Appreciation
  day?: Pair<number>; // 3. Temperature: my day, 1–10
  connected?: Pair<number>; //    how connected I feel, 1–10
  high?: Pair; // 4. Highs and lows
  low?: Pair;
  need?: Pair; // 5. One small need
  repair?: Pair; // 6. Clear the air
  bigTopic?: string; //    bigger issue, topic and when
  ahead?: Pair; // 7. Look ahead
  plans?: string;
  closed?: boolean; // 8. Close: "We finished today's check-in"
  updated?: number; // last save, milliseconds since 1970
}

/** Everything under localStorage "dailyCouplesCheckin.v1". */
type CheckIns = Record<string, Entry>;

/** localStorage "dailyCouplesCheckin.pin". */
interface PinConfig {
  salt: string; // 32 hex characters
  hash: string; // SHA-256 of salt + ":" + PIN, in hex
  lockAfter: number; // milliseconds away before it locks again (0 = right away)
}
