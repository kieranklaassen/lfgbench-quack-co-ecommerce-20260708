"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  baseColors,
  engravingFonts,
  eyewear,
  finishes,
  hats,
  neckwear,
} from "@/lib/customizer-options";
import {
  buildCustomSummary,
  computeCustomUnitPrice,
  formatCents,
} from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { CustomDuckConfig } from "@/types/customizer";

function OptionRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; name: string; priceCents: number }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-sm font-medium">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={cn(
              "min-h-11 rounded-md border px-3 text-sm",
              value === option.id
                ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--background)]"
                : "border-[var(--line)] text-[var(--ink-muted)]",
            )}
          >
            {option.name}
            {option.priceCents > 0 ? ` · ${formatCents(option.priceCents)}` : ""}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CustomizerClient() {
  const addCustom = useStore((s) => s.addCustom);
  const router = useRouter();
  const [config, setConfig] = useState<CustomDuckConfig>({
    baseColorId: "ivory",
    hatId: "none",
    eyewearId: "none",
    neckwearId: "none",
    finishId: "matte",
    engraving: { text: "", fontId: "serif" },
  });
  const [adding, setAdding] = useState(false);

  const price = useMemo(() => computeCustomUnitPrice(config), [config]);
  const color = baseColors.find((c) => c.id === config.baseColorId) ?? baseColors[0];
  const finish = finishes.find((f) => f.id === config.finishId);
  const engravingText = config.engraving.text.trim().slice(0, 20);
  const fontFamily =
    config.engraving.fontId === "script"
      ? "var(--font-script), cursive"
      : config.engraving.fontId === "serif"
        ? "var(--font-display), Georgia, serif"
        : "var(--font-sans), system-ui, sans-serif";
  const fontSize = config.engraving.fontId === "script" ? "14" : "10";

  const gloss =
    finish?.id === "glossy"
      ? "brightness(1.08) contrast(1.05)"
      : finish?.id === "glitter"
        ? "saturate(1.15) contrast(1.08)"
        : "none";

  async function handleAdd() {
    setAdding(true);
    const next: CustomDuckConfig = {
      ...config,
      hatId: config.hatId === "none" ? null : config.hatId,
      eyewearId: config.eyewearId === "none" ? null : config.eyewearId,
      neckwearId: config.neckwearId === "none" ? null : config.neckwearId,
      engraving: {
        ...config.engraving,
        text: engravingText,
      },
    };
    addCustom(next, 1);
    await new Promise((r) => setTimeout(r, 400));
    setAdding(false);
    router.push("/cart/");
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:py-16">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative overflow-hidden bg-[var(--surface-muted)]">
          <svg viewBox="0 0 200 200" className="aspect-square w-full" role="img" aria-label="Custom duck preview">
            <rect width="200" height="200" fill="#efece6" />
            <g style={{ filter: gloss }}>
              <ellipse cx="100" cy="128" rx="58" ry="42" fill={color.hex} />
              <circle cx="118" cy="78" r="36" fill={color.hex} />
              <ellipse cx="148" cy="82" rx="18" ry="10" fill="#C48A3A" />
              <circle cx="128" cy="70" r="4.5" fill="#1A1A1A" />
              {finish?.id === "glitter" ? (
                <>
                  <circle cx="80" cy="110" r="1.5" fill="#fff" opacity="0.8" />
                  <circle cx="110" cy="140" r="1.2" fill="#fff" opacity="0.7" />
                  <circle cx="95" cy="95" r="1.4" fill="#fff" opacity="0.75" />
                </>
              ) : null}
              {config.hatId === "bowler" ? (
                <path
                  d="M100 48 h36 a8 8 0 0 1 8 8 v4 h-52 v-4 a8 8 0 0 1 8-8 z"
                  fill="#1A1A1A"
                />
              ) : null}
              {config.hatId === "beret" ? (
                <ellipse cx="118" cy="48" rx="28" ry="12" fill="#7A3B3B" />
              ) : null}
              {config.hatId === "top-hat" ? (
                <g fill="#1A1A1A">
                  <rect x="108" y="28" width="28" height="26" rx="2" />
                  <rect x="98" y="50" width="48" height="6" rx="1" />
                </g>
              ) : null}
              {config.eyewearId === "spectacles" ? (
                <g stroke="#1A1A1A" strokeWidth="2" fill="none">
                  <circle cx="128" cy="70" r="8" />
                  <line x1="100" y1="70" x2="120" y2="70" />
                </g>
              ) : null}
              {config.eyewearId === "monocle" ? (
                <g stroke="#B08D57" strokeWidth="2" fill="none">
                  <circle cx="128" cy="70" r="9" />
                  <line x1="128" y1="79" x2="128" y2="92" />
                </g>
              ) : null}
              {config.eyewearId === "sunglasses" ? (
                <g fill="#1A1A1A">
                  <ellipse cx="128" cy="70" rx="10" ry="7" />
                  <rect x="100" y="68" width="18" height="3" />
                </g>
              ) : null}
              {config.neckwearId === "bow-tie" ? (
                <path
                  d="M108 108 l-12 6 12 6 12-6 -12-6 z M120 108 l12 6 -12 6 -12-6 12-6 z"
                  fill="#8A7355"
                />
              ) : null}
              {config.neckwearId === "scarf" ? (
                <path
                  d="M95 105 q23 18 46 0"
                  stroke="#8A9A7B"
                  strokeWidth="5"
                  fill="none"
                />
              ) : null}
              {config.neckwearId === "pendant" ? (
                <g>
                  <line
                    x1="118"
                    y1="100"
                    x2="118"
                    y2="118"
                    stroke="#B08D57"
                    strokeWidth="2"
                  />
                  <circle cx="118" cy="122" r="5" fill="#B08D57" />
                </g>
              ) : null}
              {engravingText ? (
                <text
                  x="100"
                  y="175"
                  textAnchor="middle"
                  fontSize={fontSize}
                  fill="#1A1A1A"
                  style={{ fontFamily }}
                >
                  {engravingText}
                </text>
              ) : null}
            </g>
          </svg>
        </div>
        <div className="mt-4 flex items-center justify-between border border-[var(--line)] bg-[var(--surface)] px-4 py-4 lg:hidden">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Total
            </p>
            <p className="text-xl font-medium">{formatCents(price)}</p>
          </div>
          <Button className="min-h-11" disabled={adding} onClick={handleAdd}>
            {adding ? "Adding…" : "Add to Cart"}
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        <div>
          <h1 className="font-display text-4xl sm:text-5xl">Customize</h1>
          <p className="mt-3 text-[var(--ink-muted)]">
            Compose a one-of-one atelier duck. Live preview updates as you choose.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Base color</p>
          <div className="flex flex-wrap gap-3">
            {baseColors.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.name}
                onClick={() => setConfig((prev) => ({ ...prev, baseColorId: c.id }))}
                className={cn(
                  "h-11 w-11 rounded-full border-2",
                  config.baseColorId === c.id
                    ? "border-[var(--ink)]"
                    : "border-transparent ring-1 ring-[var(--line)]",
                )}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <OptionRow
          label="Hat"
          options={hats}
          value={config.hatId ?? "none"}
          onChange={(id) => setConfig((prev) => ({ ...prev, hatId: id }))}
        />
        <OptionRow
          label="Eyewear"
          options={eyewear}
          value={config.eyewearId ?? "none"}
          onChange={(id) => setConfig((prev) => ({ ...prev, eyewearId: id }))}
        />
        <OptionRow
          label="Neckwear"
          options={neckwear}
          value={config.neckwearId ?? "none"}
          onChange={(id) => setConfig((prev) => ({ ...prev, neckwearId: id }))}
        />
        <OptionRow
          label="Finish"
          options={finishes}
          value={config.finishId}
          onChange={(id) => setConfig((prev) => ({ ...prev, finishId: id }))}
        />

        <div className="space-y-4">
          <div>
            <Label htmlFor="engraving">Engraving</Label>
            <Input
              id="engraving"
              className="mt-2 min-h-11"
              maxLength={20}
              placeholder="Up to 20 characters"
              value={config.engraving.text}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  engraving: { ...prev.engraving, text: e.target.value.slice(0, 20) },
                }))
              }
            />
          </div>
          <OptionRow
            label="Engraving style"
            options={engravingFonts}
            value={config.engraving.fontId}
            onChange={(id) =>
              setConfig((prev) => ({
                ...prev,
                engraving: { ...prev.engraving, fontId: id },
              }))
            }
          />
        </div>

        <div className="hidden border border-[var(--line)] bg-[var(--surface)] p-5 lg:block">
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Live total
          </p>
          <p className="mt-1 font-display text-3xl">{formatCents(price)}</p>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            {buildCustomSummary({
              ...config,
              hatId: config.hatId === "none" ? null : config.hatId,
              eyewearId: config.eyewearId === "none" ? null : config.eyewearId,
              neckwearId: config.neckwearId === "none" ? null : config.neckwearId,
              engraving: { ...config.engraving, text: engravingText },
            })}
          </p>
          <Button
            className="mt-5 min-h-12 w-full"
            disabled={adding}
            onClick={handleAdd}
          >
            {adding ? "Adding…" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}
