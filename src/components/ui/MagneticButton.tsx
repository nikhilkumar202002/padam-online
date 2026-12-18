"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "solid" | "outline" | "text";
  tone?: "dark" | "light";
  className?: string;
  cursor?: string;
  disabled?: boolean;
  external?: boolean;
};

/**
 * CTA with a restrained magnetic pull on fine pointers. In-page anchors are
 * routed through Lenis so they glide with the rest of the experience.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "outline",
  tone = "dark",
  className = "",
  cursor = "Explore",
  disabled,
  external,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const { scrollTo } = useSmoothScroll();

  const move = (e: MouseEvent) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (document.documentElement.classList.contains("reduced-motion")) return;
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.3;
    gsap.to(ref.current, { x, y, duration: 0.6, ease: "power3.out" });
    gsap.to(inner.current, { x: x * 0.4, y: y * 0.4, duration: 0.6, ease: "power3.out" });
  };
  const leave = () => {
    gsap.to([ref.current, inner.current], { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" });
  };

  const base =
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.8125rem] font-medium tracking-[0.16em] uppercase transition-colors duration-500 disabled:opacity-50";
  const palette = {
    solid: tone === "dark" ? "bg-charcoal text-ivory" : "bg-ivory text-charcoal",
    outline:
      tone === "dark"
        ? "border border-charcoal/35 text-charcoal hover:text-ivory"
        : "border border-ivory/40 text-ivory hover:text-charcoal",
    text: tone === "dark" ? "text-charcoal px-0" : "text-ivory px-0",
  }[variant];
  const fillColor = tone === "dark" ? "bg-charcoal" : "bg-ivory";
  const fillOnHover = variant === "outline" ? fillColor : variant === "solid" ? "bg-terracotta" : "";

  const content = (
    <>
      {variant !== "text" && (
        <span
          aria-hidden="true"
          className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[var(--ease-art)] group-hover:scale-y-100 group-focus-visible:scale-y-100 ${fillOnHover}`}
        />
      )}
      <span ref={inner} className={`relative z-10 inline-flex items-center gap-3 ${variant === "text" ? "link-stroke" : ""}`}>
        {children}
      </span>
    </>
  );

  const shared = {
    className: `${base} ${palette} ${className}`,
    onMouseMove: move,
    onMouseLeave: leave,
    "data-cursor": cursor,
  };

  if (href) {
    const isHash = href.startsWith("#");
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        {...shared}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={(e) => {
          if (isHash) {
            e.preventDefault();
            scrollTo(href);
            history.replaceState(null, "", href === "#top" ? location.pathname : href);
          }
          onClick?.();
        }}
      >
        {content}
      </a>
    );
  }
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} onClick={onClick} disabled={disabled} {...shared}>
      {content}
    </button>
  );
}
