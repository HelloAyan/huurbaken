import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, ElementType } from "react";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

/** Horizontal page frame: max width plus responsive side padding. */
export function Container<T extends ElementType = "div">({ as, className, ...props }: ContainerProps<T>) {
  const Component = as ?? "div";
  return <Component className={clsx("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)} {...props} />;
}
