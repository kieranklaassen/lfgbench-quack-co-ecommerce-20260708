export interface CustomizerOption {
  id: string;
  name: string;
  priceCents: number;
}

export interface ColorOption extends CustomizerOption {
  hex: string;
}

export interface EngravingConfig {
  text: string;
  fontId: string;
}

export interface CustomDuckConfig {
  baseColorId: string;
  hatId: string | null;
  eyewearId: string | null;
  neckwearId: string | null;
  finishId: string;
  engraving: EngravingConfig;
}
