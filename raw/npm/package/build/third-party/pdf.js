import React from "react";
import { jsx } from "react/jsx-runtime";
import { Document, Page, pdfjs } from "react-pdf";

//#region src/third-party/pdf.tsx
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;
function Pdf({ file, ...rest }) {
	const [numPages, setNumPages] = React.useState(0);
	function onDocumentLoadSuccess({ numPages }) {
		setNumPages(numPages);
	}
	return /* @__PURE__ */ jsx(Document, {
		file,
		onLoadSuccess: onDocumentLoadSuccess,
		...rest,
		children: Array.from(Array.from({ length: numPages }), (_, index) => /* @__PURE__ */ jsx(Page, { pageNumber: index + 1 }, `page_${index + 1}`))
	});
}

//#endregion
export { Pdf };
//# sourceMappingURL=pdf.js.map