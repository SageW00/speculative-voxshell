import "./chunk-NX6RP7CP.js";

// node_modules/@webstudio-is/sdk/lib/form/index.js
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
var formDataParameterName = "formData";
var browserInfoParameterName = "browserInfo";
var internalFormFieldNames = /* @__PURE__ */ new Set([
  // Remove this field with the deprecated Webhook Form; the remaining fields serve Form.
  formIdFieldName,
  managedFormIdFieldName,
  managedFormArrayNamesFieldName,
  formBotFieldName
]);
export {
  browserInfoParameterName,
  formBotFieldName,
  formDataParameterName,
  formIdFieldName,
  getFormActions,
  internalFormFieldNames,
  isBraveBrowser,
  isFormSubmission,
  managedFormArrayNamesFieldName,
  managedFormEndpointPrefix,
  managedFormIdFieldName,
  managedFormRequestParamName,
  maxFormActions,
  navigationFormActionUrl,
  resourceFormActionUrl,
  validateFormSubmission
};
//# sourceMappingURL=@webstudio-is_sdk_form.js.map
