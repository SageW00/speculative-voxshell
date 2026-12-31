import {
  blockBodyComponent,
  blockComponent,
  blockTemplateComponent,
  collectionComponent,
  contentBlockDocumentProp,
  decodeDataVariableId,
  descendantComponent,
  elementComponent,
  findPageByIdOrPath,
  findTreeInstanceIdsExcludingSubtrees,
  generateExpression,
  getIndexesWithinAncestors,
  getPagePath,
  isFormSubmission,
  parseComponentName,
  resolveManagedFormErrorSlot
} from "./chunk-SF2WPG7Z.js";
import "./chunk-VY2VITKR.js";
import {
  browserInfoParameterName,
  formDataParameterName,
  indexProperty,
  tagProperty
} from "./chunk-NG7P5D2B.js";
import "./chunk-L3ZORRRN.js";
import {
  transpileExpression
} from "./chunk-2W2TM2HX.js";
import "./chunk-6G433XVO.js";
import "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/content-engine/lib/jsx-attributes.js
var standardAttributesToReactProps = {
  "accept-charset": "acceptCharset",
  accesskey: "accessKey",
  allowfullscreen: "allowFullScreen",
  autocapitalize: "autoCapitalize",
  autocomplete: "autoComplete",
  autocorrect: "autoCorrect",
  autofocus: "autoFocus",
  autoplay: "autoPlay",
  charset: "charSet",
  class: "className",
  colspan: "colSpan",
  contenteditable: "contentEditable",
  crossorigin: "crossOrigin",
  datetime: "dateTime",
  enctype: "encType",
  enterkeyhint: "enterKeyHint",
  fetchpriority: "fetchPriority",
  for: "htmlFor",
  formmethod: "formMethod",
  formaction: "formAction",
  formenctype: "formEncType",
  formnovalidate: "formNoValidate",
  formtarget: "formTarget",
  hreflang: "hrefLang",
  "http-equiv": "httpEquiv",
  imagesizes: "imageSizes",
  imagesrcset: "imageSrcSet",
  inputmode: "inputMode",
  itemid: "itemID",
  itemprop: "itemProp",
  itemref: "itemRef",
  itemscope: "itemScope",
  itemtype: "itemType",
  maxlength: "maxLength",
  minlength: "minLength",
  nomodule: "noModule",
  novalidate: "noValidate",
  playsinline: "playsInline",
  readonly: "readOnly",
  referrerpolicy: "referrerPolicy",
  rowspan: "rowSpan",
  spellcheck: "spellCheck",
  srcdoc: "srcDoc",
  srclang: "srcLang",
  srcset: "srcSet",
  tabindex: "tabIndex",
  usemap: "useMap",
  "alignment-baseline": "alignmentBaseline",
  "baseline-shift": "baselineShift",
  "clip-path": "clipPath",
  "clip-rule": "clipRule",
  "color-interpolation": "colorInterpolation",
  "color-interpolation-filters": "colorInterpolationFilters",
  "color-profile": "colorProfile",
  "color-rendering": "colorRendering",
  "dominant-baseline": "dominantBaseline",
  "enable-background": "enableBackground",
  "fill-opacity": "fillOpacity",
  "fill-rule": "fillRule",
  "flood-opacity": "floodOpacity",
  "flood-color": "floodColor",
  "font-family": "fontFamily",
  "font-size": "fontSize",
  "font-size-adjust": "fontSizeAdjust",
  "font-stretch": "fontStretch",
  "font-style": "fontStyle",
  "font-variant": "fontVariant",
  "font-weight": "fontWeight",
  "glyph-orientation-horizontal": "glyphOrientationHorizontal",
  "glyph-orientation-vertical": "glyphOrientationVertical",
  "image-rendering": "imageRendering",
  "letter-spacing": "letterSpacing",
  "lighting-color": "lightingColor",
  "marker-end": "markerEnd",
  "marker-mid": "markerMid",
  "marker-start": "markerStart",
  "pointer-events": "pointerEvents",
  popovertarget: "popoverTarget",
  popovertargetaction: "popoverTargetAction",
  "shape-rendering": "shapeRendering",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-miterlimit": "strokeMiterlimit",
  "stroke-width": "strokeWidth",
  "stroke-opacity": "strokeOpacity",
  "text-anchor": "textAnchor",
  "text-decoration": "textDecoration",
  "text-rendering": "textRendering",
  "unicode-bidi": "unicodeBidi",
  "word-spacing": "wordSpacing",
  "writing-mode": "writingMode",
  "xlink:actuate": "xlinkActuate",
  "xlink:arcrole": "xlinkArcrole",
  "xlink:href": "xlinkHref",
  "xlink:role": "xlinkRole",
  "xlink:show": "xlinkShow",
  "xlink:title": "xlinkTitle",
  "xlink:type": "xlinkType",
  "xml:base": "xmlBase",
  "xml:lang": "xmlLang",
  "xml:space": "xmlSpace",
  dirname: "dirName"
};
var reactPropsToStandardAttributes = {
  acceptCharset: "accept-charset",
  accessKey: "accesskey",
  allowFullScreen: "allowfullscreen",
  autoCapitalize: "autocapitalize",
  autoComplete: "autocomplete",
  autoCorrect: "autocorrect",
  autoFocus: "autofocus",
  autoPlay: "autoplay",
  charSet: "charset",
  className: "class",
  colSpan: "colspan",
  contentEditable: "contenteditable",
  crossOrigin: "crossorigin",
  dateTime: "datetime",
  encType: "enctype",
  enterKeyHint: "enterkeyhint",
  fetchPriority: "fetchpriority",
  htmlFor: "for",
  formMethod: "formmethod",
  formAction: "formaction",
  formEncType: "formenctype",
  formNoValidate: "formnovalidate",
  formTarget: "formtarget",
  hrefLang: "hreflang",
  httpEquiv: "http-equiv",
  imageSizes: "imagesizes",
  imageSrcSet: "imagesrcset",
  inputMode: "inputmode",
  itemID: "itemid",
  itemProp: "itemprop",
  itemRef: "itemref",
  itemScope: "itemscope",
  itemType: "itemtype",
  maxLength: "maxlength",
  minLength: "minlength",
  noModule: "nomodule",
  noValidate: "novalidate",
  playsInline: "playsinline",
  readOnly: "readonly",
  referrerPolicy: "referrerpolicy",
  rowSpan: "rowspan",
  spellCheck: "spellcheck",
  srcDoc: "srcdoc",
  srcLang: "srclang",
  srcSet: "srcset",
  tabIndex: "tabindex",
  useMap: "usemap",
  alignmentBaseline: "alignment-baseline",
  baselineShift: "baseline-shift",
  clipPath: "clip-path",
  clipRule: "clip-rule",
  colorInterpolation: "color-interpolation",
  colorInterpolationFilters: "color-interpolation-filters",
  colorProfile: "color-profile",
  colorRendering: "color-rendering",
  dominantBaseline: "dominant-baseline",
  enableBackground: "enable-background",
  fillOpacity: "fill-opacity",
  fillRule: "fill-rule",
  floodOpacity: "flood-opacity",
  floodColor: "flood-color",
  fontFamily: "font-family",
  fontSize: "font-size",
  fontSizeAdjust: "font-size-adjust",
  fontStretch: "font-stretch",
  fontStyle: "font-style",
  fontVariant: "font-variant",
  fontWeight: "font-weight",
  glyphOrientationHorizontal: "glyph-orientation-horizontal",
  glyphOrientationVertical: "glyph-orientation-vertical",
  imageRendering: "image-rendering",
  letterSpacing: "letter-spacing",
  lightingColor: "lighting-color",
  markerEnd: "marker-end",
  markerMid: "marker-mid",
  markerStart: "marker-start",
  pointerEvents: "pointer-events",
  popoverTarget: "popovertarget",
  popoverTargetAction: "popovertargetaction",
  shapeRendering: "shape-rendering",
  stopColor: "stop-color",
  stopOpacity: "stop-opacity",
  strokeDasharray: "stroke-dasharray",
  strokeDashoffset: "stroke-dashoffset",
  strokeLinecap: "stroke-linecap",
  strokeLinejoin: "stroke-linejoin",
  strokeMiterlimit: "stroke-miterlimit",
  strokeWidth: "stroke-width",
  strokeOpacity: "stroke-opacity",
  textAnchor: "text-anchor",
  textDecoration: "text-decoration",
  textRendering: "text-rendering",
  unicodeBidi: "unicode-bidi",
  wordSpacing: "word-spacing",
  writingMode: "writing-mode",
  xlinkActuate: "xlink:actuate",
  xlinkArcrole: "xlink:arcrole",
  xlinkHref: "xlink:href",
  xlinkRole: "xlink:role",
  xlinkShow: "xlink:show",
  xlinkTitle: "xlink:title",
  xlinkType: "xlink:type",
  xmlBase: "xml:base",
  xmlLang: "xml:lang",
  xmlSpace: "xml:space",
  dirName: "dirname"
};
var getJsxPropName = ({
  instancePropName,
  acceptsHtmlAttributes,
  componentPropNames
}) => {
  if (instancePropName === "class") {
    return "className";
  }
  if (componentPropNames == null ? void 0 : componentPropNames.has(instancePropName)) {
    return instancePropName;
  }
  if (acceptsHtmlAttributes === false) {
    return instancePropName;
  }
  return standardAttributesToReactProps[instancePropName] ?? instancePropName;
};
var getInstancePropName = ({
  jsxPropName,
  acceptsHtmlAttributes,
  componentPropNames
}) => {
  if (jsxPropName === "className") {
    return "class";
  }
  if (componentPropNames == null ? void 0 : componentPropNames.has(jsxPropName)) {
    return jsxPropName;
  }
  if (acceptsHtmlAttributes === false) {
    return jsxPropName;
  }
  return reactPropsToStandardAttributes[jsxPropName] ?? jsxPropName;
};

// node_modules/@webstudio-is/react-sdk/lib/index.js
var getRemixSegment = (segment) => {
  var _a, _b;
  if (segment === "*") {
    return "$";
  }
  const match = segment.match(/^:(?<name>\w+)(?<modifier>\*|\?)?$/);
  const name = (_a = match == null ? void 0 : match.groups) == null ? void 0 : _a.name;
  const modifier = (_b = match == null ? void 0 : match.groups) == null ? void 0 : _b.modifier;
  if (name) {
    if (modifier === "*") {
      return "$";
    }
    if (modifier === "?") {
      return `($${name})`;
    }
    return `$${name}`;
  }
  return `[${segment}]`;
};
var generateRemixRoute = (pathname) => {
  if (pathname.startsWith("/")) {
    pathname = pathname.slice(1);
  }
  if (pathname === "") {
    return `_index`;
  }
  const base = pathname.split("/").map(getRemixSegment).join(".");
  const tail = pathname.endsWith("*") ? "" : "._index";
  return `${base}${tail}`;
};
var toWebstudioParams = (pathname, params) => {
  var _a;
  const result = { ...params };
  const namedSplat = (_a = pathname.match(/:(\w+)\*$/)) == null ? void 0 : _a[1];
  if (namedSplat) {
    result[namedSplat] = result["*"];
    delete result["*"];
  } else if (pathname.endsWith("/*")) {
    result[0] = result["*"];
    delete result["*"];
  }
  return result;
};
var generateRemixParams = (pathname) => `export const getRemixParams = (params: Record<string, string | undefined>) => toWebstudioParams(${JSON.stringify(pathname)}, params);`;
var normalizeProps = ({
  props,
  assetBaseUrl,
  assets,
  uploadingImageAssets,
  pages,
  source
}) => {
  const newProps = [];
  for (const prop of props) {
    if (prop.type === "asset") {
      const assetId = prop.value;
      const asset = assets.get(assetId) ?? uploadingImageAssets.find((asset2) => asset2.id === assetId);
      if (asset === void 0) {
        continue;
      }
      const propBase = {
        id: prop.id,
        name: prop.name,
        required: prop.required,
        instanceId: prop.instanceId
      };
      if (prop.name === "width" && asset.type === "image") {
        newProps.push({
          ...propBase,
          type: "number",
          value: asset.meta.width
        });
        continue;
      }
      if (prop.name === "height" && asset.type === "image") {
        newProps.push({
          ...propBase,
          type: "number",
          value: asset.meta.height
        });
        continue;
      }
      if (prop.name === "alt" && asset.type === "image") {
        newProps.push({
          ...propBase,
          type: "string",
          value: asset.description ?? ""
        });
        continue;
      }
      newProps.push({
        ...propBase,
        type: "string",
        value: `${assetBaseUrl}${asset.name}`
      });
      if (source === "canvas") {
        newProps.push({
          id: `${prop.instanceId}-${asset.id}-assetId`,
          name: "$webstudio$canvasOnly$assetId",
          required: false,
          instanceId: prop.instanceId,
          type: "string",
          value: asset.id
        });
      }
      continue;
    }
    if (prop.type === "page") {
      let idProp;
      const pageId = typeof prop.value === "string" ? prop.value : prop.value.pageId;
      const page = findPageByIdOrPath(pageId, pages);
      if (page === void 0) {
        continue;
      }
      if (typeof prop.value !== "string") {
        const { instanceId } = prop.value;
        idProp = props.find(
          (prop2) => prop2.instanceId === instanceId && prop2.name === "id"
        );
      }
      const path = getPagePath(page.id, pages);
      const url = new URL(path, "https://any-valid.url");
      let value = url.pathname;
      if ((idProp == null ? void 0 : idProp.type) === "string") {
        const hash = idProp.value;
        url.hash = encodeURIComponent(hash);
        value = `${url.pathname}${url.hash}`;
      }
      newProps.push({
        id: prop.id,
        name: prop.name,
        required: prop.required,
        instanceId: prop.instanceId,
        type: "string",
        value
      });
      continue;
    }
    newProps.push(prop);
  }
  return newProps;
};
var idAttribute = "data-ws-id";
var selectorIdAttribute = "data-ws-selector";
var componentAttribute = "data-ws-component";
var showAttribute = "data-ws-show";
var inflatedAttribute = "data-ws-collapsed";
var textContentAttribute = "data-ws-text-content";
var findTreeInstanceIdsExcludingStaticHidden = ({
  instances,
  props,
  rootInstanceId
}) => {
  const hiddenInstanceIds = /* @__PURE__ */ new Set();
  for (const prop of props.values()) {
    if (prop.name === showAttribute && prop.type === "boolean" && prop.value === false) {
      hiddenInstanceIds.add(prop.instanceId);
    }
  }
  return findTreeInstanceIdsExcludingSubtrees(
    instances,
    rootInstanceId,
    hiddenInstanceIds
  );
};
var attributeNameStartChar = "A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD";
var attributeNameChar = attributeNameStartChar + ":\\-0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040";
var validAttributeNameRegex = new RegExp(
  // eslint-disable-next-line no-misleading-character-class
  "^[" + attributeNameStartChar + "][" + attributeNameChar + "]*$"
);
var illegalAttributeNameCache = /* @__PURE__ */ new Map();
var validatedAttributeNameCache = /* @__PURE__ */ new Map();
var isAttributeNameSafe = (attributeName) => {
  if (validatedAttributeNameCache.has(attributeName)) {
    return true;
  }
  if (illegalAttributeNameCache.has(attributeName)) {
    return false;
  }
  if (validAttributeNameRegex.test(attributeName)) {
    validatedAttributeNameCache.set(attributeName, true);
    return true;
  }
  illegalAttributeNameCache.set(attributeName, true);
  return false;
};
var getCollectionEntries = (data) => {
  if (data === null || data === void 0) {
    return [];
  }
  if (typeof data !== "object") {
    return [];
  }
  const entries = Object.entries(data);
  if (Array.isArray(data)) {
    return entries.map(([key, value]) => [Number(key), value]);
  }
  return entries;
};
var isStaticCollectionExpression = (expression) => {
  const trimmedExpression = expression.trim();
  return trimmedExpression.startsWith("[") && trimmedExpression.endsWith("]") || trimmedExpression.startsWith("{") && trimmedExpression.endsWith("}") || trimmedExpression.startsWith("({") && trimmedExpression.endsWith("})");
};
var generateCollectionIterationCode = ({
  dataExpression,
  keyVariable,
  itemVariable
}) => {
  const safeDataExpression = isStaticCollectionExpression(dataExpression) ? dataExpression : `${dataExpression} ?? {}`;
  return `Object.entries(
  // @ts-ignore
  ${safeDataExpression}
).map(([_key, ${itemVariable}]: any) => {
  const ${keyVariable} = Array.isArray(${dataExpression}) ? Number(_key) : _key;
  return`;
};
var generateAction = ({
  scope,
  prop,
  dataSources,
  usedDataSources
}) => {
  const setters = /* @__PURE__ */ new Set();
  let args = [];
  let assignersCode = "";
  for (const value of prop.value) {
    args = value.args;
    assignersCode += transpileExpression({
      expression: value.code,
      executable: true,
      replaceVariable: (identifier, assignee) => {
        if (args == null ? void 0 : args.includes(identifier)) {
          return;
        }
        const depId = decodeDataVariableId(identifier);
        const dep = depId ? dataSources.get(depId) : void 0;
        if (dep) {
          usedDataSources.set(dep.id, dep);
          if (assignee) {
            setters.add(dep);
          }
          const valueName = scope.getName(dep.id, dep.name);
          return valueName;
        }
        console.error(`Unknown dependency "${identifier}"`);
      }
    });
    assignersCode += `
`;
  }
  let settersCode = "";
  for (const dataSource of setters) {
    const valueName = scope.getName(dataSource.id, dataSource.name);
    const setterName = scope.getName(
      `set$${dataSource.id}`,
      `set$${dataSource.name}`
    );
    settersCode += `${setterName}(${valueName})
`;
  }
  const argsList = args.map((arg) => `${arg}: any`).join(", ");
  let generated = "";
  generated += `(${argsList}) => {
`;
  generated += assignersCode;
  generated += settersCode;
  generated += `}`;
  return generated;
};
var generatePropValue = ({
  scope,
  prop,
  dataSources,
  usedDataSources
}) => {
  if (prop.type === "asset" || prop.type === "page") {
    return;
  }
  if (prop.type === "string" || prop.type === "number" || prop.type === "boolean" || prop.type === "string[]" || prop.type === "json" || prop.type === "animationAction") {
    return JSON.stringify(prop.value);
  }
  if (prop.type === "parameter") {
    const dataSource = dataSources.get(prop.value);
    if (dataSource === void 0) {
      return;
    }
    usedDataSources.set(dataSource.id, dataSource);
    return scope.getName(dataSource.id, dataSource.name);
  }
  if (prop.type === "expression") {
    return generateExpression({
      expression: prop.value,
      dataSources,
      usedDataSources,
      scope
    });
  }
  if (prop.type === "action") {
    return generateAction({ scope, prop, dataSources, usedDataSources });
  }
  if (prop.type === "resource") {
    return JSON.stringify(scope.getName(prop.value, prop.name));
  }
  prop;
};
var generateJsxElement = ({
  context = "jsx",
  scope,
  metas,
  tagsOverrides,
  instance,
  props,
  resources,
  dataSources,
  usedDataSources,
  indexesWithinAncestors,
  children,
  classesMap,
  policy
}) => {
  var _a, _b, _c, _d, _e, _f;
  if (instance.component === descendantComponent) {
    return "";
  }
  const meta = metas.get(instance.component);
  const hasTags = Object.keys((meta == null ? void 0 : meta.presetStyle) ?? {}).length > 0;
  let generatedProps = "";
  const index = indexesWithinAncestors.get(instance.id);
  if (index !== void 0) {
    generatedProps += `
${indexProperty}="${index}"`;
  }
  if (instance.tag !== void 0 && instance.component !== elementComponent) {
    generatedProps += `
${tagProperty}=${JSON.stringify(instance.tag)}`;
  }
  let conditionValue;
  let collectionDataValue;
  let collectionItemValue;
  let collectionItemKeyValue;
  const classNameValues = [];
  const projectedResourceProps = /* @__PURE__ */ new Map();
  const componentPropNames = new Set(Object.keys((meta == null ? void 0 : meta.props) ?? {}));
  const acceptsHtmlAttributes = hasTags || instance.tag !== void 0 || instance.component === elementComponent;
  const getGeneratedPropName = (instancePropName) => getJsxPropName({
    instancePropName,
    componentPropNames,
    acceptsHtmlAttributes
  });
  const propsByGeneratedName = /* @__PURE__ */ new Map();
  const classProps = /* @__PURE__ */ new Map();
  for (const prop of props.values()) {
    if (prop.instanceId !== instance.id || isAttributeNameSafe(prop.name) === false) {
      continue;
    }
    const name = getGeneratedPropName(prop.name);
    if (name === "className") {
      classProps.set(prop.name, prop);
      continue;
    }
    propsByGeneratedName.set(name, prop);
  }
  generatedProps += ((_a = policy == null ? void 0 : policy.transformProps) == null ? void 0 : _a.call(policy, instance, propsByGeneratedName)) ?? "";
  const generatedPropNames = /* @__PURE__ */ new Set([
    ...propsByGeneratedName.keys(),
    ...classProps.size > 0 ? ["className"] : []
  ]);
  for (const [name, prop] of [
    ...propsByGeneratedName,
    ...Array.from(classProps.values(), (prop2) => ["className", prop2])
  ]) {
    let propValue = generatePropValue({
      scope,
      prop,
      dataSources,
      usedDataSources
    });
    if (instance.component !== collectionComponent && ((_c = (_b = meta == null ? void 0 : meta.props) == null ? void 0 : _b[prop.name]) == null ? void 0 : _c.type) === "string" && ((_e = (_d = meta == null ? void 0 : meta.props) == null ? void 0 : _d[prop.name]) == null ? void 0 : _e.control) !== "json-code" && (prop.type === "expression" || prop.type === "parameter")) {
      propValue = `${propValue} == null ? ${propValue} : String(${propValue})`;
    }
    if (prop.type === "resource") {
      const propMeta = (_f = meta == null ? void 0 : meta.props) == null ? void 0 : _f[prop.name];
      const resource = resources == null ? void 0 : resources.get(prop.value);
      if ((propMeta == null ? void 0 : propMeta.type) === "resource" && resource !== void 0) {
        for (const propName of propMeta.generatedProps ?? []) {
          const generatedPropName = getGeneratedPropName(propName);
          if (generatedPropNames.has(generatedPropName) === false && isAttributeNameSafe(propName)) {
            projectedResourceProps.set(generatedPropName, resource[propName]);
          }
        }
      }
    }
    if (prop.name === showAttribute) {
      if (propValue === "true") {
        continue;
      }
      if (propValue === "false") {
        return "";
      }
      conditionValue = propValue;
      continue;
    }
    if (instance.component === collectionComponent) {
      if (prop.name === "data") {
        collectionDataValue = propValue;
      }
      if (prop.name === "item") {
        collectionItemValue = propValue;
      }
      if (prop.name === "itemKey") {
        collectionItemKeyValue = propValue;
      }
      continue;
    }
    if (name === "className" && propValue !== void 0) {
      classNameValues.push(propValue);
      continue;
    }
    if (propValue !== void 0) {
      generatedProps += `
${name}={${propValue}}`;
    }
  }
  for (const [name, value] of projectedResourceProps) {
    generatedProps += `
${name}={${JSON.stringify(value)}}`;
  }
  const classMapArray = classesMap == null ? void 0 : classesMap.get(instance.id);
  if (classMapArray || classNameValues.length > 0) {
    let classNameTemplate = classMapArray ? classMapArray.join(" ") : "";
    for (const classNameValue of classNameValues) {
      if (classNameTemplate) {
        classNameTemplate += " ";
      }
      classNameTemplate += "${" + classNameValue + "}";
    }
    generatedProps += "\nclassName={`" + classNameTemplate + "`}";
  }
  let generatedElement = "";
  if (instance.component === blockTemplateComponent) {
    return "";
  }
  if (instance.component === collectionComponent) {
    if (collectionDataValue === void 0 || collectionItemValue === void 0) {
      return "";
    }
    const indexVariable = scope.getName(`${instance.id}-index`, "index");
    const keyVariable = collectionItemKeyValue ?? indexVariable;
    generatedElement += `{${generateCollectionIterationCode({
      dataExpression: collectionDataValue,
      keyVariable,
      itemVariable: collectionItemValue
    })} (
`;
    generatedElement += `<Fragment key={${keyVariable}}>
`;
    generatedElement += children;
    generatedElement += `</Fragment>
`;
    generatedElement += `)
`;
    generatedElement += `})
`;
    generatedElement += `}
`;
  } else if (instance.component === blockComponent || instance.component === blockBodyComponent) {
    generatedElement += children;
  } else {
    let componentVariable;
    if (instance.component === elementComponent) {
      componentVariable = instance.tag === "" ? "div" : instance.tag ?? "div";
      const componentDescriptor = tagsOverrides == null ? void 0 : tagsOverrides[componentVariable];
      if (componentDescriptor !== void 0) {
        const [_importSource, importSpecifier] = componentDescriptor.split(":");
        componentVariable = scope.getName(componentDescriptor, importSpecifier);
      }
    } else {
      const [_namespace, shortName] = parseComponentName(instance.component);
      componentVariable = scope.getName(instance.component, shortName);
    }
    if (instance.children.length === 0) {
      generatedElement += `<${componentVariable}${generatedProps} />
`;
    } else {
      generatedElement += `<${componentVariable}${generatedProps}>
`;
      generatedElement += children;
      generatedElement += `</${componentVariable}>
`;
    }
  }
  if (conditionValue) {
    let conditionalElement = "";
    let before = "";
    let after = "";
    if (context === "jsx") {
      before = "{";
      after = "}";
    }
    conditionalElement += `${before}(${conditionValue}) &&
`;
    if (instance.component === collectionComponent || instance.component === blockComponent || instance.component === blockBodyComponent) {
      conditionalElement += "<>\n";
      conditionalElement += generatedElement;
      conditionalElement += "</>\n";
    } else {
      conditionalElement += generatedElement;
    }
    conditionalElement += `${after}
`;
    return conditionalElement;
  }
  return generatedElement;
};
var generateJsxChildren = ({
  scope,
  metas,
  tagsOverrides,
  children,
  instances,
  props,
  resources,
  dataSources,
  usedDataSources,
  indexesWithinAncestors,
  classesMap,
  policy,
  publishedContentBlocks,
  contentBodyOverride,
  usedRuntimeHelpers
}) => {
  var _a, _b, _c;
  let generatedChildren = "";
  for (const child of children) {
    if (child.type === "text") {
      if ((_a = policy == null ? void 0 : policy.skipText) == null ? void 0 : _a.call(policy, child)) {
        continue;
      }
      generatedChildren += child.value.split("\n").map((line) => `{${JSON.stringify(line)}}
`).join(`<br />
`);
      continue;
    }
    if (child.type === "expression") {
      const expression = generateExpression({
        expression: child.value,
        dataSources,
        usedDataSources,
        scope
      });
      usedRuntimeHelpers == null ? void 0 : usedRuntimeHelpers.add("renderText");
      generatedChildren += `{renderText(${expression})}
`;
      continue;
    }
    if (child.type === "id") {
      const instanceId = child.value;
      const authoredInstance = instances.get(instanceId);
      if (authoredInstance === void 0) {
        continue;
      }
      const instance = ((_b = policy == null ? void 0 : policy.resolveInstance) == null ? void 0 : _b.call(
        policy,
        authoredInstance,
        instances,
        dataSources,
        props
      )) ?? authoredInstance;
      const instanceRuntimeHelpers = usedRuntimeHelpers ? /* @__PURE__ */ new Set() : void 0;
      const publishedContent = publishedContentBlocks == null ? void 0 : publishedContentBlocks.get(instance.id);
      let generatedInstanceChildren;
      if ((contentBodyOverride == null ? void 0 : contentBodyOverride.instanceId) === instance.id) {
        generatedInstanceChildren = generateJsxChildren({
          classesMap,
          scope,
          metas,
          tagsOverrides,
          children: contentBodyOverride.children,
          instances,
          props,
          resources,
          dataSources,
          usedDataSources,
          indexesWithinAncestors,
          policy,
          publishedContentBlocks,
          usedRuntimeHelpers: instanceRuntimeHelpers
        });
      } else if (instance !== authoredInstance && ((_c = instance.children[0]) == null ? void 0 : _c.type) === "expression" && (policy == null ? void 0 : policy.renderResolvedExpression)) {
        const errorsExpression = generateExpression({
          expression: instance.children[0].value,
          dataSources,
          usedDataSources,
          scope
        });
        generatedInstanceChildren = policy.renderResolvedExpression(
          errorsExpression,
          instanceRuntimeHelpers
        );
      } else if (publishedContent === void 0) {
        generatedInstanceChildren = generateJsxChildren({
          classesMap,
          scope,
          metas,
          tagsOverrides,
          children: instance.children,
          instances,
          props,
          resources,
          dataSources,
          usedDataSources,
          indexesWithinAncestors,
          policy,
          publishedContentBlocks,
          usedRuntimeHelpers: instanceRuntimeHelpers,
          contentBodyOverride
        });
      } else {
        const sourceExpression = publishedContent.sourceExpression === void 0 ? void 0 : generateExpression({
          expression: publishedContent.sourceExpression,
          dataSources,
          usedDataSources,
          scope
        });
        const documentParameter = Array.from(props.values()).find(
          (prop) => prop.instanceId === instance.id && prop.name === contentBlockDocumentProp && prop.type === "parameter"
        );
        const documentDataSource = documentParameter === void 0 ? void 0 : dataSources.get(documentParameter.value);
        if (documentDataSource !== void 0) {
          usedDataSources.set(documentDataSource.id, documentDataSource);
        }
        const documentName = documentDataSource === void 0 ? void 0 : scope.getName(documentDataSource.id, documentDataSource.name);
        const generatedCandidates = publishedContent.candidates.map(
          ({
            assetId,
            dependencyRevision,
            children: candidateChildren,
            frontmatter
          }) => {
            const generated = generateJsxChildren({
              classesMap,
              scope,
              metas,
              tagsOverrides,
              children: publishedContent.bodyInstanceId === void 0 ? candidateChildren : instance.children,
              instances,
              props,
              resources,
              dataSources,
              usedDataSources,
              indexesWithinAncestors,
              policy,
              publishedContentBlocks,
              usedRuntimeHelpers: instanceRuntimeHelpers,
              contentBodyOverride: publishedContent.bodyInstanceId === void 0 ? void 0 : {
                instanceId: publishedContent.bodyInstanceId,
                children: candidateChildren
              }
            });
            const withDocument = documentName === void 0 ? generated : `{((${documentName}) => <Fragment>
${generated}</Fragment>)(${JSON.stringify(
              { frontmatter }
            )})}
`;
            return {
              assetId,
              dependencyRevision,
              generated: withDocument
            };
          }
        );
        if (sourceExpression === void 0) {
          generatedInstanceChildren = generatedCandidates.map(
            ({ dependencyRevision, generated }) => `<Fragment key=${JSON.stringify(
              dependencyRevision
            )}>
${generated}</Fragment>
`
          ).join("");
        } else {
          const sourceName = scope.getName(
            `${instance.id}-published-source`,
            "contentSource"
          );
          const branches = generatedCandidates.map(
            ({ assetId, dependencyRevision, generated }) => `${sourceName} === ${JSON.stringify(
              assetId
            )} ? <Fragment key=${JSON.stringify(
              dependencyRevision
            )}>
${generated}</Fragment>`
          ).join(" : ");
          generatedInstanceChildren = `{((${sourceName}) => ${branches.length === 0 ? "null" : `${branches} : null`})(${sourceExpression})}
`;
        }
      }
      const generatedElement = generateJsxElement({
        context: "jsx",
        scope,
        metas,
        tagsOverrides,
        instance,
        props,
        resources,
        dataSources,
        usedDataSources,
        indexesWithinAncestors,
        classesMap,
        children: generatedInstanceChildren,
        policy
      });
      generatedChildren += generatedElement;
      if (generatedElement && instanceRuntimeHelpers) {
        for (const helper of instanceRuntimeHelpers) {
          usedRuntimeHelpers == null ? void 0 : usedRuntimeHelpers.add(helper);
        }
      }
      continue;
    }
    child;
  }
  return generatedChildren;
};
var generateWebstudioComponent = ({
  scope,
  name,
  rootInstanceId,
  parameters,
  instances,
  props,
  resources,
  dataSources,
  metas,
  tagsOverrides,
  classesMap,
  publishedContentBlocks,
  usedRuntimeHelpers,
  policy
}) => {
  var _a;
  const instance = instances.get(rootInstanceId);
  const indexesWithinAncestors = getIndexesWithinAncestors(metas, instances, [
    rootInstanceId
  ]);
  const usedDataSources = /* @__PURE__ */ new Map();
  let generatedJsx = "<></>\n";
  if (instance) {
    const rootRuntimeHelpers = usedRuntimeHelpers ? /* @__PURE__ */ new Set() : void 0;
    generatedJsx = generateJsxElement({
      context: "expression",
      scope,
      metas,
      tagsOverrides,
      instance,
      props,
      resources,
      dataSources,
      usedDataSources,
      indexesWithinAncestors,
      classesMap,
      policy,
      children: generateJsxChildren({
        scope,
        metas,
        tagsOverrides,
        children: instance.children,
        instances,
        props,
        resources,
        dataSources,
        usedDataSources,
        indexesWithinAncestors,
        classesMap,
        publishedContentBlocks,
        usedRuntimeHelpers: rootRuntimeHelpers,
        policy
      })
    });
    if (generatedJsx && rootRuntimeHelpers) {
      for (const helper of rootRuntimeHelpers) {
        usedRuntimeHelpers == null ? void 0 : usedRuntimeHelpers.add(helper);
      }
    }
  }
  let generatedProps = "";
  let generatedParameters = "";
  const uniqueParameters = new Set(
    parameters.map((parameter) => parameter.name)
  );
  if (parameters.length > 0) {
    let generatedPropsType = "";
    for (const parameterName of uniqueParameters) {
      generatedPropsType += `${parameterName}: any; `;
    }
    generatedProps = `_props: { ${generatedPropsType}}`;
    for (const parameter of parameters) {
      const dataSource = usedDataSources.get(parameter.value);
      if (dataSource) {
        const valueName = scope.getName(dataSource.id, dataSource.name);
        generatedParameters += `const ${valueName} = _props.${parameter.name};
`;
      }
    }
  }
  let generatedDataSources = "";
  for (const dataSource of usedDataSources.values()) {
    const valueName = scope.getName(dataSource.id, dataSource.name);
    generatedDataSources += ((_a = policy == null ? void 0 : policy.declareDataSource) == null ? void 0 : _a.call(policy, dataSource, valueName, instances)) ?? "";
    if (dataSource.type === "variable") {
      const valueName2 = scope.getName(dataSource.id, dataSource.name);
      const setterName = scope.getName(
        `set$${dataSource.id}`,
        `set$${dataSource.name}`
      );
      const initialValue = dataSource.value.value;
      const initialValueString = JSON.stringify(initialValue);
      generatedDataSources += `let [${valueName2}, ${setterName}] = useVariableState<any>(${initialValueString})
`;
    }
    if (dataSource.type === "resource") {
      const valueName2 = scope.getName(dataSource.id, dataSource.name);
      const resourceName = scope.getName(
        dataSource.resourceId,
        dataSource.name
      );
      const resourceNameString = JSON.stringify(resourceName);
      generatedDataSources += `let ${valueName2} = useResource(${resourceNameString})
`;
    }
  }
  let generatedComponent = "";
  generatedComponent += `const ${name} = (${generatedProps}) => {
`;
  generatedComponent += `${generatedParameters}`;
  generatedComponent += `${generatedDataSources}`;
  generatedComponent += `return ${generatedJsx}`;
  generatedComponent += `}
`;
  return generatedComponent;
};
var managedFormPolicy = {
  transformProps: (instance, props) => {
    if (instance.component !== "ResourceForm") {
      return;
    }
    for (const [name, prop] of props) {
      if (prop.name.toLowerCase() === "data-ws-managed-form-id") {
        props.delete(name);
      }
    }
    const action = props.get("action");
    if ((action == null ? void 0 : action.type) === "json" && isFormSubmission(action.value)) {
      return `
data-ws-managed-form-id=${JSON.stringify(instance.id)}`;
    }
  },
  resolveInstance: resolveManagedFormErrorSlot,
  renderResolvedExpression: (expression, helpers) => {
    helpers == null ? void 0 : helpers.add("renderText");
    helpers == null ? void 0 : helpers.add("formatManagedFormErrors");
    return `{renderText(formatManagedFormErrors(${expression}))}
`;
  },
  declareDataSource: (dataSource, valueName, instances) => {
    var _a;
    if (dataSource.type === "parameter" && (dataSource.name === formDataParameterName || dataSource.name === browserInfoParameterName) && ((_a = instances.get(dataSource.scopeInstanceId ?? "")) == null ? void 0 : _a.component) === "ResourceForm") {
      return `const ${valueName}: any = undefined
`;
    }
  }
};
var generateManagedFormJsxChildren = (options) => {
  const { excludePlaceholders, ...childrenOptions } = options;
  return generateJsxChildren({
    ...childrenOptions,
    policy: excludePlaceholders ? {
      ...managedFormPolicy,
      skipText: (child) => child.placeholder === true
    } : managedFormPolicy
  });
};
var generateManagedFormComponent = (options) => generateWebstudioComponent({ ...options, policy: managedFormPolicy });
export {
  componentAttribute,
  findTreeInstanceIdsExcludingStaticHidden,
  generateCollectionIterationCode,
  generateJsxChildren,
  generateJsxElement,
  generateManagedFormComponent,
  generateManagedFormJsxChildren,
  generateRemixParams,
  generateRemixRoute,
  generateWebstudioComponent,
  getCollectionEntries,
  getInstancePropName,
  getJsxPropName,
  idAttribute,
  inflatedAttribute,
  isAttributeNameSafe,
  normalizeProps,
  reactPropsToStandardAttributes,
  selectorIdAttribute,
  showAttribute,
  standardAttributesToReactProps,
  textContentAttribute,
  toWebstudioParams
};
//# sourceMappingURL=@webstudio-is_react-sdk.js.map
