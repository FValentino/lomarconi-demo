"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { useReveal } from "./useReveal";

export interface RevealProps {
  /** element to render; default "div" (e.g. "li" inside lists) */
  as?: ElementType;
  className?: string;
  children?: ReactNode;
}

export function Reveal({ as = "div", className = "", children }: RevealProps) {
  const [ref, visible] = useReveal<HTMLElement>();
  const classes = `reveal ${visible ? "reveal-visible" : ""} ${className}`.trim();
  return createElement(as, { ref, className: classes }, children);
}