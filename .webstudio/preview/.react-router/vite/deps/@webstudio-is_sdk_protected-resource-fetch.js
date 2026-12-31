import {
  getDomain
} from "./chunk-H4QHRUAL.js";
import {
  readBoundedBytes,
  readableStreamToAsyncIterable
} from "./chunk-6G433XVO.js";
import {
  __publicField
} from "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/sdk/lib/protected-resource-fetch.js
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
var redirectStatuses = /* @__PURE__ */ new Set([301, 302, 303, 307, 308]);
var defaultMaxRedirects = 3;
var maxRequestBytes = 25 * 1024 * 1024;
var protectedResourceRequestHeader = "x-webstudio-protected-resource";
var isProtectedResourceReentry = (request, projectId) => projectId !== "" && request.headers.get(protectedResourceRequestHeader) === projectId;
var getDeniedResourceHostnames = (hostnames) => Array.from(
  /* @__PURE__ */ new Set([
    "webstudio.is",
    "webstudio.io",
    ...hostnames.filter((hostname) => hostname !== void 0).flatMap((hostname) => [hostname, getDomain(hostname) ?? hostname])
  ])
);
var validateProtectedResourceDestination = (url, deniedHostnames, matchSubdomains = true) => {
  if (url.protocol !== "http:" && url.protocol !== "https:" || url.username !== "" || url.password !== "") {
    throw new Error(
      "Resource destination must be an HTTP(S) URL without credentials"
    );
  }
  const hostname = url.hostname.toLowerCase().replace(/\.$/, "");
  for (const denied of deniedHostnames) {
    const domain = denied.toLowerCase().replace(/\.$/, "");
    if (domain !== "" && (hostname === domain || matchSubdomains && hostname.endsWith(`.${domain}`))) {
      throw new Error("Resource destination is not allowed");
    }
  }
};
var createProtectedResourceFetch = ({
  transport,
  deniedHostnames,
  matchSubdomains = true,
  maxRedirects = defaultMaxRedirects
}) => {
  const validateDestination = (url) => validateProtectedResourceDestination(url, deniedHostnames, matchSubdomains);
  const protectedFetch = async (input, init) => {
    var _a;
    const original = new Request(input, init);
    let body = await readLimitedBytes(original.body, maxRequestBytes);
    let method = original.method;
    let headers = new Headers(original.headers);
    headers.delete("host");
    let url = new URL(original.url);
    let redirects = 0;
    while (true) {
      validateDestination(url);
      const { response, release } = await transport({
        url,
        method,
        headers,
        body,
        signal: original.signal
      });
      try {
        const location = response.headers.get("location");
        if (redirectStatuses.has(response.status) && location !== null) {
          (_a = response.body) == null ? void 0 : _a.cancel().catch(() => {
          });
          if (redirects >= maxRedirects) {
            throw new Error("Resource destination redirected too many times");
          }
          if ((response.status === 301 || response.status === 302) && method === "POST" || response.status === 303 && method !== "GET" && method !== "HEAD") {
            method = "GET";
            body = void 0;
            for (const name of [
              "content-encoding",
              "content-language",
              "content-location",
              "content-type",
              "content-length"
            ]) {
              headers.delete(name);
            }
          }
          const next = new URL(location, url);
          validateDestination(next);
          if (next.origin !== url.origin) {
            if (method !== "GET" && method !== "HEAD" || body !== void 0) {
              throw new Error(
                "Resource destination redirected a submission to another origin"
              );
            }
            headers = new Headers();
          }
          url = next;
          redirects += 1;
          continue;
        }
        return await readResourceResponse(response);
      } finally {
        await (release == null ? void 0 : release());
      }
    }
  };
  return Object.assign(protectedFetch, { validateDestination });
};
var createCloudflareProtectedResourceFetch = ({
  projectId,
  ownZoneHostnames,
  publicRouting = false,
  workerFetch = fetch
}) => {
  if (ownZoneHostnames.length === 0 || ownZoneHostnames.some((host) => host === "")) {
    throw new Error(
      "Worker zones must be specified for protected Resource requests"
    );
  }
  return createProtectedResourceFetch({
    deniedHostnames: ownZoneHostnames,
    matchSubdomains: !publicRouting,
    transport: async ({ url, method, headers, body, signal }) => {
      const outgoingHeaders = new Headers(headers);
      outgoingHeaders.set(protectedResourceRequestHeader, projectId);
      return {
        response: await workerFetch(url, {
          method,
          headers: outgoingHeaders,
          body: body == null ? void 0 : body.slice().buffer,
          signal,
          redirect: "manual"
        })
      };
    }
  });
};
export {
  createCloudflareProtectedResourceFetch,
  createProtectedResourceFetch,
  getDeniedResourceHostnames,
  isProtectedResourceReentry,
  protectedResourceRequestHeader,
  validateProtectedResourceDestination
};
//# sourceMappingURL=@webstudio-is_sdk_protected-resource-fetch.js.map
