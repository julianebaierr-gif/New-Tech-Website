export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Display version of a cover image. PNG stays for social cards and schema; pages show the smaller WebP copy. */
export function displayImage(src: string): string {
  return src.startsWith("/images/shots/") ? src.replace(/\.png$/, ".webp") : src;
}
