export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatAddress(parts: {
  line1: string;
  line2?: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}): string {
  return [
    parts.line1,
    parts.line2,
    parts.locality,
    parts.city,
    parts.state,
    parts.pincode,
    parts.country,
  ]
    .filter(Boolean)
    .join(", ");
}