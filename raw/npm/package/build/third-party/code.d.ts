import React from "react";
import { CodeBlock } from "notion-types";
import "prismjs";
import "prismjs/components/prism-clike.min.js";
import "prismjs/components/prism-css-extras.min.js";
import "prismjs/components/prism-css.min.js";
import "prismjs/components/prism-javascript.min.js";
import "prismjs/components/prism-js-extras.min.js";
import "prismjs/components/prism-json.min.js";
import "prismjs/components/prism-jsx.min.js";
import "prismjs/components/prism-tsx.min.js";
import "prismjs/components/prism-typescript.min.js";
//#region src/third-party/code.d.ts
declare function Code({ block, defaultLanguage, className }: {
  block: CodeBlock;
  defaultLanguage?: string;
  className?: string;
}): React.JSX.Element;
//#endregion
export { Code };
//# sourceMappingURL=code.d.ts.map