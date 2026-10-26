import type { ComponentProps } from "react";
export function ButtonLink({ className = "", ...props }: ComponentProps<"a">) {
  return <a className={`button-link ${className}`} {...props} />;
}
