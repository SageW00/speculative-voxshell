import {
  Dr,
  L,
  createFormBotValue,
  formBotFieldName,
  formIdFieldName,
  g,
  isInternalHref,
  m,
  r
} from "./chunk-GU55IUZU.js";
import {
  ReactSdkContext
} from "./chunk-FHCZIM2V.js";
import {
  require_jsx_runtime
} from "./chunk-E6DCNVC7.js";
import "./chunk-4BMNTWQ7.js";
import "./chunk-P55XRJI7.js";
import {
  Form,
  Link,
  Scripts,
  ScrollRestoration,
  useFetcher,
  useLocation,
  useNavigate,
  useNavigation,
  useNavigationType,
  useResolvedPath,
  useRevalidator
} from "./chunk-TKU3OHTL.js";
import {
  require_react
} from "./chunk-MFAAUBTS.js";
import "./chunk-NG7P5D2B.js";
import "./chunk-L3ZORRRN.js";
import "./chunk-2W2TM2HX.js";
import "./chunk-6G433XVO.js";
import {
  __toESM
} from "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/sdk-components-react-router/lib/components.js
var import_react4 = __toESM(require_react());

// node_modules/@webstudio-is/sdk-components-react/lib/create-link.js
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var import_react = __toESM(require_react(), 1);
var S = (t2, n2) => t2 === "" ? `${n2.pathname}${n2.search}` : t2;
var $ = (t2) => `https://webstudio.local${t2.pathname}${t2.search}${t2.hash}`;
var h = (t2) => (0, import_react.useSyncExternalStore)(
  () => () => {
  },
  () => true,
  () => false
) ? t2 : { ...t2, hash: "" };
var m2 = ({
  children: t2,
  location: n2
}) => (0, import_jsx_runtime.jsx)(r.Provider, { value: $(n2), children: t2 });
var j = ({
  Link: t2,
  useLocation: n2,
  useResolvedPath: l2
}) => {
  const d3 = (0, import_react.forwardRef)((r2, o) => {
    const i = h(n2()), s = S(r2.href, i), { linkProps: L2, currentLinkProps: y2 } = m(
      r2,
      i,
      l2(r2.href, { relative: r2.relative })
    );
    return (0, import_jsx_runtime.jsx)(m2, { location: i, children: (0, import_jsx_runtime.jsx)(t2, { ...L2, ...y2, to: s, ref: o }) });
  }), k = (0, import_react.forwardRef)(
    (r2, o) => {
      const i = h(n2());
      return (0, import_jsx_runtime.jsx)(m2, { location: i, children: (0, import_jsx_runtime.jsx)(
        g,
        {
          ...L(r2),
          href: r2.href,
          ref: o
        }
      ) });
    }
  ), c2 = (0, import_react.forwardRef)(
    (r2, o) => {
      const { assetBaseUrl: i } = (0, import_react.useContext)(ReactSdkContext);
      if (r2.href === void 0)
        return (0, import_jsx_runtime.jsx)(g, { ...L(r2), ref: o });
      const s = String(r2.href);
      return s.startsWith("#") === false && isInternalHref(s, i) ? (0, import_jsx_runtime.jsx)(d3, { ...r2, href: s, ref: o }) : s.startsWith("#") ? (0, import_jsx_runtime.jsx)(k, { ...r2, href: s, ref: o }) : (0, import_jsx_runtime.jsx)(g, { ...L(r2), ref: o });
    }
  );
  return c2.displayName = g.displayName, c2;
};

// node_modules/@webstudio-is/sdk-components-react/lib/browser-current-url.js
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var import_react2 = __toESM(require_react(), 1);

// node_modules/@webstudio-is/sdk-components-react/lib/instant-scroll-restoration.js
var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
var import_react3 = __toESM(require_react(), 1);
var y = 'window.__webstudioScrollBehavior = [document.documentElement.hasAttribute("style"), document.documentElement.style.getPropertyValue("scroll-behavior"), document.documentElement.style.getPropertyPriority("scroll-behavior")]; document.documentElement.style.setProperty("scroll-behavior", "auto", "important");';
var p = 'if (window.__webstudioScrollBehavior) { const [hadStyle, value, priority] = window.__webstudioScrollBehavior; const html = document.documentElement; html.style.setProperty("scroll-behavior", value, priority); if (!hadStyle && html.style.length === 0 && html.hasAttribute("style")) html.removeAttribute("style"); delete window.__webstudioScrollBehavior; }';
var h2 = ({
  locationKey: s,
  hash: r2,
  navigationType: l2,
  restoreRef: t2
}) => ((0, import_react3.useLayoutEffect)(() => {
  if (l2 !== "POP" && r2 !== "" && document.getElementById(decodeURIComponent(r2.slice(1))) !== null)
    return;
  const e2 = document.documentElement.style, o = e2.getPropertyValue("scroll-behavior"), n2 = e2.getPropertyPriority("scroll-behavior");
  e2.setProperty("scroll-behavior", "auto", "important");
  const i = () => {
    t2.current === i && (e2.setProperty("scroll-behavior", o, n2), t2.current = void 0);
  };
  return t2.current = i, i;
}, [s, r2, l2, t2]), null);
var P = ({
  children: s,
  nonce: r2,
  locationKey: l2,
  hash: t2,
  navigationType: e2
}) => {
  const o = (0, import_react3.useRef)();
  return (0, import_react3.useLayoutEffect)(
    () => {
      var n2;
      return (n2 = o.current) == null ? void 0 : n2.call(o);
    },
    [l2, t2, e2]
  ), (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    (0, import_jsx_runtime3.jsx)(
      "script",
      {
        nonce: r2,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: { __html: y }
      }
    ),
    (0, import_jsx_runtime3.jsx)(
      h2,
      {
        locationKey: l2,
        hash: t2,
        navigationType: e2,
        restoreRef: o
      }
    ),
    s,
    (0, import_jsx_runtime3.jsx)(
      "script",
      {
        nonce: r2,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: { __html: p }
      }
    )
  ] });
};

// node_modules/@webstudio-is/sdk-components-react-router/lib/components.js
var import_jsx_runtime4 = __toESM(require_jsx_runtime());
var import_react5 = __toESM(require_react());
var import_jsx_runtime5 = __toESM(require_jsx_runtime());
var import_react6 = __toESM(require_react());
var import_jsx_runtime6 = __toESM(require_jsx_runtime());
var import_react7 = __toESM(require_react());
var import_jsx_runtime7 = __toESM(require_jsx_runtime());
var ScrollRestoration2 = ({ nonce }) => {
  const { key: locationKey, hash } = useLocation();
  const navigationType = useNavigationType();
  return (0, import_jsx_runtime4.jsx)(
    P,
    {
      nonce,
      locationKey,
      hash,
      navigationType,
      children: (0, import_jsx_runtime4.jsx)(ScrollRestoration, { nonce })
    }
  );
};
var Body = (0, import_react4.forwardRef)(
  ({ children, nonce, ...props }, ref) => (0, import_jsx_runtime4.jsxs)("body", { ...props, nonce, ref, children: [
    children,
    (0, import_jsx_runtime4.jsx)(Scripts, { nonce }),
    (0, import_jsx_runtime4.jsx)(ScrollRestoration2, { nonce })
  ] })
);
Body.displayName = "Body";
var Link2 = j({
  Link,
  useLocation,
  useResolvedPath
});
var ResourceForm = (0, import_react5.forwardRef)((props, ref) => {
  var _a;
  const location = useLocation();
  const navigate = useNavigate();
  const navigation = useNavigation();
  const revalidator = useRevalidator();
  const navigationToken = `${location.key}:${((_a = navigation.location) == null ? void 0 : _a.key) ?? ""}`;
  const revalidate = async () => {
    await revalidator.revalidate();
    await new Promise((resolve) => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    });
  };
  return (0, import_jsx_runtime5.jsx)(
    Dr,
    {
      ...props,
      ref,
      navigationToken,
      onSubmissionSuccess: revalidate,
      onQueryNavigate: (url) => {
        const destination = new URL(url, window.location.href);
        navigate(
          {
            pathname: location.pathname,
            search: destination.search,
            hash: destination.hash
          },
          { preventScrollReset: true }
        );
      }
    }
  );
});
ResourceForm.displayName = "ResourceForm";
var useOnFetchEnd = (fetcher, handler) => {
  const latestHandler = (0, import_react6.useRef)(handler);
  latestHandler.current = handler;
  const prevFetcher = (0, import_react6.useRef)(fetcher);
  (0, import_react6.useEffect)(() => {
    if (prevFetcher.current.state !== fetcher.state && fetcher.state === "idle" && fetcher.data !== void 0) {
      latestHandler.current(fetcher.data);
    }
    prevFetcher.current = fetcher;
  }, [fetcher]);
};
var WebhookForm = (0, import_react6.forwardRef)(
  ({ children, action, method, state = "initial", onStateChange, ...rest }, ref) => {
    const fetcher = useFetcher();
    const hiddenJsInput = (0, import_react6.useRef)(null);
    useOnFetchEnd(fetcher, (data) => {
      const state2 = (data == null ? void 0 : data.success) === true ? "success" : "error";
      onStateChange == null ? void 0 : onStateChange(state2);
    });
    const handleSubmitAndAddHiddenJsField = (event) => {
      const hiddenInput = hiddenJsInput.current;
      if (hiddenInput === null) {
        event.preventDefault();
        return;
      }
      hiddenInput.value = createFormBotValue();
    };
    return (0, import_jsx_runtime6.jsxs)(
      fetcher.Form,
      {
        ...rest,
        method: "post",
        "data-state": state,
        ref,
        onSubmit: handleSubmitAndAddHiddenJsField,
        children: [
          (0, import_jsx_runtime6.jsx)(
            "input",
            {
              type: "hidden",
              name: formIdFieldName,
              value: action == null ? void 0 : action.toString()
            }
          ),
          (0, import_jsx_runtime6.jsx)("input", { type: "hidden", name: formBotFieldName, ref: hiddenJsInput }),
          children
        ]
      }
    );
  }
);
WebhookForm.displayName = "WebhookForm";
var RemixForm = (0, import_react7.forwardRef)(({ action, method, ...props }, ref) => {
  if (method === "dialog") {
    return (0, import_jsx_runtime7.jsx)("form", { ...props, ref });
  }
  if (action === void 0 || action === "" || typeof action === "string" && (action == null ? void 0 : action.startsWith("/"))) {
    return (0, import_jsx_runtime7.jsx)(
      Form,
      {
        action,
        method,
        ...props,
        ref,
        preventScrollReset: action === void 0 || action === ""
      }
    );
  }
  return (0, import_jsx_runtime7.jsx)("form", { action, method, ...props, ref });
});
RemixForm.displayName = "Form";
export {
  Body,
  Link2 as Link,
  RemixForm,
  ResourceForm,
  Link2 as RichTextLink,
  WebhookForm
};
//# sourceMappingURL=@webstudio-is_sdk-components-react-router.js.map
