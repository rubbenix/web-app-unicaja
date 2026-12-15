"use client";

// Puente entre Konsta UI (componentes iOS, todos de cliente) y las páginas de servidor de Next.js.
import NextLink from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ListItem, Navbar } from "konsta/react";
import { ChevronLeft } from "framework7-icons/react";

export {
  Badge,
  Block,
  BlockFooter,
  BlockTitle,
  Card,
  Chip,
  List,
  ListItem,
  Page,
  Segmented,
  SegmentedButton,
} from "konsta/react";

/** Fila de lista que navega con el router de Next.js (con la flecha › de iOS). */
export function LinkItem({ href, ...props }: ComponentProps<typeof ListItem> & { href: string }) {
  return <ListItem {...props} link linkComponent={NextLink as unknown as string} linkProps={{ href }} />;
}

/** Barra de navegación iOS con título grande que se encoge al hacer scroll. Debe ser hija directa de <Page>. */
export function LargeNavbar({
  title,
  subtitle,
  back,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: { href: string; label: string };
  right?: ReactNode;
}) {
  return (
    <Navbar
      component="header"
      large
      transparent
      centerTitle
      title={title}
      subtitle={subtitle}
      right={right}
      left={
        back && (
          <NextLink href={back.href} className="flex items-center pr-2 text-primary active:opacity-50">
            <ChevronLeft className="size-5" />
            <span className="text-[17px]">{back.label}</span>
          </NextLink>
        )
      }
    />
  );
}
