import { E as __toESM, T as __commonJSMin, _ as cs, a as dummyLink, d as Text, f as PageTitle, g as LazyImage, h as GracefulImage, i as NotionContextProvider, o as useNotionContext, p as PageIcon, u as Checkbox } from "../src-Hmol2Mwb.js";
import { getBlockCollectionId, getBlockParentPage, getBlockValue, getDateValue, getTextContent } from "notion-utils";
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "notion-types";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { createPortal } from "react-dom";

//#region src/icons/collection-view-board.tsx
function SvgCollectionViewBoard(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M12 1.5H2a.5.5 0 00-.5.5v10a.5.5 0 00.5.5h10a.5.5 0 00.5-.5V2a.5.5 0 00-.5-.5zM2 0h10a2 2 0 012 2v10a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2zm1 3h2v6H3V3zm3 0h2v8H6V3zm3 0h2v4H9V3z" })
	});
}

//#endregion
//#region src/icons/collection-view-calendar.tsx
function SvgCollectionViewCalendar(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M2.564 4.004c-.586 0-.71.024-.833.09a.319.319 0 00-.141.14c-.066.124-.09.247-.09.834v6.368c0 .586.024.71.09.833a.319.319 0 00.14.141c.124.066.248.09.834.09h8.872c.586 0 .71-.024.833-.09a.319.319 0 00.141-.14c.066-.124.09-.248.09-.834V5.068c0-.587-.024-.71-.09-.834a.319.319 0 00-.14-.14c-.124-.066-.248-.09-.834-.09H2.564zm0-4.004h8.872c.892 0 1.215.093 1.54.267.327.174.583.43.757.756.174.326.267.65.267 1.54v8.873c0 .892-.093 1.215-.267 1.54-.174.327-.43.583-.756.757-.326.174-.65.267-1.54.267H2.563c-.892 0-1.215-.093-1.54-.267a1.817 1.817 0 01-.757-.756C.093 12.65 0 12.327 0 11.437V2.563c0-.892.093-1.215.267-1.54.174-.327.43-.583.756-.757C1.35.093 1.673 0 2.563 0zm4.044 7.88c.179.11.318.256.418.436.1.18.148.394.148.64 0 .304-.08.597-.238.876-.16.28-.392.498-.692.65-.299.15-.685.224-1.16.224-.46 0-.827-.055-1.1-.166a1.687 1.687 0 01-.68-.492 2.227 2.227 0 01-.404-.802l.083-.127 1.37-.182.112.08c.05.258.126.431.221.52a.507.507 0 00.364.133.495.495 0 00.386-.169c.105-.115.158-.27.158-.472 0-.205-.051-.358-.15-.463a.527.527 0 00-.407-.157 1.65 1.65 0 00-.417.077l-.127-.104.07-.98.115-.091c.072.01.127.015.164.015.154 0 .28-.047.38-.144.1-.096.15-.205.15-.335a.388.388 0 00-.106-.29c-.07-.07-.168-.105-.3-.105a.444.444 0 00-.324.118c-.083.08-.143.232-.176.457l-.117.084-1.297-.233-.079-.123c.114-.435.334-.772.66-1.006.326-.234.78-.349 1.36-.349.666 0 1.153.126 1.462.384.31.259.467.589.467.982 0 .233-.064.446-.192.636a1.43 1.43 0 01-.37.365c.1.034.182.072.248.113zm1.747-.145a5.186 5.186 0 01-.806.31l-.129-.097V6.824l.07-.096c.455-.147.807-.322 1.055-.524.246-.202.439-.45.579-.747l.09-.057h1.135l.1.1v5.021l-.1.1H8.961l-.1-.1V7.428a4.053 4.053 0 01-.506.307z" })
	});
}

//#endregion
//#region src/icons/collection-view-gallery.tsx
function SvgCollectionViewGallery(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M12 1.5H2a.5.5 0 00-.5.5v10a.5.5 0 00.5.5h10a.5.5 0 00.5-.5V2a.5.5 0 00-.5-.5zM2 0h10a2 2 0 012 2v10a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2zm1 3h3.5v3.5H3V3zm4.5 0H11v3.5H7.5V3zM3 7.5h3.5V11H3V7.5zm4.5 0H11V11H7.5V7.5z" })
	});
}

//#endregion
//#region src/icons/collection-view-list.tsx
function SvgCollectionViewList(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M12 1.5H2a.5.5 0 00-.5.5v10a.5.5 0 00.5.5h10a.5.5 0 00.5-.5V2a.5.5 0 00-.5-.5zM2 0h10a2 2 0 012 2v10a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2zm1 3h6v1.5H3V3zm0 2.5h8V7H3V5.5zM3 8h4v1.5H3V8z" })
	});
}

//#endregion
//#region src/icons/collection-view-table.tsx
function SvgCollectionViewTable(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M2 0h10a2 2 0 012 2v10a2 2 0 01-2 2H2a2 2 0 01-2-2V2a2 2 0 012-2zm3.75 5.67v2.66h6.75V5.67H5.75zm0 4.17v2.66h5.75a1 1 0 001-1V9.84H5.75zM1.5 5.67v2.66h2.75V5.67H1.5zm0 4.17v1.66a1 1 0 001 1h1.75V9.84H1.5zm1-8.34a1 1 0 00-1 1v1.66h2.75V1.5H2.5zm3.25 0v2.66h6.75V2.5a1 1 0 00-1-1H5.75z" })
	});
}

//#endregion
//#region src/icons/collection-view-icon.tsx
const iconMap$1 = {
	table: SvgCollectionViewTable,
	board: SvgCollectionViewBoard,
	gallery: SvgCollectionViewGallery,
	list: SvgCollectionViewList,
	calendar: SvgCollectionViewCalendar
};
function CollectionViewIcon({ type, ...rest }) {
	const icon = iconMap$1[type];
	if (!icon) return null;
	return icon(rest);
}

//#endregion
//#region src/icons/type-auto-increment-id.tsx
function SvgTypeAutoIncrementId(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 16 16",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M12.252 7.9209C13.7217 7.9209 14.7266 6.93652 14.7266 5.50781C14.7266 4.0791 13.7217 3.10156 12.252 3.10156C10.8232 3.10156 9.8457 4.0791 9.8457 5.50781C9.8457 6.93652 10.8301 7.9209 12.252 7.9209ZM2.00488 13.1367C2.45605 13.1367 2.72949 12.8496 2.72949 12.3848V5.83594L7.35059 12.5967C7.6377 12.9932 7.86328 13.1367 8.20508 13.1367C8.69043 13.1367 8.96387 12.8359 8.96387 12.3232V3.8877C8.96387 3.42285 8.69043 3.12891 8.23242 3.12891C7.78809 3.12891 7.50781 3.41602 7.50781 3.8877V10.4229L2.89355 3.66895C2.60645 3.25879 2.40137 3.12891 2.03906 3.12891C1.56738 3.12891 1.27344 3.4502 1.27344 3.94238V12.3848C1.27344 12.8496 1.55371 13.1367 2.00488 13.1367ZM12.252 6.84766C11.5615 6.84766 11.0898 6.30762 11.0898 5.50781C11.0898 4.70801 11.5615 4.16797 12.252 4.16797C12.9902 4.16797 13.4756 4.70801 13.4756 5.50781C13.4756 6.30762 12.9834 6.84766 12.252 6.84766ZM10.625 9.77344H13.9541C14.3506 9.77344 14.624 9.54102 14.624 9.14453C14.624 8.74805 14.3506 8.50195 13.9541 8.50195H10.625C10.2285 8.50195 9.96191 8.74805 9.96191 9.14453C9.96191 9.54102 10.2285 9.77344 10.625 9.77344Z" })
	});
}

//#endregion
//#region src/icons/type-checkbox.tsx
function SvgTypeCheckbox(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M0 3a3 3 0 013-3h8a3 3 0 013 3v8a3 3 0 01-3 3H3a3 3 0 01-3-3V3zm3-1.5A1.5 1.5 0 001.5 3v8A1.5 1.5 0 003 12.5h8a1.5 1.5 0 001.5-1.5V3A1.5 1.5 0 0011 1.5H3zm-.167 5.316l.566-.542.177-.17.347-.332.346.334.176.17 1.139 1.098 3.699-3.563.177-.17.347-.335.347.334.177.17.563.543.177.171.372.36-.372.36-.177.17-4.786 4.615-.177.171-.347.334-.347-.334-.177-.17-2.23-2.15-.177-.172-.375-.361.376-.36.179-.17z" })
	});
}

//#endregion
//#region src/icons/type-date.tsx
function SvgTypeDate(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M10.889 5.5H3.11v1.556h7.778V5.5zm1.555-4.444h-.777V0H10.11v1.056H3.89V0H2.333v1.056h-.777c-.864 0-1.548.7-1.548 1.555L0 12.5c0 .856.692 1.5 1.556 1.5h10.888C13.3 14 14 13.356 14 12.5V2.611c0-.855-.7-1.555-1.556-1.555zm0 11.444H1.556V3.944h10.888V12.5zM8.556 8.611H3.11v1.556h5.445V8.61z" })
	});
}

//#endregion
//#region src/icons/type-email.tsx
function SvgTypeEmail(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M14 6.225c0 .822-.133 1.574-.4 2.256-.267.683-.644 1.218-1.13 1.606-.488.388-.946.6-1.494.6-.429 0-.808-.102-1.139-.305a1.753 1.753 0 01-.713-.8c-.613.736-1.563 1.104-2.531 1.104-1.027 0-1.835-.304-2.427-.912-.591-.608-.887-1.44-.887-2.496 0-1.204.389-2.175 1.166-2.911.776-.736 1.791-1.105 3.044-1.105.498 0 2.032.212 2.252.268.51.13.86.593.835 1.112l-.156 3.287c0 .794.22 1.19.66 1.19.372 0 .668-.267.888-.8.22-.534.33-1.232.33-2.094 0-.919-.194-1.731-.582-2.436a3.924 3.924 0 00-1.64-1.614c-.704-.371-1.509-.557-2.413-.557-1.172 0-2.19.237-3.053.711a4.785 4.785 0 00-1.988 2.05c-.46.894-.691 1.926-.691 3.096 0 1.576.428 2.784 1.283 3.627.855.841 2.094 1.262 3.718 1.262.615 0 1.29-.067 2.027-.2.225-.042.518-.108.877-.2a.863.863 0 011.025.527.76.76 0 01-.502.993c-1.052.316-2.17.488-3.357.516-2.204 0-3.922-.57-5.154-1.713C.616 11.146 0 9.56 0 7.527c0-1.41.315-2.69.944-3.84A6.792 6.792 0 013.63.98C4.794.327 6.131 0 7.645 0c1.276 0 2.514.29 3.418.77.905.481 1.574 1.228 2.12 2.176.544.947.817 2.04.817 3.28zm-8.615 1.01c0 1.208.488 1.811 1.466 1.811.511 0 .9-.181 1.168-.545.267-.363.429-.954.486-1.772l.11-1.896a4.638 4.638 0 00-.98-.095c-.71 0-1.263.224-1.658.67-.395.446-.592 1.055-.592 1.828z" })
	});
}

//#endregion
//#region src/icons/type-file.tsx
function SvgTypeFile(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M5.946 14a4.975 4.975 0 01-3.497-1.415A4.731 4.731 0 011 9.174c0-1.288.515-2.5 1.449-3.41L7.456.986c1.345-1.313 3.722-1.318 5.08.007a3.453 3.453 0 010 4.961L8.03 10.241c-.867.847-2.293.848-3.17-.006a2.158 2.158 0 010-3.102l1.744-1.701 1.272 1.24-1.744 1.701a.43.43 0 000 .621c.23.223.405.223.636 0l4.503-4.288a1.723 1.723 0 00-.007-2.473c-.68-.663-1.864-.663-2.543 0L3.713 7.011a3.006 3.006 0 00-.915 2.163c0 .82.328 1.591.922 2.17 1.19 1.162 3.262 1.162 4.451 0l2.248-2.192 1.272 1.24-2.248 2.193A4.978 4.978 0 015.946 14z" })
	});
}

//#endregion
//#region src/icons/type-formula.tsx
function SvgTypeFormula(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M7.779 7.063l-3.157 4.224a.49.49 0 00-.072.218.35.35 0 00.346.357h6.242c.476 0 .862.398.862.889v.36c0 .491-.386.889-.862.889H1.862A.876.876 0 011 13.111v-.425a.82.82 0 01.177-.54L4.393 7.8a1.367 1.367 0 00-.006-1.625L1.4 2.194a.822.822 0 01-.18-.544V.89C1.22.398 1.604 0 2.08 0h8.838c.476 0 .861.398.861.889v.36c0 .491-.385.89-.86.89H5.135c-.19 0-.345.159-.345.356a.489.489 0 00.07.216l2.92 3.975c.049.062.063.107.06.188a.246.246 0 01-.062.189z" })
	});
}

//#endregion
//#region src/icons/type-multi-select.tsx
function SvgTypeMultiSelect(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M4 3a1 1 0 011-1h7a1 1 0 110 2H5a1 1 0 01-1-1zm0 4a1 1 0 011-1h7a1 1 0 110 2H5a1 1 0 01-1-1zm0 4a1 1 0 011-1h7a1 1 0 110 2H5a1 1 0 01-1-1zM2 4a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2zm0 4a1 1 0 110-2 1 1 0 010 2z" })
	});
}

//#endregion
//#region src/icons/type-number.tsx
function SvgTypeNumber(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M4.462 0c-.595 0-1.078.482-1.078 1.078v2.306H1.078a1.078 1.078 0 100 2.155h2.306v2.922H1.078a1.078 1.078 0 100 2.155h2.306v2.306a1.078 1.078 0 002.155 0v-2.306H8.46v2.306a1.078 1.078 0 002.156 0v-2.306h2.306a1.078 1.078 0 100-2.155h-2.306V5.539h2.306a1.078 1.078 0 100-2.155h-2.306V1.078a1.078 1.078 0 00-2.156 0v2.306H5.54V1.078C5.54.482 5.056 0 4.461 0zm1.077 8.46V5.54H8.46v2.92H5.54z" })
	});
}

//#endregion
//#region src/icons/type-person.tsx
function SvgTypePerson(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M9.625 10.847C8.912 10.289 8.121 9.926 7 9.26v-.54a3.33 3.33 0 00.538-.888c.408-.1.774-.498.774-.832 0-.482-.202-.673-.44-.829 0-.015.003-.03.003-.046 0-.711-.438-2.625-2.625-2.625-2.188 0-2.625 1.915-2.625 2.625 0 .017.003.03.003.046-.238.156-.44.347-.44.829 0 .334.366.731.774.833.146.343.326.643.538.886v.541c-1.12.665-1.912 1.028-2.625 1.587C.041 11.498 0 12.469 0 14h10.5c0-1.531-.041-2.502-.875-3.153zm3.5-3.5c-.713-.558-1.504-.921-2.625-1.587v-.54c.212-.244.392-.544.538-.888.408-.1.774-.498.774-.832 0-.482-.202-.673-.44-.829 0-.015.003-.03.003-.046C11.375 1.914 10.937 0 8.75 0 6.562 0 6.125 1.915 6.125 2.625c0 .017.003.03.003.046-.016.012-.03.025-.047.036 1.751.359 2.516 1.841 2.647 3.04.248.262.46.65.46 1.253 0 .603-.417 1.203-1.004 1.515-.057.109-.117.214-.181.315l.437.245c.64.357 1.194.666 1.724 1.081.138.108.256.224.365.343H14c0-1.53-.041-2.5-.875-3.153z" })
	});
}

//#endregion
//#region src/icons/type-person-2.tsx
function SvgTypePerson2(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M13.125 10.035c-.571-.55-2.324-1.504-3.5-2.16v-.834c.224-.322.42-.671.566-1.055.394-.242.746-.702.746-1.173 0-.458-.005-.87-.47-1.208C10.305 1.558 9.436 0 7 0S3.695 1.558 3.533 3.605c-.465.338-.47.75-.47 1.208 0 .471.352.93.746 1.173.146.384.342.733.566 1.055v.834c-1.176.656-2.929 1.61-3.5 2.16C.165 10.72 0 11.812 0 14h14c0-2.188-.164-3.281-.875-3.965z" })
	});
}

//#endregion
//#region src/icons/type-phone-number.tsx
function SvgTypePhoneNumber(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M2.207.013a.487.487 0 00-.29.02C.87.438.213 1.93.058 2.955c-.484 3.33 2.15 6.215 4.57 8.113 2.149 1.684 6.273 4.453 8.713 1.781.31-.329.678-.813.658-1.297-.058-.813-.813-1.394-1.394-1.84-.445-.329-1.375-1.239-1.956-1.22-.522.02-.851.562-1.18.891l-.582.581c-.096.097-1.336-.716-1.471-.813a9.881 9.881 0 01-1.414-1.104A9.13 9.13 0 014.86 6.732c-.097-.136-.89-1.317-.813-1.414 0 0 .677-.736.871-1.026.407-.62.717-1.104.252-1.84-.174-.27-.387-.484-.62-.716-.406-.387-.813-.794-1.278-1.123-.251-.194-.677-.542-1.065-.6z" })
	});
}

//#endregion
//#region src/icons/type-relation.tsx
function SvgTypeRelation(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M4.5 1v2h5.086L1 11.586 2.414 13 11 4.414V9.5h2V1z" })
	});
}

//#endregion
//#region src/icons/type-select.tsx
function SvgTypeSelect(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M7 13A6 6 0 107 1a6 6 0 000 12zM3.751 5.323A.2.2 0 013.909 5h6.182a.2.2 0 01.158.323L7.158 9.297a.2.2 0 01-.316 0L3.751 5.323z" })
	});
}

//#endregion
//#region src/icons/type-status.tsx
function SvgTypeStatus(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 16 16",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M8.75488 1.02344C8.75488 0.613281 8.41309 0.264648 8.00293 0.264648C7.59277 0.264648 7.25098 0.613281 7.25098 1.02344V3.11523C7.25098 3.51855 7.59277 3.86719 8.00293 3.86719C8.41309 3.86719 8.75488 3.51855 8.75488 3.11523V1.02344ZM3.91504 5.0293C4.20215 5.31641 4.69434 5.32324 4.97461 5.03613C5.26855 4.74902 5.26855 4.25684 4.98145 3.96973L3.53906 2.52051C3.25195 2.2334 2.7666 2.21973 2.47949 2.50684C2.19238 2.79395 2.18555 3.28613 2.47266 3.57324L3.91504 5.0293ZM10.9629 4.01758C10.6826 4.30469 10.6826 4.79688 10.9697 5.08398C11.2568 5.37109 11.749 5.36426 12.0361 5.07715L13.4854 3.62793C13.7725 3.34082 13.7725 2.84863 13.4785 2.55469C13.1982 2.27441 12.7061 2.27441 12.4189 2.56152L10.9629 4.01758ZM15.0234 8.78906C15.4336 8.78906 15.7822 8.44727 15.7822 8.03711C15.7822 7.62695 15.4336 7.28516 15.0234 7.28516H12.9385C12.5283 7.28516 12.1797 7.62695 12.1797 8.03711C12.1797 8.44727 12.5283 8.78906 12.9385 8.78906H15.0234ZM0.975586 7.28516C0.56543 7.28516 0.223633 7.62695 0.223633 8.03711C0.223633 8.44727 0.56543 8.78906 0.975586 8.78906H3.07422C3.48438 8.78906 3.83301 8.44727 3.83301 8.03711C3.83301 7.62695 3.48438 7.28516 3.07422 7.28516H0.975586ZM12.0361 10.9902C11.749 10.71 11.2568 10.71 10.9629 10.9971C10.6826 11.2842 10.6826 11.7764 10.9697 12.0635L12.4258 13.5127C12.7129 13.7998 13.2051 13.793 13.4922 13.5059C13.7793 13.2256 13.7725 12.7266 13.4854 12.4395L12.0361 10.9902ZM2.52051 12.4395C2.22656 12.7266 2.22656 13.2188 2.50684 13.5059C2.79395 13.793 3.28613 13.7998 3.57324 13.5127L5.02246 12.0703C5.31641 11.7832 5.31641 11.291 5.03613 11.0039C4.74902 10.7168 4.25684 10.71 3.96973 10.9971L2.52051 12.4395ZM8.75488 12.9658C8.75488 12.5557 8.41309 12.207 8.00293 12.207C7.59277 12.207 7.25098 12.5557 7.25098 12.9658V15.0576C7.25098 15.4609 7.59277 15.8096 8.00293 15.8096C8.41309 15.8096 8.75488 15.4609 8.75488 15.0576V12.9658Z" })
	});
}

//#endregion
//#region src/icons/type-text.tsx
function SvgTypeText(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M7 4.568a.5.5 0 00-.5-.5h-6a.5.5 0 00-.5.5v1.046a.5.5 0 00.5.5h6a.5.5 0 00.5-.5V4.568zM.5 1a.5.5 0 00-.5.5v1.045a.5.5 0 00.5.5h12a.5.5 0 00.5-.5V1.5a.5.5 0 00-.5-.5H.5zM0 8.682a.5.5 0 00.5.5h11a.5.5 0 00.5-.5V7.636a.5.5 0 00-.5-.5H.5a.5.5 0 00-.5.5v1.046zm0 3.068a.5.5 0 00.5.5h9a.5.5 0 00.5-.5v-1.045a.5.5 0 00-.5-.5h-9a.5.5 0 00-.5.5v1.045z" })
	});
}

//#endregion
//#region src/icons/type-timestamp.tsx
function SvgTypeTimestamp(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M6.986 14c-1.79 0-3.582-.69-4.944-2.068-2.723-2.72-2.723-7.172 0-9.892 2.725-2.72 7.182-2.72 9.906 0A6.972 6.972 0 0114 6.996c0 1.88-.728 3.633-2.052 4.955A7.058 7.058 0 016.986 14zm3.285-6.99v1.645H5.526v-5.47h1.841v3.63h2.904v.194zm1.89-.014c0-1.379-.542-2.67-1.522-3.648-2.006-2.005-5.287-2.007-7.297-.009l-.009.009a5.168 5.168 0 000 7.295c2.01 2.007 5.297 2.007 7.306 0a5.119 5.119 0 001.521-3.647z" })
	});
}

//#endregion
//#region src/icons/type-title.tsx
function SvgTypeTitle(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M7.74 8.697a.81.81 0 01.073.308.894.894 0 01-.9.888.867.867 0 01-.825-.592l-.333-.961H2.058l-.333.961a.882.882 0 01-.838.592A.884.884 0 010 9.005c0-.11.025-.222.062-.308l2.403-6.211c.222-.58.776-.986 1.442-.986.653 0 1.22.407 1.442.986l2.39 6.211zM2.6 6.824h2.613L3.907 3.102 2.6 6.824zm8.8-3.118c1.355 0 2.6.542 2.6 2.255V9.08a.8.8 0 01-.789.814.797.797 0 01-.788-.703c-.395.468-1.097.764-1.874.764-.949 0-2.07-.64-2.07-1.972 0-1.392 1.121-1.897 2.07-1.897.789 0 1.491.246 1.886.727v-.826c0-.604-.518-.998-1.306-.998-.469 0-.888.123-1.32.394a.64.64 0 01-.307.086.602.602 0 01-.592-.604c0-.221.123-.419.284-.517a3.963 3.963 0 012.206-.641zm-.222 5.188c.505 0 .998-.172 1.257-.517v-.74c-.259-.345-.752-.517-1.257-.517-.616 0-1.122.332-1.122.9 0 .554.506.874 1.122.874zM.656 11.125h12.688a.656.656 0 110 1.313H.656a.656.656 0 110-1.313z" })
	});
}

//#endregion
//#region src/icons/type-url.tsx
function SvgTypeUrl(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M3.733 3.867h3.734c1.03 0 1.866.837 1.866 1.866 0 1.03-.837 1.867-1.866 1.867h-.934a.934.934 0 000 1.867h.934a3.734 3.734 0 000-7.467H3.733A3.73 3.73 0 001.89 8.977a4.637 4.637 0 01.314-2.18 1.854 1.854 0 01-.336-1.064c0-1.03.837-1.866 1.866-1.866zm8.377 1.422a4.6 4.6 0 01-.316 2.176c.212.303.34.67.34 1.068 0 1.03-.838 1.867-1.867 1.867H6.533a1.869 1.869 0 01-1.866-1.867c0-1.03.837-1.866 1.866-1.866h.934a.934.934 0 000-1.867h-.934a3.733 3.733 0 000 7.467h3.734a3.73 3.73 0 001.843-6.978z" })
	});
}

//#endregion
//#region src/icons/property-icon.tsx
const iconMap = {
	title: SvgTypeTitle,
	text: SvgTypeText,
	number: SvgTypeNumber,
	select: SvgTypeSelect,
	status: SvgTypeStatus,
	multi_select: SvgTypeMultiSelect,
	date: SvgTypeDate,
	person: SvgTypePerson,
	file: SvgTypeFile,
	checkbox: SvgTypeCheckbox,
	url: SvgTypeUrl,
	email: SvgTypeEmail,
	phone_number: SvgTypePhoneNumber,
	formula: SvgTypeFormula,
	relation: SvgTypeRelation,
	created_time: SvgTypeTimestamp,
	last_edited_time: SvgTypeTimestamp,
	created_by: SvgTypePerson2,
	last_edited_by: SvgTypePerson2,
	auto_increment_id: SvgTypeAutoIncrementId
};
function PropertyIcon({ type, ...rest }) {
	const icon = iconMap[type];
	if (!icon) return null;
	return icon(rest);
}

//#endregion
//#region src/third-party/collection-column-title.tsx
function CollectionColumnTitle({ schema }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "notion-collection-column-title",
		children: [/* @__PURE__ */ jsx(PropertyIcon, {
			className: "notion-collection-column-title-icon",
			type: schema.type
		}), /* @__PURE__ */ jsx("div", {
			className: "notion-collection-column-title-body",
			children: schema.name
		})]
	});
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/formatDistance.js
const formatDistanceLocale = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
};
const formatDistance = (token, count, options) => {
	let result;
	const tokenValue = formatDistanceLocale[token];
	if (typeof tokenValue === "string") result = tokenValue;
	else if (count === 1) result = tokenValue.one;
	else result = tokenValue.other.replace("{{count}}", count.toString());
	if (options === null || options === void 0 ? void 0 : options.addSuffix) {
		if (options.comparison && options.comparison > 0) return "in " + result;
		else return result + " ago";
	}
	return result;
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function buildFormatLongFn(args) {
	return (options = {}) => {
		const width = options.width ? String(options.width) : args.defaultWidth;
		return args.formats[width] || args.formats[args.defaultWidth];
	};
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/formatLong.js
const dateFormats = {
	full: "EEEE, MMMM do, y",
	long: "MMMM do, y",
	medium: "MMM d, y",
	short: "MM/dd/yyyy"
};
const timeFormats = {
	full: "h:mm:ss a zzzz",
	long: "h:mm:ss a z",
	medium: "h:mm:ss a",
	short: "h:mm a"
};
const dateTimeFormats = {
	full: "{{date}} 'at' {{time}}",
	long: "{{date}} 'at' {{time}}",
	medium: "{{date}}, {{time}}",
	short: "{{date}}, {{time}}"
};
const formatLong = {
	date: buildFormatLongFn({
		formats: dateFormats,
		defaultWidth: "full"
	}),
	time: buildFormatLongFn({
		formats: timeFormats,
		defaultWidth: "full"
	}),
	dateTime: buildFormatLongFn({
		formats: dateTimeFormats,
		defaultWidth: "full"
	})
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/formatRelative.js
const formatRelativeLocale = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
};
const formatRelative = (token, _date, _baseDate, _options) => formatRelativeLocale[token];

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildLocalizeFn.js
/**
* The localize function argument callback which allows to convert raw value to
* the actual type.
*
* @param value - The value to convert
*
* @returns The converted value
*/
/**
* The map of localized values for each width.
*/
/**
* The index type of the locale unit value. It types conversion of units of
* values that don't start at 0 (i.e. quarters).
*/
/**
* Converts the unit value to the tuple of values.
*/
/**
* The tuple of localized era values. The first element represents BC,
* the second element represents AD.
*/
/**
* The tuple of localized quarter values. The first element represents Q1.
*/
/**
* The tuple of localized day values. The first element represents Sunday.
*/
/**
* The tuple of localized month values. The first element represents January.
*/
function buildLocalizeFn(args) {
	return (value, options) => {
		const context = (options === null || options === void 0 ? void 0 : options.context) ? String(options.context) : "standalone";
		let valuesArray;
		if (context === "formatting" && args.formattingValues) {
			const defaultWidth = args.defaultFormattingWidth || args.defaultWidth;
			const width = (options === null || options === void 0 ? void 0 : options.width) ? String(options.width) : defaultWidth;
			valuesArray = args.formattingValues[width] || args.formattingValues[defaultWidth];
		} else {
			const defaultWidth = args.defaultWidth;
			const width = (options === null || options === void 0 ? void 0 : options.width) ? String(options.width) : args.defaultWidth;
			valuesArray = args.values[width] || args.values[defaultWidth];
		}
		const index = args.argumentCallback ? args.argumentCallback(value) : value;
		return valuesArray[index];
	};
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/localize.js
const eraValues = {
	narrow: ["B", "A"],
	abbreviated: ["BC", "AD"],
	wide: ["Before Christ", "Anno Domini"]
};
const quarterValues = {
	narrow: [
		"1",
		"2",
		"3",
		"4"
	],
	abbreviated: [
		"Q1",
		"Q2",
		"Q3",
		"Q4"
	],
	wide: [
		"1st quarter",
		"2nd quarter",
		"3rd quarter",
		"4th quarter"
	]
};
const monthValues = {
	narrow: [
		"J",
		"F",
		"M",
		"A",
		"M",
		"J",
		"J",
		"A",
		"S",
		"O",
		"N",
		"D"
	],
	abbreviated: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	],
	wide: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	]
};
const dayValues = {
	narrow: [
		"S",
		"M",
		"T",
		"W",
		"T",
		"F",
		"S"
	],
	short: [
		"Su",
		"Mo",
		"Tu",
		"We",
		"Th",
		"Fr",
		"Sa"
	],
	abbreviated: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	wide: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	]
};
const dayPeriodValues = {
	narrow: {
		am: "a",
		pm: "p",
		midnight: "mi",
		noon: "n",
		morning: "morning",
		afternoon: "afternoon",
		evening: "evening",
		night: "night"
	},
	abbreviated: {
		am: "AM",
		pm: "PM",
		midnight: "midnight",
		noon: "noon",
		morning: "morning",
		afternoon: "afternoon",
		evening: "evening",
		night: "night"
	},
	wide: {
		am: "a.m.",
		pm: "p.m.",
		midnight: "midnight",
		noon: "noon",
		morning: "morning",
		afternoon: "afternoon",
		evening: "evening",
		night: "night"
	}
};
const formattingDayPeriodValues = {
	narrow: {
		am: "a",
		pm: "p",
		midnight: "mi",
		noon: "n",
		morning: "in the morning",
		afternoon: "in the afternoon",
		evening: "in the evening",
		night: "at night"
	},
	abbreviated: {
		am: "AM",
		pm: "PM",
		midnight: "midnight",
		noon: "noon",
		morning: "in the morning",
		afternoon: "in the afternoon",
		evening: "in the evening",
		night: "at night"
	},
	wide: {
		am: "a.m.",
		pm: "p.m.",
		midnight: "midnight",
		noon: "noon",
		morning: "in the morning",
		afternoon: "in the afternoon",
		evening: "in the evening",
		night: "at night"
	}
};
const ordinalNumber = (dirtyNumber, _options) => {
	const number = Number(dirtyNumber);
	const rem100 = number % 100;
	if (rem100 > 20 || rem100 < 10) switch (rem100 % 10) {
		case 1: return number + "st";
		case 2: return number + "nd";
		case 3: return number + "rd";
	}
	return number + "th";
};
const localize = {
	ordinalNumber,
	era: buildLocalizeFn({
		values: eraValues,
		defaultWidth: "wide"
	}),
	quarter: buildLocalizeFn({
		values: quarterValues,
		defaultWidth: "wide",
		argumentCallback: (quarter) => quarter - 1
	}),
	month: buildLocalizeFn({
		values: monthValues,
		defaultWidth: "wide"
	}),
	day: buildLocalizeFn({
		values: dayValues,
		defaultWidth: "wide"
	}),
	dayPeriod: buildLocalizeFn({
		values: dayPeriodValues,
		defaultWidth: "wide",
		formattingValues: formattingDayPeriodValues,
		defaultFormattingWidth: "wide"
	})
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildMatchFn.js
function buildMatchFn(args) {
	return (string, options = {}) => {
		const width = options.width;
		const matchPattern = width && args.matchPatterns[width] || args.matchPatterns[args.defaultMatchWidth];
		const matchResult = string.match(matchPattern);
		if (!matchResult) return null;
		const matchedString = matchResult[0];
		const parsePatterns = width && args.parsePatterns[width] || args.parsePatterns[args.defaultParseWidth];
		const key = Array.isArray(parsePatterns) ? findIndex(parsePatterns, (pattern) => pattern.test(matchedString)) : findKey(parsePatterns, (pattern) => pattern.test(matchedString));
		let value;
		value = args.valueCallback ? args.valueCallback(key) : key;
		value = options.valueCallback ? options.valueCallback(value) : value;
		const rest = string.slice(matchedString.length);
		return {
			value,
			rest
		};
	};
}
function findKey(object, predicate) {
	for (const key in object) if (Object.prototype.hasOwnProperty.call(object, key) && predicate(object[key])) return key;
}
function findIndex(array, predicate) {
	for (let key = 0; key < array.length; key++) if (predicate(array[key])) return key;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function buildMatchPatternFn(args) {
	return (string, options = {}) => {
		const matchResult = string.match(args.matchPattern);
		if (!matchResult) return null;
		const matchedString = matchResult[0];
		const parseResult = string.match(args.parsePattern);
		if (!parseResult) return null;
		let value = args.valueCallback ? args.valueCallback(parseResult[0]) : parseResult[0];
		value = options.valueCallback ? options.valueCallback(value) : value;
		const rest = string.slice(matchedString.length);
		return {
			value,
			rest
		};
	};
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US/_lib/match.js
const matchOrdinalNumberPattern = /^(\d+)(th|st|nd|rd)?/i;
const parseOrdinalNumberPattern = /\d+/i;
const matchEraPatterns = {
	narrow: /^(b|a)/i,
	abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
	wide: /^(before christ|before common era|anno domini|common era)/i
};
const parseEraPatterns = { any: [/^b/i, /^(a|c)/i] };
const matchQuarterPatterns = {
	narrow: /^[1234]/i,
	abbreviated: /^q[1234]/i,
	wide: /^[1234](th|st|nd|rd)? quarter/i
};
const parseQuarterPatterns = { any: [
	/1/i,
	/2/i,
	/3/i,
	/4/i
] };
const matchMonthPatterns = {
	narrow: /^[jfmasond]/i,
	abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
	wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
};
const parseMonthPatterns = {
	narrow: [
		/^j/i,
		/^f/i,
		/^m/i,
		/^a/i,
		/^m/i,
		/^j/i,
		/^j/i,
		/^a/i,
		/^s/i,
		/^o/i,
		/^n/i,
		/^d/i
	],
	any: [
		/^ja/i,
		/^f/i,
		/^mar/i,
		/^ap/i,
		/^may/i,
		/^jun/i,
		/^jul/i,
		/^au/i,
		/^s/i,
		/^o/i,
		/^n/i,
		/^d/i
	]
};
const matchDayPatterns = {
	narrow: /^[smtwf]/i,
	short: /^(su|mo|tu|we|th|fr|sa)/i,
	abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
	wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
};
const parseDayPatterns = {
	narrow: [
		/^s/i,
		/^m/i,
		/^t/i,
		/^w/i,
		/^t/i,
		/^f/i,
		/^s/i
	],
	any: [
		/^su/i,
		/^m/i,
		/^tu/i,
		/^w/i,
		/^th/i,
		/^f/i,
		/^sa/i
	]
};
const matchDayPeriodPatterns = {
	narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
	any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
};
const parseDayPeriodPatterns = { any: {
	am: /^a/i,
	pm: /^p/i,
	midnight: /^mi/i,
	noon: /^no/i,
	morning: /morning/i,
	afternoon: /afternoon/i,
	evening: /evening/i,
	night: /night/i
} };
const match = {
	ordinalNumber: buildMatchPatternFn({
		matchPattern: matchOrdinalNumberPattern,
		parsePattern: parseOrdinalNumberPattern,
		valueCallback: (value) => parseInt(value, 10)
	}),
	era: buildMatchFn({
		matchPatterns: matchEraPatterns,
		defaultMatchWidth: "wide",
		parsePatterns: parseEraPatterns,
		defaultParseWidth: "any"
	}),
	quarter: buildMatchFn({
		matchPatterns: matchQuarterPatterns,
		defaultMatchWidth: "wide",
		parsePatterns: parseQuarterPatterns,
		defaultParseWidth: "any",
		valueCallback: (index) => index + 1
	}),
	month: buildMatchFn({
		matchPatterns: matchMonthPatterns,
		defaultMatchWidth: "wide",
		parsePatterns: parseMonthPatterns,
		defaultParseWidth: "any"
	}),
	day: buildMatchFn({
		matchPatterns: matchDayPatterns,
		defaultMatchWidth: "wide",
		parsePatterns: parseDayPatterns,
		defaultParseWidth: "any"
	}),
	dayPeriod: buildMatchFn({
		matchPatterns: matchDayPeriodPatterns,
		defaultMatchWidth: "any",
		parsePatterns: parseDayPeriodPatterns,
		defaultParseWidth: "any"
	})
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/locale/en-US.js
/**
* @category Locales
* @summary English locale (United States).
* @language English
* @iso-639-2 eng
* @author Sasha Koss [@kossnocorp](https://github.com/kossnocorp)
* @author Lesha Koss [@leshakoss](https://github.com/leshakoss)
*/
const enUS = {
	code: "en-US",
	formatDistance,
	formatLong,
	formatRelative,
	localize,
	match,
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/defaultOptions.js
let defaultOptions = {};
function getDefaultOptions() {
	return defaultOptions;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constants.js
/**
* @constant
* @name daysInYear
* @summary Days in 1 year.
*
* @description
* How many days in a year.
*
* One years equals 365.2425 days according to the formula:
*
* > Leap year occurs every 4 years, except for years that are divisible by 100 and not divisible by 400.
* > 1 mean year = (365+1/4-1/100+1/400) days = 365.2425 days
*/
const daysInYear = 365.2425;
/**
* @constant
* @name maxTime
* @summary Maximum allowed time.
*
* @example
* import { maxTime } from "./constants/date-fns/constants";
*
* const isValid = 8640000000000001 <= maxTime;
* //=> false
*
* new Date(8640000000000001);
* //=> Invalid Date
*/
const maxTime = Math.pow(10, 8) * 24 * 60 * 60 * 1e3;
/**
* @constant
* @name minTime
* @summary Minimum allowed time.
*
* @example
* import { minTime } from "./constants/date-fns/constants";
*
* const isValid = -8640000000000001 >= minTime;
* //=> false
*
* new Date(-8640000000000001)
* //=> Invalid Date
*/
const minTime = -maxTime;
/**
* @constant
* @name millisecondsInWeek
* @summary Milliseconds in 1 week.
*/
const millisecondsInWeek = 6048e5;
/**
* @constant
* @name millisecondsInDay
* @summary Milliseconds in 1 day.
*/
const millisecondsInDay = 864e5;
/**
* @constant
* @name millisecondsInMinute
* @summary Milliseconds in 1 minute
*/
const millisecondsInMinute = 6e4;
/**
* @constant
* @name millisecondsInHour
* @summary Milliseconds in 1 hour
*/
const millisecondsInHour = 36e5;
/**
* @constant
* @name secondsInHour
* @summary Seconds in 1 hour.
*/
const secondsInHour = 3600;
/**
* @constant
* @name secondsInDay
* @summary Seconds in 1 day.
*/
const secondsInDay = secondsInHour * 24;
/**
* @constant
* @name secondsInWeek
* @summary Seconds in 1 week.
*/
const secondsInWeek = secondsInDay * 7;
/**
* @constant
* @name secondsInYear
* @summary Seconds in 1 year.
*/
const secondsInYear = secondsInDay * daysInYear;
/**
* @constant
* @name secondsInMonth
* @summary Seconds in 1 month
*/
const secondsInMonth = secondsInYear / 12;
/**
* @constant
* @name secondsInQuarter
* @summary Seconds in 1 quarter.
*/
const secondsInQuarter = secondsInMonth * 3;
/**
* @constant
* @name constructFromSymbol
* @summary Symbol enabling Date extensions to inherit properties from the reference date.
*
* The symbol is used to enable the `constructFrom` function to construct a date
* using a reference date and a value. It allows to transfer extra properties
* from the reference date to the new date. It's useful for extensions like
* [`TZDate`](https://github.com/date-fns/tz) that accept a time zone as
* a constructor argument.
*/
const constructFromSymbol = Symbol.for("constructDateFrom");

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/constructFrom.js
/**
* @name constructFrom
* @category Generic Helpers
* @summary Constructs a date using the reference date and the value
*
* @description
* The function constructs a new date using the constructor from the reference
* date and the given value. It helps to build generic functions that accept
* date extensions.
*
* It defaults to `Date` if the passed reference date is a number or a string.
*
* Starting from v3.7.0, it allows to construct a date using `[Symbol.for("constructDateFrom")]`
* enabling to transfer extra properties from the reference date to the new date.
* It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
* that accept a time zone as a constructor argument.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
*
* @param date - The reference date to take constructor from
* @param value - The value to create the date
*
* @returns Date initialized using the given date and value
*
* @example
* import { constructFrom } from "./constructFrom/date-fns";
*
* // A function that clones a date preserving the original type
* function cloneDate<DateType extends Date>(date: DateType): DateType {
*   return constructFrom(
*     date, // Use constructor from the given date
*     date.getTime() // Use the date value to create a new date
*   );
* }
*/
function constructFrom(date, value) {
	if (typeof date === "function") return date(value);
	if (date && typeof date === "object" && constructFromSymbol in date) return date[constructFromSymbol](value);
	if (date instanceof Date) return new date.constructor(value);
	return new Date(value);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/toDate.js
/**
* @name toDate
* @category Common Helpers
* @summary Convert the given argument to an instance of Date.
*
* @description
* Convert the given argument to an instance of Date.
*
* If the argument is an instance of Date, the function returns its clone.
*
* If the argument is a number, it is treated as a timestamp.
*
* If the argument is none of the above, the function returns Invalid Date.
*
* Starting from v3.7.0, it clones a date using `[Symbol.for("constructDateFrom")]`
* enabling to transfer extra properties from the reference date to the new date.
* It's useful for extensions like [`TZDate`](https://github.com/date-fns/tz)
* that accept a time zone as a constructor argument.
*
* **Note**: *all* Date arguments passed to any *date-fns* function is processed by `toDate`.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param argument - The value to convert
*
* @returns The parsed date in the local time zone
*
* @example
* // Clone the date:
* const result = toDate(new Date(2014, 1, 11, 11, 30, 30))
* //=> Tue Feb 11 2014 11:30:30
*
* @example
* // Convert the timestamp to date:
* const result = toDate(1392098430000)
* //=> Tue Feb 11 2014 11:30:30
*/
function toDate(argument, context) {
	return constructFrom(context || argument, argument);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
/**
* Google Chrome as of 67.0.3396.87 introduced timezones with offset that includes seconds.
* They usually appear for dates that denote time before the timezones were introduced
* (e.g. for 'Europe/Prague' timezone the offset is GMT+00:57:44 before 1 October 1891
* and GMT+01:00:00 after that date)
*
* Date#getTimezoneOffset returns the offset in minutes and would return 57 for the example above,
* which would lead to incorrect calculations.
*
* This function returns the timezone offset in milliseconds that takes seconds in account.
*/
function getTimezoneOffsetInMilliseconds(date) {
	const _date = toDate(date);
	const utcDate = new Date(Date.UTC(_date.getFullYear(), _date.getMonth(), _date.getDate(), _date.getHours(), _date.getMinutes(), _date.getSeconds(), _date.getMilliseconds()));
	utcDate.setUTCFullYear(_date.getFullYear());
	return +date - +utcDate;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeDates.js
function normalizeDates(context, ...dates) {
	const normalize = constructFrom.bind(null, context || dates.find((date) => typeof date === "object"));
	return dates.map(normalize);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfDay.js
/**
* The {@link startOfDay} function options.
*/
/**
* @name startOfDay
* @category Day Helpers
* @summary Return the start of a day for the given date.
*
* @description
* Return the start of a day for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - The options
*
* @returns The start of a day
*
* @example
* // The start of a day for 2 September 2014 11:55:00:
* const result = startOfDay(new Date(2014, 8, 2, 11, 55, 0))
* //=> Tue Sep 02 2014 00:00:00
*/
function startOfDay(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	_date.setHours(0, 0, 0, 0);
	return _date;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarDays.js
/**
* The {@link differenceInCalendarDays} function options.
*/
/**
* @name differenceInCalendarDays
* @category Day Helpers
* @summary Get the number of calendar days between the given dates.
*
* @description
* Get the number of calendar days between the given dates. This means that the times are removed
* from the dates and then the difference in days is calculated.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - The options object
*
* @returns The number of calendar days
*
* @example
* // How many calendar days are between
* // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
* const result = differenceInCalendarDays(
*   new Date(2012, 6, 2, 0, 0),
*   new Date(2011, 6, 2, 23, 0)
* )
* //=> 366
* // How many calendar days are between
* // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
* const result = differenceInCalendarDays(
*   new Date(2011, 6, 3, 0, 1),
*   new Date(2011, 6, 2, 23, 59)
* )
* //=> 1
*/
function differenceInCalendarDays(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	const laterStartOfDay = startOfDay(laterDate_);
	const earlierStartOfDay = startOfDay(earlierDate_);
	const laterTimestamp = +laterStartOfDay - getTimezoneOffsetInMilliseconds(laterStartOfDay);
	const earlierTimestamp = +earlierStartOfDay - getTimezoneOffsetInMilliseconds(earlierStartOfDay);
	return Math.round((laterTimestamp - earlierTimestamp) / millisecondsInDay);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfYear.js
/**
* The {@link startOfYear} function options.
*/
/**
* @name startOfYear
* @category Year Helpers
* @summary Return the start of a year for the given date.
*
* @description
* Return the start of a year for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - The options
*
* @returns The start of a year
*
* @example
* // The start of a year for 2 September 2014 11:55:00:
* const result = startOfYear(new Date(2014, 8, 2, 11, 55, 00))
* //=> Wed Jan 01 2014 00:00:00
*/
function startOfYear(date, options) {
	const date_ = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	date_.setFullYear(date_.getFullYear(), 0, 1);
	date_.setHours(0, 0, 0, 0);
	return date_;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDayOfYear.js
/**
* The {@link getDayOfYear} function options.
*/
/**
* @name getDayOfYear
* @category Day Helpers
* @summary Get the day of the year of the given date.
*
* @description
* Get the day of the year of the given date.
*
* @param date - The given date
* @param options - The options
*
* @returns The day of year
*
* @example
* // Which day of the year is 2 July 2014?
* const result = getDayOfYear(new Date(2014, 6, 2))
* //=> 183
*/
function getDayOfYear(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	return differenceInCalendarDays(_date, startOfYear(_date)) + 1;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeek.js
/**
* The {@link startOfWeek} function options.
*/
/**
* @name startOfWeek
* @category Week Helpers
* @summary Return the start of a week for the given date.
*
* @description
* Return the start of a week for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The start of a week
*
* @example
* // The start of a week for 2 September 2014 11:55:00:
* const result = startOfWeek(new Date(2014, 8, 2, 11, 55, 0))
* //=> Sun Aug 31 2014 00:00:00
*
* @example
* // If the week starts on Monday, the start of the week for 2 September 2014 11:55:00:
* const result = startOfWeek(new Date(2014, 8, 2, 11, 55, 0), { weekStartsOn: 1 })
* //=> Mon Sep 01 2014 00:00:00
*/
function startOfWeek(date, options) {
	var _ref, _ref2, _ref3, _options$weekStartsOn, _options$locale, _defaultOptions$local;
	const defaultOptions = getDefaultOptions();
	const weekStartsOn = (_ref = (_ref2 = (_ref3 = (_options$weekStartsOn = options === null || options === void 0 ? void 0 : options.weekStartsOn) !== null && _options$weekStartsOn !== void 0 ? _options$weekStartsOn : options === null || options === void 0 || (_options$locale = options.locale) === null || _options$locale === void 0 || (_options$locale = _options$locale.options) === null || _options$locale === void 0 ? void 0 : _options$locale.weekStartsOn) !== null && _ref3 !== void 0 ? _ref3 : defaultOptions.weekStartsOn) !== null && _ref2 !== void 0 ? _ref2 : (_defaultOptions$local = defaultOptions.locale) === null || _defaultOptions$local === void 0 || (_defaultOptions$local = _defaultOptions$local.options) === null || _defaultOptions$local === void 0 ? void 0 : _defaultOptions$local.weekStartsOn) !== null && _ref !== void 0 ? _ref : 0;
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const day = _date.getDay();
	const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
	_date.setDate(_date.getDate() - diff);
	_date.setHours(0, 0, 0, 0);
	return _date;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeek.js
/**
* The {@link startOfISOWeek} function options.
*/
/**
* @name startOfISOWeek
* @category ISO Week Helpers
* @summary Return the start of an ISO week for the given date.
*
* @description
* Return the start of an ISO week for the given date.
* The result will be in the local timezone.
*
* ISO week-numbering year: http://en.wikipedia.org/wiki/ISO_week_date
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The start of an ISO week
*
* @example
* // The start of an ISO week for 2 September 2014 11:55:00:
* const result = startOfISOWeek(new Date(2014, 8, 2, 11, 55, 0))
* //=> Mon Sep 01 2014 00:00:00
*/
function startOfISOWeek(date, options) {
	return startOfWeek(date, {
		...options,
		weekStartsOn: 1
	});
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeekYear.js
/**
* The {@link getISOWeekYear} function options.
*/
/**
* @name getISOWeekYear
* @category ISO Week-Numbering Year Helpers
* @summary Get the ISO week-numbering year of the given date.
*
* @description
* Get the ISO week-numbering year of the given date,
* which always starts 3 days before the year's first Thursday.
*
* ISO week-numbering year: http://en.wikipedia.org/wiki/ISO_week_date
*
* @param date - The given date
*
* @returns The ISO week-numbering year
*
* @example
* // Which ISO-week numbering year is 2 January 2005?
* const result = getISOWeekYear(new Date(2005, 0, 2))
* //=> 2004
*/
function getISOWeekYear(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const year = _date.getFullYear();
	const fourthOfJanuaryOfNextYear = constructFrom(_date, 0);
	fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
	fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
	const startOfNextYear = startOfISOWeek(fourthOfJanuaryOfNextYear);
	const fourthOfJanuaryOfThisYear = constructFrom(_date, 0);
	fourthOfJanuaryOfThisYear.setFullYear(year, 0, 4);
	fourthOfJanuaryOfThisYear.setHours(0, 0, 0, 0);
	const startOfThisYear = startOfISOWeek(fourthOfJanuaryOfThisYear);
	if (_date.getTime() >= startOfNextYear.getTime()) return year + 1;
	else if (_date.getTime() >= startOfThisYear.getTime()) return year;
	else return year - 1;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfISOWeekYear.js
/**
* The {@link startOfISOWeekYear} function options.
*/
/**
* @name startOfISOWeekYear
* @category ISO Week-Numbering Year Helpers
* @summary Return the start of an ISO week-numbering year for the given date.
*
* @description
* Return the start of an ISO week-numbering year,
* which always starts 3 days before the year's first Thursday.
* The result will be in the local timezone.
*
* ISO week-numbering year: http://en.wikipedia.org/wiki/ISO_week_date
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The start of an ISO week-numbering year
*
* @example
* // The start of an ISO week-numbering year for 2 July 2005:
* const result = startOfISOWeekYear(new Date(2005, 6, 2))
* //=> Mon Jan 03 2005 00:00:00
*/
function startOfISOWeekYear(date, options) {
	const year = getISOWeekYear(date, options);
	const fourthOfJanuary = constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, 0);
	fourthOfJanuary.setFullYear(year, 0, 4);
	fourthOfJanuary.setHours(0, 0, 0, 0);
	return startOfISOWeek(fourthOfJanuary);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getISOWeek.js
/**
* The {@link getISOWeek} function options.
*/
/**
* @name getISOWeek
* @category ISO Week Helpers
* @summary Get the ISO week of the given date.
*
* @description
* Get the ISO week of the given date.
*
* ISO week-numbering year: http://en.wikipedia.org/wiki/ISO_week_date
*
* @param date - The given date
* @param options - The options
*
* @returns The ISO week
*
* @example
* // Which week of the ISO-week numbering year is 2 January 2005?
* const result = getISOWeek(new Date(2005, 0, 2))
* //=> 53
*/
function getISOWeek(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
	return Math.round(diff / millisecondsInWeek) + 1;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeekYear.js
/**
* The {@link getWeekYear} function options.
*/
/**
* @name getWeekYear
* @category Week-Numbering Year Helpers
* @summary Get the local week-numbering year of the given date.
*
* @description
* Get the local week-numbering year of the given date.
* The exact calculation depends on the values of
* `options.weekStartsOn` (which is the index of the first day of the week)
* and `options.firstWeekContainsDate` (which is the day of January, which is always in
* the first week of the week-numbering year)
*
* Week numbering: https://en.wikipedia.org/wiki/Week#The_ISO_week_date_system
*
* @param date - The given date
* @param options - An object with options.
*
* @returns The local week-numbering year
*
* @example
* // Which week numbering year is 26 December 2004 with the default settings?
* const result = getWeekYear(new Date(2004, 11, 26))
* //=> 2005
*
* @example
* // Which week numbering year is 26 December 2004 if week starts on Saturday?
* const result = getWeekYear(new Date(2004, 11, 26), { weekStartsOn: 6 })
* //=> 2004
*
* @example
* // Which week numbering year is 26 December 2004 if the first week contains 4 January?
* const result = getWeekYear(new Date(2004, 11, 26), { firstWeekContainsDate: 4 })
* //=> 2004
*/
function getWeekYear(date, options) {
	var _ref, _ref2, _ref3, _options$firstWeekCon, _options$locale, _defaultOptions$local;
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const year = _date.getFullYear();
	const defaultOptions = getDefaultOptions();
	const firstWeekContainsDate = (_ref = (_ref2 = (_ref3 = (_options$firstWeekCon = options === null || options === void 0 ? void 0 : options.firstWeekContainsDate) !== null && _options$firstWeekCon !== void 0 ? _options$firstWeekCon : options === null || options === void 0 || (_options$locale = options.locale) === null || _options$locale === void 0 || (_options$locale = _options$locale.options) === null || _options$locale === void 0 ? void 0 : _options$locale.firstWeekContainsDate) !== null && _ref3 !== void 0 ? _ref3 : defaultOptions.firstWeekContainsDate) !== null && _ref2 !== void 0 ? _ref2 : (_defaultOptions$local = defaultOptions.locale) === null || _defaultOptions$local === void 0 || (_defaultOptions$local = _defaultOptions$local.options) === null || _defaultOptions$local === void 0 ? void 0 : _defaultOptions$local.firstWeekContainsDate) !== null && _ref !== void 0 ? _ref : 1;
	const firstWeekOfNextYear = constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, 0);
	firstWeekOfNextYear.setFullYear(year + 1, 0, firstWeekContainsDate);
	firstWeekOfNextYear.setHours(0, 0, 0, 0);
	const startOfNextYear = startOfWeek(firstWeekOfNextYear, options);
	const firstWeekOfThisYear = constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, 0);
	firstWeekOfThisYear.setFullYear(year, 0, firstWeekContainsDate);
	firstWeekOfThisYear.setHours(0, 0, 0, 0);
	const startOfThisYear = startOfWeek(firstWeekOfThisYear, options);
	if (+_date >= +startOfNextYear) return year + 1;
	else if (+_date >= +startOfThisYear) return year;
	else return year - 1;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/startOfWeekYear.js
/**
* The {@link startOfWeekYear} function options.
*/
/**
* @name startOfWeekYear
* @category Week-Numbering Year Helpers
* @summary Return the start of a local week-numbering year for the given date.
*
* @description
* Return the start of a local week-numbering year.
* The exact calculation depends on the values of
* `options.weekStartsOn` (which is the index of the first day of the week)
* and `options.firstWeekContainsDate` (which is the day of January, which is always in
* the first week of the week-numbering year)
*
* Week numbering: https://en.wikipedia.org/wiki/Week#The_ISO_week_date_system
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The start of a week-numbering year
*
* @example
* // The start of an a week-numbering year for 2 July 2005 with default settings:
* const result = startOfWeekYear(new Date(2005, 6, 2))
* //=> Sun Dec 26 2004 00:00:00
*
* @example
* // The start of a week-numbering year for 2 July 2005
* // if Monday is the first day of week
* // and 4 January is always in the first week of the year:
* const result = startOfWeekYear(new Date(2005, 6, 2), {
*   weekStartsOn: 1,
*   firstWeekContainsDate: 4
* })
* //=> Mon Jan 03 2005 00:00:00
*/
function startOfWeekYear(date, options) {
	var _ref, _ref2, _ref3, _options$firstWeekCon, _options$locale, _defaultOptions$local;
	const defaultOptions = getDefaultOptions();
	const firstWeekContainsDate = (_ref = (_ref2 = (_ref3 = (_options$firstWeekCon = options === null || options === void 0 ? void 0 : options.firstWeekContainsDate) !== null && _options$firstWeekCon !== void 0 ? _options$firstWeekCon : options === null || options === void 0 || (_options$locale = options.locale) === null || _options$locale === void 0 || (_options$locale = _options$locale.options) === null || _options$locale === void 0 ? void 0 : _options$locale.firstWeekContainsDate) !== null && _ref3 !== void 0 ? _ref3 : defaultOptions.firstWeekContainsDate) !== null && _ref2 !== void 0 ? _ref2 : (_defaultOptions$local = defaultOptions.locale) === null || _defaultOptions$local === void 0 || (_defaultOptions$local = _defaultOptions$local.options) === null || _defaultOptions$local === void 0 ? void 0 : _defaultOptions$local.firstWeekContainsDate) !== null && _ref !== void 0 ? _ref : 1;
	const year = getWeekYear(date, options);
	const firstWeek = constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, 0);
	firstWeek.setFullYear(year, 0, firstWeekContainsDate);
	firstWeek.setHours(0, 0, 0, 0);
	return startOfWeek(firstWeek, options);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getWeek.js
/**
* The {@link getWeek} function options.
*/
/**
* @name getWeek
* @category Week Helpers
* @summary Get the local week index of the given date.
*
* @description
* Get the local week index of the given date.
* The exact calculation depends on the values of
* `options.weekStartsOn` (which is the index of the first day of the week)
* and `options.firstWeekContainsDate` (which is the day of January, which is always in
* the first week of the week-numbering year)
*
* Week numbering: https://en.wikipedia.org/wiki/Week#The_ISO_week_date_system
*
* @param date - The given date
* @param options - An object with options
*
* @returns The week
*
* @example
* // Which week of the local week numbering year is 2 January 2005 with default options?
* const result = getWeek(new Date(2005, 0, 2))
* //=> 2
*
* @example
* // Which week of the local week numbering year is 2 January 2005,
* // if Monday is the first day of the week,
* // and the first week of the year always contains 4 January?
* const result = getWeek(new Date(2005, 0, 2), {
*   weekStartsOn: 1,
*   firstWeekContainsDate: 4
* })
* //=> 53
*/
function getWeek(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const diff = +startOfWeek(_date, options) - +startOfWeekYear(_date, options);
	return Math.round(diff / millisecondsInWeek) + 1;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/addLeadingZeros.js
function addLeadingZeros(number, targetLength) {
	return (number < 0 ? "-" : "") + Math.abs(number).toString().padStart(targetLength, "0");
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/format/lightFormatters.js
const lightFormatters = {
	y(date, token) {
		const signedYear = date.getFullYear();
		const year = signedYear > 0 ? signedYear : 1 - signedYear;
		return addLeadingZeros(token === "yy" ? year % 100 : year, token.length);
	},
	M(date, token) {
		const month = date.getMonth();
		return token === "M" ? String(month + 1) : addLeadingZeros(month + 1, 2);
	},
	d(date, token) {
		return addLeadingZeros(date.getDate(), token.length);
	},
	a(date, token) {
		const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
		switch (token) {
			case "a":
			case "aa": return dayPeriodEnumValue.toUpperCase();
			case "aaa": return dayPeriodEnumValue;
			case "aaaaa": return dayPeriodEnumValue[0];
			default: return dayPeriodEnumValue === "am" ? "a.m." : "p.m.";
		}
	},
	h(date, token) {
		return addLeadingZeros(date.getHours() % 12 || 12, token.length);
	},
	H(date, token) {
		return addLeadingZeros(date.getHours(), token.length);
	},
	m(date, token) {
		return addLeadingZeros(date.getMinutes(), token.length);
	},
	s(date, token) {
		return addLeadingZeros(date.getSeconds(), token.length);
	},
	S(date, token) {
		const numberOfDigits = token.length;
		const milliseconds = date.getMilliseconds();
		const fractionalSeconds = Math.trunc(milliseconds * Math.pow(10, numberOfDigits - 3));
		return addLeadingZeros(fractionalSeconds, token.length);
	}
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/format/formatters.js
const dayPeriodEnum = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
};
const formatters = {
	G: function(date, token, localize) {
		const era = date.getFullYear() > 0 ? 1 : 0;
		switch (token) {
			case "G":
			case "GG":
			case "GGG": return localize.era(era, { width: "abbreviated" });
			case "GGGGG": return localize.era(era, { width: "narrow" });
			default: return localize.era(era, { width: "wide" });
		}
	},
	y: function(date, token, localize) {
		if (token === "yo") {
			const signedYear = date.getFullYear();
			const year = signedYear > 0 ? signedYear : 1 - signedYear;
			return localize.ordinalNumber(year, { unit: "year" });
		}
		return lightFormatters.y(date, token);
	},
	Y: function(date, token, localize, options) {
		const signedWeekYear = getWeekYear(date, options);
		const weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear;
		if (token === "YY") {
			const twoDigitYear = weekYear % 100;
			return addLeadingZeros(twoDigitYear, 2);
		}
		if (token === "Yo") return localize.ordinalNumber(weekYear, { unit: "year" });
		return addLeadingZeros(weekYear, token.length);
	},
	R: function(date, token) {
		const isoWeekYear = getISOWeekYear(date);
		return addLeadingZeros(isoWeekYear, token.length);
	},
	u: function(date, token) {
		const year = date.getFullYear();
		return addLeadingZeros(year, token.length);
	},
	Q: function(date, token, localize) {
		const quarter = Math.ceil((date.getMonth() + 1) / 3);
		switch (token) {
			case "Q": return String(quarter);
			case "QQ": return addLeadingZeros(quarter, 2);
			case "Qo": return localize.ordinalNumber(quarter, { unit: "quarter" });
			case "QQQ": return localize.quarter(quarter, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return localize.quarter(quarter, {
				width: "narrow",
				context: "formatting"
			});
			default: return localize.quarter(quarter, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(date, token, localize) {
		const quarter = Math.ceil((date.getMonth() + 1) / 3);
		switch (token) {
			case "q": return String(quarter);
			case "qq": return addLeadingZeros(quarter, 2);
			case "qo": return localize.ordinalNumber(quarter, { unit: "quarter" });
			case "qqq": return localize.quarter(quarter, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return localize.quarter(quarter, {
				width: "narrow",
				context: "standalone"
			});
			default: return localize.quarter(quarter, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(date, token, localize) {
		const month = date.getMonth();
		switch (token) {
			case "M":
			case "MM": return lightFormatters.M(date, token);
			case "Mo": return localize.ordinalNumber(month + 1, { unit: "month" });
			case "MMM": return localize.month(month, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return localize.month(month, {
				width: "narrow",
				context: "formatting"
			});
			default: return localize.month(month, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(date, token, localize) {
		const month = date.getMonth();
		switch (token) {
			case "L": return String(month + 1);
			case "LL": return addLeadingZeros(month + 1, 2);
			case "Lo": return localize.ordinalNumber(month + 1, { unit: "month" });
			case "LLL": return localize.month(month, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return localize.month(month, {
				width: "narrow",
				context: "standalone"
			});
			default: return localize.month(month, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(date, token, localize, options) {
		const week = getWeek(date, options);
		if (token === "wo") return localize.ordinalNumber(week, { unit: "week" });
		return addLeadingZeros(week, token.length);
	},
	I: function(date, token, localize) {
		const isoWeek = getISOWeek(date);
		if (token === "Io") return localize.ordinalNumber(isoWeek, { unit: "week" });
		return addLeadingZeros(isoWeek, token.length);
	},
	d: function(date, token, localize) {
		if (token === "do") return localize.ordinalNumber(date.getDate(), { unit: "date" });
		return lightFormatters.d(date, token);
	},
	D: function(date, token, localize) {
		const dayOfYear = getDayOfYear(date);
		if (token === "Do") return localize.ordinalNumber(dayOfYear, { unit: "dayOfYear" });
		return addLeadingZeros(dayOfYear, token.length);
	},
	E: function(date, token, localize) {
		const dayOfWeek = date.getDay();
		switch (token) {
			case "E":
			case "EE":
			case "EEE": return localize.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return localize.day(dayOfWeek, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return localize.day(dayOfWeek, {
				width: "short",
				context: "formatting"
			});
			default: return localize.day(dayOfWeek, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(date, token, localize, options) {
		const dayOfWeek = date.getDay();
		const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
		switch (token) {
			case "e": return String(localDayOfWeek);
			case "ee": return addLeadingZeros(localDayOfWeek, 2);
			case "eo": return localize.ordinalNumber(localDayOfWeek, { unit: "day" });
			case "eee": return localize.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return localize.day(dayOfWeek, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return localize.day(dayOfWeek, {
				width: "short",
				context: "formatting"
			});
			default: return localize.day(dayOfWeek, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(date, token, localize, options) {
		const dayOfWeek = date.getDay();
		const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
		switch (token) {
			case "c": return String(localDayOfWeek);
			case "cc": return addLeadingZeros(localDayOfWeek, token.length);
			case "co": return localize.ordinalNumber(localDayOfWeek, { unit: "day" });
			case "ccc": return localize.day(dayOfWeek, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return localize.day(dayOfWeek, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return localize.day(dayOfWeek, {
				width: "short",
				context: "standalone"
			});
			default: return localize.day(dayOfWeek, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(date, token, localize) {
		const dayOfWeek = date.getDay();
		const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
		switch (token) {
			case "i": return String(isoDayOfWeek);
			case "ii": return addLeadingZeros(isoDayOfWeek, token.length);
			case "io": return localize.ordinalNumber(isoDayOfWeek, { unit: "day" });
			case "iii": return localize.day(dayOfWeek, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return localize.day(dayOfWeek, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return localize.day(dayOfWeek, {
				width: "short",
				context: "formatting"
			});
			default: return localize.day(dayOfWeek, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(date, token, localize) {
		const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
		switch (token) {
			case "a":
			case "aa": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting"
			});
			default: return localize.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(date, token, localize) {
		const hours = date.getHours();
		let dayPeriodEnumValue;
		if (hours === 12) dayPeriodEnumValue = dayPeriodEnum.noon;
		else if (hours === 0) dayPeriodEnumValue = dayPeriodEnum.midnight;
		else dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
		switch (token) {
			case "b":
			case "bb": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting"
			});
			default: return localize.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(date, token, localize) {
		const hours = date.getHours();
		let dayPeriodEnumValue;
		if (hours >= 17) dayPeriodEnumValue = dayPeriodEnum.evening;
		else if (hours >= 12) dayPeriodEnumValue = dayPeriodEnum.afternoon;
		else if (hours >= 4) dayPeriodEnumValue = dayPeriodEnum.morning;
		else dayPeriodEnumValue = dayPeriodEnum.night;
		switch (token) {
			case "B":
			case "BB":
			case "BBB": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return localize.dayPeriod(dayPeriodEnumValue, {
				width: "narrow",
				context: "formatting"
			});
			default: return localize.dayPeriod(dayPeriodEnumValue, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(date, token, localize) {
		if (token === "ho") {
			let hours = date.getHours() % 12;
			if (hours === 0) hours = 12;
			return localize.ordinalNumber(hours, { unit: "hour" });
		}
		return lightFormatters.h(date, token);
	},
	H: function(date, token, localize) {
		if (token === "Ho") return localize.ordinalNumber(date.getHours(), { unit: "hour" });
		return lightFormatters.H(date, token);
	},
	K: function(date, token, localize) {
		const hours = date.getHours() % 12;
		if (token === "Ko") return localize.ordinalNumber(hours, { unit: "hour" });
		return addLeadingZeros(hours, token.length);
	},
	k: function(date, token, localize) {
		let hours = date.getHours();
		if (hours === 0) hours = 24;
		if (token === "ko") return localize.ordinalNumber(hours, { unit: "hour" });
		return addLeadingZeros(hours, token.length);
	},
	m: function(date, token, localize) {
		if (token === "mo") return localize.ordinalNumber(date.getMinutes(), { unit: "minute" });
		return lightFormatters.m(date, token);
	},
	s: function(date, token, localize) {
		if (token === "so") return localize.ordinalNumber(date.getSeconds(), { unit: "second" });
		return lightFormatters.s(date, token);
	},
	S: function(date, token) {
		return lightFormatters.S(date, token);
	},
	X: function(date, token, _localize) {
		const timezoneOffset = date.getTimezoneOffset();
		if (timezoneOffset === 0) return "Z";
		switch (token) {
			case "X": return formatTimezoneWithOptionalMinutes(timezoneOffset);
			case "XXXX":
			case "XX": return formatTimezone(timezoneOffset);
			default: return formatTimezone(timezoneOffset, ":");
		}
	},
	x: function(date, token, _localize) {
		const timezoneOffset = date.getTimezoneOffset();
		switch (token) {
			case "x": return formatTimezoneWithOptionalMinutes(timezoneOffset);
			case "xxxx":
			case "xx": return formatTimezone(timezoneOffset);
			default: return formatTimezone(timezoneOffset, ":");
		}
	},
	O: function(date, token, _localize) {
		const timezoneOffset = date.getTimezoneOffset();
		switch (token) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + formatTimezoneShort(timezoneOffset, ":");
			default: return "GMT" + formatTimezone(timezoneOffset, ":");
		}
	},
	z: function(date, token, _localize) {
		const timezoneOffset = date.getTimezoneOffset();
		switch (token) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + formatTimezoneShort(timezoneOffset, ":");
			default: return "GMT" + formatTimezone(timezoneOffset, ":");
		}
	},
	t: function(date, token, _localize) {
		const timestamp = Math.trunc(+date / 1e3);
		return addLeadingZeros(timestamp, token.length);
	},
	T: function(date, token, _localize) {
		return addLeadingZeros(+date, token.length);
	}
};
function formatTimezoneShort(offset, delimiter = "") {
	const sign = offset > 0 ? "-" : "+";
	const absOffset = Math.abs(offset);
	const hours = Math.trunc(absOffset / 60);
	const minutes = absOffset % 60;
	if (minutes === 0) return sign + String(hours);
	return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
}
function formatTimezoneWithOptionalMinutes(offset, delimiter) {
	if (offset % 60 === 0) return (offset > 0 ? "-" : "+") + addLeadingZeros(Math.abs(offset) / 60, 2);
	return formatTimezone(offset, delimiter);
}
function formatTimezone(offset, delimiter = "") {
	const sign = offset > 0 ? "-" : "+";
	const absOffset = Math.abs(offset);
	const hours = addLeadingZeros(Math.trunc(absOffset / 60), 2);
	const minutes = addLeadingZeros(absOffset % 60, 2);
	return sign + hours + delimiter + minutes;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/format/longFormatters.js
const dateLongFormatter = (pattern, formatLong) => {
	switch (pattern) {
		case "P": return formatLong.date({ width: "short" });
		case "PP": return formatLong.date({ width: "medium" });
		case "PPP": return formatLong.date({ width: "long" });
		default: return formatLong.date({ width: "full" });
	}
};
const timeLongFormatter = (pattern, formatLong) => {
	switch (pattern) {
		case "p": return formatLong.time({ width: "short" });
		case "pp": return formatLong.time({ width: "medium" });
		case "ppp": return formatLong.time({ width: "long" });
		default: return formatLong.time({ width: "full" });
	}
};
const dateTimeLongFormatter = (pattern, formatLong) => {
	const matchResult = pattern.match(/(P+)(p+)?/) || [];
	const datePattern = matchResult[1];
	const timePattern = matchResult[2];
	if (!timePattern) return dateLongFormatter(pattern, formatLong);
	let dateTimeFormat;
	switch (datePattern) {
		case "P":
			dateTimeFormat = formatLong.dateTime({ width: "short" });
			break;
		case "PP":
			dateTimeFormat = formatLong.dateTime({ width: "medium" });
			break;
		case "PPP":
			dateTimeFormat = formatLong.dateTime({ width: "long" });
			break;
		default: dateTimeFormat = formatLong.dateTime({ width: "full" });
	}
	return dateTimeFormat.replace("{{date}}", dateLongFormatter(datePattern, formatLong)).replace("{{time}}", timeLongFormatter(timePattern, formatLong));
};
const longFormatters = {
	p: timeLongFormatter,
	P: dateTimeLongFormatter
};

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/protectedTokens.js
const dayOfYearTokenRE = /^D+$/;
const weekYearTokenRE = /^Y+$/;
const throwTokens = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function isProtectedDayOfYearToken(token) {
	return dayOfYearTokenRE.test(token);
}
function isProtectedWeekYearToken(token) {
	return weekYearTokenRE.test(token);
}
function warnOrThrowProtectedError(token, format, input) {
	const _message = message(token, format, input);
	console.warn(_message);
	if (throwTokens.includes(token)) throw new RangeError(_message);
}
function message(token, format, input) {
	const subject = token[0] === "Y" ? "years" : "days of the month";
	return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isDate.js
/**
* @name isDate
* @category Common Helpers
* @summary Is the given value a date?
*
* @description
* Returns true if the given value is an instance of Date. The function works for dates transferred across iframes.
*
* @param value - The value to check
*
* @returns True if the given value is a date
*
* @example
* // For a valid date:
* const result = isDate(new Date())
* //=> true
*
* @example
* // For an invalid date:
* const result = isDate(new Date(NaN))
* //=> true
*
* @example
* // For some value:
* const result = isDate('2014-02-31')
* //=> false
*
* @example
* // For an object:
* const result = isDate({})
* //=> false
*/
function isDate(value) {
	return value instanceof Date || typeof value === "object" && Object.prototype.toString.call(value) === "[object Date]";
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isValid.js
/**
* @name isValid
* @category Common Helpers
* @summary Is the given date valid?
*
* @description
* Returns false if argument is Invalid Date and true otherwise.
* Argument is converted to Date using `toDate`. See [toDate](https://date-fns.org/docs/toDate)
* Invalid Date is a Date, whose time value is NaN.
*
* Time value of Date: http://es5.github.io/#x15.9.1.1
*
* @param date - The date to check
*
* @returns The date is valid
*
* @example
* // For the valid date:
* const result = isValid(new Date(2014, 1, 31))
* //=> true
*
* @example
* // For the value, convertible into a date:
* const result = isValid(1393804800000)
* //=> true
*
* @example
* // For the invalid date:
* const result = isValid(new Date(''))
* //=> false
*/
function isValid(date) {
	return !(!isDate(date) && typeof date !== "number" || isNaN(+toDate(date)));
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/format.js
const formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g;
const longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
const escapedStringRegExp = /^'([^]*?)'?$/;
const doubleQuoteRegExp = /''/g;
const unescapedLatinCharacterRegExp = /[a-zA-Z]/;
/**
* The {@link format} function options.
*/
/**
* @name format
* @alias formatDate
* @category Common Helpers
* @summary Format the date.
*
* @description
* Return the formatted date string in the given format. The result may vary by locale.
*
* > ⚠️ Please note that the `format` tokens differ from Moment.js and other libraries.
* > See: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
*
* The characters wrapped between two single quotes characters (') are escaped.
* Two single quotes in a row, whether inside or outside a quoted sequence, represent a 'real' single quote.
* (see the last example)
*
* Format of the string is based on Unicode Technical Standard #35:
* https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table
* with a few additions (see note 7 below the table).
*
* Accepted patterns:
* | Unit                            | Pattern | Result examples                   | Notes |
* |---------------------------------|---------|-----------------------------------|-------|
* | Era                             | G..GGG  | AD, BC                            |       |
* |                                 | GGGG    | Anno Domini, Before Christ        | 2     |
* |                                 | GGGGG   | A, B                              |       |
* | Calendar year                   | y       | 44, 1, 1900, 2017                 | 5     |
* |                                 | yo      | 44th, 1st, 0th, 17th              | 5,7   |
* |                                 | yy      | 44, 01, 00, 17                    | 5     |
* |                                 | yyy     | 044, 001, 1900, 2017              | 5     |
* |                                 | yyyy    | 0044, 0001, 1900, 2017            | 5     |
* |                                 | yyyyy   | ...                               | 3,5   |
* | Local week-numbering year       | Y       | 44, 1, 1900, 2017                 | 5     |
* |                                 | Yo      | 44th, 1st, 1900th, 2017th         | 5,7   |
* |                                 | YY      | 44, 01, 00, 17                    | 5,8   |
* |                                 | YYY     | 044, 001, 1900, 2017              | 5     |
* |                                 | YYYY    | 0044, 0001, 1900, 2017            | 5,8   |
* |                                 | YYYYY   | ...                               | 3,5   |
* | ISO week-numbering year         | R       | -43, 0, 1, 1900, 2017             | 5,7   |
* |                                 | RR      | -43, 00, 01, 1900, 2017           | 5,7   |
* |                                 | RRR     | -043, 000, 001, 1900, 2017        | 5,7   |
* |                                 | RRRR    | -0043, 0000, 0001, 1900, 2017     | 5,7   |
* |                                 | RRRRR   | ...                               | 3,5,7 |
* | Extended year                   | u       | -43, 0, 1, 1900, 2017             | 5     |
* |                                 | uu      | -43, 01, 1900, 2017               | 5     |
* |                                 | uuu     | -043, 001, 1900, 2017             | 5     |
* |                                 | uuuu    | -0043, 0001, 1900, 2017           | 5     |
* |                                 | uuuuu   | ...                               | 3,5   |
* | Quarter (formatting)            | Q       | 1, 2, 3, 4                        |       |
* |                                 | Qo      | 1st, 2nd, 3rd, 4th                | 7     |
* |                                 | QQ      | 01, 02, 03, 04                    |       |
* |                                 | QQQ     | Q1, Q2, Q3, Q4                    |       |
* |                                 | QQQQ    | 1st quarter, 2nd quarter, ...     | 2     |
* |                                 | QQQQQ   | 1, 2, 3, 4                        | 4     |
* | Quarter (stand-alone)           | q       | 1, 2, 3, 4                        |       |
* |                                 | qo      | 1st, 2nd, 3rd, 4th                | 7     |
* |                                 | qq      | 01, 02, 03, 04                    |       |
* |                                 | qqq     | Q1, Q2, Q3, Q4                    |       |
* |                                 | qqqq    | 1st quarter, 2nd quarter, ...     | 2     |
* |                                 | qqqqq   | 1, 2, 3, 4                        | 4     |
* | Month (formatting)              | M       | 1, 2, ..., 12                     |       |
* |                                 | Mo      | 1st, 2nd, ..., 12th               | 7     |
* |                                 | MM      | 01, 02, ..., 12                   |       |
* |                                 | MMM     | Jan, Feb, ..., Dec                |       |
* |                                 | MMMM    | January, February, ..., December  | 2     |
* |                                 | MMMMM   | J, F, ..., D                      |       |
* | Month (stand-alone)             | L       | 1, 2, ..., 12                     |       |
* |                                 | Lo      | 1st, 2nd, ..., 12th               | 7     |
* |                                 | LL      | 01, 02, ..., 12                   |       |
* |                                 | LLL     | Jan, Feb, ..., Dec                |       |
* |                                 | LLLL    | January, February, ..., December  | 2     |
* |                                 | LLLLL   | J, F, ..., D                      |       |
* | Local week of year              | w       | 1, 2, ..., 53                     |       |
* |                                 | wo      | 1st, 2nd, ..., 53th               | 7     |
* |                                 | ww      | 01, 02, ..., 53                   |       |
* | ISO week of year                | I       | 1, 2, ..., 53                     | 7     |
* |                                 | Io      | 1st, 2nd, ..., 53th               | 7     |
* |                                 | II      | 01, 02, ..., 53                   | 7     |
* | Day of month                    | d       | 1, 2, ..., 31                     |       |
* |                                 | do      | 1st, 2nd, ..., 31st               | 7     |
* |                                 | dd      | 01, 02, ..., 31                   |       |
* | Day of year                     | D       | 1, 2, ..., 365, 366               | 9     |
* |                                 | Do      | 1st, 2nd, ..., 365th, 366th       | 7     |
* |                                 | DD      | 01, 02, ..., 365, 366             | 9     |
* |                                 | DDD     | 001, 002, ..., 365, 366           |       |
* |                                 | DDDD    | ...                               | 3     |
* | Day of week (formatting)        | E..EEE  | Mon, Tue, Wed, ..., Sun           |       |
* |                                 | EEEE    | Monday, Tuesday, ..., Sunday      | 2     |
* |                                 | EEEEE   | M, T, W, T, F, S, S               |       |
* |                                 | EEEEEE  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
* | ISO day of week (formatting)    | i       | 1, 2, 3, ..., 7                   | 7     |
* |                                 | io      | 1st, 2nd, ..., 7th                | 7     |
* |                                 | ii      | 01, 02, ..., 07                   | 7     |
* |                                 | iii     | Mon, Tue, Wed, ..., Sun           | 7     |
* |                                 | iiii    | Monday, Tuesday, ..., Sunday      | 2,7   |
* |                                 | iiiii   | M, T, W, T, F, S, S               | 7     |
* |                                 | iiiiii  | Mo, Tu, We, Th, Fr, Sa, Su        | 7     |
* | Local day of week (formatting)  | e       | 2, 3, 4, ..., 1                   |       |
* |                                 | eo      | 2nd, 3rd, ..., 1st                | 7     |
* |                                 | ee      | 02, 03, ..., 01                   |       |
* |                                 | eee     | Mon, Tue, Wed, ..., Sun           |       |
* |                                 | eeee    | Monday, Tuesday, ..., Sunday      | 2     |
* |                                 | eeeee   | M, T, W, T, F, S, S               |       |
* |                                 | eeeeee  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
* | Local day of week (stand-alone) | c       | 2, 3, 4, ..., 1                   |       |
* |                                 | co      | 2nd, 3rd, ..., 1st                | 7     |
* |                                 | cc      | 02, 03, ..., 01                   |       |
* |                                 | ccc     | Mon, Tue, Wed, ..., Sun           |       |
* |                                 | cccc    | Monday, Tuesday, ..., Sunday      | 2     |
* |                                 | ccccc   | M, T, W, T, F, S, S               |       |
* |                                 | cccccc  | Mo, Tu, We, Th, Fr, Sa, Su        |       |
* | AM, PM                          | a..aa   | AM, PM                            |       |
* |                                 | aaa     | am, pm                            |       |
* |                                 | aaaa    | a.m., p.m.                        | 2     |
* |                                 | aaaaa   | a, p                              |       |
* | AM, PM, noon, midnight          | b..bb   | AM, PM, noon, midnight            |       |
* |                                 | bbb     | am, pm, noon, midnight            |       |
* |                                 | bbbb    | a.m., p.m., noon, midnight        | 2     |
* |                                 | bbbbb   | a, p, n, mi                       |       |
* | Flexible day period             | B..BBB  | at night, in the morning, ...     |       |
* |                                 | BBBB    | at night, in the morning, ...     | 2     |
* |                                 | BBBBB   | at night, in the morning, ...     |       |
* | Hour [1-12]                     | h       | 1, 2, ..., 11, 12                 |       |
* |                                 | ho      | 1st, 2nd, ..., 11th, 12th         | 7     |
* |                                 | hh      | 01, 02, ..., 11, 12               |       |
* | Hour [0-23]                     | H       | 0, 1, 2, ..., 23                  |       |
* |                                 | Ho      | 0th, 1st, 2nd, ..., 23rd          | 7     |
* |                                 | HH      | 00, 01, 02, ..., 23               |       |
* | Hour [0-11]                     | K       | 1, 2, ..., 11, 0                  |       |
* |                                 | Ko      | 1st, 2nd, ..., 11th, 0th          | 7     |
* |                                 | KK      | 01, 02, ..., 11, 00               |       |
* | Hour [1-24]                     | k       | 24, 1, 2, ..., 23                 |       |
* |                                 | ko      | 24th, 1st, 2nd, ..., 23rd         | 7     |
* |                                 | kk      | 24, 01, 02, ..., 23               |       |
* | Minute                          | m       | 0, 1, ..., 59                     |       |
* |                                 | mo      | 0th, 1st, ..., 59th               | 7     |
* |                                 | mm      | 00, 01, ..., 59                   |       |
* | Second                          | s       | 0, 1, ..., 59                     |       |
* |                                 | so      | 0th, 1st, ..., 59th               | 7     |
* |                                 | ss      | 00, 01, ..., 59                   |       |
* | Fraction of second              | S       | 0, 1, ..., 9                      |       |
* |                                 | SS      | 00, 01, ..., 99                   |       |
* |                                 | SSS     | 000, 001, ..., 999                |       |
* |                                 | SSSS    | ...                               | 3     |
* | Timezone (ISO-8601 w/ Z)        | X       | -08, +0530, Z                     |       |
* |                                 | XX      | -0800, +0530, Z                   |       |
* |                                 | XXX     | -08:00, +05:30, Z                 |       |
* |                                 | XXXX    | -0800, +0530, Z, +123456          | 2     |
* |                                 | XXXXX   | -08:00, +05:30, Z, +12:34:56      |       |
* | Timezone (ISO-8601 w/o Z)       | x       | -08, +0530, +00                   |       |
* |                                 | xx      | -0800, +0530, +0000               |       |
* |                                 | xxx     | -08:00, +05:30, +00:00            | 2     |
* |                                 | xxxx    | -0800, +0530, +0000, +123456      |       |
* |                                 | xxxxx   | -08:00, +05:30, +00:00, +12:34:56 |       |
* | Timezone (GMT)                  | O...OOO | GMT-8, GMT+5:30, GMT+0            |       |
* |                                 | OOOO    | GMT-08:00, GMT+05:30, GMT+00:00   | 2     |
* | Timezone (specific non-locat.)  | z...zzz | GMT-8, GMT+5:30, GMT+0            | 6     |
* |                                 | zzzz    | GMT-08:00, GMT+05:30, GMT+00:00   | 2,6   |
* | Seconds timestamp               | t       | 512969520                         | 7     |
* |                                 | tt      | ...                               | 3,7   |
* | Milliseconds timestamp          | T       | 512969520900                      | 7     |
* |                                 | TT      | ...                               | 3,7   |
* | Long localized date             | P       | 04/29/1453                        | 7     |
* |                                 | PP      | Apr 29, 1453                      | 7     |
* |                                 | PPP     | April 29th, 1453                  | 7     |
* |                                 | PPPP    | Friday, April 29th, 1453          | 2,7   |
* | Long localized time             | p       | 12:00 AM                          | 7     |
* |                                 | pp      | 12:00:00 AM                       | 7     |
* |                                 | ppp     | 12:00:00 AM GMT+2                 | 7     |
* |                                 | pppp    | 12:00:00 AM GMT+02:00             | 2,7   |
* | Combination of date and time    | Pp      | 04/29/1453, 12:00 AM              | 7     |
* |                                 | PPpp    | Apr 29, 1453, 12:00:00 AM         | 7     |
* |                                 | PPPppp  | April 29th, 1453 at ...           | 7     |
* |                                 | PPPPpppp| Friday, April 29th, 1453 at ...   | 2,7   |
* Notes:
* 1. "Formatting" units (e.g. formatting quarter) in the default en-US locale
*    are the same as "stand-alone" units, but are different in some languages.
*    "Formatting" units are declined according to the rules of the language
*    in the context of a date. "Stand-alone" units are always nominative singular:
*
*    `format(new Date(2017, 10, 6), 'do LLLL', {locale: cs}) //=> '6. listopad'`
*
*    `format(new Date(2017, 10, 6), 'do MMMM', {locale: cs}) //=> '6. listopadu'`
*
* 2. Any sequence of the identical letters is a pattern, unless it is escaped by
*    the single quote characters (see below).
*    If the sequence is longer than listed in table (e.g. `EEEEEEEEEEE`)
*    the output will be the same as default pattern for this unit, usually
*    the longest one (in case of ISO weekdays, `EEEE`). Default patterns for units
*    are marked with "2" in the last column of the table.
*
*    `format(new Date(2017, 10, 6), 'MMM') //=> 'Nov'`
*
*    `format(new Date(2017, 10, 6), 'MMMM') //=> 'November'`
*
*    `format(new Date(2017, 10, 6), 'MMMMM') //=> 'N'`
*
*    `format(new Date(2017, 10, 6), 'MMMMMM') //=> 'November'`
*
*    `format(new Date(2017, 10, 6), 'MMMMMMM') //=> 'November'`
*
* 3. Some patterns could be unlimited length (such as `yyyyyyyy`).
*    The output will be padded with zeros to match the length of the pattern.
*
*    `format(new Date(2017, 10, 6), 'yyyyyyyy') //=> '00002017'`
*
* 4. `QQQQQ` and `qqqqq` could be not strictly numerical in some locales.
*    These tokens represent the shortest form of the quarter.
*
* 5. The main difference between `y` and `u` patterns are B.C. years:
*
*    | Year | `y` | `u` |
*    |------|-----|-----|
*    | AC 1 |   1 |   1 |
*    | BC 1 |   1 |   0 |
*    | BC 2 |   2 |  -1 |
*
*    Also `yy` always returns the last two digits of a year,
*    while `uu` pads single digit years to 2 characters and returns other years unchanged:
*
*    | Year | `yy` | `uu` |
*    |------|------|------|
*    | 1    |   01 |   01 |
*    | 14   |   14 |   14 |
*    | 376  |   76 |  376 |
*    | 1453 |   53 | 1453 |
*
*    The same difference is true for local and ISO week-numbering years (`Y` and `R`),
*    except local week-numbering years are dependent on `options.weekStartsOn`
*    and `options.firstWeekContainsDate` (compare [getISOWeekYear](https://date-fns.org/docs/getISOWeekYear)
*    and [getWeekYear](https://date-fns.org/docs/getWeekYear)).
*
* 6. Specific non-location timezones are currently unavailable in `date-fns`,
*    so right now these tokens fall back to GMT timezones.
*
* 7. These patterns are not in the Unicode Technical Standard #35:
*    - `i`: ISO day of week
*    - `I`: ISO week of year
*    - `R`: ISO week-numbering year
*    - `t`: seconds timestamp
*    - `T`: milliseconds timestamp
*    - `o`: ordinal number modifier
*    - `P`: long localized date
*    - `p`: long localized time
*
* 8. `YY` and `YYYY` tokens represent week-numbering years but they are often confused with years.
*    You should enable `options.useAdditionalWeekYearTokens` to use them. See: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
*
* 9. `D` and `DD` tokens represent days of the year but they are often confused with days of the month.
*    You should enable `options.useAdditionalDayOfYearTokens` to use them. See: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
*
* @param date - The original date
* @param format - The string of tokens
* @param options - An object with options
*
* @returns The formatted date string
*
* @throws `date` must not be Invalid Date
* @throws `options.locale` must contain `localize` property
* @throws `options.locale` must contain `formatLong` property
* @throws use `yyyy` instead of `YYYY` for formatting years using [format provided] to the input [input provided]; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
* @throws use `yy` instead of `YY` for formatting years using [format provided] to the input [input provided]; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
* @throws use `d` instead of `D` for formatting days of the month using [format provided] to the input [input provided]; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
* @throws use `dd` instead of `DD` for formatting days of the month using [format provided] to the input [input provided]; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md
* @throws format string contains an unescaped latin alphabet character
*
* @example
* // Represent 11 February 2014 in middle-endian format:
* const result = format(new Date(2014, 1, 11), 'MM/dd/yyyy')
* //=> '02/11/2014'
*
* @example
* // Represent 2 July 2014 in Esperanto:
* import { eoLocale } from 'date-fns/locale/eo'
* const result = format(new Date(2014, 6, 2), "do 'de' MMMM yyyy", {
*   locale: eoLocale
* })
* //=> '2-a de julio 2014'
*
* @example
* // Escape string by single quote characters:
* const result = format(new Date(2014, 6, 2, 15), "h 'o''clock'")
* //=> "3 o'clock"
*/
function format(date, formatStr, options) {
	var _ref, _options$locale, _ref2, _ref3, _ref4, _options$firstWeekCon, _options$locale2, _defaultOptions$local, _ref5, _ref6, _ref7, _options$weekStartsOn, _options$locale3, _defaultOptions$local2;
	const defaultOptions = getDefaultOptions();
	const locale = (_ref = (_options$locale = options === null || options === void 0 ? void 0 : options.locale) !== null && _options$locale !== void 0 ? _options$locale : defaultOptions.locale) !== null && _ref !== void 0 ? _ref : enUS;
	const firstWeekContainsDate = (_ref2 = (_ref3 = (_ref4 = (_options$firstWeekCon = options === null || options === void 0 ? void 0 : options.firstWeekContainsDate) !== null && _options$firstWeekCon !== void 0 ? _options$firstWeekCon : options === null || options === void 0 || (_options$locale2 = options.locale) === null || _options$locale2 === void 0 || (_options$locale2 = _options$locale2.options) === null || _options$locale2 === void 0 ? void 0 : _options$locale2.firstWeekContainsDate) !== null && _ref4 !== void 0 ? _ref4 : defaultOptions.firstWeekContainsDate) !== null && _ref3 !== void 0 ? _ref3 : (_defaultOptions$local = defaultOptions.locale) === null || _defaultOptions$local === void 0 || (_defaultOptions$local = _defaultOptions$local.options) === null || _defaultOptions$local === void 0 ? void 0 : _defaultOptions$local.firstWeekContainsDate) !== null && _ref2 !== void 0 ? _ref2 : 1;
	const weekStartsOn = (_ref5 = (_ref6 = (_ref7 = (_options$weekStartsOn = options === null || options === void 0 ? void 0 : options.weekStartsOn) !== null && _options$weekStartsOn !== void 0 ? _options$weekStartsOn : options === null || options === void 0 || (_options$locale3 = options.locale) === null || _options$locale3 === void 0 || (_options$locale3 = _options$locale3.options) === null || _options$locale3 === void 0 ? void 0 : _options$locale3.weekStartsOn) !== null && _ref7 !== void 0 ? _ref7 : defaultOptions.weekStartsOn) !== null && _ref6 !== void 0 ? _ref6 : (_defaultOptions$local2 = defaultOptions.locale) === null || _defaultOptions$local2 === void 0 || (_defaultOptions$local2 = _defaultOptions$local2.options) === null || _defaultOptions$local2 === void 0 ? void 0 : _defaultOptions$local2.weekStartsOn) !== null && _ref5 !== void 0 ? _ref5 : 0;
	const originalDate = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	if (!isValid(originalDate)) throw new RangeError("Invalid time value");
	let parts = formatStr.match(longFormattingTokensRegExp).map((substring) => {
		const firstCharacter = substring[0];
		if (firstCharacter === "p" || firstCharacter === "P") {
			const longFormatter = longFormatters[firstCharacter];
			return longFormatter(substring, locale.formatLong);
		}
		return substring;
	}).join("").match(formattingTokensRegExp).map((substring) => {
		if (substring === "''") return {
			isToken: false,
			value: "'"
		};
		const firstCharacter = substring[0];
		if (firstCharacter === "'") return {
			isToken: false,
			value: cleanEscapedString(substring)
		};
		if (formatters[firstCharacter]) return {
			isToken: true,
			value: substring
		};
		if (firstCharacter.match(unescapedLatinCharacterRegExp)) throw new RangeError("Format string contains an unescaped latin alphabet character `" + firstCharacter + "`");
		return {
			isToken: false,
			value: substring
		};
	});
	if (locale.localize.preprocessor) parts = locale.localize.preprocessor(originalDate, parts);
	const formatterOptions = {
		firstWeekContainsDate,
		weekStartsOn,
		locale
	};
	return parts.map((part) => {
		if (!part.isToken) return part.value;
		const token = part.value;
		if (!(options === null || options === void 0 ? void 0 : options.useAdditionalWeekYearTokens) && isProtectedWeekYearToken(token) || !(options === null || options === void 0 ? void 0 : options.useAdditionalDayOfYearTokens) && isProtectedDayOfYearToken(token)) warnOrThrowProtectedError(token, formatStr, String(date));
		const formatter = formatters[token[0]];
		return formatter(originalDate, token, locale.localize, formatterOptions);
	}).join("");
}
function cleanEscapedString(input) {
	const matched = input.match(escapedStringRegExp);
	if (!matched) return input;
	return matched[1].replace(doubleQuoteRegExp, "'");
}

//#endregion
//#region ../../node_modules/.pnpm/format-number@3.0.0/node_modules/format-number/index.js
var require_format_number = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = formatter;
	module.exports.default = formatter;
	function formatter(options) {
		options = options || {};
		options.negativeType = options.negativeType || (options.negative === "R" ? "right" : "left");
		if (typeof options.negativeLeftSymbol !== "string") switch (options.negativeType) {
			case "left":
				options.negativeLeftSymbol = "-";
				break;
			case "brackets":
				options.negativeLeftSymbol = "(";
				break;
			default: options.negativeLeftSymbol = "";
		}
		if (typeof options.negativeRightSymbol !== "string") switch (options.negativeType) {
			case "right":
				options.negativeRightSymbol = "-";
				break;
			case "brackets":
				options.negativeRightSymbol = ")";
				break;
			default: options.negativeRightSymbol = "";
		}
		if (typeof options.negativeLeftOut !== "boolean") options.negativeLeftOut = options.negativeOut === false ? false : true;
		if (typeof options.negativeRightOut !== "boolean") options.negativeRightOut = options.negativeOut === false ? false : true;
		options.prefix = options.prefix || "";
		options.suffix = options.suffix || "";
		if (typeof options.integerSeparator !== "string") options.integerSeparator = typeof options.separator === "string" ? options.separator : ",";
		options.decimalsSeparator = typeof options.decimalsSeparator === "string" ? options.decimalsSeparator : "";
		options.decimal = options.decimal || ".";
		options.padLeft = options.padLeft || -1;
		options.padRight = options.padRight || -1;
		function format(number, overrideOptions) {
			overrideOptions = overrideOptions || {};
			if (number || number === 0) number = "" + number;
			else return "";
			var output = [];
			var negative = number.charAt(0) === "-";
			number = number.replace(/^\-/g, "");
			if (!options.negativeLeftOut && !overrideOptions.noUnits) output.push(options.prefix);
			if (negative) output.push(options.negativeLeftSymbol);
			if (options.negativeLeftOut && !overrideOptions.noUnits) output.push(options.prefix);
			number = number.split(".");
			if (options.round != null) round(number, options.round);
			if (options.truncate != null) number[1] = truncate(number[1], options.truncate);
			if (options.padLeft > 0) number[0] = padLeft(number[0], options.padLeft);
			if (options.padRight > 0) number[1] = padRight(number[1], options.padRight);
			if (!overrideOptions.noSeparator && number[1]) number[1] = addDecimalSeparators(number[1], options.decimalsSeparator);
			if (!overrideOptions.noSeparator && number[0]) number[0] = addIntegerSeparators(number[0], options.integerSeparator);
			output.push(number[0]);
			if (number[1]) {
				output.push(options.decimal);
				output.push(number[1]);
			}
			if (options.negativeRightOut && !overrideOptions.noUnits) output.push(options.suffix);
			if (negative) output.push(options.negativeRightSymbol);
			if (!options.negativeRightOut && !overrideOptions.noUnits) output.push(options.suffix);
			return output.join("");
		}
		format.negative = options.negative;
		format.negativeOut = options.negativeOut;
		format.negativeType = options.negativeType;
		format.negativeLeftOut = options.negativeLeftOut;
		format.negativeLeftSymbol = options.negativeLeftSymbol;
		format.negativeRightOut = options.negativeRightOut;
		format.negativeRightSymbol = options.negativeRightSymbol;
		format.prefix = options.prefix;
		format.suffix = options.suffix;
		format.separate = options.separate;
		format.integerSeparator = options.integerSeparator;
		format.decimalsSeparator = options.decimalsSeparator;
		format.decimal = options.decimal;
		format.padLeft = options.padLeft;
		format.padRight = options.padRight;
		format.truncate = options.truncate;
		format.round = options.round;
		function unformat(number, allowedSeparators) {
			allowedSeparators = allowedSeparators || [];
			if (options.allowedSeparators) options.allowedSeparators.forEach(function(s) {
				allowedSeparators.push(s);
			});
			allowedSeparators.push(options.integerSeparator);
			allowedSeparators.push(options.decimalsSeparator);
			number = number.replace(options.prefix, "");
			number = number.replace(options.suffix, "");
			var newNumber = number;
			do {
				number = newNumber;
				for (var i = 0; i < allowedSeparators.length; i++) newNumber = newNumber.replace(allowedSeparators[i], "");
			} while (newNumber != number);
			return number;
		}
		format.unformat = unformat;
		return format;
	}
	function addIntegerSeparators(x, separator) {
		x += "";
		if (!separator) return x;
		var rgx = /(\d+)(\d{3})/;
		while (rgx.test(x)) x = x.replace(rgx, "$1" + separator + "$2");
		return x;
	}
	function addDecimalSeparators(x, separator) {
		x += "";
		if (!separator) return x;
		var rgx = /(\d{3})(\d+)/;
		while (rgx.test(x)) x = x.replace(rgx, "$1" + separator + "$2");
		return x;
	}
	function padLeft(x, padding) {
		x = x + "";
		var buf = [];
		while (buf.length + x.length < padding) buf.push("0");
		return buf.join("") + x;
	}
	function padRight(x, padding) {
		if (x) x += "";
		else x = "";
		var buf = [];
		while (buf.length + x.length < padding) buf.push("0");
		return x + buf.join("");
	}
	function truncate(x, length) {
		if (x) x += "";
		if (x && x.length > length) return x.substr(0, length);
		else return x;
	}
	function round(number, places) {
		if (number[1] && places >= 0 && number[1].length > places) {
			var decim = number[1].slice(0, places);
			if (+number[1].substr(places, 1) >= 5) {
				var leadingzeros = "";
				while (decim.charAt(0) === "0") {
					leadingzeros = leadingzeros + "0";
					decim = decim.substr(1);
				}
				decim = +decim + 1 + "";
				decim = leadingzeros + decim;
				if (decim.length > places) {
					number[0] = +number[0] + +decim.charAt(0) + "";
					decim = decim.substring(1);
				}
			}
			number[1] = decim;
		}
		return number;
	}
}));

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addDays.js
var import_format_number = /* @__PURE__ */ __toESM(require_format_number(), 1);
/**
* The {@link addDays} function options.
*/
/**
* @name addDays
* @category Day Helpers
* @summary Add the specified number of days to the given date.
*
* @description
* Add the specified number of days to the given date.
*
* **You don't need date-fns\***:
*
* Temporal has a built-in `add` method on all its classes:
*
* - [`Temporal.Instant.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/add)
* - [`Temporal.PlainDate.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add)
* - [`Temporal.PlainDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/add)
* - [`Temporal.PlainTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/add)
* - [`Temporal.PlainYearMonth.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/add)
* - [`Temporal.ZonedDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)
*
* \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param amount - The amount of days to be added.
* @param options - An object with options
*
* @returns The new date with the days added
*
* @example
* // Add 10 days to 1 September 2014:
* const result = addDays(new Date(2014, 8, 1), 10)
* //=> Thu Sep 11 2014 00:00:00
*
* @example
* // Using Temporal:
* // Add 10 days to 1 September 2014:
* Temporal.PlainDate.from("2014-09-01").add({ days: 10 }).toString();
* //=> "2014-09-11"
*/
function addDays(date, amount, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	if (isNaN(amount)) return constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, NaN);
	if (!amount) return _date;
	_date.setDate(_date.getDate() + amount);
	return _date;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/addMonths.js
/**
* The {@link addMonths} function options.
*/
/**
* @name addMonths
* @category Month Helpers
* @summary Add the specified number of months to the given date.
*
* @description
* Add the specified number of months to the given date.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param amount - The amount of months to be added.
* @param options - The options object
*
* @returns The new date with the months added
*
* @example
* // Add 5 months to 1 September 2014:
* const result = addMonths(new Date(2014, 8, 1), 5)
* //=> Sun Feb 01 2015 00:00:00
*
* // Add one month to 30 January 2023:
* const result = addMonths(new Date(2023, 0, 30), 1)
* //=> Tue Feb 28 2023 00:00:00
*/
function addMonths(date, amount, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	if (isNaN(amount)) return constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, NaN);
	if (!amount) return _date;
	const dayOfMonth = _date.getDate();
	const endOfDesiredMonth = constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, _date.getTime());
	endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
	if (dayOfMonth >= endOfDesiredMonth.getDate()) return endOfDesiredMonth;
	else {
		_date.setFullYear(endOfDesiredMonth.getFullYear(), endOfDesiredMonth.getMonth(), dayOfMonth);
		return _date;
	}
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/add.js
/**
* The {@link add} function options.
*/
/**
* @name add
* @category Common Helpers
* @summary Add the specified years, months, weeks, days, hours, minutes, and seconds to the given date.
*
* @description
* Add the specified years, months, weeks, days, hours, minutes, and seconds to the given date.
*
* **You don't need date-fns\***:
*
* Temporal has a built-in `add` method on all its classes:
*
* - [`Temporal.Instant.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/Instant/add)
* - [`Temporal.PlainDate.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDate/add)
* - [`Temporal.PlainDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainDateTime/add)
* - [`Temporal.PlainTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainTime/add)
* - [`Temporal.PlainYearMonth.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/PlainYearMonth/add)
* - [`Temporal.ZonedDateTime.prototype.add()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal/ZonedDateTime/add)
*
* \* **Not really**, see: https://date-fns.org/you-dont-need-date-fns
*
* @typeParam DateType - The `Date` type the function operates on. Gets inferred from passed arguments. Allows using extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param duration - The object with years, months, weeks, days, hours, minutes, and seconds to be added.
* @param options - An object with options
*
* @returns The new date with the seconds added
*
* @example
* // Add the following duration to 1 September 2014, 10:19:50
* const result = add(new Date(2014, 8, 1, 10, 19, 50), {
*   years: 2,
*   months: 9,
*   weeks: 1,
*   days: 7,
*   hours: 5,
*   minutes: 9,
*   seconds: 30,
* })
* //=> Thu Jun 15 2017 15:29:20
*
* @example
* // Using Temporal:
* // Add the following duration to 1 September 2014, 10:19:50
* Temporal.PlainDateTime.from("2014-09-01T10:19:50")
*   .add({
*     years: 2,
*     months: 9,
*     weeks: 1,
*     days: 7,
*     hours: 5,
*     minutes: 9,
*     seconds: 30,
*   })
*   .toString();
* //=> "2017-06-15T15:29:20"
*/
function add(date, duration, options) {
	const { years = 0, months = 0, weeks = 0, days = 0, hours = 0, minutes = 0, seconds = 0 } = duration;
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const dateWithMonths = months || years ? addMonths(_date, months + years * 12) : _date;
	const dateWithDays = days || weeks ? addDays(dateWithMonths, days + weeks * 7) : dateWithMonths;
	const msToAdd = (seconds + (minutes + hours * 60) * 60) * 1e3;
	return constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, +dateWithDays + msToAdd);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDate.js
/**
* The {@link getDate} function options.
*/
/**
* @name getDate
* @category Day Helpers
* @summary Get the day of the month of the given date.
*
* @description
* Get the day of the month of the given date.
*
* @param date - The given date
* @param options - An object with options.
*
* @returns The day of month
*
* @example
* // Which day of the month is 29 February 2012?
* const result = getDate(new Date(2012, 1, 29))
* //=> 29
*/
function getDate(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getDate();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getDay.js
/**
* The {@link getDay} function options.
*/
/**
* @name getDay
* @category Weekday Helpers
* @summary Get the day of the week of the given date.
*
* @description
* Get the day of the week of the given date.
*
* @param date - The given date
* @param options - The options
*
* @returns The day of week, 0 represents Sunday
*
* @example
* // Which day of the week is 29 February 2012?
* const result = getDay(new Date(2012, 1, 29))
* //=> 3
*/
function getDay(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getDay();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getHours.js
/**
* The {@link getHours} function options.
*/
/**
* @name getHours
* @category Hour Helpers
* @summary Get the hours of the given date.
*
* @description
* Get the hours of the given date.
*
* @param date - The given date
* @param options - An object with options
*
* @returns The hours
*
* @example
* // Get the hours of 29 February 2012 11:45:00:
* const result = getHours(new Date(2012, 1, 29, 11, 45))
* //=> 11
*/
function getHours(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getHours();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMinutes.js
/**
* The {@link getMinutes} function options.
*/
/**
* @name getMinutes
* @category Minute Helpers
* @summary Get the minutes of the given date.
*
* @description
* Get the minutes of the given date.
*
* @param date - The given date
* @param options - The options
*
* @returns The minutes
*
* @example
* // Get the minutes of 29 February 2012 11:45:05:
* const result = getMinutes(new Date(2012, 1, 29, 11, 45, 5))
* //=> 45
*/
function getMinutes(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getMinutes();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getMonth.js
/**
* The {@link getMonth} function options.
*/
/**
* @name getMonth
* @category Month Helpers
* @summary Get the month of the given date.
*
* @description
* Get the month of the given date.
*
* @param date - The given date
* @param options - An object with options
*
* @returns The month index (0-11)
*
* @example
* // Which month is 29 February 2012?
* const result = getMonth(new Date(2012, 1, 29))
* //=> 1
*/
function getMonth(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getMonth();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/getYear.js
/**
* The {@link getYear} function options.
*/
/**
* @name getYear
* @category Year Helpers
* @summary Get the year of the given date.
*
* @description
* Get the year of the given date.
*
* @param date - The given date
* @param options - An object with options
*
* @returns The year
*
* @example
* // Which year is 2 July 2014?
* const result = getYear(new Date(2014, 6, 2))
* //=> 2014
*/
function getYear(date, options) {
	return toDate(date, options === null || options === void 0 ? void 0 : options.in).getFullYear();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/normalizeInterval.js
function normalizeInterval(context, interval) {
	const [start, end] = normalizeDates(context, interval.start, interval.end);
	return {
		start,
		end
	};
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInDays.js
/**
* The {@link differenceInDays} function options.
*/
/**
* @name differenceInDays
* @category Day Helpers
* @summary Get the number of full days between the given dates.
*
* @description
* Get the number of full day periods between two dates. Fractional days are
* truncated towards zero.
*
* One "full day" is the distance between a local time in one day to the same
* local time on the next or previous day. A full day can sometimes be less than
* or more than 24 hours if a daylight savings change happens between two dates.
*
* To ignore DST and only measure exact 24-hour periods, use this instead:
* `Math.trunc(differenceInHours(dateLeft, dateRight)/24)|0`.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of full days according to the local timezone
*
* @example
* // How many full days are between
* // 2 July 2011 23:00:00 and 2 July 2012 00:00:00?
* const result = differenceInDays(
*   new Date(2012, 6, 2, 0, 0),
*   new Date(2011, 6, 2, 23, 0)
* )
* //=> 365
*
* @example
* // How many full days are between
* // 2 July 2011 23:59:00 and 3 July 2011 00:01:00?
* const result = differenceInDays(
*   new Date(2011, 6, 3, 0, 1),
*   new Date(2011, 6, 2, 23, 59)
* )
* //=> 0
*
* @example
* // How many full days are between
* // 1 March 2020 0:00 and 1 June 2020 0:00 ?
* // Note: because local time is used, the
* // result will always be 92 days, even in
* // time zones where DST starts and the
* // period has only 92*24-1 hours.
* const result = differenceInDays(
*   new Date(2020, 5, 1),
*   new Date(2020, 2, 1)
* )
* //=> 92
*/
function differenceInDays(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	const sign = compareLocalAsc(laterDate_, earlierDate_);
	const difference = Math.abs(differenceInCalendarDays(laterDate_, earlierDate_));
	laterDate_.setDate(laterDate_.getDate() - sign * difference);
	const result = sign * (difference - Number(compareLocalAsc(laterDate_, earlierDate_) === -sign));
	return result === 0 ? 0 : result;
}
function compareLocalAsc(laterDate, earlierDate) {
	const diff = laterDate.getFullYear() - earlierDate.getFullYear() || laterDate.getMonth() - earlierDate.getMonth() || laterDate.getDate() - earlierDate.getDate() || laterDate.getHours() - earlierDate.getHours() || laterDate.getMinutes() - earlierDate.getMinutes() || laterDate.getSeconds() - earlierDate.getSeconds() || laterDate.getMilliseconds() - earlierDate.getMilliseconds();
	if (diff < 0) return -1;
	if (diff > 0) return 1;
	return diff;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/_lib/getRoundingMethod.js
function getRoundingMethod(method) {
	return (number) => {
		const result = (method ? Math[method] : Math.trunc)(number);
		return result === 0 ? 0 : result;
	};
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInHours.js
/**
* The {@link differenceInHours} function options.
*/
/**
* @name differenceInHours
* @category Hour Helpers
* @summary Get the number of hours between the given dates.
*
* @description
* Get the number of hours between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options.
*
* @returns The number of hours
*
* @example
* // How many hours are between 2 July 2014 06:50:00 and 2 July 2014 19:00:00?
* const result = differenceInHours(
*   new Date(2014, 6, 2, 19, 0),
*   new Date(2014, 6, 2, 6, 50)
* )
* //=> 12
*/
function differenceInHours(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	const diff = (+laterDate_ - +earlierDate_) / millisecondsInHour;
	return getRoundingMethod(options === null || options === void 0 ? void 0 : options.roundingMethod)(diff);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMilliseconds.js
/**
* @name differenceInMilliseconds
* @category Millisecond Helpers
* @summary Get the number of milliseconds between the given dates.
*
* @description
* Get the number of milliseconds between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
*
* @returns The number of milliseconds
*
* @example
* // How many milliseconds are between
* // 2 July 2014 12:30:20.600 and 2 July 2014 12:30:21.700?
* const result = differenceInMilliseconds(
*   new Date(2014, 6, 2, 12, 30, 21, 700),
*   new Date(2014, 6, 2, 12, 30, 20, 600)
* )
* //=> 1100
*/
function differenceInMilliseconds(laterDate, earlierDate) {
	return +toDate(laterDate) - +toDate(earlierDate);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMinutes.js
/**
* The {@link differenceInMinutes} function options.
*/
/**
* @name differenceInMinutes
* @category Minute Helpers
* @summary Get the number of minutes between the given dates.
*
* @description
* Get the signed number of full (rounded towards 0) minutes between the given dates.
*
* @param dateLeft - The later date
* @param dateRight - The earlier date
* @param options - An object with options.
*
* @returns The number of minutes
*
* @example
* // How many minutes are between 2 July 2014 12:07:59 and 2 July 2014 12:20:00?
* const result = differenceInMinutes(
*   new Date(2014, 6, 2, 12, 20, 0),
*   new Date(2014, 6, 2, 12, 7, 59)
* )
* //=> 12
*
* @example
* // How many minutes are between 10:01:59 and 10:00:00
* const result = differenceInMinutes(
*   new Date(2000, 0, 1, 10, 0, 0),
*   new Date(2000, 0, 1, 10, 1, 59)
* )
* //=> -1
*/
function differenceInMinutes(dateLeft, dateRight, options) {
	const diff = differenceInMilliseconds(dateLeft, dateRight) / millisecondsInMinute;
	return getRoundingMethod(options === null || options === void 0 ? void 0 : options.roundingMethod)(diff);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/compareAsc.js
/**
* @name compareAsc
* @category Common Helpers
* @summary Compare the two dates and return -1, 0 or 1.
*
* @description
* Compare the two dates and return 1 if the first date is after the second,
* -1 if the first date is before the second or 0 if dates are equal.
*
* @param dateLeft - The first date to compare
* @param dateRight - The second date to compare
*
* @returns The result of the comparison
*
* @example
* // Compare 11 February 1987 and 10 July 1989:
* const result = compareAsc(new Date(1987, 1, 11), new Date(1989, 6, 10))
* //=> -1
*
* @example
* // Sort the array of dates:
* const result = [
*   new Date(1995, 6, 2),
*   new Date(1987, 1, 11),
*   new Date(1989, 6, 10)
* ].sort(compareAsc)
* //=> [
* //   Wed Feb 11 1987 00:00:00,
* //   Mon Jul 10 1989 00:00:00,
* //   Sun Jul 02 1995 00:00:00
* // ]
*/
function compareAsc(dateLeft, dateRight) {
	const diff = +toDate(dateLeft) - +toDate(dateRight);
	if (diff < 0) return -1;
	else if (diff > 0) return 1;
	return diff;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarMonths.js
/**
* The {@link differenceInCalendarMonths} function options.
*/
/**
* @name differenceInCalendarMonths
* @category Month Helpers
* @summary Get the number of calendar months between the given dates.
*
* @description
* Get the number of calendar months between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of calendar months
*
* @example
* // How many calendar months are between 31 January 2014 and 1 September 2014?
* const result = differenceInCalendarMonths(
*   new Date(2014, 8, 1),
*   new Date(2014, 0, 31)
* )
* //=> 8
*/
function differenceInCalendarMonths(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	const yearsDiff = laterDate_.getFullYear() - earlierDate_.getFullYear();
	const monthsDiff = laterDate_.getMonth() - earlierDate_.getMonth();
	return yearsDiff * 12 + monthsDiff;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfDay.js
/**
* The {@link endOfDay} function options.
*/
/**
* @name endOfDay
* @category Day Helpers
* @summary Return the end of a day for the given date.
*
* @description
* Return the end of a day for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The end of a day
*
* @example
* // The end of a day for 2 September 2014 11:55:00:
* const result = endOfDay(new Date(2014, 8, 2, 11, 55, 0))
* //=> Tue Sep 02 2014 23:59:59.999
*/
function endOfDay(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	_date.setHours(23, 59, 59, 999);
	return _date;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/endOfMonth.js
/**
* The {@link endOfMonth} function options.
*/
/**
* @name endOfMonth
* @category Month Helpers
* @summary Return the end of a month for the given date.
*
* @description
* Return the end of a month for the given date.
* The result will be in the local timezone.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The original date
* @param options - An object with options
*
* @returns The end of a month
*
* @example
* // The end of a month for 2 September 2014 11:55:00:
* const result = endOfMonth(new Date(2014, 8, 2, 11, 55, 0))
* //=> Tue Sep 30 2014 23:59:59.999
*/
function endOfMonth(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	const month = _date.getMonth();
	_date.setFullYear(_date.getFullYear(), month + 1, 0);
	_date.setHours(23, 59, 59, 999);
	return _date;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/isLastDayOfMonth.js
/**
* @name isLastDayOfMonth
* @category Month Helpers
* @summary Is the given date the last day of a month?
*
* @description
* Is the given date the last day of a month?
*
* @param date - The date to check
* @param options - An object with options
*
* @returns The date is the last day of a month
*
* @example
* // Is 28 February 2014 the last day of a month?
* const result = isLastDayOfMonth(new Date(2014, 1, 28))
* //=> true
*/
function isLastDayOfMonth(date, options) {
	const _date = toDate(date, options === null || options === void 0 ? void 0 : options.in);
	return +endOfDay(_date, options) === +endOfMonth(_date, options);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInMonths.js
/**
* The {@link differenceInMonths} function options.
*/
/**
* @name differenceInMonths
* @category Month Helpers
* @summary Get the number of full months between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of full months
*
* @example
* // How many full months are between 31 January 2014 and 1 September 2014?
* const result = differenceInMonths(new Date(2014, 8, 1), new Date(2014, 0, 31))
* //=> 7
*/
function differenceInMonths(laterDate, earlierDate, options) {
	const [laterDate_, workingLaterDate, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, laterDate, earlierDate);
	const sign = compareAsc(workingLaterDate, earlierDate_);
	const difference = Math.abs(differenceInCalendarMonths(workingLaterDate, earlierDate_));
	if (difference < 1) return 0;
	if (workingLaterDate.getMonth() === 1 && workingLaterDate.getDate() > 27) workingLaterDate.setDate(30);
	workingLaterDate.setMonth(workingLaterDate.getMonth() - sign * difference);
	let isLastMonthNotFull = compareAsc(workingLaterDate, earlierDate_) === -sign;
	if (isLastDayOfMonth(laterDate_) && difference === 1 && compareAsc(laterDate_, earlierDate_) === 1) isLastMonthNotFull = false;
	const result = sign * (difference - +isLastMonthNotFull);
	return result === 0 ? 0 : result;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInSeconds.js
/**
* The {@link differenceInSeconds} function options.
*/
/**
* @name differenceInSeconds
* @category Second Helpers
* @summary Get the number of seconds between the given dates.
*
* @description
* Get the number of seconds between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options.
*
* @returns The number of seconds
*
* @example
* // How many seconds are between
* // 2 July 2014 12:30:07.999 and 2 July 2014 12:30:20.000?
* const result = differenceInSeconds(
*   new Date(2014, 6, 2, 12, 30, 20, 0),
*   new Date(2014, 6, 2, 12, 30, 7, 999)
* )
* //=> 12
*/
function differenceInSeconds(laterDate, earlierDate, options) {
	const diff = differenceInMilliseconds(laterDate, earlierDate) / 1e3;
	return getRoundingMethod(options === null || options === void 0 ? void 0 : options.roundingMethod)(diff);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInCalendarYears.js
/**
* The {@link differenceInCalendarYears} function options.
*/
/**
* @name differenceInCalendarYears
* @category Year Helpers
* @summary Get the number of calendar years between the given dates.
*
* @description
* Get the number of calendar years between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options

* @returns The number of calendar years
*
* @example
* // How many calendar years are between 31 December 2013 and 11 February 2015?
* const result = differenceInCalendarYears(
*   new Date(2015, 1, 11),
*   new Date(2013, 11, 31)
* );
* //=> 2
*/
function differenceInCalendarYears(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	return laterDate_.getFullYear() - earlierDate_.getFullYear();
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/differenceInYears.js
/**
* The {@link differenceInYears} function options.
*/
/**
* @name differenceInYears
* @category Year Helpers
* @summary Get the number of full years between the given dates.
*
* @description
* Get the number of full years between the given dates.
*
* @param laterDate - The later date
* @param earlierDate - The earlier date
* @param options - An object with options
*
* @returns The number of full years
*
* @example
* // How many full years are between 31 December 2013 and 11 February 2015?
* const result = differenceInYears(new Date(2015, 1, 11), new Date(2013, 11, 31))
* //=> 1
*/
function differenceInYears(laterDate, earlierDate, options) {
	const [laterDate_, earlierDate_] = normalizeDates(options === null || options === void 0 ? void 0 : options.in, laterDate, earlierDate);
	const sign = compareAsc(laterDate_, earlierDate_);
	const diff = Math.abs(differenceInCalendarYears(laterDate_, earlierDate_));
	laterDate_.setFullYear(1584);
	earlierDate_.setFullYear(1584);
	const result = sign * (diff - +(compareAsc(laterDate_, earlierDate_) === -sign));
	return result === 0 ? 0 : result;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/intervalToDuration.js
/**
* The {@link intervalToDuration} function options.
*/
/**
* @name intervalToDuration
* @category Common Helpers
* @summary Convert interval to duration
*
* @description
* Convert an interval object to a duration object.
*
* @param interval - The interval to convert to duration
* @param options - The context options
*
* @returns The duration object
*
* @example
* // Get the duration between January 15, 1929 and April 4, 1968.
* intervalToDuration({
*   start: new Date(1929, 0, 15, 12, 0, 0),
*   end: new Date(1968, 3, 4, 19, 5, 0)
* });
* //=> { years: 39, months: 2, days: 20, hours: 7, minutes: 5, seconds: 0 }
*/
function intervalToDuration(interval, options) {
	const { start, end } = normalizeInterval(options === null || options === void 0 ? void 0 : options.in, interval);
	const duration = {};
	const years = differenceInYears(end, start);
	if (years) duration.years = years;
	const remainingMonths = add(start, { years: duration.years });
	const months = differenceInMonths(end, remainingMonths);
	if (months) duration.months = months;
	const remainingDays = add(remainingMonths, { months: duration.months });
	const days = differenceInDays(end, remainingDays);
	if (days) duration.days = days;
	const remainingHours = add(remainingDays, { days: duration.days });
	const hours = differenceInHours(end, remainingHours);
	if (hours) duration.hours = hours;
	const remainingMinutes = add(remainingHours, { hours: duration.hours });
	const minutes = differenceInMinutes(end, remainingMinutes);
	if (minutes) duration.minutes = minutes;
	const remainingSeconds = add(remainingMinutes, { minutes: duration.minutes });
	const seconds = differenceInSeconds(end, remainingSeconds);
	if (seconds) duration.seconds = seconds;
	return duration;
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subDays.js
/**
* The {@link subDays} function options.
*/
/**
* @name subDays
* @category Day Helpers
* @summary Subtract the specified number of days from the given date.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param amount - The amount of days to be subtracted.
* @param options - An object with options
*
* @returns The new date with the days subtracted
*
* @example
* // Subtract 10 days from 1 September 2014:
* const result = subDays(new Date(2014, 8, 1), 10)
* //=> Fri Aug 22 2014 00:00:00
*/
function subDays(date, amount, options) {
	return addDays(date, -amount, options);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/subMonths.js
/**
* The subMonths function options.
*/
/**
* @name subMonths
* @category Month Helpers
* @summary Subtract the specified number of months from the given date.
*
* @description
* Subtract the specified number of months from the given date.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param amount - The amount of months to be subtracted.
* @param options - An object with options
*
* @returns The new date with the months subtracted
*
* @example
* // Subtract 5 months from 1 February 2015:
* const result = subMonths(new Date(2015, 1, 1), 5)
* //=> Mon Sep 01 2014 00:00:00
*/
function subMonths(date, amount, options) {
	return addMonths(date, -amount, options);
}

//#endregion
//#region ../../node_modules/.pnpm/date-fns@4.4.0/node_modules/date-fns/sub.js
/**
* The {@link sub} function options.
*/
/**
* @name sub
* @category Common Helpers
* @summary Subtract the specified years, months, weeks, days, hours, minutes and seconds from the given date.
*
* @description
* Subtract the specified years, months, weeks, days, hours, minutes and seconds from the given date.
*
* @typeParam DateType - The `Date` type, the function operates on. Gets inferred from passed arguments. Allows to use extensions like [`UTCDate`](https://github.com/date-fns/utc).
* @typeParam ResultDate - The result `Date` type, it is the type returned from the context function if it is passed, or inferred from the arguments.
*
* @param date - The date to be changed
* @param duration - The object with years, months, weeks, days, hours, minutes and seconds to be subtracted
* @param options - An object with options
*
* | Key     | Description                        |
* |---------|------------------------------------|
* | years   | Amount of years to be subtracted   |
* | months  | Amount of months to be subtracted  |
* | weeks   | Amount of weeks to be subtracted   |
* | days    | Amount of days to be subtracted    |
* | hours   | Amount of hours to be subtracted   |
* | minutes | Amount of minutes to be subtracted |
* | seconds | Amount of seconds to be subtracted |
*
* All values default to 0
*
* @returns The new date with the seconds subtracted
*
* @example
* // Subtract the following duration from 15 June 2017 15:29:20
* const result = sub(new Date(2017, 5, 15, 15, 29, 20), {
*   years: 2,
*   months: 9,
*   weeks: 1,
*   days: 7,
*   hours: 5,
*   minutes: 9,
*   seconds: 30
* })
* //=> Mon Sep 1 2014 10:19:50
*/
function sub(date, duration, options) {
	const { years = 0, months = 0, weeks = 0, days = 0, hours = 0, minutes = 0, seconds = 0 } = duration;
	const withoutMonths = subMonths(date, months + years * 12, options);
	const withoutDays = subDays(withoutMonths, days + weeks * 7, options);
	const msToSub = (seconds + (minutes + hours * 60) * 60) * 1e3;
	return constructFrom((options === null || options === void 0 ? void 0 : options.in) || date, +withoutDays - msToSub);
}

//#endregion
//#region src/third-party/eval-formula.ts
/**
* Evaluates a Notion formula expression to a result value.
*
* All built-in functions and operators are supported.
*
* NOTE: this needs a lot more testing, especially around covering all the different
* function types and coercing different property values correctly.
*
* It does work for many of our test cases, however.
*
* @param formula - Formula to evaluate.
* @param context - Collection context containing property schema and values.
*/
function evalFormula(formula, context) {
	const { endDate, ...ctx } = context;
	switch (formula === null || formula === void 0 ? void 0 : formula.type) {
		case "symbol": return formula.name === "true";
		case "constant": {
			const value = formula.value;
			switch (formula.result_type) {
				case "text": return value;
				case "number": return Number.parseFloat(value);
				default: return value;
			}
		}
		case "property": {
			const value = ctx.properties[formula.id];
			const text = getTextContent(value);
			switch (formula.result_type) {
				case "text": return text;
				case "number": return Number.parseFloat(text);
				case "boolean": if (typeof text === "string") return text === "true";
				else return !!text;
				case "date": {
					const v = getDateValue(value);
					if (v) {
						if (endDate && v.end_date) {
							const date = new Date(v.end_date);
							return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
						} else {
							const date = new Date(v.start_date);
							return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
						}
					} else return new Date(text);
				}
				default: return text;
			}
		}
		case "operator":
		case "function": return evalFunctionFormula(formula, ctx);
		default: throw new Error(`invalid or unsupported formula "${formula === null || formula === void 0 ? void 0 : formula.type}`);
	}
}
/**
* Evaluates a Notion formula function or operator expression.
*
* Note that all operators are also exposed as functions, so we handle them the same.
*
* @private
*/
function evalFunctionFormula(formula, ctx) {
	const args = formula === null || formula === void 0 ? void 0 : formula.args;
	switch (formula.name) {
		case "and": return evalFormula(args[0], ctx) && evalFormula(args[1], ctx);
		case "empty": return !evalFormula(args[0], ctx);
		case "equal": return evalFormula(args[0], ctx) == evalFormula(args[1], ctx);
		case "if": return evalFormula(args[0], ctx) ? evalFormula(args[1], ctx) : evalFormula(args[2], ctx);
		case "larger": return evalFormula(args[0], ctx) > evalFormula(args[1], ctx);
		case "largerEq": return evalFormula(args[0], ctx) >= evalFormula(args[1], ctx);
		case "not": return !evalFormula(args[0], ctx);
		case "or": return evalFormula(args[0], ctx) || evalFormula(args[1], ctx);
		case "smaller": return evalFormula(args[0], ctx) < evalFormula(args[1], ctx);
		case "smallerEq": return evalFormula(args[0], ctx) <= evalFormula(args[1], ctx);
		case "unequal": return evalFormula(args[0], ctx) != evalFormula(args[1], ctx);
		case "abs": return Math.abs(evalFormula(args[0], ctx));
		case "add": {
			const v0 = evalFormula(args[0], ctx);
			const v1 = evalFormula(args[1], ctx);
			if (typeof v0 === "number") return v0 + +v1;
			else if (typeof v0 === "string") return v0 + String(v1);
			else return v0;
		}
		case "cbrt": return Math.cbrt(evalFormula(args[0], ctx));
		case "ceil": return Math.ceil(evalFormula(args[0], ctx));
		case "divide": return evalFormula(args[0], ctx) / evalFormula(args[1], ctx);
		case "exp": return Math.exp(evalFormula(args[0], ctx));
		case "floor": return Math.floor(evalFormula(args[0], ctx));
		case "ln": return Math.log(evalFormula(args[0], ctx));
		case "log10": return Math.log10(evalFormula(args[0], ctx));
		case "log2": return Math.log2(evalFormula(args[0], ctx));
		case "max": return args.map((arg) => evalFormula(arg, ctx)).reduce((acc, value) => Math.max(acc, value), Number.NEGATIVE_INFINITY);
		case "min": return args.map((arg) => evalFormula(arg, ctx)).reduce((acc, value) => Math.min(acc, value), Number.POSITIVE_INFINITY);
		case "mod": return evalFormula(args[0], ctx) % evalFormula(args[1], ctx);
		case "multiply": return evalFormula(args[0], ctx) * evalFormula(args[1], ctx);
		case "pow": return Math.pow(evalFormula(args[0], ctx), evalFormula(args[1], ctx));
		case "round": return Math.round(evalFormula(args[0], ctx));
		case "sign": return Math.sign(evalFormula(args[0], ctx));
		case "sqrt": return Math.sqrt(evalFormula(args[0], ctx));
		case "subtract": return evalFormula(args[0], ctx) - evalFormula(args[1], ctx);
		case "toNumber": return Number.parseFloat(evalFormula(args[0], ctx));
		case "unaryMinus": return evalFormula(args[0], ctx) * -1;
		case "unaryPlus": return Number.parseFloat(evalFormula(args[0], ctx));
		case "concat": return args.map((arg) => evalFormula(arg, ctx)).join("");
		case "contains": return evalFormula(args[0], ctx).includes(evalFormula(args[1], ctx));
		case "format": {
			const value = evalFormula(args[0], ctx);
			switch (typeof value) {
				case "string": return value;
				case "object": if (value instanceof Date) return format(value, "MMM d, yyyy");
				else return String(value);
				default: return `${value}`;
			}
		}
		case "join": {
			const [delimiterArg, ...restArgs] = args;
			const delimiter = evalFormula(delimiterArg, ctx);
			return restArgs.map((arg) => evalFormula(arg, ctx)).join(delimiter);
		}
		case "length": return evalFormula(args[0], ctx).length;
		case "replace": {
			const value = evalFormula(args[0], ctx);
			const regex = evalFormula(args[1], ctx);
			const replacement = evalFormula(args[2], ctx);
			return value.replace(new RegExp(regex), replacement);
		}
		case "replaceAll": {
			const value = evalFormula(args[0], ctx);
			const regex = evalFormula(args[1], ctx);
			const replacement = evalFormula(args[2], ctx);
			return value.replaceAll(new RegExp(regex, "g"), replacement);
		}
		case "slice": {
			const value = evalFormula(args[0], ctx);
			const beginIndex = evalFormula(args[1], ctx);
			const endIndex = args[2] ? evalFormula(args[2], ctx) : value.length;
			return value.slice(beginIndex, endIndex);
		}
		case "test": {
			const value = evalFormula(args[0], ctx);
			const regex = evalFormula(args[1], ctx);
			return new RegExp(regex).test(value);
		}
		case "date": return getDate(evalFormula(args[0], ctx));
		case "dateAdd": {
			const date = evalFormula(args[0], ctx);
			const number = evalFormula(args[1], ctx);
			const unit = evalFormula(args[2], ctx);
			return add(date, { [unit]: number });
		}
		case "dateBetween": {
			var _unit;
			const date1 = evalFormula(args[0], ctx);
			const date2 = evalFormula(args[1], ctx);
			const unit = evalFormula(args[2], ctx);
			return (_unit = intervalToDuration({
				start: date2,
				end: date1
			})[unit]) !== null && _unit !== void 0 ? _unit : 0;
		}
		case "dateSubtract": {
			const date = evalFormula(args[0], ctx);
			const number = evalFormula(args[1], ctx);
			const unit = evalFormula(args[2], ctx);
			return sub(date, { [unit]: number });
		}
		case "day": return getDay(evalFormula(args[0], ctx));
		case "end": return evalFormula(args[0], {
			...ctx,
			endDate: true
		});
		case "formatDate": {
			const date = evalFormula(args[0], ctx);
			const formatValue = evalFormula(args[1], ctx).replace("dddd", "eeee");
			return format(date, formatValue);
		}
		case "fromTimestamp": return new Date(evalFormula(args[0], ctx));
		case "hour": return getHours(evalFormula(args[0], ctx));
		case "minute": return getMinutes(evalFormula(args[0], ctx));
		case "month": return getMonth(evalFormula(args[0], ctx));
		case "now": return /* @__PURE__ */ new Date();
		case "start": return evalFormula(args[0], {
			...ctx,
			endDate: false
		});
		case "timestamp": return evalFormula(args[0], ctx).getTime();
		case "year": return getYear(evalFormula(args[0], ctx));
		default: throw new Error(`invalid or unsupported function formula "${formula === null || formula === void 0 ? void 0 : formula.type}`);
	}
}

//#endregion
//#region src/third-party/property.tsx
/**
* Renders a single value of structured Notion data according to its schema.
*
* This corresponds to rendering the content of a single cell in a table.
* Property rendering is re-used across all the different types of collection views.
*/
function Property(props) {
	const { components } = useNotionContext();
	if (components.Property) return /* @__PURE__ */ jsx(components.Property, { ...props });
	else return /* @__PURE__ */ jsx(PropertyImplMemo, { ...props });
}
function PropertyImpl(props) {
	const { components, mapImageUrl, mapPageUrl } = useNotionContext();
	const { schema, data, block, collection, inline = false, linkToTitlePage = true } = props;
	const renderTextValue = React.useMemo(() => function TextProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [block, data]);
	const renderDateValue = React.useMemo(() => function DateProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [block, data]);
	const renderRelationValue = React.useMemo(() => function RelationProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [block, data]);
	const renderFormulaValue = React.useMemo(() => function FormulaProperty() {
		let content;
		if (!schema) return null;
		try {
			content = evalFormula(schema.formula, {
				schema: collection === null || collection === void 0 ? void 0 : collection.schema,
				properties: block === null || block === void 0 ? void 0 : block.properties
			});
			if (Number.isNaN(content)) {}
			if (content instanceof Date) content = format(content, "MMM d, yyyy hh:mm aa");
		} catch (_unused) {
			content = null;
		}
		return content;
	}, [
		block,
		collection,
		schema
	]);
	const renderTitleValue = React.useMemo(() => function FormulaTitle() {
		if (block && linkToTitlePage) return /* @__PURE__ */ jsx(components.PageLink, {
			className: cs("notion-page-link"),
			href: mapPageUrl(block.id),
			children: /* @__PURE__ */ jsx(PageTitle, { block })
		});
		else return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [
		block,
		components,
		data,
		linkToTitlePage,
		mapPageUrl
	]);
	const renderPersonValue = React.useMemo(() => function PersonProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [block, data]);
	const renderFileValue = React.useMemo(() => function FileProperty() {
		if (!data) return null;
		return data.filter((v) => v.length === 2).map((f) => f.flat().flat()).map((file, i) => /* @__PURE__ */ jsx(components.Link, {
			className: "notion-property-file",
			href: mapImageUrl(file[2], block),
			target: "_blank",
			rel: "noreferrer noopener",
			children: /* @__PURE__ */ jsx(GracefulImage, {
				alt: file[0],
				src: mapImageUrl(file[2], block),
				loading: "lazy"
			})
		}, i));
	}, [
		block,
		components,
		data,
		mapImageUrl
	]);
	const renderCheckboxValue = React.useMemo(() => function CheckboxProperty() {
		var _data$;
		if (!data || !(schema === null || schema === void 0 ? void 0 : schema.name)) return null;
		const isChecked = data && ((_data$ = data[0]) === null || _data$ === void 0 ? void 0 : _data$[0]) === "Yes";
		return /* @__PURE__ */ jsxs("div", {
			className: "notion-property-checkbox-container",
			children: [/* @__PURE__ */ jsx(Checkbox, {
				isChecked,
				blockId: void 0
			}), /* @__PURE__ */ jsx("span", {
				className: "notion-property-checkbox-text",
				children: schema.name
			})]
		});
	}, [data, schema]);
	const renderUrlValue = React.useMemo(() => function UrlProperty() {
		var _data$2;
		if (!data) return null;
		const rawUrl = (_data$2 = data[0]) === null || _data$2 === void 0 ? void 0 : _data$2[0];
		if (!rawUrl) return null;
		let domain = rawUrl;
		let path = "";
		let fullUrl = rawUrl;
		try {
			const url = new URL(rawUrl);
			domain = url.hostname.replace(/^www\./, "");
			const rawPath = url.pathname === "/" ? "" : url.pathname;
			fullUrl = url.href;
			if (rawPath && rawPath.length > 20) path = `${rawPath.slice(0, 8)}...${rawPath.slice(-8)}`;
			else path = rawPath;
		} catch (_unused2) {
			return /* @__PURE__ */ jsx(Text, {
				value: data,
				block,
				inline,
				linkProps: {
					target: "_blank",
					rel: "noreferrer noopener"
				}
			});
		}
		return /* @__PURE__ */ jsxs("a", {
			href: fullUrl,
			target: "_blank",
			rel: "noreferrer noopener",
			className: "notion-link",
			children: [/* @__PURE__ */ jsx("span", {
				className: "notion-url-domain",
				children: domain
			}), path && /* @__PURE__ */ jsx("span", {
				className: "notion-url-path",
				children: path
			})]
		});
	}, [
		block,
		data,
		inline
	]);
	const renderEmailValue = React.useMemo(() => function EmailProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			linkProtocol: "mailto",
			block
		});
	}, [block, data]);
	const renderPhoneNumberValue = React.useMemo(() => function PhoneNumberProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			linkProtocol: "tel",
			block
		});
	}, [block, data]);
	const renderNumberValue = React.useMemo(() => function NumberProperty() {
		var _data$3;
		if (!data || !schema) return null;
		const value = Number.parseFloat(((_data$3 = data[0]) === null || _data$3 === void 0 ? void 0 : _data$3[0]) || "0");
		let output = "";
		if (Number.isNaN(value)) return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
		else {
			switch (schema.number_format) {
				case "number_with_commas":
					output = (0, import_format_number.default)()(value);
					break;
				case "percent":
					output = (0, import_format_number.default)({ suffix: "%" })(value * 100);
					break;
				case "dollar":
					output = (0, import_format_number.default)({
						prefix: "$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "euro":
					output = (0, import_format_number.default)({
						prefix: "€",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "pound":
					output = (0, import_format_number.default)({
						prefix: "£",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "yen":
					output = (0, import_format_number.default)({
						prefix: "¥",
						round: 0
					})(value);
					break;
				case "rupee":
					output = (0, import_format_number.default)({
						prefix: "₹",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "won":
					output = (0, import_format_number.default)({
						prefix: "₩",
						round: 0
					})(value);
					break;
				case "yuan":
					output = (0, import_format_number.default)({
						prefix: "CN¥",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "argentine_peso":
					output = (0, import_format_number.default)({
						prefix: "ARS ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "baht":
					output = (0, import_format_number.default)({
						prefix: "THB ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "canadian_dollar":
					output = (0, import_format_number.default)({
						prefix: "CA$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "chilean_peso":
					output = (0, import_format_number.default)({
						prefix: "CLP ",
						round: 0
					})(value);
					break;
				case "colombian_peso":
					output = (0, import_format_number.default)({
						prefix: "COP ",
						round: 0
					})(value);
					break;
				case "danish_krone":
					output = (0, import_format_number.default)({
						prefix: "DKK ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "dirham":
					output = (0, import_format_number.default)({
						prefix: "AED ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "forint":
					output = (0, import_format_number.default)({
						prefix: "HUF ",
						round: 0
					})(value);
					break;
				case "franc":
					output = (0, import_format_number.default)({
						prefix: "CHF ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "hong_kong_dollar":
					output = (0, import_format_number.default)({
						prefix: "HK$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "koruna":
					output = (0, import_format_number.default)({
						prefix: "CZK ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "krona":
					output = (0, import_format_number.default)({
						prefix: "SEK ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "leu":
					output = (0, import_format_number.default)({
						prefix: "RON ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "lira":
					output = (0, import_format_number.default)({
						prefix: "TRY ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "mexican_peso":
					output = (0, import_format_number.default)({
						prefix: "MX$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "new_taiwan_dollar":
					output = (0, import_format_number.default)({
						prefix: "NT$",
						round: 0
					})(value);
					break;
				case "new_zealand_dollar":
					output = (0, import_format_number.default)({
						prefix: "NZ$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "norwegian_krone":
					output = (0, import_format_number.default)({
						prefix: "NOK ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "number":
					output = (0, import_format_number.default)()(value);
					break;
				case "philippine_peso":
					output = (0, import_format_number.default)({
						prefix: "₱",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "peruvian_sol":
					output = (0, import_format_number.default)({
						prefix: "PEN ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "rand":
					output = (0, import_format_number.default)({
						prefix: "ZAR ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "real":
					output = (0, import_format_number.default)({
						prefix: "R$",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "ringgit":
					output = (0, import_format_number.default)({
						prefix: "MYR ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "riyal":
					output = (0, import_format_number.default)({
						prefix: "SAR ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "ruble":
					output = (0, import_format_number.default)({
						prefix: "RUB ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "rupiah":
					output = (0, import_format_number.default)({
						prefix: "IDR ",
						round: 0
					})(value);
					break;
				case "shekel":
					output = (0, import_format_number.default)({
						prefix: "₪",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "singapore_dollar":
					output = (0, import_format_number.default)({
						prefix: "SGD ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "uruguayan_peso":
					output = (0, import_format_number.default)({
						prefix: "UYU ",
						round: 2,
						padRight: 2
					})(value);
					break;
				case "zloty":
					output = (0, import_format_number.default)({
						prefix: "PLN ",
						round: 2,
						padRight: 2
					})(value);
					break;
				default: return /* @__PURE__ */ jsx(Text, {
					value: data,
					block
				});
			}
			return /* @__PURE__ */ jsx(Text, {
				value: [[output]],
				block
			});
		}
	}, [
		block,
		data,
		schema
	]);
	const renderAutoIncrementIdValue = React.useMemo(() => function renderAutoIncrementIdValueProperty() {
		return /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}, [block, data]);
	const renderCreatedTimeValue = React.useMemo(() => function CreatedTimeProperty() {
		return format(new Date(block.created_time), "MMM d, yyyy hh:mm aa");
	}, [block]);
	const renderLastEditedTimeValue = React.useMemo(() => function LastEditedTimeProperty() {
		return format(new Date(block.last_edited_time), "MMM d, yyyy hh:mm aa");
	}, [block]);
	if (!schema) return null;
	let content = null;
	if (data || schema.type === "checkbox" || schema.type === "title" || schema.type === "formula" || schema.type === "created_by" || schema.type === "last_edited_by" || schema.type === "created_time" || schema.type === "last_edited_time") switch (schema.type) {
		case "relation":
			content = components.propertyRelationValue(props, renderRelationValue);
			break;
		case "formula":
			content = components.propertyFormulaValue(props, renderFormulaValue);
			break;
		case "title":
			content = components.propertyTitleValue(props, renderTitleValue);
			break;
		case "status": {
			var _data$4, _schema$options;
			const value = (data === null || data === void 0 || (_data$4 = data[0]) === null || _data$4 === void 0 ? void 0 : _data$4[0]) || "";
			const option = (_schema$options = schema.options) === null || _schema$options === void 0 ? void 0 : _schema$options.find((option) => value === option.value);
			const color = (option === null || option === void 0 ? void 0 : option.color) || "default-inferred";
			content = components.propertySelectValue({
				...props,
				value,
				option,
				color
			}, () => /* @__PURE__ */ jsxs("div", {
				className: cs(`notion-property-${schema.type}-item`, color && `notion-item-${color}`),
				children: [/* @__PURE__ */ jsx("span", {
					className: cs(`notion-item-bullet-${color}`),
					style: {
						marginRight: "5px",
						borderRadius: "100%",
						height: "8px",
						width: "8px",
						display: "inline-flex",
						flexShrink: 0
					}
				}), value]
			}));
			break;
		}
		case "select":
		case "multi_select":
			var _data$5;
			content = ((data === null || data === void 0 || (_data$5 = data[0]) === null || _data$5 === void 0 ? void 0 : _data$5[0]) || "").split(",").filter((value) => {
				var _schema$options2;
				return (_schema$options2 = schema.options) === null || _schema$options2 === void 0 ? void 0 : _schema$options2.some((option) => value === option.value);
			}).map((value, index) => {
				var _schema$options3;
				const option = (_schema$options3 = schema.options) === null || _schema$options3 === void 0 ? void 0 : _schema$options3.find((option) => value === option.value);
				const color = option === null || option === void 0 ? void 0 : option.color;
				return components.propertySelectValue({
					...props,
					key: index,
					value,
					option,
					color
				}, () => /* @__PURE__ */ jsx("div", {
					className: cs(`notion-property-${schema.type}-item`, color && `notion-item-${color}`),
					children: value
				}, index));
			});
			break;
		case "person":
			content = components.propertyPersonValue(props, renderPersonValue);
			break;
		case "file":
			content = components.propertyFileValue(props, renderFileValue);
			break;
		case "checkbox":
			content = components.propertyCheckboxValue(props, renderCheckboxValue);
			break;
		case "url":
			content = components.propertyUrlValue(props, renderUrlValue);
			break;
		case "email":
			content = components.propertyEmailValue(props, renderEmailValue);
			break;
		case "phone_number":
			content = components.propertyPhoneNumberValue(props, renderPhoneNumberValue);
			break;
		case "number":
			content = components.propertyNumberValue(props, renderNumberValue);
			break;
		case "created_time":
			content = components.propertyCreatedTimeValue(props, renderCreatedTimeValue);
			break;
		case "last_edited_time":
			content = components.propertyLastEditedTimeValue(props, renderLastEditedTimeValue);
			break;
		case "created_by": break;
		case "last_edited_by": break;
		case "auto_increment_id":
			content = components.propertyTextValue(props, renderAutoIncrementIdValue);
			break;
		case "text":
			content = components.propertyTextValue(props, renderTextValue);
			break;
		case "date":
			content = components.propertyDateValue(props, renderDateValue);
			break;
		default: content = /* @__PURE__ */ jsx(Text, {
			value: data,
			block
		});
	}
	return /* @__PURE__ */ jsx("span", {
		className: `notion-property notion-property-${schema.type}`,
		children: content
	});
}
const PropertyImplMemo = React.memo(PropertyImpl);

//#endregion
//#region src/third-party/collection-row.tsx
function CollectionRow({ block, pageHeader = false, className }) {
	var _collection$format, _collection$format3;
	const { recordMap } = useNotionContext();
	const collectionId = block.parent_id;
	const collection = getBlockValue(recordMap.collection[collectionId]);
	const schemas = collection === null || collection === void 0 ? void 0 : collection.schema;
	if (!collection || !schemas) return null;
	let propertyIds = Object.keys(schemas).filter((id) => id !== "title");
	if ((_collection$format = collection.format) === null || _collection$format === void 0 ? void 0 : _collection$format.property_visibility) propertyIds = propertyIds.filter((id) => {
		var _collection$format2;
		return ((_collection$format2 = collection.format) === null || _collection$format2 === void 0 || (_collection$format2 = _collection$format2.property_visibility) === null || _collection$format2 === void 0 || (_collection$format2 = _collection$format2.find(({ property }) => property === id)) === null || _collection$format2 === void 0 ? void 0 : _collection$format2.visibility) !== "hide";
	});
	if ((_collection$format3 = collection.format) === null || _collection$format3 === void 0 ? void 0 : _collection$format3.collection_page_properties) {
		var _collection$format4;
		const idToIndex = Object.fromEntries((_collection$format4 = collection.format) === null || _collection$format4 === void 0 ? void 0 : _collection$format4.collection_page_properties.map((p, i) => [p.property, i]));
		propertyIds.sort((a, b) => idToIndex[a] - idToIndex[b]);
	} else propertyIds.sort((a, b) => schemas[a].name.localeCompare(schemas[b].name));
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-collection-row", className),
		children: /* @__PURE__ */ jsx("div", {
			className: "notion-collection-row-body",
			children: propertyIds.map((propertyId) => {
				var _block$properties;
				const schema = schemas[propertyId];
				if (!schema) return null;
				return /* @__PURE__ */ jsxs("div", {
					className: "notion-collection-row-property",
					children: [/* @__PURE__ */ jsx(CollectionColumnTitle, { schema }), /* @__PURE__ */ jsx("div", {
						className: "notion-collection-row-value",
						children: /* @__PURE__ */ jsx(Property, {
							schema,
							data: (_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties[propertyId],
							propertyId,
							block,
							collection,
							pageHeader
						})
					})]
				}, propertyId);
			})
		})
	});
}

//#endregion
//#region src/icons/empty-icon.tsx
function EmptyIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className,
		...rest,
		viewBox: "0 0 14 14",
		width: "14",
		children: /* @__PURE__ */ jsx("path", { d: "M11.0918,0 C11.5383,0 11.9307,0.295898 12.0533,0.725586 L13.9615,7.40332 C13.9871,7.49316 14,7.58594 14,7.67871 L14,13 C14,13.5527 13.5522,14 13,14 L1,14 C0.447754,14 0,13.5527 0,13 L0,7.67871 C0,7.58594 0.0129395,7.49316 0.0384521,7.40332 L1.94666,0.725586 C2.06934,0.295898 2.46167,0 2.9082,0 L11.0918,0 Z M4.27271,1.5 C3.83728,1.5 3.45178,1.78223 3.31982,2.19727 L1.91455,6.61328 C1.70947,7.25879 2.1908,7.91699 2.86755,7.91699 L4.70837,7.91699 C4.70837,8.93652 5.16663,10.168 7,10.168 C8.83337,10.168 9.29163,8.93652 9.29163,7.91699 L11.1478,7.89355 C11.8201,7.88477 12.2927,7.22852 12.0876,6.58887 L10.681,2.19531 C10.5485,1.78125 10.1635,1.5 9.72864,1.5 L4.27271,1.5 Z" })
	});
}

//#endregion
//#region src/third-party/collection-card.tsx
function CollectionCard({ collection, block, cover, coverSize, coverAspect, properties, className, ...rest }) {
	var _block$properties4;
	const ctx = useNotionContext();
	const { components, recordMap, mapPageUrl, mapImageUrl, isLinkCollectionToUrlProperty } = ctx;
	let coverContent = null;
	const { page_cover_position = .5, card_cover_position = .5 } = block.format || {};
	const coverPosition = (1 - page_cover_position) * 100;
	const cardCoverPosition = (1 - card_cover_position) * 100;
	if ((cover === null || cover === void 0 ? void 0 : cover.type) === "page_content" || (cover === null || cover === void 0 ? void 0 : cover.type) === "page_content_first") {
		var _block$content;
		const contentBlockId = (_block$content = block.content) === null || _block$content === void 0 ? void 0 : _block$content.find((blockId) => {
			const block = getBlockValue(recordMap.block[blockId]);
			return (block === null || block === void 0 ? void 0 : block.type) === "image";
		});
		if (contentBlockId) {
			var _contentBlock$propert, _contentBlock$propert2, _contentBlock$format;
			const contentBlock = getBlockValue(recordMap.block[contentBlockId]);
			if (!contentBlock) {
				console.log("\"page_content\" missing block", contentBlockId);
				return null;
			}
			const source = (_contentBlock$propert = (_contentBlock$propert2 = contentBlock.properties) === null || _contentBlock$propert2 === void 0 || (_contentBlock$propert2 = _contentBlock$propert2.source) === null || _contentBlock$propert2 === void 0 || (_contentBlock$propert2 = _contentBlock$propert2[0]) === null || _contentBlock$propert2 === void 0 ? void 0 : _contentBlock$propert2[0]) !== null && _contentBlock$propert !== void 0 ? _contentBlock$propert : (_contentBlock$format = contentBlock.format) === null || _contentBlock$format === void 0 ? void 0 : _contentBlock$format.display_source;
			if (source) {
				var _contentBlock$propert3;
				const src = mapImageUrl(source, contentBlock);
				const caption = (_contentBlock$propert3 = contentBlock.properties) === null || _contentBlock$propert3 === void 0 || (_contentBlock$propert3 = _contentBlock$propert3.caption) === null || _contentBlock$propert3 === void 0 || (_contentBlock$propert3 = _contentBlock$propert3[0]) === null || _contentBlock$propert3 === void 0 ? void 0 : _contentBlock$propert3[0];
				coverContent = /* @__PURE__ */ jsx(LazyImage, {
					src,
					alt: caption || "notion image",
					fill: true,
					sizes: "(max-width: 640px) 100vw, 33vw",
					style: {
						objectFit: coverAspect,
						objectPosition: `center ${cardCoverPosition}%`
					}
				});
			}
		}
		if (!coverContent) coverContent = /* @__PURE__ */ jsx("div", { className: "notion-collection-card-cover-empty" });
	} else if ((cover === null || cover === void 0 ? void 0 : cover.type) === "page_cover") {
		const { page_cover } = block.format || {};
		if (page_cover) {
			var _block$properties;
			const coverPosition = (1 - page_cover_position) * 100;
			coverContent = /* @__PURE__ */ jsx(LazyImage, {
				src: mapImageUrl(page_cover, block),
				alt: getTextContent((_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties.title),
				fill: true,
				sizes: "(max-width: 640px) 100vw, 33vw",
				style: {
					objectFit: coverAspect,
					objectPosition: `center ${coverPosition}%`
				}
			});
		}
	} else if ((cover === null || cover === void 0 ? void 0 : cover.type) === "property") {
		var _block$properties2;
		const { property } = cover;
		if (!property) return null;
		const schema = collection.schema[property];
		const data = (_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2[property];
		if (schema && data) {
			if (schema.type === "file") {
				const file = data.filter((v) => v.length === 2).map((f) => f.flat().flat())[0];
				if (file) coverContent = /* @__PURE__ */ jsx("span", {
					className: `notion-property-${schema.type}`,
					children: /* @__PURE__ */ jsx(LazyImage, {
						alt: file[0],
						src: mapImageUrl(file[2], block),
						fill: true,
						sizes: "(max-width: 640px) 100vw, 33vw",
						style: {
							objectFit: coverAspect,
							objectPosition: `center ${coverPosition}%`
						}
					})
				});
			} else coverContent = /* @__PURE__ */ jsx(Property, {
				propertyId: property,
				schema,
				data
			});
		}
	}
	let linkProperties = [];
	if (isLinkCollectionToUrlProperty && properties) linkProperties = properties.filter((p) => p.visible && p.property !== "title" && collection.schema[p.property]).filter((p) => {
		if (!block.properties) return false;
		const schema = collection.schema[p.property];
		return (schema === null || schema === void 0 ? void 0 : schema.type) === "url";
	}).map((p) => {
		var _block$properties3;
		return (_block$properties3 = block.properties) === null || _block$properties3 === void 0 ? void 0 : _block$properties3[p.property];
	}).filter((p) => p === null || p === void 0 ? void 0 : p[0]);
	let url = null;
	if (linkProperties && linkProperties.length > 0 && linkProperties[0].length > 0 && linkProperties[0][0].length > 0) url = linkProperties[0][0][0];
	const innerCard = /* @__PURE__ */ jsxs(Fragment, { children: [(coverContent || (cover === null || cover === void 0 ? void 0 : cover.type) !== "none") && /* @__PURE__ */ jsx("div", {
		className: "notion-collection-card-cover",
		children: coverContent
	}), /* @__PURE__ */ jsxs("div", {
		className: "notion-collection-card-body",
		children: [/* @__PURE__ */ jsx("div", {
			className: "notion-collection-card-property",
			children: /* @__PURE__ */ jsx(Property, {
				schema: collection.schema.title,
				data: block === null || block === void 0 || (_block$properties4 = block.properties) === null || _block$properties4 === void 0 ? void 0 : _block$properties4.title,
				block,
				collection
			})
		}), properties === null || properties === void 0 ? void 0 : properties.filter((p) => p.visible && p.property !== "title" && collection.schema[p.property]).map((p) => {
			if (!block.properties || !p.property) return null;
			const schema = collection.schema[p.property];
			const data = block.properties[p.property];
			return /* @__PURE__ */ jsx("div", {
				className: "notion-collection-card-property",
				children: /* @__PURE__ */ jsx(Property, {
					schema,
					data,
					block,
					collection,
					inline: true
				})
			}, p.property);
		})]
	})] });
	return /* @__PURE__ */ jsx(NotionContextProvider, {
		...ctx,
		components: {
			...ctx.components,
			Link: (props) => {
				var _props$children$props, _props$children;
				return /* @__PURE__ */ jsx("form", {
					action: props.href,
					target: "_blank",
					children: /* @__PURE__ */ jsx("input", {
						type: "submit",
						value: (_props$children$props = props === null || props === void 0 || (_props$children = props.children) === null || _props$children === void 0 || (_props$children = _props$children.props) === null || _props$children === void 0 ? void 0 : _props$children.children) !== null && _props$children$props !== void 0 ? _props$children$props : props.href,
						className: "nested-form-link notion-link"
					})
				});
			},
			PageLink: dummyLink
		},
		children: isLinkCollectionToUrlProperty && url ? /* @__PURE__ */ jsx(components.Link, {
			className: cs("notion-collection-card", `notion-collection-card-size-${coverSize}`, className),
			href: url,
			...rest,
			children: innerCard
		}) : /* @__PURE__ */ jsx(components.PageLink, {
			className: cs("notion-collection-card", `notion-collection-card-size-${coverSize}`, className),
			href: mapPageUrl(block.id),
			...rest,
			children: innerCard
		})
	});
}

//#endregion
//#region src/third-party/collection-group.tsx
function CollectionGroup({ collectionViewComponent: CollectionViewComponent, collection, collectionGroup, schema, value, hidden, summaryProps, detailsProps, ...rest }) {
	if (hidden) return null;
	return /* @__PURE__ */ jsxs("details", {
		open: true,
		className: "notion-collection-group",
		...detailsProps,
		children: [/* @__PURE__ */ jsx("summary", {
			className: "notion-collection-group-title",
			...summaryProps,
			children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx(Property, {
				schema,
				data: [[value]],
				collection
			}), /* @__PURE__ */ jsx("span", {
				className: "notion-board-th-count",
				children: collectionGroup === null || collectionGroup === void 0 ? void 0 : collectionGroup.total
			})] })
		}), /* @__PURE__ */ jsx(CollectionViewComponent, {
			collection,
			collectionGroup,
			...rest
		})]
	});
}

//#endregion
//#region src/third-party/collection-utils.ts
function getCollectionGroups(collection, collectionView, collectionData) {
	var _collectionView$forma;
	return ((collectionView === null || collectionView === void 0 || (_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.collection_groups) || []).map(({ property, hidden, value: { value, type } }) => {
		var _value$range, _value$range2;
		const isUncategorizedValue = value === void 0;
		const isDateValue = value === null || value === void 0 ? void 0 : value.range;
		const queryLabel = isUncategorizedValue ? "uncategorized" : isDateValue ? ((_value$range = value.range) === null || _value$range === void 0 ? void 0 : _value$range.start_date) || ((_value$range2 = value.range) === null || _value$range2 === void 0 ? void 0 : _value$range2.end_date) : (value === null || value === void 0 ? void 0 : value.value) || value;
		const collectionGroup = collectionData[`results:${type}:${queryLabel}`];
		let queryValue = !isUncategorizedValue && (isDateValue || (value === null || value === void 0 ? void 0 : value.value) || value);
		let schema = collection.schema[property];
		if (type === "checkbox" && value) queryValue = "Yes";
		if (isDateValue) {
			schema = {
				type: "text",
				name: "text"
			};
			queryValue = format(new Date(queryLabel), "MMM d, yyyy hh:mm aa");
		}
		return {
			collectionGroup,
			schema,
			value: queryValue || "No description",
			hidden,
			collection,
			collectionView,
			collectionData,
			blockIds: collectionGroup === null || collectionGroup === void 0 ? void 0 : collectionGroup.blockIds
		};
	});
}

//#endregion
//#region src/third-party/collection-view-board.tsx
function CollectionViewBoard({ collection, collectionView, collectionData, padding }) {
	var _collectionView$forma;
	if (collectionView === null || collectionView === void 0 || (_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.collection_group_by) return getCollectionGroups(collection, collectionView, collectionData).map((group, index) => /* @__PURE__ */ jsx(CollectionGroup, {
		...group,
		padding,
		summaryProps: { style: { paddingLeft: padding } },
		collectionViewComponent: (props) => /* @__PURE__ */ jsx(Board, {
			padding,
			...props
		})
	}, index));
	return /* @__PURE__ */ jsx(Board, {
		padding,
		collectionView,
		collection,
		collectionData
	});
}
function Board({ collectionView, collectionData, collection, padding }) {
	var _collectionView$forma2, _collectionView$forma3, _collectionView$forma4;
	const { recordMap } = useNotionContext();
	const { board_cover = { type: "none" }, board_cover_size = "medium", board_cover_aspect = "cover" } = (collectionView === null || collectionView === void 0 ? void 0 : collectionView.format) || {};
	const boardGroups = (collectionView === null || collectionView === void 0 || (_collectionView$forma2 = collectionView.format) === null || _collectionView$forma2 === void 0 ? void 0 : _collectionView$forma2.board_columns) || (collectionView === null || collectionView === void 0 || (_collectionView$forma3 = collectionView.format) === null || _collectionView$forma3 === void 0 ? void 0 : _collectionView$forma3.board_groups2) || [];
	const boardGroupBy = collectionView === null || collectionView === void 0 || (_collectionView$forma4 = collectionView.format) === null || _collectionView$forma4 === void 0 || (_collectionView$forma4 = _collectionView$forma4.board_columns_by) === null || _collectionView$forma4 === void 0 ? void 0 : _collectionView$forma4.groupBy;
	const boardStyle = React.useMemo(() => ({ paddingLeft: padding }), [padding]);
	return /* @__PURE__ */ jsx("div", {
		className: "notion-board",
		children: /* @__PURE__ */ jsxs("div", {
			className: cs("notion-board-view", `notion-board-view-size-${board_cover_size}`),
			style: boardStyle,
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "notion-board-header",
					children: /* @__PURE__ */ jsx("div", {
						className: "notion-board-header-inner",
						children: boardGroups.map((p, index) => {
							var _board_columns, _group$value, _group$value2, _group$value3;
							if (!((_board_columns = collectionData.board_columns) === null || _board_columns === void 0 ? void 0 : _board_columns.results)) return null;
							const group = collectionData.board_columns.results[index];
							const schema = collection.schema[p.property];
							if (!group || !schema || p.hidden) return null;
							return /* @__PURE__ */ jsx("div", {
								className: "notion-board-th",
								children: /* @__PURE__ */ jsxs("div", {
									className: "notion-board-th-body",
									children: [((_group$value = group.value) === null || _group$value === void 0 ? void 0 : _group$value.value) ? /* @__PURE__ */ jsx(Property, {
										schema,
										data: [[((_group$value2 = group.value) === null || _group$value2 === void 0 ? void 0 : _group$value2.value[boardGroupBy]) || ((_group$value3 = group.value) === null || _group$value3 === void 0 ? void 0 : _group$value3.value)]],
										collection
									}) : /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx(EmptyIcon, { className: "notion-board-th-empty" }), (schema === null || schema === void 0 ? void 0 : schema.name) ? `No ${schema.name}` : "No Select"] }), /* @__PURE__ */ jsx("span", {
										className: "notion-board-th-count",
										children: group.total
									})]
								})
							}, index);
						})
					})
				}),
				/* @__PURE__ */ jsx("div", { className: "notion-board-header-placeholder" }),
				/* @__PURE__ */ jsx("div", {
					className: "notion-board-body",
					children: boardGroups.map((p, index) => {
						var _board_columns2, _p$value, _p$value2, _p$value3, _group$blockIds;
						if (!((_board_columns2 = collectionData.board_columns) === null || _board_columns2 === void 0 ? void 0 : _board_columns2.results)) return null;
						if (!(p === null || p === void 0 || (_p$value = p.value) === null || _p$value === void 0 ? void 0 : _p$value.type)) return null;
						const schema = collection.schema[p.property];
						const group = collectionData[`results:${p === null || p === void 0 || (_p$value2 = p.value) === null || _p$value2 === void 0 ? void 0 : _p$value2.type}:${(p === null || p === void 0 || (_p$value3 = p.value) === null || _p$value3 === void 0 ? void 0 : _p$value3.value) || "uncategorized"}`];
						if (!group || !schema || p.hidden) return null;
						return /* @__PURE__ */ jsx("div", {
							className: "notion-board-group",
							children: (_group$blockIds = group.blockIds) === null || _group$blockIds === void 0 ? void 0 : _group$blockIds.map((blockId) => {
								var _collectionView$forma5;
								const block = getBlockValue(recordMap.block[blockId]);
								if (!block) return null;
								return /* @__PURE__ */ jsx(CollectionCard, {
									className: "notion-board-group-card",
									collection,
									block,
									cover: board_cover,
									coverSize: board_cover_size,
									coverAspect: board_cover_aspect,
									properties: (_collectionView$forma5 = collectionView.format) === null || _collectionView$forma5 === void 0 ? void 0 : _collectionView$forma5.board_properties
								}, blockId);
							})
						}, index);
					})
				})
			]
		})
	});
}

//#endregion
//#region src/third-party/collection-view-gallery.tsx
const defaultBlockIds$2 = [];
function CollectionViewGallery({ collection, collectionView, collectionData }) {
	var _collectionView$forma, _ref, _collectionData$colle, _collectionData$colle2, _collectionData;
	if (collectionView === null || collectionView === void 0 || (_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.collection_group_by) return getCollectionGroups(collection, collectionView, collectionData).map((group, index) => /* @__PURE__ */ jsx(CollectionGroup, {
		...group,
		collectionViewComponent: Gallery
	}, index));
	const blockIds = ((_ref = (_collectionData$colle = (_collectionData$colle2 = collectionData.collection_group_results) === null || _collectionData$colle2 === void 0 ? void 0 : _collectionData$colle2.blockIds) !== null && _collectionData$colle !== void 0 ? _collectionData$colle : (_collectionData = collectionData["results:relation:uncategorized"]) === null || _collectionData === void 0 ? void 0 : _collectionData.blockIds) !== null && _ref !== void 0 ? _ref : collectionData.blockIds) || defaultBlockIds$2;
	return /* @__PURE__ */ jsx(Gallery, {
		collectionView,
		collection,
		blockIds
	});
}
function Gallery({ blockIds, collectionView, collection }) {
	const { recordMap } = useNotionContext();
	const { gallery_cover = { type: "none" }, gallery_cover_size = "medium", gallery_cover_aspect = "cover", inline_collection_first_load_limit } = collectionView.format || {};
	const [isExpanded, setIsExpanded] = React.useState(false);
	const loadLimit = inline_collection_first_load_limit === null || inline_collection_first_load_limit === void 0 ? void 0 : inline_collection_first_load_limit.limit;
	const showLoadMore = typeof loadLimit === "number" && !isExpanded && ((blockIds === null || blockIds === void 0 ? void 0 : blockIds.length) || 0) > loadLimit;
	const visibleBlockIds = showLoadMore ? blockIds === null || blockIds === void 0 ? void 0 : blockIds.slice(0, loadLimit) : blockIds;
	return /* @__PURE__ */ jsxs("div", {
		className: "notion-gallery",
		children: [/* @__PURE__ */ jsx("div", {
			className: "notion-gallery-view",
			children: /* @__PURE__ */ jsx("div", {
				className: cs("notion-gallery-grid", `notion-gallery-grid-size-${gallery_cover_size}`),
				children: visibleBlockIds === null || visibleBlockIds === void 0 ? void 0 : visibleBlockIds.map((blockId) => {
					var _collectionView$forma2;
					const block = getBlockValue(recordMap.block[blockId]);
					if (!block) return null;
					return /* @__PURE__ */ jsx(CollectionCard, {
						collection,
						block,
						cover: gallery_cover,
						coverSize: gallery_cover_size,
						coverAspect: gallery_cover_aspect,
						properties: (_collectionView$forma2 = collectionView.format) === null || _collectionView$forma2 === void 0 ? void 0 : _collectionView$forma2.gallery_properties
					}, blockId);
				})
			})
		}), showLoadMore && /* @__PURE__ */ jsxs("div", {
			className: "notion-collection-load-more",
			onClick: () => setIsExpanded(true),
			children: [/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 24 24",
				height: "16",
				width: "16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("path", { d: "M12 5v14" }), /* @__PURE__ */ jsx("path", { d: "m19 12-7 7-7-7" })]
			}), "Load more"]
		})]
	});
}

//#endregion
//#region src/third-party/collection-view-list.tsx
const defaultBlockIds$1 = [];
function CollectionViewList({ collection, collectionView, collectionData }) {
	var _collectionView$forma, _collectionData$colle, _collectionData$colle2;
	if (collectionView === null || collectionView === void 0 || (_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.collection_group_by) return getCollectionGroups(collection, collectionView, collectionData).map((group, key) => /* @__PURE__ */ jsx(CollectionGroup, {
		...group,
		collectionViewComponent: List
	}, key));
	const blockIds = ((_collectionData$colle = (_collectionData$colle2 = collectionData.collection_group_results) === null || _collectionData$colle2 === void 0 ? void 0 : _collectionData$colle2.blockIds) !== null && _collectionData$colle !== void 0 ? _collectionData$colle : collectionData.blockIds) || defaultBlockIds$1;
	return /* @__PURE__ */ jsx(List, {
		blockIds,
		collection,
		collectionView
	});
}
function List({ blockIds = [], collection, collectionView }) {
	const { components, recordMap, mapPageUrl } = useNotionContext();
	const [isExpanded, setIsExpanded] = React.useState(false);
	const { inline_collection_first_load_limit } = collectionView.format || {};
	const loadLimit = inline_collection_first_load_limit === null || inline_collection_first_load_limit === void 0 ? void 0 : inline_collection_first_load_limit.limit;
	const showLoadMore = typeof loadLimit === "number" && !isExpanded && ((blockIds === null || blockIds === void 0 ? void 0 : blockIds.length) || 0) > loadLimit;
	const visibleBlockIds = showLoadMore ? blockIds === null || blockIds === void 0 ? void 0 : blockIds.slice(0, loadLimit) : blockIds;
	return /* @__PURE__ */ jsxs("div", {
		className: "notion-list-collection",
		children: [/* @__PURE__ */ jsx("div", {
			className: "notion-list-view",
			children: /* @__PURE__ */ jsx("div", {
				className: "notion-list-body",
				children: visibleBlockIds === null || visibleBlockIds === void 0 ? void 0 : visibleBlockIds.map((blockId) => {
					var _block$properties, _collectionView$forma2;
					const block = getBlockValue(recordMap.block[blockId]);
					if (!block) return null;
					const titleSchema = collection.schema.title;
					const titleData = block === null || block === void 0 || (_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties.title;
					return /* @__PURE__ */ jsxs(components.PageLink, {
						className: "notion-list-item notion-page-link",
						href: mapPageUrl(block.id),
						children: [/* @__PURE__ */ jsxs("div", {
							className: "notion-list-item-title",
							children: [/* @__PURE__ */ jsx(PageIcon, {
								block,
								className: "notion-page-title-icon",
								hideDefaultIcon: true
							}), /* @__PURE__ */ jsx(Property, {
								schema: titleSchema,
								data: titleData,
								block,
								collection,
								linkToTitlePage: false
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "notion-list-item-body",
							children: (_collectionView$forma2 = collectionView.format) === null || _collectionView$forma2 === void 0 || (_collectionView$forma2 = _collectionView$forma2.list_properties) === null || _collectionView$forma2 === void 0 ? void 0 : _collectionView$forma2.filter((p) => p.visible && p.property !== "title").map((p) => {
								var _block$properties2;
								const schema = collection.schema[p.property];
								const data = block && ((_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2[p.property]);
								if (!schema) return null;
								return /* @__PURE__ */ jsx("div", {
									className: "notion-list-item-property",
									children: /* @__PURE__ */ jsx(Property, {
										schema,
										data,
										block,
										collection
									})
								}, p.property);
							})
						})]
					}, blockId);
				})
			})
		}), showLoadMore && /* @__PURE__ */ jsxs("div", {
			className: "notion-collection-load-more",
			onClick: () => setIsExpanded(true),
			children: [/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 24 24",
				height: "16",
				width: "16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("path", { d: "M12 5v14" }), /* @__PURE__ */ jsx("path", { d: "m19 12-7 7-7-7" })]
			}), "Load more"]
		})]
	});
}

//#endregion
//#region src/third-party/react-use.ts
const noop = () => {};
function on(obj, ...args) {
	if (obj && obj.addEventListener) obj.addEventListener(...args);
}
function off(obj, ...args) {
	if (obj && obj.removeEventListener) obj.removeEventListener(...args);
}
const isBrowser = !!globalThis.window;
const useWindowSize = (initialWidth = Infinity, initialHeight = Infinity) => {
	const [state, setState] = useRafState({
		width: isBrowser ? globalThis.window.innerWidth : initialWidth,
		height: isBrowser ? globalThis.window.innerHeight : initialHeight
	});
	useEffect(() => {
		if (isBrowser) {
			const handler = () => {
				setState({
					width: globalThis.window.innerWidth,
					height: globalThis.window.innerHeight
				});
			};
			on(globalThis.window, "resize", handler);
			return () => {
				off(globalThis.window, "resize", handler);
			};
		}
	});
	return state;
};
const useEffectOnce = (effect) => {
	useEffect(effect);
};
const useUnmount = (fn) => {
	const fnRef = useRef(fn);
	fnRef.current = fn;
	useEffectOnce(() => () => fnRef.current());
};
const useRafState = (initialState) => {
	const frame = useRef(0);
	const [state, setState] = useState(initialState);
	const setRafState = useCallback((value) => {
		cancelAnimationFrame(frame.current);
		frame.current = requestAnimationFrame(() => {
			setState(value);
		});
	}, []);
	useUnmount(() => {
		cancelAnimationFrame(frame.current);
	});
	return [state, setRafState];
};
const useLocalStorage = (key, initialValue, options) => {
	if (!isBrowser) return [
		initialValue,
		noop,
		noop
	];
	if (!key) throw new Error("useLocalStorage key may not be falsy");
	const deserializer = options ? options.raw ? (value) => value : options.deserializer : JSON.parse;
	const initializer = useRef((key) => {
		try {
			const serializer = options ? options.raw ? String : options.serializer : JSON.stringify;
			const localStorageValue = localStorage.getItem(key);
			if (localStorageValue !== null) return deserializer(localStorageValue);
			else {
				if (initialValue) localStorage.setItem(key, serializer(initialValue));
				return initialValue;
			}
		} catch (_unused) {
			return initialValue;
		}
	});
	const [state, setState] = useState(() => initializer.current(key));
	useLayoutEffect(() => setState(initializer.current(key)), [key]);
	return [
		state,
		useCallback((valOrFunc) => {
			try {
				const newState = typeof valOrFunc === "function" ? valOrFunc(state) : valOrFunc;
				if (newState === void 0) return;
				let value;
				if (options) if (options.raw) if (typeof newState === "string") value = newState;
				else value = JSON.stringify(newState);
				else if (options.serializer) value = options.serializer(newState);
				else value = JSON.stringify(newState);
				else value = JSON.stringify(newState);
				localStorage.setItem(key, value);
				setState(deserializer(value));
			} catch (_unused2) {}
		}, [key, setState]),
		useCallback(() => {
			try {
				localStorage.removeItem(key);
				setState(void 0);
			} catch (_unused3) {}
		}, [key, setState])
	];
};
const useClientStyle = (clientStyle, serverStyle = {}) => {
	const [isMounted, setIsMounted] = useState(false);
	useEffect(() => {
		setIsMounted(true);
	}, []);
	return isMounted ? clientStyle : serverStyle;
};

//#endregion
//#region src/third-party/table-cell-tooltip.tsx
/**
* A lightweight tooltip that appears when hovering over truncated
* (nowrap) table cells. Uses a single portal element for all cells,
* positioned dynamically based on the hovered cell's bounding rect.
*
* Uses delegated event handling on the table body to avoid per-cell
* listeners.
*/
function TableCellTooltip({ tableRef }) {
	const [tooltip, setTooltip] = React.useState(null);
	const hideTimeout = React.useRef(void 0);
	React.useEffect(() => {
		const tableEl = tableRef.current;
		if (!tableEl) return;
		function handleMouseEnter(e) {
			var _closest, _ref;
			const cell = (_closest = (_ref = e.target).closest) === null || _closest === void 0 ? void 0 : _closest.call(_ref, ".notion-table-cell-nowrap");
			if (!cell) return;
			if (cell.classList.contains("notion-table-cell-url")) return;
			let isTruncated = cell.scrollWidth > cell.clientWidth;
			let tooltipEl = cell;
			if (!isTruncated) {
				const selectItem = cell.querySelector(".notion-property-select-item, .notion-property-multi_select-item");
				if (selectItem && selectItem.scrollWidth > selectItem.clientWidth) {
					isTruncated = true;
					tooltipEl = selectItem;
				}
			}
			if (!isTruncated) return;
			if (hideTimeout.current) {
				clearTimeout(hideTimeout.current);
				hideTimeout.current = void 0;
			}
			const rect = cell.getBoundingClientRect();
			setTooltip({
				html: tooltipEl.innerHTML,
				rect
			});
		}
		function handleMouseLeave(e) {
			var _closest2, _ref2;
			if (!((_closest2 = (_ref2 = e.target).closest) === null || _closest2 === void 0 ? void 0 : _closest2.call(_ref2, ".notion-table-cell-nowrap"))) return;
			hideTimeout.current = window.setTimeout(() => {
				setTooltip(null);
			}, 50);
		}
		tableEl.addEventListener("mouseenter", handleMouseEnter, true);
		tableEl.addEventListener("mouseleave", handleMouseLeave, true);
		return () => {
			tableEl.removeEventListener("mouseenter", handleMouseEnter, true);
			tableEl.removeEventListener("mouseleave", handleMouseLeave, true);
			if (hideTimeout.current) clearTimeout(hideTimeout.current);
		};
	}, [tableRef]);
	if (!tooltip || typeof document === "undefined") return null;
	const style = {
		position: "fixed",
		left: tooltip.rect.left,
		top: tooltip.rect.top - 6,
		transform: "translateY(-100%)",
		minWidth: tooltip.rect.width,
		maxWidth: "calc(100vw - 24px)",
		zIndex: 100,
		background: "rgb(44, 44, 43)",
		color: "rgb(240, 239, 237)",
		borderRadius: 6,
		padding: "5px 8px",
		fontSize: 12,
		lineHeight: 1.4,
		whiteSpace: "normal",
		wordBreak: "break-word",
		boxShadow: "rgba(0,0,0,0.08) 0 4px 12px -2px, rgba(255,255,255,0.05) 0 0 0 1px inset",
		pointerEvents: "none",
		opacity: 1,
		transition: "opacity 50ms ease-out"
	};
	return createPortal(/* @__PURE__ */ jsx("div", {
		className: "notion-table-cell-tooltip",
		style,
		dangerouslySetInnerHTML: { __html: tooltip.html }
	}), document.body);
}

//#endregion
//#region src/third-party/collection-view-table.tsx
const defaultBlockIds = [];
function CollectionViewTable({ collection, collectionView, collectionData, padding, width }) {
	var _collectionView$forma, _collectionData$colle, _collectionData$colle2;
	if (collectionView === null || collectionView === void 0 || (_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.collection_group_by) return getCollectionGroups(collection, collectionView, collectionData).map((group, index) => /* @__PURE__ */ jsx(CollectionGroup, {
		...group,
		padding,
		width,
		collectionViewComponent: (props) => /* @__PURE__ */ jsx(Table, {
			...props,
			padding,
			width
		}),
		summaryProps: { style: {
			paddingLeft: padding,
			paddingRight: padding
		} }
	}, index));
	const blockIds = ((_collectionData$colle = (_collectionData$colle2 = collectionData.collection_group_results) === null || _collectionData$colle2 === void 0 ? void 0 : _collectionData$colle2.blockIds) !== null && _collectionData$colle !== void 0 ? _collectionData$colle : collectionData.blockIds) || defaultBlockIds;
	return /* @__PURE__ */ jsx(Table, {
		blockIds,
		collection,
		collectionView,
		padding,
		width
	});
}
function Table({ blockIds = [], collection, collectionView, width, padding }) {
	var _collectionView$forma2, _collectionView$forma3, _collectionView$forma4;
	const { recordMap, linkTableTitleProperties } = useNotionContext();
	const [isExpanded, setIsExpanded] = React.useState(false);
	const tableWrap = (_collectionView$forma2 = (_collectionView$forma3 = collectionView.format) === null || _collectionView$forma3 === void 0 ? void 0 : _collectionView$forma3.table_wrap) !== null && _collectionView$forma2 !== void 0 ? _collectionView$forma2 : false;
	const tableRef = React.useRef(null);
	const { inline_collection_first_load_limit } = collectionView.format || {};
	const loadLimit = inline_collection_first_load_limit === null || inline_collection_first_load_limit === void 0 ? void 0 : inline_collection_first_load_limit.limit;
	const showLoadMore = typeof loadLimit === "number" && !isExpanded && ((blockIds === null || blockIds === void 0 ? void 0 : blockIds.length) || 0) > loadLimit;
	const visibleBlockIds = showLoadMore ? blockIds === null || blockIds === void 0 ? void 0 : blockIds.slice(0, loadLimit) : blockIds;
	const tableStyle = useClientStyle({
		width,
		maxWidth: width
	}, { visibility: "hidden" });
	const tableViewStyle = useClientStyle({
		paddingLeft: padding,
		paddingRight: padding
	});
	let properties = [];
	if ((_collectionView$forma4 = collectionView.format) === null || _collectionView$forma4 === void 0 ? void 0 : _collectionView$forma4.table_properties) properties = collectionView.format.table_properties.filter((p) => p.visible && collection.schema[p.property]);
	else properties = [{ property: "title" }].concat(Object.keys(collection.schema).filter((p) => p !== "title").map((property) => ({ property })));
	return /* @__PURE__ */ jsxs("div", {
		className: "notion-table",
		style: tableStyle,
		ref: tableRef,
		children: [/* @__PURE__ */ jsx("div", {
			className: "notion-table-view",
			style: tableViewStyle,
			children: !!properties.length && /* @__PURE__ */ jsxs(Fragment, { children: [
				/* @__PURE__ */ jsx("div", {
					className: "notion-table-header",
					children: /* @__PURE__ */ jsx("div", {
						className: "notion-table-header-inner",
						children: properties.map((p) => {
							var _collection$schema;
							const schema = (_collection$schema = collection.schema) === null || _collection$schema === void 0 ? void 0 : _collection$schema[p.property];
							const isTitle = p.property === "title";
							const style = {};
							if (p.width) style.width = p.width;
							else if (isTitle) style.width = 280;
							else style.width = 200;
							return /* @__PURE__ */ jsx("div", {
								className: "notion-table-th",
								children: /* @__PURE__ */ jsx("div", {
									className: "notion-table-view-header-cell",
									style,
									children: /* @__PURE__ */ jsx("div", {
										className: "notion-table-view-header-cell-inner",
										children: schema && /* @__PURE__ */ jsx(CollectionColumnTitle, { schema })
									})
								})
							}, p.property);
						})
					})
				}),
				/* @__PURE__ */ jsx("div", { className: "notion-table-header-placeholder" }),
				/* @__PURE__ */ jsx("div", {
					className: "notion-table-body",
					children: visibleBlockIds === null || visibleBlockIds === void 0 ? void 0 : visibleBlockIds.map((blockId) => /* @__PURE__ */ jsx("div", {
						className: "notion-table-row",
						children: properties.map((p) => {
							var _collection$schema2, _block$properties, _p$wrap;
							const schema = (_collection$schema2 = collection.schema) === null || _collection$schema2 === void 0 ? void 0 : _collection$schema2[p.property];
							const block = getBlockValue(recordMap.block[blockId]);
							const data = block === null || block === void 0 || (_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties[p.property];
							const isTitle = p.property === "title";
							const style = {};
							if (p.width) style.width = p.width;
							else if (isTitle) style.width = 280;
							else style.width = 200;
							const cellWrap = (_p$wrap = p.wrap) !== null && _p$wrap !== void 0 ? _p$wrap : tableWrap;
							return /* @__PURE__ */ jsx("div", {
								className: cs("notion-table-cell", `notion-table-cell-${schema === null || schema === void 0 ? void 0 : schema.type}`, !cellWrap && "notion-table-cell-nowrap"),
								style,
								children: /* @__PURE__ */ jsx(Property, {
									schema,
									data,
									block,
									collection,
									linkToTitlePage: linkTableTitleProperties
								})
							}, p.property);
						})
					}, blockId))
				}),
				/* @__PURE__ */ jsx(TableCellTooltip, { tableRef })
			] })
		}), showLoadMore && /* @__PURE__ */ jsxs("div", {
			className: "notion-collection-load-more",
			onClick: () => setIsExpanded(true),
			children: [/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 24 24",
				height: "16",
				width: "16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ jsx("path", { d: "M12 5v14" }), /* @__PURE__ */ jsx("path", { d: "m19 12-7 7-7-7" })]
			}), "Load more"]
		})]
	});
}

//#endregion
//#region src/third-party/collection-view.tsx
function CollectionViewImpl(props) {
	const { collectionView } = props;
	switch (collectionView.type) {
		case "table": return /* @__PURE__ */ jsx(CollectionViewTable, { ...props });
		case "gallery": return /* @__PURE__ */ jsx(CollectionViewGallery, { ...props });
		case "list": return /* @__PURE__ */ jsx(CollectionViewList, { ...props });
		case "board": return /* @__PURE__ */ jsx(CollectionViewBoard, { ...props });
		default:
			console.warn("unsupported collection view", collectionView);
			return null;
	}
}
const CollectionView = React.memo(CollectionViewImpl);

//#endregion
//#region src/third-party/collection.tsx
const isServer = !globalThis.window;
function Collection({ block, className, ctx }) {
	/**
	* NOTE: there is a weird side effect of us using multiple bundles for
	* collections, where `useNotionContext` returns a *different* context than for
	* the main bundle.
	*
	* This is due to `React.createContext` being called in each bundle which includes
	* `../context.ts`.
	*
	* To circumvent this issue, we're passing the context value directly to
	* `Collection` so all children have the correct context values.
	*/
	const context = React.useMemo(() => ({ ...ctx }), [ctx]);
	if (block.type === "page") {
		if (block.parent_table !== "collection") return null;
		return /* @__PURE__ */ jsx(NotionContextProvider, {
			...context,
			children: /* @__PURE__ */ jsx("div", {
				className: "notion-collection-page-properties",
				children: /* @__PURE__ */ jsx(CollectionRow, {
					block,
					pageHeader: true,
					className
				})
			})
		});
	} else return /* @__PURE__ */ jsx(NotionContextProvider, {
		...context,
		children: /* @__PURE__ */ jsx(CollectionViewBlock, {
			block,
			className
		})
	});
}
function CollectionViewBlock({ block, className }) {
	var _recordMap$collection, _block$format, _collectionView$forma;
	const { recordMap, showCollectionViewDropdown } = useNotionContext();
	const { view_ids: viewIds } = block;
	const collectionId = getBlockCollectionId(block, recordMap);
	const [isMounted, setIsMounted] = React.useState(false);
	React.useEffect(() => {
		setIsMounted(true);
	}, []);
	const defaultCollectionViewId = viewIds[0];
	const [collectionState, setCollectionState] = useLocalStorage(block.id, { collectionViewId: defaultCollectionViewId });
	const collectionViewId = isMounted && viewIds.find((id) => id && id === (collectionState === null || collectionState === void 0 ? void 0 : collectionState.collectionViewId)) || defaultCollectionViewId;
	const onChangeView = React.useCallback((collectionViewId) => {
		console.log("change collection view", collectionViewId);
		setCollectionState({
			...collectionState,
			collectionViewId
		});
	}, [collectionState, setCollectionState]);
	let { width: windowWidth } = useWindowSize();
	if (isServer) windowWidth = 1024;
	const collection = getBlockValue(recordMap.collection[collectionId]);
	const collectionView = getBlockValue(recordMap.collection_view[collectionViewId]);
	const collectionData = (_recordMap$collection = recordMap.collection_query[collectionId]) === null || _recordMap$collection === void 0 ? void 0 : _recordMap$collection[collectionViewId];
	const parentPage = getBlockParentPage(block, recordMap);
	const { width, padding } = React.useMemo(() => {
		var _parentPage$format;
		const style = {};
		if ((collectionView === null || collectionView === void 0 ? void 0 : collectionView.type) !== "table" && (collectionView === null || collectionView === void 0 ? void 0 : collectionView.type) !== "board") return {
			style,
			width: 0,
			padding: 0
		};
		const width = windowWidth;
		const maxNotionBodyWidth = 708;
		let notionBodyWidth = maxNotionBodyWidth;
		if (parentPage === null || parentPage === void 0 || (_parentPage$format = parentPage.format) === null || _parentPage$format === void 0 ? void 0 : _parentPage$format.page_full_width) notionBodyWidth = Math.trunc(width - 2 * Math.min(96, width * .08));
		else notionBodyWidth = width < maxNotionBodyWidth ? Math.trunc(width - width * .02) : maxNotionBodyWidth;
		const padding = isServer && !isMounted ? 96 : Math.trunc((width - notionBodyWidth) / 2);
		style.paddingLeft = padding;
		style.paddingRight = padding;
		return {
			style,
			width,
			padding
		};
	}, [
		windowWidth,
		parentPage,
		collectionView === null || collectionView === void 0 ? void 0 : collectionView.type,
		isMounted
	]);
	if (!(collection && collectionView && collectionData)) {
		console.warn("skipping missing collection view for block", block.id, {
			collectionId,
			collectionViewId,
			collectionView,
			collectionData,
			recordMap
		});
		return null;
	}
	const title = getTextContent(collection.name).trim();
	const showTitle = ((_block$format = block.format) === null || _block$format === void 0 ? void 0 : _block$format.hide_inline_collection_name) !== true && ((_collectionView$forma = collectionView.format) === null || _collectionView$forma === void 0 ? void 0 : _collectionView$forma.hide_linked_collection_name) !== true && title;
	if (collection.icon) block.format = {
		...block.format,
		page_icon: collection.icon
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", { children: viewIds.length > 1 && showCollectionViewDropdown && /* @__PURE__ */ jsx(CollectionViewTabs, {
		collectionViewId,
		viewIds,
		onChangeView
	}) }), showTitle && /* @__PURE__ */ jsx("div", {
		className: "notion-collection-header",
		children: /* @__PURE__ */ jsxs("div", {
			className: "notion-collection-header-title",
			children: [/* @__PURE__ */ jsx(PageIcon, {
				block,
				className: "notion-page-title-icon",
				hideDefaultIcon: true
			}), title]
		})
	})] }), /* @__PURE__ */ jsx("div", {
		className: cs("notion-collection", className),
		children: /* @__PURE__ */ jsx(CollectionView, {
			collection,
			collectionView,
			collectionData,
			padding,
			width
		})
	})] });
}
function CollectionViewTabs({ collectionViewId, viewIds, onChangeView }) {
	const { recordMap } = useNotionContext();
	return /* @__PURE__ */ jsx("div", {
		className: "notion-collection-view-tabs-row",
		children: viewIds.map((viewId) => /* @__PURE__ */ jsx("button", {
			onClick: () => onChangeView(viewId),
			className: cs("notion-collection-view-tabs-content-item", collectionViewId === viewId && "notion-collection-view-tabs-content-item-active"),
			children: /* @__PURE__ */ jsx(CollectionViewColumnDesc, { collectionView: getBlockValue(recordMap.collection_view[viewId]) })
		}, viewId))
	});
}
function CollectionViewColumnDesc({ collectionView, className, children, ...rest }) {
	if (!collectionView) return null;
	const { type } = collectionView;
	const name = collectionView.name || `${type[0].toUpperCase()}${type.slice(1)} view`;
	return /* @__PURE__ */ jsxs("div", {
		className: cs("notion-collection-view-type", className),
		...rest,
		children: [
			/* @__PURE__ */ jsx(CollectionViewIcon, {
				className: "notion-collection-view-type-icon",
				type
			}),
			/* @__PURE__ */ jsx("span", {
				className: "notion-collection-view-type-title",
				children: name
			}),
			children
		]
	});
}

//#endregion
export { Collection, PropertyImplMemo as Property };
//# sourceMappingURL=collection.js.map