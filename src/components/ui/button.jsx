import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

const button = cva("button", {
  variants: {
    variant: { primary: "button-primary", outline: "button-outline" },
  },
  defaultVariants: { variant: "primary" },
});

export function Button({ asChild, variant, ...props }) {
  const Component = asChild ? Slot : "button";
  return <Component className={button({ variant })} {...props} />;
}
