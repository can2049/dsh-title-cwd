window.__ModuleLoader__.load({ id: "dsh-title-cwd", factory: (require) => { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.ts
var client_exports = {};
__export(client_exports, {
  TitleCwd: () => TitleCwd,
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);
var import_react = require("react");
var STYLE = `
.dsh-title-cwd {
  direction: rtl;
  unicode-bidi: isolate;
  text-align: left;
  max-width: min(30cqi, 320px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}
@container (max-width: 720px) {
  .dsh-title-cwd { max-width: min(24cqi, 200px); }
}
@container (max-width: 540px) {
  .dsh-title-cwd { max-width: 140px; }
}
`;
function TitleCwd({ sessionId, useSessions }) {
  const cwd = useSessions((state) => state.byId[sessionId]?.cwd);
  if (typeof cwd !== "string" || cwd === "") return null;
  return (0, import_react.createElement)(
    import_react.Fragment,
    null,
    (0, import_react.createElement)("style", { key: "style" }, STYLE),
    (0, import_react.createElement)(
      "span",
      {
        key: "path",
        className: "dsh-title-cwd",
        title: cwd,
        "data-dsh-title-cwd": ""
      },
      // The path is one isolated LTR run: without it, the leading `/` is a
      // neutral character in the RTL line box and bidi moves it to the end.
      (0, import_react.createElement)("bdi", { dir: "ltr" }, cwd)
    )
  );
}
var inject = ["slots"];
function apply(ctx) {
  ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register({
    name: "conversation.session.header.actions",
    id: "dsh-title-cwd",
    // Passive chrome sits after the interactive entries (subagent 10,
    // background jobs 20), so right-edge clipping sacrifices it first.
    order: 30
  }, TitleCwd));
}
; return module.exports; } });
