"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

export const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function BrassRule({
  className,
  immediate = false,
}: {
  className?: string;
  immediate?: boolean;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      animate={immediate ? { scaleX: 1 } : undefined}
      whileInView={immediate ? undefined : { scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: EXPO_OUT }}
      className={cn("h-px w-10 origin-left bg-gold", className)}
    />
  );
}

interface MaskedHeadlineProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function MaskedHeadline({
  text,
  as = "h2",
  className,
  immediate = false,
  delay = 0,
}: MaskedHeadlineProps) {
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-top pb-[0.06em]"
        >
          <motion.span
            aria-hidden
            initial={{ y: "108%", opacity: 0.001 }}
            animate={immediate ? { y: "0%", opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.045,
              ease: EXPO_OUT,
            }}
            className="inline-block will-change-transform"
          >
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface ArchitecturalRevealProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  delay?: number;
}

export function ArchitecturalReveal({
  src,
  alt,
  sizes,
  className,
  delay = 0,
}: ArchitecturalRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0.001, clipPath: "inset(14% 0% 0% 0%)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: EXPO_OUT }}
      className={cn("relative overflow-hidden rounded-xl bg-muted", className)}
    >
      <motion.div
        style={{ y }}
        initial={{ scale: 1.14 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.05, delay, ease: EXPO_OUT }}
        className="relative -top-[9%] h-[118%] w-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

interface ExpandingStageProps {
  src: string;
  alt: string;
  children: React.ReactNode;
}

export function ExpandingStage({ src, alt, children }: ExpandingStageProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1.02]);

  return (
    <section ref={ref} className="bg-background py-6 sm:py-10">
      <motion.div
        style={{ scale: frameScale }}
        className="relative mx-auto flex min-h-[60svh] max-w-[1600px] items-center overflow-hidden rounded-2xl bg-emerald-deep will-change-transform"
      >
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(9, 34, 28, 0.86) 0%, rgba(9, 34, 28, 0.5) 52%, rgba(9, 34, 28, 0.16) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          {children}
        </div>
      </motion.div>
    </section>
  );
}

export function GalleryRise({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0.001, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.68, delay, ease: EXPO_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
