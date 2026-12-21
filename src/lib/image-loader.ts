import { asset } from "./asset";

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${asset(src)}?w=${width}`;
}
