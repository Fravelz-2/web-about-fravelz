"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

export type Brand = "fv" | "gato";

const STORAGE_KEY = "fravelz:brand";
const DEFAULT_BRAND: Brand = "gato";
const EVENT = "fravelz:brand-change";

const logos: Record<Brand, string> = {
  fv: "/logo-fv.jpg",
  gato: "/logo-gato.png",
};

const options: { id: Brand; label: string }[] = [
  { id: "fv", label: "FV" },
  { id: "gato", label: "Fravelz" },
];

function readBrand(): Brand {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "fv" || value === "gato" ? value : DEFAULT_BRAND;
  } catch {
    return DEFAULT_BRAND;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function saveBrand(brand: Brand) {
  try {
    window.localStorage.setItem(STORAGE_KEY, brand);
  } catch {
    // Sin almacenamiento: el cambio se pierde al recargar, sin romper nada.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Marca activa, compartida por cabecera y footer. Por defecto, el gato. */
export function useBrand(): Brand {
  return useSyncExternalStore(subscribe, readBrand, () => DEFAULT_BRAND);
}

/** Logo de la marca activa; lleva a la home. */
export function BrandLogo({ size = 28 }: { size?: number }) {
  const brand = useBrand();
  return (
    <Link href="/" aria-label="Inicio" className="shrink-0 cursor-pointer">
      <Image
        key={brand}
        src={logos[brand]}
        alt=""
        width={size}
        height={size}
        className="rounded-md object-cover"
        style={{ width: size, height: size }}
        priority
      />
    </Link>
  );
}

/** "FV - Fravelz": cada nombre es un botón que cambia el logo. */
export function BrandNames({ className }: { className?: string }) {
  const brand = useBrand();
  return (
    <div
      role="group"
      aria-label="Cambiar logo"
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      {options.map((option, i) => (
        <span key={option.id} className="inline-flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="text-paper-muted/60">
              -
            </span>
          )}
          <button
            type="button"
            aria-pressed={brand === option.id}
            onClick={() => saveBrand(option.id)}
            className={cn(
              "cursor-pointer rounded-md transition-colors",
              brand === option.id ? "text-glow" : "text-paper hover:text-glow",
            )}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}

/** Cabecera: logo y nombres en una fila. */
export function BrandSwitch() {
  return (
    <div className="inline-flex items-center gap-2.5">
      <BrandLogo />
      <BrandNames className="font-display text-lg tracking-tight" />
    </div>
  );
}
