import type { ReactNode } from "react";
import { Container } from "./Container";

type PageHeaderProps = {
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
};

/** Dusk band that opens every inner page. */
export function PageHeader({ title, lead, children }: PageHeaderProps) {
  return (
    <header data-surface="dark" className="bg-dusk text-white">
      <Container className="pt-14 pb-16 md:pt-20 md:pb-24">
        <h1 className="max-w-[22ch] text-display-lg">{title}</h1>
        {lead ? <p className="mt-5 max-w-[40rem] text-lead text-white/80">{lead}</p> : null}
        {children}
      </Container>
    </header>
  );
}
