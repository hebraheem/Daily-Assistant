"use client";

import React from "react";
import {
  LegacyAnimationControls,
  motion,
  TargetAndTransition,
  Transition,
  VariantLabels,
  Variants,
} from "framer-motion";

type MotionDivProps = {
  initial?: boolean | TargetAndTransition | VariantLabels | undefined;
  animate?:
    | boolean
    | TargetAndTransition
    | VariantLabels
    | LegacyAnimationControls
    | undefined;
  className?: string;
  transition?: Transition<any> | undefined;
  variants?: Variants | undefined;
  children: React.ReactNode;
};

export const MotionDiv = ({
  initial = { opacity: 0, y: -20 },
  animate = { opacity: 1, y: 0 },
  className = "mb-8",
  transition,
  variants,
  children,
}: MotionDivProps) => {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      className={className}
      transition={transition}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};
