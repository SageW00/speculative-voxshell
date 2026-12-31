import {
  awaitWithSignal,
  external_exports,
  murmur2,
  require_email_addresses,
  resolveResources
} from "./chunk-2W2TM2HX.js";
import {
  readBoundedBytes,
  readableStreamToAsyncIterable
} from "./chunk-6G433XVO.js";
import {
  __publicField,
  __toESM
} from "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/sdk/lib/runtime.js
var import_email_addresses = __toESM(require_email_addresses());
var maxResourceResponseBytes = 1024 * 1024;
var ResourceResponseTooLargeError = class extends Error {
  constructor() {
    super(
      "Resource response exceeds 1 MiB. Request fewer fields or use pagination."
    );
    __publicField(this, "code", "RESPONSE_TOO_LARGE");
  }
};
var readLimitedBytes = (stream, maximum, error = new Error("Resource request or response is too large")) => {
  if (stream === null) {
    return;
  }
  return readBoundedBytes(
    readableStreamToAsyncIterable(stream),
    maximum,
    error
  );
};
var readResourceResponse = async (response) => {
  const body = await readLimitedBytes(
    response.body,
    maxResourceResponseBytes,
    new ResourceResponseTooLargeError()
  );
  const result = new Response(body, response);
  result.headers.delete("content-length");
  result.headers.delete("content-encoding");
  return result;
};
var stringifyProxyMarker = Symbol.for("webstudio.stringify-proxy");
var isPromiseLikeObject = (value) => {
  try {
    return typeof value.then === "function";
  } catch {
    return false;
  }
};
var isStringifyProxy = (value) => typeof value === "object" && value !== null && Reflect.get(value, stringifyProxyMarker) === true;
var createJsonStringifyProxy = (target, options) => {
  const proxy = new Proxy(target, {
    get(target2, prop, receiver) {
      if (prop === stringifyProxyMarker) {
        return true;
      }
      if (prop === "toString") {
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
              var _a;
              if ((_a = options.excludeKeys) == null ? void 0 : _a.includes(key)) {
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
      const value = Reflect.get(target2, prop, receiver);
      if (typeof value === "object" && value !== null && !(typeof File !== "undefined" && value instanceof File) && !isPromiseLikeObject(value)) {
        return createJsonStringifyProxy(value, options);
      }
      return value;
    }
  });
  return proxy;
};
var isPlainObject = (value) => {
  return Object.prototype.toString.call(value) === "[object Object]" && (Object.getPrototypeOf(value) === null || Object.getPrototypeOf(value) === Object.prototype);
};
var serializeValue = (value) => {
  if (typeof value === "string") {
    return value;
  }
  return JSON.stringify(value);
};
var LOCAL_RESOURCE_PREFIX = "$resources";
var RESOURCE_ERROR_DETAIL_LIMIT = 2e3;
var resourceLoadConcurrency = 20;
var formatResourceErrorDetail = (data) => {
  let detail = "";
  if (typeof data === "string") {
    detail = data;
  } else if (typeof data === "object" && data !== null && Array.isArray(data) === false) {
    const record = data;
    const structuredDetail = {};
    for (const key of ["code", "message", "issues"]) {
      if (record[key] !== void 0) {
        structuredDetail[key] = record[key];
      }
    }
    if (Object.keys(structuredDetail).length > 0) {
      detail = JSON.stringify(structuredDetail, void 0, 2);
    }
  }
  return detail.length > RESOURCE_ERROR_DETAIL_LIMIT ? `${detail.slice(0, RESOURCE_ERROR_DETAIL_LIMIT)}
…truncated` : detail;
};
var isLocalResource = (pathname, resourceName) => {
  const pathEnd = [pathname.indexOf("?"), pathname.indexOf("#")].filter((index) => index !== -1).reduce((first, index) => Math.min(first, index), pathname.length);
  const path = pathname.slice(0, pathEnd);
  if (path.startsWith("//")) {
    return false;
  }
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  const segments = normalizedPath.split("/");
  if (resourceName === void 0) {
    return segments[0] === LOCAL_RESOURCE_PREFIX;
  }
  return segments.join("/") === `${LOCAL_RESOURCE_PREFIX}/${resourceName}`;
};
var containsFile = (value) => {
  if (typeof File !== "undefined" && value instanceof File || typeof Blob !== "undefined" && value instanceof Blob) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.some(containsFile);
  }
  if (isPlainObject(value)) {
    return Object.values(value).some(containsFile);
  }
  return false;
};
var toMultipartFormData = (value) => {
  const formData = new FormData();
  const append = (name, item) => {
    if (item === void 0 || item === null) {
      return;
    }
    if (typeof File !== "undefined" && item instanceof File) {
      formData.append(name, item, item.name);
      return;
    }
    if (typeof Blob !== "undefined" && item instanceof Blob) {
      formData.append(name, item);
      return;
    }
    if (Array.isArray(item)) {
      for (const value2 of item) {
        append(name, value2);
      }
      return;
    }
    if (isPlainObject(item) && containsFile(item)) {
      for (const [key, value2] of Object.entries(item)) {
        append(`${name}[${key}]`, value2);
      }
      return;
    }
    formData.append(name, serializeValue(item));
  };
  for (const [name, fieldValue] of Object.entries(value)) {
    append(name, fieldValue);
  }
  return formData;
};
var getResourceBodyFormatError = (request) => {
  if (request.control === "email" || request.method === "get" || request.bodyFormat === void 0 || request.bodyFormat === "auto") {
    return;
  }
  if (request.body instanceof FormData) {
    return request.bodyFormat === "json" ? "JSON body cannot include form data" : void 0;
  }
  if (request.bodyFormat === "json" && containsFile(request.body)) {
    return "JSON body cannot include uploaded files";
  }
  if (request.bodyFormat === "json") {
    if (isPlainObject(request.body) === false && !Array.isArray(request.body)) {
      return "JSON body expects an object or array";
    }
  } else if (isPlainObject(request.body) === false) {
    return "Multipart body expects an object of fields";
  }
};
var sitemapResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/sitemap.xml`;
var currentDateResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/current-date`;
var assetsResourceUrl = `/${LOCAL_RESOURCE_PREFIX}/assets`;
var assetsApiUrl = "/rest/assets";
var assetsUploadsApiUrl = `${assetsApiUrl}/uploads`;
var assetsFoldersApiUrl = `${assetsApiUrl}/folders`;
var getAssetUploadApiUrl = (name) => `${assetsUploadsApiUrl}/${encodeURIComponent(name)}`;
var getAssetContentApiUrl = (assetId) => `${assetsApiUrl}/${encodeURIComponent(assetId)}/content`;
var getAssetApiUrl = (assetId) => `${assetsApiUrl}/${encodeURIComponent(assetId)}`;
var getAssetFolderApiUrl = (folderId) => `${assetsFoldersApiUrl}/${encodeURIComponent(folderId)}`;
var assetsQueryApiUrl = `${assetsApiUrl}/query`;
var assetsIndexRefreshApiUrl = `${assetsApiUrl}/index/refresh`;
var assetsFieldCatalogApiUrl = `${assetsApiUrl}/field-catalog`;
var assetsOpenApiUrl = `${assetsApiUrl}/openapi.json`;
var assetsQuerySchemaApiUrl = `${assetsApiUrl}/query-schema.json`;
var createResourceFetchBatchProvider = ({
  baseUrl,
  shouldBatch,
  execute
}) => {
  const pending = [];
  let didFlush = false;
  let flushPromise;
  return {
    fetch: (input, init) => {
      if (didFlush || shouldBatch(input, init) === false) {
        return;
      }
      const request = typeof input === "string" ? new Request(new URL(input, baseUrl), init) : new Request(input, init);
      return new Promise((resolve, reject) => {
        pending.push({ request, resolve, reject });
      });
    },
    flush: () => {
      if (flushPromise !== void 0) {
        return flushPromise;
      }
      didFlush = true;
      const batch = pending.splice(0);
      flushPromise = Promise.resolve().then(async () => {
        if (batch.length === 0) {
          return;
        }
        try {
          const responses = await execute(batch.map(({ request }) => request));
          if (responses.length !== batch.length) {
            throw new Error(
              "Resource batch response count does not match requests"
            );
          }
          for (const [index, response] of responses.entries()) {
            batch[index].resolve(response);
          }
        } catch (error) {
          for (const item of batch) {
            item.reject(error);
          }
        }
      });
      return flushPromise;
    }
  };
};
var isAssetsResourceRequest = (request) => request.method === "post" && isLocalResource(request.url, "assets");
var isRecord = (value) => typeof value === "object" && value !== null && Array.isArray(value) === false;
var includesAssetId = (body) => {
  if (isRecord(body) === false || isRecord(body.query) === false) {
    return false;
  }
  const { output } = body.query;
  if (isRecord(output) === false) {
    return false;
  }
  if (output.includeMetadata === true) {
    return true;
  }
  return output.mode === "fields" && Array.isArray(output.fields) && output.fields.some(
    (field) => Array.isArray(field) && field.length === 1 && field[0] === "id"
  );
};
var formatAssetsResourceResult = (value, body) => {
  const preview = isRecord(value) && isRecord(value.data) ? value.data : void 0;
  const collection = preview ?? value;
  const resultMode = isRecord(body) && isRecord(body.query) && typeof body.query.result === "string" ? body.query.result : "many";
  const diagnostics = isRecord(value) ? value.__diagnostics__ : void 0;
  const performance = isRecord(value) ? value.__performance__ : void 0;
  const internalMetadata = {
    ...preview === void 0 || diagnostics === void 0 ? {} : { __diagnostics__: diagnostics },
    ...performance === void 0 ? {} : { __performance__: performance }
  };
  if (resultMode !== "many" && isRecord(collection) && Object.hasOwn(collection, "item") && (collection.item === null || isRecord(collection.item)) && typeof collection.totalCount === "number") {
    return {
      data: collection.item,
      meta: { totalCount: collection.totalCount },
      ...internalMetadata
    };
  }
  if (isRecord(collection) === false || Array.isArray(collection.items) === false || typeof collection.totalCount !== "number" || typeof collection.hasMore !== "boolean") {
    return;
  }
  const includeId = includesAssetId(body);
  const entries = [];
  for (const item of collection.items) {
    if (isRecord(item) === false || typeof item.id !== "string") {
      return;
    }
    const { id, ...fields } = item;
    entries.push([id, includeId ? item : fields]);
  }
  return {
    data: Object.fromEntries(entries),
    meta: {
      totalCount: collection.totalCount,
      hasMore: collection.hasMore
    },
    ...internalMetadata
  };
};
var transportFailure = ({
  code,
  message,
  retryable,
  status
}) => ({
  ok: false,
  data: { ok: false, error: { code, message, retryable } },
  status,
  statusText: message
});
var loadResource = async (customFetch, resourceRequest, baseUrl, options = {}) => {
  var _a, _b, _c, _d, _e;
  const observe = async (exchange) => {
    var _a2;
    try {
      await ((_a2 = options.onExchange) == null ? void 0 : _a2.call(options, exchange));
    } catch {
    }
  };
  const controller = new AbortController();
  let didTimeout = false;
  const cancel = () => {
    var _a2;
    return controller.abort((_a2 = options.signal) == null ? void 0 : _a2.reason);
  };
  if ((_a = options.signal) == null ? void 0 : _a.aborted) {
    cancel();
  } else {
    (_b = options.signal) == null ? void 0 : _b.addEventListener("abort", cancel, { once: true });
  }
  const timeoutId = options.timeoutMs === void 0 ? void 0 : setTimeout(() => {
    if (controller.signal.aborted) {
      return;
    }
    didTimeout = true;
    controller.abort();
  }, options.timeoutMs);
  let inspectionRequest;
  let inspectionResponse;
  try {
    const { method, searchParams, headers, body } = resourceRequest;
    let href = resourceRequest.url;
    try {
      const sourceUrl = resourceRequest.url.trim();
      const local = isLocalResource(sourceUrl);
      const resolutionBase = local ? new URL("https://webstudio.local") : baseUrl === void 0 ? void 0 : new URL("/", baseUrl);
      const url = new URL(sourceUrl, resolutionBase);
      if (searchParams) {
        for (const { name, value } of searchParams) {
          url.searchParams.append(name, serializeValue(value));
        }
      }
      href = local ? `${url.pathname}${url.search}` : url.href;
    } catch {
    }
    const requestHeaders = new Headers(
      headers.filter(({ value }) => value !== void 0).map(({ name, value }) => [
        name,
        serializeValue(value)
      ])
    );
    const bodyFormatError = getResourceBodyFormatError(resourceRequest);
    if (bodyFormatError !== void 0) {
      return {
        ok: false,
        data: {
          ok: false,
          error: {
            code: "INVALID_BODY_FORMAT",
            message: bodyFormatError,
            retryable: false
          }
        },
        status: 400,
        statusText: bodyFormatError
      };
    }
    const requestInit = {
      method,
      headers: requestHeaders
    };
    let signal;
    if (options.signal !== void 0 || options.timeoutMs !== void 0) {
      signal = controller.signal;
      requestInit.signal = signal;
    }
    if (method !== "get" && body !== void 0) {
      if (body instanceof FormData) {
        requestHeaders.delete("Content-Type");
        requestInit.body = body;
      } else if (isPlainObject(body)) {
        if (resourceRequest.bodyFormat === "multipart" || containsFile(body)) {
          requestHeaders.delete("Content-Type");
          requestInit.body = toMultipartFormData(body);
        } else {
          if (resourceRequest.bodyFormat === "json" || requestHeaders.has("Content-Type") === false) {
            requestHeaders.set("Content-Type", "application/json");
          }
          requestInit.body = serializeValue(body);
        }
      } else if (resourceRequest.bodyFormat === "json" || Array.isArray(body) || typeof body === "number" || typeof body === "boolean") {
        if (resourceRequest.bodyFormat === "json" || requestHeaders.has("Content-Type") === false) {
          requestHeaders.set("Content-Type", "application/json");
        }
        requestInit.body = serializeValue(body);
      } else {
        if (requestHeaders.has("Content-Type") === false) {
          requestHeaders.set("Content-Type", "text/plain");
        }
        requestInit.body = serializeValue(body);
      }
    }
    if (options.onExchange && !isLocalResource(href)) {
      inspectionRequest = {
        type: "prepared-http",
        url: href,
        method: method.toUpperCase(),
        headers: new Headers(requestHeaders),
        body: requestInit.body
      };
    }
    const response = await awaitWithSignal(
      customFetch(href, requestInit),
      signal
    );
    let data = await awaitWithSignal(
      isLocalResource(href) ? response.text() : readResourceResponse(response).then((response2) => response2.text()),
      signal
    );
    try {
      data = JSON.parse(data);
    } catch {
    }
    if (!response.ok) {
      const detail = formatResourceErrorDetail(data);
      console.error(
        `Failed to load resource request: ${response.status}${detail === "" ? "" : `
${detail}`}`
      );
    }
    inspectionResponse = {
      status: response.status,
      statusText: response.statusText,
      headers: new Headers(response.headers),
      data,
      url: response.url || void 0
    };
    const result = {
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      data
    };
    if (response.ok && isAssetsResourceRequest(resourceRequest)) {
      const formatted = formatAssetsResourceResult(data, resourceRequest.body);
      if (formatted !== void 0) {
        return { ...result, ...formatted };
      }
    }
    return result;
  } catch (error) {
    const failure2 = didTimeout ? transportFailure({
      code: "REQUEST_TIMEOUT",
      message: `Resource request exceeded ${options.timeoutMs}ms`,
      retryable: true,
      status: 504
    }) : ((_c = options.signal) == null ? void 0 : _c.aborted) ? transportFailure({
      code: "REQUEST_CANCELLED",
      message: "Resource request was cancelled",
      retryable: false,
      status: 499
    }) : (
      // SDK entry points are bundled separately, so compare the stable code
      // rather than relying on class identity across those bundles.
      error instanceof Error && "code" in error && error.code === "RESPONSE_TOO_LARGE" ? transportFailure({
        code: "RESPONSE_TOO_LARGE",
        message: new ResourceResponseTooLargeError().message,
        retryable: false,
        status: 502
      }) : transportFailure({
        code: "NETWORK_ERROR",
        message: "Resource request failed",
        retryable: true,
        status: 502
      })
    );
    if (!didTimeout && !((_d = options.signal) == null ? void 0 : _d.aborted)) {
      console.error("Resource request failed");
    }
    inspectionResponse = { ...failure2, headers: new Headers() };
    return failure2;
  } finally {
    if (inspectionRequest && inspectionResponse) {
      await observe({
        kind: "http",
        request: inspectionRequest,
        response: inspectionResponse
      });
    }
    if (timeoutId !== void 0) {
      clearTimeout(timeoutId);
    }
    (_e = options.signal) == null ? void 0 : _e.removeEventListener("abort", cancel);
  }
};
var loadResources = async (customFetch, requests, baseUrl, options) => {
  const isLegacyMap = requests instanceof Map;
  const graph = isLegacyMap ? {
    resources: Array.from(requests, ([name, request]) => ({
      id: name,
      outputName: name,
      dependencies: [],
      createRequest: () => request
    })),
    rootIds: Array.from(requests.keys())
  } : requests;
  const rootIds = new Set(graph.rootIds);
  const resources = graph.resources.map((resource) => ({
    id: resource.id,
    dependencies: resource.dependencies,
    resolve: ({ documents, signal }) => {
      const {
        requestOverrides,
        shouldRetryFailedRoot,
        onResourceExchange,
        loadRequest = loadResource,
        ...loadOptions
      } = options ?? {};
      const { fetch: requestFetch = customFetch, ...overrides } = (requestOverrides == null ? void 0 : requestOverrides.get(resource.id)) ?? {};
      const request = resource.createRequest(documents);
      const resolvedRequest = {
        ...request,
        ...overrides
      };
      const load = () => loadRequest(requestFetch, resolvedRequest, baseUrl, {
        ...loadOptions,
        onExchange: onResourceExchange ? (exchange) => onResourceExchange(resource.id, exchange) : loadOptions.onExchange,
        signal: signal ?? (options == null ? void 0 : options.signal)
      });
      return load().then(
        (result) => {
          var _a;
          return rootIds.has(resource.id) && result.ok === false && !(isRecord(result.data) && isRecord(result.data.error) && result.data.error.retryable === false) && (shouldRetryFailedRoot == null ? void 0 : shouldRetryFailedRoot(resource.id, resolvedRequest, result)) === true && !(signal == null ? void 0 : signal.aborted) && !((_a = options == null ? void 0 : options.signal) == null ? void 0 : _a.aborted) ? load() : result;
        }
      );
    }
  }));
  const resolved = await resolveResources({
    resources,
    rootIds: graph.rootIds,
    concurrency: resourceLoadConcurrency,
    // Legacy maps expose cancellation as a structured transport document.
    // Graph callers use resolver-level cancellation instead.
    signal: isLegacyMap ? void 0 : options == null ? void 0 : options.signal
  });
  const resourcesById = new Map(
    graph.resources.map((resource) => [resource.id, resource])
  );
  const output = /* @__PURE__ */ new Map();
  for (const resourceId of graph.rootIds) {
    const resource = resourcesById.get(resourceId);
    if (resource !== void 0 && resolved.documents.has(resourceId)) {
      output.set(resource.outputName, resolved.documents.get(resourceId));
    }
  }
  return Object.fromEntries(output);
};
var getResourceCacheKey = async (request) => {
  const url = new URL(request.url);
  const method = request.method;
  const body = await request.clone().text();
  const cacheControl = request.headers.get("Cache-Control");
  const resourceHash = murmur2(`${method}:${body}:${cacheControl}`);
  url.searchParams.set("ws-resource-hash", resourceHash);
  return url;
};
var cachedFetch = async (namespace, input, init) => {
  if (globalThis.caches) {
    const request = new Request(input, init);
    const requestCacheControl = request.headers.get("Cache-Control");
    if (!requestCacheControl) {
      return fetch(input, init);
    }
    const cache = await caches.open(namespace);
    const cacheKey = await getResourceCacheKey(request);
    let response = await cache.match(cacheKey);
    if (response) {
      return new Response(response.body, response);
    }
    response = await fetch(request);
    if (!response.ok) {
      return response;
    }
    response = await readResourceResponse(response);
    response.headers.set("Cache-Control", requestCacheControl);
    await cache.put(cacheKey, response.clone());
    return response;
  }
  return fetch(input, init);
};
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
var isEmailBindingDataSourceAvailable = (dataSource) => (dataSource == null ? void 0 : dataSource.type) !== "resource";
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
  body,
  fromName,
  confirmationSubject,
  confirmationBody
}) => {
  const senderName = fromName || "Site Owner";
  return {
    subject: confirmationSubject === "formSubject" ? `${senderName} received your email: ${subject}` : confirmationSubject === "default" ? `${senderName} received your email` : subject,
    body: confirmationBody === "default" ? `${defaultVisitorConfirmationBody}

${senderName}` : body
  };
};
var createFormEmailDataProxy = (formData, options) => {
  const excluded = new Set(options == null ? void 0 : options.excludeKeys);
  const label = (name) => {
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
        const text2 = formatValue(entry, depth + 1);
        return `${"  ".repeat(depth + 1)}${label(name)}:${text2.startsWith("\n") ? "" : " "}${text2}`;
      }).join("\n");
      return lines === "" ? "" : `
${lines}`;
    }
    return String(value2);
  };
  const text = Object.entries(formData).filter(([name]) => !excluded.has(name)).map(([name, value2]) => {
    const text2 = formatValue(value2, 0);
    return `${label(name)}:${text2.startsWith("\n") ? "" : " "}${text2}`;
  }).join("\n");
  const value = createJsonStringifyProxy(formData, options);
  return new Proxy(value, {
    get(target, property, receiver) {
      if (property === "toString" && (options == null ? void 0 : options.stringifyAs) === void 0) {
        return () => text;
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
  projectMeta = {},
  ownerEmail
}) => {
  const recipientsText = settings.recipientMode === "custom" ? settings.recipients ?? "" : settings.recipientMode === "visitor" ? "" : projectMeta.contactEmail || ownerEmail || "";
  const senderText = settings.sender || projectMeta.emailSender || "";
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
var loadEmailResource = async (resourceRequest, options) => {
  var _a, _b;
  validateEmailSubject((_a = resourceRequest.email) == null ? void 0 : _a.subject);
  if (options.sendEmail === void 0) {
    return {
      ok: false,
      status: 501,
      statusText: "Email delivery requires Webstudio Cloud",
      data: {
        error: {
          code: "EMAIL_NOT_CONFIGURED",
          message: "Email delivery requires Webstudio Cloud",
          retryable: false
        }
      }
    };
  }
  let emailRequest;
  let emailResponse;
  const sendOptions = options.onExchange === void 0 ? options : {
    ...options,
    onEmailRequest: (request) => {
      var _a2;
      emailRequest = request;
      (_a2 = options.onEmailRequest) == null ? void 0 : _a2.call(options, request);
    },
    onEmailResponse: (response, data) => {
      var _a2;
      emailResponse = {
        status: response.status,
        statusText: response.statusText,
        headers: new Headers(response.headers),
        data,
        url: response.url || void 0
      };
      (_a2 = options.onEmailResponse) == null ? void 0 : _a2.call(options, response, data);
    }
  };
  const result = await options.sendEmail(resourceRequest, sendOptions);
  try {
    await ((_b = options.onExchange) == null ? void 0 : _b.call(options, {
      kind: "email",
      request: emailRequest ?? resourceRequest,
      response: emailResponse ?? { ...result, headers: new Headers() },
      outcome: result
    }));
  } catch {
  }
  return result;
};
var loadResourceWithEmail = (customFetch, resourceRequest, baseUrl, options = {}) => resourceRequest.control === "email" ? loadEmailResource(resourceRequest, options) : loadResource(customFetch, resourceRequest, baseUrl, options);
var loadResourcesWithEmail = (customFetch, requests, baseUrl, options = {}) => {
  const {
    sendEmail,
    onEmailRequest,
    onEmailResponse,
    loadRequest,
    ...graphOptions
  } = options;
  return loadResources(customFetch, requests, baseUrl, {
    ...graphOptions,
    loadRequest: (fetcher, request, url, loadOptions) => request.control === "email" ? loadEmailResource(request, {
      ...loadOptions,
      sendEmail,
      onEmailRequest,
      onEmailResponse
    }) : (loadRequest ?? loadResource)(fetcher, request, url, loadOptions)
  });
};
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
var managedFormIdFieldName = `ws--managed-form-id`;
var managedFormRequestParamName = `ws--managed-form-request`;
var managedFormEndpointPrefix = "/__ws-form";
var managedFormArrayNamesFieldName = `ws--managed-form-array-names`;
var formBotFieldName = `ws--form-bot`;
var isBraveBrowser = () => {
  var _a, _b;
  if (typeof navigator === "undefined") {
    return false;
  }
  return ((_b = (_a = navigator.brave) == null ? void 0 : _a.isBrave) == null ? void 0 : _b.call(_a)) === true || navigator.brave !== void 0;
};
var formIdFieldName = `ws--form-id`;
var getReachableResources = (graph) => {
  const resourcesById = new Map(
    graph.resources.map((resource) => [resource.id, resource])
  );
  const visited = /* @__PURE__ */ new Set();
  const reachable = [];
  const visit = (resourceId) => {
    if (visited.has(resourceId)) {
      return;
    }
    visited.add(resourceId);
    const resource = resourcesById.get(resourceId);
    if (resource === void 0) {
      return;
    }
    reachable.push(resource);
    for (const dependency of resource.dependencies) {
      visit(dependency);
    }
  };
  for (const rootId of graph.rootIds) {
    visit(rootId);
  }
  return reachable;
};
var maxFormActions = 10;
var resourceFormActionUrl = "?__webstudio__=resources";
var navigationFormActionUrl = "?__webstudio__=navigate";
var isFormSubmission = (value) => Array.isArray(value) && value.every(
  (action) => typeof action === "object" && action !== null && typeof action.dataSourceId === "string"
);
var validateFormSubmission = (actions) => {
  if (actions.length === 0) {
    return "Select at least one Resource action";
  }
  if (actions.length > maxFormActions) {
    return `Select no more than ${maxFormActions} Resource actions`;
  }
  if (new Set(actions.map((action) => action.dataSourceId)).size !== actions.length) {
    return "Select each Resource only once";
  }
};
var getFormActions = (actions) => actions.map((action) => action.dataSourceId);
var formDataParameterName = "formData";
var browserInfoParameterName = "browserInfo";
var internalFormFieldNames = /* @__PURE__ */ new Set([
  // Remove this field with the deprecated Webhook Form; the remaining fields serve Form.
  formIdFieldName,
  managedFormIdFieldName,
  managedFormArrayNamesFieldName,
  formBotFieldName
]);
var shouldRetryManagedFormDestination = (_resourceId, request) => request.control !== "email" && request.method === "get";
var maxFormRequestBytes = 25 * 1024 * 1024;
var formRequestTooLarge = (maximumBytes) => new Error(
  maximumBytes === maxFormRequestBytes ? "Form submission exceeds the 25 MiB limit. Reduce file sizes and try again." : "Form submission is too large"
);
var maxFormTeamEmailDeliveries = 5;
var messageIdBytes = 8;
var createMessageId = () => Array.from(
  crypto.getRandomValues(new Uint8Array(messageIdBytes)),
  (byte) => byte.toString(16).padStart(2, "0")
).join("");
var getManagedFormFailure = (message) => ({
  success: false,
  status: 400,
  results: [],
  errors: [{ status: 400, body: null, message }]
});
var getManagedFormResponse = (graph, outcomes) => {
  const resourcesById = new Map(
    graph.resources.map((resource) => [resource.id, resource])
  );
  const results = [];
  const errors = [];
  let hasFatalError = false;
  for (const resourceId of graph.rootIds) {
    const resource = resourcesById.get(resourceId);
    const outcome = resource && outcomes[resource.outputName];
    if (typeof outcome !== "object" || outcome === null || !("ok" in outcome) || typeof outcome.ok !== "boolean" || !("status" in outcome) || typeof outcome.status !== "number" || !("data" in outcome)) {
      throw new Error("Form Resource results are incomplete");
    }
    const result = {
      resourceId,
      resourceName: (resource == null ? void 0 : resource.name) ?? (resource == null ? void 0 : resource.outputName) ?? resourceId,
      status: outcome.status,
      body: outcome.data
    };
    results.push(result);
    if (outcome.ok === false) {
      if ((resource == null ? void 0 : resource.nonfatal) !== true) {
        hasFatalError = true;
      }
      const statusText = "statusText" in outcome && typeof outcome.statusText === "string" ? outcome.statusText.trim() : "";
      const emailError = (resource == null ? void 0 : resource.control) === "email" && typeof outcome.data === "object" && outcome.data !== null && "error" in outcome.data && typeof outcome.data.error === "object" && outcome.data.error !== null ? outcome.data.error : void 0;
      const emailCode = emailError !== void 0 && "code" in emailError && typeof emailError.code === "string" && /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(emailError.code) ? emailError.code : void 0;
      errors.push({
        ...result,
        message: statusText || `Resource request failed (${outcome.status})`,
        ...emailCode === void 0 ? {} : { code: emailCode }
      });
    }
  }
  return {
    success: !hasFatalError,
    status: hasFatalError ? 502 : 200,
    results,
    errors
  };
};
var isEmptyFile = (value) => typeof File !== "undefined" && value instanceof File && value.name === "" && value.size === 0;
var readFormDataWithLimit = async (request, maximumBytes = maxFormRequestBytes) => {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maximumBytes) {
    throw formRequestTooLarge(maximumBytes);
  }
  if (request.body === null) {
    return new FormData();
  }
  const body = await readLimitedBytes(
    request.body,
    maximumBytes,
    formRequestTooLarge(maximumBytes)
  );
  const headers = new Headers(request.headers);
  headers.delete("content-length");
  return new Request(request.url, {
    method: request.method,
    headers,
    body,
    signal: request.signal
  }).formData();
};
var validateManagedFormBot = (formData) => {
  const formBotValue = formData.get(formBotFieldName);
  if (formBotValue == null || typeof formBotValue !== "string") {
    throw new Error("Form bot field not found");
  }
  if (formBotValue !== "brave") {
    const submitTime = /^[0-9a-f]+$/i.test(formBotValue) ? Number.parseInt(formBotValue, 16) : Number.NaN;
    if (!Number.isSafeInteger(submitTime) || Math.abs(Date.now() - submitTime) > 1e3 * 60 * 5) {
      throw new Error(`Form bot value invalid ${formBotValue}`);
    }
  }
};
var getManagedFormValues = (formData) => {
  const arrayNamesValues = formData.getAll(managedFormArrayNamesFieldName);
  if (arrayNamesValues.length !== 1 || typeof arrayNamesValues[0] !== "string") {
    throw new Error("Invalid Form field groups");
  }
  let parsedNames;
  try {
    parsedNames = JSON.parse(arrayNamesValues[0]);
  } catch {
    throw new Error("Invalid Form field groups");
  }
  if (Array.isArray(parsedNames) === false || parsedNames.some(
    (name) => typeof name !== "string" || internalFormFieldNames.has(name)
  ) || new Set(parsedNames).size !== parsedNames.length) {
    throw new Error("Invalid Form field groups");
  }
  const arrayNames = new Set(parsedNames);
  const values = /* @__PURE__ */ Object.create(null);
  for (const name of arrayNames) {
    values[name] = [];
  }
  for (const [name, value] of formData) {
    if (internalFormFieldNames.has(name)) {
      continue;
    }
    if (isEmptyFile(value)) {
      continue;
    }
    const previous = values[name];
    if (Array.isArray(previous)) {
      previous.push(value);
    } else if (previous === void 0) {
      values[name] = value;
    } else {
      values[name] = [previous, value];
    }
  }
  return values;
};
var validateManagedFormDestinationDependencies = (graph) => {
  const roots = new Set(graph.rootIds);
  for (const resource of getReachableResources(graph)) {
    if (roots.has(resource.id) && resource.control === "email" && resource.nonfatal === true) {
      continue;
    }
    if (resource.dependencies.some((id) => roots.has(id))) {
      throw new Error("Selected Form Resources cannot depend on one another");
    }
  }
};
var validateManagedFormRecipientLimit = (graph, preparedEmailRequests = /* @__PURE__ */ new Map()) => {
  var _a, _b;
  let deliveries = 0;
  let visitorDeliveries = 0;
  for (const resource of getReachableResources(graph)) {
    if (resource.control === "email") {
      const count = ((_b = (_a = preparedEmailRequests.get(resource.id)) == null ? void 0 : _a.email) == null ? void 0 : _b.recipients.length) ?? resource.emailRecipientCount;
      if (count === void 0 || !Number.isSafeInteger(count) || count < 1) {
        throw new Error("Invalid Email Resource recipient count");
      }
      if (resource.nonfatal) {
        if (count !== 1) {
          throw new Error("Visitor Email Resource must have one recipient");
        }
        visitorDeliveries += 1;
        if (visitorDeliveries > 1) {
          throw new Error(
            "Select no more than one visitor Email Resource per Form submission"
          );
        }
        continue;
      }
      deliveries += count;
      if (deliveries > maxFormTeamEmailDeliveries) {
        throw new Error(
          `Select no more than ${maxFormTeamEmailDeliveries} team email recipients per Form submission`
        );
      }
    }
  }
};
var validateManagedFormBodyFormats = (graph, formData, emailConfigured = false, precomputedRequests = /* @__PURE__ */ new Map()) => {
  if (emailConfigured === false && getReachableResources(graph).some(
    (resource) => resource.control === "email" && !(resource.nonfatal && graph.rootIds.includes(resource.id))
  )) {
    throw new Error(
      "Email delivery requires Webstudio Cloud and is not configured yet"
    );
  }
  const rootIds = new Set(graph.rootIds);
  const preparedRequests = /* @__PURE__ */ new Map();
  const hasUpload = Array.from(formData.values()).some(
    (value) => typeof File !== "undefined" && value instanceof File && !isEmptyFile(value)
  );
  for (const resource of graph.resources) {
    if (resource.dependencies.length === 0) {
      const request = precomputedRequests.get(resource.id) ?? resource.createRequest(/* @__PURE__ */ new Map());
      const error = getResourceBodyFormatError(request);
      if (error !== void 0) {
        throw new Error(error);
      }
      preparedRequests.set(resource.id, request);
      continue;
    }
    if (rootIds.has(resource.id) && resource.usesDefaultFormBody && resource.bodyFormat === "json" && hasUpload) {
      throw new Error("JSON body cannot include uploaded files");
    }
  }
  return {
    ...graph,
    resources: graph.resources.map((resource) => {
      const request = preparedRequests.get(resource.id);
      return request === void 0 ? resource : { ...resource, createRequest: () => request };
    })
  };
};
var loadManagedFormResources = async (customFetch, graph, baseUrl, options) => {
  var _a, _b;
  const { validateDestination, validateEmail, ...loadOptions } = options ?? {};
  (_a = options == null ? void 0 : options.signal) == null ? void 0 : _a.throwIfAborted();
  validateManagedFormDestinationDependencies(graph);
  if (new Set(graph.rootIds).size !== graph.rootIds.length) {
    throw new Error(
      "Form Resource graph contains duplicate selected destinations"
    );
  }
  if (new Set(graph.resources.map((resource) => resource.id)).size !== graph.resources.length) {
    throw new Error("Form Resource graph contains duplicate resource IDs");
  }
  const roots = new Set(graph.rootIds);
  const resourcesById = new Map(
    graph.resources.map((resource) => [resource.id, resource])
  );
  const visiting = /* @__PURE__ */ new Set();
  const visited = /* @__PURE__ */ new Set();
  const dependencyIds = /* @__PURE__ */ new Set();
  const visit = (resourceId) => {
    if (visiting.has(resourceId)) {
      throw new Error("Form Resource graph contains a cycle");
    }
    if (visited.has(resourceId)) {
      return;
    }
    const resource = resourcesById.get(resourceId);
    if (resource === void 0) {
      throw new Error(`Form Resource ${resourceId} not found`);
    }
    visiting.add(resourceId);
    for (const childId of resource.dependencies) {
      dependencyIds.add(childId);
      visit(childId);
    }
    visiting.delete(resourceId);
    visited.add(resourceId);
  };
  for (const rootId of graph.rootIds) {
    visit(rootId);
  }
  const preparedEmailRequests = /* @__PURE__ */ new Map();
  const failedVisitorIds = /* @__PURE__ */ new Set();
  const failedVisitorResults = {};
  let messageId;
  for (const resource of getReachableResources(graph)) {
    if (resource.control !== "email") {
      continue;
    }
    try {
      if (loadOptions.sendEmail === void 0 && resource.nonfatal && roots.has(resource.id)) {
        throw new Error(
          "Email delivery requires Webstudio Cloud and is not configured yet"
        );
      }
      if (resource.dependencies.length > 0) {
        throw new Error("Email Resources cannot depend on other Resources");
      }
      const request = resource.createRequest(/* @__PURE__ */ new Map());
      validateEmailSubject((_b = request.email) == null ? void 0 : _b.subject);
      if (request.email === void 0 || request.email.recipients.length === 0 || typeof request.email.body !== "string") {
        throw new Error(emailSettingsInvalidMessage);
      }
      if (request.email.subject.length === 0 || request.email.subject.length > maxEmailSubjectLength) {
        throw new Error("Email subject is invalid");
      }
      messageId ?? (messageId = createMessageId());
      const preparedRequest = {
        ...request,
        email: {
          ...request.email,
          headers: {
            ...request.email.headers,
            "X-Message-ID": messageId
          }
        }
      };
      validateEmail == null ? void 0 : validateEmail(preparedRequest);
      preparedEmailRequests.set(resource.id, preparedRequest);
    } catch (error) {
      if (!resource.nonfatal || !roots.has(resource.id)) {
        throw error;
      }
      const message = error instanceof Error ? error.message : "Visitor Email settings are invalid";
      failedVisitorIds.add(resource.id);
      failedVisitorResults[resource.outputName] = {
        ok: false,
        status: 400,
        statusText: message,
        data: { error: { code: "invalid_visitor_email_resource", message } }
      };
    }
  }
  graph = {
    ...graph,
    rootIds: graph.rootIds.filter((id) => !failedVisitorIds.has(id)),
    resources: graph.resources.filter(
      (resource) => !failedVisitorIds.has(resource.id)
    )
  };
  const reachableIds = new Set(
    getReachableResources(graph).map((resource) => resource.id)
  );
  for (const id of dependencyIds) {
    if (!reachableIds.has(id)) {
      dependencyIds.delete(id);
    }
  }
  const preparedResources = graph.resources.map((resource) => {
    const request = preparedEmailRequests.get(resource.id);
    return request === void 0 ? resource : { ...resource, createRequest: () => request };
  });
  const preparedById = new Map(
    preparedResources.map((resource) => [resource.id, resource])
  );
  const documents = dependencyIds.size === 0 ? /* @__PURE__ */ new Map() : new Map(
    Object.entries(
      await loadResourcesWithEmail(
        customFetch,
        {
          resources: preparedResources.map((resource) => ({
            ...resource,
            outputName: resource.id
          })),
          rootIds: [...dependencyIds]
        },
        baseUrl,
        { ...loadOptions, shouldRetryFailedRoot: void 0 }
      )
    )
  );
  const preparedRoots = graph.rootIds.map((rootId) => {
    var _a2;
    (_a2 = options == null ? void 0 : options.signal) == null ? void 0 : _a2.throwIfAborted();
    const resource = preparedById.get(rootId);
    const request = resource.createRequest(
      new Map(resource.dependencies.map((id) => [id, documents.get(id)]))
    );
    const error = getResourceBodyFormatError(request);
    if (error !== void 0) {
      throw new Error(error);
    }
    if (request.control !== "email" && validateDestination !== void 0) {
      const resolutionBase = baseUrl === void 0 ? void 0 : new URL("/", baseUrl);
      validateDestination(new URL(request.url.trim(), resolutionBase));
    }
    return { ...resource, dependencies: [], createRequest: () => request };
  });
  const results = await loadResourcesWithEmail(
    customFetch,
    { resources: preparedRoots, rootIds: graph.rootIds },
    baseUrl,
    loadOptions
  );
  return { ...results, ...failedVisitorResults };
};
var getSafeFormReferrer = (value) => {
  if (value === null) {
    return;
  }
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.origin + url.pathname;
    }
  } catch {
  }
};
var getManagedFormBrowserInfo = (request, trustedIp, pageUrl) => {
  const referrer = getSafeFormReferrer(request.headers.get("referer"));
  return {
    ...trustedIp ? { ip: trustedIp } : {},
    ...request.headers.get("user-agent") ? { userAgent: request.headers.get("user-agent") ?? void 0 } : {},
    ...request.headers.get("accept-language") ? { language: request.headers.get("accept-language") ?? void 0 } : {},
    ...referrer ? { referrer } : {},
    ...pageUrl ? { pageUrl: pageUrl.href } : {}
  };
};
var maxEncodedAttachmentBytes = 7 * 1024 * 1024;
var maxEmailAttachments = 32;
var emailWorkerHost = "webstudio-email-service.wstd.workers.dev";
var emailWorkerVersionHostSuffix = "-webstudio-email-service.wstd.workers.dev";
var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var isApprovedPreviewEmailHost = (hostname) => {
  if (hostname === emailWorkerHost) {
    return true;
  }
  if (!hostname.endsWith(emailWorkerVersionHostSuffix)) {
    return false;
  }
  const version = hostname.slice(0, -emailWorkerVersionHostSuffix.length);
  return version.length >= 8 && [...version].every((character) => "0123456789abcdef".includes(character));
};
var getEmailFiles = (formData) => Array.from(formData).flatMap(
  ([name, value]) => internalFormFieldNames.has(name) === false && value instanceof File && !(value.name === "" && value.size === 0) ? [value] : []
);
var VisitorEmailAddressError = class extends Error {
};
var prepareVisitorEmailRequest = (request, formData) => {
  var _a;
  const email = request.email;
  if ((email == null ? void 0 : email.recipientMode) !== "visitor") {
    return request;
  }
  const fieldName = email.visitorEmailField;
  if (!fieldName || internalFormFieldNames.has(fieldName)) {
    throw new Error("Visitor email field is invalid");
  }
  const values = formData.getAll(fieldName);
  const address = values[0];
  if (values.length !== 1 || typeof address !== "string" || ((_a = parseEmailSender(address)) == null ? void 0 : _a.address) !== address) {
    throw new VisitorEmailAddressError(
      "Visitor email requires one valid email field"
    );
  }
  const { subject, body } = resolveVisitorConfirmationCopy(email);
  return {
    ...request,
    email: {
      ...email,
      recipients: [{ address }],
      subject,
      body,
      includeAttachments: email.includeAttachments ?? true
    }
  };
};
var validateCloudflareManagedFormEmail = (request, formData) => {
  const email = request.email;
  if (email == null ? void 0 : email.includeAttachments) {
    const files = getEmailFiles(formData);
    if (files.length > maxEmailAttachments) {
      throw new Error(
        "An email can have at most 32 attachments. Submit fewer files."
      );
    }
    const encodedBytes = files.reduce(
      (total, file) => total + 4 * Math.ceil(file.size / 3),
      0
    );
    if (encodedBytes > maxEncodedAttachmentBytes) {
      throw new Error(
        "Email request exceeds the 7 MiB limit. Submit smaller files."
      );
    }
  }
};
var failure = (status, code, message) => ({
  ok: false,
  status,
  statusText: message,
  data: { error: { code, message } }
});
var normalizeDeliveryResult = (value) => {
  if (isRecord2(value) && Object.keys(value).length === 1 && typeof value.id === "string" && value.id.trim().length > 0) {
    return {
      ok: true,
      status: 200,
      statusText: "OK",
      data: { id: value.id }
    };
  }
  if (!isRecord2(value) || typeof value.status !== "number" || !Number.isInteger(value.status) || value.status < 100 || value.status > 599 || typeof value.statusText !== "string" || !isRecord2(value.data)) {
    return failure(
      502,
      "EMAIL_SERVICE_ERROR",
      "Email service returned an invalid response"
    );
  }
  if (value.ok === true && value.status >= 200 && value.status < 300 && typeof value.data.id === "string" && value.data.id.trim().length > 0) {
    return {
      ok: true,
      status: value.status,
      statusText: value.statusText,
      data: value.data
    };
  }
  if (value.ok === false && value.status >= 400 && isRecord2(value.data.error) && typeof value.data.error.code === "string" && typeof value.data.error.message === "string") {
    return {
      ok: false,
      status: value.status,
      statusText: value.statusText,
      data: value.data
    };
  }
  return failure(
    502,
    "EMAIL_SERVICE_ERROR",
    "Email service returned an invalid response"
  );
};
var encodeFile = async (file) => {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  for (let index = 0; index < bytes.length; index += 8192) {
    binary += String.fromCharCode(...bytes.subarray(index, index + 8192));
  }
  return {
    filename: file.name,
    contentType: file.type || "application/octet-stream",
    contentBase64: btoa(binary)
  };
};
var prepareEmailPayload = async (request, formData, signal) => {
  if (signal == null ? void 0 : signal.aborted) {
    return {
      error: failure(499, "EMAIL_CANCELLED", "Email delivery was cancelled")
    };
  }
  const email = request.email;
  if (email === void 0 || email.recipients.length === 0 || typeof email.body !== "string") {
    return {
      error: failure(400, "EMAIL_INVALID", emailSettingsInvalidMessage)
    };
  }
  const attachments = [];
  try {
    if (email.includeAttachments) {
      for (const file of getEmailFiles(formData)) {
        if (signal == null ? void 0 : signal.aborted) {
          return {
            error: failure(
              499,
              "EMAIL_CANCELLED",
              "Email delivery was cancelled"
            )
          };
        }
        attachments.push(await encodeFile(file));
      }
    }
  } catch {
    return {
      error: failure(
        400,
        "EMAIL_ATTACHMENT_ERROR",
        "Email attachment could not be read"
      )
    };
  }
  return {
    payload: {
      to: email.recipients,
      subject: email.subject,
      text: email.body,
      ...email.headers === void 0 ? {} : { headers: email.headers },
      ...email.sender === void 0 ? {} : { replyTo: email.sender },
      ...email.fromName === void 0 ? {} : { fromName: email.fromName },
      ...attachments.length === 0 ? {} : { attachments }
    }
  };
};
var createCloudflareManagedFormEmailSenderWithFetch = (sendRequest, formData, projectId, additionalHeaders, requestUrl) => {
  if (sendRequest === void 0) {
    return;
  }
  if (projectId.length === 0) {
    throw new Error("Email service project ID is required");
  }
  return async (request, options) => {
    var _a, _b, _c, _d, _e, _f, _g;
    const prepared = await prepareEmailPayload(
      request,
      formData,
      options.signal
    );
    if (prepared.error) {
      return prepared.error;
    }
    const controller = new AbortController();
    let timedOut = false;
    const cancel = () => {
      var _a2;
      return controller.abort((_a2 = options.signal) == null ? void 0 : _a2.reason);
    };
    if ((_a = options.signal) == null ? void 0 : _a.aborted) {
      cancel();
    } else {
      (_b = options.signal) == null ? void 0 : _b.addEventListener("abort", cancel, { once: true });
    }
    const timeout = options.timeoutMs === void 0 ? void 0 : setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, options.timeoutMs);
    try {
      if ((_c = options.signal) == null ? void 0 : _c.aborted) {
        return failure(499, "EMAIL_CANCELLED", "Email delivery was cancelled");
      }
      const headers = new Headers({
        "content-type": "application/json",
        "x-webstudio-project-id": projectId
      });
      for (const [name, value] of new Headers(additionalHeaders)) {
        headers.set(name, value);
      }
      const init = {
        method: "POST",
        headers,
        body: JSON.stringify(prepared.payload),
        signal: controller.signal
      };
      const request2 = options.onEmailRequest ? new Request(requestUrl, init) : void 0;
      if (request2) {
        (_d = options.onEmailRequest) == null ? void 0 : _d.call(options, request2.clone());
      }
      const response = await sendRequest(
        request2 ?? requestUrl,
        request2 ? void 0 : init
      );
      const responseText = await response.text().catch(() => void 0);
      let responseData;
      let deliveryResult;
      if (responseText !== void 0) {
        try {
          responseData = JSON.parse(responseText);
          if (isRecord2(responseData)) {
            if (isRecord2(responseData.result)) {
              deliveryResult = responseData.result.data;
            }
          }
        } catch {
          responseData = responseText;
        }
      }
      if (options.onEmailResponse) {
        options.onEmailResponse(response, responseData);
      }
      if ((_e = options.signal) == null ? void 0 : _e.aborted) {
        return failure(499, "EMAIL_CANCELLED", "Email delivery was cancelled");
      }
      if (response.ok) {
        return normalizeDeliveryResult(deliveryResult);
      }
      if (isRecord2(responseData) && isRecord2(responseData.error)) {
        const error = responseData.error;
        const code = isRecord2(error.data) && typeof error.data.emailCode === "string" ? error.data.emailCode : typeof error.code === "string" ? error.code : "EMAIL_SERVICE_ERROR";
        const message = typeof error.message === "string" ? error.message : "Email service returned an invalid response";
        return failure(response.status, code, message);
      }
      return failure(
        502,
        "EMAIL_SERVICE_ERROR",
        "Email service returned an invalid response"
      );
    } catch {
      return timedOut ? failure(504, "EMAIL_TIMEOUT", "Email delivery timed out") : ((_f = options.signal) == null ? void 0 : _f.aborted) ? failure(499, "EMAIL_CANCELLED", "Email delivery was cancelled") : failure(
        502,
        "EMAIL_SERVICE_UNAVAILABLE",
        "Email service is unavailable"
      );
    } finally {
      if (timeout !== void 0) {
        clearTimeout(timeout);
      }
      (_g = options.signal) == null ? void 0 : _g.removeEventListener("abort", cancel);
    }
  };
};
var createCloudflareManagedFormEmailSender = (service, formData, projectId) => {
  if (service === void 0) {
    return;
  }
  if (projectId.length === 0) {
    throw new Error("Email service project ID is required");
  }
  return async (request, options) => {
    var _a, _b, _c, _d;
    const prepared = await prepareEmailPayload(
      request,
      formData,
      options.signal
    );
    if (prepared.error) {
      return prepared.error;
    }
    const cancelled = () => failure(499, "EMAIL_CANCELLED", "Email delivery was cancelled");
    if ((_a = options.signal) == null ? void 0 : _a.aborted) {
      return cancelled();
    }
    let timeout;
    let onAbort;
    try {
      const result = await Promise.race([
        Promise.resolve().then(
          () => {
            var _a2;
            return ((_a2 = options.signal) == null ? void 0 : _a2.aborted) ? cancelled() : service.sendEmail(projectId, prepared.payload);
          }
        ),
        new Promise((resolve) => {
          var _a2, _b2;
          onAbort = () => resolve(cancelled());
          (_a2 = options.signal) == null ? void 0 : _a2.addEventListener("abort", onAbort, { once: true });
          if ((_b2 = options.signal) == null ? void 0 : _b2.aborted) {
            onAbort();
          }
          if (options.timeoutMs !== void 0) {
            timeout = setTimeout(
              () => resolve(
                failure(504, "EMAIL_TIMEOUT", "Email delivery timed out")
              ),
              options.timeoutMs
            );
          }
        })
      ]);
      if ((_b = options.signal) == null ? void 0 : _b.aborted) {
        return cancelled();
      }
      return normalizeDeliveryResult(result);
    } catch {
      return ((_c = options.signal) == null ? void 0 : _c.aborted) ? cancelled() : failure(
        502,
        "EMAIL_SERVICE_UNAVAILABLE",
        "Email service is unavailable"
      );
    } finally {
      if (timeout !== void 0) {
        clearTimeout(timeout);
      }
      if (onAbort !== void 0) {
        (_d = options.signal) == null ? void 0 : _d.removeEventListener("abort", onAbort);
      }
    }
  };
};
var createCloudflareManagedFormEmailSenderWithUrl = (serviceUrl, token, formData, projectId, fetcher = fetch) => {
  if (!serviceUrl || !token) {
    return;
  }
  const url = new URL(serviceUrl);
  if (url.protocol !== "https:" || !isApprovedPreviewEmailHost(url.hostname) || url.port !== "" || url.pathname !== "/" || url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "") {
    throw new Error("Email service URL must be an approved Worker origin");
  }
  const sendEmail = createCloudflareManagedFormEmailSenderWithFetch(
    (input, init) => {
      return fetcher(input, { ...init ?? {}, redirect: "error" });
    },
    formData,
    projectId,
    { authorization: `Bearer ${token}` },
    new URL("/trpc/email.send", url)
  );
  if (sendEmail === void 0) {
    return;
  }
  return async (request, options) => {
    const result = await sendEmail(request, options);
    if (result.status === 401) {
      return failure(
        401,
        "EMAIL_PREVIEW_AUTH_FAILED",
        `${request.name}: the email service rejected the Builder's credential. Check TRPC_SERVER_API_TOKEN on the Builder server.`
      );
    }
    return result;
  };
};
var handleManagedFormSubmission = async ({
  request,
  formData: providedFormData,
  url = new URL(request.url),
  system,
  configuration,
  getGraph,
  createEmailSender,
  validateEmail,
  resourceFetch,
  validateDestination,
  trustedIp,
  onResourceExchange
}) => {
  const formData = providedFormData ?? await readFormDataWithLimit(request);
  const ids = formData.getAll(managedFormIdFieldName);
  if (ids.length !== 1 || typeof ids[0] !== "string") {
    throw new Error("Invalid Form submission");
  }
  const formId = ids[0];
  const configured = configuration(formId);
  if (configured === void 0 || !isFormSubmission(configured.action)) {
    throw new Error("Form submission settings not found");
  }
  const error = validateFormSubmission(configured.action);
  if (error !== void 0) {
    throw new Error(error);
  }
  if (configured.resourceIds.length !== getFormActions(configured.action).length || configured.resourceIds.some((id) => id === null)) {
    throw new Error("Resource destination not found");
  }
  validateManagedFormBot(formData);
  const graph = getGraph(formId, {
    system,
    formData: getManagedFormValues(formData),
    browserInfo: getManagedFormBrowserInfo(request, trustedIp, url)
  });
  if (graph === void 0 || graph.rootIds.length === 0) {
    throw new Error("Form Resource graph not found");
  }
  validateManagedFormDestinationDependencies(graph);
  const invalidVisitorResults = {};
  const invalidVisitorIds = /* @__PURE__ */ new Set();
  const visitorGraph = {
    ...graph,
    resources: graph.resources.flatMap((resource) => {
      if (graph.rootIds.includes(resource.id) && resource.control === "email" && resource.nonfatal === true) {
        try {
          if (resource.dependencies.length > 0) {
            throw new Error("Email Resources cannot depend on other Resources");
          }
          const request2 = prepareVisitorEmailRequest(
            resource.createRequest(/* @__PURE__ */ new Map()),
            formData
          );
          return [{ ...resource, createRequest: () => request2 }];
        } catch (error2) {
          const message = error2 instanceof Error ? error2.message : "Visitor Email settings are invalid";
          invalidVisitorIds.add(resource.id);
          invalidVisitorResults[resource.outputName] = {
            ok: false,
            status: 400,
            statusText: message,
            data: {
              error: {
                code: error2 instanceof VisitorEmailAddressError ? "invalid_visitor_email" : "invalid_visitor_email_resource",
                message
              }
            }
          };
          return [];
        }
      }
      return [
        {
          ...resource,
          createRequest: (documents) => prepareVisitorEmailRequest(
            resource.createRequest(documents),
            formData
          )
        }
      ];
    }),
    rootIds: graph.rootIds.filter((id) => !invalidVisitorIds.has(id))
  };
  const preparedEmailRequests = new Map(
    visitorGraph.resources.filter(
      (resource) => resource.control === "email" && resource.dependencies.length === 0
    ).map((resource) => [resource.id, resource.createRequest(/* @__PURE__ */ new Map())])
  );
  validateManagedFormRecipientLimit(visitorGraph, preparedEmailRequests);
  const sendEmail = createEmailSender == null ? void 0 : createEmailSender(formData);
  const validatedGraph = validateManagedFormBodyFormats(
    visitorGraph,
    formData,
    sendEmail !== void 0,
    preparedEmailRequests
  );
  const results = validatedGraph.rootIds.length === 0 ? {} : await loadManagedFormResources(resourceFetch, validatedGraph, url, {
    signal: request.signal,
    onResourceExchange,
    timeoutMs: 1e4,
    shouldRetryFailedRoot: shouldRetryManagedFormDestination,
    sendEmail,
    validateEmail: sendEmail === void 0 || validateEmail === void 0 ? void 0 : (emailRequest) => validateEmail(emailRequest, formData),
    validateDestination
  });
  return getManagedFormResponse(graph, {
    ...results,
    ...invalidVisitorResults
  });
};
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
var parseJsonLd = (input) => {
  try {
    const value = typeof input === "string" ? JSON.parse(input) : input;
    if (isJsonLdValue(value)) {
      return { success: true, value };
    }
  } catch {
  }
  return { success: false };
};
var validateJsonLd = (input) => {
  const parsed = parseJsonLd(input);
  if (parsed.success === false) {
    return {
      success: false,
      diagnostics: [
        {
          severity: "error",
          code: typeof input === "string" ? "invalid-json" : "invalid-root",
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
var getTagFromProps = (props) => {
  const tag = props[tagProperty];
  return typeof tag === "string" && tag.length > 0 ? tag : void 0;
};
var indexProperty = "data-ws-index";
var getIndexWithinAncestorFromProps = (props) => {
  return props[indexProperty];
};
var animationCanPlayOnCanvasProperty = "data-ws-animation-can-play-on-canvas";

export {
  isStringifyProxy,
  createJsonStringifyProxy,
  isPlainObject,
  serializeValue,
  resourceLoadConcurrency,
  isLocalResource,
  getResourceBodyFormatError,
  sitemapResourceUrl,
  currentDateResourceUrl,
  assetsResourceUrl,
  assetsApiUrl,
  assetsUploadsApiUrl,
  assetsFoldersApiUrl,
  getAssetUploadApiUrl,
  getAssetContentApiUrl,
  getAssetApiUrl,
  getAssetFolderApiUrl,
  assetsQueryApiUrl,
  assetsIndexRefreshApiUrl,
  assetsFieldCatalogApiUrl,
  assetsOpenApiUrl,
  assetsQuerySchemaApiUrl,
  createResourceFetchBatchProvider,
  isAssetsResourceRequest,
  loadResource,
  loadResources,
  getResourceCacheKey,
  cachedFetch,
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
  loadResourceWithEmail,
  loadResourcesWithEmail,
  getSystemSearch,
  appendSystemSearch,
  appendFormDataToSearchParams,
  managedFormIdFieldName,
  managedFormRequestParamName,
  managedFormEndpointPrefix,
  managedFormArrayNamesFieldName,
  formBotFieldName,
  isBraveBrowser,
  formIdFieldName,
  maxFormActions,
  resourceFormActionUrl,
  navigationFormActionUrl,
  isFormSubmission,
  validateFormSubmission,
  getFormActions,
  formDataParameterName,
  browserInfoParameterName,
  internalFormFieldNames,
  shouldRetryManagedFormDestination,
  maxFormTeamEmailDeliveries,
  getManagedFormFailure,
  getManagedFormResponse,
  readFormDataWithLimit,
  validateManagedFormBot,
  getManagedFormValues,
  validateManagedFormDestinationDependencies,
  validateManagedFormRecipientLimit,
  validateManagedFormBodyFormats,
  loadManagedFormResources,
  getManagedFormBrowserInfo,
  VisitorEmailAddressError,
  prepareVisitorEmailRequest,
  validateCloudflareManagedFormEmail,
  createCloudflareManagedFormEmailSender,
  createCloudflareManagedFormEmailSenderWithUrl,
  handleManagedFormSubmission,
  escapeJsonLdScriptText,
  parseJsonLd,
  validateJsonLd,
  hasTopLevelJsonLdContext,
  tagProperty,
  getTagFromProps,
  indexProperty,
  getIndexWithinAncestorFromProps,
  animationCanPlayOnCanvasProperty
};
//# sourceMappingURL=chunk-NG7P5D2B.js.map
