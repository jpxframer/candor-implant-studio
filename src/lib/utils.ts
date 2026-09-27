type ClassValue = string | false | null | undefined;

/** Joins truthy class names. Keeps conditional classNames readable at callsites. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
