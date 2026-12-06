/**
 * Geometry for the hero street: a row of rented town houses at dusk.
 * Lit windows are the tenants at home, which is the core promise:
 * the property is sold, the people living there stay.
 *
 * Pure data (no imports) so it can be rendered by React and by the
 * Open Graph image build script alike.
 */

export const FACADE_WIDTH = 1200;
export const FACADE_HEIGHT = 300;
const GROUND = FACADE_HEIGHT;

type RoofKind = "pitch" | "step" | "bell" | "flat";

type House = {
  x: number;
  width: number;
  body: number;
  roof: RoofKind;
  roofHeight: number;
  floors: number;
  columns: number;
};

const HOUSES: House[] = [
  { x: 0, width: 150, body: 150, roof: "pitch", roofHeight: 58, floors: 3, columns: 2 },
  { x: 150, width: 170, body: 175, roof: "step", roofHeight: 75, floors: 4, columns: 3 },
  { x: 320, width: 120, body: 195, roof: "bell", roofHeight: 60, floors: 4, columns: 2 },
  { x: 440, width: 230, body: 205, roof: "flat", roofHeight: 0, floors: 5, columns: 5 },
  { x: 670, width: 140, body: 185, roof: "step", roofHeight: 66, floors: 4, columns: 2 },
  { x: 810, width: 160, body: 160, roof: "bell", roofHeight: 70, floors: 3, columns: 3 },
  { x: 970, width: 230, body: 190, roof: "flat", roofHeight: 0, floors: 4, columns: 5 },
];

/** Gap between neighbouring houses so each reads as its own property. */
const PARTY_WALL = 3;

export type Rect = { x: number; y: number; width: number; height: number };
export type FacadeWindow = Rect & { lit: boolean; order: number };

export type Facade = {
  buildings: { d: string; tone: "a" | "b" }[];
  cornices: Rect[];
  doors: Rect[];
  windows: FacadeWindow[];
  /** One path with the glazing bars of every window. */
  mullions: string;
};

const r = (n: number) => Math.round(n * 10) / 10;

function outline(house: House): string {
  const x = house.x + PARTY_WALL / 2;
  const w = house.width - PARTY_WALL;
  const top = GROUND - house.body;
  const h = house.roofHeight;

  switch (house.roof) {
    case "pitch":
      return `M${r(x)} ${GROUND}V${top}L${r(x + w / 2)} ${top - h}L${r(x + w)} ${top}V${GROUND}Z`;
    case "step": {
      const step = h / 3;
      const inset = [0.13, 0.25, 0.37].map((f) => w * f);
      return [
        `M${r(x)} ${GROUND}V${top}`,
        `H${r(x + inset[0])}V${r(top - step)}`,
        `H${r(x + inset[1])}V${r(top - 2 * step)}`,
        `H${r(x + inset[2])}V${r(top - h)}`,
        `H${r(x + w - inset[2])}V${r(top - 2 * step)}`,
        `H${r(x + w - inset[1])}V${r(top - step)}`,
        `H${r(x + w - inset[0])}V${top}`,
        `H${r(x + w)}V${GROUND}Z`,
      ].join("");
    }
    case "bell": {
      const l = x + w * 0.3;
      const rr = x + w * 0.7;
      return [
        `M${r(x)} ${GROUND}V${top}`,
        `C${r(x)} ${r(top - h * 0.35)} ${r(l)} ${r(top - h * 0.3)} ${r(l)} ${r(top - h * 0.6)}`,
        `V${r(top - h * 0.85)}`,
        `Q${r(x + w / 2)} ${r(top - h * 1.12)} ${r(rr)} ${r(top - h * 0.85)}`,
        `V${r(top - h * 0.6)}`,
        `C${r(rr)} ${r(top - h * 0.3)} ${r(x + w)} ${r(top - h * 0.35)} ${r(x + w)} ${top}`,
        `V${GROUND}Z`,
      ].join("");
    }
    case "flat":
      return `M${r(x)} ${GROUND}V${top}H${r(x + w)}V${GROUND}Z`;
  }
}

/** Small deterministic PRNG so the lit pattern is identical on server and client. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function buildFacade(): Facade {
  const random = seeded(11);
  const facade: Facade = { buildings: [], cornices: [], doors: [], windows: [], mullions: "" };
  const mullions: string[] = [];

  const addWindow = (rect: Rect) => {
    const lit = random() < 0.46;
    facade.windows.push({ ...rect, lit, order: random() });
    const cx = r(rect.x + rect.width / 2);
    const cy = r(rect.y + rect.height * 0.42);
    mullions.push(
      `M${cx} ${r(rect.y)}V${r(rect.y + rect.height)}`,
      `M${r(rect.x)} ${cy}H${r(rect.x + rect.width)}`,
    );
  };

  HOUSES.forEach((house, index) => {
    facade.buildings.push({ d: outline(house), tone: index % 2 === 0 ? "a" : "b" });

    const x = house.x + PARTY_WALL / 2;
    const w = house.width - PARTY_WALL;
    const top = GROUND - house.body;

    if (house.roof === "flat") {
      facade.cornices.push({ x: r(x), y: top, width: r(w), height: 7 });
    }

    // Grid of windows, one row per floor. The ground floor gets a door.
    const padX = w * 0.14;
    const gapX = w * 0.08;
    const innerW = w - padX * 2;
    const winW = (innerW - gapX * (house.columns - 1)) / house.columns;
    const floorTop = top + (house.roof === "flat" ? 12 : 6);
    const floorH = (GROUND - floorTop) / house.floors;
    const doorColumn = house.columns % 2 === 1 ? Math.floor(house.columns / 2) : 0;

    for (let floor = 0; floor < house.floors; floor++) {
      const isGround = floor === house.floors - 1;
      for (let col = 0; col < house.columns; col++) {
        const wx = x + padX + col * (winW + gapX);
        if (isGround && col === doorColumn) {
          const doorW = winW * 0.86;
          const doorH = floorH * 0.78;
          facade.doors.push({
            x: r(wx + (winW - doorW) / 2),
            y: r(GROUND - doorH),
            width: r(doorW),
            height: r(doorH),
          });
          continue;
        }
        addWindow({
          x: r(wx),
          y: r(floorTop + floor * floorH + floorH * 0.2),
          width: r(winW),
          height: r(floorH * 0.56),
        });
      }
    }

    // One attic window in the gable.
    if (house.roof !== "flat") {
      const atticW = Math.min(winW * 0.8, w * 0.16);
      const atticH = house.roofHeight * 0.36;
      addWindow({
        x: r(x + w / 2 - atticW / 2),
        y: r(top - house.roofHeight * 0.58),
        width: r(atticW),
        height: r(atticH),
      });
    }
  });

  // Animation order: shuffle lit windows so they switch on across the street.
  facade.windows
    .filter((win) => win.lit)
    .sort((a, b) => a.order - b.order)
    .forEach((win, i) => {
      win.order = i;
    });

  facade.mullions = mullions.join("");
  return facade;
}
