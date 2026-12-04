import { E as __toESM, T as __commonJSMin, _ as cs, d as Text, o as useNotionContext } from "../src-Hmol2Mwb.js";
import { getBlockTitle } from "notion-utils";
import React from "react";
import "notion-types";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import prism from "prismjs";
import "prismjs/components/prism-clike.min.js";
import "prismjs/components/prism-css-extras.min.js";
import "prismjs/components/prism-css.min.js";
import "prismjs/components/prism-javascript.min.js";
import "prismjs/components/prism-js-extras.min.js";
import "prismjs/components/prism-json.min.js";
import "prismjs/components/prism-jsx.min.js";
import "prismjs/components/prism-tsx.min.js";
import "prismjs/components/prism-typescript.min.js";

//#region ../../node_modules/.pnpm/clipboard-copy@4.0.1/node_modules/clipboard-copy/index.js
var require_clipboard_copy = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/*! clipboard-copy. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
	module.exports = clipboardCopy;
	function makeError() {
		return new DOMException("The request is not allowed", "NotAllowedError");
	}
	async function copyClipboardApi(text) {
		if (!navigator.clipboard) throw makeError();
		return navigator.clipboard.writeText(text);
	}
	async function copyExecCommand(text) {
		const span = document.createElement("span");
		span.textContent = text;
		span.style.whiteSpace = "pre";
		span.style.webkitUserSelect = "auto";
		span.style.userSelect = "all";
		document.body.appendChild(span);
		const selection = window.getSelection();
		const range = window.document.createRange();
		selection.removeAllRanges();
		range.selectNode(span);
		selection.addRange(range);
		let success = false;
		try {
			success = window.document.execCommand("copy");
		} finally {
			selection.removeAllRanges();
			window.document.body.removeChild(span);
		}
		if (!success) throw makeError();
	}
	async function clipboardCopy(text) {
		try {
			await copyClipboardApi(text);
		} catch (err) {
			try {
				await copyExecCommand(text);
			} catch (err2) {
				throw err2 || err || makeError();
			}
		}
	}
}));

//#endregion
//#region src/icons/copy.tsx
var import_clipboard_copy = /* @__PURE__ */ __toESM(require_clipboard_copy(), 1);
function SvgCopy(props) {
	return /* @__PURE__ */ jsxs("svg", {
		fill: "currentColor",
		viewBox: "0 0 16 16",
		width: "1em",
		version: "1.1",
		...props,
		children: [/* @__PURE__ */ jsx("path", {
			fillRule: "evenodd",
			d: "M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 010 1.5h-1.5a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 019.25 16h-7.5A1.75 1.75 0 010 14.25v-7.5z"
		}), /* @__PURE__ */ jsx("path", {
			fillRule: "evenodd",
			d: "M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0114.25 11h-7.5A1.75 1.75 0 015 9.25v-7.5zm1.75-.25a.25.25 0 00-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 00.25-.25v-7.5a.25.25 0 00-.25-.25h-7.5z"
		})]
	});
}

//#endregion
//#region src/third-party/code.tsx
function Code({ block, defaultLanguage = "typescript", className }) {
	const [isCopied, setIsCopied] = React.useState(false);
	const copyTimeout = React.useRef(void 0);
	const { recordMap } = useNotionContext();
	const content = getBlockTitle(block, recordMap);
	const language = (() => {
		var _block$properties;
		const languageNotion = (((_block$properties = block.properties) === null || _block$properties === void 0 || (_block$properties = _block$properties.language) === null || _block$properties === void 0 || (_block$properties = _block$properties[0]) === null || _block$properties === void 0 ? void 0 : _block$properties[0]) || defaultLanguage).toLowerCase();
		switch (languageNotion) {
			case "c++": return "cpp";
			case "f#": return "fsharp";
			default: return languageNotion;
		}
	})();
	const caption = block.properties.caption;
	const codeRef = React.useRef(null);
	React.useEffect(() => {
		if (codeRef.current) try {
			prism.highlightElement(codeRef.current);
		} catch (err) {
			console.warn("prismjs highlight error", err);
		}
	}, [codeRef]);
	const onClickCopyToClipboard = React.useCallback(() => {
		(0, import_clipboard_copy.default)(content);
		setIsCopied(true);
		if (copyTimeout.current) {
			clearTimeout(copyTimeout.current);
			copyTimeout.current = void 0;
		}
		copyTimeout.current = setTimeout(() => {
			setIsCopied(false);
		}, 1200);
	}, [content, copyTimeout]);
	const copyButton = /* @__PURE__ */ jsx("div", {
		className: "notion-code-copy-button",
		onClick: onClickCopyToClipboard,
		children: /* @__PURE__ */ jsx(SvgCopy, {})
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("pre", {
		className: cs("notion-code", `language-${language}`, className),
		tabIndex: 0,
		children: [/* @__PURE__ */ jsxs("div", {
			className: "notion-code-copy",
			children: [copyButton, isCopied && /* @__PURE__ */ jsx("div", {
				className: "notion-code-copy-tooltip",
				children: /* @__PURE__ */ jsx("div", { children: isCopied ? "Copied" : "Copy" })
			})]
		}), /* @__PURE__ */ jsx("code", {
			className: `language-${language}`,
			ref: codeRef,
			children: content
		})]
	}), caption && /* @__PURE__ */ jsx("figcaption", {
		className: "notion-asset-caption",
		children: /* @__PURE__ */ jsx(Text, {
			value: caption,
			block
		})
	})] });
}

//#endregion
export { Code };
//# sourceMappingURL=code.js.map