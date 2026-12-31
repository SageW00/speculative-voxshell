import {
  validateBasicAuth,
  validatePathnamePattern
} from "./chunk-VY2VITKR.js";
import {
  require_warn_once
} from "./chunk-L3ZORRRN.js";
import {
  assetQueryFieldPath,
  assetQueryOperators,
  assetQueryRequest,
  assetQueryResultMode,
  assetQuerySort,
  assetQuerySourceDefinition,
  assetResourceContentOptions,
  assetResourceOutputSelection,
  createContentCompilationPlan,
  createQuerySourceCodec,
  createQueryWhereSchema,
  createStructuredQuery,
  defaultAssetResourceOutputSelection,
  external_exports,
  generateObjectExpression,
  getExpressionIdentifiers,
  hasAssetQueryOutput,
  hasPropertyAssignment,
  isQueryExpression,
  isValidExpression,
  mapQueryWhere,
  murmur2,
  parseDirectPathExpression,
  parseExpressionObject,
  parseJsonExpression,
  parseStaticMemberPath,
  parseStaticStringExpression,
  require_email_addresses,
  transpileExpression
} from "./chunk-2W2TM2HX.js";
import {
  __privateAdd,
  __privateGet,
  __privateMethod,
  __privateSet,
  __publicField,
  __toESM
} from "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/content-engine/lib/limits.js
var contentEngineLimits = {
  requestBytes: 512 * 1024,
  filterCount: 32,
  filterDepth: 8,
  sortCount: 8,
  outputFieldCount: 256,
  fieldPathDepth: 9,
  defaultResultCount: 20,
  resultCount: 1e3,
  resultBytes: 16 * 1024 * 1024,
  candidateDocuments: 1e3,
  documentGraphDocuments: 2e3,
  databaseBytes: 500 * 1024,
  frontmatterBytes: 64 * 1024,
  frontmatterDepth: 8,
  frontmatterFields: 256,
  frontmatterStringBytes: 16 * 1024,
  jsonBytes: 1024 * 1024,
  jsonDepth: 8,
  jsonFields: 256,
  jsonStringBytes: 16 * 1024,
  indexedPropertiesBytes: 64 * 1024,
  excerptBytes: 2 * 1024,
  mdxDepth: 100,
  mdxNodes: 2e4,
  mdxProps: 4e3,
  hydratedFileBytes: 1024 * 1024,
  hydratedTotalBytes: 2 * 1024 * 1024,
  hydratedFileCount: 20,
  hydratedRangeBytes: 256 * 1024,
  concurrentContentReads: 8
};

// node_modules/@webstudio-is/fonts/lib/index.js
var SYSTEM_FONTS = /* @__PURE__ */ new Map([
  [
    "System UI",
    {
      stack: ["system-ui", "sans-serif"],
      description: "System UI fonts are those native to the operating system interface. They are highly legible and easy to read at small sizes, contains many font weights, and is ideal for UI elements."
    }
  ],
  // Modern font stacks
  // https://github.com/system-fonts/modern-font-stacks
  [
    "Transitional",
    {
      stack: ["Charter", "Bitstream Charter", "Sitka Text", "Cambria", "serif"],
      description: "Transitional typefaces are a mix between Old Style and Modern typefaces that was developed during The Enlightenment. One of the most famous examples of a Transitional typeface is Times New Roman, which was developed for the Times of London newspaper."
    }
  ],
  [
    "Old Style",
    {
      stack: [
        "Iowan Old Style",
        "Palatino Linotype",
        "URW Palladio L",
        "P052",
        "serif"
      ],
      description: "Old Style typefaces are characterized by diagonal stress, low contrast between thick and thin strokes, and rounded serifs, and were developed in the Renaissance period. One of the most famous examples of an Old Style typeface is Garamond."
    }
  ],
  [
    "Humanist",
    {
      stack: [
        "Seravek",
        "Gill Sans Nova",
        "Ubuntu",
        "Calibri",
        "DejaVu Sans",
        "source-sans-pro",
        "sans-serif"
      ],
      description: "Humanist typefaces are characterized by their organic, calligraphic forms and low contrast between thick and thin strokes. These typefaces are inspired by the handwriting of the Renaissance period and are often considered to be more legible and easier to read than other sans-serif typefaces."
    }
  ],
  [
    "Geometric Humanist",
    {
      stack: [
        "Avenir",
        "Montserrat",
        "Corbel",
        "URW Gothic",
        "source-sans-pro",
        "sans-serif"
      ],
      description: "Geometric Humanist typefaces are characterized by their clean, geometric forms and uniform stroke widths. These typefaces are often considered to be modern and sleek in appearance, and are often used for headlines and other display purposes. Futura is a famous example of this classification."
    }
  ],
  [
    "Classical Humanist",
    {
      stack: [
        "Optima",
        "Candara",
        "Noto Sans",
        "source-sans-pro",
        "sans-serif"
      ],
      description: "Classical Humanist typefaces are characterized by how the strokes subtly widen as they reach the stroke terminals without ending in a serif. These typefaces are inspired by classical Roman capitals and the stone-carving on Renaissance-period tombstones."
    }
  ],
  [
    "Neo-Grotesque",
    {
      stack: [
        "Inter",
        "Roboto",
        "Helvetica Neue",
        "Arial Nova",
        "Nimbus Sans",
        "Arial",
        "sans-serif"
      ],
      description: "Neo-Grotesque typefaces are a style of sans-serif that was developed in the late 19th and early 20th centuries and is characterized by its clean, geometric forms and uniform stroke widths. One of the most famous examples of a Neo-Grotesque typeface is Helvetica."
    }
  ],
  [
    "Monospace Slab Serif",
    {
      stack: ["Nimbus Mono PS", "Courier New", "monospace"],
      description: "Monospace Slab Serif typefaces are characterized by their fixed-width letters, which have the same width regardless of their shape, and its simple, geometric forms. Used to emulate typewriter output for reports, tabular work and technical documentation."
    }
  ],
  [
    "Monospace Code",
    {
      stack: [
        "ui-monospace",
        "Cascadia Code",
        "Source Code Pro",
        "Menlo",
        "Consolas",
        "DejaVu Sans Mono",
        "monospace"
      ],
      description: "Monospace Code typefaces are specifically designed for use in programming and other technical applications. These typefaces are characterized by their monospaced design, which means that all letters and characters have the same width, and their clear, legible forms."
    }
  ],
  [
    "Industrial",
    {
      stack: [
        "Bahnschrift",
        "DIN Alternate",
        "Franklin Gothic Medium",
        "Nimbus Sans Narrow",
        "sans-serif-condensed",
        "sans-serif"
      ],
      description: "Industrial typefaces originated in the late 19th century and was heavily influenced by the advancements in technology and industry during that time. Industrial typefaces are characterized by their bold, sans-serif letterforms, simple and straightforward appearance, and the use of straight lines and geometric shapes."
    }
  ],
  [
    "Rounded Sans",
    {
      stack: [
        "ui-rounded",
        "Hiragino Maru Gothic ProN",
        "Quicksand",
        "Comfortaa",
        "Manjari",
        "Arial Rounded MT",
        "Arial Rounded MT Bold",
        "Calibri",
        "source-sans-pro",
        "sans-serif"
      ],
      description: "Rounded typefaces are characterized by the rounded curved letterforms and give a softer, friendlier appearance. The rounded edges give the typeface a more organic and playful feel, making it suitable for use in informal or child-friendly designs. The rounded sans-serif style has been popular since the 1950s, and it continues to be widely used in advertising, branding, and other forms of graphic design."
    }
  ],
  [
    "Slab Serif",
    {
      stack: [
        "Rockwell",
        "Rockwell Nova",
        "Roboto Slab",
        "DejaVu Serif",
        "Sitka Small",
        "serif"
      ],
      description: "Slab Serif typefaces are characterized by the presence of thick, block-like serifs on the ends of each letterform. These serifs are usually unbracketed, meaning they do not have any curved or tapered transitions to the main stroke of the letter."
    }
  ],
  [
    "Antique",
    {
      stack: [
        "Superclarendon",
        "Bookman Old Style",
        "URW Bookman",
        "URW Bookman L",
        "Georgia Pro",
        "Georgia",
        "serif"
      ],
      description: "Antique typefaces, also known as Egyptians, are a subset of serif typefaces that were popular in the 19th century. They are characterized by their block-like serifs and thick uniform stroke weight."
    }
  ],
  [
    "Didone",
    {
      stack: [
        "Didot",
        "Bodoni MT",
        "Noto Serif Display",
        "URW Palladio L",
        "P052",
        "Sylfaen",
        "serif"
      ],
      description: "Didone typefaces, also known as Modern typefaces, are characterized by the high contrast between thick and thin strokes, vertical stress, and hairline serifs with no bracketing. The Didone style emerged in the late 18th century and gained popularity during the 19th century."
    }
  ],
  [
    "Handwritten",
    {
      stack: [
        "Segoe Print",
        "Bradley Hand",
        "Chilanka",
        "TSCu_Comic",
        "casual",
        "cursive"
      ],
      description: "Handwritten typefaces are designed to mimic the look and feel of handwriting. Despite the vast array of handwriting styles, this font stack tend to adopt a more informal and everyday style of handwriting."
    }
  ],
  [
    "Arial",
    {
      stack: ["Arial", "Roboto", "sans-serif"],
      description: "A clean, sans-serif font designed for legibility and versatility. Ideal for modern, minimalistic designs or digital content that requires simplicity."
    }
  ],
  [
    "Times New Roman",
    {
      stack: ["Times New Roman", "sans"],
      description: "A classic serif font known for its formal, professional appearance. Best suited for traditional documents, reports, and academic writing."
    }
  ],
  [
    "Courier New",
    {
      stack: ["Courier New", "monospace"],
      description: "A monospaced serif font with uniform spacing, mimicking typewriter text. Perfect for coding, technical documents, or retro-styled designs."
    }
  ],
  // Chineese fonts
  [
    "SimSun",
    {
      stack: ["SimSun", "Songti SC, sans-serif"],
      description: "A traditional serif font designed for Chinese characters, offering clear and readable text. Ideal for formal Chinese documents or multilingual content requiring both Chinese and Latin text."
    }
  ],
  [
    "PingFang SC",
    {
      stack: ["PingFang SC", "Microsoft Ya Hei", "sans-serif"],
      description: "A modern sans-serif font designed for simplified Chinese characters. Sleek and clean, it’s best for digital content and interfaces where modern, streamlined design is needed."
    }
  ]
]);
var DEFAULT_FONT_FALLBACK = "sans-serif";
var FONT_FORMATS = /* @__PURE__ */ new Map([
  ["woff", "woff"],
  ["woff2", "woff2"],
  ["ttf", "truetype"]
]);
var FONT_MIME_TYPES = Array.from(FONT_FORMATS.keys()).map((format) => `.${format}`).join(", ");
var FONT_STYLES = ["normal", "italic", "oblique"];
var sanitizeCssUrl = (str) => JSON.stringify(str);
var fontFormatOrder = Array.from(FONT_FORMATS.values());
var getFontFormat = (asset2) => {
  const extension = asset2.name.slice(asset2.name.lastIndexOf(".") + 1);
  return FONT_FORMATS.has(extension) ? FONT_FORMATS.get(extension) ?? asset2.format : FONT_FORMATS.get(asset2.format) ?? asset2.format;
};
var formatFace = ({ asset: asset2, format, style, url: url2 }) => {
  const face = {
    fontFamily: asset2.meta.family,
    fontStyle: style,
    fontDisplay: "swap",
    src: `url(${sanitizeCssUrl(url2)}) format("${format}")`
  };
  if ("variationAxes" in asset2.meta) {
    const { wght, wdth } = asset2.meta.variationAxes;
    return {
      ...face,
      fontStretch: wdth ? `${wdth.min}% ${wdth.max}%` : void 0,
      fontWeight: wght ? `${wght.min} ${wght.max}` : void 0
    };
  }
  return {
    ...face,
    fontWeight: asset2.meta.weight
  };
};
var getKey = (asset2, style) => {
  if ("variationAxes" in asset2.meta) {
    const { wght, wdth } = asset2.meta.variationAxes;
    return JSON.stringify([asset2.meta.family, style, wght, wdth]);
  }
  return JSON.stringify([asset2.meta.family, style, asset2.meta.weight]);
};
var getStyles = (meta) => {
  const styles2 = /* @__PURE__ */ new Set([meta.style]);
  if ("variationAxes" in meta) {
    const { ital, slnt } = meta.variationAxes;
    if (ital !== void 0 && ital.min <= 0 && ital.max >= 1) {
      styles2.add("normal");
      styles2.add("italic");
    }
    if (slnt !== void 0 && slnt.min < slnt.max && slnt.min <= 0 && slnt.max >= 0) {
      styles2.add("normal");
      styles2.add("oblique");
    }
  }
  return Array.from(styles2);
};
var getFontFaces = (assets2, options) => {
  const { assetBaseUrl } = options;
  const faces = /* @__PURE__ */ new Map();
  const seenSources = /* @__PURE__ */ new Set();
  for (const asset2 of assets2) {
    const url2 = `${assetBaseUrl}${asset2.name}`;
    for (const style of getStyles(asset2.meta)) {
      const sourceKey = JSON.stringify([url2, style]);
      if (seenSources.has(sourceKey)) {
        continue;
      }
      seenSources.add(sourceKey);
      const assetKey = getKey(asset2, style);
      const format = getFontFormat(asset2);
      const sources = faces.get(assetKey) ?? /* @__PURE__ */ new Map();
      const existing = sources.get(format);
      if (existing === void 0 || url2 < existing.url) {
        sources.set(format, { asset: asset2, format, style, url: url2 });
      }
      faces.set(assetKey, sources);
    }
  }
  return Array.from(faces.values(), (sources) => {
    const [source, ...fallbacks] = Array.from(sources.values()).sort(
      (left, right) => fontFormatOrder.indexOf(left.format) - fontFormatOrder.indexOf(right.format)
    );
    const face = formatFace(source);
    face.src += fallbacks.map(
      ({ format: fallbackFormat, url: fallbackUrl }) => `, url(${sanitizeCssUrl(fallbackUrl)}) format("${fallbackFormat}")`
    ).join("");
    return face;
  });
};
var fontStyle = external_exports.enum(FONT_STYLES);
var fontFormat = external_exports.union([
  external_exports.literal("ttf"),
  external_exports.literal("woff"),
  external_exports.literal("woff2")
]);
var axisName = external_exports.string().regex(/^[A-Za-z][A-Za-z0-9]* *$/).length(4);
var variationAxes = external_exports.partialRecord(
  axisName,
  external_exports.object({
    name: external_exports.string(),
    min: external_exports.number(),
    default: external_exports.number(),
    max: external_exports.number()
  })
);
var fontMetaStatic = external_exports.object({
  family: external_exports.string(),
  style: fontStyle,
  weight: external_exports.number()
});
var fontMetaVariable = external_exports.object({
  family: external_exports.string(),
  style: fontStyle.default("normal"),
  variationAxes
});
var fontMeta = external_exports.union([fontMetaStatic, fontMetaVariable]);
var fontMetaUpdate = external_exports.union([
  fontMetaStatic.partial().strict(),
  external_exports.object({
    family: fontMetaVariable.shape.family.optional(),
    style: fontStyle.optional(),
    variationAxes: fontMetaVariable.shape.variationAxes.optional()
  }).strict()
]);
var mergeFontMeta = (current, override) => {
  const result = fontMetaUpdate.safeParse(override);
  if (result.success === false) {
    return;
  }
  const { family, style } = result.data;
  if ("variationAxes" in current) {
    const variationAxes2 = "variationAxes" in result.data ? result.data.variationAxes : void 0;
    return {
      ...current,
      ...family === void 0 ? {} : { family },
      ...style === void 0 ? {} : { style },
      ...variationAxes2 === void 0 ? {} : { variationAxes: variationAxes2 }
    };
  }
  const weight = "weight" in result.data ? result.data.weight : void 0;
  return {
    ...current,
    ...family === void 0 ? {} : { family },
    ...style === void 0 ? {} : { style },
    ...weight === void 0 ? {} : { weight }
  };
};
var fontWeights = {
  "100": {
    label: "Thin",
    names: ["thin", "hairline"]
  },
  "200": {
    label: "Extra Light",
    names: ["extra light", "extralight", "ultra light", "ultralight"]
  },
  "300": {
    label: "Light",
    names: ["light"]
  },
  "400": {
    label: "Normal",
    names: ["normal", "regular"]
  },
  "500": {
    label: "Medium",
    names: ["medium"]
  },
  "600": {
    label: "Semi Bold",
    names: ["semi bold", "semibold", "demi bold", "demibold"]
  },
  "700": {
    label: "Bold",
    names: ["bold"]
  },
  "800": {
    label: "Extra Bold",
    names: ["extra bold", "extrabold", "ultra bold", "ultrabold"]
  },
  "900": {
    label: "Black",
    names: ["black", "heavy"]
  }
};
var fontWeightNames = new Map(
  Object.keys(fontWeights).map((weight) => {
    const weightData = fontWeights[weight];
    return weightData.names.map((name) => [name, weight]);
  }).flat()
);

// node_modules/@webstudio-is/sdk/lib/index.js
var import_email_addresses = __toESM(require_email_addresses());

// node_modules/colorjs.io/src/multiply-matrices.js
function multiplyMatrices(A, B) {
  let m3 = A.length;
  let AM;
  let BM;
  let aVec = false;
  let bVec = false;
  if (!Array.isArray(A[0])) {
    AM = [
      /** @type {number[]} */
      A
    ];
    m3 = AM.length;
    aVec = true;
  } else {
    AM = /** @type {number[][]} */
    A;
  }
  if (!Array.isArray(B[0])) {
    BM = B.length > 0 ? B.map((x) => [x]) : [[]];
    bVec = true;
  } else {
    BM = /** @type {number[][]} */
    B;
  }
  let p3 = BM[0].length;
  let BM_cols = BM[0].map((_, i2) => BM.map((x) => x[i2]));
  let product = AM.map((row) => BM_cols.map((col) => {
    let ret = 0;
    if (!Array.isArray(row)) {
      for (let c4 of col) {
        ret += row * c4;
      }
      return ret;
    }
    for (let i2 = 0; i2 < row.length; i2++) {
      ret += row[i2] * (col[i2] || 0);
    }
    return ret;
  }));
  if (m3 === 1 && aVec) {
    product = product[0];
  }
  if (p3 === 1 && bVec) {
    if (m3 === 1 && aVec) {
      return product[0];
    } else {
      return product.map((x) => x[0]);
    }
  }
  return product;
}
function dot3(a3, b4) {
  return a3[0] * b4[0] + a3[1] * b4[1] + a3[2] * b4[2];
}
function multiply_v3_m3x3(input2, matrix, out = [0, 0, 0]) {
  const x = dot3(input2, matrix[0]);
  const y = dot3(input2, matrix[1]);
  const z = dot3(input2, matrix[2]);
  out[0] = x;
  out[1] = y;
  out[2] = z;
  return out;
}

// node_modules/colorjs.io/src/util.js
function isString(str) {
  return type(str) === "string";
}
function type(o) {
  let str = Object.prototype.toString.call(o);
  return (str.match(/^\[object\s+(.*?)\]$/)[1] || "").toLowerCase();
}
function serializeNumber(n3, { precision = 16, unit: unit2 }) {
  if (isNone(n3)) {
    return "none";
  }
  n3 = +toPrecision(n3, precision);
  return n3 + (unit2 ?? "");
}
function isNone(n3) {
  return n3 === null;
}
function skipNone(n3) {
  return isNone(n3) ? 0 : n3;
}
function toPrecision(n3, precision) {
  if (n3 === 0) {
    return 0;
  }
  let integer = ~~n3;
  let digits = 0;
  if (integer && precision) {
    digits = ~~Math.log10(Math.abs(integer)) + 1;
  }
  const multiplier = 10 ** (precision - digits);
  return Math.floor(n3 * multiplier + 0.5) / multiplier;
}
function interpolate(start, end, p3) {
  if (isNaN(start)) {
    return end;
  }
  if (isNaN(end)) {
    return start;
  }
  return start + (end - start) * p3;
}
function interpolateInv(start, end, value) {
  return (value - start) / (end - start);
}
function mapRange(from, to2, value) {
  if (!from || !to2 || from === to2 || from[0] === to2[0] && from[1] === to2[1] || isNaN(value) || value === null) {
    return value;
  }
  return interpolate(to2[0], to2[1], interpolateInv(from[0], from[1], value));
}
function clamp(min, val, max) {
  return Math.max(Math.min(max, val), min);
}
function copySign(to2, from) {
  return Math.sign(to2) === Math.sign(from) ? to2 : -to2;
}
function spow(base, exp) {
  return copySign(Math.abs(base) ** exp, base);
}
function zdiv(n3, d2) {
  return d2 === 0 ? 0 : n3 / d2;
}
function bisectLeft(arr, value, lo = 0, hi = arr.length) {
  while (lo < hi) {
    const mid = lo + hi >> 1;
    if (arr[mid] < value) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}
function isInstance(arg, constructor) {
  var _a8;
  if (arg instanceof constructor) {
    return true;
  }
  const targetName = constructor.name;
  while (arg) {
    const proto = Object.getPrototypeOf(arg);
    const constructorName = (_a8 = proto == null ? void 0 : proto.constructor) == null ? void 0 : _a8.name;
    if (constructorName === targetName) {
      return true;
    }
    if (!constructorName || constructorName === "Object") {
      return false;
    }
    arg = proto;
  }
  return false;
}

// node_modules/colorjs.io/src/Type.js
var Type = class {
  /**
   * @param {any} type
   * @param {import("./types.js").CoordMeta} coordMeta
   */
  constructor(type2, coordMeta) {
    // Class properties - declared here so that type inference works
    __publicField(this, "type");
    __publicField(this, "coordMeta");
    __publicField(this, "coordRange");
    /** @type {[number, number]} */
    __publicField(this, "range");
    if (typeof type2 === "object") {
      this.coordMeta = type2;
    }
    if (coordMeta) {
      this.coordMeta = coordMeta;
      this.coordRange = coordMeta.range ?? coordMeta.refRange;
    }
    if (typeof type2 === "string") {
      let params = type2.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);
      if (!params) {
        throw new TypeError(`Cannot parse ${type2} as a type definition.`);
      }
      this.type = params.groups.type;
      let { min, max } = params.groups;
      if (min || max) {
        this.range = [+min, +max];
      }
    }
  }
  /** @returns {[number, number]} */
  get computedRange() {
    if (this.range) {
      return this.range;
    }
    if (this.type === "<percentage>") {
      return this.percentageRange();
    } else if (this.type === "<angle>") {
      return [0, 360];
    }
    return null;
  }
  get unit() {
    if (this.type === "<percentage>") {
      return "%";
    } else if (this.type === "<angle>") {
      return "deg";
    }
    return "";
  }
  /**
   * Map a number to the internal representation
   * @param {number} number
   */
  resolve(number2) {
    if (this.type === "<angle>") {
      return number2;
    }
    let fromRange = this.computedRange;
    let toRange = this.coordRange;
    if (this.type === "<percentage>") {
      toRange ?? (toRange = this.percentageRange());
    }
    return mapRange(fromRange, toRange, number2);
  }
  /**
   * Serialize a number from the internal representation to a string
   * @param {number} number
   * @param {number} [precision]
   */
  serialize(number2, precision) {
    let toRange = this.type === "<percentage>" ? this.percentageRange(100) : this.computedRange;
    let unit2 = this.unit;
    number2 = mapRange(this.coordRange, toRange, number2);
    return serializeNumber(number2, { unit: unit2, precision });
  }
  toString() {
    let ret = this.type;
    if (this.range) {
      let [min = "", max = ""] = this.range;
      ret += `[${min},${max}]`;
    }
    return ret;
  }
  /**
   * Returns a percentage range for values of this type
   * @param {number} scale
   * @returns {[number, number]}
   */
  percentageRange(scale2 = 1) {
    let range3;
    if (this.coordMeta && this.coordMeta.range || this.coordRange && this.coordRange[0] >= 0) {
      range3 = [0, 1];
    } else {
      range3 = [-1, 1];
    }
    return [range3[0] * scale2, range3[1] * scale2];
  }
  static get(type2, coordMeta) {
    if (isInstance(type2, this)) {
      return type2;
    }
    return new this(type2, coordMeta);
  }
};

// node_modules/colorjs.io/src/Format.js
var instance = Symbol("instance");
var Format = class _Format {
  /**
   * @param {FormatInterface} format
   * @param {ColorSpace} space
   */
  constructor(format, space = format.space) {
    // Class properties - declared here so that type inference works
    __publicField(this, "type");
    __publicField(this, "name");
    __publicField(this, "spaceCoords");
    /** @type {Type[][]} */
    __publicField(this, "coords");
    /** @type {string | undefined} */
    __publicField(this, "id");
    /** @type {boolean | undefined} */
    __publicField(this, "alpha");
    format[instance] = this;
    this.type = "function";
    this.name = "color";
    Object.assign(this, format);
    this.space = space;
    if (this.type === "custom") {
      return;
    }
    this.spaceCoords = Object.values(space.coords);
    if (!this.coords) {
      this.coords = this.spaceCoords.map((coordMeta) => {
        let ret = ["<number>", "<percentage>"];
        if (coordMeta.type === "angle") {
          ret.push("<angle>");
        }
        return ret;
      });
    }
    this.coords = this.coords.map(
      /** @param {string | string[] | Type[]} types */
      (types, i2) => {
        let coordMeta = this.spaceCoords[i2];
        if (typeof types === "string") {
          types = types.trim().split(/\s*\|\s*/);
        }
        return types.map((type2) => Type.get(type2, coordMeta));
      }
    );
  }
  /**
   * @param {Coords} coords
   * @param {number} precision
   * @param {Type[]} types
   */
  serializeCoords(coords, precision, types) {
    types = coords.map((_, i2) => Type.get((types == null ? void 0 : types[i2]) ?? this.coords[i2][0], this.spaceCoords[i2]));
    return coords.map((c4, i2) => types[i2].serialize(c4, precision));
  }
  /**
   * Validates the coordinates of a color against a format's coord grammar and
   * maps the coordinates to the range or refRange of the coordinates.
   * @param {Coords} coords
   * @param {[string, string, string]} types
   */
  coerceCoords(coords, types) {
    return Object.entries(this.space.coords).map(([id, coordMeta], i2) => {
      let arg = coords[i2];
      if (isNone(arg) || isNaN(arg)) {
        return arg;
      }
      let providedType = types[i2];
      let type2 = this.coords[i2].find((c4) => c4.type == providedType);
      if (!type2) {
        let coordName = coordMeta.name || id;
        throw new TypeError(
          `${providedType ?? /** @type {any} */
          (arg == null ? void 0 : arg.raw) ?? arg} not allowed for ${coordName} in ${this.name}()`
        );
      }
      arg = type2.resolve(arg);
      if (type2.range) {
        types[i2] = type2.toString();
      }
      return arg;
    });
  }
  /**
   * @returns {boolean | Required<FormatInterface>["serialize"]}
   */
  canSerialize() {
    return this.type === "function" || /** @type {any} */
    this.serialize;
  }
  /**
   * @param {string} str
   * @returns {(import("./types.js").ColorConstructor) | undefined | null}
   */
  parse(str) {
    return null;
  }
  /**
   * @param {Format | FormatInterface} format
   * @param {RemoveFirstElement<ConstructorParameters<typeof Format>>} args
   * @returns {Format}
   */
  static get(format, ...args) {
    if (!format || isInstance(format, this)) {
      return (
        /** @type {Format} */
        format
      );
    }
    if (format[instance]) {
      return format[instance];
    }
    return new _Format(format, ...args);
  }
};

// node_modules/colorjs.io/src/hooks.js
var Hooks = class {
  add(name, callback, first) {
    if (typeof arguments[0] != "string") {
      for (var name in arguments[0]) {
        this.add(name, arguments[0][name], arguments[1]);
      }
      return;
    }
    (Array.isArray(name) ? name : [name]).forEach(function(name2) {
      this[name2] = this[name2] || [];
      if (callback) {
        this[name2][first ? "unshift" : "push"](callback);
      }
    }, this);
  }
  run(name, env) {
    this[name] = this[name] || [];
    this[name].forEach(function(callback) {
      callback.call(env && env.context ? env.context : env, env);
    });
  }
};
var hooks = new Hooks();
var hooks_default = hooks;

// node_modules/colorjs.io/src/adapt.js
var WHITES = {
  // for compatibility, the four-digit chromaticity-derived ones everyone else uses
  D50: [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585],
  D65: [0.3127 / 0.329, 1, (1 - 0.3127 - 0.329) / 0.329]
};
function getWhite(name) {
  if (Array.isArray(name)) {
    return name;
  }
  return WHITES[name];
}
function adapt(W1, W2, XYZ, options = {}) {
  W1 = getWhite(W1);
  W2 = getWhite(W2);
  if (!W1 || !W2) {
    throw new TypeError(
      `Missing white point to convert ${!W1 ? "from" : ""}${!W1 && !W2 ? "/" : ""}${!W2 ? "to" : ""}`
    );
  }
  if (W1 === W2) {
    return XYZ;
  }
  let env = { W1, W2, XYZ, options };
  hooks_default.run("chromatic-adaptation-start", env);
  if (!env.M) {
    if (env.W1 === WHITES.D65 && env.W2 === WHITES.D50) {
      env.M = [
        [1.0479297925449969, 0.022946870601609652, -0.05019226628920524],
        [0.02962780877005599, 0.9904344267538799, -0.017073799063418826],
        [-0.009243040646204504, 0.015055191490298152, 0.7518742814281371]
      ];
    } else if (env.W1 === WHITES.D50 && env.W2 === WHITES.D65) {
      env.M = [
        [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
        [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
        [0.012314014864481998, -0.020507649298898964, 1.330365926242124]
      ];
    }
  }
  hooks_default.run("chromatic-adaptation-end", env);
  if (env.M) {
    return multiply_v3_m3x3(env.XYZ, env.M);
  } else {
    throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.");
  }
}

// node_modules/colorjs.io/src/defaults.js
var _a, _b, _c;
var defaults_default = {
  gamut_mapping: "css",
  precision: 5,
  deltaE: "76",
  // Default deltaE method
  verbose: ((_c = (_b = (_a = globalThis == null ? void 0 : globalThis.process) == null ? void 0 : _a.env) == null ? void 0 : _b.NODE_ENV) == null ? void 0 : _c.toLowerCase()) !== "test",
  warn: function warn(msg) {
    var _a8, _b2;
    if (this.verbose) {
      (_b2 = (_a8 = globalThis == null ? void 0 : globalThis.console) == null ? void 0 : _a8.warn) == null ? void 0 : _b2.call(_a8, msg);
    }
  }
};

// node_modules/colorjs.io/src/parse.js
function parse(str, options) {
  var _a8, _b2, _c2;
  let env = {
    str: (_a8 = String(str)) == null ? void 0 : _a8.trim(),
    options
  };
  hooks_default.run("parse-start", env);
  if (env.color) {
    return env.color;
  }
  env.parsed = parseFunction(env.str);
  let ret;
  let meta = env.options ? env.options.parseMeta ?? env.options.meta : null;
  if (env.parsed) {
    let name = env.parsed.name;
    let format;
    let space;
    let coords = env.parsed.args;
    let types = coords.map((c4, i2) => {
      var _a9;
      return (_a9 = env.parsed.argMeta[i2]) == null ? void 0 : _a9.type;
    });
    if (name === "color") {
      let id = coords.shift();
      types.shift();
      let alternateId = id.startsWith("--") ? id.substring(2) : `--${id}`;
      let ids = [id, alternateId];
      format = ColorSpace.findFormat({ name, id: ids, type: "function" });
      if (!format) {
        let didYouMean;
        let registryId = id in ColorSpace.registry ? id : alternateId;
        if (registryId in ColorSpace.registry) {
          let cssId = (_c2 = (_b2 = ColorSpace.registry[registryId].formats) == null ? void 0 : _b2.color) == null ? void 0 : _c2.id;
          if (cssId) {
            let altColor = str.replace("color(" + id, "color(" + cssId);
            didYouMean = `Did you mean ${altColor}?`;
          }
        }
        throw new TypeError(
          `Cannot parse ${env.str}. ` + (didYouMean ?? "Missing a plugin?")
        );
      }
      space = format.space;
      if (format.id.startsWith("--") && !id.startsWith("--")) {
        defaults_default.warn(
          `${space.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${format.id}) instead of color(${id}).`
        );
      }
      if (id.startsWith("--") && !format.id.startsWith("--")) {
        defaults_default.warn(
          `${space.name} is a standard space and supported in the CSS spec. Use color(${format.id}) instead of prefixed color(${id}).`
        );
      }
    } else {
      format = ColorSpace.findFormat({ name, type: "function" });
      space = format.space;
    }
    if (meta) {
      Object.assign(meta, {
        format,
        formatId: format.name,
        types,
        commas: env.parsed.commas
      });
    }
    let alpha = 1;
    if (env.parsed.lastAlpha) {
      alpha = env.parsed.args.pop();
      if (meta) {
        meta.alphaType = types.pop();
      }
    }
    let coordCount = format.coords.length;
    if (coords.length !== coordCount) {
      throw new TypeError(
        `Expected ${coordCount} coordinates for ${space.id} in ${env.str}), got ${coords.length}`
      );
    }
    coords = format.coerceCoords(coords, types);
    ret = { spaceId: space.id, coords, alpha };
  } else {
    spaceloop: for (let space of ColorSpace.all) {
      for (let formatId in space.formats) {
        let format = space.formats[formatId];
        if (format.type !== "custom") {
          continue;
        }
        if (format.test && !format.test(env.str)) {
          continue;
        }
        let formatObject = space.getFormat(format);
        let color2 = formatObject.parse(env.str);
        if (color2) {
          if (meta) {
            Object.assign(meta, { format: formatObject, formatId });
          }
          ret = color2;
          break spaceloop;
        }
      }
    }
  }
  if (!ret) {
    throw new TypeError(`Could not parse ${str} as a color. Missing a plugin?`);
  }
  ret.alpha = isNone(ret.alpha) ? ret.alpha : ret.alpha === void 0 ? 1 : clamp(0, ret.alpha, 1);
  return ret;
}
var units = {
  "%": 0.01,
  deg: 1,
  grad: 0.9,
  rad: 180 / Math.PI,
  turn: 360
};
var regex = {
  // Need to list calc(NaN) explicitly as otherwise its ending paren would terminate the function call
  function: /^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,
  number: /^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,
  unitValue: RegExp(`(${Object.keys(units).join("|")})$`),
  // NOTE The -+ are not just for prefix, but also for idents, and e+N notation!
  singleArgument: /\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g
};
function parseArgument(rawArg) {
  var _a8;
  let meta = {};
  let unit2 = (_a8 = rawArg.match(regex.unitValue)) == null ? void 0 : _a8[0];
  let value = meta.raw = rawArg;
  if (unit2) {
    meta.type = unit2 === "%" ? "<percentage>" : "<angle>";
    meta.unit = unit2;
    meta.unitless = Number(value.slice(0, -unit2.length));
    value = meta.unitless * units[unit2];
  } else if (regex.number.test(value)) {
    value = Number(value);
    meta.type = "<number>";
  } else if (value === "none") {
    value = null;
  } else if (value === "NaN" || value === "calc(NaN)") {
    value = NaN;
    meta.type = "<number>";
  } else {
    meta.type = "<ident>";
  }
  return { value: (
    /** @type {number} */
    value
  ), meta: (
    /** @type {ArgumentMeta} */
    meta
  ) };
}
function parseFunction(str) {
  if (!str) {
    return;
  }
  str = str.trim();
  let parts = str.match(regex.function);
  if (parts) {
    let args = [];
    let argMeta = [];
    let lastAlpha = false;
    let name = parts[1].toLowerCase();
    let separators = parts[2].replace(regex.singleArgument, ($0, rawArg) => {
      let { value, meta } = parseArgument(rawArg);
      if (
        // If there's a slash here, it's modern syntax
        $0.startsWith("/") || // If there's still elements to process after there's already 3 in `args` (and the we're not dealing with "color()"), it's likely to be a legacy color like "hsl(0, 0%, 0%, 0.5)"
        name !== "color" && args.length === 3
      ) {
        lastAlpha = true;
      }
      args.push(value);
      argMeta.push(meta);
      return "";
    });
    return {
      name,
      args,
      argMeta,
      lastAlpha,
      commas: separators.includes(","),
      rawName: parts[1],
      rawArgs: parts[2]
    };
  }
}

// node_modules/colorjs.io/src/getColor.js
function getColor(color2, options) {
  if (Array.isArray(color2)) {
    return color2.map((c4) => getColor(c4, options));
  }
  if (!color2) {
    throw new TypeError("Empty color reference");
  }
  if (isString(color2)) {
    color2 = parse(color2, options);
  }
  let space = color2.space || color2.spaceId;
  if (typeof space === "string") {
    color2.space = ColorSpace.get(space);
  }
  if (color2.alpha === void 0) {
    color2.alpha = 1;
  }
  return color2;
}

// node_modules/colorjs.io/src/ColorSpace.js
var ε = 75e-6;
var _ColorSpace = class _ColorSpace {
  constructor(options) {
    var _a8;
    this.id = options.id;
    this.name = options.name;
    this.base = options.base ? _ColorSpace.get(options.base) : null;
    this.aliases = options.aliases;
    if (this.base) {
      this.fromBase = options.fromBase;
      this.toBase = options.toBase;
    }
    let coords = options.coords ?? this.base.coords;
    for (let name in coords) {
      if (!("name" in coords[name])) {
        coords[name].name = name;
      }
    }
    this.coords = coords;
    let white6 = options.white ?? this.base.white ?? "D65";
    this.white = getWhite(white6);
    this.formats = options.formats ?? {};
    for (let name in this.formats) {
      let format = this.formats[name];
      format.type || (format.type = "function");
      format.name || (format.name = name);
    }
    if (!((_a8 = this.formats.color) == null ? void 0 : _a8.id)) {
      this.formats.color = {
        ...this.formats.color ?? {},
        id: options.cssId || this.id
      };
    }
    if (options.gamutSpace) {
      this.gamutSpace = options.gamutSpace === "self" ? this : _ColorSpace.get(options.gamutSpace);
    } else {
      if (this.isPolar) {
        this.gamutSpace = this.base;
      } else {
        this.gamutSpace = this;
      }
    }
    if (this.gamutSpace.isUnbounded) {
      this.inGamut = (coords2, options2) => {
        return true;
      };
    }
    this.referred = options.referred;
    Object.defineProperty(this, "path", {
      value: getPath(this).reverse(),
      writable: false,
      enumerable: true,
      configurable: true
    });
    hooks_default.run("colorspace-init-end", this);
  }
  inGamut(coords, { epsilon = ε } = {}) {
    if (!this.equals(this.gamutSpace)) {
      coords = this.to(this.gamutSpace, coords);
      return this.gamutSpace.inGamut(coords, { epsilon });
    }
    let coordMeta = Object.values(this.coords);
    return coords.every((c4, i2) => {
      let meta = coordMeta[i2];
      if (meta.type !== "angle" && meta.range) {
        if (isNone(c4)) {
          return true;
        }
        let [min, max] = meta.range;
        return (min === void 0 || c4 >= min - epsilon) && (max === void 0 || c4 <= max + epsilon);
      }
      return true;
    });
  }
  get isUnbounded() {
    return Object.values(this.coords).every((coord) => !("range" in coord));
  }
  get cssId() {
    var _a8, _b2;
    return ((_b2 = (_a8 = this.formats) == null ? void 0 : _a8.color) == null ? void 0 : _b2.id) || this.id;
  }
  get isPolar() {
    for (let id in this.coords) {
      if (this.coords[id].type === "angle") {
        return true;
      }
    }
    return false;
  }
  /**
   * Lookup a format in this color space
   * @param {string | object | Format} format - Format id if string. If object, it's converted to a `Format` object and returned.
   * @returns {Format}
   */
  getFormat(format) {
    if (!format) {
      return null;
    }
    if (format === "default") {
      format = Object.values(this.formats)[0];
    } else if (typeof format === "string") {
      format = this.formats[format];
    }
    let ret = Format.get(format, this);
    if (ret !== format && format.name in this.formats) {
      this.formats[format.name] = ret;
    }
    return ret;
  }
  /**
   * Check if this color space is the same as another color space reference.
   * Allows proxying color space objects and comparing color spaces with ids.
   * @param {string | ColorSpace} space ColorSpace object or id to compare to
   * @returns {boolean}
   */
  equals(space) {
    if (!space) {
      return false;
    }
    return this === space || this.id === space || this.id === space.id;
  }
  to(space, coords) {
    if (arguments.length === 1) {
      const color2 = getColor(space);
      [space, coords] = [color2.space, color2.coords];
    }
    space = _ColorSpace.get(space);
    if (this.equals(space)) {
      return coords;
    }
    coords = coords.map((c4) => isNone(c4) ? 0 : c4);
    let myPath = this.path;
    let otherPath = space.path;
    let connectionSpace, connectionSpaceIndex;
    for (let i2 = 0; i2 < myPath.length; i2++) {
      if (myPath[i2].equals(otherPath[i2])) {
        connectionSpace = myPath[i2];
        connectionSpaceIndex = i2;
      } else {
        break;
      }
    }
    if (!connectionSpace) {
      throw new Error(
        `Cannot convert between color spaces ${this} and ${space}: no connection space was found`
      );
    }
    for (let i2 = myPath.length - 1; i2 > connectionSpaceIndex; i2--) {
      coords = myPath[i2].toBase(coords);
    }
    for (let i2 = connectionSpaceIndex + 1; i2 < otherPath.length; i2++) {
      coords = otherPath[i2].fromBase(coords);
    }
    return coords;
  }
  from(space, coords) {
    if (arguments.length === 1) {
      const color2 = getColor(space);
      [space, coords] = [color2.space, color2.coords];
    }
    space = _ColorSpace.get(space);
    return space.to(this, coords);
  }
  toString() {
    return `${this.name} (${this.id})`;
  }
  getMinCoords() {
    let ret = [];
    for (let id in this.coords) {
      let meta = this.coords[id];
      let range3 = meta.range || meta.refRange;
      ret.push((range3 == null ? void 0 : range3.min) ?? 0);
    }
    return ret;
  }
  // Returns array of unique color spaces
  static get all() {
    return [...new Set(Object.values(_ColorSpace.registry))];
  }
  static register(id, space) {
    if (arguments.length === 1) {
      space = arguments[0];
      id = space.id;
    }
    space = this.get(space);
    if (this.registry[id] && this.registry[id] !== space) {
      throw new Error(`Duplicate color space registration: '${id}'`);
    }
    this.registry[id] = space;
    if (arguments.length === 1 && space.aliases) {
      for (let alias of space.aliases) {
        this.register(alias, space);
      }
    }
    return space;
  }
  /**
   * Lookup ColorSpace object by name
   * @param {ColorSpace | string} name
   */
  static get(space, ...alternatives) {
    if (!space || isInstance(space, this)) {
      return space;
    }
    let argType = type(space);
    if (argType === "string") {
      let ret = _ColorSpace.registry[space.toLowerCase()];
      if (!ret) {
        throw new TypeError(`No color space found with id = "${space}"`);
      }
      return ret;
    }
    if (alternatives.length) {
      return _ColorSpace.get(...alternatives);
    }
    throw new TypeError(`${space} is not a valid color space`);
  }
  /**
   * Look up all color spaces for a format that matches certain criteria
   * @param {object | string} filters
   * @param {Array<ColorSpace>} [spaces=ColorSpace.all]
   * @returns {Format | null}
   */
  static findFormat(filters, spaces = _ColorSpace.all) {
    if (!filters) {
      return null;
    }
    if (typeof filters === "string") {
      filters = { name: filters };
    }
    for (let space of spaces) {
      for (let [name, format] of Object.entries(space.formats)) {
        format.name ?? (format.name = name);
        format.type ?? (format.type = "function");
        let matches = (!filters.name || format.name === filters.name) && (!filters.type || format.type === filters.type);
        if (filters.id) {
          let ids = format.ids || [format.id];
          let filterIds = Array.isArray(filters.id) ? filters.id : [filters.id];
          matches && (matches = filterIds.some((id) => ids.includes(id)));
        }
        if (matches) {
          let ret = Format.get(format, space);
          if (ret !== format) {
            space.formats[format.name] = ret;
          }
          return ret;
        }
      }
    }
    return null;
  }
  /**
   * Get metadata about a coordinate of a color space
   *
   * @static
   * @param {Array | string} ref
   * @param {ColorSpace | string} [workingSpace]
   * @return {Object}
   */
  static resolveCoord(ref, workingSpace) {
    var _a8;
    let coordType = type(ref);
    let space, coord;
    if (coordType === "string") {
      if (ref.includes(".")) {
        [space, coord] = ref.split(".");
      } else {
        [space, coord] = [, ref];
      }
    } else if (Array.isArray(ref)) {
      [space, coord] = ref;
    } else {
      space = ref.space;
      coord = ref.coordId;
    }
    space = _ColorSpace.get(space);
    if (!space) {
      space = workingSpace;
    }
    if (!space) {
      throw new TypeError(
        `Cannot resolve coordinate reference ${ref}: No color space specified and relative references are not allowed here`
      );
    }
    coordType = type(coord);
    if (coordType === "number" || coordType === "string" && coord >= 0) {
      let meta = Object.entries(space.coords)[coord];
      if (meta) {
        return { space, id: meta[0], index: coord, ...meta[1] };
      }
    }
    space = _ColorSpace.get(space);
    let normalizedCoord = coord.toLowerCase();
    let i2 = 0;
    for (let id in space.coords) {
      let meta = space.coords[id];
      if (id.toLowerCase() === normalizedCoord || ((_a8 = meta.name) == null ? void 0 : _a8.toLowerCase()) === normalizedCoord) {
        return { space, id, index: i2, ...meta };
      }
      i2++;
    }
    throw new TypeError(
      `No "${coord}" coordinate found in ${space.name}. Its coordinates are: ${Object.keys(space.coords).join(", ")}`
    );
  }
};
__publicField(_ColorSpace, "registry", {});
__publicField(_ColorSpace, "DEFAULT_FORMAT", {
  type: "functions",
  name: "color"
});
var ColorSpace = _ColorSpace;
function getPath(space) {
  let ret = [space];
  for (let s = space; s = s.base; ) {
    ret.push(s);
  }
  return ret;
}

// node_modules/colorjs.io/src/spaces/xyz-d65.js
var xyz_d65_default = new ColorSpace({
  id: "xyz-d65",
  name: "XYZ D65",
  coords: {
    x: {
      refRange: [0, 1],
      name: "X"
    },
    y: {
      refRange: [0, 1],
      name: "Y"
    },
    z: {
      refRange: [0, 1],
      name: "Z"
    }
  },
  white: "D65",
  formats: {
    color: {
      ids: ["xyz-d65", "xyz"]
    }
  },
  aliases: ["xyz"]
});

// node_modules/colorjs.io/src/RGBColorSpace.js
var RGBColorSpace = class extends ColorSpace {
  /**
   * Creates a new RGB ColorSpace.
   * If coords are not specified, they will use the default RGB coords.
   * Instead of `fromBase()` and `toBase()` functions,
   * you can specify to/from XYZ matrices and have `toBase()` and `fromBase()` automatically generated.
   * @param {RGBOptions} options
   */
  constructor(options) {
    if (!options.coords) {
      options.coords = {
        r: {
          range: [0, 1],
          name: "Red"
        },
        g: {
          range: [0, 1],
          name: "Green"
        },
        b: {
          range: [0, 1],
          name: "Blue"
        }
      };
    }
    if (!options.base) {
      options.base = xyz_d65_default;
    }
    if (options.toXYZ_M && options.fromXYZ_M) {
      options.toBase ?? (options.toBase = (rgb) => {
        let xyz = multiply_v3_m3x3(rgb, options.toXYZ_M);
        if (this.white !== this.base.white) {
          xyz = adapt(this.white, this.base.white, xyz);
        }
        return xyz;
      });
      options.fromBase ?? (options.fromBase = (xyz) => {
        xyz = adapt(this.base.white, this.white, xyz);
        return multiply_v3_m3x3(xyz, options.fromXYZ_M);
      });
    }
    options.referred ?? (options.referred = "display");
    super(options);
  }
};

// node_modules/colorjs.io/src/getAll.js
function getAll(color2, options) {
  color2 = getColor(color2);
  let space = ColorSpace.get(options, options == null ? void 0 : options.space);
  let precision = options == null ? void 0 : options.precision;
  let coords;
  if (!space || color2.space.equals(space)) {
    coords = color2.coords.slice();
  } else {
    coords = space.from(color2);
  }
  return precision === void 0 ? coords : coords.map((coord) => toPrecision(coord, precision));
}

// node_modules/colorjs.io/src/get.js
function get(color2, prop2) {
  color2 = getColor(color2);
  if (prop2 === "alpha") {
    return color2.alpha ?? 1;
  }
  let { space, index } = ColorSpace.resolveCoord(prop2, color2.space);
  let coords = getAll(color2, space);
  return coords[index];
}

// node_modules/colorjs.io/src/setAll.js
function setAll(color2, space, coords, alpha) {
  color2 = getColor(color2);
  if (Array.isArray(space)) {
    [space, coords, alpha] = [color2.space, space, coords];
  }
  space = ColorSpace.get(space);
  color2.coords = space === color2.space ? coords.slice() : space.to(color2.space, coords);
  if (alpha !== void 0) {
    color2.alpha = alpha;
  }
  return color2;
}
setAll.returns = "color";

// node_modules/colorjs.io/src/set.js
function set(color2, prop2, value) {
  color2 = getColor(color2);
  if (arguments.length === 2 && type(arguments[1]) === "object") {
    let object = arguments[1];
    for (let p3 in object) {
      set(color2, p3, object[p3]);
    }
  } else {
    if (typeof value === "function") {
      value = value(get(color2, prop2));
    }
    if (prop2 === "alpha") {
      color2.alpha = value;
    } else {
      let { space, index } = ColorSpace.resolveCoord(prop2, color2.space);
      let coords = getAll(color2, space);
      coords[index] = value;
      setAll(color2, space, coords);
    }
  }
  return color2;
}
set.returns = "color";

// node_modules/colorjs.io/src/spaces/xyz-d50.js
var xyz_d50_default = new ColorSpace({
  id: "xyz-d50",
  name: "XYZ D50",
  white: "D50",
  base: xyz_d65_default,
  fromBase: (coords) => adapt(xyz_d65_default.white, "D50", coords),
  toBase: (coords) => adapt("D50", xyz_d65_default.white, coords)
});

// node_modules/colorjs.io/src/spaces/lab.js
var ε2 = 216 / 24389;
var ε3 = 24 / 116;
var κ = 24389 / 27;
var white = WHITES.D50;
var lab_default = new ColorSpace({
  id: "lab",
  name: "Lab",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    a: {
      refRange: [-125, 125]
    },
    b: {
      refRange: [-125, 125]
    }
  },
  // Assuming XYZ is relative to D50, convert to CIE Lab
  // from CIE standard, which now defines these as a rational fraction
  white,
  base: xyz_d50_default,
  // Convert D50-adapted XYX to Lab
  // CIE 15.3:2004 section 8.2.1.1
  fromBase(XYZ) {
    let xyz = XYZ.map((value, i2) => value / white[i2]);
    let f = xyz.map((value) => value > ε2 ? Math.cbrt(value) : (κ * value + 16) / 116);
    let L = 116 * f[1] - 16;
    let a3 = 500 * (f[0] - f[1]);
    let b4 = 200 * (f[1] - f[2]);
    return [L, a3, b4];
  },
  // Convert Lab to D50-adapted XYZ
  // Same result as CIE 15.3:2004 Appendix D although the derivation is different
  // http://www.brucelindbloom.com/index.html?Eqn_RGB_XYZ_Matrix.html
  toBase(Lab) {
    let [L, a3, b4] = Lab;
    let f = [];
    f[1] = (L + 16) / 116;
    f[0] = a3 / 500 + f[1];
    f[2] = f[1] - b4 / 200;
    let xyz = [
      f[0] > ε3 ? Math.pow(f[0], 3) : (116 * f[0] - 16) / κ,
      Lab[0] > 8 ? Math.pow((Lab[0] + 16) / 116, 3) : Lab[0] / κ,
      f[2] > ε3 ? Math.pow(f[2], 3) : (116 * f[2] - 16) / κ
    ];
    return xyz.map((value, i2) => value * white[i2]);
  },
  formats: {
    lab: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/angles.js
function constrain(angle) {
  if (typeof angle !== "number") {
    return angle;
  }
  return (angle % 360 + 360) % 360;
}

// node_modules/colorjs.io/src/spaces/lch.js
var lch_default = new ColorSpace({
  id: "lch",
  name: "LCH",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    c: {
      refRange: [0, 150],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: lab_default,
  fromBase(Lab) {
    if (this.ε === void 0) {
      let range3 = Object.values(this.base.coords)[1].refRange;
      let extent = range3[1] - range3[0];
      this.ε = extent / 1e5;
    }
    let [L, a3, b4] = Lab;
    let isAchromatic = Math.abs(a3) < this.ε && Math.abs(b4) < this.ε;
    let h = isAchromatic ? null : constrain(Math.atan2(b4, a3) * 180 / Math.PI);
    let C = isAchromatic ? 0 : Math.sqrt(a3 ** 2 + b4 ** 2);
    return [L, C, h];
  },
  toBase(lch) {
    let [L, C, h] = lch;
    let a3 = null, b4 = null;
    if (!isNone(h)) {
      C = C < 0 ? 0 : C;
      a3 = C * Math.cos(h * Math.PI / 180);
      b4 = C * Math.sin(h * Math.PI / 180);
    }
    return [L, a3, b4];
  },
  formats: {
    lch: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});

// node_modules/colorjs.io/src/deltaE/deltaE2000.js
var Gfactor = 25 ** 7;
var π = Math.PI;
var r2d = 180 / π;
var d2r = π / 180;
function pow7(x) {
  const x2 = x * x;
  const x7 = x2 * x2 * x2 * x;
  return x7;
}
function deltaE2000_default(color2, sample, { kL = 1, kC = 1, kH = 1 } = {}) {
  [color2, sample] = getColor([color2, sample]);
  let [L1, a1, b1] = lab_default.from(color2);
  let C1 = lch_default.from(lab_default, [L1, a1, b1])[1];
  let [L2, a22, b22] = lab_default.from(sample);
  let C2 = lch_default.from(lab_default, [L2, a22, b22])[1];
  if (C1 < 0) {
    C1 = 0;
  }
  if (C2 < 0) {
    C2 = 0;
  }
  let Cbar = (C1 + C2) / 2;
  let C7 = pow7(Cbar);
  let G = 0.5 * (1 - Math.sqrt(C7 / (C7 + Gfactor)));
  let adash1 = (1 + G) * a1;
  let adash2 = (1 + G) * a22;
  let Cdash1 = Math.sqrt(adash1 ** 2 + b1 ** 2);
  let Cdash2 = Math.sqrt(adash2 ** 2 + b22 ** 2);
  let h12 = adash1 === 0 && b1 === 0 ? 0 : Math.atan2(b1, adash1);
  let h22 = adash2 === 0 && b22 === 0 ? 0 : Math.atan2(b22, adash2);
  if (h12 < 0) {
    h12 += 2 * π;
  }
  if (h22 < 0) {
    h22 += 2 * π;
  }
  h12 *= r2d;
  h22 *= r2d;
  let ΔL = L2 - L1;
  let ΔC = Cdash2 - Cdash1;
  let hdiff = h22 - h12;
  let hsum = h12 + h22;
  let habs = Math.abs(hdiff);
  let Δh;
  if (Cdash1 * Cdash2 === 0) {
    Δh = 0;
  } else if (habs <= 180) {
    Δh = hdiff;
  } else if (hdiff > 180) {
    Δh = hdiff - 360;
  } else if (hdiff < -180) {
    Δh = hdiff + 360;
  } else {
    defaults_default.warn("the unthinkable has happened");
  }
  let ΔH = 2 * Math.sqrt(Cdash2 * Cdash1) * Math.sin(Δh * d2r / 2);
  let Ldash = (L1 + L2) / 2;
  let Cdash = (Cdash1 + Cdash2) / 2;
  let Cdash7 = pow7(Cdash);
  let hdash;
  if (Cdash1 * Cdash2 === 0) {
    hdash = hsum;
  } else if (habs <= 180) {
    hdash = hsum / 2;
  } else if (hsum < 360) {
    hdash = (hsum + 360) / 2;
  } else {
    hdash = (hsum - 360) / 2;
  }
  let lsq = (Ldash - 50) ** 2;
  let SL = 1 + 0.015 * lsq / Math.sqrt(20 + lsq);
  let SC = 1 + 0.045 * Cdash;
  let T = 1;
  T -= 0.17 * Math.cos((hdash - 30) * d2r);
  T += 0.24 * Math.cos(2 * hdash * d2r);
  T += 0.32 * Math.cos((3 * hdash + 6) * d2r);
  T -= 0.2 * Math.cos((4 * hdash - 63) * d2r);
  let SH = 1 + 0.015 * Cdash * T;
  let Δθ = 30 * Math.exp(-1 * ((hdash - 275) / 25) ** 2);
  let RC = 2 * Math.sqrt(Cdash7 / (Cdash7 + Gfactor));
  let RT = -1 * Math.sin(2 * Δθ * d2r) * RC;
  let dE = (ΔL / (kL * SL)) ** 2;
  dE += (ΔC / (kC * SC)) ** 2;
  dE += (ΔH / (kH * SH)) ** 2;
  dE += RT * (ΔC / (kC * SC)) * (ΔH / (kH * SH));
  return Math.sqrt(dE);
}

// node_modules/colorjs.io/src/spaces/oklab.js
var XYZtoLMS_M = [
  [0.819022437996703, 0.3619062600528904, -0.1288737815209879],
  [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
  [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]
];
var LMStoXYZ_M = [
  [1.2268798758459243, -0.5578149944602171, 0.2813910456659647],
  [-0.0405757452148008, 1.112286803280317, -0.0717110580655164],
  [-0.0763729366746601, -0.4214933324022432, 1.5869240198367816]
];
var LMStoLab_M = [
  [0.210454268309314, 0.7936177747023054, -0.0040720430116193],
  [1.9779985324311684, -2.42859224204858, 0.450593709617411],
  [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]
];
var LabtoLMS_M = [
  [1, 0.3963377773761749, 0.2158037573099136],
  [1, -0.1055613458156586, -0.0638541728258133],
  [1, -0.0894841775298119, -1.2914855480194092]
];
var oklab_default = new ColorSpace({
  id: "oklab",
  name: "Oklab",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    a: {
      refRange: [-0.4, 0.4]
    },
    b: {
      refRange: [-0.4, 0.4]
    }
  },
  // Note that XYZ is relative to D65
  white: "D65",
  base: xyz_d65_default,
  fromBase(XYZ) {
    let LMS = multiply_v3_m3x3(XYZ, XYZtoLMS_M);
    LMS[0] = Math.cbrt(LMS[0]);
    LMS[1] = Math.cbrt(LMS[1]);
    LMS[2] = Math.cbrt(LMS[2]);
    return multiply_v3_m3x3(LMS, LMStoLab_M, LMS);
  },
  toBase(OKLab) {
    let LMSg = multiply_v3_m3x3(OKLab, LabtoLMS_M);
    LMSg[0] = LMSg[0] ** 3;
    LMSg[1] = LMSg[1] ** 3;
    LMSg[2] = LMSg[2] ** 3;
    return multiply_v3_m3x3(LMSg, LMStoXYZ_M, LMSg);
  },
  formats: {
    oklab: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/deltaE/deltaEOK.js
function deltaEOK_default(color2, sample) {
  [color2, sample] = getColor([color2, sample]);
  let [L1, a1, b1] = oklab_default.from(color2);
  let [L2, a22, b22] = oklab_default.from(sample);
  let ΔL = L1 - L2;
  let Δa = a1 - a22;
  let Δb = b1 - b22;
  return Math.sqrt(ΔL ** 2 + Δa ** 2 + Δb ** 2);
}

// node_modules/colorjs.io/src/inGamut.js
var ε4 = 75e-6;
function inGamut(color2, space, { epsilon = ε4 } = {}) {
  color2 = getColor(color2);
  if (!space) {
    space = color2.space;
  }
  space = ColorSpace.get(space);
  let coords = color2.coords;
  if (space !== color2.space) {
    coords = space.from(color2);
  }
  return space.inGamut(coords, { epsilon });
}

// node_modules/colorjs.io/src/clone.js
function clone(color2) {
  return {
    space: color2.space,
    coords: (
      /** @type {Coords} */
      color2.coords.slice()
    ),
    alpha: color2.alpha
  };
}

// node_modules/colorjs.io/src/distance.js
function distance(color1, color2, space = "lab") {
  space = ColorSpace.get(space);
  let coords1 = space.from(color1);
  let coords2 = space.from(color2);
  return Math.sqrt(
    coords1.reduce((acc, c14, i2) => {
      let c24 = coords2[i2];
      if (isNone(c14) || isNone(c24)) {
        return acc;
      }
      return acc + (c24 - c14) ** 2;
    }, 0)
  );
}

// node_modules/colorjs.io/src/deltaE/deltaE76.js
function deltaE76(color2, sample) {
  return distance(color2, sample, "lab");
}

// node_modules/colorjs.io/src/deltaE/deltaECMC.js
var π2 = Math.PI;
var d2r2 = π2 / 180;
function deltaECMC_default(color2, sample, { l = 2, c: c4 = 1 } = {}) {
  [color2, sample] = getColor([color2, sample]);
  let [L1, a1, b1] = lab_default.from(color2);
  let [, C1, H1] = lch_default.from(lab_default, [L1, a1, b1]);
  let [L2, a22, b22] = lab_default.from(sample);
  let C2 = lch_default.from(lab_default, [L2, a22, b22])[1];
  if (C1 < 0) {
    C1 = 0;
  }
  if (C2 < 0) {
    C2 = 0;
  }
  let ΔL = L1 - L2;
  let ΔC = C1 - C2;
  let Δa = a1 - a22;
  let Δb = b1 - b22;
  let H2 = Δa ** 2 + Δb ** 2 - ΔC ** 2;
  let SL = 0.511;
  if (L1 >= 16) {
    SL = 0.040975 * L1 / (1 + 0.01765 * L1);
  }
  let SC = 0.0638 * C1 / (1 + 0.0131 * C1) + 0.638;
  let T;
  if (isNone(H1)) {
    H1 = 0;
  }
  if (H1 >= 164 && H1 <= 345) {
    T = 0.56 + Math.abs(0.2 * Math.cos((H1 + 168) * d2r2));
  } else {
    T = 0.36 + Math.abs(0.4 * Math.cos((H1 + 35) * d2r2));
  }
  let C4 = Math.pow(C1, 4);
  let F = Math.sqrt(C4 / (C4 + 1900));
  let SH = SC * (F * T + 1 - F);
  let dE = (ΔL / (l * SL)) ** 2;
  dE += (ΔC / (c4 * SC)) ** 2;
  dE += H2 / SH ** 2;
  return Math.sqrt(dE);
}

// node_modules/colorjs.io/src/spaces/xyz-abs-d65.js
var Yw = 203;
var xyz_abs_d65_default = new ColorSpace({
  // Absolute CIE XYZ, with a D65 whitepoint,
  // as used in most HDR colorspaces as a starting point.
  // SDR spaces are converted per BT.2048
  // so that diffuse, media white is 203 cd/m²
  id: "xyz-abs-d65",
  cssId: "--xyz-abs-d65",
  name: "Absolute XYZ D65",
  coords: {
    x: {
      refRange: [0, 9504.7],
      name: "Xa"
    },
    y: {
      refRange: [0, 1e4],
      name: "Ya"
    },
    z: {
      refRange: [0, 10888.3],
      name: "Za"
    }
  },
  base: xyz_d65_default,
  fromBase(XYZ) {
    return XYZ.map((v) => v * Yw);
  },
  toBase(AbsXYZ) {
    return AbsXYZ.map((v) => v / Yw);
  }
});

// node_modules/colorjs.io/src/spaces/jzazbz.js
var b = 1.15;
var g = 0.66;
var n = 2610 / 2 ** 14;
var ninv = 2 ** 14 / 2610;
var c1 = 3424 / 2 ** 12;
var c2 = 2413 / 2 ** 7;
var c3 = 2392 / 2 ** 7;
var p = 1.7 * 2523 / 2 ** 5;
var pinv = 2 ** 5 / (1.7 * 2523);
var d = -0.56;
var d0 = 16295499532821565e-27;
var XYZtoCone_M = [
  [0.41478972, 0.579999, 0.014648],
  [-0.20151, 1.120649, 0.0531008],
  [-0.0166008, 0.2648, 0.6684799]
];
var ConetoXYZ_M = [
  [1.9242264357876067, -1.0047923125953657, 0.037651404030618],
  [0.35031676209499907, 0.7264811939316552, -0.06538442294808501],
  [-0.09098281098284752, -0.3127282905230739, 1.5227665613052603]
];
var ConetoIab_M = [
  [0.5, 0.5, 0],
  [3.524, -4.066708, 0.542708],
  [0.199076, 1.096799, -1.295875]
];
var IabtoCone_M = [
  [1, 0.13860504327153927, 0.05804731615611883],
  [1, -0.1386050432715393, -0.058047316156118904],
  [1, -0.09601924202631895, -0.811891896056039]
];
var jzazbz_default = new ColorSpace({
  id: "jzazbz",
  name: "Jzazbz",
  coords: {
    jz: {
      refRange: [0, 1],
      name: "Jz"
    },
    az: {
      refRange: [-0.21, 0.21]
    },
    bz: {
      refRange: [-0.21, 0.21]
    }
  },
  base: xyz_abs_d65_default,
  fromBase(XYZ) {
    let [Xa, Ya, Za] = XYZ;
    let Xm = b * Xa - (b - 1) * Za;
    let Ym = g * Ya - (g - 1) * Xa;
    let LMS = multiply_v3_m3x3([Xm, Ym, Za], XYZtoCone_M);
    let PQLMS = (
      /** @type {Vector3} } */
      LMS.map(function(val) {
        let num = c1 + c2 * spow(val / 1e4, n);
        let denom = 1 + c3 * spow(val / 1e4, n);
        return spow(num / denom, p);
      })
    );
    let [Iz, az, bz] = multiply_v3_m3x3(PQLMS, ConetoIab_M);
    let Jz = (1 + d) * Iz / (1 + d * Iz) - d0;
    return [Jz, az, bz];
  },
  toBase(Jzazbz) {
    let [Jz, az, bz] = Jzazbz;
    let Iz = (Jz + d0) / (1 + d - d * (Jz + d0));
    let PQLMS = multiply_v3_m3x3([Iz, az, bz], IabtoCone_M);
    let LMS = (
      /** @type {Vector3} } */
      PQLMS.map(function(val) {
        let num = c1 - spow(val, pinv);
        let denom = c3 * spow(val, pinv) - c2;
        let x = 1e4 * spow(num / denom, ninv);
        return x;
      })
    );
    let [Xm, Ym, Za] = multiply_v3_m3x3(LMS, ConetoXYZ_M);
    let Xa = (Xm + (b - 1) * Za) / b;
    let Ya = (Ym + (g - 1) * Xa) / g;
    return [Xa, Ya, Za];
  },
  formats: {
    // https://drafts.csswg.org/css-color-hdr/#Jzazbz
    jzazbz: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/spaces/jzczhz.js
var jzczhz_default = new ColorSpace({
  id: "jzczhz",
  name: "JzCzHz",
  coords: {
    jz: {
      refRange: [0, 1],
      name: "Jz"
    },
    cz: {
      refRange: [0, 0.26],
      name: "Chroma"
    },
    hz: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: jzazbz_default,
  fromBase: lch_default.fromBase,
  toBase: lch_default.toBase,
  formats: {
    // https://drafts.csswg.org/css-color-hdr/#JzCzhz
    jzczhz: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});

// node_modules/colorjs.io/src/deltaE/deltaEJz.js
function deltaEJz_default(color2, sample) {
  [color2, sample] = getColor([color2, sample]);
  let [Jz1, Cz1, Hz1] = jzczhz_default.from(color2);
  let [Jz2, Cz2, Hz2] = jzczhz_default.from(sample);
  let ΔJ = Jz1 - Jz2;
  let ΔC = Cz1 - Cz2;
  if (isNone(Hz1) && isNone(Hz2)) {
    Hz1 = 0;
    Hz2 = 0;
  } else if (isNone(Hz1)) {
    Hz1 = Hz2;
  } else if (isNone(Hz2)) {
    Hz2 = Hz1;
  }
  let Δh = Hz1 - Hz2;
  let ΔH = 2 * Math.sqrt(Cz1 * Cz2) * Math.sin(Δh / 2 * (Math.PI / 180));
  return Math.sqrt(ΔJ ** 2 + ΔC ** 2 + ΔH ** 2);
}

// node_modules/colorjs.io/src/spaces/ictcp.js
var c12 = 3424 / 4096;
var c22 = 2413 / 128;
var c32 = 2392 / 128;
var m1 = 2610 / 16384;
var m2 = 2523 / 32;
var im1 = 16384 / 2610;
var im2 = 32 / 2523;
var XYZtoLMS_M2 = [
  [0.3592832590121217, 0.6976051147779502, -0.035891593232029],
  [-0.1920808463704993, 1.100476797037432, 0.0753748658519118],
  [0.0070797844607479, 0.0748396662186362, 0.8433265453898765]
];
var LMStoIPT_M = [
  [2048 / 4096, 2048 / 4096, 0],
  [6610 / 4096, -13613 / 4096, 7003 / 4096],
  [17933 / 4096, -17390 / 4096, -543 / 4096]
];
var IPTtoLMS_M = [
  [0.9999999999999998, 0.0086090370379328, 0.111029625003026],
  [0.9999999999999998, -0.0086090370379328, -0.1110296250030259],
  [0.9999999999999998, 0.5600313357106791, -0.3206271749873188]
];
var LMStoXYZ_M2 = [
  [2.0701522183894223, -1.3263473389671563, 0.2066510476294053],
  [0.3647385209748072, 0.6805660249472273, -0.0453045459220347],
  [-0.0497472075358123, -0.0492609666966131, 1.1880659249923042]
];
var ictcp_default = new ColorSpace({
  id: "ictcp",
  name: "ICTCP",
  // From BT.2100-2 page 7:
  // During production, signal values are expected to exceed the
  // range E′ = [0.0 : 1.0]. This provides processing headroom and avoids
  // signal degradation during cascaded processing. Such values of E′,
  // below 0.0 or exceeding 1.0, should not be clipped during production
  // and exchange.
  // Values below 0.0 should not be clipped in reference displays (even
  // though they represent “negative” light) to allow the black level of
  // the signal (LB) to be properly set using test signals known as “PLUGE”
  coords: {
    i: {
      refRange: [0, 1],
      // Constant luminance,
      name: "I"
    },
    ct: {
      refRange: [-0.5, 0.5],
      // Full BT.2020 gamut in range [-0.5, 0.5]
      name: "CT"
    },
    cp: {
      refRange: [-0.5, 0.5],
      name: "CP"
    }
  },
  base: xyz_abs_d65_default,
  fromBase(XYZ) {
    let LMS = multiply_v3_m3x3(XYZ, XYZtoLMS_M2);
    return LMStoICtCp(LMS);
  },
  toBase(ICtCp) {
    let LMS = ICtCptoLMS(ICtCp);
    return multiply_v3_m3x3(LMS, LMStoXYZ_M2);
  },
  formats: {
    ictcp: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});
function LMStoICtCp(LMS) {
  let PQLMS = (
    /** @type {Vector3} */
    LMS.map(function(val) {
      let num = c12 + c22 * (val / 1e4) ** m1;
      let denom = 1 + c32 * (val / 1e4) ** m1;
      return (num / denom) ** m2;
    })
  );
  return multiply_v3_m3x3(PQLMS, LMStoIPT_M);
}
function ICtCptoLMS(ICtCp) {
  let PQLMS = multiply_v3_m3x3(ICtCp, IPTtoLMS_M);
  let LMS = (
    /** @type {Vector3} */
    PQLMS.map(function(val) {
      let num = Math.max(val ** im2 - c12, 0);
      let denom = c22 - c32 * val ** im2;
      return 1e4 * (num / denom) ** im1;
    })
  );
  return LMS;
}

// node_modules/colorjs.io/src/deltaE/deltaEITP.js
function deltaEITP_default(color2, sample) {
  [color2, sample] = getColor([color2, sample]);
  let [I1, T1, P1] = ictcp_default.from(color2);
  let [I2, T2, P2] = ictcp_default.from(sample);
  return 720 * Math.sqrt((I1 - I2) ** 2 + 0.25 * (T1 - T2) ** 2 + (P1 - P2) ** 2);
}

// node_modules/colorjs.io/src/deltaE/deltaEOK2.js
function deltaEOK2_default(color2, sample) {
  [color2, sample] = getColor([color2, sample]);
  let abscale = 2;
  let [L1, a1, b1] = oklab_default.from(color2);
  let [L2, a22, b22] = oklab_default.from(sample);
  let ΔL = L1 - L2;
  let Δa = abscale * (a1 - a22);
  let Δb = abscale * (b1 - b22);
  return Math.sqrt(ΔL ** 2 + Δa ** 2 + Δb ** 2);
}

// node_modules/colorjs.io/src/spaces/cam16.js
var white2 = WHITES.D65;
var adaptedCoef = 0.42;
var adaptedCoefInv = 1 / adaptedCoef;
var tau = 2 * Math.PI;
var cat16 = [
  [0.401288, 0.650173, -0.051461],
  [-0.250268, 1.204414, 0.045854],
  [-2079e-6, 0.048952, 0.953127]
];
var cat16Inv = [
  [1.8620678550872327, -1.0112546305316843, 0.14918677544445175],
  [0.38752654323613717, 0.6214474419314753, -0.008973985167612518],
  [-0.015841498849333856, -0.03412293802851557, 1.0499644368778496]
];
var m12 = [
  [460, 451, 288],
  [460, -891, -261],
  [460, -220, -6300]
];
var surroundMap = {
  dark: [0.8, 0.525, 0.8],
  dim: [0.9, 0.59, 0.9],
  average: [1, 0.69, 1]
};
var hueQuadMap = {
  // Red, Yellow, Green, Blue, Red
  h: [20.14, 90, 164.25, 237.53, 380.14],
  e: [0.8, 0.7, 1, 1.2, 0.8],
  H: [0, 100, 200, 300, 400]
};
var rad2deg = 180 / Math.PI;
var deg2rad = Math.PI / 180;
function adapt2(coords, fl) {
  const temp = (
    /** @type {[number, number, number]} */
    coords.map((c4) => {
      const x = spow(fl * Math.abs(c4) * 0.01, adaptedCoef);
      return 400 * copySign(x, c4) / (x + 27.13);
    })
  );
  return temp;
}
function unadapt(adapted, fl) {
  const constant = 100 / fl * 27.13 ** adaptedCoefInv;
  return (
    /** @type {[number, number, number]} */
    adapted.map((c4) => {
      const cabs = Math.abs(c4);
      return copySign(constant * spow(cabs / (400 - cabs), adaptedCoefInv), c4);
    })
  );
}
function hueQuadrature(h) {
  let hp = constrain(h);
  if (hp <= hueQuadMap.h[0]) {
    hp += 360;
  }
  const i2 = bisectLeft(hueQuadMap.h, hp) - 1;
  const [hi, hii] = hueQuadMap.h.slice(i2, i2 + 2);
  const [ei, eii] = hueQuadMap.e.slice(i2, i2 + 2);
  const Hi = hueQuadMap.H[i2];
  const t = (hp - hi) / ei;
  return Hi + 100 * t / (t + (hii - hp) / eii);
}
function invHueQuadrature(H) {
  let Hp = (H % 400 + 400) % 400;
  const i2 = Math.floor(0.01 * Hp);
  Hp = Hp % 100;
  const [hi, hii] = hueQuadMap.h.slice(i2, i2 + 2);
  const [ei, eii] = hueQuadMap.e.slice(i2, i2 + 2);
  return constrain((Hp * (eii * hi - ei * hii) - 100 * hi * eii) / (Hp * (eii - ei) - 100 * eii));
}
function environment(refWhite, adaptingLuminance, backgroundLuminance, surround, discounting) {
  const env = {};
  env.discounting = discounting;
  env.refWhite = refWhite;
  env.surround = surround;
  const xyzW = (
    /** @type {Vector3} */
    refWhite.map((c4) => {
      return c4 * 100;
    })
  );
  env.la = adaptingLuminance;
  env.yb = backgroundLuminance;
  const yw = xyzW[1];
  const rgbW = multiply_v3_m3x3(xyzW, cat16);
  let values = surroundMap[env.surround];
  const f = values[0];
  env.c = values[1];
  env.nc = values[2];
  const k = 1 / (5 * env.la + 1);
  const k4 = k ** 4;
  env.fl = k4 * env.la + 0.1 * (1 - k4) * (1 - k4) * Math.cbrt(5 * env.la);
  env.flRoot = env.fl ** 0.25;
  env.n = env.yb / yw;
  env.z = 1.48 + Math.sqrt(env.n);
  env.nbb = 0.725 * env.n ** -0.2;
  env.ncb = env.nbb;
  const d2 = discounting ? 1 : Math.max(Math.min(f * (1 - 1 / 3.6 * Math.exp((-env.la - 42) / 92)), 1), 0);
  env.dRgb = /** @type {[number, number, number]} */
  rgbW.map((c4) => {
    return interpolate(1, yw / c4, d2);
  });
  env.dRgbInv = /** @type {[number, number, number]} */
  env.dRgb.map((c4) => {
    return 1 / c4;
  });
  const rgbCW = (
    /** @type {[number, number, number]} */
    rgbW.map((c4, i2) => {
      return c4 * env.dRgb[i2];
    })
  );
  const rgbAW = adapt2(rgbCW, env.fl);
  env.aW = env.nbb * (2 * rgbAW[0] + rgbAW[1] + 0.05 * rgbAW[2]);
  return env;
}
var viewingConditions = environment(white2, 64 / Math.PI * 0.2, 20, "average", false);
function fromCam16(cam16, env) {
  if (!(cam16.J !== void 0 ^ cam16.Q !== void 0)) {
    throw new Error("Conversion requires one and only one: 'J' or 'Q'");
  }
  if (!(cam16.C !== void 0 ^ cam16.M !== void 0 ^ cam16.s !== void 0)) {
    throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");
  }
  if (!(cam16.h !== void 0 ^ cam16.H !== void 0)) {
    throw new Error("Conversion requires one and only one: 'h' or 'H'");
  }
  if (cam16.J === 0 || cam16.Q === 0) {
    return [0, 0, 0];
  }
  let hRad = 0;
  if (cam16.h !== void 0) {
    hRad = constrain(cam16.h) * deg2rad;
  } else {
    hRad = invHueQuadrature(cam16.H) * deg2rad;
  }
  const cosh = Math.cos(hRad);
  const sinh = Math.sin(hRad);
  let Jroot = 0;
  if (cam16.J !== void 0) {
    Jroot = spow(cam16.J, 1 / 2) * 0.1;
  } else if (cam16.Q !== void 0) {
    Jroot = 0.25 * env.c * cam16.Q / ((env.aW + 4) * env.flRoot);
  }
  let alpha = 0;
  if (cam16.C !== void 0) {
    alpha = cam16.C / Jroot;
  } else if (cam16.M !== void 0) {
    alpha = cam16.M / env.flRoot / Jroot;
  } else if (cam16.s !== void 0) {
    alpha = 4e-4 * cam16.s ** 2 * (env.aW + 4) / env.c;
  }
  const t = spow(alpha * Math.pow(1.64 - Math.pow(0.29, env.n), -0.73), 10 / 9);
  const et = 0.25 * (Math.cos(hRad + 2) + 3.8);
  const A = env.aW * spow(Jroot, 2 / env.c / env.z);
  const p1 = 5e4 / 13 * env.nc * env.ncb * et;
  const p22 = A / env.nbb;
  const r = 23 * (p22 + 0.305) * zdiv(t, 23 * p1 + t * (11 * cosh + 108 * sinh));
  const a3 = r * cosh;
  const b4 = r * sinh;
  const rgb_c = unadapt(
    /** @type {Vector3} */
    multiply_v3_m3x3([p22, a3, b4], m12).map((c4) => {
      return c4 * 1 / 1403;
    }),
    env.fl
  );
  return (
    /** @type {Vector3} */
    multiply_v3_m3x3(
      /** @type {Vector3} */
      rgb_c.map((c4, i2) => {
        return c4 * env.dRgbInv[i2];
      }),
      cat16Inv
    ).map((c4) => {
      return c4 / 100;
    })
  );
}
function toCam16(xyzd65, env) {
  const xyz100 = (
    /** @type {Vector3} */
    xyzd65.map((c4) => {
      return c4 * 100;
    })
  );
  const rgbA = adapt2(
    /** @type {[number, number, number]} */
    multiply_v3_m3x3(xyz100, cat16).map((c4, i2) => {
      return c4 * env.dRgb[i2];
    }),
    env.fl
  );
  const a3 = rgbA[0] + (-12 * rgbA[1] + rgbA[2]) / 11;
  const b4 = (rgbA[0] + rgbA[1] - 2 * rgbA[2]) / 9;
  const hRad = (Math.atan2(b4, a3) % tau + tau) % tau;
  const et = 0.25 * (Math.cos(hRad + 2) + 3.8);
  const t = 5e4 / 13 * env.nc * env.ncb * zdiv(et * Math.sqrt(a3 ** 2 + b4 ** 2), rgbA[0] + rgbA[1] + 1.05 * rgbA[2] + 0.305);
  const alpha = spow(t, 0.9) * Math.pow(1.64 - Math.pow(0.29, env.n), 0.73);
  const A = env.nbb * (2 * rgbA[0] + rgbA[1] + 0.05 * rgbA[2]);
  const Jroot = spow(A / env.aW, 0.5 * env.c * env.z);
  const J = 100 * spow(Jroot, 2);
  const Q = 4 / env.c * Jroot * (env.aW + 4) * env.flRoot;
  const C = alpha * Jroot;
  const M = C * env.flRoot;
  const h = constrain(hRad * rad2deg);
  const H = hueQuadrature(h);
  const s = 50 * spow(env.c * alpha / (env.aW + 4), 1 / 2);
  return { J, C, h, s, Q, M, H };
}
var cam16_default = new ColorSpace({
  id: "cam16-jmh",
  cssId: "--cam16-jmh",
  name: "CAM16-JMh",
  coords: {
    j: {
      refRange: [0, 100],
      name: "J"
    },
    m: {
      refRange: [0, 105],
      name: "Colorfulness"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: xyz_d65_default,
  fromBase(xyz) {
    if (this.ε === void 0) {
      this.ε = Object.values(this.coords)[1].refRange[1] / 1e5;
    }
    const cam16 = toCam16(xyz, viewingConditions);
    const isAchromatic = Math.abs(cam16.M) < this.ε;
    return [cam16.J, isAchromatic ? 0 : cam16.M, isAchromatic ? null : cam16.h];
  },
  toBase(cam16) {
    return fromCam16({ J: cam16[0], M: cam16[1], h: cam16[2] }, viewingConditions);
  }
});

// node_modules/colorjs.io/src/spaces/hct.js
var white3 = WHITES.D65;
var ε5 = 216 / 24389;
var κ2 = 24389 / 27;
function toLstar(y) {
  const fy = y > ε5 ? Math.cbrt(y) : (κ2 * y + 16) / 116;
  return 116 * fy - 16;
}
function fromLstar(lstar) {
  return lstar > 8 ? Math.pow((lstar + 16) / 116, 3) : lstar / κ2;
}
function fromHct(coords, env) {
  let [h, c4, t] = coords;
  let xyz = [];
  let j = 0;
  if (t === 0) {
    return [0, 0, 0];
  }
  let y = fromLstar(t);
  if (t > 0) {
    j = 0.00379058511492914 * t ** 2 + 0.608983189401032 * t + 0.9155088574762233;
  } else {
    j = 9514440756550361e-21 * t ** 2 + 0.08693057439788597 * t - 21.928975842194614;
  }
  const threshold = 2e-12;
  const max_attempts = 15;
  let attempt = 0;
  let last = Infinity;
  let best = j;
  while (attempt <= max_attempts) {
    xyz = fromCam16({ J: j, C: c4, h }, env);
    const delta = Math.abs(xyz[1] - y);
    if (delta < last) {
      if (delta <= threshold) {
        return xyz;
      }
      best = j;
      last = delta;
    }
    j = j - (xyz[1] - y) * j / (2 * xyz[1]);
    attempt += 1;
  }
  return fromCam16({ J: j, C: c4, h }, env);
}
function toHct(xyz, env) {
  const t = toLstar(xyz[1]);
  if (t === 0) {
    return [0, 0, 0];
  }
  const cam16 = toCam16(xyz, viewingConditions2);
  return [constrain(cam16.h), cam16.C, t];
}
var viewingConditions2 = environment(
  white3,
  200 / Math.PI * fromLstar(50),
  fromLstar(50) * 100,
  "average",
  false
);
var hct_default = new ColorSpace({
  id: "hct",
  name: "HCT",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    c: {
      refRange: [0, 145],
      name: "Colorfulness"
    },
    t: {
      refRange: [0, 100],
      name: "Tone"
    }
  },
  base: xyz_d65_default,
  fromBase(xyz) {
    if (this.ε === void 0) {
      this.ε = Object.values(this.coords)[1].refRange[1] / 1e5;
    }
    let hct = toHct(xyz, viewingConditions2);
    if (hct[1] < this.ε) {
      hct[1] = 0;
      hct[0] = null;
    }
    return hct;
  },
  toBase(hct) {
    return fromHct(hct, viewingConditions2);
  },
  formats: {
    color: {
      id: "--hct",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/deltaE/deltaEHCT.js
var rad2deg2 = 180 / Math.PI;
var deg2rad2 = Math.PI / 180;
var ucsCoeff = [1, 7e-3, 0.0228];
function convertUcsAb(coords) {
  if (coords[1] < 0) {
    coords = hct_default.fromBase(hct_default.toBase(coords));
  }
  const M = Math.log(Math.max(1 + ucsCoeff[2] * coords[1] * viewingConditions2.flRoot, 1)) / ucsCoeff[2];
  const hrad = coords[0] * deg2rad2;
  const a3 = M * Math.cos(hrad);
  const b4 = M * Math.sin(hrad);
  return [coords[2], a3, b4];
}
function deltaEHCT_default(color2, sample) {
  [color2, sample] = getColor([color2, sample]);
  let [t1, a1, b1] = convertUcsAb(hct_default.from(color2));
  let [t2, a22, b22] = convertUcsAb(hct_default.from(sample));
  return Math.sqrt((t1 - t2) ** 2 + (a1 - a22) ** 2 + (b1 - b22) ** 2);
}

// node_modules/colorjs.io/src/deltaE/index.js
var deltaE_default = {
  deltaE76,
  deltaECMC: deltaECMC_default,
  deltaE2000: deltaE2000_default,
  deltaEJz: deltaEJz_default,
  deltaEITP: deltaEITP_default,
  deltaEOK: deltaEOK_default,
  deltaEOK2: deltaEOK2_default,
  deltaEHCT: deltaEHCT_default
};

// node_modules/colorjs.io/src/toGamut.js
function calcEpsilon(jnd) {
  const order = !jnd ? 0 : Math.floor(Math.log10(Math.abs(jnd)));
  return Math.max(parseFloat(`1e${order - 2}`), 1e-6);
}
var GMAPPRESET = {
  hct: {
    method: "hct.c",
    jnd: 2,
    deltaEMethod: "hct",
    blackWhiteClamp: {}
  },
  "hct-tonal": {
    method: "hct.c",
    jnd: 0,
    deltaEMethod: "hct",
    blackWhiteClamp: { channel: "hct.t", min: 0, max: 100 }
  }
};
function toGamut(color2, {
  method: method2 = defaults_default.gamut_mapping,
  space = void 0,
  deltaEMethod = "",
  jnd = 2,
  blackWhiteClamp = void 0
} = {}) {
  color2 = getColor(color2);
  if (isString(arguments[1])) {
    space = arguments[1];
  } else if (!space) {
    space = color2.space;
  }
  space = ColorSpace.get(space);
  if (inGamut(color2, space, { epsilon: 0 })) {
    return (
      /** @type {PlainColorObject} */
      color2
    );
  }
  let spaceColor;
  if (method2 === "css") {
    spaceColor = toGamutCSS(color2, { space });
  } else {
    if (method2 !== "clip" && !inGamut(color2, space)) {
      if (Object.prototype.hasOwnProperty.call(GMAPPRESET, method2)) {
        ({ method: method2, jnd, deltaEMethod, blackWhiteClamp } = GMAPPRESET[method2]);
      }
      let de = deltaE2000_default;
      if (deltaEMethod !== "") {
        for (let m3 in deltaE_default) {
          if ("deltae" + deltaEMethod.toLowerCase() === m3.toLowerCase()) {
            de = deltaE_default[m3];
            break;
          }
        }
      }
      if (jnd === 0) {
        jnd = 1e-16;
      }
      let clipped = toGamut(to(color2, space), { method: "clip", space });
      if (de(color2, clipped) > jnd) {
        if (blackWhiteClamp && Object.keys(blackWhiteClamp).length === 3) {
          let channelMeta = ColorSpace.resolveCoord(blackWhiteClamp.channel);
          let channel = get(to(color2, channelMeta.space), channelMeta.id);
          if (isNone(channel)) {
            channel = 0;
          }
          if (channel >= blackWhiteClamp.max) {
            return to({ space: "xyz-d65", coords: WHITES["D65"] }, color2.space);
          } else if (channel <= blackWhiteClamp.min) {
            return to({ space: "xyz-d65", coords: [0, 0, 0] }, color2.space);
          }
        }
        let coordMeta = ColorSpace.resolveCoord(method2);
        let mapSpace = coordMeta.space;
        let coordId = coordMeta.id;
        let mappedColor = to(color2, mapSpace);
        mappedColor.coords.forEach((c4, i2) => {
          if (isNone(c4)) {
            mappedColor.coords[i2] = 0;
          }
        });
        let bounds = coordMeta.range || coordMeta.refRange;
        let min = bounds[0];
        let ε11 = calcEpsilon(jnd);
        let low = min;
        let high = get(mappedColor, coordId);
        while (high - low > ε11) {
          let clipped2 = clone(mappedColor);
          clipped2 = toGamut(clipped2, { space, method: "clip" });
          let deltaE2 = de(mappedColor, clipped2);
          if (deltaE2 - jnd < ε11) {
            low = get(mappedColor, coordId);
          } else {
            high = get(mappedColor, coordId);
          }
          set(mappedColor, coordId, (low + high) / 2);
        }
        spaceColor = to(mappedColor, space);
      } else {
        spaceColor = clipped;
      }
    } else {
      spaceColor = to(color2, space);
    }
    if (method2 === "clip" || // Dumb coord clipping
    // finish off smarter gamut mapping with clip to get rid of ε, see #17
    !inGamut(spaceColor, space, { epsilon: 0 })) {
      let bounds = Object.values(space.coords).map((c4) => c4.range || []);
      spaceColor.coords = /** @type {[number, number, number]} */
      spaceColor.coords.map((c4, i2) => {
        let [min, max] = bounds[i2];
        if (min !== void 0) {
          c4 = Math.max(min, c4);
        }
        if (max !== void 0) {
          c4 = Math.min(c4, max);
        }
        return c4;
      });
    }
  }
  if (space !== color2.space) {
    spaceColor = to(spaceColor, color2.space);
  }
  color2.coords = spaceColor.coords;
  return (
    /** @type {PlainColorObject} */
    color2
  );
}
toGamut.returns = "color";
var COLORS = {
  WHITE: { space: oklab_default, coords: [1, 0, 0], alpha: 1 },
  BLACK: { space: oklab_default, coords: [0, 0, 0], alpha: 1 }
};
function toGamutCSS(origin, { space } = {}) {
  const JND = 0.02;
  const ε11 = 1e-4;
  origin = getColor(origin);
  if (!space) {
    space = origin.space;
  }
  space = ColorSpace.get(space);
  const oklchSpace = ColorSpace.get("oklch");
  if (space.isUnbounded) {
    return to(origin, space);
  }
  const origin_OKLCH = to(origin, oklchSpace);
  let L = origin_OKLCH.coords[0];
  if (L >= 1) {
    const white6 = to(COLORS.WHITE, space);
    white6.alpha = origin.alpha;
    return to(white6, space);
  }
  if (L <= 0) {
    const black = to(COLORS.BLACK, space);
    black.alpha = origin.alpha;
    return to(black, space);
  }
  if (inGamut(origin_OKLCH, space, { epsilon: 0 })) {
    return to(origin_OKLCH, space);
  }
  function clip(_color) {
    const destColor = to(_color, space);
    const spaceCoords = Object.values(
      /** @type {ColorSpace} */
      space.coords
    );
    destColor.coords = /** @type {[number, number, number]} */
    destColor.coords.map((coord, index) => {
      if ("range" in spaceCoords[index]) {
        const [min2, max2] = spaceCoords[index].range;
        return clamp(min2, coord, max2);
      }
      return coord;
    });
    return destColor;
  }
  let min = 0;
  let max = origin_OKLCH.coords[1];
  let min_inGamut = true;
  let current = clone(origin_OKLCH);
  let clipped = clip(current);
  let E = deltaEOK_default(clipped, current);
  if (E < JND) {
    return clipped;
  }
  while (max - min > ε11) {
    const chroma = (min + max) / 2;
    current.coords[1] = chroma;
    if (min_inGamut && inGamut(current, space, { epsilon: 0 })) {
      min = chroma;
    } else {
      clipped = clip(current);
      E = deltaEOK_default(clipped, current);
      if (E < JND) {
        if (JND - E < ε11) {
          break;
        } else {
          min_inGamut = false;
          min = chroma;
        }
      } else {
        max = chroma;
      }
    }
  }
  return clipped;
}

// node_modules/colorjs.io/src/to.js
function to(color2, space, { inGamut: inGamut2 } = {}) {
  color2 = getColor(color2);
  space = ColorSpace.get(space);
  let coords = space.from(color2);
  let ret = { space, coords, alpha: color2.alpha };
  if (inGamut2) {
    ret = toGamut(ret, inGamut2 === true ? void 0 : inGamut2);
  }
  return ret;
}
to.returns = "color";

// node_modules/colorjs.io/src/serialize.js
function serialize(color2, options = {}) {
  var _a8;
  let {
    precision = defaults_default.precision,
    format,
    inGamut: inGamut2 = true,
    coords: coordFormat,
    alpha: alphaFormat,
    commas
  } = options;
  let ret;
  let colorWithMeta = (
    /** @type {PlainColorObject & ParseOptions} */
    getColor(color2)
  );
  let formatId = format;
  let parseMeta = colorWithMeta.parseMeta;
  if (parseMeta && !format) {
    if (parseMeta.format.canSerialize()) {
      format = parseMeta.format;
      formatId = parseMeta.formatId;
    }
    coordFormat ?? (coordFormat = parseMeta.types);
    alphaFormat ?? (alphaFormat = parseMeta.alphaType);
    commas ?? (commas = parseMeta.commas);
  }
  if (formatId) {
    format = colorWithMeta.space.getFormat(format) ?? ColorSpace.findFormat(formatId);
  }
  if (!format) {
    format = colorWithMeta.space.getFormat("default") ?? ColorSpace.DEFAULT_FORMAT;
    formatId = format.name;
  }
  if (format && format.space && format.space !== colorWithMeta.space) {
    colorWithMeta = to(colorWithMeta, format.space);
  }
  let coords = colorWithMeta.coords.slice();
  inGamut2 || (inGamut2 = format.toGamut);
  if (inGamut2 && !inGamut(colorWithMeta)) {
    coords = toGamut(clone(colorWithMeta), inGamut2 === true ? void 0 : inGamut2).coords;
  }
  if (format.type === "custom") {
    if (format.serialize) {
      ret = format.serialize(coords, colorWithMeta.alpha, options);
    } else {
      throw new TypeError(
        `format ${formatId} can only be used to parse colors, not for serialization`
      );
    }
  } else {
    let name = format.name || "color";
    let args = format.serializeCoords(coords, precision, coordFormat);
    if (name === "color") {
      let cssId = format.id || ((_a8 = format.ids) == null ? void 0 : _a8[0]) || colorWithMeta.space.cssId || colorWithMeta.space.id;
      args.unshift(cssId);
    }
    let alpha = colorWithMeta.alpha;
    if (alphaFormat !== void 0 && !(typeof alphaFormat === "object")) {
      alphaFormat = typeof alphaFormat === "string" ? { type: alphaFormat } : { include: alphaFormat };
    }
    let alphaType = (alphaFormat == null ? void 0 : alphaFormat.type) ?? "<number>";
    let serializeAlpha = (alphaFormat == null ? void 0 : alphaFormat.include) === true || format.alpha === true || (alphaFormat == null ? void 0 : alphaFormat.include) !== false && format.alpha !== false && alpha < 1;
    let strAlpha = "";
    commas ?? (commas = format.commas);
    if (serializeAlpha) {
      if (precision !== null) {
        let unit2;
        if (alphaType === "<percentage>") {
          unit2 = "%";
          alpha *= 100;
        }
        alpha = serializeNumber(alpha, { precision, unit: unit2 });
      }
      strAlpha = `${commas ? "," : " /"} ${alpha}`;
    }
    ret = `${name}(${args.join(commas ? ", " : " ")}${strAlpha})`;
  }
  return ret;
}

// node_modules/colorjs.io/src/spaces/rec2020-linear.js
var toXYZ_M = [
  [0.6369580483012914, 0.14461690358620832, 0.1688809751641721],
  [0.2627002120112671, 0.6779980715188708, 0.05930171646986196],
  [0, 0.028072693049087428, 1.060985057710791]
];
var fromXYZ_M = [
  [1.716651187971268, -0.355670783776392, -0.25336628137366],
  [-0.666684351832489, 1.616481236634939, 0.0157685458139111],
  [0.017639857445311, -0.042770613257809, 0.942103121235474]
];
var rec2020_linear_default = new RGBColorSpace({
  id: "rec2020-linear",
  cssId: "--rec2020-linear",
  name: "Linear REC.2020",
  white: "D65",
  toXYZ_M,
  fromXYZ_M
});

// node_modules/colorjs.io/src/spaces/rec2020.js
var rec2020_default = new RGBColorSpace({
  id: "rec2020",
  name: "REC.2020",
  base: rec2020_linear_default,
  //  Reference electro-optical transfer function from Rec. ITU-R BT.1886 Annex 1
  //  with b (black lift) = 0 and a (user gain) = 1
  //  defined over the extended range, not clamped
  toBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      return sign * Math.pow(abs, 2.4);
    });
  },
  fromBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      return sign * Math.pow(abs, 1 / 2.4);
    });
  }
});

// node_modules/colorjs.io/src/spaces/p3-linear.js
var toXYZ_M2 = [
  [0.4865709486482162, 0.26566769316909306, 0.1982172852343625],
  [0.2289745640697488, 0.6917385218365064, 0.079286914093745],
  [0, 0.04511338185890264, 1.043944368900976]
];
var fromXYZ_M2 = [
  [2.493496911941425, -0.9313836179191239, -0.40271078445071684],
  [-0.8294889695615747, 1.7626640603183463, 0.023624685841943577],
  [0.03584583024378447, -0.07617238926804182, 0.9568845240076872]
];
var p3_linear_default = new RGBColorSpace({
  id: "p3-linear",
  cssId: "display-p3-linear",
  name: "Linear P3",
  white: "D65",
  toXYZ_M: toXYZ_M2,
  fromXYZ_M: fromXYZ_M2
});

// node_modules/colorjs.io/src/spaces/srgb-linear.js
var toXYZ_M3 = [
  [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
  [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
  [0.01933081871559182, 0.11919477979462598, 0.9505321522496607]
];
var fromXYZ_M3 = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786]
];
var srgb_linear_default = new RGBColorSpace({
  id: "srgb-linear",
  name: "Linear sRGB",
  white: "D65",
  toXYZ_M: toXYZ_M3,
  fromXYZ_M: fromXYZ_M3
});

// node_modules/colorjs.io/src/keywords.js
var keywords_default = {
  aliceblue: [240 / 255, 248 / 255, 1],
  antiquewhite: [250 / 255, 235 / 255, 215 / 255],
  aqua: [0, 1, 1],
  aquamarine: [127 / 255, 1, 212 / 255],
  azure: [240 / 255, 1, 1],
  beige: [245 / 255, 245 / 255, 220 / 255],
  bisque: [1, 228 / 255, 196 / 255],
  black: [0, 0, 0],
  blanchedalmond: [1, 235 / 255, 205 / 255],
  blue: [0, 0, 1],
  blueviolet: [138 / 255, 43 / 255, 226 / 255],
  brown: [165 / 255, 42 / 255, 42 / 255],
  burlywood: [222 / 255, 184 / 255, 135 / 255],
  cadetblue: [95 / 255, 158 / 255, 160 / 255],
  chartreuse: [127 / 255, 1, 0],
  chocolate: [210 / 255, 105 / 255, 30 / 255],
  coral: [1, 127 / 255, 80 / 255],
  cornflowerblue: [100 / 255, 149 / 255, 237 / 255],
  cornsilk: [1, 248 / 255, 220 / 255],
  crimson: [220 / 255, 20 / 255, 60 / 255],
  cyan: [0, 1, 1],
  darkblue: [0, 0, 139 / 255],
  darkcyan: [0, 139 / 255, 139 / 255],
  darkgoldenrod: [184 / 255, 134 / 255, 11 / 255],
  darkgray: [169 / 255, 169 / 255, 169 / 255],
  darkgreen: [0, 100 / 255, 0],
  darkgrey: [169 / 255, 169 / 255, 169 / 255],
  darkkhaki: [189 / 255, 183 / 255, 107 / 255],
  darkmagenta: [139 / 255, 0, 139 / 255],
  darkolivegreen: [85 / 255, 107 / 255, 47 / 255],
  darkorange: [1, 140 / 255, 0],
  darkorchid: [153 / 255, 50 / 255, 204 / 255],
  darkred: [139 / 255, 0, 0],
  darksalmon: [233 / 255, 150 / 255, 122 / 255],
  darkseagreen: [143 / 255, 188 / 255, 143 / 255],
  darkslateblue: [72 / 255, 61 / 255, 139 / 255],
  darkslategray: [47 / 255, 79 / 255, 79 / 255],
  darkslategrey: [47 / 255, 79 / 255, 79 / 255],
  darkturquoise: [0, 206 / 255, 209 / 255],
  darkviolet: [148 / 255, 0, 211 / 255],
  deeppink: [1, 20 / 255, 147 / 255],
  deepskyblue: [0, 191 / 255, 1],
  dimgray: [105 / 255, 105 / 255, 105 / 255],
  dimgrey: [105 / 255, 105 / 255, 105 / 255],
  dodgerblue: [30 / 255, 144 / 255, 1],
  firebrick: [178 / 255, 34 / 255, 34 / 255],
  floralwhite: [1, 250 / 255, 240 / 255],
  forestgreen: [34 / 255, 139 / 255, 34 / 255],
  fuchsia: [1, 0, 1],
  gainsboro: [220 / 255, 220 / 255, 220 / 255],
  ghostwhite: [248 / 255, 248 / 255, 1],
  gold: [1, 215 / 255, 0],
  goldenrod: [218 / 255, 165 / 255, 32 / 255],
  gray: [128 / 255, 128 / 255, 128 / 255],
  green: [0, 128 / 255, 0],
  greenyellow: [173 / 255, 1, 47 / 255],
  grey: [128 / 255, 128 / 255, 128 / 255],
  honeydew: [240 / 255, 1, 240 / 255],
  hotpink: [1, 105 / 255, 180 / 255],
  indianred: [205 / 255, 92 / 255, 92 / 255],
  indigo: [75 / 255, 0, 130 / 255],
  ivory: [1, 1, 240 / 255],
  khaki: [240 / 255, 230 / 255, 140 / 255],
  lavender: [230 / 255, 230 / 255, 250 / 255],
  lavenderblush: [1, 240 / 255, 245 / 255],
  lawngreen: [124 / 255, 252 / 255, 0],
  lemonchiffon: [1, 250 / 255, 205 / 255],
  lightblue: [173 / 255, 216 / 255, 230 / 255],
  lightcoral: [240 / 255, 128 / 255, 128 / 255],
  lightcyan: [224 / 255, 1, 1],
  lightgoldenrodyellow: [250 / 255, 250 / 255, 210 / 255],
  lightgray: [211 / 255, 211 / 255, 211 / 255],
  lightgreen: [144 / 255, 238 / 255, 144 / 255],
  lightgrey: [211 / 255, 211 / 255, 211 / 255],
  lightpink: [1, 182 / 255, 193 / 255],
  lightsalmon: [1, 160 / 255, 122 / 255],
  lightseagreen: [32 / 255, 178 / 255, 170 / 255],
  lightskyblue: [135 / 255, 206 / 255, 250 / 255],
  lightslategray: [119 / 255, 136 / 255, 153 / 255],
  lightslategrey: [119 / 255, 136 / 255, 153 / 255],
  lightsteelblue: [176 / 255, 196 / 255, 222 / 255],
  lightyellow: [1, 1, 224 / 255],
  lime: [0, 1, 0],
  limegreen: [50 / 255, 205 / 255, 50 / 255],
  linen: [250 / 255, 240 / 255, 230 / 255],
  magenta: [1, 0, 1],
  maroon: [128 / 255, 0, 0],
  mediumaquamarine: [102 / 255, 205 / 255, 170 / 255],
  mediumblue: [0, 0, 205 / 255],
  mediumorchid: [186 / 255, 85 / 255, 211 / 255],
  mediumpurple: [147 / 255, 112 / 255, 219 / 255],
  mediumseagreen: [60 / 255, 179 / 255, 113 / 255],
  mediumslateblue: [123 / 255, 104 / 255, 238 / 255],
  mediumspringgreen: [0, 250 / 255, 154 / 255],
  mediumturquoise: [72 / 255, 209 / 255, 204 / 255],
  mediumvioletred: [199 / 255, 21 / 255, 133 / 255],
  midnightblue: [25 / 255, 25 / 255, 112 / 255],
  mintcream: [245 / 255, 1, 250 / 255],
  mistyrose: [1, 228 / 255, 225 / 255],
  moccasin: [1, 228 / 255, 181 / 255],
  navajowhite: [1, 222 / 255, 173 / 255],
  navy: [0, 0, 128 / 255],
  oldlace: [253 / 255, 245 / 255, 230 / 255],
  olive: [128 / 255, 128 / 255, 0],
  olivedrab: [107 / 255, 142 / 255, 35 / 255],
  orange: [1, 165 / 255, 0],
  orangered: [1, 69 / 255, 0],
  orchid: [218 / 255, 112 / 255, 214 / 255],
  palegoldenrod: [238 / 255, 232 / 255, 170 / 255],
  palegreen: [152 / 255, 251 / 255, 152 / 255],
  paleturquoise: [175 / 255, 238 / 255, 238 / 255],
  palevioletred: [219 / 255, 112 / 255, 147 / 255],
  papayawhip: [1, 239 / 255, 213 / 255],
  peachpuff: [1, 218 / 255, 185 / 255],
  peru: [205 / 255, 133 / 255, 63 / 255],
  pink: [1, 192 / 255, 203 / 255],
  plum: [221 / 255, 160 / 255, 221 / 255],
  powderblue: [176 / 255, 224 / 255, 230 / 255],
  purple: [128 / 255, 0, 128 / 255],
  rebeccapurple: [102 / 255, 51 / 255, 153 / 255],
  red: [1, 0, 0],
  rosybrown: [188 / 255, 143 / 255, 143 / 255],
  royalblue: [65 / 255, 105 / 255, 225 / 255],
  saddlebrown: [139 / 255, 69 / 255, 19 / 255],
  salmon: [250 / 255, 128 / 255, 114 / 255],
  sandybrown: [244 / 255, 164 / 255, 96 / 255],
  seagreen: [46 / 255, 139 / 255, 87 / 255],
  seashell: [1, 245 / 255, 238 / 255],
  sienna: [160 / 255, 82 / 255, 45 / 255],
  silver: [192 / 255, 192 / 255, 192 / 255],
  skyblue: [135 / 255, 206 / 255, 235 / 255],
  slateblue: [106 / 255, 90 / 255, 205 / 255],
  slategray: [112 / 255, 128 / 255, 144 / 255],
  slategrey: [112 / 255, 128 / 255, 144 / 255],
  snow: [1, 250 / 255, 250 / 255],
  springgreen: [0, 1, 127 / 255],
  steelblue: [70 / 255, 130 / 255, 180 / 255],
  tan: [210 / 255, 180 / 255, 140 / 255],
  teal: [0, 128 / 255, 128 / 255],
  thistle: [216 / 255, 191 / 255, 216 / 255],
  tomato: [1, 99 / 255, 71 / 255],
  turquoise: [64 / 255, 224 / 255, 208 / 255],
  violet: [238 / 255, 130 / 255, 238 / 255],
  wheat: [245 / 255, 222 / 255, 179 / 255],
  white: [1, 1, 1],
  whitesmoke: [245 / 255, 245 / 255, 245 / 255],
  yellow: [1, 1, 0],
  yellowgreen: [154 / 255, 205 / 255, 50 / 255]
};

// node_modules/colorjs.io/src/spaces/srgb.js
var coordGrammar = Array(3).fill("<percentage> | <number>[0, 255]");
var coordGrammarNumber = Array(3).fill("<number>[0, 255]");
var srgb_default = new RGBColorSpace({
  id: "srgb",
  name: "sRGB",
  base: srgb_linear_default,
  fromBase: (rgb) => {
    return rgb.map((val) => {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs > 31308e-7) {
        return sign * (1.055 * abs ** (1 / 2.4) - 0.055);
      }
      return 12.92 * val;
    });
  },
  toBase: (rgb) => {
    return rgb.map((val) => {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs <= 0.04045) {
        return val / 12.92;
      }
      return sign * ((abs + 0.055) / 1.055) ** 2.4;
    });
  },
  formats: {
    rgb: {
      coords: coordGrammar
    },
    rgb_number: {
      name: "rgb",
      commas: true,
      coords: coordGrammarNumber,
      alpha: false
    },
    color: {
      /* use defaults */
    },
    rgba: {
      coords: coordGrammar,
      commas: true,
      alpha: true
    },
    rgba_number: {
      name: "rgba",
      commas: true,
      coords: coordGrammarNumber
    },
    hex: {
      type: "custom",
      toGamut: true,
      test: (str) => /^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(str),
      parse(str) {
        if (str.length <= 5) {
          str = str.replace(/[a-f0-9]/gi, "$&$&");
        }
        let rgba = [];
        str.replace(/[a-f0-9]{2}/gi, (component) => {
          rgba.push(parseInt(component, 16) / 255);
        });
        return {
          spaceId: "srgb",
          coords: (
            /** @type {Coords} */
            rgba.slice(0, 3)
          ),
          alpha: (
            /** @type {number} */
            rgba.slice(3)[0]
          )
        };
      },
      serialize: (coords, alpha, {
        collapse = true,
        // collapse to 3-4 digit hex when possible?
        alpha: alphaFormat
      } = {}) => {
        if (alphaFormat !== false && alpha < 1 || alphaFormat === true) {
          coords.push(alpha);
        }
        coords = /** @type {[number, number, number]} */
        coords.map((c4) => Math.round(c4 * 255));
        let collapsible = collapse && coords.every((c4) => c4 % 17 === 0);
        let hex = coords.map((c4) => {
          if (collapsible) {
            return (c4 / 17).toString(16);
          }
          return c4.toString(16).padStart(2, "0");
        }).join("");
        return "#" + hex;
      }
    },
    keyword: {
      type: "custom",
      test: (str) => /^[a-z]+$/i.test(str),
      parse(str) {
        str = str.toLowerCase();
        let ret = { spaceId: "srgb", coords: null, alpha: 1 };
        if (str === "transparent") {
          ret.coords = keywords_default.black;
          ret.alpha = 0;
        } else {
          ret.coords = keywords_default[str];
        }
        if (ret.coords) {
          return ret;
        }
      }
    }
  }
});

// node_modules/colorjs.io/src/spaces/p3.js
var p3_default = new RGBColorSpace({
  id: "p3",
  cssId: "display-p3",
  name: "P3",
  base: p3_linear_default,
  // Gamma encoding/decoding is the same as sRGB
  fromBase: srgb_default.fromBase,
  toBase: srgb_default.toBase
});

// node_modules/colorjs.io/src/display.js
defaults_default.display_space = srgb_default;
if (typeof CSS !== "undefined" && CSS.supports) {
  for (let space of [lab_default, rec2020_default, p3_default]) {
    let coords = space.getMinCoords();
    let color2 = { space, coords, alpha: 1 };
    let str = serialize(color2);
    if (CSS.supports("color", str)) {
      defaults_default.display_space = space;
      break;
    }
  }
}

// node_modules/colorjs.io/src/spaces/lab-d65.js
var ε6 = 216 / 24389;
var ε32 = 24 / 116;
var κ3 = 24389 / 27;
var white4 = WHITES.D65;
var lab_d65_default = new ColorSpace({
  id: "lab-d65",
  name: "Lab D65",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    a: {
      refRange: [-125, 125]
    },
    b: {
      refRange: [-125, 125]
    }
  },
  // Assuming XYZ is relative to D65, convert to CIE Lab
  // from CIE standard, which now defines these as a rational fraction
  white: white4,
  base: xyz_d65_default,
  // Convert D65-adapted XYZ to Lab
  //  CIE 15.3:2004 section 8.2.1.1
  fromBase(XYZ) {
    let xyz = XYZ.map((value, i2) => value / white4[i2]);
    let f = xyz.map((value) => value > ε6 ? Math.cbrt(value) : (κ3 * value + 16) / 116);
    return [
      116 * f[1] - 16,
      // L
      500 * (f[0] - f[1]),
      // a
      200 * (f[1] - f[2])
      // b
    ];
  },
  // Convert Lab to D65-adapted XYZ
  // Same result as CIE 15.3:2004 Appendix D although the derivation is different
  // http://www.brucelindbloom.com/index.html?Eqn_RGB_XYZ_Matrix.html
  toBase(Lab) {
    let f = [];
    f[1] = (Lab[0] + 16) / 116;
    f[0] = Lab[1] / 500 + f[1];
    f[2] = f[1] - Lab[2] / 200;
    let xyz = [
      f[0] > ε32 ? Math.pow(f[0], 3) : (116 * f[0] - 16) / κ3,
      Lab[0] > 8 ? Math.pow((Lab[0] + 16) / 116, 3) : Lab[0] / κ3,
      f[2] > ε32 ? Math.pow(f[2], 3) : (116 * f[2] - 16) / κ3
    ];
    return xyz.map((value, i2) => value * white4[i2]);
  },
  formats: {
    "lab-d65": {
      coords: [
        "<number> | <percentage>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/contrast/deltaPhi.js
var phi = Math.pow(5, 0.5) * 0.5 + 0.5;

// node_modules/colorjs.io/src/chromaticity.js
function uv(color2) {
  let [X, Y, Z] = getAll(color2, xyz_d65_default);
  let denom = X + 15 * Y + 3 * Z;
  return [4 * X / denom, 9 * Y / denom];
}

// node_modules/colorjs.io/src/variations.js
function lighten(color2, amount = 0.25) {
  let space = ColorSpace.get("oklch", "lch");
  let lightness = [space, "l"];
  return set(color2, lightness, (l) => l * (1 + amount));
}
function darken(color2, amount = 0.25) {
  let space = ColorSpace.get("oklch", "lch");
  let lightness = [space, "l"];
  return set(color2, lightness, (l) => l * (1 - amount));
}
lighten.returns = "color";
darken.returns = "color";

// node_modules/colorjs.io/src/interpolation.js
defaults_default.interpolationSpace = "lab";

// node_modules/colorjs.io/src/spaces/hsl.js
var hsl_default = new ColorSpace({
  id: "hsl",
  name: "HSL",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    l: {
      range: [0, 100],
      name: "Lightness"
    }
  },
  base: srgb_default,
  // Adapted from https://drafts.csswg.org/css-color-4/better-rgbToHsl.js
  fromBase: (rgb) => {
    let max = Math.max(...rgb);
    let min = Math.min(...rgb);
    let [r, g2, b4] = rgb;
    let [h, s, l] = [null, 0, (min + max) / 2];
    let d2 = max - min;
    if (d2 !== 0) {
      s = l === 0 || l === 1 ? 0 : (max - l) / Math.min(l, 1 - l);
      switch (max) {
        case r:
          h = (g2 - b4) / d2 + (g2 < b4 ? 6 : 0);
          break;
        case g2:
          h = (b4 - r) / d2 + 2;
          break;
        case b4:
          h = (r - g2) / d2 + 4;
      }
      h = h * 60;
    }
    if (s < 0) {
      h += 180;
      s = Math.abs(s);
    }
    if (h >= 360) {
      h -= 360;
    }
    return [h, s * 100, l * 100];
  },
  // Adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSL_to_RGB_alternative
  toBase: (hsl) => {
    let [h, s, l] = hsl;
    h = h % 360;
    if (h < 0) {
      h += 360;
    }
    s /= 100;
    l /= 100;
    function f(n3) {
      let k = (n3 + h / 30) % 12;
      let a3 = s * Math.min(l, 1 - l);
      return l - a3 * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    }
    return [f(0), f(8), f(4)];
  },
  formats: {
    hsl: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    },
    hsla: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"],
      commas: true,
      alpha: true
    }
  }
});

// node_modules/colorjs.io/src/spaces/hsv.js
var hsv_default = new ColorSpace({
  id: "hsv",
  name: "HSV",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    v: {
      range: [0, 100],
      name: "Value"
    }
  },
  base: srgb_default,
  // https://en.wikipedia.org/wiki/HSL_and_HSV#Formal_derivation
  fromBase(rgb) {
    let max = Math.max(...rgb);
    let min = Math.min(...rgb);
    let [r, g2, b4] = rgb;
    let [h, s, v] = [null, 0, max];
    let d2 = max - min;
    if (d2 !== 0) {
      switch (max) {
        case r:
          h = (g2 - b4) / d2 + (g2 < b4 ? 6 : 0);
          break;
        case g2:
          h = (b4 - r) / d2 + 2;
          break;
        case b4:
          h = (r - g2) / d2 + 4;
      }
      h = h * 60;
    }
    if (v) {
      s = d2 / v;
    }
    if (h >= 360) {
      h -= 360;
    }
    return [h, s * 100, v * 100];
  },
  // Adapted from https://en.wikipedia.org/wiki/HSL_and_HSV#HSV_to_RGB_alternative
  toBase(hsv) {
    let [h, s, v] = hsv;
    h = h % 360;
    if (h < 0) {
      h += 360;
    }
    s /= 100;
    v /= 100;
    function f(n3) {
      let k = (n3 + h / 60) % 6;
      return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    }
    return [f(5), f(3), f(1)];
  },
  formats: {
    color: {
      id: "--hsv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/hwb.js
var hwb_default = new ColorSpace({
  id: "hwb",
  name: "HWB",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    w: {
      range: [0, 100],
      name: "Whiteness"
    },
    b: {
      range: [0, 100],
      name: "Blackness"
    }
  },
  base: hsv_default,
  fromBase(hsv) {
    let [h, s, v] = hsv;
    return [h, v * (100 - s) / 100, 100 - v];
  },
  toBase(hwb) {
    let [h, w, b4] = hwb;
    w /= 100;
    b4 /= 100;
    let sum = w + b4;
    if (sum >= 1) {
      let gray = w / sum;
      return [h, 0, gray * 100];
    }
    let v = 1 - b4;
    let s = v === 0 ? 0 : 1 - w / v;
    return [h, s * 100, v * 100];
  },
  formats: {
    hwb: {
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/a98rgb-linear.js
var toXYZ_M4 = [
  [0.5766690429101305, 0.1855582379065463, 0.1882286462349947],
  [0.29734497525053605, 0.6273635662554661, 0.07529145849399788],
  [0.02703136138641234, 0.07068885253582723, 0.9913375368376388]
];
var fromXYZ_M4 = [
  [2.0415879038107465, -0.5650069742788596, -0.34473135077832956],
  [-0.9692436362808795, 1.8759675015077202, 0.04155505740717557],
  [0.013444280632031142, -0.11836239223101838, 1.0151749943912054]
];
var a98rgb_linear_default = new RGBColorSpace({
  id: "a98rgb-linear",
  cssId: "--a98-rgb-linear",
  name: "Linear Adobe® 98 RGB compatible",
  white: "D65",
  toXYZ_M: toXYZ_M4,
  fromXYZ_M: fromXYZ_M4
});

// node_modules/colorjs.io/src/spaces/a98rgb.js
var a98rgb_default = new RGBColorSpace({
  id: "a98rgb",
  cssId: "a98-rgb",
  name: "Adobe® 98 RGB compatible",
  base: a98rgb_linear_default,
  toBase: (RGB) => RGB.map((val) => Math.pow(Math.abs(val), 563 / 256) * Math.sign(val)),
  fromBase: (RGB) => RGB.map((val) => Math.pow(Math.abs(val), 256 / 563) * Math.sign(val))
});

// node_modules/colorjs.io/src/spaces/prophoto-linear.js
var toXYZ_M5 = [
  [0.7977666449006423, 0.13518129740053308, 0.0313477341283922],
  [0.2880748288194013, 0.711835234241873, 8993693872564e-17],
  [0, 0, 0.8251046025104602]
];
var fromXYZ_M5 = [
  [1.3457868816471583, -0.25557208737979464, -0.05110186497554526],
  [-0.5446307051249019, 1.5082477428451468, 0.02052744743642139],
  [0, 0, 1.2119675456389452]
];
var prophoto_linear_default = new RGBColorSpace({
  id: "prophoto-linear",
  cssId: "--prophoto-rgb-linear",
  name: "Linear ProPhoto",
  white: "D50",
  base: xyz_d50_default,
  toXYZ_M: toXYZ_M5,
  fromXYZ_M: fromXYZ_M5
});

// node_modules/colorjs.io/src/spaces/prophoto.js
var Et = 1 / 512;
var Et2 = 16 / 512;
var prophoto_default = new RGBColorSpace({
  id: "prophoto",
  cssId: "prophoto-rgb",
  name: "ProPhoto",
  base: prophoto_linear_default,
  toBase(RGB) {
    return RGB.map((v) => {
      let sign = v < 0 ? -1 : 1;
      let abs = v * sign;
      if (abs < Et2) {
        return v / 16;
      }
      return sign * abs ** 1.8;
    });
  },
  fromBase(RGB) {
    return RGB.map((v) => {
      let sign = v < 0 ? -1 : 1;
      let abs = v * sign;
      if (abs >= Et) {
        return sign * abs ** (1 / 1.8);
      }
      return 16 * v;
    });
  }
});

// node_modules/colorjs.io/src/spaces/rec2020-oetf.js
var α = 1.09929682680944;
var β = 0.018053968510807;
var rec2020_oetf_default = new RGBColorSpace({
  id: "--rec2020-oetf",
  name: "REC.2020_Scene_Referred",
  base: rec2020_linear_default,
  referred: "scene",
  // Non-linear transfer function from Rec. ITU-R BT.2020-2 table 4
  toBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs < β * 4.5) {
        return val / 4.5;
      }
      return sign * Math.pow((abs + α - 1) / α, 1 / 0.45);
    });
  },
  fromBase(RGB) {
    return RGB.map(function(val) {
      let sign = val < 0 ? -1 : 1;
      let abs = val * sign;
      if (abs >= β) {
        return sign * (α * Math.pow(abs, 0.45) - (α - 1));
      }
      return 4.5 * val;
    });
  }
});

// node_modules/colorjs.io/src/spaces/oklch.js
var oklch_default = new ColorSpace({
  id: "oklch",
  name: "OkLCh",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    c: {
      refRange: [0, 0.4],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  white: "D65",
  base: oklab_default,
  fromBase: lch_default.fromBase,
  toBase: lch_default.toBase,
  formats: {
    oklch: {
      coords: ["<percentage> | <number>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/okhsl.js
var tau2 = 2 * Math.PI;
var toSRGBLinear = [
  [4.076741636075958, -3.307711539258063, 0.2309699031821043],
  [-1.2684379732850315, 2.609757349287688, -0.341319376002657],
  [-0.0041960761386756, -0.7034186179359362, 1.7076146940746117]
];
var RGBCoeff = [
  // Red
  [
    // Limit
    [-1.8817031, -0.80936501],
    // `Kn` coefficients
    [1.19086277, 1.76576728, 0.59662641, 0.75515197, 0.56771245]
  ],
  // Green
  [
    // Limit
    [1.8144408, -1.19445267],
    // `Kn` coefficients
    [0.73956515, -0.45954404, 0.08285427, 0.12541073, -0.14503204]
  ],
  // Blue
  [
    // Limit
    [0.13110758, 1.81333971],
    // `Kn` coefficients
    [1.35733652, -915799e-8, -1.1513021, -0.50559606, 692167e-8]
  ]
];
var floatMax = Number.MAX_VALUE;
var K1 = 0.206;
var K2 = 0.03;
var K3 = (1 + K1) / (1 + K2);
function vdot(a3, b4) {
  let l = a3.length;
  if (l !== b4.length) {
    throw new Error(`Vectors of size ${l} and ${b4.length} are not aligned`);
  }
  let s = 0;
  a3.forEach((c4, i2) => {
    s += c4 * b4[i2];
  });
  return s;
}
function toe(x) {
  return 0.5 * (K3 * x - K1 + Math.sqrt((K3 * x - K1) * (K3 * x - K1) + 4 * K2 * K3 * x));
}
function toeInv(x) {
  return (x ** 2 + K1 * x) / (K3 * (x + K2));
}
function toSt(cusp) {
  let [l, c4] = cusp;
  return [c4 / l, c4 / (1 - l)];
}
function getStMid(a3, b4) {
  let s = 0.11516993 + 1 / (7.4477897 + 4.1590124 * b4 + a3 * (-2.19557347 + 1.75198401 * b4 + a3 * (-2.13704948 - 10.02301043 * b4 + a3 * (-4.24894561 + 5.38770819 * b4 + 4.69891013 * a3))));
  let t = 0.11239642 + 1 / (1.6132032 - 0.68124379 * b4 + a3 * (0.40370612 + 0.90148123 * b4 + a3 * (-0.27087943 + 0.6122399 * b4 + a3 * (299215e-8 - 0.45399568 * b4 - 0.14661872 * a3))));
  return [s, t];
}
function oklabToLinearRGB(lab, lmsToRgb) {
  let lms = multiply_v3_m3x3(lab, LabtoLMS_M);
  lms[0] = lms[0] ** 3;
  lms[1] = lms[1] ** 3;
  lms[2] = lms[2] ** 3;
  return multiply_v3_m3x3(lms, lmsToRgb, lms);
}
function findCusp(a3, b4, lmsToRgb, okCoeff) {
  let sCusp = computeMaxSaturation(a3, b4, lmsToRgb, okCoeff);
  let rgb = oklabToLinearRGB([1, sCusp * a3, sCusp * b4], lmsToRgb);
  let lCusp = spow(1 / Math.max(...rgb), 1 / 3);
  let cCusp = lCusp * sCusp;
  return [lCusp, cCusp];
}
function findGamutIntersection(a3, b4, l1, c14, l0, lmsToRgb, okCoeff, cusp) {
  let t;
  if (cusp === void 0) {
    cusp = findCusp(a3, b4, lmsToRgb, okCoeff);
  }
  if ((l1 - l0) * cusp[1] - (cusp[0] - l0) * c14 <= 0) {
    t = cusp[1] * l0 / (c14 * cusp[0] + cusp[1] * (l0 - l1));
  } else {
    t = cusp[1] * (l0 - 1) / (c14 * (cusp[0] - 1) + cusp[1] * (l0 - l1));
    let dl = l1 - l0;
    let dc = c14;
    let kl = vdot(LabtoLMS_M[0].slice(1), [a3, b4]);
    let km = vdot(LabtoLMS_M[1].slice(1), [a3, b4]);
    let ks = vdot(LabtoLMS_M[2].slice(1), [a3, b4]);
    let ldt_ = dl + dc * kl;
    let mdt_ = dl + dc * km;
    let sdt_ = dl + dc * ks;
    let L = l0 * (1 - t) + t * l1;
    let C = t * c14;
    let l_ = L + C * kl;
    let m_ = L + C * km;
    let s_ = L + C * ks;
    let l = l_ ** 3;
    let m3 = m_ ** 3;
    let s = s_ ** 3;
    let ldt = 3 * ldt_ * l_ ** 2;
    let mdt = 3 * mdt_ * m_ ** 2;
    let sdt = 3 * sdt_ * s_ ** 2;
    let ldt2 = 6 * ldt_ ** 2 * l_;
    let mdt2 = 6 * mdt_ ** 2 * m_;
    let sdt2 = 6 * sdt_ ** 2 * s_;
    let r_ = vdot(lmsToRgb[0], [l, m3, s]) - 1;
    let r1 = vdot(lmsToRgb[0], [ldt, mdt, sdt]);
    let r2 = vdot(lmsToRgb[0], [ldt2, mdt2, sdt2]);
    let ur = r1 / (r1 * r1 - 0.5 * r_ * r2);
    let tr = -r_ * ur;
    let g_ = vdot(lmsToRgb[1], [l, m3, s]) - 1;
    let g1 = vdot(lmsToRgb[1], [ldt, mdt, sdt]);
    let g2 = vdot(lmsToRgb[1], [ldt2, mdt2, sdt2]);
    let ug = g1 / (g1 * g1 - 0.5 * g_ * g2);
    let tg = -g_ * ug;
    let b_ = vdot(lmsToRgb[2], [l, m3, s]) - 1;
    let b1 = vdot(lmsToRgb[2], [ldt, mdt, sdt]);
    let b22 = vdot(lmsToRgb[2], [ldt2, mdt2, sdt2]);
    let ub = b1 / (b1 * b1 - 0.5 * b_ * b22);
    let tb = -b_ * ub;
    tr = ur >= 0 ? tr : floatMax;
    tg = ug >= 0 ? tg : floatMax;
    tb = ub >= 0 ? tb : floatMax;
    t += Math.min(tr, Math.min(tg, tb));
  }
  return t;
}
function getCs(lab, lmsToRgb, okCoeff) {
  let [l, a3, b4] = lab;
  let cusp = findCusp(a3, b4, lmsToRgb, okCoeff);
  let cMax = findGamutIntersection(a3, b4, l, 1, l, lmsToRgb, okCoeff, cusp);
  let stMax = toSt(cusp);
  let k = cMax / Math.min(l * stMax[0], (1 - l) * stMax[1]);
  let stMid = getStMid(a3, b4);
  let ca = l * stMid[0];
  let cb = (1 - l) * stMid[1];
  let cMid = 0.9 * k * Math.sqrt(Math.sqrt(1 / (1 / ca ** 4 + 1 / cb ** 4)));
  ca = l * 0.4;
  cb = (1 - l) * 0.8;
  let c0 = Math.sqrt(1 / (1 / ca ** 2 + 1 / cb ** 2));
  return [c0, cMid, cMax];
}
function computeMaxSaturation(a3, b4, lmsToRgb, okCoeff) {
  let k0, k1, k2, k3, k4, wl, wm, ws;
  if (vdot(okCoeff[0][0], [a3, b4]) > 1) {
    [k0, k1, k2, k3, k4] = okCoeff[0][1];
    [wl, wm, ws] = lmsToRgb[0];
  } else if (vdot(okCoeff[1][0], [a3, b4]) > 1) {
    [k0, k1, k2, k3, k4] = okCoeff[1][1];
    [wl, wm, ws] = lmsToRgb[1];
  } else {
    [k0, k1, k2, k3, k4] = okCoeff[2][1];
    [wl, wm, ws] = lmsToRgb[2];
  }
  let sat = k0 + k1 * a3 + k2 * b4 + k3 * a3 ** 2 + k4 * a3 * b4;
  let kl = vdot(LabtoLMS_M[0].slice(1), [a3, b4]);
  let km = vdot(LabtoLMS_M[1].slice(1), [a3, b4]);
  let ks = vdot(LabtoLMS_M[2].slice(1), [a3, b4]);
  let l_ = 1 + sat * kl;
  let m_ = 1 + sat * km;
  let s_ = 1 + sat * ks;
  let l = l_ ** 3;
  let m3 = m_ ** 3;
  let s = s_ ** 3;
  let lds = 3 * kl * l_ ** 2;
  let mds = 3 * km * m_ ** 2;
  let sds = 3 * ks * s_ ** 2;
  let lds2 = 6 * kl ** 2 * l_;
  let mds2 = 6 * km ** 2 * m_;
  let sds2 = 6 * ks ** 2 * s_;
  let f = wl * l + wm * m3 + ws * s;
  let f1 = wl * lds + wm * mds + ws * sds;
  let f2 = wl * lds2 + wm * mds2 + ws * sds2;
  sat = sat - f * f1 / (f1 ** 2 - 0.5 * f * f2);
  return sat;
}
function okhslToOklab(hsl, lmsToRgb, okCoeff) {
  let [h, s, l] = hsl;
  let L = toeInv(l);
  let a3 = null;
  let b4 = null;
  h = constrain(h) / 360;
  if (L !== 0 && L !== 1 && s !== 0) {
    let a_ = Math.cos(tau2 * h);
    let b_ = Math.sin(tau2 * h);
    let [c0, cMid, cMax] = getCs([L, a_, b_], lmsToRgb, okCoeff);
    let mid = 0.8;
    let midInv = 1.25;
    let t, k0, k1, k2;
    if (s < mid) {
      t = midInv * s;
      k0 = 0;
      k1 = mid * c0;
      k2 = 1 - k1 / cMid;
    } else {
      t = 5 * (s - 0.8);
      k0 = cMid;
      k1 = 0.2 * cMid ** 2 * 1.25 ** 2 / c0;
      k2 = 1 - k1 / (cMax - cMid);
    }
    let c4 = k0 + t * k1 / (1 - k2 * t);
    a3 = c4 * a_;
    b4 = c4 * b_;
  }
  return [L, a3, b4];
}
function oklabToOkhsl(lab, lmsToRgb, okCoeff) {
  let εL = 1e-7;
  let εS = 1e-4;
  let L = lab[0];
  let s = 0;
  let l = toe(L);
  let c4 = Math.sqrt(lab[1] ** 2 + lab[2] ** 2);
  let h = 0.5 + Math.atan2(-lab[2], -lab[1]) / tau2;
  if (l !== 0 && l !== 1 && c4 !== 0) {
    let a_ = lab[1] / c4;
    let b_ = lab[2] / c4;
    let [c0, cMid, cMax] = getCs([L, a_, b_], lmsToRgb, okCoeff);
    let mid = 0.8;
    let midInv = 1.25;
    let k0, k1, k2, t;
    if (c4 < cMid) {
      k1 = mid * c0;
      k2 = 1 - k1 / cMid;
      t = c4 / (k1 + k2 * c4);
      s = t * mid;
    } else {
      k0 = cMid;
      k1 = 0.2 * cMid ** 2 * midInv ** 2 / c0;
      k2 = 1 - k1 / (cMax - cMid);
      t = (c4 - k0) / (k1 + k2 * (c4 - k0));
      s = mid + 0.2 * t;
    }
  }
  const achromatic = Math.abs(s) < εS;
  if (achromatic || l === 0 || Math.abs(1 - l) < εL) {
    h = null;
    if (!achromatic) {
      s = 0;
    }
  } else {
    h = constrain(h * 360);
  }
  return [h, s, l];
}
var okhsl_default = new ColorSpace({
  id: "okhsl",
  name: "Okhsl",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 1],
      name: "Saturation"
    },
    l: {
      range: [0, 1],
      name: "Lightness"
    }
  },
  base: oklab_default,
  gamutSpace: "self",
  // Convert Oklab to Okhsl
  fromBase(lab) {
    return oklabToOkhsl(lab, toSRGBLinear, RGBCoeff);
  },
  // Convert Okhsl to Oklab
  toBase(hsl) {
    return okhslToOklab(hsl, toSRGBLinear, RGBCoeff);
  },
  formats: {
    color: {
      id: "--okhsl",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/oklrab.js
var oklrab_default = new ColorSpace({
  id: "oklrab",
  name: "Oklrab",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    a: {
      refRange: [-0.4, 0.4]
    },
    b: {
      refRange: [-0.4, 0.4]
    }
  },
  // Note that XYZ is relative to D65
  white: "D65",
  base: oklab_default,
  fromBase(oklab) {
    return [toe(oklab[0]), oklab[1], oklab[2]];
  },
  toBase(oklrab) {
    return [toeInv(oklrab[0]), oklrab[1], oklrab[2]];
  },
  formats: {
    color: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>[-1,1]",
        "<number> | <percentage>[-1,1]"
      ]
    }
  }
});

// node_modules/colorjs.io/src/spaces/oklrch.js
var oklrch_default = new ColorSpace({
  id: "oklrch",
  name: "Oklrch",
  coords: {
    l: {
      refRange: [0, 1],
      name: "Lightness"
    },
    c: {
      refRange: [0, 0.4],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  white: "D65",
  base: oklrab_default,
  fromBase: lch_default.fromBase,
  toBase: lch_default.toBase,
  formats: {
    color: {
      coords: [
        "<percentage> | <number>",
        "<number> | <percentage>[0,1]",
        "<number> | <angle>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/spaces/okhsv.js
function okhsvToOklab(hsv, lmsToRgb, okCoeff) {
  let [h, s, v] = hsv;
  h = constrain(h) / 360;
  let l = toeInv(v);
  let a3 = null;
  let b4 = null;
  if (l !== 0 && s !== 0) {
    let a_ = Math.cos(tau2 * h);
    let b_ = Math.sin(tau2 * h);
    let cusp = findCusp(a_, b_, lmsToRgb, okCoeff);
    let [sMax, tMax] = toSt(cusp);
    let s0 = 0.5;
    let k = 1 - s0 / sMax;
    let lv = 1 - s * s0 / (s0 + tMax - tMax * k * s);
    let cv = s * tMax * s0 / (s0 + tMax - tMax * k * s);
    l = v * lv;
    let c4 = v * cv;
    let lvt = toeInv(lv);
    let cvt = cv * lvt / lv;
    let lNew = toeInv(l);
    c4 = c4 * lNew / l;
    l = lNew;
    let [rs, gs, bs] = oklabToLinearRGB([lvt, a_ * cvt, b_ * cvt], lmsToRgb);
    let scaleL = spow(1 / Math.max(Math.max(rs, gs), Math.max(bs, 0)), 1 / 3);
    l = l * scaleL;
    c4 = c4 * scaleL;
    a3 = c4 * a_;
    b4 = c4 * b_;
  }
  return [l, a3, b4];
}
function oklabToOkhsv(lab, lmsToRgb, okCoeff) {
  let ε11 = 1e-4;
  let l = lab[0];
  let s = 0;
  let v = toe(l);
  let c4 = Math.sqrt(lab[1] ** 2 + lab[2] ** 2);
  let h = 0.5 + Math.atan2(-lab[2], -lab[1]) / tau2;
  if (l !== 0 && l !== 1 && c4 !== 0) {
    let a_ = lab[1] / c4;
    let b_ = lab[2] / c4;
    let cusp = findCusp(a_, b_, lmsToRgb, okCoeff);
    let [sMax, tMax] = toSt(cusp);
    let s0 = 0.5;
    let k = 1 - s0 / sMax;
    let t = tMax / (c4 + l * tMax);
    let lv = t * l;
    let cv = t * c4;
    let lvt = toeInv(lv);
    let cvt = cv * lvt / lv;
    let [rs, gs, bs] = oklabToLinearRGB([lvt, a_ * cvt, b_ * cvt], lmsToRgb);
    let scaleL = spow(1 / Math.max(Math.max(rs, gs), Math.max(bs, 0)), 1 / 3);
    l = l / scaleL;
    c4 = c4 / scaleL;
    c4 = c4 * toe(l) / l;
    l = toe(l);
    v = l / lv;
    s = (s0 + tMax) * cv / (tMax * s0 + tMax * k * cv);
  }
  if (Math.abs(s) < ε11 || v === 0) {
    h = null;
  } else {
    h = constrain(h * 360);
  }
  return [h, s, v];
}
var okhsv_default = new ColorSpace({
  id: "okhsv",
  name: "Okhsv",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 1],
      name: "Saturation"
    },
    v: {
      range: [0, 1],
      name: "Value"
    }
  },
  base: oklab_default,
  gamutSpace: "self",
  // Convert Oklab to Okhsl
  fromBase(lab) {
    return oklabToOkhsv(lab, toSRGBLinear, RGBCoeff);
  },
  // Convert Okhsl to Oklab
  toBase(hsl) {
    return okhsvToOklab(hsl, toSRGBLinear, RGBCoeff);
  },
  formats: {
    color: {
      id: "--okhsv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/luv.js
var white5 = WHITES.D65;
var ε7 = 216 / 24389;
var κ4 = 24389 / 27;
var [U_PRIME_WHITE, V_PRIME_WHITE] = uv({ space: xyz_d65_default, coords: white5 });
var luv_default = new ColorSpace({
  id: "luv",
  name: "Luv",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    // Reference ranges from https://facelessuser.github.io/coloraide/colors/luv/
    u: {
      refRange: [-215, 215]
    },
    v: {
      refRange: [-215, 215]
    }
  },
  white: white5,
  base: xyz_d65_default,
  // Convert D65-adapted XYZ to Luv
  // https://en.wikipedia.org/wiki/CIELUV#The_forward_transformation
  fromBase(XYZ) {
    let xyz = (
      /** @type {[number, number, number]} */
      [
        skipNone(XYZ[0]),
        skipNone(XYZ[1]),
        skipNone(XYZ[2])
      ]
    );
    let y = xyz[1];
    let [up, vp] = uv({ space: xyz_d65_default, coords: xyz });
    if (!Number.isFinite(up) || !Number.isFinite(vp)) {
      return [0, 0, 0];
    }
    let L = y <= ε7 ? κ4 * y : 116 * Math.cbrt(y) - 16;
    return [L, 13 * L * (up - U_PRIME_WHITE), 13 * L * (vp - V_PRIME_WHITE)];
  },
  // Convert Luv to D65-adapted XYZ
  // https://en.wikipedia.org/wiki/CIELUV#The_reverse_transformation
  toBase(Luv) {
    let [L, u, v] = Luv;
    if (L === 0 || isNone(L)) {
      return [0, 0, 0];
    }
    u = skipNone(u);
    v = skipNone(v);
    let up = u / (13 * L) + U_PRIME_WHITE;
    let vp = v / (13 * L) + V_PRIME_WHITE;
    let y = L <= 8 ? L / κ4 : Math.pow((L + 16) / 116, 3);
    return [y * (9 * up / (4 * vp)), y, y * ((12 - 3 * up - 20 * vp) / (4 * vp))];
  },
  formats: {
    color: {
      id: "--luv",
      coords: [
        "<number> | <percentage>",
        "<number> | <percentage>",
        "<number> | <percentage>"
      ]
    }
  }
});

// node_modules/colorjs.io/src/spaces/lchuv.js
var lchuv_default = new ColorSpace({
  id: "lchuv",
  name: "LChuv",
  coords: {
    l: {
      refRange: [0, 100],
      name: "Lightness"
    },
    c: {
      refRange: [0, 220],
      name: "Chroma"
    },
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    }
  },
  base: luv_default,
  fromBase: lch_default.fromBase,
  toBase: lch_default.toBase,
  formats: {
    color: {
      id: "--lchuv",
      coords: ["<number> | <percentage>", "<number> | <percentage>", "<number> | <angle>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/hsluv.js
var ε8 = 216 / 24389;
var κ5 = 24389 / 27;
var m_r0 = fromXYZ_M3[0][0];
var m_r1 = fromXYZ_M3[0][1];
var m_r2 = fromXYZ_M3[0][2];
var m_g0 = fromXYZ_M3[1][0];
var m_g1 = fromXYZ_M3[1][1];
var m_g2 = fromXYZ_M3[1][2];
var m_b0 = fromXYZ_M3[2][0];
var m_b1 = fromXYZ_M3[2][1];
var m_b2 = fromXYZ_M3[2][2];
function distanceFromOriginAngle(slope, intercept, angle) {
  const d2 = intercept / (Math.sin(angle) - slope * Math.cos(angle));
  return d2 < 0 ? Infinity : d2;
}
function calculateBoundingLines(l) {
  const sub1 = Math.pow(l + 16, 3) / 1560896;
  const sub2 = sub1 > ε8 ? sub1 : l / κ5;
  const s1r = sub2 * (284517 * m_r0 - 94839 * m_r2);
  const s2r = sub2 * (838422 * m_r2 + 769860 * m_r1 + 731718 * m_r0);
  const s3r = sub2 * (632260 * m_r2 - 126452 * m_r1);
  const s1g = sub2 * (284517 * m_g0 - 94839 * m_g2);
  const s2g = sub2 * (838422 * m_g2 + 769860 * m_g1 + 731718 * m_g0);
  const s3g = sub2 * (632260 * m_g2 - 126452 * m_g1);
  const s1b = sub2 * (284517 * m_b0 - 94839 * m_b2);
  const s2b = sub2 * (838422 * m_b2 + 769860 * m_b1 + 731718 * m_b0);
  const s3b = sub2 * (632260 * m_b2 - 126452 * m_b1);
  return {
    r0s: s1r / s3r,
    r0i: s2r * l / s3r,
    r1s: s1r / (s3r + 126452),
    r1i: (s2r - 769860) * l / (s3r + 126452),
    g0s: s1g / s3g,
    g0i: s2g * l / s3g,
    g1s: s1g / (s3g + 126452),
    g1i: (s2g - 769860) * l / (s3g + 126452),
    b0s: s1b / s3b,
    b0i: s2b * l / s3b,
    b1s: s1b / (s3b + 126452),
    b1i: (s2b - 769860) * l / (s3b + 126452)
  };
}
function calcMaxChromaHsluv(lines, h) {
  const hueRad = h / 360 * Math.PI * 2;
  const r0 = distanceFromOriginAngle(lines.r0s, lines.r0i, hueRad);
  const r1 = distanceFromOriginAngle(lines.r1s, lines.r1i, hueRad);
  const g0 = distanceFromOriginAngle(lines.g0s, lines.g0i, hueRad);
  const g1 = distanceFromOriginAngle(lines.g1s, lines.g1i, hueRad);
  const b0 = distanceFromOriginAngle(lines.b0s, lines.b0i, hueRad);
  const b1 = distanceFromOriginAngle(lines.b1s, lines.b1i, hueRad);
  return Math.min(r0, r1, g0, g1, b0, b1);
}
var hsluv_default = new ColorSpace({
  id: "hsluv",
  name: "HSLuv",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    l: {
      range: [0, 100],
      name: "Lightness"
    }
  },
  base: lchuv_default,
  gamutSpace: srgb_default,
  // Convert LCHuv to HSLuv
  fromBase(lch) {
    let [l, c4, h] = [skipNone(lch[0]), skipNone(lch[1]), skipNone(lch[2])];
    let s;
    if (l > 99.9999999) {
      s = 0;
      l = 100;
    } else if (l < 1e-8) {
      s = 0;
      l = 0;
    } else {
      let lines = calculateBoundingLines(l);
      let max = calcMaxChromaHsluv(lines, h);
      s = c4 / max * 100;
    }
    return [h, s, l];
  },
  // Convert HSLuv to LCHuv
  toBase(hsl) {
    let [h, s, l] = [skipNone(hsl[0]), skipNone(hsl[1]), skipNone(hsl[2])];
    let c4;
    if (l > 99.9999999) {
      l = 100;
      c4 = 0;
    } else if (l < 1e-8) {
      l = 0;
      c4 = 0;
    } else {
      let lines = calculateBoundingLines(l);
      let max = calcMaxChromaHsluv(lines, h);
      c4 = max / 100 * s;
    }
    return [l, c4, h];
  },
  formats: {
    color: {
      id: "--hsluv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/hpluv.js
var ε9 = 216 / 24389;
var κ6 = 24389 / 27;
var m_r02 = fromXYZ_M3[0][0];
var m_r12 = fromXYZ_M3[0][1];
var m_r22 = fromXYZ_M3[0][2];
var m_g02 = fromXYZ_M3[1][0];
var m_g12 = fromXYZ_M3[1][1];
var m_g22 = fromXYZ_M3[1][2];
var m_b02 = fromXYZ_M3[2][0];
var m_b12 = fromXYZ_M3[2][1];
var m_b22 = fromXYZ_M3[2][2];
function distanceFromOrigin(slope, intercept) {
  return Math.abs(intercept) / Math.sqrt(Math.pow(slope, 2) + 1);
}
function calcMaxChromaHpluv(lines) {
  let r0 = distanceFromOrigin(lines.r0s, lines.r0i);
  let r1 = distanceFromOrigin(lines.r1s, lines.r1i);
  let g0 = distanceFromOrigin(lines.g0s, lines.g0i);
  let g1 = distanceFromOrigin(lines.g1s, lines.g1i);
  let b0 = distanceFromOrigin(lines.b0s, lines.b0i);
  let b1 = distanceFromOrigin(lines.b1s, lines.b1i);
  return Math.min(r0, r1, g0, g1, b0, b1);
}
var hpluv_default = new ColorSpace({
  id: "hpluv",
  name: "HPLuv",
  coords: {
    h: {
      refRange: [0, 360],
      type: "angle",
      name: "Hue"
    },
    s: {
      range: [0, 100],
      name: "Saturation"
    },
    l: {
      range: [0, 100],
      name: "Lightness"
    }
  },
  base: lchuv_default,
  gamutSpace: "self",
  // Convert LCHuv to HPLuv
  fromBase(lch) {
    let [l, c4, h] = [skipNone(lch[0]), skipNone(lch[1]), skipNone(lch[2])];
    let s;
    if (l > 99.9999999) {
      s = 0;
      l = 100;
    } else if (l < 1e-8) {
      s = 0;
      l = 0;
    } else {
      let lines = calculateBoundingLines(l);
      let max = calcMaxChromaHpluv(lines);
      s = c4 / max * 100;
    }
    return [h, s, l];
  },
  // Convert HPLuv to LCHuv
  toBase(hsl) {
    let [h, s, l] = [skipNone(hsl[0]), skipNone(hsl[1]), skipNone(hsl[2])];
    let c4;
    if (l > 99.9999999) {
      l = 100;
      c4 = 0;
    } else if (l < 1e-8) {
      l = 0;
      c4 = 0;
    } else {
      let lines = calculateBoundingLines(l);
      let max = calcMaxChromaHpluv(lines);
      c4 = max / 100 * s;
    }
    return [l, c4, h];
  },
  formats: {
    color: {
      id: "--hpluv",
      coords: ["<number> | <angle>", "<percentage> | <number>", "<percentage> | <number>"]
    }
  }
});

// node_modules/colorjs.io/src/spaces/rec2100-linear.js
var rec2100_linear_default = new RGBColorSpace({
  id: "rec2100-linear",
  name: "Linear REC.2100",
  white: "D65",
  toBase: rec2020_linear_default.toBase,
  fromBase: rec2020_linear_default.fromBase
});

// node_modules/colorjs.io/src/spaces/rec2100-pq.js
var Yw2 = 203;
var n2 = 2610 / 2 ** 14;
var ninv2 = 2 ** 14 / 2610;
var m = 2523 / 2 ** 5;
var minv = 2 ** 5 / 2523;
var c13 = 3424 / 2 ** 12;
var c23 = 2413 / 2 ** 7;
var c33 = 2392 / 2 ** 7;
var rec2100_pq_default = new RGBColorSpace({
  id: "rec2100pq",
  cssId: "rec2100-pq",
  name: "REC.2100-PQ",
  base: rec2100_linear_default,
  toBase(RGB) {
    return RGB.map(function(val) {
      let x = (Math.max(val ** minv - c13, 0) / (c23 - c33 * val ** minv)) ** ninv2;
      return x * 1e4 / Yw2;
    });
  },
  fromBase(RGB) {
    return RGB.map(function(val) {
      let x = Math.max(val * Yw2 / 1e4, 0);
      let num = c13 + c23 * x ** n2;
      let denom = 1 + c33 * x ** n2;
      return (num / denom) ** m;
    });
  }
});

// node_modules/colorjs.io/src/spaces/rec2100-hlg.js
var a = 0.17883277;
var b2 = 0.28466892;
var c = 0.55991073;
var scale = 3.7743;
var rec2100_hlg_default = new RGBColorSpace({
  id: "rec2100hlg",
  cssId: "rec2100-hlg",
  name: "REC.2100-HLG",
  referred: "scene",
  base: rec2100_linear_default,
  toBase(RGB) {
    return RGB.map(function(val) {
      if (val <= 0.5) {
        return val ** 2 / 3 * scale;
      }
      return (Math.exp((val - c) / a) + b2) / 12 * scale;
    });
  },
  fromBase(RGB) {
    return RGB.map(function(val) {
      val /= scale;
      if (val <= 1 / 12) {
        return spow(3 * val, 0.5);
      }
      return a * Math.log(12 * val - b2) + c;
    });
  }
});

// node_modules/colorjs.io/src/CATs.js
var CATs = {};
hooks_default.add("chromatic-adaptation-start", (env) => {
  if (env.options.method) {
    env.M = adapt3(env.W1, env.W2, env.options.method);
  }
});
hooks_default.add("chromatic-adaptation-end", (env) => {
  if (!env.M) {
    env.M = adapt3(env.W1, env.W2, env.options.method);
  }
});
function defineCAT({ id, toCone_M, fromCone_M }) {
  CATs[id] = arguments[0];
}
function adapt3(W1, W2, id = "Bradford") {
  let method2 = CATs[id];
  let [ρs, γs, βs] = multiplyMatrices(method2.toCone_M, W1);
  let [ρd, γd, βd] = multiplyMatrices(method2.toCone_M, W2);
  let scale2 = [
    [ρd / ρs, 0, 0],
    [0, γd / γs, 0],
    [0, 0, βd / βs]
  ];
  let scaled_cone_M = multiplyMatrices(scale2, method2.toCone_M);
  let adapt_M = multiplyMatrices(method2.fromCone_M, scaled_cone_M);
  return adapt_M;
}
defineCAT({
  id: "von Kries",
  toCone_M: [
    [0.40024, 0.7076, -0.08081],
    [-0.2263, 1.16532, 0.0457],
    [0, 0, 0.91822]
  ],
  fromCone_M: [
    [1.8599363874558397, -1.1293816185800916, 0.21989740959619328],
    [0.3611914362417676, 0.6388124632850422, -6370596838649899e-21],
    [0, 0, 1.0890636230968613]
  ]
});
defineCAT({
  id: "Bradford",
  // Convert an array of XYZ values in the range 0.0 - 1.0
  // to cone fundamentals
  toCone_M: [
    [0.8951, 0.2664, -0.1614],
    [-0.7502, 1.7135, 0.0367],
    [0.0389, -0.0685, 1.0296]
  ],
  // and back
  fromCone_M: [
    [0.9869929054667121, -0.14705425642099013, 0.15996265166373122],
    [0.4323052697233945, 0.5183602715367774, 0.049291228212855594],
    [-0.00852866457517732, 0.04004282165408486, 0.96848669578755]
  ]
});
defineCAT({
  id: "CAT02",
  // with complete chromatic adaptation to W2, so D = 1.0
  toCone_M: [
    [0.7328, 0.4296, -0.1624],
    [-0.7036, 1.6975, 61e-4],
    [3e-3, 0.0136, 0.9834]
  ],
  fromCone_M: [
    [1.0961238208355142, -0.27886900021828726, 0.18274517938277307],
    [0.4543690419753592, 0.4735331543074117, 0.07209780371722911],
    [-0.009627608738429355, -0.00569803121611342, 1.0153256399545427]
  ]
});
defineCAT({
  id: "CAT16",
  toCone_M: [
    [0.401288, 0.650173, -0.051461],
    [-0.250268, 1.204414, 0.045854],
    [-2079e-6, 0.048952, 0.953127]
  ],
  // the extra precision is needed to avoid roundtripping errors
  fromCone_M: [
    [1.862067855087233, -1.0112546305316845, 0.14918677544445172],
    [0.3875265432361372, 0.6214474419314753, -0.008973985167612521],
    [-0.01584149884933386, -0.03412293802851557, 1.0499644368778496]
  ]
});
Object.assign(WHITES, {
  // whitepoint values from ASTM E308-01 with 10nm spacing, 1931 2 degree observer
  // all normalized to Y (luminance) = 1.00000
  // Illuminant A is a tungsten electric light, giving a very warm, orange light.
  A: [1.0985, 1, 0.35585],
  // Illuminant C was an early approximation to daylight: illuminant A with a blue filter.
  C: [0.98074, 1, 1.18232],
  // The daylight series of illuminants simulate natural daylight.
  // The color temperature (in degrees Kelvin/100) ranges from
  // cool, overcast daylight (D50) to bright, direct sunlight (D65).
  D55: [0.95682, 1, 0.92149],
  D75: [0.94972, 1, 1.22638],
  // Equal-energy illuminant, used in two-stage CAT16
  E: [1, 1, 1],
  // The F series of illuminants represent fluorescent lights
  F2: [0.99186, 1, 0.67393],
  F7: [0.95041, 1, 1.08747],
  F11: [1.00962, 1, 0.6435]
});

// node_modules/colorjs.io/src/spaces/acescg.js
WHITES.ACES = [0.32168 / 0.33767, 1, (1 - 0.32168 - 0.33767) / 0.33767];
var toXYZ_M6 = [
  [0.6624541811085053, 0.13400420645643313, 0.1561876870049078],
  [0.27222871678091454, 0.6740817658111484, 0.05368951740793705],
  [-0.005574649490394108, 0.004060733528982826, 1.0103391003129971]
];
var fromXYZ_M6 = [
  [1.6410233796943257, -0.32480329418479, -0.23642469523761225],
  [-0.6636628587229829, 1.6153315916573379, 0.016756347685530137],
  [0.011721894328375376, -0.008284441996237409, 0.9883948585390215]
];
var acescg_default = new RGBColorSpace({
  id: "acescg",
  cssId: "--acescg",
  name: "ACEScg",
  // ACEScg – A scene-referred, linear-light encoding of ACES Data
  // https://docs.acescentral.com/specifications/acescg/
  // uses the AP1 primaries, see section 4.3.1 Color primaries
  coords: {
    r: {
      range: [0, 65504],
      name: "Red"
    },
    g: {
      range: [0, 65504],
      name: "Green"
    },
    b: {
      range: [0, 65504],
      name: "Blue"
    }
  },
  referred: "scene",
  white: WHITES.ACES,
  toXYZ_M: toXYZ_M6,
  fromXYZ_M: fromXYZ_M6
});

// node_modules/colorjs.io/src/spaces/acescc.js
var ε10 = 2 ** -16;
var ACES_min_nonzero = -0.35828683;
var ACES_cc_max = (Math.log2(65504) + 9.72) / 17.52;
var acescc_default = new RGBColorSpace({
  id: "acescc",
  cssId: "--acescc",
  name: "ACEScc",
  // see S-2014-003 ACEScc – A Logarithmic Encoding of ACES Data
  // https://docs.acescentral.com/specifications/acescc/
  // uses the AP1 primaries, see section 4.3.1 Color primaries
  // Appendix A: "Very small ACES scene referred values below 7 1/4 stops
  // below 18% middle gray are encoded as negative ACEScc values.
  // These values should be preserved per the encoding in Section 4.4
  // so that all positive ACES values are maintained."
  coords: {
    r: {
      range: [ACES_min_nonzero, ACES_cc_max],
      name: "Red"
    },
    g: {
      range: [ACES_min_nonzero, ACES_cc_max],
      name: "Green"
    },
    b: {
      range: [ACES_min_nonzero, ACES_cc_max],
      name: "Blue"
    }
  },
  referred: "scene",
  base: acescg_default,
  // from section 4.4.2 Decoding Function
  toBase(RGB) {
    const low = (9.72 - 15) / 17.52;
    return RGB.map(function(val) {
      if (val <= low) {
        return (2 ** (val * 17.52 - 9.72) - ε10) * 2;
      } else if (val < ACES_cc_max) {
        return 2 ** (val * 17.52 - 9.72);
      } else {
        return 65504;
      }
    });
  },
  // Non-linear encoding function from S-2014-003, section 4.4.1 Encoding Function
  fromBase(RGB) {
    return RGB.map(function(val) {
      if (val <= 0) {
        return (Math.log2(ε10) + 9.72) / 17.52;
      } else if (val < ε10) {
        return (Math.log2(ε10 + val * 0.5) + 9.72) / 17.52;
      } else {
        return (Math.log2(val) + 9.72) / 17.52;
      }
    });
  }
  // encoded media white (rgb 1,1,1) => linear  [ 222.861, 222.861, 222.861 ]
  // encoded media black (rgb 0,0,0) => linear [ 0.0011857, 0.0011857, 0.0011857]
});

// node_modules/@webstudio-is/css-engine/lib/index.js
var isKeyword = (value, keyword) => {
  if (value.type === "keyword") {
    return value.value === keyword;
  }
  if (value.type === "layers") {
    return value.value.some((layer) => isKeyword(layer, keyword));
  }
  return false;
};
var prefixStyles = (styleMap) => {
  const newStyleMap = /* @__PURE__ */ new Map();
  const backgroundClip = styleMap.get("background-clip");
  const hasTextBackgroundClip = backgroundClip !== void 0 && isKeyword(backgroundClip, "text");
  for (const [property, value] of styleMap) {
    if (property === "background-clip") {
      newStyleMap.set("-webkit-background-clip", value);
    }
    if (property === "user-select") {
      newStyleMap.set("-webkit-user-select", value);
    }
    if (property === "text-size-adjust") {
      newStyleMap.set("-webkit-text-size-adjust", value);
    }
    if (property === "backdrop-filter") {
      newStyleMap.set("-webkit-backdrop-filter", value);
    }
    if (property === "color" && hasTextBackgroundClip && isKeyword(value, "transparent")) {
      newStyleMap.set("-webkit-text-fill-color", value);
    }
    if (property === "view-timeline-name" || property === "scroll-timeline-name" || property === "view-timeline-inset") {
      newStyleMap.set(`--${property}`, value);
    }
    newStyleMap.set(property, value);
  }
  return newStyleMap;
};
var cssWideKeywords = /* @__PURE__ */ new Set([
  "initial",
  "inherit",
  "unset",
  "revert",
  "revert-layer"
]);
var fallbackTransform = (styleValue2) => {
  var _a8;
  if (styleValue2.type !== "fontFamily") {
    return;
  }
  let { value } = styleValue2;
  if (value.length === 0) {
    value = [DEFAULT_FONT_FALLBACK];
  }
  if (value.length === 1) {
    const stack = (_a8 = SYSTEM_FONTS.get(value[0])) == null ? void 0 : _a8.stack;
    value = stack ?? [value[0], DEFAULT_FONT_FALLBACK];
  }
  return {
    type: "fontFamily",
    value: Array.from(new Set(value))
  };
};
var sanitizeCssUrl2 = (str) => JSON.stringify(str);
var toValue = (styleValue2, transformValue) => {
  if (styleValue2 === void 0) {
    return "";
  }
  const transformedValue = (transformValue == null ? void 0 : transformValue(styleValue2)) ?? fallbackTransform(styleValue2);
  const value = transformedValue ?? styleValue2;
  if (value.type === "unit") {
    return value.value + (value.unit === "number" ? "" : value.unit);
  }
  if (value.type === "fontFamily") {
    const families = [];
    for (const family of value.value) {
      families.push(family.includes(" ") ? `"${family}"` : family);
    }
    return families.join(", ");
  }
  if (value.type === "var") {
    if (value.hidden) {
      return "";
    }
    let fallbacksString = "";
    if (value.fallback) {
      fallbacksString = `, ${toValue(value.fallback, transformValue)}`;
    }
    return `var(--${value.value}${fallbacksString})`;
  }
  if (value.type === "keyword") {
    if (value.hidden === true) {
      return "";
    }
    return value.value;
  }
  if (value.type === "invalid") {
    return value.value;
  }
  if (value.type === "unset") {
    return value.value;
  }
  if (value.type === "rgb") {
    return `rgb(${value.r} ${value.g} ${value.b} / ${value.alpha})`;
  }
  if (value.type === "color") {
    let [c14, c24, c34] = value.components;
    const alpha = typeof value.alpha === "number" ? value.alpha : toValue(value.alpha);
    switch (value.colorSpace) {
      case "hex": {
        const toHex = (v) => Math.round(Math.min(Math.max(v, 0), 1) * 255).toString(16).padStart(2, "0");
        const hex = `#${toHex(c14)}${toHex(c24)}${toHex(c34)}`;
        const alphaNum = typeof alpha === "number" ? alpha : 1;
        return alphaNum < 1 ? hex + toHex(alphaNum) : hex;
      }
      case "srgb": {
        c14 = Math.round(c14 * 255);
        c24 = Math.round(c24 * 255);
        c34 = Math.round(c34 * 255);
        return `rgb(${c14} ${c24} ${c34} / ${alpha})`;
      }
      case "hsl":
        return `hsl(${c14} ${c24}% ${c34}% / ${alpha})`;
      case "hwb":
        return `hwb(${c14} ${c24}% ${c34}% / ${alpha})`;
      case "lab":
        return `lab(${c14}% ${c24} ${c34} / ${alpha})`;
      case "lch":
        return `lch(${c14}% ${c24} ${c34} / ${alpha})`;
      case "oklab":
        return `oklab(${c14} ${c24} ${c34} / ${alpha})`;
      case "oklch":
        return `oklch(${c14} ${c24} ${c34} / ${alpha})`;
      // Fall back to color() function for less common color spaces.
      // colorjs uses internal short names that differ from CSS predefined color space identifiers.
      case "p3":
        return `color(display-p3 ${c14} ${c24} ${c34} / ${alpha})`;
      case "a98rgb":
        return `color(a98-rgb ${c14} ${c24} ${c34} / ${alpha})`;
      case "prophoto":
        return `color(prophoto-rgb ${c14} ${c24} ${c34} / ${alpha})`;
      case "srgb-linear":
      case "rec2020":
      case "xyz-d65":
      case "xyz-d50":
      default:
        return `color(${value.colorSpace} ${c14} ${c24} ${c34} / ${alpha})`;
    }
  }
  if (value.type === "image") {
    if (value.hidden || value.value.type !== "url") {
      return "none";
    }
    return `url(${sanitizeCssUrl2(value.value.url)})`;
  }
  if (value.type === "unparsed") {
    if (value.hidden === true) {
      return "none";
    }
    return value.value;
  }
  if (value.type === "layers") {
    const valueString = value.value.filter((layer) => layer.hidden !== true).map((layer) => toValue(layer, transformValue)).join(", ");
    return valueString === "" ? "none" : valueString;
  }
  if (value.type === "tuple") {
    if (value.hidden === true) {
      return "none";
    }
    return value.value.filter((value2) => value2.hidden !== true).map((value2) => toValue(value2, transformValue)).join(" ");
  }
  if (value.type === "shadow") {
    let shadow = `${toValue(value.offsetX)} ${toValue(value.offsetY)}`;
    if (value.blur) {
      shadow += ` ${toValue(value.blur)}`;
    }
    if (value.spread) {
      shadow += ` ${toValue(value.spread)}`;
    }
    if (value.color) {
      shadow += ` ${toValue(value.color)}`;
    }
    if (value.position === "inset") {
      shadow += ` inset`;
    }
    return shadow;
  }
  if (value.type === "function") {
    if (value.hidden === true) {
      return "";
    }
    return `${value.name}(${toValue(value.args, transformValue)})`;
  }
  if (value.type === "guaranteedInvalid") {
    return "";
  }
  value;
  return "";
};
var isLonghandValue = (value) => {
  if (value === void 0) {
    return false;
  }
  if (value.type === "keyword" && cssWideKeywords.has(value.value)) {
    return false;
  }
  if (value.type === "var") {
    const fallback = value.fallback;
    if ((fallback == null ? void 0 : fallback.type) === "keyword" && cssWideKeywords.has(fallback.value)) {
      return false;
    }
  }
  return true;
};
var mergeBorder = (styleMap, base) => {
  const width = styleMap.get(`${base}-width`);
  const style = styleMap.get(`${base}-style`);
  const color2 = styleMap.get(`${base}-color`);
  if (isLonghandValue(width) && isLonghandValue(style) && isLonghandValue(color2)) {
    styleMap.delete(`${base}-width`);
    styleMap.delete(`${base}-style`);
    styleMap.delete(`${base}-color`);
    styleMap.set(base, { type: "tuple", value: [width, style, color2] });
  }
};
var mergeBox = (styleMap, base) => {
  const topValue = styleMap.get(`${base}-top`);
  const top = toValue(topValue);
  const right = toValue(styleMap.get(`${base}-right`));
  const bottom = toValue(styleMap.get(`${base}-bottom`));
  const left = toValue(styleMap.get(`${base}-left`));
  if (isLonghandValue(topValue) && top === right && top === bottom && top === left) {
    styleMap.delete(`${base}-top`);
    styleMap.delete(`${base}-right`);
    styleMap.delete(`${base}-bottom`);
    styleMap.delete(`${base}-left`);
    styleMap.set(base, topValue);
  }
};
var mergeWhiteSpaceAndTextWrap = (styleMap) => {
  const collapseValue = styleMap.get("white-space-collapse");
  const collapse = toValue(collapseValue);
  const modeValue = styleMap.get("text-wrap-mode");
  const mode = toValue(modeValue);
  const styleValue2 = styleMap.get("text-wrap-style");
  const style = toValue(styleValue2);
  styleMap.delete("text-wrap-mode");
  styleMap.delete("text-wrap-style");
  if (collapse === "collapse" || collapse === "initial" || mode === "wrap" || mode === "initial") {
    styleMap.set("white-space", { type: "keyword", value: "normal" });
  }
  if (mode === "nowrap") {
    styleMap.set("white-space", { type: "keyword", value: "nowrap" });
  }
  if (collapse === "preserve") {
    if (mode === "nowrap") {
      styleMap.set("white-space", { type: "keyword", value: "pre" });
    } else {
      styleMap.set("white-space", { type: "keyword", value: "pre-wrap" });
    }
  }
  if (collapse === "preserve-breaks") {
    styleMap.set("white-space", { type: "keyword", value: "pre-line" });
  }
  if (collapse === "break-spaces") {
    styleMap.set("white-space", { type: "keyword", value: "break-spaces" });
  }
  if (style === "auto") {
    styleMap.set("text-wrap", modeValue ?? { type: "keyword", value: "wrap" });
  }
  if (style === "balance" || style === "stable" || style === "pretty") {
    styleMap.set("text-wrap", { type: "keyword", value: style });
  }
  const textWrap = ((styleValue2 == null ? void 0 : styleValue2.type) !== "keyword" ? styleValue2 : void 0) ?? ((modeValue == null ? void 0 : modeValue.type) !== "keyword" ? modeValue : void 0);
  if (textWrap) {
    styleMap.set("text-wrap", textWrap);
  }
  if (collapseValue) {
    styleMap.delete("white-space-collapse");
    styleMap.set("white-space-collapse", collapseValue);
  }
};
var mergeBackgroundPosition = (styleMap) => {
  const x = styleMap.get("background-position-x");
  const y = styleMap.get("background-position-y");
  if ((x == null ? void 0 : x.type) === "layers" && (y == null ? void 0 : y.type) === "layers" && x.value.length === y.value.length) {
    const position = x.value.map((xValue, index) => {
      const yValue = y.value[index];
      return {
        type: "tuple",
        value: [xValue, yValue]
      };
    });
    styleMap.delete("background-position-x");
    styleMap.delete("background-position-y");
    styleMap.set("background-position", {
      type: "layers",
      value: position
    });
  }
};
var mergeStyles = (styleMap) => {
  const newStyle = new Map(styleMap);
  mergeBorder(newStyle, "border-top");
  mergeBorder(newStyle, "border-right");
  mergeBorder(newStyle, "border-bottom");
  mergeBorder(newStyle, "border-left");
  mergeBorder(newStyle, "border");
  mergeBorder(newStyle, "outline");
  mergeBox(newStyle, "border");
  mergeBox(newStyle, "margin");
  mergeBox(newStyle, "padding");
  mergeWhiteSpaceAndTextWrap(newStyle);
  mergeBackgroundPosition(newStyle);
  return newStyle;
};
var hyphenateProperty = (property) => property.replace(
  /[A-Z]/g,
  (match) => "-" + match.toLowerCase()
);
var mapGroupBy = (array, getKey2) => {
  const groups = /* @__PURE__ */ new Map();
  for (const item of array) {
    const key = getKey2(item);
    let group = groups.get(key);
    if (group === void 0) {
      group = [];
      groups.set(key, group);
    }
    group.push(item);
  }
  return groups;
};
var mergeDeclarations = (declarations) => {
  const newDeclarations = [];
  const groups = mapGroupBy(
    declarations,
    (declaration) => declaration.breakpoint + declaration.selector
  );
  for (const groupDeclarations of groups.values()) {
    const { breakpoint: breakpoint2, selector } = groupDeclarations[0];
    const merged = mergeStyles(
      new Map(
        groupDeclarations.map((item) => [item.property, item.value])
      )
    );
    for (const [property, value] of merged) {
      newDeclarations.push({
        breakpoint: breakpoint2,
        selector,
        property,
        value
      });
    }
  }
  return newDeclarations;
};
var generateStyleMap = (style, {
  indent = 0,
  transformValue
} = {}) => {
  const spaces = " ".repeat(indent);
  let lines = "";
  for (const [property, value] of style) {
    const propertyString = hyphenateProperty(property);
    const valueString = toValue(value, transformValue);
    const line = `${spaces}${propertyString}: ${valueString}`;
    lines += lines === "" ? line : `;
${line}`;
  }
  return lines;
};
var normalizeDeclaration = (declaration) => ({
  ...declaration,
  property: hyphenateProperty(declaration.property)
});
var getDeclarationKey = (declaraionKey) => {
  const { breakpoint: breakpoint2, selector, property } = declaraionKey;
  return `${breakpoint2}:${selector}:${property}`;
};
var _declarations, _dirtyBreakpoints, _a2;
var MixinRule = (_a2 = class {
  constructor() {
    // use map to avoid duplicated properties
    __privateAdd(this, _declarations, /* @__PURE__ */ new Map());
    __privateAdd(this, _dirtyBreakpoints, /* @__PURE__ */ new Set());
  }
  /*
   * check if breakpoint was updated
   */
  isDirtyBreakpoint(breakpoint2) {
    return __privateGet(this, _dirtyBreakpoints).has(breakpoint2);
  }
  /**
   * reset breakpoints invalidation
   */
  clearBreakpoints() {
    __privateGet(this, _dirtyBreakpoints).clear();
  }
  setDeclaration(declaration) {
    declaration = normalizeDeclaration(declaration);
    __privateGet(this, _declarations).set(getDeclarationKey(declaration), declaration);
    __privateGet(this, _dirtyBreakpoints).add(declaration.breakpoint);
  }
  deleteDeclaration(declaration) {
    declaration = normalizeDeclaration(declaration);
    __privateGet(this, _declarations).delete(getDeclarationKey(declaration));
    __privateGet(this, _dirtyBreakpoints).add(declaration.breakpoint);
  }
  getDeclarations() {
    return __privateGet(this, _declarations).values();
  }
}, _declarations = new WeakMap(), _dirtyBreakpoints = new WeakMap(), _a2);
var _selector, _descendantSuffix, _mixinRules, _mixins, _declarations2, _cache, _NestingRule_instances, getDeclarations_fn, _a3;
var NestingRule = (_a3 = class {
  constructor(mixinRules, selector, descendantSuffix) {
    __privateAdd(this, _NestingRule_instances);
    __privateAdd(this, _selector);
    __privateAdd(this, _descendantSuffix);
    __privateAdd(this, _mixinRules, /* @__PURE__ */ new Map());
    __privateAdd(this, _mixins, /* @__PURE__ */ new Set());
    // use map to avoid duplicated properties
    __privateAdd(this, _declarations2, /* @__PURE__ */ new Map());
    // cached generated rule by breakpoint
    __privateAdd(this, _cache, /* @__PURE__ */ new Map());
    __privateSet(this, _selector, selector);
    __privateSet(this, _descendantSuffix, descendantSuffix);
    __privateSet(this, _mixinRules, mixinRules);
  }
  getSelector() {
    return __privateGet(this, _selector);
  }
  setSelector(selector) {
    __privateSet(this, _selector, selector);
    __privateGet(this, _cache).clear();
  }
  getDescendantSuffix() {
    return __privateGet(this, _descendantSuffix);
  }
  addMixin(mixin) {
    __privateGet(this, _mixins).add(mixin);
    __privateGet(this, _cache).clear();
  }
  applyMixins(mixins) {
    __privateSet(this, _mixins, new Set(mixins));
    __privateGet(this, _cache).clear();
  }
  setDeclaration(declaration) {
    declaration = normalizeDeclaration(declaration);
    __privateGet(this, _declarations2).set(getDeclarationKey(declaration), declaration);
    __privateGet(this, _cache).delete(declaration.breakpoint);
  }
  deleteDeclaration(declaration) {
    declaration = normalizeDeclaration(declaration);
    __privateGet(this, _declarations2).delete(getDeclarationKey(declaration));
    __privateGet(this, _cache).delete(declaration.breakpoint);
  }
  getMergedDeclarations() {
    return mergeDeclarations(__privateMethod(this, _NestingRule_instances, getDeclarations_fn).call(this));
  }
  toString({
    breakpoint: breakpoint2,
    indent = 0,
    transformValue
  }) {
    for (const mixin of __privateGet(this, _mixins)) {
      const rule = __privateGet(this, _mixinRules).get(mixin);
      if (rule == null ? void 0 : rule.isDirtyBreakpoint(breakpoint2)) {
        __privateGet(this, _cache).delete(breakpoint2);
      }
    }
    const cached = __privateGet(this, _cache).get(breakpoint2);
    if (cached && cached.indent === indent && cached.transformValue === transformValue) {
      return cached.generated;
    }
    const styleBySelector = /* @__PURE__ */ new Map();
    for (const declaration of this.getMergedDeclarations()) {
      if (declaration.breakpoint !== breakpoint2) {
        continue;
      }
      let nestedSelector = declaration.selector;
      if (nestedSelector === ":local-link") {
        nestedSelector = "[aria-current=page]";
      }
      const isDescendant = __privateGet(this, _descendantSuffix).startsWith(" ") || nestedSelector.startsWith(" ");
      const baseSelector = isDescendant && __privateGet(this, _selector) ? `:where(${__privateGet(this, _selector)})` : __privateGet(this, _selector);
      const selector = baseSelector + __privateGet(this, _descendantSuffix) + nestedSelector;
      let style = styleBySelector.get(selector);
      if (style === void 0) {
        style = /* @__PURE__ */ new Map();
        styleBySelector.set(selector, style);
      }
      style.set(declaration.property, declaration.value);
    }
    const spaces = " ".repeat(indent);
    const generated = Array.from(styleBySelector).sort(
      ([leftSelector], [rightSelector]) => leftSelector.localeCompare(rightSelector)
    ).map(([selector, style]) => {
      const content = generateStyleMap(prefixStyles(style), {
        indent: indent + 2,
        transformValue
      });
      return `${spaces}${selector} {
${content}
${spaces}}
`;
    }).join("").trimEnd();
    __privateGet(this, _cache).set(breakpoint2, { generated, indent, transformValue });
    return generated;
  }
}, _selector = new WeakMap(), _descendantSuffix = new WeakMap(), _mixinRules = new WeakMap(), _mixins = new WeakMap(), _declarations2 = new WeakMap(), _cache = new WeakMap(), _NestingRule_instances = new WeakSet(), getDeclarations_fn = function() {
  const declarations = /* @__PURE__ */ new Map();
  for (const mixin of __privateGet(this, _mixins)) {
    const rule = __privateGet(this, _mixinRules).get(mixin);
    if (rule === void 0) {
      continue;
    }
    for (const declaration of rule.getDeclarations()) {
      declarations.set(getDeclarationKey(declaration), declaration);
    }
  }
  for (const declaration of __privateGet(this, _declarations2).values()) {
    declarations.set(getDeclarationKey(declaration), declaration);
  }
  return declarations.values();
}, _a3);
var _name, _a4;
var MediaRule = (_a4 = class {
  constructor(name, options = {}) {
    __privateAdd(this, _name);
    __publicField(this, "options");
    __publicField(this, "rules");
    __privateSet(this, _name, name);
    this.options = options;
    this.rules = /* @__PURE__ */ new Map();
  }
  insertRule(rule) {
    this.rules.set(rule.cssText, rule);
    return rule;
  }
  get cssText() {
    return this.toString();
  }
  toString() {
    return this.generateRule({ nestingRules: [] });
  }
  generateRule({
    nestingRules,
    transformValue
  }) {
    if (this.rules.size === 0 && nestingRules.length === 0) {
      return "";
    }
    const rules = [];
    for (const rule of this.rules.values()) {
      rules.push(rule.toString());
    }
    for (const rule of nestingRules) {
      const generatedRule = rule.toString({
        breakpoint: __privateGet(this, _name),
        indent: 2,
        transformValue
      });
      if (generatedRule !== "") {
        rules.push(generatedRule);
      }
    }
    if (rules.length === 0) {
      return "";
    }
    let query = "";
    const { minWidth, maxWidth, condition, mediaType = "all" } = this.options;
    if (condition !== void 0) {
      query = mediaType === "all" && (condition.trimStart().startsWith("(") || condition.startsWith("not (")) ? condition : `${mediaType} and (${condition})`;
    } else {
      query = mediaType;
      if (minWidth !== void 0) {
        query += ` and (min-width: ${minWidth}px)`;
      }
      if (maxWidth !== void 0) {
        query += ` and (max-width: ${maxWidth}px)`;
      }
    }
    return `@media ${query} {
${rules.join("\n")}
}`;
  }
}, _name = new WeakMap(), _a4);
var PlaintextRule = class {
  constructor(cssText) {
    __publicField(this, "cssText");
    this.cssText = cssText;
  }
  toString() {
    return this.cssText;
  }
};
var _cached, _options, _a5;
var FontFaceRule = (_a5 = class {
  constructor(options) {
    __privateAdd(this, _cached);
    __privateAdd(this, _options);
    __privateSet(this, _options, options);
  }
  get cssText() {
    return this.toString();
  }
  toString() {
    if (__privateGet(this, _cached)) {
      return __privateGet(this, _cached);
    }
    const decls = [];
    const { fontFamily, fontStyle: fontStyle2, fontWeight, fontDisplay, src } = __privateGet(this, _options);
    const value = toValue(
      { type: "fontFamily", value: [fontFamily] },
      // Avoids adding a fallback automatically which needs to happen for font family in general but not for font face.
      (value2) => value2
    );
    decls.push(`font-family: ${value}`);
    decls.push(`font-style: ${fontStyle2}`);
    decls.push(`font-weight: ${fontWeight}`);
    decls.push(`font-display: ${fontDisplay}`);
    decls.push(`src: ${src}`);
    __privateSet(this, _cached, `@font-face {
  ${decls.join("; ")};
}`);
    return __privateGet(this, _cached);
  }
}, _cached = new WeakMap(), _options = new WeakMap(), _a5);
var isSimulatedCondition = (options) => options.mediaType !== void 0 && options.condition === void 0 && options.minWidth === void 0 && options.maxWidth === void 0;
var isCondition = (options) => options.condition !== void 0 || isSimulatedCondition(options);
var compareMedia = (optionA, optionB) => {
  const aIsCondition = isCondition(optionA);
  const bIsCondition = isCondition(optionB);
  if (aIsCondition && bIsCondition) {
    return (optionA.condition ?? "").localeCompare(optionB.condition ?? "");
  }
  if (aIsCondition) {
    if (optionB.minWidth === void 0 && optionB.maxWidth === void 0) {
      return 1;
    }
    return -1;
  }
  if (bIsCondition) {
    if (optionA.minWidth === void 0 && optionA.maxWidth === void 0) {
      return -1;
    }
    return 1;
  }
  if (optionA.minWidth === void 0 && optionA.maxWidth === void 0) {
    return -1;
  }
  if (optionB.minWidth === void 0 && optionB.maxWidth === void 0) {
    return 1;
  }
  if (optionA.minWidth !== void 0 && optionB.minWidth !== void 0) {
    return optionA.minWidth - optionB.minWidth;
  }
  if (optionA.maxWidth !== void 0 && optionB.maxWidth !== void 0) {
    return optionB.maxWidth - optionA.maxWidth;
  }
  return "minWidth" in optionA ? 1 : -1;
};
var _element, _name2, _a6;
var StyleElement = (_a6 = class {
  constructor(name = "") {
    __privateAdd(this, _element);
    __privateAdd(this, _name2);
    __privateSet(this, _name2, name);
  }
  get isMounted() {
    var _a8;
    return ((_a8 = __privateGet(this, _element)) == null ? void 0 : _a8.parentElement) != null;
  }
  mount() {
    if (this.isMounted === false) {
      __privateSet(this, _element, document.createElement("style"));
      __privateGet(this, _element).setAttribute("data-webstudio", __privateGet(this, _name2));
      document.head.appendChild(__privateGet(this, _element));
    }
  }
  unmount() {
    var _a8, _b2;
    if (this.isMounted) {
      (_b2 = (_a8 = __privateGet(this, _element)) == null ? void 0 : _a8.parentElement) == null ? void 0 : _b2.removeChild(__privateGet(this, _element));
      __privateSet(this, _element, void 0);
    }
  }
  render(cssText) {
    if (__privateGet(this, _element)) {
      __privateGet(this, _element).textContent = cssText;
    }
  }
  setAttribute(name, value) {
    if (__privateGet(this, _element)) {
      __privateGet(this, _element).setAttribute(name, value);
    }
  }
  getAttribute(name) {
    if (__privateGet(this, _element)) {
      return __privateGet(this, _element).getAttribute(name);
    }
  }
}, _element = new WeakMap(), _name2 = new WeakMap(), _a6);
var _cssText, _mediaRules, _plainRules, _mixinRules2, _fontFaceRules, _transformValue, _element2, _a7;
var StyleSheet = (_a7 = class {
  constructor(element) {
    __privateAdd(this, _cssText, "");
    __privateAdd(this, _mediaRules, /* @__PURE__ */ new Map());
    __privateAdd(this, _plainRules, /* @__PURE__ */ new Map());
    __privateAdd(this, _mixinRules2, /* @__PURE__ */ new Map());
    __publicField(this, "nestingRules", /* @__PURE__ */ new Map());
    __privateAdd(this, _fontFaceRules, []);
    __privateAdd(this, _transformValue);
    __privateAdd(this, _element2);
    __privateSet(this, _element2, element);
  }
  setTransformer(transformValue) {
    __privateSet(this, _transformValue, transformValue);
  }
  addMediaRule(id, options) {
    let mediaRule = __privateGet(this, _mediaRules).get(id);
    if (mediaRule === void 0) {
      mediaRule = new MediaRule(id, options);
      __privateGet(this, _mediaRules).set(id, mediaRule);
      return mediaRule;
    }
    if (options) {
      mediaRule.options = options;
    }
    if (mediaRule === void 0) {
      throw new Error("No media rule found");
    }
    return mediaRule;
  }
  addPlaintextRule(cssText) {
    const rule = __privateGet(this, _plainRules).get(cssText);
    if (rule !== void 0) {
      return rule;
    }
    return __privateGet(this, _plainRules).set(cssText, new PlaintextRule(cssText));
  }
  addMixinRule(name) {
    let rule = __privateGet(this, _mixinRules2).get(name);
    if (rule === void 0) {
      rule = new MixinRule();
      __privateGet(this, _mixinRules2).set(name, rule);
    }
    return rule;
  }
  addNestingRule(selector, descendantSuffix = "") {
    const key = selector + descendantSuffix;
    let rule = this.nestingRules.get(key);
    if (rule === void 0) {
      rule = new NestingRule(__privateGet(this, _mixinRules2), selector, descendantSuffix);
      this.nestingRules.set(key, rule);
    }
    return rule;
  }
  addFontFaceRule(options) {
    return __privateGet(this, _fontFaceRules).push(new FontFaceRule(options));
  }
  generateWith({
    nestingRules,
    transformValue
  }) {
    const css = [];
    css.push(...__privateGet(this, _fontFaceRules).map((rule) => rule.cssText));
    for (const plaintextRule of __privateGet(this, _plainRules).values()) {
      css.push(plaintextRule.cssText);
    }
    const sortedMediaRules = Array.from(__privateGet(this, _mediaRules).values()).sort(
      (ruleA, ruleB) => compareMedia(ruleA.options, ruleB.options)
    );
    for (const mediaRule of sortedMediaRules) {
      const cssText = mediaRule.generateRule({
        nestingRules,
        transformValue
      });
      if (cssText !== "") {
        css.push(cssText);
      }
    }
    for (const rule of __privateGet(this, _mixinRules2).values()) {
      rule.clearBreakpoints();
    }
    __privateSet(this, _cssText, css.join("\n"));
    return __privateGet(this, _cssText);
  }
  get cssText() {
    return this.generateWith({
      nestingRules: Array.from(this.nestingRules.values()),
      transformValue: __privateGet(this, _transformValue)
    });
  }
  clear() {
    __privateGet(this, _mediaRules).clear();
    __privateGet(this, _mixinRules2).clear();
    this.nestingRules.clear();
    __privateGet(this, _plainRules).clear();
    __privateSet(this, _fontFaceRules, []);
  }
  render() {
    __privateGet(this, _element2).mount();
    __privateGet(this, _element2).render(this.cssText);
  }
  unmount() {
    __privateGet(this, _element2).unmount();
  }
  setAttribute(name, value) {
    __privateGet(this, _element2).setAttribute(name, value);
  }
  getAttribute(name) {
    return __privateGet(this, _element2).getAttribute(name);
  }
}, _cssText = new WeakMap(), _mediaRules = new WeakMap(), _plainRules = new WeakMap(), _mixinRules2 = new WeakMap(), _fontFaceRules = new WeakMap(), _transformValue = new WeakMap(), _element2 = new WeakMap(), _a7);
var StyleSheetRegular = class extends StyleSheet {
};
var createRegularStyleSheet = (options) => {
  const element = (options == null ? void 0 : options.element) ?? new StyleElement(options == null ? void 0 : options.name);
  return new StyleSheetRegular(element);
};
var generateAtomic = (sheet, options) => {
  const { getKey: getKey2, transformValue } = options;
  const atomicRules = /* @__PURE__ */ new Map();
  const classes = options.classes ?? /* @__PURE__ */ new Map();
  for (const rule of sheet.nestingRules.values()) {
    const descendantSuffix = rule.getDescendantSuffix();
    const groupKey = getKey2(rule);
    if (groupKey === void 0) {
      atomicRules.set(rule.getSelector(), rule);
      continue;
    }
    let classList = classes.get(groupKey);
    if (classList === void 0) {
      classList = [];
      classes.set(groupKey, classList);
    }
    for (const declaration of rule.getMergedDeclarations()) {
      const atomicHash = murmur2(
        descendantSuffix + declaration.breakpoint + declaration.selector + declaration.property + toValue(declaration.value, transformValue)
      );
      const className = `c${atomicHash}`;
      let atomicRule = atomicRules.get(atomicHash);
      if (atomicRule === void 0) {
        atomicRule = new NestingRule(
          /* @__PURE__ */ new Map(),
          `.${className}`,
          descendantSuffix
        );
        atomicRule.setDeclaration(declaration);
        atomicRules.set(atomicHash, atomicRule);
      }
      classList.push(className);
    }
  }
  const cssText = sheet.generateWith({
    nestingRules: Array.from(atomicRules.values()),
    transformValue
  });
  return { cssText, classes };
};
var unit = external_exports.string();
var unitValue = external_exports.object({
  type: external_exports.literal("unit"),
  unit,
  value: external_exports.number(),
  hidden: external_exports.boolean().optional()
});
var keywordValue = external_exports.object({
  type: external_exports.literal("keyword"),
  // @todo use exact type
  value: external_exports.string(),
  hidden: external_exports.boolean().optional()
});
var unparsedValue = external_exports.object({
  type: external_exports.literal("unparsed"),
  value: external_exports.string(),
  // For the builder we want to be able to hide background-image
  hidden: external_exports.boolean().optional()
});
var fontFamilyValue = external_exports.object({
  type: external_exports.literal("fontFamily"),
  value: external_exports.array(external_exports.string()),
  hidden: external_exports.boolean().optional()
});
var rgbValue = external_exports.object({
  type: external_exports.literal("rgb"),
  r: external_exports.number(),
  g: external_exports.number(),
  b: external_exports.number(),
  alpha: external_exports.number(),
  hidden: external_exports.boolean().optional()
});
var colorValue = external_exports.object({
  type: external_exports.literal("color"),
  // all these color spaces are defined by design tokens specification
  colorSpace: external_exports.union([
    external_exports.literal("hex"),
    external_exports.literal("srgb"),
    external_exports.literal("p3"),
    external_exports.literal("srgb-linear"),
    external_exports.literal("hsl"),
    external_exports.literal("hwb"),
    external_exports.literal("lab"),
    external_exports.literal("lch"),
    external_exports.literal("oklab"),
    external_exports.literal("oklch"),
    external_exports.literal("a98rgb"),
    external_exports.literal("prophoto"),
    external_exports.literal("rec2020"),
    external_exports.literal("xyz-d65"),
    external_exports.literal("xyz-d50")
  ]),
  components: external_exports.tuple([external_exports.number(), external_exports.number(), external_exports.number()]),
  alpha: external_exports.union([external_exports.number(), external_exports.lazy(() => varValue)]),
  hidden: external_exports.boolean().optional()
});
var functionValue = external_exports.object({
  type: external_exports.literal("function"),
  name: external_exports.string(),
  args: external_exports.lazy(() => styleValue),
  hidden: external_exports.boolean().optional()
});
var imageValue = external_exports.object({
  type: external_exports.literal("image"),
  value: external_exports.union([
    external_exports.object({ type: external_exports.literal("asset"), value: external_exports.string() }),
    // url is not stored in db and only used by css-engine transformValue
    // to prepare image value for rendering
    external_exports.object({ type: external_exports.literal("url"), url: external_exports.string() })
  ]),
  // For the builder we want to be able to hide images
  hidden: external_exports.boolean().optional()
});
var guaranteedInvalidValue = external_exports.object({
  type: external_exports.literal("guaranteedInvalid"),
  hidden: external_exports.boolean().optional()
});
var invalidValue = external_exports.object({
  type: external_exports.literal("invalid"),
  value: external_exports.string(),
  hidden: external_exports.boolean().optional()
});
var unsetValue = external_exports.object({
  type: external_exports.literal("unset"),
  value: external_exports.literal(""),
  hidden: external_exports.boolean().optional()
});
var varFallback = external_exports.union([
  unparsedValue,
  keywordValue,
  unitValue,
  colorValue,
  rgbValue
]);
var varValue = external_exports.object({
  type: external_exports.literal("var"),
  value: external_exports.string(),
  fallback: varFallback.optional(),
  hidden: external_exports.boolean().optional()
});
var tupleValueItem = external_exports.union([
  unitValue,
  keywordValue,
  unparsedValue,
  imageValue,
  colorValue,
  rgbValue,
  functionValue,
  varValue
]);
var tupleValue = external_exports.object({
  type: external_exports.literal("tuple"),
  value: external_exports.array(tupleValueItem),
  hidden: external_exports.boolean().optional()
});
var shadowValue = external_exports.object({
  type: external_exports.literal("shadow"),
  hidden: external_exports.boolean().optional(),
  position: external_exports.union([external_exports.literal("inset"), external_exports.literal("outset")]),
  offsetX: external_exports.union([unitValue, varValue]),
  offsetY: external_exports.union([unitValue, varValue]),
  blur: external_exports.union([unitValue, varValue]).optional(),
  spread: external_exports.union([unitValue, varValue]).optional(),
  color: external_exports.union([colorValue, rgbValue, keywordValue, varValue]).optional()
});
var layerValueItem = external_exports.union([
  unitValue,
  keywordValue,
  unparsedValue,
  imageValue,
  tupleValue,
  shadowValue,
  colorValue,
  rgbValue,
  invalidValue,
  functionValue,
  varValue
]);
var layersValue = external_exports.object({
  type: external_exports.literal("layers"),
  value: external_exports.array(layerValueItem),
  hidden: external_exports.boolean().optional()
});
var styleValue = external_exports.union([
  imageValue,
  layersValue,
  unitValue,
  keywordValue,
  fontFamilyValue,
  colorValue,
  rgbValue,
  unparsedValue,
  tupleValue,
  functionValue,
  guaranteedInvalidValue,
  invalidValue,
  unsetValue,
  varValue,
  shadowValue
]);
ColorSpace.register(srgb_default);
ColorSpace.register(srgb_linear_default);
ColorSpace.register(hsl_default);
ColorSpace.register(hwb_default);
ColorSpace.register(lab_default);
ColorSpace.register(lch_default);
ColorSpace.register(oklab_default);
ColorSpace.register(oklch_default);
ColorSpace.register(p3_default);
ColorSpace.register(a98rgb_default);
ColorSpace.register(prophoto_default);
ColorSpace.register(rec2020_default);
ColorSpace.register(xyz_d65_default);
ColorSpace.register(xyz_d50_default);
ColorSpace.registry["display-p3"] = p3_default;
ColorSpace.registry["a98-rgb"] = a98rgb_default;
ColorSpace.registry["prophoto-rgb"] = prophoto_default;
var srgbColor = (r, g2, b4, alpha = 1) => ({
  space: srgb_default,
  coords: [r, g2, b4],
  alpha
});
var transparentColor = srgbColor(0, 0, 0, 0);
var whiteColor = srgbColor(1, 1, 1, 1);

// node_modules/@webstudio-is/sdk/lib/index.js
var import_warn_once = __toESM(require_warn_once());

// node_modules/@webstudio-is/icons/lib/__generated__/svg.js
var AddTemplateInstanceIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M4.5 2H3.333A1.333 1.333 0 0 0 2 3.333V4.5M14 12.667c0 .021 0 .042-.002.063M11.5 14h1.167a1.333 1.333 0 0 0 1.331-1.27m0 0V11.5M2 11.5v1.167A1.333 1.333 0 0 0 3.333 14H4.5M7 14h2M2 7v2M8.461 4.77H14M11.23 2v5.538"/></svg>`;
var ContentBlockIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M8 2H3.333A1.333 1.333 0 0 0 2 3.333v9.334A1.333 1.333 0 0 0 3.333 14h9.334A1.334 1.334 0 0 0 14 12.667V8"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M12.25 1.75a1.414 1.414 0 1 1 2 2L8.24 9.76a1.333 1.333 0 0 1-.568.336l-1.916.56a.334.334 0 0 1-.413-.413l.56-1.916c.063-.214.179-.41.337-.568L12.25 1.75Z"/></svg>`;
var ListViewIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path fill="currentColor" fill-rule="evenodd" d="M3.333 2.5a.833.833 0 0 0-.833.833v9.334c0 .46.373.833.833.833h9.334c.46 0 .833-.373.833-.833V3.333a.833.833 0 0 0-.833-.833H3.333ZM1.5 3.333c0-1.012.82-1.833 1.833-1.833h9.334c1.012 0 1.833.82 1.833 1.833v9.334c0 1.012-.82 1.833-1.833 1.833H3.333A1.833 1.833 0 0 1 1.5 12.667V3.333Z" clip-rule="evenodd"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M14 6H2M14 10H2"/></svg>`;
var PaintBrushIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="m6.04 7.933 5.38-5.373a1.9 1.9 0 1 1 2.687 2.687l-5.374 5.386M4.713 9.96c-1.106 0-2 .9-2 2.013 0 .887-1.666 1.014-1.333 1.347.72.733 1.66 1.347 2.667 1.347 1.466 0 2.666-1.2 2.666-2.694a2.007 2.007 0 0 0-2-2.013Z"/></svg>`;
var SettingsIcon = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 16" width="100%" height="100%" style="display: block;"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" d="M9.32 6H1.932M14 10.5H6.5"/><rect width="4" height="4" x="1.932" y="8.534" stroke="currentColor" rx="2"/><rect width="4" height="4" x="10.068" y="4" stroke="currentColor" rx="2"/></svg>`;

// node_modules/change-case/dist/index.js
var SPLIT_LOWER_UPPER_RE = new RegExp("([\\p{Ll}\\d])(\\p{Lu})", "gu");
var SPLIT_UPPER_UPPER_RE = new RegExp("(\\p{Lu})([\\p{Lu}][\\p{Ll}])", "gu");
var SPLIT_SEPARATE_NUMBER_RE = new RegExp("(\\d)\\p{Ll}|(\\p{L})\\d", "u");
var DEFAULT_STRIP_REGEXP = /[^\p{L}\d]+/giu;
var SPLIT_REPLACE_VALUE = "$1\0$2";
var DEFAULT_PREFIX_SUFFIX_CHARACTERS = "";
function split(value) {
  let result = value.trim();
  result = result.replace(SPLIT_LOWER_UPPER_RE, SPLIT_REPLACE_VALUE).replace(SPLIT_UPPER_UPPER_RE, SPLIT_REPLACE_VALUE);
  result = result.replace(DEFAULT_STRIP_REGEXP, "\0");
  let start = 0;
  let end = result.length;
  while (result.charAt(start) === "\0")
    start++;
  if (start === end)
    return [];
  while (result.charAt(end - 1) === "\0")
    end--;
  return result.slice(start, end).split(/\0/g);
}
function splitSeparateNumbers(value) {
  const words = split(value);
  for (let i2 = 0; i2 < words.length; i2++) {
    const word = words[i2];
    const match = SPLIT_SEPARATE_NUMBER_RE.exec(word);
    if (match) {
      const offset = match.index + (match[1] ?? match[2]).length;
      words.splice(i2, 1, word.slice(0, offset), word.slice(offset));
    }
  }
  return words;
}
function noCase(input2, options) {
  const [prefix, words, suffix] = splitPrefixSuffix(input2, options);
  return prefix + words.map(lowerFactory(options == null ? void 0 : options.locale)).join((options == null ? void 0 : options.delimiter) ?? " ") + suffix;
}
function pascalCase(input2, options) {
  const [prefix, words, suffix] = splitPrefixSuffix(input2, options);
  const lower = lowerFactory(options == null ? void 0 : options.locale);
  const upper = upperFactory(options == null ? void 0 : options.locale);
  const transform = (options == null ? void 0 : options.mergeAmbiguousCharacters) ? capitalCaseTransformFactory(lower, upper) : pascalCaseTransformFactory(lower, upper);
  return prefix + words.map(transform).join((options == null ? void 0 : options.delimiter) ?? "") + suffix;
}
function kebabCase(input2, options) {
  return noCase(input2, { delimiter: "-", ...options });
}
function lowerFactory(locale) {
  return locale === false ? (input2) => input2.toLowerCase() : (input2) => input2.toLocaleLowerCase(locale);
}
function upperFactory(locale) {
  return locale === false ? (input2) => input2.toUpperCase() : (input2) => input2.toLocaleUpperCase(locale);
}
function capitalCaseTransformFactory(lower, upper) {
  return (word) => `${upper(word[0])}${lower(word.slice(1))}`;
}
function pascalCaseTransformFactory(lower, upper) {
  return (word, index) => {
    const char0 = word[0];
    const initial = index > 0 && char0 >= "0" && char0 <= "9" ? "_" + char0 : upper(char0);
    return initial + lower(word.slice(1));
  };
}
function splitPrefixSuffix(input2, options = {}) {
  const splitFn = options.split ?? (options.separateNumbers ? splitSeparateNumbers : split);
  const prefixCharacters = options.prefixCharacters ?? DEFAULT_PREFIX_SUFFIX_CHARACTERS;
  const suffixCharacters = options.suffixCharacters ?? DEFAULT_PREFIX_SUFFIX_CHARACTERS;
  let prefixIndex = 0;
  let suffixIndex = input2.length;
  while (prefixIndex < input2.length) {
    const char = input2.charAt(prefixIndex);
    if (!prefixCharacters.includes(char))
      break;
    prefixIndex++;
  }
  while (suffixIndex > prefixIndex) {
    const index = suffixIndex - 1;
    const char = input2.charAt(index);
    if (!suffixCharacters.includes(char))
      break;
    suffixIndex = index;
  }
  return [
    input2.slice(0, prefixIndex),
    splitFn(input2.slice(prefixIndex, suffixIndex)),
    input2.slice(suffixIndex)
  ];
}

// node_modules/reserved-identifiers/index.js
var identifiers = [
  // Keywords
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "function",
  "if",
  "import",
  "in",
  "instanceof",
  "new",
  "null",
  "return",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
  // Future reserved keywords (strict mode)
  "implements",
  "interface",
  "let",
  "package",
  "private",
  "protected",
  "public",
  "static",
  // Not keywords, but still restricted
  "arguments",
  "eval"
];
var globalProperties = [
  "globalThis",
  "Infinity",
  "NaN",
  "undefined"
];
function reservedIdentifiers({ includeGlobalProperties = false } = {}) {
  return /* @__PURE__ */ new Set([
    ...identifiers,
    ...includeGlobalProperties ? globalProperties : []
  ]);
}

// node_modules/nanoid/url-alphabet/index.js
var urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

// node_modules/nanoid/index.browser.js
var nanoid = (size = 21) => {
  let id = "";
  let bytes = crypto.getRandomValues(new Uint8Array(size |= 0));
  while (size--) {
    id += urlAlphabet[bytes[size] & 63];
  }
  return id;
};

// node_modules/@webstudio-is/sdk/lib/index.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var assetResourceLimits = {
  ...contentEngineLimits,
  restMutationRequestBytes: 64 * 1024,
  assetFilenameCharacters: 512,
  assetDescriptionCharacters: 4096,
  assetFolderNameCharacters: 256,
  assetIdentifierCharacters: 256,
  apiDescriptionBytes: 512 * 1024
};
var normalizeAssetFolderName = (name) => name.trim().toLowerCase();
var getAssetFolderSiblingKey = (parentId, name) => JSON.stringify([parentId ?? null, normalizeAssetFolderName(name)]);
var traverseAssetFolderAncestors = (folders, folderId2) => {
  const lineage = [];
  const positions = /* @__PURE__ */ new Map();
  let currentId = folderId2;
  while (currentId !== void 0) {
    const position = positions.get(currentId);
    if (position !== void 0) {
      return {
        path: lineage.toReversed(),
        cycleIds: lineage.slice(position).map(({ id }) => id)
      };
    }
    const folder2 = folders.get(currentId);
    if (folder2 === void 0) {
      break;
    }
    positions.set(currentId, lineage.length);
    lineage.push(folder2);
    currentId = folder2.parentId;
  }
  return { path: lineage.toReversed(), cycleIds: [] };
};
var createAssetFolderHierarchy = (folders) => {
  const childrenByParentId = /* @__PURE__ */ new Map();
  const traversalByFolderId = /* @__PURE__ */ new Map();
  for (const folder2 of folders.values()) {
    const children = childrenByParentId.get(folder2.parentId) ?? [];
    children.push(folder2);
    childrenByParentId.set(folder2.parentId, children);
  }
  const getTraversal = (folderId2) => {
    const cached = traversalByFolderId.get(folderId2);
    if (cached !== void 0) {
      return cached;
    }
    const traversal = traverseAssetFolderAncestors(folders, folderId2);
    traversalByFolderId.set(folderId2, traversal);
    return traversal;
  };
  const getChildren = (parentId) => childrenByParentId.get(parentId) ?? [];
  const resolveFolderId = (folderId2) => folderId2 !== void 0 && folders.has(folderId2) ? folderId2 : void 0;
  const getDescendantIds = (folderId2) => {
    const descendants = /* @__PURE__ */ new Set();
    const pending = [folderId2];
    while (pending.length > 0) {
      for (const child of getChildren(pending.pop())) {
        if (descendants.has(child.id) === false) {
          descendants.add(child.id);
          pending.push(child.id);
        }
      }
    }
    return descendants;
  };
  const getSubtreeIds = (folderId2) => getDescendantIds(folderId2).add(folderId2);
  const sortByDepth = (items) => Array.from(items).toSorted(
    (left, right) => getTraversal(left.id).path.length - getTraversal(right.id).path.length
  );
  return {
    getChildren,
    getDescendantIds,
    getSubtreeIds,
    resolveFolderId,
    getPath: (folderId2) => folderId2 === void 0 ? [] : getTraversal(folderId2).path,
    getCycleIds: (folderId2) => getTraversal(folderId2).cycleIds,
    hasCycle: (folderId2) => getTraversal(folderId2).cycleIds.length > 0,
    sortByDepth,
    getAggregateAssetSizes: (assets2) => {
      const sizes = /* @__PURE__ */ new Map();
      for (const asset2 of assets2) {
        const folderId2 = resolveFolderId(asset2.folderId);
        if (folderId2 !== void 0) {
          sizes.set(folderId2, (sizes.get(folderId2) ?? 0) + asset2.size);
        }
      }
      for (const folder2 of sortByDepth(folders.values()).reverse()) {
        if (folder2.parentId !== void 0) {
          sizes.set(
            folder2.parentId,
            (sizes.get(folder2.parentId) ?? 0) + (sizes.get(folder2.id) ?? 0)
          );
        }
      }
      return sizes;
    },
    findByName: ({
      name,
      parentId,
      excludeIds = /* @__PURE__ */ new Set()
    }) => {
      const siblingKey = getAssetFolderSiblingKey(parentId, name);
      for (const folder2 of folders.values()) {
        if (excludeIds.has(folder2.id) === false && getAssetFolderSiblingKey(folder2.parentId, folder2.name) === siblingKey) {
          return folder2;
        }
      }
    }
  };
};
var assetFolderId = external_exports.string().min(1).max(assetResourceLimits.assetIdentifierCharacters);
var assetFolderName = external_exports.string().trim().min(1, "Folder name can't be empty").max(assetResourceLimits.assetFolderNameCharacters);
var assetFolderIssue = {
  idMismatch: "Folder id must match its record key",
  selfParent: "Folder can't be its own parent",
  parentMissing: "Parent folder must exist",
  duplicateName: "Folder name must be unique within its parent",
  projectMismatch: "All folders must belong to the same project",
  cycle: "Folders can't contain cycles"
};
var assetFolder = external_exports.object({
  id: assetFolderId,
  projectId: external_exports.string().min(1),
  name: assetFolderName,
  parentId: assetFolderId.optional(),
  createdAt: external_exports.string()
});
var assetFolders = external_exports.map(assetFolderId, assetFolder).superRefine((folders, context) => {
  const siblingKeys = /* @__PURE__ */ new Set();
  const projectIds = /* @__PURE__ */ new Set();
  for (const [folderId2, folder2] of folders) {
    projectIds.add(folder2.projectId);
    if (folder2.id !== folderId2) {
      context.addIssue({
        code: "custom",
        path: [folderId2, "id"],
        message: assetFolderIssue.idMismatch,
        params: { assetFolderIssue: "idMismatch" }
      });
    }
    if (folder2.parentId === folder2.id) {
      context.addIssue({
        code: "custom",
        path: [folderId2, "parentId"],
        message: assetFolderIssue.selfParent,
        params: { assetFolderIssue: "selfParent" }
      });
    } else if (folder2.parentId !== void 0 && folders.has(folder2.parentId) === false) {
      context.addIssue({
        code: "custom",
        path: [folderId2, "parentId"],
        message: assetFolderIssue.parentMissing,
        params: { assetFolderIssue: "parentMissing" }
      });
    }
    const siblingKey = getAssetFolderSiblingKey(folder2.parentId, folder2.name);
    if (siblingKeys.has(siblingKey)) {
      context.addIssue({
        code: "custom",
        path: [folderId2, "name"],
        message: assetFolderIssue.duplicateName,
        params: { assetFolderIssue: "duplicateName" }
      });
    }
    siblingKeys.add(siblingKey);
  }
  if (projectIds.size > 1) {
    context.addIssue({
      code: "custom",
      message: assetFolderIssue.projectMismatch,
      params: { assetFolderIssue: "projectMismatch" }
    });
  }
  const hierarchy = createAssetFolderHierarchy(folders);
  for (const folderId2 of folders.keys()) {
    if (hierarchy.hasCycle(folderId2)) {
      context.addIssue({
        code: "custom",
        path: [folderId2, "parentId"],
        message: assetFolderIssue.cycle,
        params: { assetFolderIssue: "cycle" }
      });
    }
  }
});
var assetId = external_exports.string();
var baseAsset = {
  id: assetId,
  projectId: external_exports.string(),
  size: external_exports.number(),
  name: external_exports.string(),
  filename: external_exports.string().optional(),
  description: external_exports.union([external_exports.string().optional(), external_exports.null()]),
  folderId: assetFolderId.optional(),
  createdAt: external_exports.string(),
  updatedAt: external_exports.string().optional()
};
var assetType = external_exports.enum(["font", "image", "video", "file"]);
var fontAsset = external_exports.object({
  ...baseAsset,
  format: fontFormat,
  meta: fontMeta,
  type: external_exports.literal(assetType.enum.font)
});
var imageMeta = external_exports.object({
  width: external_exports.number(),
  height: external_exports.number()
});
var videoMeta = external_exports.object({
  width: external_exports.number(),
  height: external_exports.number()
});
var assetMetaUpdate = external_exports.union([
  fontMetaUpdate,
  imageMeta.partial().strict(),
  external_exports.object({}).strict()
]);
var imageAsset = external_exports.object({
  ...baseAsset,
  format: external_exports.string(),
  meta: imageMeta,
  type: external_exports.literal(assetType.enum.image)
});
var videoAsset = external_exports.object({
  ...baseAsset,
  format: external_exports.string(),
  meta: videoMeta,
  type: external_exports.literal(assetType.enum.video)
});
var fileAsset = external_exports.object({
  ...baseAsset,
  format: external_exports.string().refine(
    (format) => FONT_FORMATS.has(format) === false,
    "Font formats must use font asset type"
  ),
  meta: external_exports.object({}),
  type: external_exports.literal(assetType.enum.file)
});
var asset = external_exports.union([fontAsset, imageAsset, videoAsset, fileAsset]);
var assetMetaSchemas = {
  image: imageMeta,
  video: videoMeta,
  file: external_exports.object({})
};
var mergeAssetMeta = (type2, current, override) => {
  if (type2 === "font") {
    const result2 = fontMeta.safeParse(current);
    if (result2.success === false) {
      return;
    }
    return mergeFontMeta(result2.data, override);
  }
  const merged = { ...current, ...override };
  const result = assetMetaSchemas[type2].safeParse(merged);
  if (result.success === false || Object.keys(result.data).length !== Object.keys(merged).length) {
    return;
  }
  return result.data;
};
var assets = external_exports.map(assetId, asset);
var assetQueryLiteral = (value) => external_exports.strictObject({ type: external_exports.literal("literal"), value });
var assetQueryExpression = external_exports.string().refine(isQueryExpression, "Asset query expression is invalid");
var assetQueryFilterValueExpression = external_exports.union([
  assetQueryExpression,
  assetQueryLiteral(external_exports.json())
]);
var assetQueryWhereExpression = createQueryWhereSchema(
  external_exports.strictObject({
    field: assetQueryFieldPath.describe(
      'Indexed file field path, for example ["extension"] or ["properties", "slug"].'
    ),
    operator: external_exports.enum(assetQueryOperators),
    value: assetQueryFilterValueExpression.describe(
      'A Webstudio expression, or { type: "literal", value: <JSON value> } for fixed data.'
    )
  }),
  {
    maximumChildren: assetResourceLimits.filterCount,
    maximumConditions: assetResourceLimits.filterCount,
    maximumDepth: assetResourceLimits.filterDepth,
    maximumConditionsMessage: "Asset query exceeds the filter limit",
    maximumDepthMessage: "Asset query exceeds the filter nesting limit"
  }
);
var assetQueryLimitExpression = external_exports.union([
  assetQueryExpression,
  assetQueryLiteral(
    external_exports.number().int().nonnegative().max(assetResourceLimits.resultCount)
  )
]);
var assetQueryOffsetExpression = external_exports.union([
  assetQueryExpression,
  assetQueryLiteral(
    external_exports.number().int().nonnegative().max(assetResourceLimits.candidateDocuments)
  )
]);
var assetQueryResourceConfigurationInput = external_exports.strictObject({
  result: assetQueryResultMode.default("many"),
  where: assetQueryWhereExpression.describe(
    "A boolean filter tree. Use { all: [...] } for AND and { any: [...] } for OR; leaves contain field, operator, and value."
  ).default({ all: [] }),
  sort: external_exports.array(assetQuerySort).max(assetResourceLimits.sortCount).default([]),
  limit: assetQueryLimitExpression.describe(
    'A Webstudio expression, or { type: "literal", value: number } for a fixed result limit.'
  ).default(String(assetResourceLimits.defaultResultCount)),
  offset: assetQueryOffsetExpression.describe(
    'A Webstudio expression, or { type: "literal", value: number } for a fixed result offset.'
  ).default("0"),
  output: assetResourceOutputSelection.default(
    defaultAssetResourceOutputSelection
  ),
  content: assetResourceContentOptions.default({ mode: "none" })
});
var assetQueryResourceConfigurationPatchInput = external_exports.strictObject({
  result: assetQueryResourceConfigurationInput.shape.result.removeDefault().optional(),
  where: assetQueryResourceConfigurationInput.shape.where.removeDefault().optional(),
  sort: assetQueryResourceConfigurationInput.shape.sort.removeDefault().optional(),
  limit: assetQueryResourceConfigurationInput.shape.limit.removeDefault().optional(),
  offset: assetQueryResourceConfigurationInput.shape.offset.removeDefault().optional(),
  output: assetQueryResourceConfigurationInput.shape.output.removeDefault().optional(),
  content: assetQueryResourceConfigurationInput.shape.content.removeDefault().optional()
});
var responseHeaderDefinitions = [
  {
    name: "Content-Security-Policy",
    defaultValue: "frame-ancestors 'self'"
  },
  { name: "X-Frame-Options", defaultValue: "SAMEORIGIN" },
  {
    name: "Referrer-Policy",
    defaultValue: "strict-origin-when-cross-origin"
  }
];
var platformHeaderNames = /* @__PURE__ */ new Set([
  "x-powered-by",
  "x-content-type-options",
  "strict-transport-security"
]);
var forbiddenCustomResponseHeaderNames = [
  "cookie",
  "cookie2",
  "set-cookie",
  "set-cookie2",
  "connection",
  "keep-alive",
  "proxy-connection",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "http2-settings",
  "content-length",
  "content-encoding",
  "content-range",
  "proxy-authenticate",
  "proxy-authentication-info"
];
var forbiddenCustomHeaderNames = new Set(
  forbiddenCustomResponseHeaderNames
);
var getResponseHeaderDefinition = (name) => responseHeaderDefinitions.find(
  (header2) => header2.name.toLowerCase() === name.toLowerCase()
);
var customResponseHeader = external_exports.object({
  // Omitted route is the site-wide setting used by existing projects.
  route: external_exports.string().max(2048).refine(
    (route) => validatePathnamePattern(route) === void 0,
    "Invalid route"
  ).optional(),
  name: external_exports.string().max(256, "Header name must be at most 256 characters").regex(/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/, "Enter a valid HTTP header name").refine(
    (name) => !platformHeaderNames.has(name.toLowerCase()),
    "This header is managed by Webstudio Cloud"
  ).refine(
    (name) => !forbiddenCustomHeaderNames.has(name.toLowerCase()),
    "This response header cannot be customized"
  ),
  value: external_exports.string().min(1, "Header value cannot be empty").max(8192, "Header value must be at most 8192 characters").regex(
    /^[\t\x20-\x7e\x80-\xff]*$(?![\s\S])/,
    "Header values cannot contain newlines, control characters, or Unicode outside Latin-1"
  ).refine((value) => value.trim().length > 0, "Header value cannot be empty")
});
var customResponseHeaders = external_exports.array(customResponseHeader).max(100, "At most 100 response header rules are supported").superRefine((headers, context) => {
  var _a8;
  const names = /* @__PURE__ */ new Set();
  let size = 0;
  for (const [index, header2] of headers.entries()) {
    const name = `${header2.route ?? "/*"}\0${header2.name.toLowerCase()}`;
    if (names.has(name)) {
      context.addIssue({
        code: "custom",
        path: [index, "name"],
        message: "This header is already configured for this route"
      });
    }
    names.add(name);
    size += (((_a8 = header2.route) == null ? void 0 : _a8.length) ?? 0) + header2.name.length + header2.value.length + 4;
  }
  if (size > 16384) {
    context.addIssue({
      code: "custom",
      message: "Response headers must total at most 16 KB"
    });
  }
});
var customResponseHeaderKey = ({
  route,
  name
}) => `${route ?? "/*"}\0${name.toLowerCase()}`;
var editCustomResponseHeaders = (headers, key, next) => {
  const updated = headers.filter(
    (header2) => customResponseHeaderKey(header2) !== key
  );
  if (next !== void 0) {
    updated.push(next);
  }
  return customResponseHeaders.parse(updated);
};
var hasCustomResponseHeaders = (headers = []) => headers.some(({ route, name, value }) => {
  const definition = getResponseHeaderDefinition(name);
  return route !== void 0 && route !== "/*" || definition === void 0 || value.trim() !== definition.defaultValue;
});
var MIN_TITLE_LENGTH = 2;
var pageId = external_exports.string();
var folderId = external_exports.string();
var folderName = external_exports.string().refine((value) => value.trim() !== "", "Can't be empty");
var slug = external_exports.string().refine(
  (path) => /^[-a-z0-9]*$/.test(path),
  "Only a-z, 0-9 and - are allowed"
);
var folder = external_exports.object({
  id: folderId,
  name: folderName,
  slug,
  children: external_exports.array(external_exports.union([folderId, pageId]))
});
var pageName = external_exports.string().refine((value) => value.trim() !== "", "Can't be empty");
var pageTitle = external_exports.string().refine(
  (val) => val.length >= MIN_TITLE_LENGTH,
  `Minimum ${MIN_TITLE_LENGTH} characters required`
);
var documentTypes = ["html", "xml", "text"];
var basicAuthFields = {
  login: external_exports.string(),
  password: external_exports.string()
};
var validateBasicAuthFields = ({
  login,
  password
}, context) => {
  for (const issue of validateBasicAuth({ login, password }).issues ?? []) {
    context.addIssue({
      code: external_exports.ZodIssueCode.custom,
      path: issue.path,
      message: issue.message
    });
  }
};
var pageBasicAuth = external_exports.object({
  method: external_exports.literal("basic"),
  ...basicAuthFields
}).superRefine(validateBasicAuthFields);
var legacyPageBasicAuth = external_exports.object({
  type: external_exports.literal("basic"),
  ...basicAuthFields
}).superRefine(validateBasicAuthFields).transform(({ login, password }) => ({
  method: "basic",
  login,
  password
}));
var pageAuth = external_exports.union([pageBasicAuth, legacyPageBasicAuth]);
var commonPageFields = {
  id: pageId,
  name: pageName,
  title: pageTitle,
  history: external_exports.optional(external_exports.array(external_exports.string())),
  rootInstanceId: external_exports.string(),
  systemDataSourceId: external_exports.string().optional(),
  meta: external_exports.object({
    description: external_exports.string().optional(),
    title: external_exports.string().optional(),
    excludePageFromSearch: external_exports.string().optional(),
    language: external_exports.string().optional(),
    socialImageAssetId: external_exports.string().optional(),
    socialImageUrl: external_exports.string().optional(),
    status: external_exports.string().optional(),
    redirect: external_exports.string().optional(),
    documentType: external_exports.optional(external_exports.enum(documentTypes)),
    content: external_exports.string().optional(),
    auth: pageAuth.optional(),
    custom: external_exports.array(
      external_exports.object({
        property: external_exports.string(),
        content: external_exports.string()
      })
    ).optional()
  }),
  marketplace: external_exports.optional(
    external_exports.object({
      include: external_exports.optional(external_exports.boolean()),
      category: external_exports.optional(external_exports.string()),
      thumbnailAssetId: external_exports.optional(external_exports.string())
    })
  )
};
var homePagePath = external_exports.string().refine((path) => path === "", "Home page path must be empty");
var defaultPagePath = external_exports.string().refine((path) => path !== "", "Can't be empty").refine((path) => path !== "/", "Can't be just a /").refine((path) => path.endsWith("/") === false, "Can't end with a /").refine((path) => path.includes("//") === false, "Can't contain repeating /").refine(
  (path) => /^[-_a-z0-9*:?\\/.]*$/.test(path),
  "Only a-z, 0-9, -, _, /, :, ?, . and * are allowed"
).refine(
  // We use /s for our system stuff like /s/css or /s/uploads
  (path) => path !== "/s" && path.startsWith("/s/") === false,
  "/s prefix is reserved for the system"
).refine(
  // Remix serves build artefacts like JS bundles from /build
  // And we cannot customize it due to bug in Remix: https://github.com/remix-run/remix/issues/2933
  (path) => path !== "/build" && path.startsWith("/build/") === false,
  "/build prefix is reserved for the system"
).refine((path) => path.length <= 255, "Path can't exceed 255 characters");
var redirectSourcePath = external_exports.string().refine((path) => path !== "", "Can't be empty").refine((path) => path !== "/", "Can't be just a /").refine(
  (path) => path.startsWith("/") && path.startsWith("//") === false,
  "Must start with a /"
).refine((path) => {
  if (/[\\\u0000-\u001f\u007f]/.test(path)) {
    return false;
  }
  try {
    new URL(path, "https://example.com");
    return true;
  } catch {
    return false;
  }
}, "Must be a valid URL path").refine(
  (path) => path !== "/s" && path.startsWith("/s/") === false,
  "/s prefix is reserved for the system"
).refine(
  (path) => path !== "/build" && path.startsWith("/build/") === false,
  "/build prefix is reserved for the system"
);
var pagePath = defaultPagePath.refine(
  (path) => path === "" || path.startsWith("/"),
  "Must start with a / or a full URL e.g. https://website.org"
);
var page = external_exports.object({
  ...commonPageFields,
  path: external_exports.union([homePagePath, pagePath]),
  isDraft: external_exports.boolean().optional()
});
var pageTemplate = external_exports.object({
  id: pageId,
  name: pageName,
  title: pageTitle,
  rootInstanceId: external_exports.string(),
  systemDataSourceId: external_exports.string().optional(),
  meta: commonPageFields.meta
});
var projectMeta = external_exports.object({
  // All fields are optional to ensure consistency and allow for the addition of new fields without requiring migration
  siteName: external_exports.string().optional(),
  contactEmail: external_exports.string().optional(),
  emailSender: external_exports.string().optional(),
  faviconAssetId: external_exports.string().optional(),
  code: external_exports.string().optional(),
  agentInstructions: external_exports.string().optional(),
  auth: external_exports.string().optional(),
  customHeaders: customResponseHeaders.optional().describe(
    "Response header rules. Optional route patterns use Authentication syntax; '/*' applies site-wide. Missing CSP, X-Frame-Options, and Referrer-Policy receive dispatcher defaults. X-Powered-By, X-Content-Type-Options, and Strict-Transport-Security are managed by Webstudio Cloud."
  )
});
var projectNewRedirectPath = external_exports.string().min(1, "Path is required").refine((data) => {
  try {
    new URL(data, "http://url.com");
    return true;
  } catch {
    return false;
  }
}, "Must be a valid URL");
var pageRedirect = external_exports.object({
  old: redirectSourcePath,
  new: projectNewRedirectPath,
  status: external_exports.enum(["301", "302"]).optional()
});
var compilerSettings = external_exports.object({
  // All fields are optional to ensure consistency and allow for the addition of new fields without requiring migration
  atomicStyles: external_exports.boolean().optional()
});
var isPageDraft = (page2) => page2.isDraft === true;
var getPageDraftabilityError = ({
  pageId: pageId2,
  pagePath: pagePath2,
  homePageId
}) => {
  if (pageId2 === homePageId) {
    return "Home page can't be draft";
  }
  if (pagePath2 === "/*") {
    return "Catch-all 404 page can't be draft";
  }
};
var pages = external_exports.object({
  meta: projectMeta.optional(),
  compiler: compilerSettings.optional(),
  redirects: external_exports.array(pageRedirect).optional(),
  homePageId: pageId,
  rootFolderId: folderId,
  pages: external_exports.map(pageId, page),
  pageTemplates: external_exports.map(pageId, pageTemplate).optional(),
  folders: external_exports.map(folderId, folder).refine((folders) => folders.size > 0, "Folders can't be empty")
}).superRefine((pages2, context) => {
  const homePage = pages2.pages.get(pages2.homePageId);
  const rootFolder = pages2.folders.get(pages2.rootFolderId);
  const folderIndexPageIds = /* @__PURE__ */ new Set();
  for (const [folderId2, folder2] of pages2.folders) {
    if (folderId2 === pages2.rootFolderId) {
      continue;
    }
    for (const childId of folder2.children) {
      if (pages2.pages.has(childId)) {
        folderIndexPageIds.add(childId);
      }
    }
  }
  if (homePage === void 0) {
    context.addIssue({
      code: external_exports.ZodIssueCode.custom,
      path: ["homePageId"],
      message: "Home page must reference an existing page"
    });
  }
  if (rootFolder === void 0) {
    context.addIssue({
      code: external_exports.ZodIssueCode.custom,
      path: ["rootFolderId"],
      message: "Root folder must reference an existing folder"
    });
  }
  if (homePage !== void 0 && homePage.path !== "") {
    context.addIssue({
      code: external_exports.ZodIssueCode.custom,
      path: ["pages", pages2.homePageId, "path"],
      message: "Home page path must be empty"
    });
  }
  for (const [pageId2, page2] of pages2.pages) {
    if (page2.id !== pageId2) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["pages", pageId2, "id"],
        message: "Page id must match its record key"
      });
    }
    if (pageId2 !== pages2.homePageId && page2.path === "" && folderIndexPageIds.has(pageId2) === false) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["pages", pageId2, "path"],
        message: "Page path can't be empty"
      });
    }
    const draftabilityError = getPageDraftabilityError({
      pageId: pageId2,
      pagePath: page2.path,
      homePageId: pages2.homePageId
    });
    if (isPageDraft(page2) && draftabilityError !== void 0) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["pages", pageId2, "isDraft"],
        message: draftabilityError
      });
    }
  }
  for (const [templateId, template] of pages2.pageTemplates ?? []) {
    if (template.id !== templateId) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["pageTemplates", templateId, "id"],
        message: "Page template id must match its record key"
      });
    }
    if (pages2.pages.has(templateId)) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["pageTemplates", templateId, "id"],
        message: "Page template id must not match an existing page id"
      });
    }
  }
  for (const [folderId2, folder2] of pages2.folders) {
    if (folder2.id !== folderId2) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["folders", folderId2, "id"],
        message: "Folder id must match its record key"
      });
    }
    for (const [index, childId] of folder2.children.entries()) {
      if (pages2.pages.has(childId) === false && pages2.folders.has(childId) === false) {
        context.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["folders", folderId2, "children", index],
          message: "Folder child must reference an existing page or folder"
        });
      }
      if (childId === pages2.rootFolderId) {
        context.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["folders", folderId2, "children", index],
          message: "Root folder can't be nested"
        });
      }
    }
  }
  if (rootFolder !== void 0 && rootFolder.children[0] !== pages2.homePageId) {
    context.addIssue({
      code: external_exports.ZodIssueCode.custom,
      path: ["folders", pages2.rootFolderId, "children"],
      message: "Root folder must start with the home page"
    });
  }
  const childParents = /* @__PURE__ */ new Map();
  for (const [folderId2, folder2] of pages2.folders) {
    for (const [index, childId] of folder2.children.entries()) {
      const parentId = childParents.get(childId);
      if (parentId !== void 0) {
        context.addIssue({
          code: external_exports.ZodIssueCode.custom,
          path: ["folders", folderId2, "children", index],
          message: `Child is already registered in folder "${parentId}"`
        });
        continue;
      }
      childParents.set(childId, folderId2);
    }
  }
  const hasFolderCycle = (folderId2, path = /* @__PURE__ */ new Set()) => {
    if (path.has(folderId2)) {
      return true;
    }
    const folder2 = pages2.folders.get(folderId2);
    if (folder2 === void 0) {
      return false;
    }
    path.add(folderId2);
    for (const childId of folder2.children) {
      if (pages2.folders.has(childId) && hasFolderCycle(childId, path)) {
        return true;
      }
    }
    path.delete(folderId2);
    return false;
  };
  for (const folderId2 of pages2.folders.keys()) {
    if (hasFolderCycle(folderId2)) {
      context.addIssue({
        code: external_exports.ZodIssueCode.custom,
        path: ["folders", folderId2, "children"],
        message: "Folders can't contain cycles"
      });
    }
  }
});
var getSystemSearch = (searchParams) => {
  const grouped = /* @__PURE__ */ new Map();
  for (const [name, value] of searchParams) {
    const values = grouped.get(name) ?? [];
    values.push(value);
    grouped.set(name, values);
  }
  const search = Object.fromEntries(
    Array.from(grouped, ([name, values]) => [
      name,
      values.length === 1 ? values[0] : values
    ])
  );
  return { search };
};
var appendSystemSearch = (searchParams, search) => {
  for (const [name, value] of Object.entries(search)) {
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item !== void 0) {
        searchParams.append(name, item);
      }
    }
  }
};
var appendFormDataToSearchParams = (searchParams, formData, controlNames) => {
  for (const name of /* @__PURE__ */ new Set([...controlNames, ...formData.keys()])) {
    searchParams.delete(name);
  }
  for (const [name, value] of formData) {
    searchParams.append(name, typeof value === "string" ? value : value.name);
  }
};
var expressionBindingMode = external_exports.enum(["read", "readwrite"]).describe(
  'Use "readwrite" only for a direct path into a source that supports writes; use "read" for every other expression.'
);
var expressionBindingShape = {
  type: external_exports.literal("expression"),
  value: external_exports.string(),
  // Optional only for persisted bindings created before modes existed. New
  // bindings must always choose an explicit mode.
  mode: expressionBindingMode.optional()
};
var getExpressionBindingError = ({
  value,
  mode
}) => {
  if (mode === "readwrite" && parseDirectPathExpression(value) === void 0) {
    return "Read-write expressions must be a direct static path";
  }
};
var expressionBinding = external_exports.object(expressionBindingShape).superRefine((binding, context) => {
  const error = getExpressionBindingError(binding);
  if (error !== void 0) {
    context.addIssue({ code: "custom", path: ["value"], message: error });
  }
});
var textChildValue = external_exports.string();
var textChild = external_exports.object({
  type: external_exports.literal("text"),
  value: textChildValue,
  placeholder: external_exports.boolean().optional()
});
var instanceId = external_exports.string();
var instanceComponent = external_exports.string().min(1);
var instanceTag = external_exports.string().min(1, "Tag cannot be empty").describe(
  "Optional HTML tag override for component rendering. Omit for component defaults; never pass an empty string."
);
var instanceAttributes = external_exports.object({
  component: instanceComponent,
  tag: instanceTag.optional(),
  // Stable authoring identifier for contexts such as Content Block templates.
  // It is independent from the user-facing instance label.
  name: external_exports.string().min(1).optional(),
  // The component or tag provides the default instance name. Renaming stores
  // the user-defined name in label without changing the component identity.
  label: external_exports.string().optional()
});
var instanceCreateInput = instanceAttributes.partial({
  component: true
});
var instanceFilterInput = instanceAttributes.pick({
  component: true,
  tag: true
}).partial();
var idChild = external_exports.object({
  type: external_exports.literal("id"),
  value: instanceId
});
var expressionChild = expressionBinding;
var instanceChild = external_exports.union([idChild, textChild, expressionChild]);
var instance2 = external_exports.object({
  type: external_exports.literal("instance"),
  id: instanceId,
  component: instanceAttributes.shape.component,
  tag: instanceAttributes.shape.tag,
  name: instanceAttributes.shape.name,
  label: instanceAttributes.shape.label,
  children: external_exports.array(instanceChild)
});
var instances = external_exports.map(instanceId, instance2);
var dataSourceId = external_exports.string();
var numberDataSourceVariableValue = external_exports.object({
  type: external_exports.literal("number"),
  // initial value of variable store
  value: external_exports.number()
});
var stringDataSourceVariableValue = external_exports.object({
  type: external_exports.literal("string"),
  value: external_exports.string()
});
var booleanDataSourceVariableValue = external_exports.object({
  type: external_exports.literal("boolean"),
  value: external_exports.boolean()
});
var jsonDataSourceVariableValue = external_exports.object({
  type: external_exports.literal("json"),
  value: external_exports.unknown().optional()
}).transform((value) => ({ ...value, value: value.value ?? null }));
var dataSourceVariableValue = external_exports.union([
  numberDataSourceVariableValue,
  stringDataSourceVariableValue,
  booleanDataSourceVariableValue,
  jsonDataSourceVariableValue
]);
var dataSource = external_exports.union([
  external_exports.object({
    type: external_exports.literal("variable"),
    id: dataSourceId,
    // The instance should always be specified for variables,
    // however, there was a bug in the embed template
    // which produced variables without an instance
    // and these variables will fail validation
    // if we make it required
    scopeInstanceId: external_exports.string().optional(),
    name: external_exports.string(),
    value: dataSourceVariableValue
  }),
  external_exports.object({
    type: external_exports.literal("parameter"),
    id: dataSourceId,
    scopeInstanceId: external_exports.string().optional(),
    name: external_exports.string()
  }),
  external_exports.object({
    type: external_exports.literal("resource"),
    id: dataSourceId,
    scopeInstanceId: external_exports.string().optional(),
    name: external_exports.string(),
    resourceId: external_exports.string()
  })
]);
var dataSources = external_exports.map(dataSourceId, dataSource);
var resourceId = external_exports.string();
var method = external_exports.union([
  external_exports.literal("get"),
  external_exports.literal("post"),
  external_exports.literal("put"),
  external_exports.literal("delete")
]);
var bodyFormat = external_exports.enum(["auto", "json", "multipart"]);
var emailResourceSettings = external_exports.object({
  recipientMode: external_exports.enum(["project", "custom", "visitor"]).optional(),
  recipients: external_exports.string().optional(),
  visitorEmailField: external_exports.string().optional(),
  sender: external_exports.string().optional(),
  senderExpression: external_exports.string().optional(),
  recipientsExpression: external_exports.string().optional(),
  subject: external_exports.string().optional(),
  body: external_exports.string().optional(),
  confirmationSubject: external_exports.enum(["formSubject", "default"]).optional(),
  confirmationBody: external_exports.literal("default").optional(),
  includeAttachments: external_exports.boolean().optional()
});
var emailRequestSettings = external_exports.object({
  recipientMode: external_exports.enum(["project", "custom", "visitor"]),
  visitorEmailField: external_exports.string().optional(),
  recipients: external_exports.array(
    external_exports.object({ name: external_exports.string().optional(), address: external_exports.string() })
  ),
  sender: external_exports.object({ name: external_exports.string().optional(), address: external_exports.string() }).optional(),
  fromName: external_exports.string().optional(),
  subject: external_exports.string(),
  body: external_exports.string(),
  headers: external_exports.record(external_exports.string(), external_exports.string()).optional(),
  confirmationSubject: external_exports.enum(["formSubject", "default"]).optional(),
  confirmationBody: external_exports.literal("default").optional(),
  includeAttachments: external_exports.boolean()
});
var resource = external_exports.object({
  id: resourceId,
  name: external_exports.string(),
  control: external_exports.optional(
    external_exports.union([external_exports.literal("system"), external_exports.literal("graphql"), external_exports.literal("email")])
  ),
  email: emailResourceSettings.optional(),
  method,
  // expression
  url: external_exports.string(),
  searchParams: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      // expression
      value: external_exports.string()
    })
  ).optional(),
  headers: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      // expression
      value: external_exports.string()
    })
  ),
  // expression
  body: external_exports.optional(external_exports.string()),
  bodyFormat: bodyFormat.optional()
});
var resourceRequest = external_exports.object({
  name: external_exports.string(),
  control: external_exports.optional(
    external_exports.union([external_exports.literal("system"), external_exports.literal("graphql"), external_exports.literal("email")])
  ),
  email: emailRequestSettings.optional(),
  method,
  url: external_exports.string(),
  searchParams: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      // can be string or object which should be serialized
      value: external_exports.unknown()
    })
  ),
  headers: external_exports.array(
    external_exports.object({
      name: external_exports.string(),
      // can be string or object which should be serialized
      value: external_exports.unknown()
    })
  ),
  body: external_exports.optional(external_exports.unknown()),
  bodyFormat: bodyFormat.optional()
});
var resources = external_exports.map(resourceId, resource);
var parseEmailMailboxes = (value) => {
  if (value.trim() === "") {
    return [];
  }
  if (/[\u0000-\u001f\u007f]/.test(value)) {
    return;
  }
  const parsed = import_email_addresses.default.parseAddressList({
    input: value,
    strict: true
  });
  if (parsed === null || parsed.some(
    (item) => item.type !== "mailbox" || external_exports.email().safeParse(item.address).success === false
  )) {
    return;
  }
  return parsed.map((item) => {
    if (item.type !== "mailbox") {
      throw new Error("Expected a mailbox");
    }
    return { address: item.address, ...item.name ? { name: item.name } : {} };
  });
};
var parseEmailSender = (value) => {
  const mailboxes = parseEmailMailboxes(value);
  return (mailboxes == null ? void 0 : mailboxes.length) === 1 ? mailboxes[0] : void 0;
};
var stringifyProxyMarker = Symbol.for("webstudio.stringify-proxy");
var isPromiseLikeObject = (value) => {
  try {
    return typeof value.then === "function";
  } catch {
    return false;
  }
};
var createJsonStringifyProxy = (target, options) => {
  const proxy = new Proxy(target, {
    get(target2, prop2, receiver) {
      if (prop2 === stringifyProxyMarker) {
        return true;
      }
      if (prop2 === "toString") {
        return function() {
          if ((options == null ? void 0 : options.stringifyAs) !== void 0) {
            return options.stringifyAs;
          }
          if (options === void 0) {
            return JSON.stringify(target2);
          }
          return JSON.stringify(
            target2,
            (key, value2) => {
              var _a8;
              if ((_a8 = options.excludeKeys) == null ? void 0 : _a8.includes(key)) {
                return void 0;
              }
              if (options.fileMetadata && typeof File !== "undefined" && value2 instanceof File) {
                return { name: value2.name, type: value2.type, size: value2.size };
              }
              return value2;
            },
            options.space
          );
        };
      }
      const value = Reflect.get(target2, prop2, receiver);
      if (typeof value === "object" && value !== null && !(typeof File !== "undefined" && value instanceof File) && !isPromiseLikeObject(value)) {
        return createJsonStringifyProxy(value, options);
      }
      return value;
    }
  });
  return proxy;
};
var isEmailBindingDataSourceAvailable = (dataSource2) => (dataSource2 == null ? void 0 : dataSource2.type) !== "resource";
var emailSettingsInvalidMessage = "Email settings are invalid";
var resolveEmailSenderExpression = (value) => {
  if (typeof value !== "string") {
    throw new Error(emailSettingsInvalidMessage);
  }
  const sender = parseEmailSender(value);
  if (sender === void 0) {
    throw new Error(emailSettingsInvalidMessage);
  }
  return sender;
};
var resolveEmailSenderSettingsExpression = (value, fallbackFromName) => {
  const sender = resolveEmailSenderExpression(value);
  return { sender, fromName: sender.name ?? fallbackFromName };
};
var resolveEmailRecipientsExpression = (value) => {
  if (typeof value !== "string") {
    throw new Error(emailSettingsInvalidMessage);
  }
  const recipients = parseEmailMailboxes(value);
  if (recipients === void 0 || recipients.length === 0) {
    throw new Error(emailSettingsInvalidMessage);
  }
  return recipients;
};
var defaultEmailSubject = "New form submission";
var defaultEmailBody = "A new form was submitted.";
var defaultEmailConfirmationSubject = "We received your submission";
var maxEmailSubjectLength = 998;
var defaultVisitorConfirmationBody = "Thank you for your message.\n\nWe received it and will respond as soon as possible.";
var resolveVisitorConfirmationCopy = ({
  subject,
  body: body2,
  fromName,
  confirmationSubject,
  confirmationBody
}) => {
  const senderName = fromName || "Site Owner";
  return {
    subject: confirmationSubject === "formSubject" ? `${senderName} received your email: ${subject}` : confirmationSubject === "default" ? `${senderName} received your email` : subject,
    body: confirmationBody === "default" ? `${defaultVisitorConfirmationBody}

${senderName}` : body2
  };
};
var createFormEmailDataProxy = (formData, options) => {
  const excluded = new Set(options == null ? void 0 : options.excludeKeys);
  const label2 = (name) => {
    const words = name.replaceAll("_", " ").replaceAll("-", " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
  };
  const formatValue = (value2, depth) => {
    if (value2 === null || value2 === void 0) {
      return "";
    }
    if (typeof File !== "undefined" && value2 instanceof File) {
      return value2.name;
    }
    if (Array.isArray(value2)) {
      return value2.map((entry) => formatValue(entry, depth)).join(", ");
    }
    if (typeof value2 === "object") {
      const lines = Object.entries(value2).filter(([name]) => !excluded.has(name)).map(([name, entry]) => {
        const text3 = formatValue(entry, depth + 1);
        return `${"  ".repeat(depth + 1)}${label2(name)}:${text3.startsWith("\n") ? "" : " "}${text3}`;
      }).join("\n");
      return lines === "" ? "" : `
${lines}`;
    }
    return String(value2);
  };
  const text2 = Object.entries(formData).filter(([name]) => !excluded.has(name)).map(([name, value2]) => {
    const text3 = formatValue(value2, 0);
    return `${label2(name)}:${text3.startsWith("\n") ? "" : " "}${text3}`;
  }).join("\n");
  const value = createJsonStringifyProxy(formData, options);
  return new Proxy(value, {
    get(target, property, receiver) {
      if (property === "toString" && (options == null ? void 0 : options.stringifyAs) === void 0) {
        return () => text2;
      }
      return Reflect.get(target, property, receiver);
    }
  });
};
var validateEmailSubject = (subject) => {
  if (typeof subject !== "string" || /[\r\n]/.test(subject)) {
    throw new Error("Email subject must be text without line breaks");
  }
};
var getDefaultFormEmailBodyExpression = (formDataIdentifier, browserInfoIdentifier) => `\`Form data:
\${${formDataIdentifier}}` + (browserInfoIdentifier ? `

Browser info:
\${${browserInfoIdentifier}}` : "") + "`";
var resolveEmailResourceSettings = ({
  settings = {},
  projectMeta: projectMeta2 = {},
  ownerEmail
}) => {
  const recipientsText = settings.recipientMode === "custom" ? settings.recipients ?? "" : settings.recipientMode === "visitor" ? "" : projectMeta2.contactEmail || ownerEmail || "";
  const senderText = settings.sender || projectMeta2.emailSender || "";
  const recipients = parseEmailMailboxes(recipientsText);
  const sender = parseEmailSender(senderText);
  return {
    recipientMode: settings.recipientMode ?? "project",
    recipients: settings.recipientMode === "visitor" ? [] : recipients,
    visitorEmailField: settings.visitorEmailField,
    sender,
    fromName: (sender == null ? void 0 : sender.name) ?? "Site Owner",
    confirmationSubject: settings.confirmationSubject ?? (settings.recipientMode === "visitor" && settings.subject === void 0 ? "default" : void 0),
    confirmationBody: settings.confirmationBody ?? (settings.recipientMode === "visitor" && settings.body === void 0 ? "default" : void 0),
    subject: settings.subject ?? JSON.stringify(
      settings.recipientMode === "visitor" ? defaultEmailConfirmationSubject : defaultEmailSubject
    ),
    body: settings.body ?? (settings.recipientMode === "visitor" ? JSON.stringify("") : JSON.stringify(defaultEmailBody)),
    includeAttachments: settings.includeAttachments ?? true
  };
};
var literalUnion = (arr) => external_exports.union(
  arr.map((val) => external_exports.literal(val))
);
var RANGE_UNITS = [
  "%",
  "px",
  "cm",
  "mm",
  "q",
  "in",
  "pt",
  "pc",
  "em",
  "rem",
  "ex",
  "rex",
  "cap",
  "rcap",
  "ch",
  "rch",
  "lh",
  "rlh",
  "vw",
  "svw",
  "lvw",
  "dvw",
  "vh",
  "svh",
  "lvh",
  "dvh",
  "vi",
  "svi",
  "lvi",
  "dvi",
  "vb",
  "svb",
  "lvb",
  "dvb",
  "vmin",
  "svmin",
  "lvmin",
  "dvmin",
  "vmax",
  "svmax",
  "lvmax",
  "dvmax"
];
var rangeUnit = literalUnion(RANGE_UNITS);
var rangeUnitValue = external_exports.union([
  external_exports.object({
    type: external_exports.literal("unit"),
    value: external_exports.number(),
    unit: rangeUnit
  }),
  external_exports.object({
    type: external_exports.literal("unparsed"),
    value: external_exports.string()
  }),
  external_exports.object({
    type: external_exports.literal("var"),
    value: external_exports.string()
  })
]);
var TIME_UNITS = ["ms", "s"];
var timeUnit = literalUnion(TIME_UNITS);
var durationUnitValue = external_exports.union([
  external_exports.object({
    type: external_exports.literal("unit"),
    value: external_exports.number(),
    unit: timeUnit
  }),
  external_exports.object({
    type: external_exports.literal("var"),
    value: external_exports.string()
  })
]);
var iterationsUnitValue = external_exports.union([external_exports.number(), external_exports.literal("infinite")]);
var insetUnitValue = external_exports.union([
  rangeUnitValue,
  external_exports.object({
    type: external_exports.literal("keyword"),
    value: external_exports.literal("auto")
  })
]);
var keyframeStyles = external_exports.record(external_exports.string(), styleValue);
var animationKeyframe = external_exports.object({
  offset: external_exports.number().optional(),
  styles: keyframeStyles
});
var keyframeEffectOptions = external_exports.object({
  easing: external_exports.string().optional(),
  fill: external_exports.union([
    external_exports.literal("none"),
    external_exports.literal("forwards"),
    external_exports.literal("backwards"),
    external_exports.literal("both")
  ]).optional(),
  // FillMode
  duration: durationUnitValue.optional(),
  delay: durationUnitValue.optional(),
  iterations: iterationsUnitValue.optional()
});
var scrollNamedRange = external_exports.union([external_exports.literal("start"), external_exports.literal("end")]);
var scrollRangeValue = external_exports.tuple([scrollNamedRange, rangeUnitValue]);
var scrollRangeOptions = external_exports.object({
  rangeStart: scrollRangeValue.optional(),
  rangeEnd: scrollRangeValue.optional()
});
var animationAxis = external_exports.union([
  external_exports.literal("block"),
  external_exports.literal("inline"),
  external_exports.literal("x"),
  external_exports.literal("y")
]);
var viewNamedRange = external_exports.union([
  external_exports.literal("contain"),
  external_exports.literal("cover"),
  external_exports.literal("entry"),
  external_exports.literal("exit"),
  external_exports.literal("entry-crossing"),
  external_exports.literal("exit-crossing")
]);
var viewRangeValue = external_exports.tuple([viewNamedRange, rangeUnitValue]);
var viewRangeOptions = external_exports.object({
  rangeStart: viewRangeValue.optional(),
  rangeEnd: viewRangeValue.optional()
});
var baseAnimation = external_exports.object({
  name: external_exports.string().optional(),
  description: external_exports.string().optional(),
  enabled: external_exports.array(external_exports.tuple([external_exports.string().describe("breakpointId"), external_exports.boolean()])).optional(),
  keyframes: external_exports.array(animationKeyframe)
});
var scrollAnimation = baseAnimation.merge(
  external_exports.object({
    timing: keyframeEffectOptions.merge(scrollRangeOptions)
  })
);
var scrollAction = external_exports.object({
  type: external_exports.literal("scroll"),
  source: external_exports.union([external_exports.literal("closest"), external_exports.literal("nearest"), external_exports.literal("root")]).optional(),
  axis: animationAxis.optional(),
  animations: external_exports.array(scrollAnimation),
  isPinned: external_exports.boolean().optional(),
  debug: external_exports.boolean().optional()
});
var viewAnimation = baseAnimation.merge(
  external_exports.object({
    timing: keyframeEffectOptions.merge(viewRangeOptions)
  })
);
var viewAction = external_exports.object({
  type: external_exports.literal("view"),
  subject: external_exports.string().optional(),
  axis: animationAxis.optional(),
  animations: external_exports.array(viewAnimation),
  insetStart: insetUnitValue.optional(),
  insetEnd: insetUnitValue.optional(),
  isPinned: external_exports.boolean().optional(),
  debug: external_exports.boolean().optional()
});
var animationAction = external_exports.discriminatedUnion("type", [
  scrollAction,
  viewAction
]);
var animationStyleInput = external_exports.union([
  external_exports.string().describe(
    'CSS value such as "translateX(-75%)". The value is parsed into Webstudio style data before it is stored.'
  ),
  external_exports.object({ type: external_exports.string() }).passthrough().superRefine((value, context) => {
    const result = styleValue.safeParse(value);
    if (result.success === false) {
      for (const issue of result.error.issues) {
        context.addIssue({
          code: "custom",
          path: issue.path,
          message: issue.message
        });
      }
    }
  })
]);
var animationKeyframeInput = animationKeyframe.extend({
  styles: external_exports.record(external_exports.string(), animationStyleInput)
});
var scrollAnimationInput = scrollAnimation.extend({
  timing: scrollAnimation.shape.timing.optional().default({}),
  keyframes: external_exports.array(animationKeyframeInput)
});
var viewAnimationInput = viewAnimation.extend({
  timing: viewAnimation.shape.timing.optional().default({}),
  keyframes: external_exports.array(animationKeyframeInput)
});
var createAnimationActionInput = ({
  parseCssValue
}) => external_exports.discriminatedUnion("type", [
  scrollAction.extend({ animations: external_exports.array(scrollAnimationInput) }),
  viewAction.extend({ animations: external_exports.array(viewAnimationInput) })
]).transform(
  (action2) => ({
    ...action2,
    animations: action2.animations.map((animation) => ({
      ...animation,
      keyframes: animation.keyframes.map((keyframe) => ({
        ...keyframe,
        styles: Object.fromEntries(
          Object.entries(keyframe.styles).map(([property, value]) => [
            property,
            typeof value === "string" ? parseCssValue(hyphenateProperty(property), value) : value
          ])
        )
      }))
    }))
  })
);
var propId = external_exports.string();
var baseProp = {
  id: propId,
  instanceId: external_exports.string(),
  name: external_exports.string(),
  required: external_exports.optional(external_exports.boolean())
};
var prop = external_exports.union([
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("number"),
    value: external_exports.number()
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("string"),
    value: external_exports.string()
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("boolean"),
    value: external_exports.boolean()
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("json"),
    value: external_exports.unknown()
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("asset"),
    value: external_exports.string()
    // asset id
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("page"),
    value: external_exports.union([
      external_exports.string(),
      // page id
      external_exports.object({
        pageId: external_exports.string(),
        instanceId: external_exports.string()
      })
    ])
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("string[]"),
    value: external_exports.array(external_exports.string())
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("parameter"),
    // data source id
    value: external_exports.string()
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("resource"),
    // resource id
    value: external_exports.string()
  }),
  external_exports.object({
    ...baseProp,
    ...expressionBindingShape
  }).superRefine((binding, context) => {
    const error = getExpressionBindingError(binding);
    if (error !== void 0) {
      context.addIssue({ code: "custom", path: ["value"], message: error });
    }
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("action"),
    value: external_exports.array(
      external_exports.object({
        type: external_exports.literal("execute"),
        args: external_exports.array(external_exports.string()),
        code: external_exports.string()
      })
    )
  }),
  external_exports.object({
    ...baseProp,
    type: external_exports.literal("animationAction"),
    value: animationAction
  })
]);
var props = external_exports.map(propId, prop);
var breakpointId = external_exports.string();
var breakpoint = external_exports.object({
  id: breakpointId,
  label: external_exports.string(),
  minWidth: external_exports.number().optional(),
  maxWidth: external_exports.number().optional(),
  condition: external_exports.string().optional()
}).transform((data) => {
  if (data.condition !== void 0 && data.condition.trim() === "") {
    return { ...data, condition: void 0 };
  }
  return data;
}).refine(({ minWidth, maxWidth, condition }) => {
  if (condition !== void 0) {
    return minWidth === void 0 && maxWidth === void 0;
  }
  if (minWidth !== void 0 && maxWidth !== void 0) {
    return minWidth < maxWidth;
  }
  return true;
}, "Width-based (minWidth/maxWidth) and condition are mutually exclusive, and minWidth must be less than maxWidth");
var breakpoints = external_exports.map(breakpointId, breakpoint);
var initialBreakpoints = [
  { id: "placeholder", label: "Base" },
  { id: "placeholder", label: "Tablet", maxWidth: 991 },
  { id: "placeholder", label: "Mobile landscape", maxWidth: 767 },
  { id: "placeholder", label: "Mobile portrait", maxWidth: 479 }
];
var tags = [
  "div",
  "span",
  "a",
  "abbr",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "cite",
  "code",
  "col",
  "colgroup",
  "data",
  "datalist",
  "dd",
  "del",
  "details",
  "dfn",
  "dialog",
  "dl",
  "dt",
  "em",
  "embed",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "iframe",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "menu",
  "meter",
  "nav",
  "object",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "slot",
  "small",
  "source",
  "strong",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "u",
  "ul",
  "var",
  "video",
  "wbr",
  "svg",
  "g",
  "defs",
  "desc",
  "symbol",
  "use",
  "image",
  "switch",
  "path",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "text",
  "tspan",
  "textPath",
  "marker",
  "linearGradient",
  "radialGradient",
  "stop",
  "pattern",
  "clipPath",
  "mask",
  "filter",
  "feDistantLight",
  "fePointLight",
  "feSpotLight",
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feFuncR",
  "feFuncG",
  "feFuncB",
  "feFuncA",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feFlood",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "feSpecularLighting",
  "feTile",
  "feTurbulence",
  "view",
  "animate",
  "set",
  "animateMotion",
  "mpath",
  "animateTransform",
  "metadata",
  "foreignObject"
];
var styleSourceId = external_exports.string();
var styleSourceToken = external_exports.object({
  type: external_exports.literal("token"),
  id: styleSourceId,
  name: external_exports.string(),
  locked: external_exports.boolean().optional()
});
var getTagStyleId = (tag2) => `tag-style:${tag2}`;
var isTagStyleTag = (tag2) => tags.includes(tag2);
var getTagFromStyleId = (id) => {
  if (id.startsWith("tag-style:") === false) {
    return;
  }
  const tag2 = id.slice("tag-style:".length);
  return isTagStyleTag(tag2) ? tag2 : void 0;
};
var styleSourceTagStyle = external_exports.object({
  type: external_exports.literal("tag"),
  id: styleSourceId,
  tag: external_exports.string().refine(isTagStyleTag)
}).refine((source) => source.id === getTagStyleId(source.tag));
var styleSourceLocal = external_exports.object({
  type: external_exports.literal("local"),
  id: styleSourceId
});
var styleSource = external_exports.union([
  styleSourceToken,
  styleSourceTagStyle,
  styleSourceLocal
]);
var styleSources = external_exports.map(styleSourceId, styleSource);
var instanceId2 = external_exports.string();
var styleSourceId2 = external_exports.string();
var styleSourceSelection = external_exports.object({
  instanceId: instanceId2,
  values: external_exports.array(styleSourceId2)
});
var styleSourceSelections = external_exports.map(instanceId2, styleSourceSelection);
var styleDeclRaw = external_exports.object({
  styleSourceId: external_exports.string(),
  breakpointId: external_exports.string(),
  state: external_exports.optional(external_exports.string()),
  // @todo can't figure out how to make property to be enum
  property: external_exports.string(),
  value: styleValue,
  listed: external_exports.boolean().optional().describe("Whether the style is from the Advanced panel")
});
var styleDecl = styleDeclRaw;
var getStyleDeclKey = (styleDecl2) => {
  return `${styleDecl2.styleSourceId}:${styleDecl2.breakpointId}:${styleDecl2.property}:${styleDecl2.state ?? ""}`;
};
var styles = external_exports.map(external_exports.string(), styleDecl);
var templates = external_exports.enum([
  "docker",
  "vercel",
  "netlify",
  "ssg",
  "ssg-netlify",
  "ssg-vercel"
]);
var publishedDeploymentDestination = "saas";
var deployment = external_exports.union([
  external_exports.object({
    destination: external_exports.literal("static"),
    name: external_exports.string(),
    assetsDomain: external_exports.string(),
    // Must be validated very strictly
    templates: external_exports.array(templates)
  }),
  external_exports.object({
    destination: external_exports.literal(publishedDeploymentDestination).optional(),
    target: external_exports.enum(["staging", "production"]).optional(),
    domains: external_exports.array(external_exports.string()),
    assetsDomain: external_exports.string().optional(),
    /**
     * @deprecated This field is deprecated, use `domains` instead.
     */
    projectDomain: external_exports.string().optional(),
    excludeWstdDomainFromSearch: external_exports.boolean().optional()
  })
]);
var isPublishedDeployment = (deployment2) => (deployment2 == null ? void 0 : deployment2.destination) === publishedDeploymentDestination;
var getPublishTarget = (deployment2) => {
  if (deployment2.target !== void 0) {
    return deployment2.target;
  }
  const stagingDomain = deployment2.assetsDomain ?? deployment2.projectDomain;
  if (stagingDomain !== void 0) {
    return deployment2.domains.some((domain) => domain !== stagingDomain) ? "production" : "staging";
  }
  return deployment2.domains.length > 1 ? "production" : "staging";
};
var webstudioFragment = external_exports.object({
  children: external_exports.array(instanceChild),
  instances: external_exports.array(instance2),
  assets: external_exports.array(asset),
  dataSources: external_exports.array(dataSource),
  resources: external_exports.array(resource),
  props: external_exports.array(prop),
  breakpoints: external_exports.array(breakpoint),
  styleSourceSelections: external_exports.array(styleSourceSelection),
  styleSources: external_exports.array(styleSource),
  styles: external_exports.array(styleDecl),
  referenceTokenIds: external_exports.array(external_exports.string()).optional()
});
var common = {
  label: external_exports.string().optional(),
  description: external_exports.string().optional(),
  required: external_exports.boolean(),
  contentMode: external_exports.boolean().optional()
};
var tag = external_exports.object({
  ...common,
  control: external_exports.literal("tag"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.undefined().optional(),
  options: external_exports.array(external_exports.string())
});
var number = external_exports.object({
  ...common,
  control: external_exports.literal("number"),
  type: external_exports.literal("number"),
  defaultValue: external_exports.number().optional()
});
var range2 = external_exports.object({
  ...common,
  control: external_exports.literal("range"),
  type: external_exports.literal("number"),
  defaultValue: external_exports.number().optional()
});
var text = external_exports.object({
  ...common,
  control: external_exports.literal("text"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  /**
   * The number of rows in <textarea>. If set to 0 an <input> will be used instead.
   * In line with Storybook team's plan: https://github.com/storybookjs/storybook/issues/21100
   */
  rows: external_exports.number().optional()
});
var resource2 = external_exports.object({
  ...common,
  control: external_exports.literal("resource"),
  type: external_exports.literal("resource"),
  defaultValue: external_exports.string().optional(),
  // Safe resource fields copied to same-named props in generated components.
  generatedProps: external_exports.array(external_exports.enum(["method"])).optional()
});
var code = external_exports.object({
  ...common,
  control: external_exports.literal("code"),
  type: external_exports.literal("string"),
  language: external_exports.union([
    external_exports.literal("html"),
    external_exports.literal("json"),
    external_exports.literal("markdown")
  ]),
  defaultValue: external_exports.string().optional()
});
var codeText = external_exports.object({
  ...common,
  control: external_exports.literal("codetext"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional()
});
var jsonCode = external_exports.object({
  ...common,
  control: external_exports.literal("json-code"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional()
});
var color = external_exports.object({
  ...common,
  control: external_exports.literal("color"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional()
});
var boolean = external_exports.object({
  ...common,
  control: external_exports.literal("boolean"),
  type: external_exports.literal("boolean"),
  defaultValue: external_exports.boolean().optional()
});
var radio = external_exports.object({
  ...common,
  control: external_exports.literal("radio"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  options: external_exports.array(external_exports.string())
});
var inlineRadio = external_exports.object({
  ...common,
  control: external_exports.literal("inline-radio"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  options: external_exports.array(external_exports.string())
});
var select = external_exports.object({
  ...common,
  control: external_exports.literal("select"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  options: external_exports.array(external_exports.string())
});
var timeZone = external_exports.object({
  ...common,
  control: external_exports.literal("timeZone"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  options: external_exports.array(external_exports.string())
});
var check = external_exports.object({
  ...common,
  control: external_exports.literal("check"),
  type: external_exports.literal("string[]"),
  defaultValue: external_exports.array(external_exports.string()).optional(),
  options: external_exports.array(external_exports.string())
});
var inlineCheck = external_exports.object({
  ...common,
  control: external_exports.literal("inline-check"),
  type: external_exports.literal("string[]"),
  defaultValue: external_exports.array(external_exports.string()).optional(),
  options: external_exports.array(external_exports.string())
});
var multiSelect = external_exports.object({
  ...common,
  control: external_exports.literal("multi-select"),
  type: external_exports.literal("string[]"),
  defaultValue: external_exports.array(external_exports.string()).optional(),
  options: external_exports.array(external_exports.string())
});
var file = external_exports.object({
  ...common,
  control: external_exports.literal("file"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  /** https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept */
  accept: external_exports.string().optional()
});
var url = external_exports.object({
  ...common,
  control: external_exports.literal("url"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional()
});
var json = external_exports.object({
  ...common,
  control: external_exports.literal("json"),
  type: external_exports.literal("json"),
  defaultValue: external_exports.unknown().optional()
});
var formAction = external_exports.object({
  ...common,
  control: external_exports.literal("form-action"),
  type: external_exports.literal("json"),
  defaultValue: external_exports.unknown().optional()
});
var date = external_exports.object({
  ...common,
  control: external_exports.literal("date"),
  // Dates are stored as strings, not JavaScript Date objects.
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional()
});
var action = external_exports.object({
  ...common,
  control: external_exports.literal("action"),
  type: external_exports.literal("action"),
  defaultValue: external_exports.undefined().optional()
});
var textContentPropMeta = external_exports.object({
  ...common,
  control: external_exports.literal("textContent"),
  type: external_exports.literal("string"),
  defaultValue: external_exports.string().optional(),
  editor: external_exports.object({
    control: external_exports.literal("code"),
    languageProp: external_exports.string().optional()
  }).optional()
});
var animationAction2 = external_exports.object({
  ...common,
  control: external_exports.literal("animationAction"),
  type: external_exports.literal("animationAction"),
  defaultValue: external_exports.undefined().optional()
});
var propMeta = external_exports.union([
  tag,
  number,
  range2,
  text,
  resource2,
  code,
  codeText,
  jsonCode,
  color,
  boolean,
  radio,
  inlineRadio,
  select,
  timeZone,
  multiSelect,
  check,
  inlineCheck,
  file,
  url,
  json,
  formAction,
  date,
  action,
  textContentPropMeta,
  animationAction2
]);
var presetStyleDecl = external_exports.object({
  // State selector, e.g. :hover
  state: external_exports.optional(external_exports.string()),
  property: external_exports.string(),
  value: styleValue
});
var componentCategories = [
  "general",
  "typography",
  "media",
  "animations",
  "data",
  "forms",
  "localization",
  "radix",
  "xml",
  "text",
  "other",
  "hidden",
  "internal"
];
var normalizeComponentCategory = (category) => {
  return category ?? "hidden";
};
var shouldFilterComponentCategory = (category) => {
  const normalized = normalizeComponentCategory(category);
  return normalized === "hidden" || normalized === "internal";
};
var componentState = external_exports.object({
  selector: external_exports.string(),
  label: external_exports.string()
});
var componentContent = external_exports.string();
var contentModel = external_exports.object({
  /*
   * instance - accepted by any parent with "instance" in children categories
   * none - accepted by parents with this component name in children categories
   */
  category: external_exports.union([external_exports.literal("instance"), external_exports.literal("none")]),
  /**
   * enforce direct children of category or components
   */
  children: external_exports.array(componentContent),
  /**
   * enforce descendants of category or components
   */
  descendants: external_exports.array(componentContent).optional()
});
var selectionReveal = external_exports.discriminatedUnion("type", [
  // Native options use HTML value/text semantics and the closest select owner.
  external_exports.object({ type: external_exports.literal("native-option") }),
  external_exports.object({
    type: external_exports.literal("fixed"),
    // "self" addresses the instance declaring this rule.
    ancestor: external_exports.string(),
    selectedOnly: external_exports.boolean().optional(),
    prop: external_exports.string(),
    value: external_exports.union([external_exports.string(), external_exports.number(), external_exports.boolean()])
  }),
  external_exports.object({
    type: external_exports.literal("value"),
    ancestor: external_exports.string(),
    prop: external_exports.string(),
    source: external_exports.string()
  })
]);
var wsComponentMeta = external_exports.object({
  category: external_exports.enum(componentCategories).optional(),
  contentModel: contentModel.optional(),
  // when this field is specified component receives
  // prop with index of same components withiin specified ancestor
  // important to automatically enumerate collections without
  // naming every item manually
  indexWithinAncestor: external_exports.optional(external_exports.string()),
  selectionReveal: selectionReveal.optional(),
  label: external_exports.optional(external_exports.string()),
  description: external_exports.string().optional(),
  deprecated: external_exports.boolean().optional(),
  icon: external_exports.string().optional(),
  presetStyle: external_exports.optional(external_exports.record(external_exports.string(), external_exports.array(presetStyleDecl))),
  /** Selects the rendered HTML tag from a serializable component prop. */
  renderedTag: external_exports.object({
    prop: external_exports.string(),
    values: external_exports.record(external_exports.string(), external_exports.string()),
    default: external_exports.string()
  }).optional(),
  /** Controls whether the Builder exposes the rendered tag's HTML attributes. */
  htmlAttributes: external_exports.enum(["show", "hide"]).optional(),
  states: external_exports.optional(external_exports.array(componentState)),
  order: external_exports.number().optional(),
  // properties and html attributes that will be always visible in properties panel
  initialProps: external_exports.array(external_exports.string()).optional(),
  props: external_exports.record(external_exports.string(), propMeta).optional(),
  // Editing metadata for authored text children; this is not a persisted prop.
  textContent: textContentPropMeta.optional()
});
var contentBlockSourceProp = "src";
var contentBlockDocumentProp = "document";
var contentBlockSource = external_exports.discriminatedUnion("type", [
  external_exports.strictObject({
    type: external_exports.literal("asset"),
    assetId: external_exports.string().min(1)
  }),
  external_exports.strictObject({
    type: external_exports.literal("expression"),
    value: external_exports.string().min(1)
  })
]);
var contentBlockSourcePropSchema = prop.refine(
  (value) => value.name === contentBlockSourceProp && (value.type === "asset" || value.type === "expression") && value.value.length > 0
);
var contentBlockExternalContentIdentity = external_exports.strictObject({
  blockInstanceId: external_exports.string().min(1),
  assetId: external_exports.string().min(1),
  revision: external_exports.string().min(1),
  contentRef: external_exports.string().min(1),
  format: external_exports.literal("mdx"),
  renderScope: external_exports.string().min(1)
});
var sourcePoint = external_exports.strictObject({
  line: external_exports.number().int().positive(),
  column: external_exports.number().int().positive(),
  offset: external_exports.number().int().nonnegative().optional()
});
var contentBlockSourceRange = external_exports.strictObject({
  start: sourcePoint,
  end: sourcePoint
});
var diagnosticContext = {
  blockInstanceId: external_exports.string().min(1),
  assetId: external_exports.string().min(1).optional(),
  contentRef: external_exports.string().min(1).optional(),
  renderScope: external_exports.string().min(1).optional(),
  sourceRange: contentBlockSourceRange.optional()
};
var invalidMdxDiagnosticReason = external_exports.enum([
  // The MDX source was identified, but reading it from asset storage failed.
  "source-read-failed",
  // The MDX document exists, but its revision, content reference, or source text is unavailable.
  "missing-source",
  // No MDX document in the publication artifact matches the requested asset ID.
  "missing-asset",
  // A document referenced from MDX frontmatter could not be loaded or resolved.
  "linked-document-unavailable",
  // The rendered MDX violates HTML nesting rules, such as a link inside a link.
  "html-content-model",
  // Dynamic MDX contains Resources that cannot be selected safely for a Collection item or action.
  "dynamic-resource",
  // A dynamic source has no known candidates or exceeds the supported candidate limit.
  "dynamic-source-unbounded"
]);
var contentBlockDiagnostic = external_exports.discriminatedUnion("code", [
  external_exports.strictObject({
    ...diagnosticContext,
    code: external_exports.literal("invalid-mdx"),
    severity: external_exports.literal("error"),
    message: external_exports.string().min(1),
    reason: invalidMdxDiagnosticReason.optional()
  }),
  external_exports.strictObject({
    ...diagnosticContext,
    code: external_exports.literal("unsafe-mdx"),
    severity: external_exports.literal("warning"),
    nodeType: external_exports.string().min(1),
    reason: external_exports.string().min(1)
  }),
  external_exports.strictObject({
    ...diagnosticContext,
    code: external_exports.literal("unresolved-template"),
    severity: external_exports.literal("warning"),
    templateName: external_exports.string().min(1)
  }),
  external_exports.strictObject({
    ...diagnosticContext,
    code: external_exports.literal("ambiguous-template"),
    severity: external_exports.literal("warning"),
    semanticKey: external_exports.string().min(1),
    templateNames: external_exports.array(external_exports.string().min(1)).min(2)
  }),
  external_exports.strictObject({
    ...diagnosticContext,
    code: external_exports.literal("ignored-template-prop"),
    severity: external_exports.literal("warning"),
    templateName: external_exports.string().min(1),
    propName: external_exports.string().min(1),
    reason: external_exports.enum(["unknown", "incompatible", "design-only", "stale"])
  })
]);
var MIME_CATEGORIES = [
  "image",
  "video",
  "audio",
  "font",
  "text",
  "application"
];
var legacyNanoIdLength = 21;
var getFileExtension = (fileName) => {
  const extensionAt = fileName.lastIndexOf(".");
  const separatorAt = Math.max(
    fileName.lastIndexOf("/"),
    fileName.lastIndexOf("\\")
  );
  if (extensionAt <= separatorAt + 1 || extensionAt === fileName.length - 1) {
    return;
  }
  return fileName.slice(extensionAt + 1);
};
var getFileNameParts = (fileName) => {
  const extension = getFileExtension(fileName) ?? "";
  const extensionLength = extension === "" ? 0 : extension.length + 1;
  return {
    basename: fileName.slice(0, fileName.length - extensionLength),
    extension
  };
};
var getAssetContentHash = async (data) => {
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0")
  ).join("");
};
var contentHashPattern = /^[0-9a-f]{64}$/;
var isContentHash = (value) => typeof value === "string" && contentHashPattern.test(value);
var createAssetContentRevision = ({
  storageName,
  updatedAt,
  size,
  contentHash
}) => isContentHash(contentHash) ? `sha256:${contentHash}` : `file:${encodeURIComponent(storageName)}:${updatedAt}:${size}`;
var parseAssetName = (assetName) => {
  const { basename, extension: ext } = getFileNameParts(assetName);
  let name = basename;
  let hash2 = "";
  let separatorAt = name.length - legacyNanoIdLength - 1;
  if (separatorAt < 0 || name[separatorAt] !== "_") {
    separatorAt = name.lastIndexOf("_");
  }
  if (separatorAt > -1) {
    hash2 = name.slice(separatorAt + 1);
    name = name.slice(0, separatorAt);
  }
  return { basename: name, hash: hash2, ext };
};
var getAssetDisplayNameParts = (asset2) => {
  const { basename, ext } = parseAssetName(asset2.name);
  return { basename: asset2.filename ?? basename, ext };
};
var formatAssetName = (asset2) => {
  const { basename, ext } = getAssetDisplayNameParts(asset2);
  return `${basename}${ext === "" ? "" : `.${ext}`}`;
};
var binaryFile = (mimeType) => ({ mimeType, textEditor: false });
var textFile = (mimeType, textEditor) => ({ mimeType, textEditor });
var assetFileTypes = {
  // Documents
  pdf: binaryFile("application/pdf"),
  doc: binaryFile("application/msword"),
  docx: binaryFile(
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ),
  xls: binaryFile("application/vnd.ms-excel"),
  xlsx: binaryFile(
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ),
  csv: textFile("text/csv", "plain"),
  ppt: binaryFile("application/vnd.ms-powerpoint"),
  pptx: binaryFile(
    "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ),
  // Code
  txt: textFile("text/plain", "plain"),
  md: textFile("text/markdown", "markdown"),
  mdx: textFile("text/mdx", "markdown"),
  js: textFile("text/javascript", "javascript"),
  mjs: textFile("text/javascript", "javascript"),
  css: textFile("text/css", "css"),
  json: textFile("application/json", "json"),
  html: textFile("text/html", "html"),
  xml: textFile("application/xml", "xml"),
  // Archives
  zip: binaryFile("application/zip"),
  rar: binaryFile("application/vnd.rar"),
  // Audio
  mp3: binaryFile("audio/mpeg"),
  wav: binaryFile("audio/wav"),
  ogg: binaryFile("audio/ogg"),
  m4a: binaryFile("audio/mp4"),
  // Video
  mp4: binaryFile("video/mp4"),
  mov: binaryFile("video/quicktime"),
  avi: binaryFile("video/x-msvideo"),
  webm: binaryFile("video/webm"),
  // Images
  // Note: Cloudflare Image Resizing supports: jpg, jpeg, png, gif, webp, svg, avif
  // Other formats (bmp, ico) are served as-is without optimization
  jpg: binaryFile("image/jpeg"),
  jpeg: binaryFile("image/jpeg"),
  png: binaryFile("image/png"),
  gif: binaryFile("image/gif"),
  svg: textFile("image/svg+xml", "xml"),
  webp: binaryFile("image/webp"),
  avif: binaryFile("image/avif"),
  ico: binaryFile("image/vnd.microsoft.icon"),
  bmp: binaryFile("image/bmp"),
  // Fonts
  woff: binaryFile("font/woff"),
  woff2: binaryFile("font/woff2"),
  ttf: binaryFile("font/ttf"),
  otf: binaryFile("font/otf")
};
var ALLOWED_FILE_TYPES = Object.fromEntries(
  Object.entries(assetFileTypes).map(([extension, { mimeType }]) => [
    extension,
    mimeType
  ])
);
var ALLOWED_FILE_EXTENSIONS = new Set(
  Object.keys(ALLOWED_FILE_TYPES)
);
var FILE_EXTENSIONS_BY_CATEGORY = (() => {
  const categories = Object.fromEntries(
    MIME_CATEGORIES.map((category) => [category, []])
  );
  Object.entries(ALLOWED_FILE_TYPES).forEach(([ext, mimeType]) => {
    const [category] = mimeType.split("/");
    if (category in categories) {
      categories[category].push(ext);
    }
  });
  return categories;
})();
var extensionToMime = new Map(
  Object.entries(ALLOWED_FILE_TYPES).map(([ext, mime]) => [`.${ext}`, mime])
);
var mimeTypes = new Set(extensionToMime.values());
var mimePatterns = /* @__PURE__ */ new Set([
  ...mimeTypes.values(),
  ...MIME_CATEGORIES.map((category) => `${category}/*`)
]);
var getCategory = (pattern) => {
  const categoryAsString = pattern.split("/")[0];
  const category = MIME_CATEGORIES.find(
    (category2) => category2 === categoryAsString
  );
  if (category === void 0) {
    throw new Error(`Invalid mime pattern: ${pattern}`);
  }
  return category;
};
var IMAGE_EXTENSIONS = FILE_EXTENSIONS_BY_CATEGORY.image;
var IMAGE_MIME_TYPES = IMAGE_EXTENSIONS.map(
  (ext) => ALLOWED_FILE_TYPES[ext]
);
var RESIZABLE_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml"
];
var VIDEO_EXTENSIONS = FILE_EXTENSIONS_BY_CATEGORY.video;
var VIDEO_MIME_TYPES = VIDEO_EXTENSIONS.map(
  (ext) => ALLOWED_FILE_TYPES[ext]
);
var FONT_EXTENSIONS = FILE_EXTENSIONS_BY_CATEGORY.font;
var getMimeTypeByExtension = (extension) => {
  return ALLOWED_FILE_TYPES[extension.toLowerCase()];
};
var getAssetTextEditorLanguage = (asset2) => {
  const fileType = assetFileTypes[asset2.format.toLowerCase()];
  return (fileType == null ? void 0 : fileType.textEditor) || void 0;
};
var isTextFileAsset = (asset2) => getAssetTextEditorLanguage(asset2) !== void 0;
var isMdxFileAsset = (asset2) => asset2.type === "file" && asset2.format.toLowerCase() === "mdx";
var getMimeTypeByFilename = (fileName) => {
  const extension = getFileExtension(fileName);
  if (!extension) {
    return "application/octet-stream";
  }
  return getMimeTypeByExtension(extension) ?? "application/octet-stream";
};
var isResizableImageFileName = (fileName) => RESIZABLE_IMAGE_MIME_TYPES.includes(getMimeTypeByFilename(fileName));
var isAllowedExtension = (extension) => {
  return ALLOWED_FILE_EXTENSIONS.has(
    extension.toLowerCase()
  );
};
var isAllowedMimeCategory = (category) => {
  return MIME_CATEGORIES.includes(category);
};
var acceptToMimePatterns = (accept) => {
  const result = /* @__PURE__ */ new Set();
  if (accept === "") {
    return "*";
  }
  for (const type2 of accept.split(",")) {
    const trimmed = type2.trim();
    if (trimmed === "*" || trimmed === "*/*") {
      return "*";
    }
    if (mimePatterns.has(trimmed)) {
      result.add(trimmed);
      continue;
    }
    const mime = extensionToMime.get(trimmed);
    if (mime === void 0) {
      (0, import_warn_once.default)(
        true,
        `Couldn't not parse accept attribute value: ${trimmed}. Falling back to "*".`
      );
      return "*";
    }
    result.add(mime);
  }
  return result;
};
var acceptToMimeCategories = (accept) => {
  const patterns = acceptToMimePatterns(accept);
  if (patterns === "*") {
    return "*";
  }
  const categories = /* @__PURE__ */ new Set();
  for (const pattern of patterns) {
    categories.add(getCategory(pattern));
  }
  return categories;
};
var getAssetMime = ({
  type: type2,
  format
}) => {
  const lowerFormat = format.toLowerCase();
  const mime = `${type2}/${lowerFormat}`;
  if (mimeTypes.has(mime)) {
    return mime;
  }
  const mime2 = extensionToMime.get(`.${lowerFormat}`);
  if (mime2 === void 0) {
    (0, import_warn_once.default)(
      true,
      `Couldn't determine mime type of asset: ${type2}, ${format}.`
    );
  }
  return mime2;
};
var doesAssetMatchMimePatterns = (asset2, patterns) => {
  var _a8;
  if (patterns === "*") {
    return true;
  }
  const mime = getAssetMime(asset2);
  if (mime !== void 0) {
    if (patterns.has(mime) || patterns.has(`${getCategory(mime)}/*`)) {
      return true;
    }
  }
  if (asset2.type === "file" && asset2.name) {
    const extension = (_a8 = getFileExtension(asset2.name)) == null ? void 0 : _a8.toLowerCase();
    if (extension) {
      const mimeFromExtension = extensionToMime.get(`.${extension}`);
      if (mimeFromExtension) {
        return patterns.has(mimeFromExtension) || patterns.has(`${getCategory(mimeFromExtension)}/*`);
      }
    }
  }
  return false;
};
var InvalidAssetFileNameError = class extends Error {
};
var validateFileName = (fileName) => {
  var _a8;
  const extension = (_a8 = getFileExtension(fileName)) == null ? void 0 : _a8.toLowerCase();
  if (!extension) {
    throw new InvalidAssetFileNameError("File must have an extension");
  }
  if (!isAllowedExtension(extension)) {
    throw new InvalidAssetFileNameError(
      `File type "${extension}" is not allowed. Allowed types: ${Array.from(
        ALLOWED_FILE_EXTENSIONS
      ).join(", ")}`
    );
  }
  const mimeType = getMimeTypeByExtension(extension);
  if (!mimeType) {
    throw new InvalidAssetFileNameError(
      `Could not determine MIME type for extension: ${extension}`
    );
  }
  return { extension, mimeType };
};
var detectAssetType = (fileName) => {
  var _a8;
  const ext = (_a8 = getFileExtension(fileName)) == null ? void 0 : _a8.toLowerCase();
  if (!ext) {
    return "file";
  }
  if (IMAGE_EXTENSIONS.includes(ext)) {
    return "image";
  }
  if (FONT_EXTENSIONS.includes(ext)) {
    return "font";
  }
  if (VIDEO_EXTENSIONS.includes(ext)) {
    return "video";
  }
  return "file";
};
var decodePathFragment = (fragment) => {
  const decoded = decodeURIComponent(fragment);
  if (decoded.includes("..") || decoded.startsWith("/")) {
    throw new Error("Invalid file path");
  }
  return decoded;
};
var getAssetUrl = (asset2, origin) => {
  const path = isResizableImageFileName(asset2.name) ? `/cgi/image/${asset2.name}?format=raw` : `/cgi/asset/${asset2.name}?format=raw`;
  return new URL(path, origin);
};
var extractImageMetadata = (asset2) => {
  if (asset2.type !== "image") {
    return;
  }
  if (asset2.meta.width && asset2.meta.height) {
    return {
      width: asset2.meta.width,
      height: asset2.meta.height
    };
  }
};
var extractFontMetadata = (asset2) => {
  if (asset2.type !== "font") {
    return;
  }
  const metadata = {
    family: asset2.meta.family,
    style: asset2.meta.style
  };
  if ("weight" in asset2.meta) {
    metadata.weight = asset2.meta.weight;
  }
  return metadata;
};
var extractVideoMetadata = (asset2) => {
  if (asset2.type !== "video") {
    return;
  }
  if (asset2.meta.width && asset2.meta.height) {
    return {
      width: asset2.meta.width,
      height: asset2.meta.height
    };
  }
};
var extractFileMetadata = (_asset) => {
  return;
};
var metadataExtractors = {
  image: extractImageMetadata,
  font: extractFontMetadata,
  video: extractVideoMetadata,
  file: extractFileMetadata
};
var toRuntimeAsset = (asset2, origin) => {
  const extractor = metadataExtractors[asset2.type];
  const metadata = extractor(asset2);
  const url2 = getAssetUrl(asset2, origin);
  const relativeUrl = url2.pathname + url2.search;
  return {
    url: relativeUrl,
    ...metadata
  };
};
var toAssetReferenceRuntimeData = (asset2, origin) => {
  const name = formatAssetName(asset2);
  return {
    ...asset2,
    ...toRuntimeAsset(asset2, origin),
    name,
    mimeType: getAssetMime(asset2) ?? getMimeTypeByFilename(name)
  };
};
var normalizeAssetFolderData = ({
  assets: assets2,
  folders
}) => {
  const hierarchy = createAssetFolderHierarchy(
    new Map(folders.map((folder2) => [folder2.id, folder2]))
  );
  return {
    assets: assets2.map((asset2) => {
      if (hierarchy.resolveFolderId(asset2.folderId) === asset2.folderId) {
        return asset2;
      }
      const { folderId: _orphanedFolderId, ...rootAsset } = asset2;
      return rootAsset;
    }),
    folders: Array.from(folders)
  };
};
var LOCAL_RESOURCE_PREFIX = "$resources";
var sitemapResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/sitemap.xml`;
var currentDateResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/current-date`;
var assetsResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/assets`;
var assetsApiUrl = "/rest/assets";
var assetsUploadsApiUrl = `${assetsApiUrl}/uploads`;
var assetsFoldersApiUrl = `${assetsApiUrl}/folders`;
var assetsQueryApiUrl = `${assetsApiUrl}/query`;
var assetsIndexRefreshApiUrl = `${assetsApiUrl}/index/refresh`;
var assetsFieldCatalogApiUrl = `${assetsApiUrl}/field-catalog`;
var assetsOpenApiUrl = `${assetsApiUrl}/openapi.json`;
var assetsQuerySchemaApiUrl = `${assetsApiUrl}/query-schema.json`;
var createAssetResourceRequest = (request) => ({
  name: "assets",
  control: "system",
  method: "post",
  url: assetsResourceUrl,
  searchParams: [],
  headers: [{ name: "content-type", value: "application/json" }],
  body: assetQueryRequest.parse(request)
});
var hasAssetsResourceUrl = (resource3) => resource3.control === "system" && parseStaticStringExpression(resource3.url) === assetsResourceUrl;
var isAssetsResource = (resource3) => resource3.method === "post" && hasAssetsResourceUrl(resource3);
var toContentCompilationWhere = (where) => mapQueryWhere(where, (condition) => {
  const value = parseJsonExpression(condition.value);
  if (value !== void 0) {
    return {
      field: condition.field,
      operator: condition.operator,
      value: {
        type: "literal",
        value
      }
    };
  }
  return {
    field: condition.field,
    operator: condition.operator,
    value: { type: "dynamic" }
  };
});
var toContentCompilationInteger = (expression) => {
  const value = parseJsonExpression(expression);
  if (Number.isSafeInteger(value) && Number(value) >= 0) {
    return { type: "literal", value };
  }
  return { type: "dynamic" };
};
var createAssetContentCompilationQuery = ({
  resourceId: resourceId2,
  configuration
}) => ({
  id: resourceId2,
  result: configuration.result,
  where: toContentCompilationWhere(configuration.where),
  sort: configuration.sort,
  limit: toContentCompilationInteger(configuration.limit),
  offset: toContentCompilationInteger(configuration.offset),
  output: configuration.output,
  content: configuration.content
});
var createReachableAssetContentCompilationPlanResult = ({
  props: props2,
  dataSources: dataSources2,
  resources: resources2
}) => {
  const reachableResourceIds = /* @__PURE__ */ new Set();
  for (const prop2 of props2) {
    if (prop2.type === "resource") {
      reachableResourceIds.add(prop2.value);
    }
  }
  for (const dataSource2 of dataSources2) {
    if (dataSource2.type === "resource") {
      reachableResourceIds.add(dataSource2.resourceId);
    }
  }
  const queries = [];
  const issues = [];
  for (const resource3 of resources2) {
    if (reachableResourceIds.has(resource3.id) === false || isAssetsResource(resource3) === false) {
      continue;
    }
    const parsedConfiguration = parseStructuredAssetQueryResourceBodyResult(
      resource3.body
    );
    if (parsedConfiguration.success === false) {
      issues.push({
        resourceId: resource3.id,
        message: parsedConfiguration.message
      });
      continue;
    }
    const configuration = parsedConfiguration.value;
    queries.push(
      createAssetContentCompilationQuery({
        resourceId: resource3.id,
        configuration
      })
    );
  }
  return { plan: createContentCompilationPlan(queries), issues };
};
var createReachableAssetContentCompilationPlan = (input2) => {
  const result = createReachableAssetContentCompilationPlanResult(input2);
  if (result.issues.length > 0) {
    throw new Error(
      result.issues.map(
        ({ resourceId: resourceId2, message }) => `Assets resource ${JSON.stringify(resourceId2)} has an invalid query configuration: ${message}`
      ).join("\n")
    );
  }
  return result.plan;
};
var assetQuerySourceCodec = createQuerySourceCodec(assetQuerySourceDefinition);
var createDefaultStructuredAssetQueryResourceConfiguration = () => createStructuredQuery(
  assetQuerySourceDefinition
);
var parseStructuredAssetQueryResourceBodyResult = (body2) => {
  const request = parseExpressionObject(body2 ?? "");
  if (request === void 0) {
    return {
      success: false,
      message: "Stored Assets query body is not a valid object expression."
    };
  }
  const unsupportedFields = [...request.keys()].filter(
    (field) => field !== "query"
  );
  if (unsupportedFields.length > 0) {
    return {
      success: false,
      message: `Stored Assets query body has ${unsupportedFields.length === 1 ? "an unsupported field" : "unsupported fields"}: ${unsupportedFields.map((field) => JSON.stringify(field)).join(", ")}.`
    };
  }
  const query = request.get("query");
  if (query === void 0) {
    return {
      success: false,
      message: 'Stored Assets query body is missing the "query" field.'
    };
  }
  const parsed = assetQuerySourceCodec.parse(query);
  if (parsed.success === false) {
    return {
      success: false,
      message: `Stored Assets query is invalid: ${parsed.message}`
    };
  }
  if (hasAssetQueryOutput(parsed.value) === false) {
    return {
      success: false,
      message: "Stored Assets query is invalid: Select at least one output."
    };
  }
  return { success: true, value: parsed.value };
};
var parseStructuredAssetQueryResourceBody = (body2) => {
  const result = parseStructuredAssetQueryResourceBodyResult(body2);
  return result.success ? result.value : void 0;
};
var createStructuredAssetQueryResourceBody = ({
  result = "many",
  where,
  sort,
  limit,
  offset,
  output = defaultAssetResourceOutputSelection,
  content
}) => {
  if (hasAssetQueryOutput({ output, content }) === false) {
    throw new Error("Select at least one asset query output");
  }
  const query = assetQuerySourceCodec.format({
    result,
    where,
    sort,
    limit,
    offset,
    output,
    content: assetResourceContentOptions.parse(content)
  });
  const fields = parseExpressionObject(query);
  if (fields === void 0) {
    throw new Error("Assets query could not be serialized");
  }
  if (result !== "many") {
    fields.delete("limit");
    fields.delete("offset");
  }
  return generateObjectExpression(
    /* @__PURE__ */ new Map([["query", `(${generateObjectExpression(fields)})`]])
  );
};
var normalize_css_exports = {};
__export(normalize_css_exports, {
  a: () => a2,
  address: () => address,
  article: () => article,
  aside: () => aside,
  b: () => b3,
  body: () => body,
  button: () => button,
  checkbox: () => checkbox,
  code: () => code2,
  div: () => div,
  figure: () => figure,
  footer: () => footer,
  form: () => form,
  h1: () => h1,
  h2: () => h2,
  h3: () => h3,
  h4: () => h4,
  h5: () => h5,
  h6: () => h6,
  header: () => header,
  hr: () => hr,
  html: () => html,
  i: () => i,
  img: () => img,
  input: () => input,
  kbd: () => kbd,
  label: () => label,
  legend: () => legend,
  li: () => li,
  main: () => main,
  nav: () => nav,
  ol: () => ol,
  optgroup: () => optgroup,
  p: () => p2,
  pre: () => pre,
  progress: () => progress,
  radio: () => radio2,
  samp: () => samp,
  section: () => section,
  select: () => select2,
  small: () => small,
  span: () => span,
  strong: () => strong,
  sub: () => sub,
  summary: () => summary,
  sup: () => sup,
  table: () => table,
  textarea: () => textarea,
  time: () => time,
  ul: () => ul
});
var div = [
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var address = div;
var article = div;
var aside = div;
var figure = div;
var footer = div;
var header = div;
var main = div;
var nav = div;
var section = div;
var form = div;
var label = div;
var time = div;
var h1 = div;
var h2 = div;
var h3 = div;
var h4 = div;
var h5 = div;
var h6 = div;
var i = div;
var img = div;
var a2 = div;
var li = div;
var ul = div;
var ol = div;
var p2 = div;
var span = div;
var html = [
  { property: "display", value: { type: "keyword", value: "grid" } },
  { property: "min-height", value: { type: "unit", unit: "%", value: 100 } },
  { property: "grid-template-rows", value: { type: "keyword", value: "auto" } },
  {
    property: "grid-template-columns",
    value: { type: "unit", unit: "fr", value: 1 }
  },
  {
    property: "font-family",
    value: { type: "fontFamily", value: ["Arial", "Roboto", "sans-serif"] }
  },
  { property: "font-size", value: { type: "unit", unit: "px", value: 16 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 1.2 }
  },
  {
    property: "white-space-collapse",
    value: { type: "keyword", value: "preserve" }
  }
];
var body = [
  { property: "margin-top", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "margin-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "min-width", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "-webkit-font-smoothing",
    value: { type: "keyword", value: "antialiased" }
  },
  {
    property: "-moz-osx-font-smoothing",
    value: { type: "keyword", value: "grayscale" }
  }
];
var hr = [
  { property: "height", value: { type: "unit", unit: "number", value: 0 } },
  { property: "color", value: { type: "keyword", value: "inherit" } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var b3 = [
  {
    property: "font-weight",
    value: { type: "unit", unit: "number", value: 700 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var strong = b3;
var code2 = [
  {
    property: "font-family",
    value: {
      type: "fontFamily",
      value: [
        "ui-monospace",
        "SFMono-Regular",
        "Consolas",
        "Liberation Mono",
        "Menlo",
        "monospace"
      ]
    }
  },
  { property: "font-size", value: { type: "unit", unit: "em", value: 1 } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var kbd = code2;
var samp = code2;
var pre = code2;
var small = [
  { property: "font-size", value: { type: "unit", unit: "%", value: 80 } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var sub = [
  { property: "font-size", value: { type: "unit", unit: "%", value: 75 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "position", value: { type: "keyword", value: "relative" } },
  { property: "vertical-align", value: { type: "keyword", value: "baseline" } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "bottom", value: { type: "unit", unit: "em", value: -0.25 } }
];
var sup = [
  { property: "font-size", value: { type: "unit", unit: "%", value: 75 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "position", value: { type: "keyword", value: "relative" } },
  { property: "vertical-align", value: { type: "keyword", value: "baseline" } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "top", value: { type: "unit", unit: "em", value: -0.5 } }
];
var table = [
  {
    property: "text-indent",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "border-top-color",
    value: { type: "keyword", value: "inherit" }
  },
  {
    property: "border-right-color",
    value: { type: "keyword", value: "inherit" }
  },
  {
    property: "border-bottom-color",
    value: { type: "keyword", value: "inherit" }
  },
  {
    property: "border-left-color",
    value: { type: "keyword", value: "inherit" }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var input = [
  { property: "font-family", value: { type: "keyword", value: "inherit" } },
  { property: "font-size", value: { type: "unit", unit: "%", value: 100 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 1.15 }
  },
  { property: "margin-top", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "margin-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "border-top-style", value: { type: "keyword", value: "solid" } },
  {
    property: "border-right-style",
    value: { type: "keyword", value: "solid" }
  },
  {
    property: "border-bottom-style",
    value: { type: "keyword", value: "solid" }
  },
  { property: "border-left-style", value: { type: "keyword", value: "solid" } }
];
var textarea = input;
var optgroup = [
  { property: "font-family", value: { type: "keyword", value: "inherit" } },
  { property: "font-size", value: { type: "unit", unit: "%", value: 100 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 1.15 }
  },
  { property: "margin-top", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "margin-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var radio2 = [
  { property: "font-family", value: { type: "keyword", value: "inherit" } },
  { property: "font-size", value: { type: "unit", unit: "%", value: 100 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 1.15 }
  },
  { property: "margin-top", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "margin-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "border-top-style", value: { type: "keyword", value: "none" } },
  { property: "border-right-style", value: { type: "keyword", value: "none" } },
  {
    property: "border-bottom-style",
    value: { type: "keyword", value: "none" }
  },
  { property: "border-left-style", value: { type: "keyword", value: "none" } }
];
var checkbox = radio2;
var button = [
  { property: "font-family", value: { type: "keyword", value: "inherit" } },
  { property: "font-size", value: { type: "unit", unit: "%", value: 100 } },
  {
    property: "line-height",
    value: { type: "unit", unit: "number", value: 1.15 }
  },
  { property: "margin-top", value: { type: "unit", unit: "number", value: 0 } },
  {
    property: "margin-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "margin-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } },
  { property: "border-top-style", value: { type: "keyword", value: "solid" } },
  {
    property: "border-right-style",
    value: { type: "keyword", value: "solid" }
  },
  {
    property: "border-bottom-style",
    value: { type: "keyword", value: "solid" }
  },
  { property: "border-left-style", value: { type: "keyword", value: "solid" } },
  { property: "text-transform", value: { type: "keyword", value: "none" } }
];
var select2 = button;
var legend = [
  {
    property: "padding-top",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "padding-right",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "padding-bottom",
    value: { type: "unit", unit: "number", value: 0 }
  },
  {
    property: "padding-left",
    value: { type: "unit", unit: "number", value: 0 }
  },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var progress = [
  { property: "vertical-align", value: { type: "keyword", value: "baseline" } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var summary = [
  { property: "display", value: { type: "keyword", value: "list-item" } },
  { property: "box-sizing", value: { type: "keyword", value: "border-box" } }
];
var managedFormIdFieldName = `ws--managed-form-id`;
var managedFormRequestParamName = `ws--managed-form-request`;
var managedFormEndpointPrefix = "/__ws-form";
var managedFormArrayNamesFieldName = `ws--managed-form-array-names`;
var formBotFieldName = `ws--form-bot`;
var formIdFieldName = `ws--form-id`;
var maxFormActions = 10;
var resourceFormActionUrl = "?__webstudio__=resources";
var navigationFormActionUrl = "?__webstudio__=navigate";
var isFormSubmission = (value) => Array.isArray(value) && value.every(
  (action2) => typeof action2 === "object" && action2 !== null && typeof action2.dataSourceId === "string"
);
var validateFormSubmission = (actions) => {
  if (actions.length === 0) {
    return "Select at least one Resource action";
  }
  if (actions.length > maxFormActions) {
    return `Select no more than ${maxFormActions} Resource actions`;
  }
  if (new Set(actions.map((action2) => action2.dataSourceId)).size !== actions.length) {
    return "Select each Resource only once";
  }
};
var getFormActions = (actions) => actions.map((action2) => action2.dataSourceId);
var formDataParameterName = "formData";
var browserInfoParameterName = "browserInfo";
var internalFormFieldNames = /* @__PURE__ */ new Set([
  // Remove this field with the deprecated Webhook Form; the remaining fields serve Form.
  formIdFieldName,
  managedFormIdFieldName,
  managedFormArrayNamesFieldName,
  formBotFieldName
]);
var maxFormRequestBytes = 25 * 1024 * 1024;
var isJsonObject = (value) => typeof value === "object" && value !== null && Array.isArray(value) === false;
var appendJsonPath = (path, key) => typeof key === "number" ? `${path}[${key}]` : /^[A-Za-z_$][\w$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
var getJsonLdTypes = (value) => typeof value === "string" ? [value] : Array.isArray(value) && value.every((item) => typeof item === "string") ? value : [];
var pushKeywordTypeError = (diagnostics, path, message) => {
  diagnostics.push({
    severity: "error",
    code: "invalid-keyword-value",
    path,
    message
  });
};
var escapeJsonLdScriptText = (value) => value.replace(/</g, "\\u003c");
var validateContextTermDefinition = (definition, path, diagnostics) => {
  if (definition === null || typeof definition === "string" || isJsonObject(definition)) {
    if (isJsonObject(definition) && definition["@context"] !== void 0) {
      validateContext(
        definition["@context"],
        appendJsonPath(path, "@context"),
        diagnostics
      );
    }
    return;
  }
  diagnostics.push({
    severity: "error",
    code: "invalid-context",
    path,
    message: "JSON-LD context terms must map to a string, object, or null."
  });
};
var validateContext = (context, path, diagnostics) => {
  if (context === null || typeof context === "string") {
    return;
  }
  if (Array.isArray(context)) {
    context.forEach(
      (item, index) => validateContext(item, appendJsonPath(path, index), diagnostics)
    );
    return;
  }
  if (isJsonObject(context) === false) {
    diagnostics.push({
      severity: "error",
      code: "invalid-context",
      path,
      message: "@context must be a string, object, array of contexts, or null."
    });
    return;
  }
  for (const keyword of ["@base", "@vocab", "@language"]) {
    if (context[keyword] !== void 0 && context[keyword] !== null && typeof context[keyword] !== "string") {
      diagnostics.push({
        severity: "error",
        code: "invalid-context",
        path: appendJsonPath(path, keyword),
        message: `${keyword} must be a string or null.`
      });
    }
  }
  if (context["@direction"] !== void 0 && context["@direction"] !== null && context["@direction"] !== "ltr" && context["@direction"] !== "rtl") {
    diagnostics.push({
      severity: "error",
      code: "invalid-context",
      path: appendJsonPath(path, "@direction"),
      message: '@direction must be "ltr", "rtl", or null.'
    });
  }
  if (context["@propagate"] !== void 0 && typeof context["@propagate"] !== "boolean") {
    diagnostics.push({
      severity: "error",
      code: "invalid-context",
      path: appendJsonPath(path, "@propagate"),
      message: "@propagate must be a boolean."
    });
  }
  if (context["@version"] !== void 0 && context["@version"] !== 1.1) {
    diagnostics.push({
      severity: "error",
      code: "invalid-context",
      path: appendJsonPath(path, "@version"),
      message: "@version must be 1.1."
    });
  }
  for (const [term, definition] of Object.entries(context)) {
    if (term.startsWith("@")) {
      continue;
    }
    validateContextTermDefinition(
      definition,
      appendJsonPath(path, term),
      diagnostics
    );
  }
};
var validateNestedValues = (value, path, diagnostics) => {
  if (isJsonObject(value)) {
    validateNode(value, path, diagnostics);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      if (isJsonObject(item) || Array.isArray(item)) {
        validateNestedValues(item, appendJsonPath(path, index), diagnostics);
      }
    });
  }
};
var validateNode = (value, path, diagnostics) => {
  if (Array.isArray(value)) {
    value.forEach(
      (item, index) => validateNode(item, appendJsonPath(path, index), diagnostics)
    );
    return;
  }
  if (isJsonObject(value) === false) {
    diagnostics.push({
      severity: "error",
      code: "invalid-root",
      path,
      message: "JSON-LD nodes must be objects."
    });
    return;
  }
  if (value["@context"] !== void 0) {
    validateContext(
      value["@context"],
      appendJsonPath(path, "@context"),
      diagnostics
    );
  }
  const typeValue = value["@type"];
  if (typeValue !== void 0 && (getJsonLdTypes(typeValue).length === 0 || Array.isArray(typeValue) && typeValue.length === 0)) {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@type"),
      "@type must be a non-empty string or array of strings."
    );
  }
  if (value["@id"] !== void 0 && typeof value["@id"] !== "string") {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@id"),
      "@id must be a string."
    );
  }
  if (value["@graph"] !== void 0 && isJsonObject(value["@graph"]) === false && Array.isArray(value["@graph"]) === false) {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@graph"),
      "@graph must be an object or array of objects."
    );
  }
  if (value["@language"] !== void 0 && value["@language"] !== null && typeof value["@language"] !== "string") {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@language"),
      "@language must be a string or null."
    );
  }
  if (value["@nest"] !== void 0 && isJsonObject(value["@nest"]) === false && (Array.isArray(value["@nest"]) === false || value["@nest"].every(isJsonObject) === false)) {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@nest"),
      "@nest must be an object or array of objects."
    );
  }
  if (value["@reverse"] !== void 0 && isJsonObject(value["@reverse"]) === false) {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@reverse"),
      "@reverse must be an object."
    );
  }
  for (const keyword of ["@index"]) {
    if (value[keyword] !== void 0 && typeof value[keyword] !== "string") {
      pushKeywordTypeError(
        diagnostics,
        appendJsonPath(path, keyword),
        `${keyword} must be a string.`
      );
    }
  }
  if (value["@direction"] !== void 0 && value["@direction"] !== "ltr" && value["@direction"] !== "rtl" && value["@direction"] !== null) {
    pushKeywordTypeError(
      diagnostics,
      appendJsonPath(path, "@direction"),
      '@direction must be "ltr", "rtl", or null.'
    );
  }
  if ("@value" in value) {
    const invalidKeys = ["@id", "@graph", "@list", "@set", "@reverse"].filter(
      (key) => key in value
    );
    const isJsonLiteral = value["@type"] === "@json";
    const hasStructuredValue = typeof value["@value"] === "object" && value["@value"] !== null;
    if (invalidKeys.length > 0 || hasStructuredValue && isJsonLiteral === false || "@type" in value && value["@type"] !== "@json" && ("@language" in value || "@direction" in value)) {
      diagnostics.push({
        severity: "error",
        code: "invalid-value-object",
        path,
        message: "A JSON-LD value object has an incompatible keyword or @value shape."
      });
    }
  }
  for (const [property, propertyValue] of Object.entries(value)) {
    const propertyPath = appendJsonPath(path, property);
    if (property === "@context") {
      continue;
    }
    if (["@graph", "@included", "@nest", "@reverse"].includes(property)) {
      validateNode(propertyValue, propertyPath, diagnostics);
      continue;
    }
    if (property.startsWith("@")) {
      if (["@list", "@set"].includes(property)) {
        validateNestedValues(propertyValue, propertyPath, diagnostics);
      }
      continue;
    }
    validateNestedValues(propertyValue, propertyPath, diagnostics);
  }
};
var isJsonLdData = (value, ancestors) => {
  if (value === null || typeof value === "string" || typeof value === "boolean" || typeof value === "number" && Number.isFinite(value)) {
    return true;
  }
  if (typeof value !== "object" || value === null || ancestors.has(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  if (Array.isArray(value) === false && prototype !== Object.prototype) {
    return false;
  }
  ancestors.add(value);
  const isValid = Array.isArray(value) ? value.every((item) => isJsonLdData(item, ancestors)) : Object.values(value).every((item) => isJsonLdData(item, ancestors));
  ancestors.delete(value);
  return isValid;
};
var isJsonLdValue = (value) => (Array.isArray(value) || isJsonObject(value)) && isJsonLdData(value, /* @__PURE__ */ new Set());
var parseJsonLd = (input2) => {
  try {
    const value = typeof input2 === "string" ? JSON.parse(input2) : input2;
    if (isJsonLdValue(value)) {
      return { success: true, value };
    }
  } catch {
  }
  return { success: false };
};
var validateJsonLd = (input2) => {
  const parsed = parseJsonLd(input2);
  if (parsed.success === false) {
    return {
      success: false,
      diagnostics: [
        {
          severity: "error",
          code: typeof input2 === "string" ? "invalid-json" : "invalid-root",
          path: "$",
          message: "JSON-LD must be a valid JSON object or array."
        }
      ]
    };
  }
  const diagnostics = [];
  validateNode(parsed.value, "$", diagnostics);
  if (diagnostics.length > 0) {
    return { success: false, value: parsed.value, diagnostics };
  }
  return { success: true, value: parsed.value, diagnostics };
};
var hasTopLevelJsonLdContext = (value) => {
  if (Array.isArray(value)) {
    return value.some(
      (item) => typeof item === "object" && item !== null && "@context" in item
    );
  }
  return "@context" in value;
};
var tagProperty = "data-ws-tag";
var rootComponent = "ws:root";
var rootMeta = {
  label: "Global root",
  icon: SettingsIcon,
  presetStyle: {
    html
  }
};
var elementComponent = "ws:element";
var elementMeta = {
  selectionReveal: { type: "native-option" },
  label: "Element",
  // convert [object Module] to [object Object] to enable structured cloning
  presetStyle: { ...normalize_css_exports },
  initialProps: [tagProperty, "id", "class"],
  props: {
    [tagProperty]: {
      type: "string",
      control: "tag",
      required: true,
      options: tags
    }
  }
};
var portalComponent = "Slot";
var collectionComponent = "ws:collection";
var collectionDescription = "Use Collection when an array or object from a resource or data variable should render repeated UI. Collection iterates the complete value and renders its child structure once for every item, exposing the current item and key to descendants.";
var collectionMeta = {
  label: "Collection",
  description: collectionDescription,
  icon: ListViewIcon,
  contentModel: {
    category: "instance",
    children: ["instance"]
  },
  initialProps: ["data"],
  props: {
    data: {
      required: true,
      control: "json",
      type: "json"
    },
    item: {
      required: false,
      control: "text",
      type: "string"
    },
    itemKey: {
      required: false,
      control: "text",
      type: "string"
    }
  }
};
var descendantComponent = "ws:descendant";
var descendantMeta = {
  label: "Descendant",
  icon: PaintBrushIcon,
  contentModel: {
    category: "none",
    children: []
  },
  // @todo infer possible presets
  presetStyle: {},
  initialProps: ["selector"],
  props: {
    selector: {
      required: true,
      type: "string",
      control: "select",
      options: [
        " p",
        " h1",
        " h2",
        " h3",
        " h4",
        " h5",
        " h6",
        " :where(strong, b)",
        " :where(em, i)",
        " a",
        " img",
        " blockquote",
        " code",
        " :where(ul, ol)",
        " li",
        " hr"
      ]
    }
  }
};
var blockComponent = "ws:block";
var blockBodyComponent = "ws:content-block-body";
var blockTemplateComponent = "ws:block-template";
var blockBodyMeta = {
  category: "hidden",
  label: "Content Block Body",
  contentModel: {
    category: "none",
    children: ["instance"]
  }
};
var blockTemplateMeta = {
  icon: AddTemplateInstanceIcon,
  contentModel: {
    category: "none",
    children: ["instance"]
  }
};
var blockMeta = {
  label: "Content Block",
  icon: ContentBlockIcon,
  contentModel: {
    category: "instance",
    children: [blockBodyComponent, blockTemplateComponent, "instance"],
    descendants: [blockBodyComponent]
  },
  initialProps: [contentBlockSourceProp],
  props: {
    [contentBlockSourceProp]: {
      type: "string",
      control: "file",
      label: "Source",
      description: "Create an .mdx file in Assets, then select or bind it here.",
      required: false,
      accept: ".mdx",
      contentMode: false
    }
  }
};
var coreMetas = {
  [rootComponent]: rootMeta,
  [elementComponent]: elementMeta,
  [collectionComponent]: collectionMeta,
  [descendantComponent]: descendantMeta,
  [blockComponent]: blockMeta,
  [blockBodyComponent]: blockBodyMeta,
  [blockTemplateComponent]: blockTemplateMeta
};
var isCoreComponent = (component) => component === rootComponent || component === elementComponent || component === collectionComponent || component === descendantComponent || component === blockComponent || component === blockBodyComponent || component === blockTemplateComponent;
var isComponentDetachable = (component) => component !== rootComponent && component !== blockBodyComponent && component !== blockTemplateComponent && component !== descendantComponent;
var ROOT_INSTANCE_ID = ":root";
var getParentInstanceById = (instances2) => {
  const parentInstanceById = /* @__PURE__ */ new Map();
  for (const instance22 of instances2.values()) {
    if (instance22.component === "Slot") {
      continue;
    }
    for (const child of instance22.children ?? []) {
      if (child.type === "id") {
        parentInstanceById.set(child.value, instance22.id);
      }
    }
  }
  return parentInstanceById;
};
var traverseInstances = (instances2, instanceId3, callback, visited = /* @__PURE__ */ new Set()) => {
  if (visited.has(instanceId3)) {
    return;
  }
  visited.add(instanceId3);
  const instance22 = instances2.get(instanceId3);
  if (instance22 === void 0) {
    return;
  }
  const skipTraversingChildren = callback(instance22);
  if (skipTraversingChildren === false) {
    return;
  }
  for (const child of instance22.children) {
    if (child.type === "id") {
      traverseInstances(instances2, child.value, callback, visited);
    }
  }
};
var findTreeInstanceIds = (instances2, rootInstanceId) => {
  const ids = /* @__PURE__ */ new Set([rootInstanceId]);
  traverseInstances(instances2, rootInstanceId, (instance22) => {
    ids.add(instance22.id);
  });
  return ids;
};
var findTreeInstanceIdsExcludingSubtrees = (instances2, rootInstanceId, excludedRootIds) => {
  const ids = /* @__PURE__ */ new Set([rootInstanceId]);
  traverseInstances(instances2, rootInstanceId, (instance22) => {
    if (excludedRootIds.has(instance22.id)) {
      ids.delete(instance22.id);
      return false;
    }
    ids.add(instance22.id);
  });
  return ids;
};
var findTreeInstanceIdsExcludingSlotDescendants = (instances2, rootInstanceId) => {
  const ids = /* @__PURE__ */ new Set([rootInstanceId]);
  traverseInstances(instances2, rootInstanceId, (instance22) => {
    ids.add(instance22.id);
    if (instance22.component === "Slot") {
      return false;
    }
  });
  return ids;
};
var findTreeInstanceIdsExcludingBlockTemplates = (instances2, rootInstanceId) => {
  const ids = /* @__PURE__ */ new Set();
  traverseInstances(instances2, rootInstanceId, (instance22) => {
    if (instance22.component === blockTemplateComponent) {
      return false;
    }
    ids.add(instance22.id);
  });
  return ids;
};
var findChildReferenceIndex = (children, instanceId3) => children.findIndex(
  (child) => child.type === "id" && child.value === instanceId3
);
var findParentInstanceReference = (instances2, instanceId3) => {
  for (const instance22 of instances2.values()) {
    const childIndex = findChildReferenceIndex(instance22.children, instanceId3);
    if (childIndex !== -1) {
      return { instance: instance22, childIndex };
    }
  }
};
var parseComponentName = (componentName) => {
  const parts = componentName.split(":");
  let namespace;
  let name;
  if (parts.length === 1) {
    [name] = parts;
  } else {
    [namespace, name] = parts;
  }
  return [namespace, name];
};
var getPreferredComponentNamespaceJsxPrefix = (namespace) => {
  if (namespace.includes("radix")) {
    return "Radix";
  }
  if (namespace.includes("animation")) {
    return "Animation";
  }
  return "Library";
};
var getQualifiedComponentNamespaceJsxPrefix = (namespace) => pascalCase(namespace.replaceAll("/", "-"));
var getComponentJsxName = ({
  component,
  components
}) => {
  const [namespace, exportName] = parseComponentName(component);
  const matches = Array.from(components).filter(
    (candidate) => parseComponentName(candidate)[1] === exportName
  );
  if (matches.length === 1 || namespace === void 0) {
    return exportName;
  }
  const preferredPrefix = getPreferredComponentNamespaceJsxPrefix(namespace);
  const preferredPrefixMatches = matches.filter((candidate) => {
    const [candidateNamespace] = parseComponentName(candidate);
    return candidateNamespace !== void 0 && getPreferredComponentNamespaceJsxPrefix(candidateNamespace) === preferredPrefix;
  });
  const prefix = preferredPrefixMatches.length === 1 ? preferredPrefix : getQualifiedComponentNamespaceJsxPrefix(namespace);
  return `${prefix}${exportName}`;
};
var getComponentByJsxName = ({
  name,
  components
}) => {
  const candidates = Array.from(components);
  const exact = candidates.filter(
    (component) => parseComponentName(component)[1] === name
  );
  if (exact.length === 1) {
    return exact[0];
  }
  const core = exact.filter(
    (component) => parseComponentName(component)[0] === void 0
  );
  if (core.length === 1) {
    return core[0];
  }
  const aliases = candidates.filter(
    (component) => getComponentJsxName({ component, components: candidates }) === name
  );
  return aliases.length === 1 ? aliases[0] : void 0;
};
var getInstanceName = ({
  instance: instance22,
  metas,
  fallbackName
}) => {
  var _a8;
  if (instance22.label) {
    return instance22.label;
  }
  if (instance22.component === elementComponent && instance22.tag) {
    return `<${instance22.tag}>`;
  }
  return ((_a8 = metas == null ? void 0 : metas.get(instance22.component)) == null ? void 0 : _a8.label) || fallbackName || parseComponentName(instance22.component)[1];
};
var unresolvedHtmlTagIdsByIndex = /* @__PURE__ */ new WeakMap();
var getHtmlTagsFromProps = (props2) => {
  const tags2 = /* @__PURE__ */ new Map();
  const unresolvedIds = /* @__PURE__ */ new Set();
  for (const prop2 of props2.values()) {
    if (prop2.name !== "tag") {
      continue;
    }
    if (tags2.has(prop2.instanceId) || prop2.type !== "string") {
      unresolvedIds.add(prop2.instanceId);
    }
    if (prop2.type === "string") {
      tags2.set(prop2.instanceId, prop2.value);
    }
  }
  unresolvedHtmlTagIdsByIndex.set(tags2, unresolvedIds);
  return tags2;
};
var ambiguousProp = Symbol("ambiguous prop");
var findUniqueInstanceProp = ({
  props: props2,
  instanceId: instanceId3,
  name
}) => {
  let result;
  for (const prop2 of (props2 == null ? void 0 : props2.values()) ?? []) {
    if (prop2.instanceId !== instanceId3 || prop2.name !== name) {
      continue;
    }
    if (result !== void 0) {
      return ambiguousProp;
    }
    result = prop2;
  }
  return result;
};
var getHtmlTagFromInstance = ({
  instance: instance22,
  metas,
  props: props2,
  htmlTagsByInstanceId
}) => {
  var _a8;
  if (instance22.component === "XmlNode") {
    return;
  }
  if (instance22.tag !== void 0) {
    return instance22.tag;
  }
  if (htmlTagsByInstanceId !== void 0) {
    const unresolvedIds = unresolvedHtmlTagIdsByIndex.get(htmlTagsByInstanceId);
    if (unresolvedIds == null ? void 0 : unresolvedIds.has(instance22.id)) {
      return;
    }
    if (htmlTagsByInstanceId.has(instance22.id)) {
      return htmlTagsByInstanceId.get(instance22.id);
    }
  } else {
    const tagProp = findUniqueInstanceProp({
      props: props2,
      instanceId: instance22.id,
      name: "tag"
    });
    if (tagProp === ambiguousProp || tagProp && tagProp.type !== "string") {
      return;
    }
    if ((tagProp == null ? void 0 : tagProp.type) === "string") {
      return tagProp.value;
    }
  }
  const meta = metas.get(instance22.component);
  if ((meta == null ? void 0 : meta.renderedTag) !== void 0) {
    const tagProp = findUniqueInstanceProp({
      props: props2,
      instanceId: instance22.id,
      name: meta.renderedTag.prop
    });
    if (tagProp === void 0) {
      return meta.renderedTag.default;
    }
    if (tagProp === ambiguousProp) {
      return;
    }
    const propMeta2 = (_a8 = meta.props) == null ? void 0 : _a8[meta.renderedTag.prop];
    if (propMeta2 === void 0 || tagProp.type !== propMeta2.type) {
      return;
    }
    return meta.renderedTag.values[String(tagProp.value)];
  }
  const metaTag = Object.keys((meta == null ? void 0 : meta.presetStyle) ?? {}).at(0);
  return metaTag;
};
var getIndexesWithinAncestors = (metas, instances2, rootIds) => {
  const ancestors = /* @__PURE__ */ new Set();
  for (const meta of metas.values()) {
    if (meta.indexWithinAncestor !== void 0) {
      ancestors.add(meta.indexWithinAncestor);
    }
  }
  const indexes = /* @__PURE__ */ new Map();
  const traverseInstances2 = (instances3, instanceId3, latestIndexes2 = /* @__PURE__ */ new Map()) => {
    const instance22 = instances3.get(instanceId3);
    if (instance22 === void 0) {
      return;
    }
    const meta = metas.get(instance22.component);
    if (ancestors.has(instance22.component)) {
      latestIndexes2 = new Map(latestIndexes2);
      latestIndexes2.set(instance22.component, /* @__PURE__ */ new Map());
    }
    if (instance22.component === blockTemplateComponent) {
      latestIndexes2 = new Map(latestIndexes2);
      for (const key of latestIndexes2.keys()) {
        latestIndexes2.set(key, /* @__PURE__ */ new Map());
      }
    }
    if ((meta == null ? void 0 : meta.indexWithinAncestor) !== void 0) {
      const ancestorIndexes = latestIndexes2.get(meta.indexWithinAncestor);
      if (ancestorIndexes) {
        let index = ancestorIndexes.get(instance22.component) ?? -1;
        index += 1;
        ancestorIndexes.set(instance22.component, index);
        indexes.set(instance22.id, index);
      }
    }
    for (const child of instance22.children) {
      if (child.type === "id") {
        traverseInstances2(instances3, child.value, latestIndexes2);
      }
    }
  };
  const latestIndexes = /* @__PURE__ */ new Map();
  for (const instanceId3 of rootIds) {
    traverseInstances2(instances2, instanceId3, latestIndexes);
  }
  return indexes;
};
var SYSTEM_VARIABLE_ID = ":system";
var systemParameter = {
  id: SYSTEM_VARIABLE_ID,
  scopeInstanceId: ROOT_INSTANCE_ID,
  type: "parameter",
  name: "system"
};
var dataSourceVariablePrefix = "$ws$dataSource$";
var encodeDataVariableId = (id) => {
  if (id === SYSTEM_VARIABLE_ID) {
    return "$ws$system";
  }
  const encoded = id.replaceAll("-", "__DASH__");
  return `${dataSourceVariablePrefix}${encoded}`;
};
var decodeDataVariableId = (name) => {
  if (name === "$ws$system") {
    return SYSTEM_VARIABLE_ID;
  }
  if (name.startsWith(dataSourceVariablePrefix)) {
    const encoded = name.slice(dataSourceVariablePrefix.length);
    return encoded.replaceAll("__DASH__", "-");
  }
  return;
};
var generateExpression = ({
  expression,
  dataSources: dataSources2,
  usedDataSources,
  scope
}) => transpileExpression({
  expression,
  executable: true,
  replaceVariable: (identifier) => {
    const depId = decodeDataVariableId(identifier);
    let dep = depId ? dataSources2.get(depId) : void 0;
    if (depId === SYSTEM_VARIABLE_ID) {
      dep = systemParameter;
    }
    if (dep) {
      usedDataSources.set(dep.id, dep);
      return scope.getName(dep.id, dep.name);
    }
    return "undefined";
  }
});
var executeExpression = (expression) => {
  try {
    const fn = new Function(`return (${expression})`);
    return fn();
  } catch {
  }
};
var toContentBlockTemplateIdentifier = (value) => pascalCase(value.normalize("NFKD").replaceAll(new RegExp("\\p{M}", "gu"), "")).replaceAll(
  "_",
  ""
) || "Template";
var defineMdxElementTemplate = (tag2, label2, insertable) => ({
  kind: "element",
  resolutionKey: `element:${tag2}`,
  label: label2,
  tag: tag2,
  insertable
});
var defineMdxComponentTemplate = (component, label2, insertable) => ({
  kind: "component",
  resolutionKey: `component:${component}`,
  label: label2,
  component,
  insertable
});
var contentBlockMdxTemplateDescriptors = [
  defineMdxElementTemplate("p", "Paragraph", true),
  defineMdxElementTemplate("h1", "Heading 1", true),
  defineMdxElementTemplate("h2", "Heading 2", true),
  defineMdxElementTemplate("h3", "Heading 3", true),
  defineMdxElementTemplate("h4", "Heading 4", true),
  defineMdxElementTemplate("h5", "Heading 5", true),
  defineMdxElementTemplate("h6", "Heading 6", true),
  defineMdxElementTemplate("ul", "Unordered List", true),
  defineMdxElementTemplate("ol", "Ordered List", true),
  defineMdxElementTemplate("li", "List Item", false),
  defineMdxElementTemplate("a", "Link", true),
  defineMdxComponentTemplate("Image", "Image", true),
  defineMdxComponentTemplate("Alert", "Alert", true),
  defineMdxElementTemplate("hr", "Separator", true),
  defineMdxElementTemplate("br", "Line Break", false),
  defineMdxElementTemplate("blockquote", "Blockquote", true),
  defineMdxElementTemplate("em", "Emphasis", false),
  defineMdxElementTemplate("strong", "Strong", false),
  defineMdxElementTemplate("del", "Strikethrough", false),
  defineMdxElementTemplate("code", "Inline Code", false),
  defineMdxElementTemplate("input", "Task Checkbox", false),
  defineMdxElementTemplate("table", "Table", true),
  defineMdxElementTemplate("thead", "Table Head", false),
  defineMdxElementTemplate("tbody", "Table Body", false),
  defineMdxElementTemplate("tr", "Table Row", false),
  defineMdxElementTemplate("th", "Table Header", false),
  defineMdxElementTemplate("td", "Table Cell", false),
  defineMdxComponentTemplate("CodeText", "Code Block", true)
];
var getContentBlockMdxTemplateDescriptor = (instance22) => contentBlockMdxTemplateDescriptors.find((descriptor) => {
  if (descriptor.kind === "component") {
    return descriptor.component === instance22.component;
  }
  return descriptor.tag === instance22.tag;
});
var isContentBlockMdxTemplateInsertable = (instance22) => {
  var _a8;
  return ((_a8 = getContentBlockMdxTemplateDescriptor(instance22)) == null ? void 0 : _a8.insertable) ?? true;
};
var getDefaultContentBlockTemplateName = (instance22, components) => {
  if (instance22.component === "ws:element") {
    return toContentBlockTemplateIdentifier(instance22.tag ?? "Element");
  }
  const componentName = components === void 0 ? instance22.component.split(":").at(-1) ?? "Component" : getComponentJsxName({ component: instance22.component, components });
  return toContentBlockTemplateIdentifier(componentName);
};
var getContentBlockTemplateName = (instance22) => instance22.name ?? instance22.label ?? getDefaultContentBlockTemplateName(instance22);
var assignUniqueBlockTemplateNamesMutable = ({
  instanceIds,
  parent,
  replacedInstanceIds = [],
  instances: instances2,
  components
}) => {
  if (parent.component !== blockTemplateComponent) {
    return;
  }
  const ignoredIds = /* @__PURE__ */ new Set([...instanceIds, ...replacedInstanceIds]);
  const existingNames = /* @__PURE__ */ new Set();
  for (const child of parent.children) {
    const instance22 = child.type === "id" ? instances2.get(child.value) : void 0;
    if (instance22 !== void 0 && ignoredIds.has(instance22.id) === false) {
      existingNames.add(getContentBlockTemplateName(instance22));
    }
  }
  for (const instanceId3 of instanceIds) {
    const instance22 = instances2.get(instanceId3);
    if (instance22 === void 0) {
      continue;
    }
    const uniqueName = allocateUniqueContentBlockTemplateName({
      name: instance22.name ?? getDefaultContentBlockTemplateName(instance22, components),
      existingNames
    });
    instance22.name = uniqueName;
    existingNames.add(uniqueName);
  }
};
var createContentBlockExternalContentIdentity = ({
  blockInstanceId,
  asset: asset2,
  renderScope
}) => ({
  blockInstanceId,
  assetId: asset2.id,
  revision: createAssetContentRevision({
    storageName: asset2.name,
    updatedAt: asset2.updatedAt ?? asset2.createdAt,
    size: asset2.size,
    contentHash: asset2.contentHash
  }),
  contentRef: asset2.name,
  format: "mdx",
  renderScope
});
var parseContentBlockSourceProp = (prop2) => {
  const result = contentBlockSourcePropSchema.safeParse(prop2);
  if (result.success === false) {
    return;
  }
  if (result.data.type === "asset") {
    return { type: "asset", assetId: result.data.value };
  }
  if (result.data.type === "expression") {
    return { type: "expression", value: result.data.value };
  }
};
var getContentBlockSource = ({
  blockInstanceId,
  props: props2
}) => {
  let sourceProp;
  for (const prop2 of props2) {
    if (prop2.instanceId !== blockInstanceId || prop2.name !== contentBlockSourceProp) {
      continue;
    }
    if (sourceProp !== void 0) {
      return;
    }
    sourceProp = prop2;
  }
  return sourceProp === void 0 ? void 0 : parseContentBlockSourceProp(sourceProp);
};
var groupContentBlockSourceProps = (props2) => {
  const sourcePropsByInstanceId = /* @__PURE__ */ new Map();
  for (const prop2 of props2) {
    if (prop2.name !== contentBlockSourceProp) {
      continue;
    }
    const sourceProps = sourcePropsByInstanceId.get(prop2.instanceId) ?? [];
    sourceProps.push(prop2);
    sourcePropsByInstanceId.set(prop2.instanceId, sourceProps);
  }
  return sourcePropsByInstanceId;
};
var getContentBlockSources = ({
  instances: instances2,
  props: props2
}) => {
  const sourcePropsByInstanceId = groupContentBlockSourceProps(props2);
  const sources = /* @__PURE__ */ new Map();
  for (const instance22 of instances2) {
    if (instance22.component !== blockComponent) {
      continue;
    }
    const source = getContentBlockSource({
      blockInstanceId: instance22.id,
      props: sourcePropsByInstanceId.get(instance22.id) ?? []
    });
    if (source !== void 0) {
      sources.set(instance22.id, source);
    }
  }
  return sources;
};
var isEqualContentBlockSource = (left, right) => {
  if ((left == null ? void 0 : left.type) !== (right == null ? void 0 : right.type)) {
    return false;
  }
  if ((left == null ? void 0 : left.type) === "asset" && (right == null ? void 0 : right.type) === "asset") {
    return left.assetId === right.assetId;
  }
  return (left == null ? void 0 : left.type) === "expression" && (right == null ? void 0 : right.type) === "expression" ? left.value === right.value : left === void 0 && right === void 0;
};
var getStaticContentBlockSourceAssetId = (source) => {
  if (source.type === "asset") {
    return source.assetId;
  }
  const value = parseJsonExpression(source.value);
  return typeof value === "string" ? value : void 0;
};
var unsafeContentBlockDocumentPathSegments = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]);
var isSafeContentBlockDocumentPath = (path) => path.every(
  (segment) => unsafeContentBlockDocumentPathSegments.has(segment) === false
);
var getWritableContentBlockDocumentBinding = ({
  binding,
  documentDataSourceId
}) => {
  if (binding.mode !== "readwrite") {
    return;
  }
  const directPathExpression = parseDirectPathExpression(binding.value);
  if (directPathExpression === void 0) {
    return;
  }
  const path = directPathExpression.path;
  if (decodeDataVariableId(path[0]) !== documentDataSourceId || path[1] !== "frontmatter" || path.length < 3 || isSafeContentBlockDocumentPath(path.slice(2)) === false) {
    return;
  }
  return {
    type: "writable-content-block-document-binding",
    expression: directPathExpression,
    frontmatterPath: path.slice(2)
  };
};
var findWritableContentBlockDocumentBindings = ({
  instances: instances2,
  props: props2,
  compatibility
}) => {
  var _a8;
  const isLegacyMigration = compatibility === "legacy";
  const propsByInstanceId = /* @__PURE__ */ new Map();
  for (const prop2 of props2.values()) {
    const instanceProps = propsByInstanceId.get(prop2.instanceId) ?? [];
    instanceProps.push(prop2);
    propsByInstanceId.set(prop2.instanceId, instanceProps);
  }
  const result = { children: [], props: [] };
  for (const block of instances2.values()) {
    if (block.component !== blockComponent || isLegacyMigration === false && getContentBlockSource({
      blockInstanceId: block.id,
      props: propsByInstanceId.get(block.id) ?? []
    }) === void 0) {
      continue;
    }
    const documentProp = (_a8 = propsByInstanceId.get(block.id)) == null ? void 0 : _a8.find(
      (prop2) => prop2.name === contentBlockDocumentProp && prop2.type === "parameter"
    );
    if ((documentProp == null ? void 0 : documentProp.type) !== "parameter") {
      continue;
    }
    const documentDataSourceId = documentProp.value;
    const visiting = /* @__PURE__ */ new Set();
    const visit = (instanceId3) => {
      const instance22 = instances2.get(instanceId3);
      if (instance22 === void 0 || visiting.has(instanceId3) || instance22.component === blockTemplateComponent || instance22.component === blockComponent && instance22.id !== block.id) {
        return;
      }
      visiting.add(instanceId3);
      for (const [childIndex, child] of instance22.children.entries()) {
        if (child.type === "expression") {
          const binding = isLegacyMigration && child.mode === void 0 ? { ...child, mode: "readwrite" } : child;
          const target = getWritableContentBlockDocumentBinding({
            binding,
            documentDataSourceId
          });
          if (target !== void 0) {
            result.children.push({
              instanceId: instance22.id,
              childIndex,
              binding: child,
              target
            });
          }
        }
        if (child.type === "id") {
          visit(child.value);
        }
      }
      for (const prop2 of propsByInstanceId.get(instance22.id) ?? []) {
        if (prop2.type !== "expression") {
          continue;
        }
        const binding = isLegacyMigration && prop2.mode === void 0 ? { ...prop2, mode: "readwrite" } : prop2;
        const target = getWritableContentBlockDocumentBinding({
          binding,
          documentDataSourceId
        });
        if (target !== void 0) {
          result.props.push({ propId: prop2.id, binding: prop2, target });
        }
      }
      visiting.delete(instanceId3);
    };
    visit(block.id);
  }
  return result;
};
var findContentBlockTemplateContainers = ({
  blockInstance,
  instances: instances2
}) => {
  if (blockInstance.component !== blockComponent) {
    return [];
  }
  return (blockInstance.children ?? []).flatMap((child) => {
    const instance22 = child.type === "id" ? instances2.get(child.value) : void 0;
    return (instance22 == null ? void 0 : instance22.component) === blockTemplateComponent ? [instance22] : [];
  });
};
var findContentBlockBodyContainers = ({
  blockInstance,
  instances: instances2
}) => {
  return findContentBlockBodyContainerPaths({
    blockInstance,
    instances: instances2
  }).map((path) => path.at(-1));
};
var findContentBlockBodyContainerPaths = ({
  blockInstance,
  instances: instances2
}) => {
  if (blockInstance.component !== blockComponent) {
    return [];
  }
  const paths = [];
  const visiting = /* @__PURE__ */ new Set();
  const visit = (instance22, path) => {
    if (visiting.has(instance22.id)) {
      return;
    }
    if (instance22.component === blockBodyComponent) {
      paths.push([...path, instance22]);
      return;
    }
    if (instance22.component === blockTemplateComponent || instance22.component === blockComponent) {
      return;
    }
    visiting.add(instance22.id);
    for (const child of instance22.children ?? []) {
      const childInstance = child.type === "id" ? instances2.get(child.value) : void 0;
      if (childInstance !== void 0) {
        visit(childInstance, [...path, instance22]);
      }
    }
    visiting.delete(instance22.id);
  };
  for (const child of blockInstance.children ?? []) {
    const childInstance = child.type === "id" ? instances2.get(child.value) : void 0;
    if (childInstance !== void 0) {
      visit(childInstance, []);
    }
  }
  return paths;
};
var getContentBlockBodyContainer = ({
  blockInstance,
  instances: instances2
}) => {
  const bodies = findContentBlockBodyContainers({ blockInstance, instances: instances2 });
  if (bodies.length > 1) {
    return;
  }
  return bodies[0] ?? blockInstance;
};
var formatContentBlockSourceIntegrityIssue = (issue) => {
  if (issue.type === "duplicateContentBlockSource") {
    return `Content Block "${issue.blockInstanceId}" has multiple source props: ${issue.propIds.map((id) => `"${id}"`).join(", ")}.`;
  }
  if (issue.type === "invalidContentBlockSource") {
    return `Content Block source prop "${issue.propId}" must use an Asset or expression binding.`;
  }
  if (issue.type === "missingContentBlockSourceAsset") {
    return `Content Block source prop "${issue.propId}" references missing Asset "${issue.assetId}".`;
  }
  return `Content Block source prop "${issue.propId}" references Asset "${issue.assetId}" (${issue.assetName}), which is not an MDX file.`;
};
var getContentBlockSourceIntegrityIssues = ({
  instances: instances2,
  props: props2,
  assets: assets2
}) => {
  const sourcePropsByInstanceId = groupContentBlockSourceProps(props2);
  const assetsById = assets2 === void 0 ? void 0 : new Map(Array.from(assets2, (asset2) => [asset2.id, asset2]));
  const issues = [];
  for (const instance22 of instances2) {
    if (instance22.component !== blockComponent) {
      continue;
    }
    const sourceProps = sourcePropsByInstanceId.get(instance22.id) ?? [];
    if (sourceProps.length > 1) {
      issues.push({
        type: "duplicateContentBlockSource",
        blockInstanceId: instance22.id,
        propIds: sourceProps.map((prop3) => prop3.id)
      });
      continue;
    }
    const [prop2] = sourceProps;
    if (prop2 === void 0) {
      continue;
    }
    const source = parseContentBlockSourceProp(prop2);
    if (source === void 0) {
      issues.push({
        type: "invalidContentBlockSource",
        blockInstanceId: instance22.id,
        propId: prop2.id,
        propType: prop2.type
      });
      continue;
    }
    if (source.type !== "asset" || assetsById === void 0) {
      continue;
    }
    const asset2 = assetsById.get(source.assetId);
    if (asset2 === void 0) {
      issues.push({
        type: "missingContentBlockSourceAsset",
        blockInstanceId: instance22.id,
        propId: prop2.id,
        assetId: source.assetId
      });
      continue;
    }
    if (isMdxFileAsset(asset2) === false) {
      issues.push({
        type: "incompatibleContentBlockSourceAsset",
        blockInstanceId: instance22.id,
        propId: prop2.id,
        assetId: asset2.id,
        assetName: asset2.name
      });
    }
  }
  return issues;
};
var allocateUniqueContentBlockTemplateName = ({
  name,
  existingNames
}) => {
  const normalizedName = toContentBlockTemplateIdentifier(name);
  if (existingNames.has(normalizedName) === false) {
    return normalizedName;
  }
  const suffixMatch = /^(.*?)(\d+)$/.exec(normalizedName);
  let baseName = normalizedName;
  let index = 2;
  if (suffixMatch !== null) {
    const suffix = Number(suffixMatch[2]);
    if (suffix >= 2 && Number.isSafeInteger(suffix + 1)) {
      baseName = suffixMatch[1];
      index = suffix + 1;
    }
  }
  let candidate = `${baseName}${index}`;
  while (existingNames.has(candidate)) {
    if (Number.isSafeInteger(index + 1) === false) {
      baseName = candidate;
      index = 2;
    } else {
      index += 1;
    }
    candidate = `${baseName}${index}`;
  }
  return candidate;
};
var codeTextDefaultLanguage = "javascript";
var codeTextDefaultTheme = "github-light";
var tokenRegex = new RegExp(":(?<name>\\w+)(?<modifier>[?*]?)|(?<wildcard>(?<!:\\w+)\\*)");
var isPathnamePattern = (pathname) => tokenRegex.test(pathname);
var tokenRegexGlobal = new RegExp(tokenRegex.source, "g");
var matchPathnameParams = (pathname) => {
  return pathname.matchAll(tokenRegexGlobal);
};
var removeTrailingSlash = (pathname) => {
  let end = pathname.length;
  while (end > 1 && pathname[end - 1] === "/") {
    end -= 1;
  }
  return pathname.slice(0, end);
};
var isAbsoluteUrl = (href) => {
  try {
    new URL(href);
    return true;
  } catch {
    return false;
  }
};
var ROOT_FOLDER_ID = "root";
var isPage = (page2) => page2 !== void 0 && "path" in page2;
var isPageTemplate = (page2) => page2 !== void 0 && !("path" in page2);
var isRootFolder = ({ id }) => id === ROOT_FOLDER_ID;
var getPageById = (pages2, pageId2) => {
  return pages2.pages.get(pageId2);
};
var getFolderById = (pages2, folderId2) => {
  return pages2.folders.get(folderId2);
};
var getAllPages = (pages2) => {
  return Array.from(pages2.pages.values());
};
var getPublishablePages = (pages2) => getAllPages(pages2).filter((page2) => isPageDraft(page2) === false);
var getAllFolders = (pages2) => {
  return Array.from(pages2.folders.values());
};
var getHomePage = (pages2) => {
  const homePage = getPageById(pages2, pages2.homePageId);
  if (homePage === void 0) {
    throw new Error(`Home page "${pages2.homePageId}" was not found.`);
  }
  return homePage;
};
function findPageByIdOrPath(idOrPath, pages2, options = {}) {
  var _a8;
  if (idOrPath === "" || idOrPath === "/" || idOrPath === pages2.homePageId) {
    return getHomePage(pages2);
  }
  const found = getAllPages(pages2).find(
    (page2) => page2.id === idOrPath || getPagePath(page2.id, pages2) === idOrPath
  );
  if (found) {
    return found;
  }
  if (options.includeTemplates) {
    return (_a8 = pages2.pageTemplates) == null ? void 0 : _a8.get(idOrPath);
  }
}
var findParentFolderByChildId = (id, folders) => {
  const folderList = folders instanceof Map ? folders.values() : folders;
  for (const folder2 of folderList) {
    if (folder2.children.includes(id)) {
      return folder2;
    }
  }
};
var getPagePath = (id, pages2) => {
  const foldersMap = /* @__PURE__ */ new Map();
  const childParentMap = /* @__PURE__ */ new Map();
  for (const folder2 of getAllFolders(pages2)) {
    foldersMap.set(folder2.id, folder2);
    for (const childId of folder2.children) {
      childParentMap.set(childId, folder2.id);
    }
  }
  const paths = [];
  let currentId = id;
  const allPages = getAllPages(pages2);
  for (const page2 of allPages) {
    if (page2.id === id) {
      paths.push(page2.path);
      currentId = childParentMap.get(page2.id);
      break;
    }
  }
  while (currentId) {
    const folder2 = foldersMap.get(currentId);
    if (folder2 === void 0) {
      break;
    }
    paths.push(folder2.slug);
    currentId = childParentMap.get(currentId);
  }
  return paths.reverse().join("/").replace(/\/+/g, "/");
};
var isPageEligibleForSitemap = (page2) => (page2.meta.documentType ?? "html") === "html" && // A dynamic expression cannot be evaluated without its resource data, so it
// remains eligible just as it did for static sitemap generation.
parseJsonExpression(page2.meta.excludePageFromSearch) !== true;
var getStaticSiteMapXml = (pages2, updatedAt) => {
  const allPages = getPublishablePages(pages2);
  return allPages.filter(isPageEligibleForSitemap).filter((page2) => false === isPathnamePattern(page2.path)).map((page2) => ({
    path: getPagePath(page2.id, pages2),
    lastModified: updatedAt.split("T")[0]
  }));
};
var identifiers2 = reservedIdentifiers({ includeGlobalProperties: true });
var isReserved = (identifier) => identifiers2.has(identifier);
var normalizeJsName = (name) => {
  name = name.replaceAll(/[^\w$]/g, "");
  if (name.length === 0) {
    return "_";
  }
  if (/[A-Za-z_$]/.test(name[0]) === false) {
    name = `_${name}`;
  }
  if (isReserved(name)) {
    return `${name}_`;
  }
  return name;
};
var createScope = (occupiedIdentifiers = [], normalizeName = normalizeJsName, separator = "_") => {
  const nameById = /* @__PURE__ */ new Map();
  const usedNames = /* @__PURE__ */ new Set();
  for (const identifier of occupiedIdentifiers) {
    usedNames.add(identifier);
  }
  const getName = (id, preferredName) => {
    const cachedName = nameById.get(id);
    if (cachedName !== void 0) {
      return cachedName;
    }
    preferredName = normalizeName(preferredName);
    let index = 0;
    let scopedName = preferredName;
    while (usedNames.has(scopedName)) {
      index += 1;
      scopedName = `${preferredName}${separator}${index}`;
    }
    nameById.set(id, scopedName);
    usedNames.add(scopedName);
    return scopedName;
  };
  return {
    getName
  };
};
var getExpressionDataSourceIds = (expressions) => {
  const dataSourceIds = /* @__PURE__ */ new Set();
  for (const expression of expressions) {
    if (expression === void 0) {
      continue;
    }
    for (const identifier of getExpressionIdentifiers(expression)) {
      const dataSourceId2 = decodeDataVariableId(identifier);
      if (dataSourceId2 !== void 0) {
        dataSourceIds.add(dataSourceId2);
      }
    }
  }
  return dataSourceIds;
};
var hasResourceOutputDependency = (expression, dataSources2) => Array.from(getExpressionDataSourceIds([expression])).some(
  (dataSourceId2) => {
    var _a8;
    return ((_a8 = dataSources2.get(dataSourceId2)) == null ? void 0 : _a8.type) === "resource";
  }
);
var getResourceDataSourceIds = (resource3) => {
  var _a8, _b2, _c2, _d;
  return getExpressionDataSourceIds([
    resource3.url,
    ...(resource3.searchParams ?? []).map(({ value }) => value),
    ...resource3.headers.map(({ value }) => value),
    resource3.body,
    (_a8 = resource3.email) == null ? void 0 : _a8.subject,
    (_b2 = resource3.email) == null ? void 0 : _b2.body,
    (_c2 = resource3.email) == null ? void 0 : _c2.senderExpression,
    (_d = resource3.email) == null ? void 0 : _d.recipientsExpression
  ]);
};
var getResourceDependencyIds = ({
  resource: resource3,
  dataSources: dataSources2
}) => {
  const dependencyIds = /* @__PURE__ */ new Set();
  for (const dataSourceId2 of getResourceDataSourceIds(resource3)) {
    const dataSource2 = dataSources2.get(dataSourceId2);
    if ((dataSource2 == null ? void 0 : dataSource2.type) === "resource") {
      dependencyIds.add(dataSource2.resourceId);
    }
  }
  return dependencyIds;
};
var getPageResourceRootIds = ({
  page: page2,
  instances: instances2,
  props: props2,
  dataSources: dataSources2
}) => {
  var _a8, _b2, _c2, _d, _e, _f, _g, _h;
  const instanceIds = findTreeInstanceIds(instances2, page2.rootInstanceId);
  const expressions = [
    page2.title,
    (_a8 = page2.meta) == null ? void 0 : _a8.description,
    (_b2 = page2.meta) == null ? void 0 : _b2.excludePageFromSearch,
    (_c2 = page2.meta) == null ? void 0 : _c2.language,
    (_d = page2.meta) == null ? void 0 : _d.socialImageUrl,
    (_e = page2.meta) == null ? void 0 : _e.status,
    (_f = page2.meta) == null ? void 0 : _f.redirect,
    (_g = page2.meta) == null ? void 0 : _g.content,
    ...(((_h = page2.meta) == null ? void 0 : _h.custom) ?? []).filter(({ property }) => property.trim().length > 0).map(({ content }) => content)
  ];
  for (const prop2 of props2.values()) {
    if (instances2.size > 0 && instanceIds.has(prop2.instanceId) === false) {
      continue;
    }
    if (prop2.type === "expression") {
      expressions.push(prop2.value);
    }
    if (prop2.type === "action") {
      for (const action2 of prop2.value) {
        expressions.push(action2.code);
      }
    }
  }
  for (const instanceId3 of instanceIds) {
    const instance22 = instances2.get(instanceId3);
    if (instance22 === void 0) {
      continue;
    }
    for (const child of instance22.children) {
      if (child.type === "expression") {
        expressions.push(child.value);
      }
    }
  }
  const resourceIds = /* @__PURE__ */ new Set();
  for (const dataSourceId2 of getExpressionDataSourceIds(expressions)) {
    const dataSource2 = dataSources2.get(dataSourceId2);
    if ((dataSource2 == null ? void 0 : dataSource2.type) === "resource") {
      resourceIds.add(dataSource2.resourceId);
    }
  }
  return resourceIds;
};
var getTransitiveResourceIds = ({
  resourceId: resourceId2,
  resources: resources2,
  dataSources: dataSources2
}) => {
  const dependencies = /* @__PURE__ */ new Set();
  const visitedResourceIds = /* @__PURE__ */ new Set();
  const visit = (currentResourceId) => {
    if (visitedResourceIds.has(currentResourceId)) {
      return;
    }
    visitedResourceIds.add(currentResourceId);
    const resource3 = resources2.get(currentResourceId);
    if (resource3 === void 0) {
      return;
    }
    for (const dependencyId of getResourceDependencyIds({
      resource: resource3,
      dataSources: dataSources2
    })) {
      dependencies.add(dependencyId);
      visit(dependencyId);
    }
  };
  visit(resourceId2);
  return dependencies;
};
var getResourceCycleDataSourceIds = ({
  resourceDataSource,
  resources: resources2,
  dataSources: dataSources2
}) => {
  const dataSourceIds = /* @__PURE__ */ new Set([resourceDataSource.id]);
  for (const candidate of dataSources2.values()) {
    if (candidate.type === "resource" && (candidate.resourceId === resourceDataSource.resourceId || getTransitiveResourceIds({
      resourceId: candidate.resourceId,
      resources: resources2,
      dataSources: dataSources2
    }).has(resourceDataSource.resourceId))) {
      dataSourceIds.add(candidate.id);
    }
  }
  return dataSourceIds;
};
var getMethod = (value) => {
  switch (value == null ? void 0 : value.toLowerCase()) {
    case "get":
      return "get";
    case "delete":
      return "delete";
    case "put":
      return "put";
    default:
      return "post";
  }
};
var migrateDeprecatedWebhookFormActions = ({
  props: props2,
  instances: instances2,
  resources: resources2
}) => {
  var _a8, _b2;
  const formProps = /* @__PURE__ */ new Map();
  for (const prop2 of props2.values()) {
    if (prop2.name === "method" && prop2.type === "string" && ((_a8 = instances2.get(prop2.instanceId)) == null ? void 0 : _a8.component) === "WebhookForm") {
      let data = formProps.get(prop2.instanceId);
      if (data === void 0) {
        data = {};
        formProps.set(prop2.instanceId, data);
      }
      data.method = prop2.value;
      props2.delete(prop2.id);
    }
    if (prop2.name === "action" && prop2.type === "string" && prop2.value && ((_b2 = instances2.get(prop2.instanceId)) == null ? void 0 : _b2.component) === "WebhookForm") {
      let data = formProps.get(prop2.instanceId);
      if (data === void 0) {
        data = {};
        formProps.set(prop2.instanceId, data);
      }
      data.action = prop2.value;
      props2.set(prop2.id, {
        id: prop2.id,
        instanceId: prop2.instanceId,
        name: prop2.name,
        type: "resource",
        value: prop2.instanceId
      });
    }
  }
  for (const [instanceId3, { action: action2, method: method2 }] of formProps) {
    if (action2) {
      resources2.set(instanceId3, {
        id: instanceId3,
        name: "action",
        method: getMethod(method2),
        url: JSON.stringify(action2),
        headers: [
          { name: "Content-Type", value: JSON.stringify("application/json") }
        ]
      });
    }
  }
};
var generateResourceRequestFields = ({
  resource: resource3,
  indent,
  dataSources: dataSources2,
  usedDataSources,
  scope
}) => {
  let generated = "";
  generated += `${indent}name: ${JSON.stringify(resource3.name)},
`;
  if (resource3.control !== void 0) {
    generated += `${indent}control: "${resource3.control}",
`;
  }
  const url2 = generateExpression({
    expression: resource3.url,
    dataSources: dataSources2,
    usedDataSources,
    scope
  });
  generated += `${indent}url: ${url2},
`;
  generated += `${indent}searchParams: [
`;
  for (const searchParam of resource3.searchParams ?? []) {
    const value = generateExpression({
      expression: searchParam.value,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  { name: ${JSON.stringify(searchParam.name)}, value: ${value} },
`;
  }
  generated += `${indent}],
`;
  generated += `${indent}method: ${JSON.stringify(resource3.method)},
`;
  if (resource3.bodyFormat !== void 0) {
    generated += `${indent}bodyFormat: ${JSON.stringify(resource3.bodyFormat)},
`;
  }
  generated += `${indent}headers: [
`;
  for (const header2 of resource3.headers) {
    const value = generateExpression({
      expression: header2.value,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  { name: ${JSON.stringify(header2.name)}, value: ${value} },
`;
  }
  generated += `${indent}],
`;
  if (resource3.body !== void 0 && resource3.body.length > 0) {
    const body2 = generateExpression({
      expression: resource3.body,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}body: ${body2},
`;
  }
  return generated;
};
var generateResources = ({
  scope,
  page: page2,
  dataSources: dataSources2,
  props: props2,
  resources: resources2,
  instances: instances2 = /* @__PURE__ */ new Map(),
  contentBlockResourceSelections = [],
  excludedResourceIds = /* @__PURE__ */ new Set(),
  unavailableDataSourceIds = /* @__PURE__ */ new Set(),
  generateAdditionalRequestFields,
  additionalImports = ""
}) => {
  var _a8;
  const usedDataSources = /* @__PURE__ */ new Map();
  const contentInputDataSourceIds = /* @__PURE__ */ new Set();
  const resourceSelections = contentBlockResourceSelections.filter(
    ({ candidates }) => candidates.some(({ resourceIds }) => resourceIds.length > 0)
  );
  const selectedResourceIds = new Set(
    resourceSelections.flatMap(
      ({ candidates }) => candidates.flatMap(({ resourceIds }) => resourceIds)
    )
  );
  const pageInstanceIds = findTreeInstanceIds(instances2, page2.rootInstanceId);
  const actionResourceProps = Array.from(props2.values()).filter(
    (prop2) => (instances2.size === 0 || pageInstanceIds.has(prop2.instanceId)) && prop2.type === "resource" && resources2.has(prop2.value)
  );
  const actionResourceIds = new Set(
    actionResourceProps.map((prop2) => prop2.value)
  );
  const resourceDataSourceByResourceId = new Map(
    Array.from(dataSources2.values()).filter(
      (dataSource2) => dataSource2.type === "resource" && resources2.has(dataSource2.resourceId)
    ).map((dataSource2) => [dataSource2.resourceId, dataSource2])
  );
  for (const resourceId2 of selectedResourceIds) {
    if (excludedResourceIds.has(resourceId2)) {
      throw new Error(
        "Dynamic Content Block Resources cannot depend on unavailable inputs"
      );
    }
  }
  const rootResourceIds = getPageResourceRootIds({
    page: page2,
    instances: instances2,
    props: props2,
    dataSources: dataSources2
  });
  for (const { sourceExpression } of resourceSelections) {
    for (const dataSourceId2 of getExpressionDataSourceIds([sourceExpression])) {
      if (unavailableDataSourceIds.has(dataSourceId2)) {
        throw new Error(
          "Dynamic Content Block Resources cannot depend on unavailable inputs"
        );
      }
      const dataSource2 = dataSources2.get(dataSourceId2);
      if ((dataSource2 == null ? void 0 : dataSource2.type) === "resource") {
        if (excludedResourceIds.has(dataSource2.resourceId)) {
          throw new Error(
            "Dynamic Content Block Resources cannot depend on unavailable inputs"
          );
        }
        rootResourceIds.add(dataSource2.resourceId);
        contentInputDataSourceIds.add(dataSource2.id);
      }
    }
  }
  for (const resourceId2 of selectedResourceIds) {
    const resource3 = resources2.get(resourceId2);
    if (resource3 === void 0) {
      continue;
    }
    for (const dataSourceId2 of getResourceDataSourceIds(resource3)) {
      const dataSource2 = dataSources2.get(dataSourceId2);
      if ((dataSource2 == null ? void 0 : dataSource2.type) !== "resource") {
        continue;
      }
      if (selectedResourceIds.has(dataSource2.resourceId)) {
        throw new Error(
          "Dynamic Content Block Resources cannot depend on another selected Resource"
        );
      }
      rootResourceIds.add(dataSource2.resourceId);
      contentInputDataSourceIds.add(dataSource2.id);
    }
  }
  const graphResourceIds = /* @__PURE__ */ new Set();
  const resourceDependencies = /* @__PURE__ */ new Map();
  const addResourceAndDependencies = (resourceId2) => {
    if (excludedResourceIds.has(resourceId2)) {
      return;
    }
    if (graphResourceIds.has(resourceId2)) {
      return;
    }
    const resource3 = resources2.get(resourceId2);
    if (resource3 === void 0) {
      return;
    }
    graphResourceIds.add(resourceId2);
    const dependencies = Array.from(
      getResourceDependencyIds({
        resource: resource3,
        dataSources: dataSources2
      })
    );
    resourceDependencies.set(resourceId2, dependencies);
    for (const dependencyId of dependencies) {
      addResourceAndDependencies(dependencyId);
    }
  };
  for (const dataSource2 of resourceDataSourceByResourceId.values()) {
    if (selectedResourceIds.has(dataSource2.resourceId) === false && actionResourceIds.has(dataSource2.resourceId) === false) {
      addResourceAndDependencies(dataSource2.resourceId);
    }
  }
  for (const resourceId2 of rootResourceIds) {
    addResourceAndDependencies(resourceId2);
  }
  for (const resourceId2 of actionResourceIds) {
    addResourceAndDependencies(resourceId2);
  }
  let generatedRequests = "";
  for (const resource3 of resources2.values()) {
    if (excludedResourceIds.has(resource3.id)) {
      continue;
    }
    const resourceName = scope.getName(resource3.id, resource3.name);
    if (graphResourceIds.has(resource3.id)) {
      const requestDataSources = /* @__PURE__ */ new Map();
      const fields = generateResourceRequestFields({
        resource: resource3,
        indent: "      ",
        dataSources: dataSources2,
        usedDataSources: requestDataSources,
        scope
      });
      const additionalFields = (generateAdditionalRequestFields == null ? void 0 : generateAdditionalRequestFields({
        resource: resource3,
        indent: "      ",
        dataSources: dataSources2,
        usedDataSources: requestDataSources,
        scope
      })) ?? "";
      let generatedRequest = `  const ${resourceName} = (documents: ReadonlyMap<string, unknown>): ResourceRequest => {
`;
      for (const dataSource2 of requestDataSources.values()) {
        usedDataSources.set(dataSource2.id, dataSource2);
        if (dataSource2.type !== "resource") {
          continue;
        }
        const name = scope.getName(dataSource2.id, dataSource2.name);
        generatedRequest += `    const ${name} = documents.get(${JSON.stringify(
          dataSource2.resourceId
        )})
`;
      }
      generatedRequest += `    return {
`;
      generatedRequest += fields;
      generatedRequest += additionalFields;
      generatedRequest += `    }
`;
      generatedRequest += `  }
`;
      generatedRequests += generatedRequest;
      continue;
    }
    generatedRequests += `  const ${resourceName}: ResourceRequest = {
`;
    generatedRequests += generateResourceRequestFields({
      resource: resource3,
      indent: "    ",
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generatedRequests += (generateAdditionalRequestFields == null ? void 0 : generateAdditionalRequestFields({
      resource: resource3,
      indent: "    ",
      dataSources: dataSources2,
      usedDataSources,
      scope
    })) ?? "";
    generatedRequests += `  }
`;
  }
  const generatedContentSelections = resourceSelections.map(
    ({ sourceExpression, candidates }) => {
      const selectionDataSources = /* @__PURE__ */ new Map();
      const source = generateExpression({
        expression: sourceExpression,
        dataSources: dataSources2,
        usedDataSources: selectionDataSources,
        scope
      });
      for (const dataSource2 of selectionDataSources.values()) {
        if (dataSource2.type === "parameter" && dataSource2.id !== page2.systemDataSourceId && dataSource2.id !== SYSTEM_VARIABLE_ID || dataSource2.type === "resource" && selectedResourceIds.has(dataSource2.resourceId)) {
          throw new Error(
            "Dynamic Content Block Resources require a source available after base Resources load"
          );
        }
      }
      for (const dataSource2 of selectionDataSources.values()) {
        contentInputDataSourceIds.add(dataSource2.id);
        usedDataSources.set(dataSource2.id, dataSource2);
      }
      return { source, candidates };
    }
  );
  let generatedVariables = "";
  for (const dataSource2 of usedDataSources.values()) {
    if (dataSource2.type === "variable") {
      const name = scope.getName(dataSource2.id, dataSource2.name);
      const value = JSON.stringify(dataSource2.value.value);
      generatedVariables += `  let ${name} = ${value}
`;
    }
    if (dataSource2.type === "parameter") {
      if (dataSource2.id === page2.systemDataSourceId || dataSource2.id === SYSTEM_VARIABLE_ID) {
        const name = scope.getName(dataSource2.id, dataSource2.name);
        generatedVariables += `  const ${name} = _props.system
`;
      }
    }
    if (dataSource2.type === "resource" && contentInputDataSourceIds.has(dataSource2.id)) {
      const name = scope.getName(dataSource2.id, dataSource2.name);
      const resourceName = scope.getName(
        dataSource2.resourceId,
        dataSource2.name
      );
      generatedVariables += `  const ${name} = _props.resources?.[${JSON.stringify(
        resourceName
      )}]
`;
    }
  }
  let generated = "";
  generated += `import type { System, ResourceRequest } from "@webstudio-is/sdk";
`;
  generated += `import type { ResourceRequestGraph } from "@webstudio-is/sdk/runtime";
`;
  generated += additionalImports;
  generated += `export const getResources = (_props: { system: System; resources?: Record<string, any> }) => {
`;
  generated += generatedVariables;
  generated += generatedRequests;
  generated += `  const _data: ResourceRequestGraph = {
`;
  generated += `    resources: [
`;
  for (const resourceId2 of graphResourceIds) {
    const resource3 = resources2.get(resourceId2);
    if (resource3 === void 0) {
      continue;
    }
    const name = scope.getName(resourceId2, resource3.name);
    const dependencies = resourceDependencies.get(resourceId2) ?? [];
    generated += `      { id: ${JSON.stringify(
      resourceId2
    )}, outputName: ${JSON.stringify(name)}, dependencies: ${JSON.stringify(
      dependencies
    )}, createRequest: ${name}, control: ${JSON.stringify(resource3.control)}, bodyFormat: ${JSON.stringify(resource3.bodyFormat)} },
`;
  }
  generated += `    ],
`;
  generated += `    rootIds: [
`;
  for (const resourceId2 of rootResourceIds) {
    if (graphResourceIds.has(resourceId2) && selectedResourceIds.has(resourceId2) === false && actionResourceIds.has(resourceId2) === false) {
      generated += `      ${JSON.stringify(resourceId2)},
`;
    }
  }
  generated += `    ],
`;
  generated += `  }
`;
  if ([...selectedResourceIds].some(
    (resourceId2) => graphResourceIds.has(resourceId2)
  )) {
    generated += `  const _contentDocuments = new Map<string, unknown>([
`;
    for (const dataSource2 of usedDataSources.values()) {
      if (dataSource2.type !== "resource" || contentInputDataSourceIds.has(dataSource2.id) === false) {
        continue;
      }
      const name = scope.getName(dataSource2.id, dataSource2.name);
      generated += `    [${JSON.stringify(dataSource2.resourceId)}, ${name}],
`;
    }
    generated += `  ])
`;
  }
  generated += `  const _contentData = new Map<string, ResourceRequest>()
`;
  for (const { source, candidates } of generatedContentSelections) {
    for (const { assetId: assetId2, resourceIds } of candidates) {
      generated += `  if (${source} === ${JSON.stringify(assetId2)}) {
`;
      for (const resourceId2 of resourceIds) {
        const dataSource2 = resourceDataSourceByResourceId.get(resourceId2);
        if (dataSource2 === void 0 || actionResourceIds.has(resourceId2)) {
          continue;
        }
        const name = scope.getName(resourceId2, dataSource2.name);
        const request = graphResourceIds.has(resourceId2) ? `${scope.getName(resourceId2, ((_a8 = resources2.get(resourceId2)) == null ? void 0 : _a8.name) ?? dataSource2.name)}(_contentDocuments)` : name;
        generated += `    _contentData.set(${JSON.stringify(name)}, ${request})
`;
      }
      generated += `  }
`;
    }
  }
  generated += `  const _action = new Map<string, { id: string; outputName: string }>([
`;
  for (const prop2 of actionResourceProps) {
    const resource3 = resources2.get(prop2.value);
    if (resource3 === void 0 || graphResourceIds.has(prop2.value) === false) {
      continue;
    }
    const name = scope.getName(prop2.value, prop2.name);
    const outputName = scope.getName(prop2.value, resource3.name);
    generated += `    ["${name}", { id: ${JSON.stringify(
      prop2.value
    )}, outputName: ${JSON.stringify(outputName)} }],
`;
  }
  generated += `  ])
`;
  generated += `  return { data: _data, action: _action, contentData: _contentData }
`;
  generated += `}
`;
  return generated;
};
var replaceFormActionsWithResources = (options) => {
  migrateDeprecatedWebhookFormActions(options);
};
var InvalidManagedFormGraph = class extends Error {
};
var getManagedFormSubmissionResourceIds = ({
  instances: instances2,
  dataSources: dataSources2,
  resources: resources2
}) => {
  const formParameterIds = new Set(
    Array.from(dataSources2.values()).filter(
      (source) => {
        var _a8;
        return source.type === "parameter" && (source.name === formDataParameterName || source.name === browserInfoParameterName) && ((_a8 = instances2.get(source.scopeInstanceId ?? "")) == null ? void 0 : _a8.component) === "ResourceForm";
      }
    ).map(({ id }) => id)
  );
  const submissionResourceIds = new Set(
    Array.from(resources2.values()).filter(
      (resource3) => Array.from(getResourceDataSourceIds(resource3)).some(
        (id) => formParameterIds.has(id)
      )
    ).map(({ id }) => id)
  );
  let changed = true;
  while (changed) {
    changed = false;
    for (const resource3 of resources2.values()) {
      if (submissionResourceIds.has(resource3.id)) {
        continue;
      }
      if (Array.from(getResourceDependencyIds({ resource: resource3, dataSources: dataSources2 })).some(
        (id) => submissionResourceIds.has(id)
      )) {
        submissionResourceIds.add(resource3.id);
        changed = true;
      }
    }
  }
  return { formParameterIds, submissionResourceIds };
};
var getManagedFormParameterBinding = ({
  source,
  formId,
  instances: instances2,
  systemDataSourceId
}) => {
  var _a8;
  if (source.id === SYSTEM_VARIABLE_ID || source.id === systemDataSourceId) {
    return "system";
  }
  if (source.scopeInstanceId === formId && ((_a8 = instances2.get(formId)) == null ? void 0 : _a8.component) === "ResourceForm" && (source.name === formDataParameterName || source.name === browserInfoParameterName)) {
    return source.name;
  }
  throw new InvalidManagedFormGraph(
    `Managed Form ${formId} cannot resolve parameter ${source.id}`
  );
};
var getManagedFormResourceRoots = ({
  formId,
  destinationDataSourceIds,
  instances: instances2,
  dataSources: dataSources2,
  resources: resources2
}) => {
  const parents = getParentInstanceById(instances2);
  const scopes = /* @__PURE__ */ new Set([ROOT_INSTANCE_ID]);
  let current = formId;
  while (current !== void 0 && !scopes.has(current)) {
    scopes.add(current);
    current = parents.get(current);
  }
  const roots = /* @__PURE__ */ new Set();
  const externalRootIds = /* @__PURE__ */ new Set();
  for (const id of destinationDataSourceIds) {
    const source = dataSources2.get(id);
    if ((source == null ? void 0 : source.type) !== "resource" || !resources2.has(source.resourceId) || !scopes.has(source.scopeInstanceId ?? ROOT_INSTANCE_ID)) {
      throw new InvalidManagedFormGraph(
        "Resource destination not found in Form scope"
      );
    }
    roots.add(source.resourceId);
    if (source.scopeInstanceId !== formId) {
      externalRootIds.add(source.resourceId);
    }
  }
  return { rootIds: [...roots], externalRootIds };
};
var getManagedFormResourcePlan = (input2) => {
  var _a8;
  const { formId, instances: instances2, dataSources: dataSources2, resources: resources2 } = input2;
  const { rootIds, externalRootIds } = getManagedFormResourceRoots(input2);
  const resourceIds = /* @__PURE__ */ new Set();
  const dependenciesById = /* @__PURE__ */ new Map();
  const visit = (id) => {
    var _a9;
    if (resourceIds.has(id)) {
      return;
    }
    const resource3 = resources2.get(id);
    if (resource3 === void 0) {
      throw new InvalidManagedFormGraph(
        `Managed Form Resource ${id} is missing`
      );
    }
    resourceIds.add(id);
    const dependencies = Array.from(
      getResourceDependencyIds({ resource: resource3, dataSources: dataSources2 })
    );
    dependenciesById.set(id, dependencies);
    if (!(rootIds.includes(id) && ((_a9 = resource3.email) == null ? void 0 : _a9.recipientMode) === "visitor")) {
      for (const dependency of dependencies) {
        visit(dependency);
      }
    }
  };
  for (const id of rootIds) {
    visit(id);
  }
  const externalClosureIds = /* @__PURE__ */ new Set();
  const markExternal = (id) => {
    if (externalClosureIds.has(id)) {
      return;
    }
    externalClosureIds.add(id);
    for (const dependency of dependenciesById.get(id) ?? []) {
      markExternal(dependency);
    }
  };
  for (const id of externalRootIds) {
    markExternal(id);
  }
  const formTreeIds = findTreeInstanceIds(instances2, formId);
  const formBoundIds = /* @__PURE__ */ new Set();
  const externallyScopedIds = /* @__PURE__ */ new Set();
  for (const source of dataSources2.values()) {
    if (source.type === "resource") {
      (formTreeIds.has(source.scopeInstanceId ?? "") ? formBoundIds : externallyScopedIds).add(source.resourceId);
    }
  }
  for (const id of externalRootIds) {
    formBoundIds.delete(id);
  }
  const requestErrors = /* @__PURE__ */ new Map();
  for (const id of resourceIds) {
    const resource3 = resources2.get(id);
    const usesFormData = Array.from(getResourceDataSourceIds(resource3)).some(
      (sourceId) => {
        const source = dataSources2.get(sourceId);
        return (source == null ? void 0 : source.type) === "parameter" && source.scopeInstanceId === formId && (source.name === formDataParameterName || source.name === browserInfoParameterName);
      }
    );
    if (usesFormData && (!formBoundIds.has(id) || externallyScopedIds.has(id) || externalClosureIds.has(id))) {
      const message = `External Resource ${id} cannot bind Form data`;
      if (rootIds.includes(id) && ((_a8 = resource3.email) == null ? void 0 : _a8.recipientMode) === "visitor") {
        requestErrors.set(id, message);
      } else {
        throw new InvalidManagedFormGraph(message);
      }
    }
  }
  return {
    rootIds,
    resourceIds,
    dependenciesById,
    formBoundIds,
    requestErrors
  };
};
var getFormEmailStringifyOptions = (instances2, props2, formId) => {
  var _a8;
  const formTreeIds = findTreeInstanceIds(instances2, formId);
  const inputProps = Array.from(props2.values()).filter(
    (prop2) => formTreeIds.has(prop2.instanceId)
  );
  const passwordNames = [];
  let omitDefaultFormData = false;
  for (const instanceId3 of formTreeIds) {
    const instance22 = instances2.get(instanceId3);
    const getProp = (name2) => inputProps.filter((prop2) => prop2.instanceId === instanceId3 && prop2.name === name2).at(-1);
    const name = getProp("name");
    const type2 = getProp("type");
    const tag2 = getProp("tag");
    const isInput = (instance22 == null ? void 0 : instance22.component) === "Input" || ((_a8 = instance22 == null ? void 0 : instance22.tag) == null ? void 0 : _a8.toLowerCase()) === "input" || (instance22 == null ? void 0 : instance22.component) === "Element" && ((tag2 == null ? void 0 : tag2.type) === "string" && tag2.value.toLowerCase() === "input" || tag2 !== void 0 && tag2.type !== "string" && (name !== void 0 || type2 !== void 0));
    if (!isInput) {
      continue;
    }
    if (type2 !== void 0 && type2.type !== "string") {
      omitDefaultFormData = true;
    }
    if ((type2 == null ? void 0 : type2.type) === "string" && type2.value.toLowerCase() === "password") {
      if ((name == null ? void 0 : name.type) === "string") {
        passwordNames.push(name.value);
      } else {
        omitDefaultFormData = true;
      }
    }
    if (name !== void 0 && name.type !== "string") {
      omitDefaultFormData = true;
    }
  }
  return omitDefaultFormData ? {
    stringifyAs: "Form fields omitted because an input has a dynamic name or type."
  } : {
    space: 2,
    excludeKeys: [...internalFormFieldNames, ...passwordNames],
    fileMetadata: true
  };
};
var getFormEmailFieldNames = (instances2, props2, formId) => {
  var _a8, _b2, _c2;
  const names = /* @__PURE__ */ new Set();
  for (const instanceId3 of findTreeInstanceIds(instances2, formId)) {
    const instance22 = instances2.get(instanceId3);
    const getField = (name) => {
      const prop2 = Array.from(props2.values()).filter((prop3) => prop3.instanceId === instanceId3 && prop3.name === name).at(-1);
      return (prop2 == null ? void 0 : prop2.type) === "string" ? prop2.value : void 0;
    };
    if (((instance22 == null ? void 0 : instance22.component) === "Input" || ((_a8 = instance22 == null ? void 0 : instance22.tag) == null ? void 0 : _a8.toLowerCase()) === "input" || ((_b2 = getField("tag")) == null ? void 0 : _b2.toLowerCase()) === "input") && ((_c2 = getField("type")) == null ? void 0 : _c2.toLowerCase()) === "email" && getField("name")) {
      names.add(getField("name"));
    }
  }
  return [...names];
};
var generateEmailRequestFields = ({
  resource: resource3,
  indent,
  dataSources: dataSources2,
  usedDataSources,
  scope,
  emailBodyCode,
  resolvedEmailSettings,
  projectMeta: projectMeta2,
  ownerEmail
}) => {
  const email = resource3.email ?? {};
  const resolved = resolvedEmailSettings ?? resolveEmailResourceSettings({ settings: email, projectMeta: projectMeta2, ownerEmail });
  let generated = `${indent}email: {
`;
  generated += `${indent}  recipientMode: ${JSON.stringify(resolved.recipientMode)},
`;
  if (resolved.visitorEmailField !== void 0) {
    generated += `${indent}  visitorEmailField: ${JSON.stringify(resolved.visitorEmailField)},
`;
  }
  if (email.recipientsExpression !== void 0) {
    const recipients = generateExpression({
      expression: email.recipientsExpression,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  recipients: resolveEmailRecipientsExpression(${recipients}),
`;
  } else {
    generated += `${indent}  recipients: ${JSON.stringify(resolved.recipients ?? [])},
`;
  }
  if (email.senderExpression !== void 0) {
    const sender = generateExpression({
      expression: email.senderExpression,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  ...resolveEmailSenderSettingsExpression(${sender}, ${JSON.stringify(resolved.fromName)}),
`;
  } else if (resolved.sender) {
    generated += `${indent}  sender: ${JSON.stringify(resolved.sender)},
`;
    if (resolved.fromName) {
      generated += `${indent}  fromName: ${JSON.stringify(resolved.fromName)},
`;
    }
  } else if (resolved.fromName) {
    generated += `${indent}  fromName: ${JSON.stringify(resolved.fromName)},
`;
  }
  generated += `${indent}  includeAttachments: ${resolved.includeAttachments},
`;
  if (resolved.confirmationSubject !== void 0) {
    generated += `${indent}  confirmationSubject: ${JSON.stringify(resolved.confirmationSubject)},
`;
  }
  if (resolved.confirmationBody !== void 0) {
    generated += `${indent}  confirmationBody: ${JSON.stringify(resolved.confirmationBody)},
`;
  }
  const subject = generateExpression({
    expression: resolved.subject,
    dataSources: dataSources2,
    usedDataSources,
    scope
  });
  generated += `${indent}  subject: ${subject},
`;
  if (email.body !== void 0) {
    const body2 = generateExpression({
      expression: email.body,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  body: ${body2},
`;
  } else if (emailBodyCode !== void 0) {
    generated += `${indent}  body: ${emailBodyCode},
`;
  } else {
    const body2 = generateExpression({
      expression: resolved.body,
      dataSources: dataSources2,
      usedDataSources,
      scope
    });
    generated += `${indent}  body: ${body2},
`;
  }
  return `${generated}${indent}},
`;
};
var getPageSubmissionResourceIds = (options) => {
  var _a8;
  const instances2 = options.instances ?? /* @__PURE__ */ new Map();
  const { formParameterIds, submissionResourceIds } = getManagedFormSubmissionResourceIds({
    instances: instances2,
    dataSources: options.dataSources,
    resources: options.resources
  });
  const parentInstanceById = getParentInstanceById(instances2);
  const isInFormScope = (instanceId3) => {
    var _a9;
    while (instanceId3 !== void 0) {
      if (((_a9 = instances2.get(instanceId3)) == null ? void 0 : _a9.component) === "ResourceForm") {
        return true;
      }
      instanceId3 = parentInstanceById.get(instanceId3);
    }
    return false;
  };
  const independentlyUsedResourceIds = getPageResourceRootIds({
    page: options.page,
    instances: instances2,
    props: options.props,
    dataSources: options.dataSources
  });
  for (const source of options.dataSources.values()) {
    if (source.type === "resource" && !isInFormScope(source.scopeInstanceId)) {
      independentlyUsedResourceIds.add(source.resourceId);
    }
  }
  for (const prop2 of options.props.values()) {
    if (prop2.type === "resource") {
      independentlyUsedResourceIds.add(prop2.value);
    }
  }
  for (const selection of options.contentBlockResourceSelections ?? []) {
    for (const candidate of selection.candidates) {
      for (const resourceId2 of candidate.resourceIds) {
        independentlyUsedResourceIds.add(resourceId2);
      }
    }
  }
  for (const resourceId2 of [...independentlyUsedResourceIds]) {
    for (const dependencyId of getTransitiveResourceIds({
      resourceId: resourceId2,
      resources: options.resources,
      dataSources: options.dataSources
    })) {
      independentlyUsedResourceIds.add(dependencyId);
    }
  }
  for (const prop2 of options.props.values()) {
    if (prop2.type !== "json" || prop2.name !== "action" || ((_a8 = instances2.get(prop2.instanceId)) == null ? void 0 : _a8.component) !== "ResourceForm" || !isFormSubmission(prop2.value)) {
      continue;
    }
    for (const { dataSourceId: dataSourceId2 } of prop2.value) {
      const source = options.dataSources.get(dataSourceId2);
      if ((source == null ? void 0 : source.type) === "resource") {
        const actionResourceIds = /* @__PURE__ */ new Set([
          source.resourceId,
          ...getTransitiveResourceIds({
            resourceId: source.resourceId,
            resources: options.resources,
            dataSources: options.dataSources
          })
        ]);
        for (const resourceId2 of actionResourceIds) {
          if (!independentlyUsedResourceIds.has(resourceId2)) {
            submissionResourceIds.add(resourceId2);
          }
        }
      }
    }
  }
  return {
    formParameterIds,
    submissionResourceIds,
    independentlyUsedResourceIds
  };
};
var generatePageResources = (options) => {
  const { formParameterIds, submissionResourceIds } = getPageSubmissionResourceIds(options);
  const emailResources = Array.from(options.resources.values()).filter(
    (resource3) => resource3.control === "email"
  );
  const emailExpressionResolvers = [
    ...emailResources.some(
      (resource3) => {
        var _a8;
        return ((_a8 = resource3.email) == null ? void 0 : _a8.recipientsExpression) !== void 0;
      }
    ) ? ["resolveEmailRecipientsExpression"] : [],
    ...emailResources.some(
      (resource3) => {
        var _a8;
        return ((_a8 = resource3.email) == null ? void 0 : _a8.senderExpression) !== void 0;
      }
    ) ? ["resolveEmailSenderSettingsExpression"] : []
  ];
  return generateResources({
    ...options,
    excludedResourceIds: submissionResourceIds,
    unavailableDataSourceIds: formParameterIds,
    additionalImports: emailExpressionResolvers.length === 0 ? "" : `import { ${emailExpressionResolvers.join(
      ", "
    )} } from "@webstudio-is/sdk";
`,
    generateAdditionalRequestFields: (fields) => fields.resource.control === "email" ? generateEmailRequestFields(fields) : ""
  });
};
var generateManagedFormResources = ({
  scope,
  instances: instances2,
  dataSources: dataSources2,
  resources: resources2,
  forms,
  projectMeta: projectMeta2,
  props: props2,
  ownerEmail,
  systemDataSourceId
}) => {
  var _a8, _b2;
  const propsName = scope.getName("$managedFormProps", "_managedFormProps");
  const documentsName = scope.getName(
    "$managedFormDocuments",
    "_managedFormDocuments"
  );
  let generated = `import type { ManagedFormResourceGraph } from "@webstudio-is/sdk/runtime";
import { createFormEmailDataProxy } from "@webstudio-is/sdk";
import { createJsonStringifyProxy } from "@webstudio-is/sdk/to-string";
export const getManagedFormResourceGraph = (formId: string, ${propsName}: { system: System; ${formDataParameterName}: unknown; ${browserInfoParameterName}: unknown }): ManagedFormResourceGraph | undefined => {
`;
  generated += `  switch (formId) {
`;
  for (const { formId, destinationDataSourceIds } of forms) {
    try {
      const formDataStringifyOptions = getFormEmailStringifyOptions(
        instances2,
        props2 ?? /* @__PURE__ */ new Map(),
        formId
      );
      const {
        rootIds,
        resourceIds: graphResourceIds,
        dependenciesById,
        formBoundIds: formBoundResourceIds,
        requestErrors
      } = getManagedFormResourcePlan({
        formId,
        destinationDataSourceIds,
        instances: instances2,
        dataSources: dataSources2,
        resources: resources2
      });
      const usedDataSources = /* @__PURE__ */ new Map();
      const parameterCodeById = /* @__PURE__ */ new Map();
      const emailRecipientCounts = /* @__PURE__ */ new Map();
      let generatedRequests = "";
      const formDataSource = Array.from(dataSources2.values()).find(
        (dataSource2) => dataSource2.type === "parameter" && dataSource2.scopeInstanceId === formId && dataSource2.name === formDataParameterName
      );
      const browserInfoSource = Array.from(dataSources2.values()).find(
        (dataSource2) => dataSource2.type === "parameter" && dataSource2.scopeInstanceId === formId && dataSource2.name === browserInfoParameterName
      );
      for (const resourceId2 of graphResourceIds) {
        const resource3 = resources2.get(resourceId2);
        if (resource3 === void 0) {
          continue;
        }
        const requestDataSources = /* @__PURE__ */ new Map();
        const resolvedEmailSettings = resource3.control === "email" ? resolveEmailResourceSettings({
          settings: resource3.email,
          projectMeta: projectMeta2,
          ownerEmail
        }) : void 0;
        const hasRecipientExpression = ((_a8 = resource3.email) == null ? void 0 : _a8.recipientsExpression) !== void 0;
        const invalidVisitorField = (resolvedEmailSettings == null ? void 0 : resolvedEmailSettings.recipientMode) === "visitor" && (!formBoundResourceIds.has(resourceId2) || !resolvedEmailSettings.visitorEmailField || !getFormEmailFieldNames(
          instances2,
          props2 ?? /* @__PURE__ */ new Map(),
          formId
        ).includes(resolvedEmailSettings.visitorEmailField));
        if (resolvedEmailSettings !== void 0) {
          if (!hasRecipientExpression && resolvedEmailSettings.recipients === void 0) {
            throw new InvalidManagedFormGraph(
              `Managed Form Email Resource ${resourceId2} has invalid recipients`
            );
          }
          if (!hasRecipientExpression) {
            emailRecipientCounts.set(
              resourceId2,
              resolvedEmailSettings.recipientMode === "visitor" ? 1 : resolvedEmailSettings.recipients.length
            );
          }
        }
        const emailBodyCode = resource3.control === "email" && (resolvedEmailSettings == null ? void 0 : resolvedEmailSettings.recipientMode) !== "visitor" && rootIds.includes(resourceId2) && formDataSource ? getDefaultFormEmailBodyExpression(
          `createFormEmailDataProxy(${propsName}.${formDataParameterName} as object, ${JSON.stringify(
            formDataStringifyOptions
          )})`,
          browserInfoSource ? `createJsonStringifyProxy(${propsName}.${browserInfoParameterName} as object, { space: 2 })` : void 0
        ) : void 0;
        const fields = generateResourceRequestFields({
          resource: rootIds.includes(resourceId2) ? { ...resource3, method: "post" } : resource3,
          indent: "        ",
          dataSources: dataSources2,
          usedDataSources: requestDataSources,
          scope
        });
        const emailFields = resource3.control === "email" ? generateEmailRequestFields({
          resource: resource3,
          indent: "        ",
          dataSources: dataSources2,
          usedDataSources: requestDataSources,
          scope,
          emailBodyCode,
          resolvedEmailSettings,
          projectMeta: projectMeta2,
          ownerEmail
        }) : "";
        const defaultFormBody = resource3.control !== "email" && rootIds.includes(resourceId2) && (resource3.body === void 0 || resource3.body.length === 0) ? `        body: ${propsName}.${formDataParameterName},
` : "";
        const requestName = scope.getName(resource3.id, resource3.name);
        generatedRequests += `    const ${requestName} = (${documentsName}: ReadonlyMap<string, unknown>): ResourceRequest => {
`;
        const requestError = requestErrors.get(resourceId2);
        if (requestError) {
          generatedRequests += `      throw new Error(${JSON.stringify(
            requestError
          )});
`;
        }
        if (invalidVisitorField) {
          generatedRequests += `      throw new Error(${JSON.stringify(
            `Managed Form Email Resource ${resourceId2} has invalid visitor email field`
          )});
`;
        }
        let visitorParameterError;
        for (const dataSource2 of requestDataSources.values()) {
          if (dataSource2.type === "parameter") {
            let binding;
            try {
              binding = getManagedFormParameterBinding({
                source: dataSource2,
                formId,
                instances: instances2,
                systemDataSourceId
              });
            } catch (error) {
              if (!(error instanceof InvalidManagedFormGraph)) {
                throw error;
              }
              if ((resolvedEmailSettings == null ? void 0 : resolvedEmailSettings.recipientMode) === "visitor" && rootIds.includes(resourceId2)) {
                visitorParameterError = error.message;
                continue;
              }
              throw error;
            }
            parameterCodeById.set(dataSource2.id, `${propsName}.${binding}`);
          }
          usedDataSources.set(dataSource2.id, dataSource2);
          if (dataSource2.type === "resource") {
            const name = scope.getName(dataSource2.id, dataSource2.name);
            generatedRequests += `      const ${name} = ${documentsName}.get(${JSON.stringify(
              dataSource2.resourceId
            )});
`;
          }
          if (resource3.control === "email" && dataSource2.type === "parameter" && dataSource2.scopeInstanceId === formId && (dataSource2.name === formDataParameterName || dataSource2.name === browserInfoParameterName)) {
            const name = scope.getName(dataSource2.id, dataSource2.name);
            const options = dataSource2.name === formDataParameterName ? formDataStringifyOptions : { space: 2 };
            generatedRequests += `      const ${name} = ${dataSource2.name === formDataParameterName ? "createFormEmailDataProxy" : "createJsonStringifyProxy"}(${propsName}.${dataSource2.name} as object, ${JSON.stringify(options)});
`;
          }
        }
        if (visitorParameterError) {
          generatedRequests += `      throw new Error(${JSON.stringify(
            visitorParameterError
          )});
    };
`;
          continue;
        }
        generatedRequests += `      return {
${fields}${emailFields}${defaultFormBody}      };
    };
`;
      }
      let generatedVariables = "";
      for (const dataSource2 of usedDataSources.values()) {
        const name = scope.getName(dataSource2.id, dataSource2.name);
        if (dataSource2.type === "variable") {
          generatedVariables += `    const ${name} = ${JSON.stringify(
            dataSource2.value.value
          )};
`;
        }
        if (dataSource2.type === "parameter") {
          generatedVariables += `    const ${name} = ${parameterCodeById.get(
            dataSource2.id
          )};
`;
        }
      }
      generated += `    case ${JSON.stringify(formId)}: {
`;
      generated += generatedVariables;
      generated += generatedRequests;
      generated += `      return {
        resources: [
`;
      for (const resourceId2 of graphResourceIds) {
        const resource3 = resources2.get(resourceId2);
        if (resource3 === void 0) {
          continue;
        }
        const usesDefaultFormBody = resource3.control !== "email" && rootIds.includes(resourceId2) && (resource3.body === void 0 || resource3.body.length === 0);
        const emailRecipientCount = emailRecipientCounts.get(resourceId2);
        generated += `          { id: ${JSON.stringify(
          resourceId2
        )}, name: ${JSON.stringify(
          resource3.name
        )}, outputName: ${JSON.stringify(
          scope.getName(resourceId2, resource3.name)
        )}, dependencies: ${JSON.stringify(
          dependenciesById.get(resourceId2) ?? []
        )}, ${resource3.control === "email" ? 'control: "email", ' : ""}${emailRecipientCount === void 0 ? "" : `emailRecipientCount: ${emailRecipientCount}, `}${((_b2 = resource3.email) == null ? void 0 : _b2.recipientMode) === "visitor" ? "nonfatal: true, " : ""}${usesDefaultFormBody ? "usesDefaultFormBody: true, " : ""}${resource3.bodyFormat === void 0 ? "" : `bodyFormat: ${JSON.stringify(resource3.bodyFormat)}, `}createRequest: ${scope.getName(resourceId2, resource3.name)} },
`;
      }
      generated += `        ],
        rootIds: ${JSON.stringify(
        rootIds
      )},
      };
    }
`;
    } catch (error) {
      if (error instanceof InvalidManagedFormGraph === false) {
        throw error;
      }
      generated += `    case ${JSON.stringify(formId)}: return undefined;
`;
    }
  }
  generated += `    default: return undefined;
  }
};
`;
  return generated;
};
var normalizeStringExpression = (expression) => {
  var _a8;
  const trimmedExpression = expression.trim();
  if (isValidExpression(trimmedExpression)) {
    if (((_a8 = parseStaticMemberPath(trimmedExpression)) == null ? void 0 : _a8.length) === 1 && trimmedExpression !== "undefined" && trimmedExpression.includes("$ws$") === false) {
      return JSON.stringify(expression);
    }
    return expression;
  }
  if (trimmedExpression.includes("$ws$")) {
    return expression;
  }
  return JSON.stringify(expression);
};
var generatePageMeta = ({
  globalScope,
  page: page2,
  dataSources: dataSources2,
  assets: assets2
}) => {
  var _a8;
  const localScope = createScope(["system", "resources"]);
  const usedDataSources = /* @__PURE__ */ new Map();
  const titleExpression = generateExpression({
    expression: normalizeStringExpression(page2.title),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const descriptionExpression = generateExpression({
    expression: normalizeStringExpression(page2.meta.description ?? "undefined"),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const excludePageFromSearchExpression = generateExpression({
    expression: page2.meta.excludePageFromSearch ?? "undefined",
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const languageExpression = generateExpression({
    expression: normalizeStringExpression(page2.meta.language ?? "undefined"),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const socialImageAssetNameExpression = JSON.stringify(
    page2.meta.socialImageAssetId ? (_a8 = assets2.get(page2.meta.socialImageAssetId)) == null ? void 0 : _a8.name : void 0
  );
  const socialImageUrlExpression = generateExpression({
    expression: normalizeStringExpression(
      page2.meta.socialImageUrl ?? "undefined"
    ),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const statusExpression = generateExpression({
    expression: page2.meta.status ?? "undefined",
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const redirectExpression = generateExpression({
    expression: normalizeStringExpression(page2.meta.redirect ?? "undefined"),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  const contentExpression = generateExpression({
    expression: normalizeStringExpression(page2.meta.content ?? "undefined"),
    dataSources: dataSources2,
    usedDataSources,
    scope: localScope
  });
  let customExpression = "";
  customExpression += `[
`;
  for (const customMeta of page2.meta.custom ?? []) {
    if (customMeta.property.trim().length === 0) {
      continue;
    }
    const propertyExpression = JSON.stringify(customMeta.property);
    const contentExpression2 = generateExpression({
      expression: normalizeStringExpression(customMeta.content),
      dataSources: dataSources2,
      usedDataSources,
      scope: localScope
    });
    customExpression += `      {
`;
    customExpression += `        property: ${propertyExpression},
`;
    customExpression += `        content: ${contentExpression2},
`;
    customExpression += `      },
`;
  }
  customExpression += `    ]`;
  let generated = "";
  generated += `export const getPageMeta = ({
`;
  generated += `  system,
`;
  generated += `  resources,
`;
  generated += `}: {
`;
  generated += `  system: System;
`;
  generated += `  resources: Record<string, any>;
`;
  generated += `}): PageMeta => {
`;
  for (const dataSource2 of usedDataSources.values()) {
    if (dataSource2.type === "variable") {
      const valueName = localScope.getName(dataSource2.id, dataSource2.name);
      const initialValueString = JSON.stringify(dataSource2.value.value);
      generated += `  let ${valueName} = ${initialValueString}
`;
      continue;
    }
    if (dataSource2.type === "parameter") {
      if (dataSource2.id === page2.systemDataSourceId || dataSource2.id === SYSTEM_VARIABLE_ID) {
        const valueName = localScope.getName(dataSource2.id, dataSource2.name);
        generated += `  let ${valueName} = system
`;
      }
      continue;
    }
    if (dataSource2.type === "resource") {
      const valueName = localScope.getName(dataSource2.id, dataSource2.name);
      const resourceName = globalScope.getName(
        dataSource2.resourceId,
        dataSource2.name
      );
      generated += `  let ${valueName} = resources.${resourceName}
`;
      continue;
    }
  }
  generated += `  return {
`;
  generated += `    title: ${titleExpression},
`;
  generated += `    description: ${descriptionExpression},
`;
  generated += `    excludePageFromSearch: ${excludePageFromSearchExpression},
`;
  generated += `    language: ${languageExpression},
`;
  generated += `    socialImageAssetName: ${socialImageAssetNameExpression},
`;
  generated += `    socialImageUrl: ${socialImageUrlExpression},
`;
  generated += `    status: ${statusExpression},
`;
  generated += `    redirect: ${redirectExpression},
`;
  generated += `    content: ${contentExpression},
`;
  generated += `    custom: ${customExpression},
`;
  generated += `  };
`;
  generated += `};
`;
  return generated;
};
var isInternalHref = (href, assetBaseUrl) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href) === false && (assetBaseUrl !== "" && href.startsWith("/") && href.startsWith(assetBaseUrl)) === false;
var resolveLocalLinkUrl = (href, location, resolvedPath) => {
  if (href === "") {
    return {
      pathname: location.pathname,
      search: location.search,
      hash: ""
    };
  }
  if (href.startsWith("#")) {
    return {
      pathname: location.pathname,
      search: location.search,
      hash: new URL(href, "https://webstudio.local/").hash
    };
  }
  return resolvedPath;
};
var serializeUrl = ({ pathname, search, hash: hash2 }) => {
  const url2 = new URL("https://webstudio.local/");
  url2.pathname = pathname;
  url2.search = search;
  url2.hash = hash2;
  return url2;
};
var isLocalLinkActive = (current, target) => {
  const currentUrl = serializeUrl(current);
  const targetUrl = serializeUrl(target);
  return currentUrl.pathname === targetUrl.pathname && currentUrl.search === targetUrl.search && (currentUrl.hash === "" || targetUrl.hash === "" || currentUrl.hash === targetUrl.hash);
};
var resolveRedirectUrl = (value, baseUrl) => {
  if (typeof value !== "string" || value.trim() === "") {
    return;
  }
  try {
    const url2 = new URL(value, baseUrl);
    if (["http:", "https:", "mailto:", "tel:"].includes(url2.protocol)) {
      return url2.href;
    }
  } catch {
  }
};
var createId = (format) => format === "nano" ? nanoid() : crypto.randomUUID();
var addFontRules = ({
  sheet,
  assets: assets2,
  assetBaseUrl
}) => {
  const fontAssets = [];
  for (const asset2 of assets2.values()) {
    if (asset2.type === "font") {
      fontAssets.push(asset2);
    }
  }
  const fontFaces = getFontFaces(fontAssets, { assetBaseUrl });
  for (const fontFace of fontFaces) {
    sheet.addFontFaceRule(fontFace);
  }
};
var createImageValueTransformer = (assets2, { assetBaseUrl }) => (styleValue4) => {
  if (styleValue4.type === "image" && styleValue4.value.type === "asset") {
    const asset2 = assets2.get(styleValue4.value.value);
    if (asset2 === void 0) {
      return { type: "keyword", value: "none" };
    }
    const url2 = `${assetBaseUrl}${asset2.name}`;
    return {
      type: "image",
      value: {
        type: "url",
        url: url2
      },
      hidden: styleValue4.hidden
    };
  }
};
var normalizeClassName = (name) => kebabCase(name);
var generateCss = ({
  assets: assets2,
  instances: instances2,
  props: props2,
  breakpoints: breakpoints2,
  styles: styles2,
  styleSources: styleSources2,
  styleSourceSelections: styleSourceSelections2,
  componentMetas,
  assetBaseUrl,
  atomic
}) => {
  const fontSheet = createRegularStyleSheet({ name: "ssr" });
  const presetSheet = createRegularStyleSheet({ name: "ssr" });
  const tagStyleSheet = createRegularStyleSheet({ name: "ssr" });
  const userSheet = createRegularStyleSheet({ name: "ssr" });
  addFontRules({ sheet: fontSheet, assets: assets2, assetBaseUrl });
  presetSheet.addMediaRule("presets");
  const presetClasses = /* @__PURE__ */ new Map();
  const scope = createScope([], normalizeClassName, "-");
  const tagsByComponent = /* @__PURE__ */ new Map();
  tagsByComponent.set(rootComponent, /* @__PURE__ */ new Set(["html"]));
  const htmlTagsByInstanceId = getHtmlTagsFromProps(props2);
  for (const instance22 of instances2.values()) {
    let componentTags = tagsByComponent.get(instance22.component);
    if (componentTags === void 0) {
      componentTags = /* @__PURE__ */ new Set();
      tagsByComponent.set(instance22.component, componentTags);
    }
    const tag2 = getHtmlTagFromInstance({
      instance: instance22,
      metas: componentMetas,
      props: props2,
      htmlTagsByInstanceId
    });
    if (tag2) {
      componentTags.add(tag2);
    }
  }
  for (const [component, meta] of componentMetas) {
    const componentTags = tagsByComponent.get(component);
    const [_namespace, componentName] = parseComponentName(component);
    const className = `w-${scope.getName(component, meta.label ?? componentName)}`;
    const presetStyle = Object.entries(meta.presetStyle ?? {});
    if (presetStyle.length > 0) {
      presetClasses.set(component, className);
    }
    for (const [tag2, styles3] of presetStyle) {
      if (!(componentTags == null ? void 0 : componentTags.has(tag2))) {
        continue;
      }
      const selector = component === rootComponent ? ":root" : `${tag2}.${className}`;
      const rule = presetSheet.addNestingRule(selector);
      for (const declaration of styles3) {
        rule.setDeclaration({
          breakpoint: "presets",
          selector: declaration.state ?? "",
          property: declaration.property,
          value: declaration.value
        });
      }
    }
  }
  for (const breakpoint2 of breakpoints2.values()) {
    tagStyleSheet.addMediaRule(breakpoint2.id, breakpoint2);
    userSheet.addMediaRule(breakpoint2.id, breakpoint2);
  }
  const imageValueTransformer = createImageValueTransformer(assets2, {
    assetBaseUrl
  });
  userSheet.setTransformer(imageValueTransformer);
  tagStyleSheet.setTransformer(imageValueTransformer);
  for (const styleDecl2 of styles2.values()) {
    const styleSource2 = styleSources2.get(styleDecl2.styleSourceId);
    const sheet = (styleSource2 == null ? void 0 : styleSource2.type) === "tag" ? tagStyleSheet : userSheet;
    const rule = sheet.addMixinRule(styleDecl2.styleSourceId);
    rule.setDeclaration({
      breakpoint: styleDecl2.breakpointId,
      selector: styleDecl2.state ?? "",
      property: styleDecl2.property,
      value: styleDecl2.value
    });
  }
  for (const source of styleSources2.values()) {
    if (source.type === "tag") {
      tagStyleSheet.addNestingRule(source.tag).applyMixins([source.id]);
    }
  }
  const classes = /* @__PURE__ */ new Map();
  const parentIdByInstanceId = /* @__PURE__ */ new Map();
  for (const instance22 of instances2.values()) {
    const presetClass = presetClasses.get(instance22.component);
    if (presetClass) {
      classes.set(instance22.id, [presetClass]);
    }
    for (const child of instance22.children) {
      if (child.type === "id") {
        parentIdByInstanceId.set(child.value, instance22.id);
      }
    }
  }
  const descendantSelectorByInstanceId = /* @__PURE__ */ new Map();
  for (const prop2 of props2.values()) {
    if (prop2.name === "selector" && prop2.type === "string") {
      descendantSelectorByInstanceId.set(prop2.instanceId, prop2.value);
    }
  }
  const instanceByRule = /* @__PURE__ */ new Map();
  for (const selection of styleSourceSelections2.values()) {
    let { instanceId: instanceId3 } = selection;
    const { values } = selection;
    if (instanceId3 === ROOT_INSTANCE_ID) {
      const rule2 = userSheet.addNestingRule(`:root`);
      rule2.applyMixins(values);
      continue;
    }
    let descendantSuffix = "";
    const instance22 = instances2.get(instanceId3);
    if (instance22 === void 0) {
      continue;
    }
    if (instance22.component === descendantComponent) {
      const parentId = parentIdByInstanceId.get(instanceId3);
      const descendantSelector = descendantSelectorByInstanceId.get(instanceId3);
      if (parentId && descendantSelector) {
        descendantSuffix = descendantSelector;
        instanceId3 = parentId;
      }
    }
    const meta = componentMetas.get(instance22.component);
    const [_namespace, shortName] = parseComponentName(instance22.component);
    const baseName = instance22.label ?? (meta == null ? void 0 : meta.label) ?? shortName;
    const className = `w-${scope.getName(instanceId3, baseName)}`;
    if (atomic === false) {
      let classList = classes.get(instanceId3);
      if (classList === void 0) {
        classList = [];
        classes.set(instanceId3, classList);
      }
      classList.push(className);
    }
    const rule = userSheet.addNestingRule(`.${className}`, descendantSuffix);
    rule.applyMixins(values);
    instanceByRule.set(rule, instanceId3);
  }
  const fontCss = fontSheet.cssText;
  const presetCss = presetSheet.cssText.replaceAll(
    "@media all ",
    "@layer presets "
  );
  const tagStyleCss = tagStyleSheet.cssText;
  const tagStyleCssPrefix = tagStyleCss ? `${tagStyleCss}
` : "";
  if (atomic) {
    const { cssText } = generateAtomic(userSheet, {
      getKey: (rule) => instanceByRule.get(rule),
      transformValue: imageValueTransformer,
      classes
    });
    return {
      cssText: `${fontCss}${presetCss}
${tagStyleCssPrefix}${cssText}`,
      classes
    };
  }
  return {
    cssText: `${fontCss}${presetCss}
${tagStyleCssPrefix}${userSheet.cssText}`,
    classes
  };
};
var unique = (values) => [...new Set(values)];
var toInputJsonSchemaObject = (schema) => {
  if (schema === void 0) {
    return;
  }
  if (schema === true) {
    return {};
  }
  if (schema === false) {
    return { not: {} };
  }
  return schema;
};
var annotationInputJsonSchemaFields = /* @__PURE__ */ new Set(["description", "default"]);
var isUnconstrainedInputJsonSchema = (schema) => Object.entries(schema).every(
  ([field, value]) => value === void 0 || annotationInputJsonSchemaFields.has(field)
);
var inputJsonSchemaAcceptsType = (schema, type2, options = {}) => {
  if (options.treatUnconstrainedAsAny === true && isUnconstrainedInputJsonSchema(schema)) {
    return true;
  }
  const schemaObject = toInputJsonSchemaObject(schema);
  if (schemaObject === void 0) {
    return false;
  }
  const types = schemaObject.type === void 0 ? [] : Array.isArray(schemaObject.type) ? schemaObject.type : [schemaObject.type];
  if (types.includes(type2)) {
    return true;
  }
  if (type2 === "object" && (schemaObject.properties !== void 0 || schemaObject.required !== void 0 || schemaObject.additionalProperties !== void 0)) {
    return true;
  }
  if (type2 === "array" && (schemaObject.items !== void 0 || schemaObject.prefixItems !== void 0 || schemaObject.minItems !== void 0 || schemaObject.maxItems !== void 0)) {
    return true;
  }
  for (const combinator of ["anyOf", "oneOf"]) {
    if (schemaObject[combinator] !== void 0) {
      return schemaObject[combinator].some((item) => {
        const itemSchema = toInputJsonSchemaObject(item);
        return itemSchema === void 0 ? false : inputJsonSchemaAcceptsType(itemSchema, type2, options);
      });
    }
  }
  if (schemaObject.allOf !== void 0) {
    return schemaObject.allOf.length > 0 && schemaObject.allOf.every((item) => {
      const itemSchema = toInputJsonSchemaObject(item);
      return itemSchema === void 0 ? false : inputJsonSchemaAcceptsType(itemSchema, type2, options);
    });
  }
  return false;
};
var combineInputJsonSchemas = (left, right, combinator) => ({ [combinator]: [left, right] });
var inputJsonSchemaCombinators = ["anyOf", "oneOf", "allOf"];
var collectInputJsonSchemaBranchValue = (schema, readValue, combineValues) => {
  let value = readValue(schema);
  for (const combinator of inputJsonSchemaCombinators) {
    for (const item of (schema == null ? void 0 : schema[combinator]) ?? []) {
      const itemSchema = toInputJsonSchemaObject(item);
      const itemValue = collectInputJsonSchemaBranchValue(
        itemSchema,
        readValue,
        combineValues
      );
      if (itemValue !== void 0) {
        value = value === void 0 ? itemValue : combineValues(value, itemValue, combinator);
      }
    }
  }
  return value;
};
var mergeInputJsonSchemaProperties = (left, right, combinator) => {
  const result = { ...left };
  for (const [field, schema] of Object.entries(right)) {
    const current = result[field];
    result[field] = current === void 0 ? schema : combineInputJsonSchemas(current, schema, combinator);
  }
  return result;
};
var getInputJsonSchemaProperties = (schema) => collectInputJsonSchemaBranchValue(
  schema,
  (schema2) => {
    const properties = Object.entries((schema2 == null ? void 0 : schema2.properties) ?? {}).flatMap(
      ([field, value]) => {
        const valueSchema = toInputJsonSchemaObject(value);
        return valueSchema === void 0 ? [] : [[field, valueSchema]];
      }
    );
    return properties.length === 0 ? void 0 : Object.fromEntries(properties);
  },
  mergeInputJsonSchemaProperties
);
var getInputJsonSchemaAdditionalProperties = (schema) => collectInputJsonSchemaBranchValue(
  schema,
  (schema2) => typeof (schema2 == null ? void 0 : schema2.additionalProperties) === "object" ? schema2.additionalProperties : (schema2 == null ? void 0 : schema2.additionalProperties) === true ? {} : void 0,
  combineInputJsonSchemas
);
var intersectStrings = (left, right) => left.filter((value) => right.includes(value));
var getInputJsonSchemaRequiredFields = (schema) => {
  var _a8;
  if (schema === void 0) {
    return [];
  }
  const allOfRequired = (_a8 = schema.allOf) == null ? void 0 : _a8.map(toInputJsonSchemaObject).filter((schema2) => schema2 !== void 0).flatMap(getInputJsonSchemaRequiredFields);
  const anyBranchSchemas = [...schema.anyOf ?? [], ...schema.oneOf ?? []].map(toInputJsonSchemaObject).filter((schema2) => schema2 !== void 0);
  const anyOfRequired = anyBranchSchemas.length === 0 ? void 0 : anyBranchSchemas.map(getInputJsonSchemaRequiredFields).reduce(intersectStrings);
  return unique([
    ...schema.required ?? [],
    ...allOfRequired ?? [],
    ...anyOfRequired ?? []
  ]);
};
var getInputJsonSchemaMetadata = (inputSchema) => {
  const properties = getInputJsonSchemaProperties(inputSchema) ?? {};
  return {
    inputFields: Object.keys(properties),
    requiredInputFields: getInputJsonSchemaRequiredFields(inputSchema).filter(
      (field) => field in properties
    ),
    inputFieldTypes: Object.fromEntries(
      Object.entries(properties).flatMap(
        ([field, schema]) => inputJsonSchemaAcceptsType(schema, "array") ? [[field, "array"]] : []
      )
    )
  };
};
var resolveManagedFormErrorSlot = (instance22, instances2, dataSources2, props2) => {
  const child = instance22.children[0];
  if (instance22.children.length !== 1 || child.type !== "text" || child.placeholder !== true || child.value !== "Sorry, something went wrong.") {
    return instance22;
  }
  const visited = /* @__PURE__ */ new Set();
  let current = instance22;
  while (!visited.has(current.id)) {
    visited.add(current.id);
    const parent = [...instances2.values()].find(
      (candidate) => candidate.children.some(
        (child2) => child2.type === "id" && child2.value === current.id
      )
    );
    if (!parent) {
      return instance22;
    }
    const component = parent.component.split(":").at(-1);
    if (component === "WebhookForm") {
      return instance22;
    }
    if (component === "ResourceForm") {
      const resultAction = [...props2.values()].find(
        (prop2) => prop2.instanceId === parent.id && prop2.name === "onResultChange" && prop2.type === "action"
      );
      if ((resultAction == null ? void 0 : resultAction.type) !== "action") {
        return instance22;
      }
      const errors = [...dataSources2.values()].find(
        (source) => source.type === "variable" && source.scopeInstanceId === parent.id && resultAction.value.some(({ args, code: code3 }) => {
          return args.some(
            (arg) => hasPropertyAssignment({
              code: code3,
              target: encodeDataVariableId(source.id),
              source: arg,
              property: "errors"
            })
          );
        })
      );
      if (!errors) {
        return instance22;
      }
      return {
        ...instance22,
        children: [
          {
            type: "expression",
            value: encodeDataVariableId(errors.id)
          }
        ]
      };
    }
    current = parent;
  }
  return instance22;
};
var formatManagedFormErrors = (errors) => Array.isArray(errors) ? errors.map(
  (error) => typeof (error == null ? void 0 : error.message) === "string" ? error.message : ""
).join("\n") : "";

export {
  normalizeAssetFolderName,
  getAssetFolderSiblingKey,
  createAssetFolderHierarchy,
  assetFolderId,
  assetFolderName,
  assetFolderIssue,
  assetFolder,
  assetFolders,
  assetType,
  fontAsset,
  imageMeta,
  videoMeta,
  assetMetaUpdate,
  imageAsset,
  videoAsset,
  fileAsset,
  asset,
  mergeAssetMeta,
  assets,
  assetQueryFilterValueExpression,
  assetQueryWhereExpression,
  assetQueryLimitExpression,
  assetQueryOffsetExpression,
  assetQueryResourceConfigurationInput,
  assetQueryResourceConfigurationPatchInput,
  responseHeaderDefinitions,
  forbiddenCustomResponseHeaderNames,
  getResponseHeaderDefinition,
  customResponseHeader,
  customResponseHeaders,
  customResponseHeaderKey,
  editCustomResponseHeaders,
  hasCustomResponseHeaders,
  pageId,
  folderId,
  folderName,
  folder,
  pageName,
  pageTitle,
  documentTypes,
  pageAuth,
  homePagePath,
  redirectSourcePath,
  pagePath,
  page,
  pageTemplate,
  projectMeta,
  projectNewRedirectPath,
  pageRedirect,
  compilerSettings,
  isPageDraft,
  getPageDraftabilityError,
  pages,
  getSystemSearch,
  appendSystemSearch,
  appendFormDataToSearchParams,
  expressionBindingMode,
  expressionBindingShape,
  getExpressionBindingError,
  expressionBinding,
  textChildValue,
  textChild,
  instanceComponent,
  instanceTag,
  instanceAttributes,
  instanceCreateInput,
  instanceFilterInput,
  idChild,
  expressionChild,
  instanceChild,
  instance2 as instance,
  instances,
  dataSourceVariableValue,
  dataSource,
  dataSources,
  emailResourceSettings,
  emailRequestSettings,
  resource,
  resourceRequest,
  resources,
  parseEmailMailboxes,
  parseEmailSender,
  isEmailBindingDataSourceAvailable,
  emailSettingsInvalidMessage,
  resolveEmailSenderExpression,
  resolveEmailSenderSettingsExpression,
  resolveEmailRecipientsExpression,
  defaultEmailSubject,
  defaultEmailBody,
  defaultEmailConfirmationSubject,
  maxEmailSubjectLength,
  defaultVisitorConfirmationBody,
  resolveVisitorConfirmationCopy,
  createFormEmailDataProxy,
  validateEmailSubject,
  getDefaultFormEmailBodyExpression,
  resolveEmailResourceSettings,
  RANGE_UNITS,
  rangeUnitValue,
  durationUnitValue,
  insetUnitValue,
  animationKeyframe,
  scrollAnimation,
  viewAnimation,
  animationAction,
  createAnimationActionInput,
  prop,
  props,
  breakpoint,
  breakpoints,
  initialBreakpoints,
  tags,
  getTagStyleId,
  isTagStyleTag,
  getTagFromStyleId,
  styleSource,
  styleSources,
  styleSourceSelection,
  styleSourceSelections,
  styleDecl,
  getStyleDeclKey,
  styles,
  templates,
  publishedDeploymentDestination,
  deployment,
  isPublishedDeployment,
  getPublishTarget,
  webstudioFragment,
  textContentPropMeta,
  propMeta,
  presetStyleDecl,
  componentCategories,
  normalizeComponentCategory,
  shouldFilterComponentCategory,
  componentState,
  contentModel,
  selectionReveal,
  wsComponentMeta,
  contentBlockSourceProp,
  contentBlockDocumentProp,
  contentBlockSource,
  contentBlockSourcePropSchema,
  contentBlockExternalContentIdentity,
  invalidMdxDiagnosticReason,
  contentBlockDiagnostic,
  MIME_CATEGORIES,
  getFileExtension,
  getFileNameParts,
  getAssetContentHash,
  isContentHash,
  createAssetContentRevision,
  parseAssetName,
  getAssetDisplayNameParts,
  formatAssetName,
  ALLOWED_FILE_TYPES,
  ALLOWED_FILE_EXTENSIONS,
  FILE_EXTENSIONS_BY_CATEGORY,
  IMAGE_EXTENSIONS,
  IMAGE_MIME_TYPES,
  RESIZABLE_IMAGE_MIME_TYPES,
  VIDEO_EXTENSIONS,
  VIDEO_MIME_TYPES,
  FONT_EXTENSIONS,
  getMimeTypeByExtension,
  getAssetTextEditorLanguage,
  isTextFileAsset,
  isMdxFileAsset,
  getMimeTypeByFilename,
  isResizableImageFileName,
  isAllowedExtension,
  isAllowedMimeCategory,
  acceptToMimePatterns,
  acceptToMimeCategories,
  getAssetMime,
  doesAssetMatchMimePatterns,
  InvalidAssetFileNameError,
  validateFileName,
  detectAssetType,
  decodePathFragment,
  getAssetUrl,
  toRuntimeAsset,
  toAssetReferenceRuntimeData,
  normalizeAssetFolderData,
  createAssetResourceRequest,
  hasAssetsResourceUrl,
  isAssetsResource,
  createReachableAssetContentCompilationPlanResult,
  createReachableAssetContentCompilationPlan,
  createDefaultStructuredAssetQueryResourceConfiguration,
  parseStructuredAssetQueryResourceBodyResult,
  parseStructuredAssetQueryResourceBody,
  createStructuredAssetQueryResourceBody,
  managedFormRequestParamName,
  managedFormEndpointPrefix,
  maxFormActions,
  resourceFormActionUrl,
  navigationFormActionUrl,
  isFormSubmission,
  validateFormSubmission,
  getFormActions,
  escapeJsonLdScriptText,
  parseJsonLd,
  validateJsonLd,
  hasTopLevelJsonLdContext,
  rootComponent,
  elementComponent,
  portalComponent,
  collectionComponent,
  collectionDescription,
  descendantComponent,
  blockComponent,
  blockBodyComponent,
  blockTemplateComponent,
  blockBodyMeta,
  blockTemplateMeta,
  coreMetas,
  isCoreComponent,
  isComponentDetachable,
  ROOT_INSTANCE_ID,
  getParentInstanceById,
  findTreeInstanceIds,
  findTreeInstanceIdsExcludingSubtrees,
  findTreeInstanceIdsExcludingSlotDescendants,
  findTreeInstanceIdsExcludingBlockTemplates,
  findChildReferenceIndex,
  findParentInstanceReference,
  parseComponentName,
  getComponentJsxName,
  getComponentByJsxName,
  getInstanceName,
  getHtmlTagsFromProps,
  getHtmlTagFromInstance,
  getIndexesWithinAncestors,
  SYSTEM_VARIABLE_ID,
  systemParameter,
  encodeDataVariableId,
  decodeDataVariableId,
  generateExpression,
  executeExpression,
  contentBlockMdxTemplateDescriptors,
  getContentBlockMdxTemplateDescriptor,
  isContentBlockMdxTemplateInsertable,
  getDefaultContentBlockTemplateName,
  getContentBlockTemplateName,
  assignUniqueBlockTemplateNamesMutable,
  createContentBlockExternalContentIdentity,
  parseContentBlockSourceProp,
  getContentBlockSource,
  getContentBlockSources,
  isEqualContentBlockSource,
  getStaticContentBlockSourceAssetId,
  isSafeContentBlockDocumentPath,
  getWritableContentBlockDocumentBinding,
  findWritableContentBlockDocumentBindings,
  findContentBlockTemplateContainers,
  findContentBlockBodyContainers,
  findContentBlockBodyContainerPaths,
  getContentBlockBodyContainer,
  formatContentBlockSourceIntegrityIssue,
  getContentBlockSourceIntegrityIssues,
  allocateUniqueContentBlockTemplateName,
  codeTextDefaultLanguage,
  codeTextDefaultTheme,
  isPathnamePattern,
  matchPathnameParams,
  removeTrailingSlash,
  isAbsoluteUrl,
  ROOT_FOLDER_ID,
  isPage,
  isPageTemplate,
  isRootFolder,
  getPageById,
  getFolderById,
  getAllPages,
  getPublishablePages,
  getAllFolders,
  getHomePage,
  findPageByIdOrPath,
  findParentFolderByChildId,
  getPagePath,
  isPageEligibleForSitemap,
  getStaticSiteMapXml,
  createScope,
  getExpressionDataSourceIds,
  hasResourceOutputDependency,
  getResourceDataSourceIds,
  getResourceDependencyIds,
  getPageResourceRootIds,
  getTransitiveResourceIds,
  getResourceCycleDataSourceIds,
  generateResources,
  replaceFormActionsWithResources,
  getFormEmailStringifyOptions,
  getFormEmailFieldNames,
  getPageSubmissionResourceIds,
  generatePageResources,
  generateManagedFormResources,
  generatePageMeta,
  isInternalHref,
  resolveLocalLinkUrl,
  isLocalLinkActive,
  resolveRedirectUrl,
  createId,
  addFontRules,
  createImageValueTransformer,
  generateCss,
  toInputJsonSchemaObject,
  inputJsonSchemaAcceptsType,
  getInputJsonSchemaProperties,
  getInputJsonSchemaAdditionalProperties,
  getInputJsonSchemaMetadata,
  resolveManagedFormErrorSlot,
  formatManagedFormErrors
};
//# sourceMappingURL=chunk-SF2WPG7Z.js.map
