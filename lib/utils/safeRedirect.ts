// Redirect targets supplied in query strings are untrusted. Only same-origin paths are permitted.
export function safeInternalRedirect(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") ||
      value.includes("\\") || /[\u0000-\u0020\u007f]/.test(value)) {
    return "/";
  }
  const base = "https://internal.invalid";
  try {
    const url = new URL(value, base);
    if (url.origin !== base || url.pathname.startsWith("//")) return "/";
    return url.pathname + url.search + url.hash;
  } catch {
    return "/";
  }
}
