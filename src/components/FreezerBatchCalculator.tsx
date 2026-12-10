"use client";

import { useMemo, useState } from "react";
import {
  CONTAINER_SPECS,
  FREEZER_PRESETS,
  type ContainerSpec,
  type DrawerZonePreset,
} from "@/data/freezerPresets";
import AmazonButton from "./AmazonButton";
import { openChat } from "@/lib/chat-constants";

interface DrawerZone extends DrawerZonePreset {
  id: string;
}

const CM_PER_IN = 2.54;

function calcBestGrid(
  usableW: number,
  usableD: number,
  usableH: number,
  spec: ContainerSpec
) {
  if (usableW <= 0 || usableD <= 0 || usableH <= 0) {
    return { cols: 0, rows: 0, layers: 0, totalUnits: 0 };
  }
  const layers = Math.floor(usableH / spec.outerH);
  if (layers <= 0) return { cols: 0, rows: 0, layers: 0, totalUnits: 0 };

  // Test both horizontal orientations to maximize real drawer packing
  const colsA = Math.floor(usableW / spec.outerW);
  const rowsA = Math.floor(usableD / spec.outerD);
  const perLayerA = colsA * rowsA;

  const colsB = Math.floor(usableW / spec.outerD);
  const rowsB = Math.floor(usableD / spec.outerW);
  const perLayerB = colsB * rowsB;

  if (perLayerB > perLayerA) {
    return { cols: colsB, rows: rowsB, layers, totalUnits: perLayerB * layers };
  }
  return { cols: colsA, rows: rowsA, layers, totalUnits: perLayerA * layers };
}

export default function FreezerBatchCalculator() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const [presetId, setPresetId] = useState<string>(FREEZER_PRESETS[0].id);
  const [zones, setZones] = useState<DrawerZone[]>(() =>
    FREEZER_PRESETS[0].zones.map((z, i) => ({ ...z, id: `z_${i + 1}` }))
  );
  const [familySize, setFamilySize] = useState<number>(4);
  const [airflowMarginIn, setAirflowMarginIn] = useState<number>(0.75);
  const [configAId, setConfigAId] = useState<string>("rigid-32oz");
  const [configBId, setConfigBId] = useState<string>("silicone-2cup-brick");

  const specA = CONTAINER_SPECS.find((c) => c.id === configAId) || CONTAINER_SPECS[2];
  const specB = CONTAINER_SPECS.find((c) => c.id === configBId) || CONTAINER_SPECS[5];

  function applyPreset(id: string) {
    setPresetId(id);
    const p = FREEZER_PRESETS.find((item) => item.id === id);
    if (p) {
      setZones(p.zones.map((z, i) => ({ ...z, id: `z_${Date.now()}_${i}` })));
    }
  }

  function updateZone(id: string, field: keyof DrawerZonePreset, rawVal: number) {
    const valIn = unit === "cm" && field !== "taperLossPct" ? rawVal / CM_PER_IN : rawVal;
    setZones((prev) =>
      prev.map((z) => (z.id === id ? { ...z, [field]: Math.max(0, valIn) } : z))
    );
  }

  function addZone() {
    setZones((prev) => [
      ...prev,
      {
        id: `z_${Date.now()}`,
        name: `Drawer / Shelf #${prev.length + 1}`,
        widthIn: 20,
        depthIn: 14,
        heightIn: 7,
        taperLossPct: 6,
      },
    ]);
  }

  function removeZone(id: string) {
    if (zones.length <= 1) return;
    setZones((prev) => prev.filter((z) => z.id !== id));
  }

  const results = useMemo(() => {
    const evalConfig = (spec: ContainerSpec) => {
      let totalUnits = 0;
      let totalGrossCuIn = 0;
      let totalUsedCuIn = 0;
      const perZone = zones.map((z) => {
        const taperFactor = 1 - Math.min(25, Math.max(0, z.taperLossPct)) / 100;
        const usableW = Math.max(0, (z.widthIn - 0.5) * Math.sqrt(taperFactor));
        const usableD = Math.max(0, (z.depthIn - airflowMarginIn) * Math.sqrt(taperFactor));
        const usableH = Math.max(0, z.heightIn - airflowMarginIn);
        const grid = calcBestGrid(usableW, usableD, usableH, spec);
        const grossCuIn = z.widthIn * z.depthIn * z.heightIn;
        const usedCuIn = grid.totalUnits * (spec.outerW * spec.outerD * spec.outerH);
        totalUnits += grid.totalUnits;
        totalGrossCuIn += grossCuIn;
        totalUsedCuIn += usedCuIn;
        return { zoneName: z.name, ...grid };
      });
      const totalPortions = Math.floor(totalUnits * spec.adultPortionsPerUnit);
      const familyDinners = familySize > 0 ? Math.floor(totalPortions / familySize) : 0;
      const efficiencyPct =
        totalGrossCuIn > 0 ? Math.min(96, Math.round((totalUsedCuIn / totalGrossCuIn) * 100)) : 0;
      const packsNeeded = Math.max(1, Math.ceil(totalUnits / spec.packSize));
      return {
        spec,
        totalUnits,
        totalPortions,
        familyDinners,
        efficiencyPct,
        packsNeeded,
        perZone,
      };
    };

    const a = evalConfig(specA);
    const b = evalConfig(specB);
    const portionDelta = b.totalPortions - a.totalPortions;
    const totalCuFt =
      zones.reduce((acc, z) => acc + z.widthIn * z.depthIn * z.heightIn, 0) / 1728;

    return { a, b, portionDelta, totalCuFt };
  }, [zones, specA, specB, familySize, airflowMarginIn]);

  const fmtDim = (inches: number) =>
    unit === "cm" ? Number((inches * CM_PER_IN).toFixed(1)) : Number(inches.toFixed(1));

  const winningConfig = results.b.totalPortions >= results.a.totalPortions ? results.b : results.a;

  return (
    <section
      id="calculator"
      className="scroll-mt-20 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
            Interactive 3D Drawer Planner
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            How Many Batch Meals Actually Fit in Your Freezer?
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Enter your drawer or shelf dimensions to compare rigid stackable containers against
            silicone bricks &amp; flat bags, then generate your exact shopping list.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setUnit("in")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              unit === "in" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600"
            }`}
          >
            Inches / oz
          </button>
          <button
            type="button"
            onClick={() => setUnit("cm")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
              unit === "cm" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600"
            }`}
          >
            Centimeters / ml
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          1. Pick a Freezer Preset (or customize dimensions below)
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {FREEZER_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                presetId === p.id
                  ? "border-teal-600 bg-teal-50 font-semibold text-teal-950 shadow-xs"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Drawer zones + household settings */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              2. Drawer &amp; Shelf Dimensions ({unit}) — Total Gross: {results.totalCuFt.toFixed(2)} cu ft
            </p>
            <button
              type="button"
              onClick={addZone}
              className="rounded-lg border border-teal-300 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-100 cursor-pointer"
            >
              + Add Drawer / Shelf
            </button>
          </div>

          <div className="space-y-3">
            {zones.map((z) => (
              <div
                key={z.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={z.name}
                    onChange={(e) =>
                      setZones((prev) =>
                        prev.map((item) =>
                          item.id === z.id ? { ...item, name: e.target.value } : item
                        )
                      )
                    }
                    className="w-full max-w-xs rounded-lg border border-transparent bg-transparent text-sm font-bold text-slate-900 focus:border-slate-300 focus:bg-white focus:px-2 focus:outline-none"
                    aria-label="Drawer name"
                  />
                  {zones.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeZone(z.id)}
                      className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600">Width ({unit})</span>
                    <input
                      type="number"
                      step="0.5"
                      min="3"
                      value={fmtDim(z.widthIn)}
                      onChange={(e) => updateZone(z.id, "widthIn", Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600">Depth ({unit})</span>
                    <input
                      type="number"
                      step="0.5"
                      min="3"
                      value={fmtDim(z.depthIn)}
                      onChange={(e) => updateZone(z.id, "depthIn", Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600">Height ({unit})</span>
                    <input
                      type="number"
                      step="0.5"
                      min="2"
                      value={fmtDim(z.heightIn)}
                      onChange={(e) => updateZone(z.id, "heightIn", Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] font-medium text-slate-600">Rail/Taper %</span>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      max="25"
                      value={z.taperLossPct}
                      onChange={(e) => updateZone(z.id, "taperLossPct", Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>

          {/* Household & Config Selectors */}
          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Family Size (Eaters / Dinner)
              </span>
              <select
                value={familySize}
                onChange={(e) => setFamilySize(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
              >
                {[2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} People
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Cold Airflow Clearance
              </span>
              <select
                value={airflowMarginIn}
                onChange={(e) => setAirflowMarginIn(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900"
              >
                <option value={0.5}>0.5 in (Tight / Packed)</option>
                <option value={0.75}>0.75 in (Recommended Standard)</option>
                <option value={1.0}>1.0 in (Heavy Frost / Fast Freeze)</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-slate-700">
                Configuration A (Baseline)
              </span>
              <select
                value={configAId}
                onChange={(e) => setConfigAId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900"
              >
                {CONTAINER_SPECS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-teal-800">
                Configuration B (Compare Against)
              </span>
              <select
                value={configBId}
                onChange={(e) => setConfigBId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-teal-400 bg-teal-50/50 px-3 py-2 text-xs font-medium text-slate-900"
              >
                {CONTAINER_SPECS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Live Comparison Results & Shopping List */}
        <div className="flex flex-col justify-between rounded-2xl bg-slate-900 p-5 text-white lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              3. Side-by-Side Real Fit Results
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3.5">
                <span className="text-[11px] font-semibold uppercase text-slate-400">
                  Config A
                </span>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {results.a.totalPortions}{" "}
                  <span className="text-xs font-normal text-slate-400">portions</span>
                </p>
                <p className="mt-1 text-xs text-teal-300">
                  {results.a.totalUnits} containers · {results.a.familyDinners} family nights
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Space efficiency: {results.a.efficiencyPct}%
                </p>
              </div>

              <div className="rounded-xl border border-teal-500/60 bg-teal-950/60 p-3.5">
                <span className="text-[11px] font-semibold uppercase text-teal-300">
                  Config B
                </span>
                <p className="mt-1 text-2xl font-extrabold text-white">
                  {results.b.totalPortions}{" "}
                  <span className="text-xs font-normal text-teal-200">portions</span>
                </p>
                <p className="mt-1 text-xs text-teal-200">
                  {results.b.totalUnits} units · {results.b.familyDinners} family nights
                </p>
                <p className="mt-1 text-[11px] text-teal-300">
                  Space efficiency: {results.b.efficiencyPct}%
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-slate-800/70 p-3.5 text-xs">
              {results.portionDelta > 0 ? (
                <p className="text-teal-300">
                  <strong>Config B unlocks +{results.portionDelta} extra portions</strong> (
                  {Math.max(1, Math.floor(results.portionDelta / familySize))} additional nights
                  for a family of {familySize}) inside the exact same freezer drawers.
                </p>
              ) : results.portionDelta < 0 ? (
                <p className="text-amber-300">
                  <strong>Config A fits +{Math.abs(results.portionDelta)} more portions</strong> in
                  these drawer dimensions than Config B.
                </p>
              ) : (
                <p className="text-slate-300">
                  Both configurations deliver equal total portion capacity in your current drawer
                  geometry.
                </p>
              )}

              <div className="mt-3 space-y-1 border-t border-slate-700 pt-2.5 text-[11px] text-slate-300">
                <p className="font-semibold text-white">
                  Winning Packing Grid ({winningConfig.spec.label}):
                </p>
                {winningConfig.perZone.map((pz) => (
                  <p key={pz.zoneName}>
                    • {pz.zoneName}:{" "}
                    <span className="text-teal-300 font-semibold">
                      {pz.cols} wide × {pz.rows} deep × {pz.layers} high = {pz.totalUnits} units
                    </span>
                  </p>
                ))}
              </div>
            </div>

            {/* Shopping List */}
            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5">
              <p className="text-xs font-bold text-amber-300">
                Your Exact Container &amp; Label Shopping List
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                <li>
                  • <strong>{winningConfig.packsNeeded}× pack(s)</strong> of{" "}
                  {winningConfig.spec.label} (covers {winningConfig.totalUnits} units)
                </li>
                <li>
                  • <strong>1× roll</strong> of 0°F dissolvable or laminated freezer rotation labels
                </li>
                <li>
                  • <strong>1× set</strong> of vertical drawer divider bins (if filing flat bags or
                  bricks)
                </li>
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <AmazonButton
                  queryUS={winningConfig.spec.amazonQueryUS}
                  queryES={winningConfig.spec.amazonQueryES}
                  label="Shop Matched Containers"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-500"
                />
                <AmazonButton
                  queryUS="dissolvable freezer food labels 0 degree cold resistant"
                  queryES="etiquetas congelador resistentes frio solubles agua"
                  label="Freezer Labels"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              openChat(
                `My freezer has ${zones
                  .map((z) => `${z.name} (${z.widthIn}x${z.depthIn}x${z.heightIn} in)`)
                  .join(", ")} for a family of ${familySize}. Should I use ${specA.label} or ${specB.label}?`
              )
            }
            className="mt-4 w-full rounded-xl border border-teal-500/40 bg-teal-600/20 px-4 py-2.5 text-xs font-semibold text-teal-200 transition hover:bg-teal-600/30 cursor-pointer"
          >
            🧊 Ask Freezer AI to Fine-Tune This Layout
          </button>
        </div>
      </div>
    </section>
  );
}
