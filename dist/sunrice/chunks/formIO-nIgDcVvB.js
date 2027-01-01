import { _ as i } from "./urls-CVDvYub3.js";
function n(t) {
  const e = structuredClone(t.settings);
  return Array.isArray(e.purpose?.choices) && (e.purpose.choices = e.purpose.choices.map((s) => ({ ...s, formId: 0 }))), e.integrations?.webhooks && (e.integrations.webhooks = e.integrations.webhooks.map((s) => ({
    ...s,
    secret: "",
    headers: {},
    enabled: !1
  }))), {
    format: "chatflow/form",
    version: 1,
    title: t.title,
    schema: structuredClone(t.schema),
    settings: e
  };
}
function a(t) {
  if (new TextEncoder().encode(t).length > 1048576)
    throw new Error(i("Form file exceeds 1 MiB."));
  const e = JSON.parse(t);
  if (!e || typeof e != "object" || !("format" in e) || e.format !== "chatflow/form" || !("version" in e) || e.version !== 1 || !("title" in e) || typeof e.title != "string" || !("schema" in e) || !e.schema || typeof e.schema != "object" || !("schemaVersion" in e.schema) || e.schema.schemaVersion !== 1 || !("steps" in e.schema) || !Array.isArray(e.schema.steps) || !("endings" in e.schema) || !Array.isArray(e.schema.endings) || !("settings" in e) || !e.settings || typeof e.settings != "object" || Array.isArray(e.settings))
    throw new Error(i("Invalid ChatFlow form file."));
  const s = e, o = structuredClone(s.settings);
  return Array.isArray(o.purpose?.choices) && (o.purpose.choices = o.purpose.choices.map((r) => ({ ...r, formId: 0 }))), Array.isArray(o.integrations?.webhooks) && (o.integrations.webhooks = o.integrations.webhooks.map((r) => ({
    ...r,
    secret: "",
    enabled: !1,
    headers: {}
  }))), { ...s, settings: o };
}
async function m(t, e) {
  const s = a(t);
  return e.request("admin/forms", "POST", {
    title: s.title,
    schema: s.schema,
    settings: s.settings
  });
}
function h(t) {
  const e = URL.createObjectURL(
    new Blob([JSON.stringify(n(t), null, 2)], { type: "application/json" })
  ), s = document.createElement("a");
  s.href = e, s.download = `chatflow-form-${t.id}.json`, document.body.appendChild(s), s.click(), s.remove(), setTimeout(() => URL.revokeObjectURL(e), 1e3);
}
export {
  h as d,
  m as i
};
