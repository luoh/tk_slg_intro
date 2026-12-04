import { _ as cs, o as useNotionContext } from "../src-Hmol2Mwb.js";
import { getBlockTitle } from "notion-utils";
import "notion-types";
import { jsx } from "react/jsx-runtime";
import Katex from "@matejmazur/react-katex";

//#region src/third-party/equation.tsx
const katexSettings = {
	throwOnError: false,
	strict: false
};
function Equation({ block, math, inline = false, className, ...rest }) {
	const { recordMap } = useNotionContext();
	math = math || getBlockTitle(block, recordMap);
	if (!math) return null;
	return /* @__PURE__ */ jsx("span", {
		role: "button",
		tabIndex: 0,
		className: cs("notion-equation", inline ? "notion-equation-inline" : "notion-equation-block", className),
		children: inline ? /* @__PURE__ */ jsx(Katex, {
			math,
			settings: katexSettings,
			...rest
		}) : /* @__PURE__ */ jsx(Katex, {
			math,
			settings: katexSettings,
			...rest,
			block: true
		})
	});
}

//#endregion
export { Equation };
//# sourceMappingURL=equation.js.map