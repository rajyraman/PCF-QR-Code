/** Pure helpers for the QR code, unit tested in tests/qr.test.ts. */

/**
 * Builds the text to encode. The format can hold {0} for the field value, e.g.
 * "https://contoso.com/orders/{0}" or "tel:{0}". An empty value gives an empty result (no code),
 * so a half-built link is never shown.
 */
export function buildContent(value: string | null | undefined, format: string | null | undefined): string {
    const v = (value ?? "").trim();
    if (!v) return "";
    const f = (format ?? "").trim();
    if (!f) return v;
    return f.includes("{0}") ? f.split("{0}").join(v) : f + v;
}

/**
 * Accepts #rgb/#rrggbb/#rrggbbaa, rgb()/hsl() or a colour name. `supports` (CSS.supports in the
 * browser) weeds out unknown names. Returns the fallback for empty or unreadable input.
 */
export function readColor(
    input: string | null | undefined,
    fallback: string,
    supports: ((property: string, value: string) => boolean) | undefined = globalThis.CSS?.supports?.bind(globalThis.CSS),
): string {
    const s = (input ?? "").trim();
    if (!s) return fallback;
    if (/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s)) return s;
    const ok = (c: string) => (supports ? supports("color", c) : true);
    if (/^(rgb|hsl)a?\(\s*[-\d.%\s,/]+\)$/i.test(s) || /^[a-z]{3,20}$/i.test(s)) return ok(s) ? s : fallback;
    return fallback;
}

export const MIN_SIZE = 64;
export const MAX_SIZE = 1024;

/**
 * Size in pixels: the Size property if set, otherwise the available width (so it fills a form
 * column or canvas control), never more than 256 by default.
 */
export function pickSize(sizeProp: number | null | undefined, availableWidth: number | undefined): number {
    if (sizeProp && sizeProp > 0) return clamp(Math.round(sizeProp), MIN_SIZE, MAX_SIZE);
    if (availableWidth && availableWidth > 0) return clamp(Math.floor(availableWidth), MIN_SIZE, 256);
    return 128; // the original default
}

function clamp(n: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, n));
}

export type Level = "L" | "M" | "Q" | "H";

export function readLevel(raw: string | null | undefined): Level {
    return raw === "L" || raw === "Q" || raw === "H" ? raw : "M";
}

/** A file name from the content: letters, digits and dashes, at most 40 characters. */
export function fileNameFor(content: string): string {
    const base = content
        .replace(/^[a-z]+:\/\//i, "")
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40)
        .replace(/-+$/, "");
    return `qr-${base || "code"}`;
}
