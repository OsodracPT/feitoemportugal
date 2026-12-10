/**
 * The azulejo dress of a brand card: which category tile backs it and which
 * trust shield it shows. The tiles and shields are tokens in `tokens.css`, so
 * they follow the theme toggle as well as the system.
 */
import type { Brand } from '@fep/schema';

export const TILES = [
  'acessorios',
  'alimentacao',
  'animais',
  'bebidas',
  'calcado',
  'casa',
  'ceramica',
  'cosmetica',
  'crianca',
  'desporto',
  'joalharia',
  'mobiliario',
  'papelaria',
  'tecnologia',
  'texteis',
  'vestuario',
] as const;
export type Tile = (typeof TILES)[number];

/**
 * One tile per category, each repeating an object of its own. A presentation
 * choice, so it lives here and not in the CC BY taxonomy.
 */
export const CATEGORY_TILES: Record<string, Tile> = {
  'moda-e-vestuario': 'vestuario',
  calcado: 'calcado',
  acessorios: 'acessorios',
  joalharia: 'joalharia',
  'casa-e-decoracao': 'casa',
  'texteis-lar': 'texteis',
  mobiliario: 'mobiliario',
  'ceramica-e-vidro': 'ceramica',
  alimentacao: 'alimentacao',
  bebidas: 'bebidas',
  'cosmetica-e-higiene': 'cosmetica',
  'bebe-e-crianca': 'crianca',
  'desporto-e-outdoor': 'desporto',
  'papelaria-e-livros': 'papelaria',
  tecnologia: 'tecnologia',
  animais: 'animais',
  // No yarn tile yet: borrows the woven textiles tile until one is drawn.
  'las-e-fios': 'texteis',
};

export const categoryTile = (category: string): Tile => CATEGORY_TILES[category] ?? 'ceramica';

/** 1 Declarado, 2 Com fontes, 3 Verificada (design/README.md §5.6). */
export type TrustLevel = 1 | 2 | 3;

/** Two independent sources on the brand lift it from level 1 to level 2. */
export const MIN_SOURCES_FOR_LEVEL2 = 2;

/**
 * Every published brand states on its own site that it makes in Portugal, so
 * level 1 is the floor. Two independent sources recorded on the brand
 * (`verification.sources`, maintainer-set) lift it to level 2 "Com fontes";
 * a maintainer's confirmation (`verified`) makes it level 3 "Verificada".
 */
export const trustLevel = (brand: Brand): TrustLevel =>
  brand.verification?.verified
    ? 3
    : (brand.verification?.sources?.length ?? 0) >= MIN_SOURCES_FOR_LEVEL2
      ? 2
      : 1;
