import { defaultMapImageUrl, defaultMapPageUrl, formatDate, formatNotionDateTime, getBlockCollectionId, getBlockIcon, getBlockParentPage, getBlockTitle, getBlockValue, getListNestingLevel, getListNumber, getListStyle, getPageBreadcrumbs, getPageTableOfContents, getSignedFileUrl, getTextContent, isPublicNotionBlock, isUrl, normalizeUrl, notionImageProxyOrigin, parsePageId, resolveDefaultImageUrl, uuidToId } from "notion-utils";
import * as React$1 from "react";
import React from "react";
import "notion-types";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Img } from "react-image";
import { useHotkeys } from "react-hotkeys-hook";
import isEqual from "react-fast-compare";
import mediumZoom from "@fisch0920/medium-zoom";

//#region \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
			key = keys[i];
			if (!__hasOwnProp.call(to, key) && key !== except) {
				__defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));

//#endregion
//#region src/utils.ts
const cs = (...classes) => classes.filter((a) => !!a).join(" ");
const getHashFragmentValue = (url) => {
	return url.includes("#") ? url.replace(/^.+(#.+)$/, "$1") : "";
};
const isBrowser = !!globalThis.window;
const youtubeDomains = /* @__PURE__ */ new Set([
	"youtu.be",
	"youtube.com",
	"www.youtube.com",
	"youtube-nocookie.com",
	"www.youtube-nocookie.com"
]);
const getYoutubeId = (url) => {
	try {
		var _match$;
		const { hostname } = new URL(url);
		if (!youtubeDomains.has(hostname)) return null;
		const match = url.match(/^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/i);
		if (match && ((_match$ = match[2]) === null || _match$ === void 0 ? void 0 : _match$.length) === 11) return match[2];
	} catch (_unused) {}
	return null;
};
const getUrlParams = (url) => {
	try {
		const { searchParams } = new URL(url);
		const result = {};
		for (const [key, value] of searchParams.entries()) result[key] = value;
		return result;
	} catch (_unused2) {}
};

//#endregion
//#region src/components/lazy-image.tsx
/**
* Progressive, lazy images modeled after Medium's LQIP technique.
*/
function LazyImage({ src, alt, className, style, zoomable = false, priority = false, unoptimized = false, fill = false, sizes, height, ...rest }) {
	var _recordMap$preview_im, _recordMap$preview_im2, _recordMap$preview_im3;
	const { recordMap, zoom, previewImages, forceCustomImages, components } = useNotionContext();
	const zoomRef = React.useRef(zoom ? zoom.clone() : null);
	const [loadedSrc, setLoadedSrc] = React.useState(null);
	const isLoaded = loadedSrc === src;
	const previewImage = previewImages ? (_recordMap$preview_im = recordMap === null || recordMap === void 0 || (_recordMap$preview_im2 = recordMap.preview_images) === null || _recordMap$preview_im2 === void 0 ? void 0 : _recordMap$preview_im2[src]) !== null && _recordMap$preview_im !== void 0 ? _recordMap$preview_im : recordMap === null || recordMap === void 0 || (_recordMap$preview_im3 = recordMap.preview_images) === null || _recordMap$preview_im3 === void 0 ? void 0 : _recordMap$preview_im3[normalizeUrl(src)] : null;
	const onLoad = React.useCallback((e) => {
		setLoadedSrc(src !== null && src !== void 0 ? src : null);
		if (zoomable && (e.target.src || e.target.srcset)) {
			if (zoomRef.current) zoomRef.current.attach(e.target);
		}
	}, [
		src,
		zoomRef,
		zoomable
	]);
	if (previewImage) {
		const aspectRatio = previewImage.originalHeight / previewImage.originalWidth;
		if (components.Image) {
			const useBlurPlaceholder = previewImage.originalWidth >= 40 && previewImage.originalHeight >= 40;
			return /* @__PURE__ */ jsx(components.Image, {
				src,
				alt,
				style,
				className,
				width: fill ? void 0 : previewImage.originalWidth,
				height: fill ? void 0 : previewImage.originalHeight,
				fill,
				sizes,
				blurDataURL: useBlurPlaceholder ? previewImage.dataURIBase64 : void 0,
				placeholder: useBlurPlaceholder ? "blur" : void 0,
				priority,
				unoptimized,
				onLoad
			});
		}
		const wrapperStyle = { width: "100%" };
		const imgStyle = {};
		if (height) wrapperStyle.height = height;
		else {
			imgStyle.position = "absolute";
			wrapperStyle.paddingBottom = `${aspectRatio * 100}%`;
		}
		return /* @__PURE__ */ jsxs("div", {
			className: cs("lazy-image-wrapper", isLoaded && "lazy-image-loaded", className),
			style: wrapperStyle,
			children: [/* @__PURE__ */ jsx("img", {
				className: "lazy-image-preview",
				src: previewImage.dataURIBase64,
				alt: "",
				"aria-hidden": "true",
				style,
				decoding: "async"
			}), /* @__PURE__ */ jsx("img", {
				className: "lazy-image-real",
				src,
				alt,
				style: {
					...style,
					...imgStyle
				},
				width: previewImage.originalWidth,
				height: previewImage.originalHeight,
				decoding: "async",
				loading: priority ? "eager" : "lazy",
				fetchPriority: priority ? "high" : void 0,
				onLoad,
				...rest
			})]
		});
	} else {
		if (components.Image && (fill || forceCustomImages)) return /* @__PURE__ */ jsx(components.Image, {
			src,
			alt,
			className,
			style,
			height: fill ? void 0 : height,
			fill: fill || void 0,
			sizes,
			priority,
			unoptimized,
			onLoad
		});
		return /* @__PURE__ */ jsx("img", {
			className,
			style,
			src,
			alt,
			loading: priority ? "eager" : "lazy",
			fetchPriority: priority ? "high" : void 0,
			decoding: "async",
			onLoad,
			...rest
		});
	}
}

//#endregion
//#region src/components/lite-youtube-embed.tsx
const qs = (params) => {
	return Object.keys(params).map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`).join("&");
};
const resolutions = [
	120,
	320,
	480,
	640,
	1280
];
const resolutionMap = {
	120: "default",
	320: "mqdefault",
	480: "hqdefault",
	640: "sddefault",
	1280: "maxresdefault"
};
const resolutionSizes = resolutions.map((resolution) => `(max-width: ${resolution}px) ${resolution}px`).join(", ");
function getPosterUrl(id, resolution = 480, type = "jpg") {
	if (type === "webp") return `https://i.ytimg.com/vi_webp/${id}/${resolutionMap[resolution]}.webp`;
	return `https://i.ytimg.com/vi/${id}/${resolutionMap[resolution]}.jpg`;
}
function generateSrcSet(id, type = "jpg") {
	return resolutions.map((resolution) => `${getPosterUrl(id, resolution, type)} ${resolution}w`).join(", ");
}
function LiteYouTubeEmbed({ id, defaultPlay = false, mute = false, lazyImage = false, iframeTitle = "YouTube video", alt = "Video preview", params = {}, adLinksPreconnect = true, style, className }) {
	const muteParam = mute || defaultPlay ? "1" : "0";
	const queryString = React.useMemo(() => qs({
		autoplay: "1",
		mute: muteParam,
		...params
	}), [muteParam, params]);
	const ytUrl = "https://www.youtube-nocookie.com";
	const iframeSrc = `${ytUrl}/embed/${id}?${queryString}`;
	const [isPreconnected, setIsPreconnected] = React.useState(false);
	const [iframeInitialized, setIframeInitialized] = React.useState(defaultPlay);
	const [isIframeLoaded, setIsIframeLoaded] = React.useState(false);
	const warmConnections = React.useCallback(() => {
		if (isPreconnected) return;
		setIsPreconnected(true);
	}, [isPreconnected]);
	const onLoadIframe = React.useCallback(() => {
		if (iframeInitialized) return;
		setIframeInitialized(true);
	}, [iframeInitialized]);
	const onIframeLoaded = React.useCallback(() => {
		setIsIframeLoaded(true);
	}, []);
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("link", {
			rel: "preload",
			as: "image",
			href: getPosterUrl(id),
			imageSrcSet: generateSrcSet(id, "webp"),
			imageSizes: resolutionSizes
		}),
		isPreconnected && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("link", {
			rel: "preconnect",
			href: ytUrl
		}), /* @__PURE__ */ jsx("link", {
			rel: "preconnect",
			href: "https://www.google.com"
		})] }),
		isPreconnected && adLinksPreconnect && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("link", {
			rel: "preconnect",
			href: "https://static.doubleclick.net"
		}), /* @__PURE__ */ jsx("link", {
			rel: "preconnect",
			href: "https://googleads.g.doubleclick.net"
		})] }),
		/* @__PURE__ */ jsxs("div", {
			onClick: onLoadIframe,
			onPointerOver: warmConnections,
			className: cs("notion-yt-lite", isIframeLoaded && "notion-yt-loaded", iframeInitialized && "notion-yt-initialized", className),
			style,
			children: [
				/* @__PURE__ */ jsxs("picture", { children: [resolutions.map((resolution) => /* @__PURE__ */ jsx("source", {
					srcSet: `${getPosterUrl(id, resolution, "webp")} ${resolution}w`,
					media: `(max-width: ${resolution}px)`,
					type: "image/webp"
				}, resolution)), /* @__PURE__ */ jsx("img", {
					src: getPosterUrl(id),
					className: "notion-yt-thumbnail",
					loading: lazyImage ? "lazy" : void 0,
					alt
				})] }),
				/* @__PURE__ */ jsx("div", { className: "notion-yt-playbtn" }),
				iframeInitialized && /* @__PURE__ */ jsx("iframe", {
					width: "560",
					height: "315",
					frameBorder: "0",
					allow: "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture",
					allowFullScreen: true,
					title: iframeTitle,
					src: iframeSrc,
					onLoad: onIframeLoaded
				})
			]
		})
	] });
}

//#endregion
//#region src/components/asset.tsx
const isServer = !globalThis.window;
const supportedAssetTypes = /* @__PURE__ */ new Set([
	"replit",
	"video",
	"image",
	"embed",
	"figma",
	"typeform",
	"excalidraw",
	"maps",
	"tweet",
	"pdf",
	"gist",
	"codepen",
	"drive"
]);
function Asset({ block, zoomable = true, children }) {
	var _block$properties;
	const { recordMap, mapImageUrl, components } = useNotionContext();
	if (!block || !supportedAssetTypes.has(block.type)) return null;
	const style = {
		position: "relative",
		display: "flex",
		justifyContent: "center",
		alignSelf: "center",
		width: "100%",
		maxWidth: "100%",
		flexDirection: "column"
	};
	const assetStyle = {};
	if (block.format) {
		const { block_aspect_ratio, block_height, block_width, block_full_width, block_page_width, block_preserve_scale } = block.format;
		if (block_full_width || block_page_width) {
			if (block_full_width) style.width = "100vw";
			else style.width = "100%";
			if (block.type === "video") {
				if (block_height) style.height = block_height;
				else if (block_aspect_ratio) style.paddingBottom = `${block_aspect_ratio * 100}%`;
				else if (block_preserve_scale) style.objectFit = "contain";
			} else if (block_aspect_ratio && block.type !== "image") style.paddingBottom = `${block_aspect_ratio * 100}%`;
			else if (block_height) style.height = block_height;
			else if (block_preserve_scale) {
				if (block.type === "image") style.height = "100%";
				else {
					style.paddingBottom = "75%";
					style.minHeight = 100;
				}
			}
		} else {
			var _block$format;
			switch ((_block$format = block.format) === null || _block$format === void 0 ? void 0 : _block$format.block_alignment) {
				case "center":
					style.alignSelf = "center";
					break;
				case "left":
					style.alignSelf = "start";
					break;
				case "right": style.alignSelf = "end";
			}
			if (block_width) style.width = block_width;
			if (block_preserve_scale && block.type !== "image") {
				style.paddingBottom = "50%";
				style.minHeight = 100;
			} else if (block_height && block.type !== "image") style.height = block_height;
		}
		if (block.type === "image") assetStyle.objectFit = "cover";
		else if (block_preserve_scale) assetStyle.objectFit = "contain";
	}
	const originalSource = (_block$properties = block.properties) === null || _block$properties === void 0 || (_block$properties = _block$properties.source) === null || _block$properties === void 0 || (_block$properties = _block$properties[0]) === null || _block$properties === void 0 ? void 0 : _block$properties[0];
	const source = block.type === "image" ? originalSource : getSignedFileUrl(originalSource, block, recordMap.signed_urls);
	if (!source) return null;
	let content = null;
	if (block.type === "tweet") {
		var _src$split;
		const src = source;
		if (!src) return null;
		const id = (_src$split = src.split("?")) === null || _src$split === void 0 || (_src$split = _src$split[0]) === null || _src$split === void 0 ? void 0 : _src$split.split("/").pop();
		if (!id) return null;
		content = /* @__PURE__ */ jsx("div", {
			style: {
				...assetStyle,
				maxWidth: 420,
				width: "100%",
				marginLeft: "auto",
				marginRight: "auto"
			},
			children: /* @__PURE__ */ jsx(components.Tweet, { id })
		});
	} else if (block.type === "pdf") {
		style.overflow = "auto";
		style.background = "rgb(226, 226, 226)";
		style.display = "block";
		if (!style.padding) style.padding = "8px 16px";
		if (!isServer) content = /* @__PURE__ */ jsx(components.Pdf, { file: source });
	} else if (block.type === "embed" || block.type === "video" || block.type === "figma" || block.type === "typeform" || block.type === "gist" || block.type === "maps" || block.type === "excalidraw" || block.type === "codepen" || block.type === "drive" || block.type === "replit") {
		if (block.type === "video" && source && !source.includes("youtube") && !source.includes("youtu.be") && !source.includes("vimeo") && !source.includes("wistia") && !source.includes("loom") && !source.includes("videoask") && !source.includes("getcloudapp") && !source.includes("tella")) {
			style.paddingBottom = void 0;
			content = /* @__PURE__ */ jsx("video", {
				playsInline: true,
				controls: true,
				preload: "metadata",
				style: assetStyle,
				src: source,
				title: block.type
			});
		} else {
			var _block$format2;
			let src = ((_block$format2 = block.format) === null || _block$format2 === void 0 ? void 0 : _block$format2.display_source) || source;
			if (src) {
				const youtubeVideoId = block.type === "video" ? getYoutubeId(src) : null;
				if (youtubeVideoId) {
					const params = getUrlParams(src);
					content = /* @__PURE__ */ jsx(LiteYouTubeEmbed, {
						id: youtubeVideoId,
						style: assetStyle,
						className: "notion-asset-object-fit",
						params
					});
				} else if (block.type === "gist") {
					if (!src.endsWith(".pibb")) src = `${src}.pibb`;
					assetStyle.width = "100%";
					style.paddingBottom = "50%";
					content = /* @__PURE__ */ jsx("iframe", {
						style: assetStyle,
						className: "notion-asset-object-fit",
						src,
						title: "GitHub Gist",
						frameBorder: "0",
						loading: "lazy",
						scrolling: "auto"
					});
				} else {
					src += block.type === "typeform" ? "&disable-auto-focus=true" : "";
					content = /* @__PURE__ */ jsx("iframe", {
						className: "notion-asset-object-fit",
						style: assetStyle,
						src,
						title: `iframe ${block.type}`,
						frameBorder: "0",
						allowFullScreen: true,
						loading: "lazy",
						scrolling: "auto"
					});
				}
			}
		}
	} else if (block.type === "image") {
		var _block$properties2, _block$properties3;
		const src = mapImageUrl(source, block);
		const altText = getTextContent((_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2.alt_text);
		const caption = getTextContent((_block$properties3 = block.properties) === null || _block$properties3 === void 0 ? void 0 : _block$properties3.caption);
		content = /* @__PURE__ */ jsx(LazyImage, {
			src,
			alt: altText || caption || "notion image",
			zoomable,
			height: style.height,
			style: assetStyle
		});
	}
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
		style,
		children: [content, block.type === "image" && children]
	}), block.type !== "image" && children] });
}

//#endregion
//#region src/icons/type-github.tsx
function SvgTypeGitHub(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 260 260",
		...props,
		children: /* @__PURE__ */ jsx("g", { children: /* @__PURE__ */ jsx("path", {
			d: "M128.00106,0 C57.3172926,0 0,57.3066942 0,128.00106 C0,184.555281 36.6761997,232.535542 87.534937,249.460899 C93.9320223,250.645779 96.280588,246.684165 96.280588,243.303333 C96.280588,240.251045 96.1618878,230.167899 96.106777,219.472176 C60.4967585,227.215235 52.9826207,204.369712 52.9826207,204.369712 C47.1599584,189.574598 38.770408,185.640538 38.770408,185.640538 C27.1568785,177.696113 39.6458206,177.859325 39.6458206,177.859325 C52.4993419,178.762293 59.267365,191.04987 59.267365,191.04987 C70.6837675,210.618423 89.2115753,204.961093 96.5158685,201.690482 C97.6647155,193.417512 100.981959,187.77078 104.642583,184.574357 C76.211799,181.33766 46.324819,170.362144 46.324819,121.315702 C46.324819,107.340889 51.3250588,95.9223682 59.5132437,86.9583937 C58.1842268,83.7344152 53.8029229,70.715562 60.7532354,53.0843636 C60.7532354,53.0843636 71.5019501,49.6441813 95.9626412,66.2049595 C106.172967,63.368876 117.123047,61.9465949 128.00106,61.8978432 C138.879073,61.9465949 149.837632,63.368876 160.067033,66.2049595 C184.49805,49.6441813 195.231926,53.0843636 195.231926,53.0843636 C202.199197,70.715562 197.815773,83.7344152 196.486756,86.9583937 C204.694018,95.9223682 209.660343,107.340889 209.660343,121.315702 C209.660343,170.478725 179.716133,181.303747 151.213281,184.472614 C155.80443,188.444828 159.895342,196.234518 159.895342,208.176593 C159.895342,225.303317 159.746968,239.087361 159.746968,243.303333 C159.746968,246.709601 162.05102,250.70089 168.53925,249.443941 C219.370432,232.499507 256,184.536204 256,128.00106 C256,57.3066942 198.691187,0 128.00106,0 Z M47.9405593,182.340212 C47.6586465,182.976105 46.6581745,183.166873 45.7467277,182.730227 C44.8183235,182.312656 44.2968914,181.445722 44.5978808,180.80771 C44.8734344,180.152739 45.876026,179.97045 46.8023103,180.409216 C47.7328342,180.826786 48.2627451,181.702199 47.9405593,182.340212 Z M54.2367892,187.958254 C53.6263318,188.524199 52.4329723,188.261363 51.6232682,187.366874 C50.7860088,186.474504 50.6291553,185.281144 51.2480912,184.70672 C51.8776254,184.140775 53.0349512,184.405731 53.8743302,185.298101 C54.7115892,186.201069 54.8748019,187.38595 54.2367892,187.958254 Z M58.5562413,195.146347 C57.7719732,195.691096 56.4895886,195.180261 55.6968417,194.042013 C54.9125733,192.903764 54.9125733,191.538713 55.713799,190.991845 C56.5086651,190.444977 57.7719732,190.936735 58.5753181,192.066505 C59.3574669,193.22383 59.3574669,194.58888 58.5562413,195.146347 Z M65.8613592,203.471174 C65.1597571,204.244846 63.6654083,204.03712 62.5716717,202.981538 C61.4524999,201.94927 61.1409122,200.484596 61.8446341,199.710926 C62.5547146,198.935137 64.0575422,199.15346 65.1597571,200.200564 C66.2704506,201.230712 66.6095936,202.705984 65.8613592,203.471174 Z M75.3025151,206.281542 C74.9930474,207.284134 73.553809,207.739857 72.1039724,207.313809 C70.6562556,206.875043 69.7087748,205.700761 70.0012857,204.687571 C70.302275,203.678621 71.7478721,203.20382 73.2083069,203.659543 C74.6539041,204.09619 75.6035048,205.261994 75.3025151,206.281542 Z M86.046947,207.473627 C86.0829806,208.529209 84.8535871,209.404622 83.3316829,209.4237 C81.8013,209.457614 80.563428,208.603398 80.5464708,207.564772 C80.5464708,206.498591 81.7483088,205.631657 83.2786917,205.606221 C84.8005962,205.576546 86.046947,206.424403 86.046947,207.473627 Z M96.6021471,207.069023 C96.7844366,208.099171 95.7267341,209.156872 94.215428,209.438785 C92.7295577,209.710099 91.3539086,209.074206 91.1652603,208.052538 C90.9808515,206.996955 92.0576306,205.939253 93.5413813,205.66582 C95.054807,205.402984 96.4092596,206.021919 96.6021471,207.069023 Z",
			fill: "#161614"
		}) })
	});
}

//#endregion
//#region src/components/mention-preview-card.tsx
function capitalizeFirstLetter(str) {
	if (!str) return "";
	return str.charAt(0).toUpperCase() + str.slice(1);
}
function MentionPreviewCard({ owner, lastUpdated, externalImage, title, domain }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "notion-external-subtitle",
		children: [
			externalImage && /* @__PURE__ */ jsxs("div", {
				className: "notion-preview-card-domain-warp",
				children: [/* @__PURE__ */ jsx("div", {
					className: "notion-preview-card-logo",
					children: externalImage
				}), /* @__PURE__ */ jsx("div", {
					className: "notion-preview-card-domain",
					children: capitalizeFirstLetter(domain.split(".")[0])
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "notion-preview-card-title",
				children: title
			}),
			owner && /* @__PURE__ */ jsxs("div", {
				className: "notion-external-subtitle-item",
				children: [/* @__PURE__ */ jsx("div", {
					className: "notion-external-subtitle-item-name",
					children: "Owner"
				}), /* @__PURE__ */ jsx("span", {
					className: "notion-external-subtitle-item-desc",
					children: owner
				})]
			}),
			lastUpdated && /* @__PURE__ */ jsxs("div", {
				className: "notion-external-subtitle-item",
				children: [/* @__PURE__ */ jsx("div", {
					className: "notion-external-subtitle-item-name",
					children: "Updated"
				}), /* @__PURE__ */ jsx("span", {
					className: "notion-external-subtitle-item-desc",
					children: lastUpdated
				})]
			}),
			domain === "github.com" && /* @__PURE__ */ jsxs("div", {
				className: "notion-preview-card-github-shields",
				children: [/* @__PURE__ */ jsx("img", {
					src: `https://img.shields.io/github/stars/${owner}/${title}?logo=github`,
					alt: ""
				}), /* @__PURE__ */ jsx("img", {
					src: `https://img.shields.io/github/last-commit/${owner}/${title}`,
					alt: ""
				})]
			})
		]
	});
}

//#endregion
//#region src/components/eoi.tsx
function EOI({ block, inline, className }) {
	var _attributes$find, _attributes$find2, _attributes$find3;
	const { components } = useNotionContext();
	const { original_url, attributes, domain } = (block === null || block === void 0 ? void 0 : block.format) || {};
	if (!original_url || !attributes) return null;
	const title = (_attributes$find = attributes.find((attr) => attr.id === "title")) === null || _attributes$find === void 0 ? void 0 : _attributes$find.values[0];
	let owner = (_attributes$find2 = attributes.find((attr) => attr.id === "owner")) === null || _attributes$find2 === void 0 ? void 0 : _attributes$find2.values[0];
	const lastUpdatedAt = (_attributes$find3 = attributes.find((attr) => attr.id === "updated_at")) === null || _attributes$find3 === void 0 ? void 0 : _attributes$find3.values[0];
	const lastUpdated = lastUpdatedAt ? formatNotionDateTime(lastUpdatedAt) : null;
	let externalImage;
	switch (domain) {
		case "github.com":
			externalImage = /* @__PURE__ */ jsx(SvgTypeGitHub, {});
			if (owner) owner = owner.split("/").at(-1);
			break;
		default:
			console.log(`Unsupported external_object_instance domain "${domain}"`, JSON.stringify(block, null, 2));
			return null;
	}
	return /* @__PURE__ */ jsxs(components.Link, {
		target: "_blank",
		rel: "noopener noreferrer",
		href: original_url,
		className: cs("notion-external", inline ? "notion-external-mention" : "notion-external-block notion-row", className),
		children: [externalImage && /* @__PURE__ */ jsx("div", {
			className: "notion-external-image",
			children: externalImage
		}), /* @__PURE__ */ jsxs("div", {
			className: "notion-external-description",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "notion-external-title",
					children: title
				}),
				!inline && owner ? /* @__PURE__ */ jsxs("div", {
					className: "notion-external-block-desc",
					children: [
						owner,
						lastUpdated && /* @__PURE__ */ jsx("span", { children: " • " }),
						lastUpdated && `Updated ${lastUpdated}`
					]
				}) : null,
				inline && (owner || lastUpdated) && /* @__PURE__ */ jsx(MentionPreviewCard, {
					title,
					owner,
					lastUpdated,
					domain,
					externalImage
				})
			]
		})]
	});
}

//#endregion
//#region src/components/graceful-image.tsx
function GracefulImage(props) {
	if (isBrowser) return /* @__PURE__ */ jsx(Img, { ...props });
	else return /* @__PURE__ */ jsx("img", { ...props });
}

//#endregion
//#region src/components/link-mention.tsx
function LinkMention({ metadata }) {
	return /* @__PURE__ */ jsxs("span", {
		className: "notion-link-mention",
		children: [/* @__PURE__ */ jsx(LinkMentionInline, { metadata }), /* @__PURE__ */ jsx(LinkMentionPreview, { metadata })]
	});
}
function LinkMentionInline({ metadata }) {
	return /* @__PURE__ */ jsxs("a", {
		href: metadata.href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "notion-link-mention-link",
		children: [
			/* @__PURE__ */ jsx("img", {
				className: "notion-link-mention-icon",
				src: metadata.icon_url,
				alt: metadata.link_provider
			}),
			metadata.link_provider && /* @__PURE__ */ jsx("span", {
				className: "notion-link-mention-provider",
				children: metadata.link_provider
			}),
			/* @__PURE__ */ jsx("span", {
				className: "notion-link-mention-title",
				children: metadata.title
			})
		]
	});
}
function LinkMentionPreview({ metadata }) {
	return /* @__PURE__ */ jsx("div", {
		className: "notion-link-mention-preview",
		children: /* @__PURE__ */ jsxs("article", {
			className: "notion-link-mention-card",
			children: [/* @__PURE__ */ jsx("img", {
				className: "notion-link-mention-preview-thumbnail",
				src: metadata.thumbnail_url,
				alt: metadata.title,
				referrerPolicy: "same-origin"
			}), /* @__PURE__ */ jsxs("div", {
				className: "notion-link-mention-preview-content",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "notion-link-mention-preview-title",
						children: metadata.title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "notion-link-mention-preview-description",
						children: metadata.description
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "notion-link-mention-preview-footer",
						children: [/* @__PURE__ */ jsx("img", {
							className: "notion-link-mention-preview-icon",
							src: metadata.icon_url,
							alt: metadata.link_provider,
							referrerPolicy: "same-origin"
						}), /* @__PURE__ */ jsx("span", {
							className: "notion-link-mention-preview-provider",
							children: metadata.link_provider
						})]
					})
				]
			})]
		})
	});
}

//#endregion
//#region src/icons/default-page-icon.tsx
function DefaultPageIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className,
		...rest,
		viewBox: "0 0 30 30",
		width: "16",
		children: /* @__PURE__ */ jsx("path", { d: "M16,1H4v28h22V11L16,1z M16,3.828L23.172,11H16V3.828z M24,27H6V3h8v10h10V27z M8,17h14v-2H8V17z M8,21h14v-2H8V21z M8,25h14v-2H8V25z" })
	});
}

//#endregion
//#region src/components/page-icon.tsx
const isIconBlock = (value) => {
	return value.type === "page" || value.type === "callout" || value.type === "collection_view" || value.type === "collection_view_page";
};
function PageIconImpl({ block, className, inline = true, hideDefaultIcon = false, defaultIcon }) {
	const { mapImageUrl, recordMap, darkMode } = useNotionContext();
	let isImage = false;
	let content = null;
	if (isIconBlock(block)) {
		var _getBlockIcon;
		const icon = ((_getBlockIcon = getBlockIcon(block, recordMap)) === null || _getBlockIcon === void 0 ? void 0 : _getBlockIcon.trim()) || defaultIcon;
		const title = getBlockTitle(block, recordMap);
		if (icon && isUrl(icon)) {
			const url = mapImageUrl(icon, block);
			isImage = true;
			content = /* @__PURE__ */ jsx(LazyImage, {
				src: url,
				alt: title || "page icon",
				className: cs(className, "notion-page-icon"),
				fill: true,
				sizes: inline ? "24px" : "124px"
			});
		} else if (icon && icon.startsWith("/icons/")) {
			const url = `${notionImageProxyOrigin}${icon}?mode=${darkMode ? "dark" : "light"}`;
			content = /* @__PURE__ */ jsx(LazyImage, {
				src: url,
				alt: title || "page icon",
				className: cs(className, "notion-page-icon"),
				fill: true,
				sizes: inline ? "24px" : "124px"
			});
		} else if (!icon) {
			if (!hideDefaultIcon) {
				isImage = true;
				content = /* @__PURE__ */ jsx(DefaultPageIcon, {
					className: cs(className, "notion-page-icon"),
					alt: title || "page icon"
				});
			}
		} else {
			isImage = false;
			content = /* @__PURE__ */ jsx("span", {
				className: cs(className, "notion-page-icon"),
				role: "img",
				"aria-label": icon,
				children: icon
			});
		}
	}
	if (!content) return null;
	return /* @__PURE__ */ jsx("div", {
		className: cs(inline ? "notion-page-icon-inline" : "notion-page-icon-hero", isImage ? "notion-page-icon-image" : "notion-page-icon-span"),
		children: content
	});
}
const PageIcon = React.memo(PageIconImpl);

//#endregion
//#region src/components/page-title.tsx
function PageTitleImpl({ block, className, defaultIcon, ...rest }) {
	var _block$properties, _block$properties2;
	const { recordMap } = useNotionContext();
	if (!block) return null;
	if (block.type === "collection_view_page" || block.type === "collection_view") {
		const title = getBlockTitle(block, recordMap);
		if (!title) return null;
		const titleDecoration = [[title]];
		return /* @__PURE__ */ jsxs("span", {
			className: cs("notion-page-title", className),
			...rest,
			children: [/* @__PURE__ */ jsx(PageIcon, {
				block,
				defaultIcon,
				className: "notion-page-title-icon"
			}), /* @__PURE__ */ jsx("span", {
				className: "notion-page-title-text",
				children: /* @__PURE__ */ jsx(Text, {
					value: titleDecoration,
					block
				})
			})]
		});
	}
	if (!((_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties.title)) return null;
	return /* @__PURE__ */ jsxs("span", {
		className: cs("notion-page-title", className),
		...rest,
		children: [/* @__PURE__ */ jsx(PageIcon, {
			block,
			defaultIcon,
			className: "notion-page-title-icon"
		}), /* @__PURE__ */ jsx("span", {
			className: "notion-page-title-text",
			children: /* @__PURE__ */ jsx(Text, {
				value: (_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2.title,
				block
			})
		})]
	});
}
const PageTitle = React.memo(PageTitleImpl);

//#endregion
//#region src/components/text.tsx
/**
* Renders a single piece of Notion text, including basic rich text formatting.
*
* These represent the innermost leaf nodes of a Notion subtree.
*
* TODO: I think this implementation would be more correct if the reduce just added
* attributes to the final element's style.
*/
function Text({ value, block, linkProps, linkProtocol }) {
	const { components, recordMap, mapPageUrl, mapImageUrl, rootDomain } = useNotionContext();
	return /* @__PURE__ */ jsx(React.Fragment, { children: value === null || value === void 0 ? void 0 : value.map(([text, decorations], index) => {
		if (!decorations) {
			if (text === ",") return /* @__PURE__ */ jsx("span", { style: { padding: "0.5em" } }, index);
			else return /* @__PURE__ */ jsx(React.Fragment, { children: text }, index);
		}
		const formatted = decorations.reduce((element, decorator) => {
			switch (decorator[0]) {
				case "p": {
					const blockId = decorator[1];
					const linkedBlock = getBlockValue(recordMap.block[blockId]);
					if (!linkedBlock) {
						console.log("\"p\" missing block", blockId);
						return null;
					}
					return /* @__PURE__ */ jsx(components.Link, {
						className: "notion-link",
						href: mapPageUrl(blockId),
						children: /* @__PURE__ */ jsx(PageTitle, { block: linkedBlock })
					});
				}
				case "‣": {
					const linkType = decorator[1][0];
					const id = decorator[1][1];
					switch (linkType) {
						case "u": {
							const user = getBlockValue(recordMap.notion_user[id]);
							if (!user) {
								console.log("\"‣\" missing user", id);
								return null;
							}
							const src = mapImageUrl(user.profile_photo, block);
							if (!src) return null;
							const name = [user.given_name, user.family_name].filter(Boolean).join(" ");
							return /* @__PURE__ */ jsx(GracefulImage, {
								className: "notion-user",
								src,
								alt: name
							});
						}
						default: {
							const linkedBlock = getBlockValue(recordMap.block[id]);
							if (!linkedBlock) {
								console.log("\"‣\" missing block", linkType, id);
								return null;
							}
							return /* @__PURE__ */ jsx(components.Link, {
								className: "notion-link",
								href: mapPageUrl(id),
								...linkProps,
								target: "_blank",
								rel: "noopener noreferrer",
								children: /* @__PURE__ */ jsx(PageTitle, { block: linkedBlock })
							});
						}
					}
				}
				case "h": return /* @__PURE__ */ jsx("span", {
					className: `notion-${decorator[1]}`,
					children: element
				});
				case "c": return /* @__PURE__ */ jsx("code", {
					className: "notion-inline-code",
					children: element
				});
				case "b": return /* @__PURE__ */ jsx("b", { children: element });
				case "i": return /* @__PURE__ */ jsx("em", { children: element });
				case "s": return /* @__PURE__ */ jsx("s", { children: element });
				case "_": return /* @__PURE__ */ jsx("span", {
					className: "notion-inline-underscore",
					children: element
				});
				case "e": return /* @__PURE__ */ jsx(components.Equation, {
					math: decorator[1],
					inline: true
				});
				case "m": return element;
				case "a": {
					const v = decorator[1];
					const pathname = v.slice(1);
					const id = parsePageId(pathname, { uuid: true });
					if (rootDomain && v.includes(rootDomain) || id && v[0] === "/") {
						const href = rootDomain && v.includes(rootDomain) ? v : `${mapPageUrl(id)}${getHashFragmentValue(v)}`;
						return /* @__PURE__ */ jsx(components.Link, {
							className: "notion-link",
							href,
							...linkProps,
							children: element
						});
					} else return /* @__PURE__ */ jsx(components.Link, {
						className: "notion-link",
						href: linkProtocol ? `${linkProtocol}:${decorator[1]}` : decorator[1],
						...linkProps,
						children: element
					});
				}
				case "d": {
					const v = decorator[1];
					const type = v === null || v === void 0 ? void 0 : v.type;
					if (type === "date") {
						const startDate = v.start_date;
						return formatDate(startDate);
					} else if (type === "datetime") {
						const startDate = v.start_date;
						const startTime = v.start_time;
						return `${formatDate(startDate)} ${startTime}`;
					} else if (type === "daterange") {
						const startDate = v.start_date;
						const endDate = v.end_date;
						return `${formatDate(startDate)} → ${formatDate(endDate)}`;
					} else return element;
				}
				case "u": {
					const userId = decorator[1];
					const user = getBlockValue(recordMap.notion_user[userId]);
					if (!user) {
						console.log("missing user", userId);
						return null;
					}
					const src = mapImageUrl(user.profile_photo, block);
					if (!src) return null;
					const name = [user.given_name, user.family_name].filter(Boolean).join(" ");
					return /* @__PURE__ */ jsx(GracefulImage, {
						className: "notion-user",
						src,
						alt: name
					});
				}
				case "lm": {
					const metadata = decorator[1];
					return /* @__PURE__ */ jsx(LinkMention, { metadata });
				}
				case "eoi": {
					const blockId = decorator[1];
					const externalObjectInstance = getBlockValue(recordMap.block[blockId]);
					if (!externalObjectInstance) {
						console.log("\"eoi\" missing block", blockId);
						return null;
					}
					return /* @__PURE__ */ jsx(EOI, {
						block: externalObjectInstance,
						inline: true
					});
				}
				case "ce": {
					var _recordMap$custom_emo;
					const customEmojiId = decorator[1];
					const emojiUrl = (_recordMap$custom_emo = recordMap.custom_emojis) === null || _recordMap$custom_emo === void 0 ? void 0 : _recordMap$custom_emo[customEmojiId];
					if (!emojiUrl) {
						console.log("missing custom emoji", customEmojiId);
						return null;
					}
					return /* @__PURE__ */ jsx(GracefulImage, {
						className: "notion-custom-emoji",
						src: emojiUrl,
						alt: "custom emoji"
					});
				}
				case "si": return null;
				default:
					console.log("unsupported text format", decorator);
					return element;
			}
		}, /* @__PURE__ */ jsx(Fragment, { children: text }));
		return /* @__PURE__ */ jsx(React.Fragment, { children: formatted }, index);
	}) });
}

//#endregion
//#region src/components/asset-wrapper.tsx
const urlStyle = { width: "100%" };
function AssetWrapper({ blockId, block }) {
	var _value$format, _value$properties2;
	const value = block;
	const { components, mapPageUrl, rootDomain, zoom } = useNotionContext();
	let isURL = false;
	if (block.type === "image") {
		var _value$properties;
		const caption = value === null || value === void 0 || (_value$properties = value.properties) === null || _value$properties === void 0 || (_value$properties = _value$properties.caption) === null || _value$properties === void 0 || (_value$properties = _value$properties[0]) === null || _value$properties === void 0 ? void 0 : _value$properties[0];
		if (caption) {
			const id = parsePageId(caption, { uuid: true });
			if (caption.charAt(0) === "/" && id || isValidURL(caption)) isURL = true;
		}
	}
	const figure = /* @__PURE__ */ jsx("figure", {
		className: cs("notion-asset-wrapper", `notion-asset-wrapper-${block.type}`, ((_value$format = value.format) === null || _value$format === void 0 ? void 0 : _value$format.block_full_width) && "notion-asset-wrapper-full", blockId),
		children: /* @__PURE__ */ jsx(Asset, {
			block: value,
			zoomable: zoom && !isURL,
			children: (value === null || value === void 0 || (_value$properties2 = value.properties) === null || _value$properties2 === void 0 ? void 0 : _value$properties2.caption) && !isURL && /* @__PURE__ */ jsx("figcaption", {
				className: "notion-asset-caption",
				children: /* @__PURE__ */ jsx(Text, {
					value: value.properties.caption,
					block
				})
			})
		})
	});
	if (isURL) {
		var _value$properties3;
		const caption = value === null || value === void 0 || (_value$properties3 = value.properties) === null || _value$properties3 === void 0 || (_value$properties3 = _value$properties3.caption) === null || _value$properties3 === void 0 || (_value$properties3 = _value$properties3[0]) === null || _value$properties3 === void 0 ? void 0 : _value$properties3[0];
		const id = parsePageId(caption, { uuid: true });
		const isPage = (caption === null || caption === void 0 ? void 0 : caption.charAt(0)) === "/" && id;
		const captionHostname = extractHostname(caption);
		return /* @__PURE__ */ jsx(components.PageLink, {
			style: urlStyle,
			href: isPage ? mapPageUrl(id) : caption,
			target: captionHostname && captionHostname !== rootDomain && !(caption === null || caption === void 0 ? void 0 : caption.startsWith("/")) ? "blank_" : null,
			children: figure
		});
	}
	return figure;
}
function isValidURL(str) {
	return !!(/* @__PURE__ */ new RegExp("^(https?:\\/\\/)?((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|((\\d{1,3}\\.){3}\\d{1,3}))(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*(\\?[;&a-z\\d%_.~+=-]*)?(\\#[-a-z\\d_]*)?$", "i")).test(str);
}
function extractHostname(url) {
	try {
		return new URL(url).hostname;
	} catch (_unused) {
		return "";
	}
}

//#endregion
//#region src/icons/check.tsx
function SvgCheck(props) {
	return /* @__PURE__ */ jsx("svg", {
		viewBox: "0 0 14 14",
		...props,
		children: /* @__PURE__ */ jsx("path", { d: "M5.5 12L14 3.5 12.5 2l-7 7-4-4.003L0 6.499z" })
	});
}

//#endregion
//#region src/components/checkbox.tsx
function Checkbox({ isChecked }) {
	let content = null;
	if (isChecked) content = /* @__PURE__ */ jsx("div", {
		className: "notion-property-checkbox-checked",
		children: /* @__PURE__ */ jsx(SvgCheck, {})
	});
	else content = /* @__PURE__ */ jsx("div", { className: "notion-property-checkbox-unchecked" });
	return /* @__PURE__ */ jsx("span", {
		className: "notion-property notion-property-checkbox",
		children: content
	});
}

//#endregion
//#region src/icons/search-icon.tsx
function SearchIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className: cs("notion-icon", className),
		viewBox: "0 0 17 17",
		...rest,
		children: /* @__PURE__ */ jsx("path", { d: "M6.78027 13.6729C8.24805 13.6729 9.60156 13.1982 10.709 12.4072L14.875 16.5732C15.0684 16.7666 15.3232 16.8633 15.5957 16.8633C16.167 16.8633 16.5713 16.4238 16.5713 15.8613C16.5713 15.5977 16.4834 15.3516 16.29 15.1582L12.1504 11.0098C13.0205 9.86719 13.5391 8.45215 13.5391 6.91406C13.5391 3.19629 10.498 0.155273 6.78027 0.155273C3.0625 0.155273 0.0214844 3.19629 0.0214844 6.91406C0.0214844 10.6318 3.0625 13.6729 6.78027 13.6729ZM6.78027 12.2139C3.87988 12.2139 1.48047 9.81445 1.48047 6.91406C1.48047 4.01367 3.87988 1.61426 6.78027 1.61426C9.68066 1.61426 12.0801 4.01367 12.0801 6.91406C12.0801 9.81445 9.68066 12.2139 6.78027 12.2139Z" })
	});
}

//#endregion
//#region ../../node_modules/.pnpm/lodash.throttle@4.1.1/node_modules/lodash.throttle/index.js
var require_lodash_throttle = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* lodash (Custom Build) <https://lodash.com/>
	* Build: `lodash modularize exports="npm" -o ./`
	* Copyright jQuery Foundation and other contributors <https://jquery.org/>
	* Released under MIT license <https://lodash.com/license>
	* Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
	* Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
	*/
	/** Used as the `TypeError` message for "Functions" methods. */
	var FUNC_ERROR_TEXT = "Expected a function";
	/** Used as references for various `Number` constants. */
	var NAN = NaN;
	/** `Object#toString` result references. */
	var symbolTag = "[object Symbol]";
	/** Used to match leading and trailing whitespace. */
	var reTrim = /^\s+|\s+$/g;
	/** Used to detect bad signed hexadecimal string values. */
	var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
	/** Used to detect binary string values. */
	var reIsBinary = /^0b[01]+$/i;
	/** Used to detect octal string values. */
	var reIsOctal = /^0o[0-7]+$/i;
	/** Built-in method references without a dependency on `root`. */
	var freeParseInt = parseInt;
	/** Detect free variable `global` from Node.js. */
	var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
	/** Detect free variable `self`. */
	var freeSelf = typeof self == "object" && self && self.Object === Object && self;
	/** Used as a reference to the global object. */
	var root = freeGlobal || freeSelf || Function("return this")();
	/**
	* Used to resolve the
	* [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
	* of values.
	*/
	var objectToString = Object.prototype.toString;
	var nativeMax = Math.max;
	var nativeMin = Math.min;
	/**
	* Gets the timestamp of the number of milliseconds that have elapsed since
	* the Unix epoch (1 January 1970 00:00:00 UTC).
	*
	* @static
	* @memberOf _
	* @since 2.4.0
	* @category Date
	* @returns {number} Returns the timestamp.
	* @example
	*
	* _.defer(function(stamp) {
	*   console.log(_.now() - stamp);
	* }, _.now());
	* // => Logs the number of milliseconds it took for the deferred invocation.
	*/
	var now = function() {
		return root.Date.now();
	};
	/**
	* Creates a debounced function that delays invoking `func` until after `wait`
	* milliseconds have elapsed since the last time the debounced function was
	* invoked. The debounced function comes with a `cancel` method to cancel
	* delayed `func` invocations and a `flush` method to immediately invoke them.
	* Provide `options` to indicate whether `func` should be invoked on the
	* leading and/or trailing edge of the `wait` timeout. The `func` is invoked
	* with the last arguments provided to the debounced function. Subsequent
	* calls to the debounced function return the result of the last `func`
	* invocation.
	*
	* **Note:** If `leading` and `trailing` options are `true`, `func` is
	* invoked on the trailing edge of the timeout only if the debounced function
	* is invoked more than once during the `wait` timeout.
	*
	* If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
	* until to the next tick, similar to `setTimeout` with a timeout of `0`.
	*
	* See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
	* for details over the differences between `_.debounce` and `_.throttle`.
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Function
	* @param {Function} func The function to debounce.
	* @param {number} [wait=0] The number of milliseconds to delay.
	* @param {Object} [options={}] The options object.
	* @param {boolean} [options.leading=false]
	*  Specify invoking on the leading edge of the timeout.
	* @param {number} [options.maxWait]
	*  The maximum time `func` is allowed to be delayed before it's invoked.
	* @param {boolean} [options.trailing=true]
	*  Specify invoking on the trailing edge of the timeout.
	* @returns {Function} Returns the new debounced function.
	* @example
	*
	* // Avoid costly calculations while the window size is in flux.
	* jQuery(window).on('resize', _.debounce(calculateLayout, 150));
	*
	* // Invoke `sendMail` when clicked, debouncing subsequent calls.
	* jQuery(element).on('click', _.debounce(sendMail, 300, {
	*   'leading': true,
	*   'trailing': false
	* }));
	*
	* // Ensure `batchLog` is invoked once after 1 second of debounced calls.
	* var debounced = _.debounce(batchLog, 250, { 'maxWait': 1000 });
	* var source = new EventSource('/stream');
	* jQuery(source).on('message', debounced);
	*
	* // Cancel the trailing debounced invocation.
	* jQuery(window).on('popstate', debounced.cancel);
	*/
	function debounce(func, wait, options) {
		var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
		if (typeof func != "function") throw new TypeError(FUNC_ERROR_TEXT);
		wait = toNumber(wait) || 0;
		if (isObject(options)) {
			leading = !!options.leading;
			maxing = "maxWait" in options;
			maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
			trailing = "trailing" in options ? !!options.trailing : trailing;
		}
		function invokeFunc(time) {
			var args = lastArgs, thisArg = lastThis;
			lastArgs = lastThis = void 0;
			lastInvokeTime = time;
			result = func.apply(thisArg, args);
			return result;
		}
		function leadingEdge(time) {
			lastInvokeTime = time;
			timerId = setTimeout(timerExpired, wait);
			return leading ? invokeFunc(time) : result;
		}
		function remainingWait(time) {
			var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, result = wait - timeSinceLastCall;
			return maxing ? nativeMin(result, maxWait - timeSinceLastInvoke) : result;
		}
		function shouldInvoke(time) {
			var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
			return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
		}
		function timerExpired() {
			var time = now();
			if (shouldInvoke(time)) return trailingEdge(time);
			timerId = setTimeout(timerExpired, remainingWait(time));
		}
		function trailingEdge(time) {
			timerId = void 0;
			if (trailing && lastArgs) return invokeFunc(time);
			lastArgs = lastThis = void 0;
			return result;
		}
		function cancel() {
			if (timerId !== void 0) clearTimeout(timerId);
			lastInvokeTime = 0;
			lastArgs = lastCallTime = lastThis = timerId = void 0;
		}
		function flush() {
			return timerId === void 0 ? result : trailingEdge(now());
		}
		function debounced() {
			var time = now(), isInvoking = shouldInvoke(time);
			lastArgs = arguments;
			lastThis = this;
			lastCallTime = time;
			if (isInvoking) {
				if (timerId === void 0) return leadingEdge(lastCallTime);
				if (maxing) {
					timerId = setTimeout(timerExpired, wait);
					return invokeFunc(lastCallTime);
				}
			}
			if (timerId === void 0) timerId = setTimeout(timerExpired, wait);
			return result;
		}
		debounced.cancel = cancel;
		debounced.flush = flush;
		return debounced;
	}
	/**
	* Creates a throttled function that only invokes `func` at most once per
	* every `wait` milliseconds. The throttled function comes with a `cancel`
	* method to cancel delayed `func` invocations and a `flush` method to
	* immediately invoke them. Provide `options` to indicate whether `func`
	* should be invoked on the leading and/or trailing edge of the `wait`
	* timeout. The `func` is invoked with the last arguments provided to the
	* throttled function. Subsequent calls to the throttled function return the
	* result of the last `func` invocation.
	*
	* **Note:** If `leading` and `trailing` options are `true`, `func` is
	* invoked on the trailing edge of the timeout only if the throttled function
	* is invoked more than once during the `wait` timeout.
	*
	* If `wait` is `0` and `leading` is `false`, `func` invocation is deferred
	* until to the next tick, similar to `setTimeout` with a timeout of `0`.
	*
	* See [David Corbacho's article](https://css-tricks.com/debouncing-throttling-explained-examples/)
	* for details over the differences between `_.throttle` and `_.debounce`.
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Function
	* @param {Function} func The function to throttle.
	* @param {number} [wait=0] The number of milliseconds to throttle invocations to.
	* @param {Object} [options={}] The options object.
	* @param {boolean} [options.leading=true]
	*  Specify invoking on the leading edge of the timeout.
	* @param {boolean} [options.trailing=true]
	*  Specify invoking on the trailing edge of the timeout.
	* @returns {Function} Returns the new throttled function.
	* @example
	*
	* // Avoid excessively updating the position while scrolling.
	* jQuery(window).on('scroll', _.throttle(updatePosition, 100));
	*
	* // Invoke `renewToken` when the click event is fired, but not more than once every 5 minutes.
	* var throttled = _.throttle(renewToken, 300000, { 'trailing': false });
	* jQuery(element).on('click', throttled);
	*
	* // Cancel the trailing throttled invocation.
	* jQuery(window).on('popstate', throttled.cancel);
	*/
	function throttle(func, wait, options) {
		var leading = true, trailing = true;
		if (typeof func != "function") throw new TypeError(FUNC_ERROR_TEXT);
		if (isObject(options)) {
			leading = "leading" in options ? !!options.leading : leading;
			trailing = "trailing" in options ? !!options.trailing : trailing;
		}
		return debounce(func, wait, {
			"leading": leading,
			"maxWait": wait,
			"trailing": trailing
		});
	}
	/**
	* Checks if `value` is the
	* [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
	* of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
	*
	* @static
	* @memberOf _
	* @since 0.1.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is an object, else `false`.
	* @example
	*
	* _.isObject({});
	* // => true
	*
	* _.isObject([1, 2, 3]);
	* // => true
	*
	* _.isObject(_.noop);
	* // => true
	*
	* _.isObject(null);
	* // => false
	*/
	function isObject(value) {
		var type = typeof value;
		return !!value && (type == "object" || type == "function");
	}
	/**
	* Checks if `value` is object-like. A value is object-like if it's not `null`
	* and has a `typeof` result of "object".
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is object-like, else `false`.
	* @example
	*
	* _.isObjectLike({});
	* // => true
	*
	* _.isObjectLike([1, 2, 3]);
	* // => true
	*
	* _.isObjectLike(_.noop);
	* // => false
	*
	* _.isObjectLike(null);
	* // => false
	*/
	function isObjectLike(value) {
		return !!value && typeof value == "object";
	}
	/**
	* Checks if `value` is classified as a `Symbol` primitive or object.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to check.
	* @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
	* @example
	*
	* _.isSymbol(Symbol.iterator);
	* // => true
	*
	* _.isSymbol('abc');
	* // => false
	*/
	function isSymbol(value) {
		return typeof value == "symbol" || isObjectLike(value) && objectToString.call(value) == symbolTag;
	}
	/**
	* Converts `value` to a number.
	*
	* @static
	* @memberOf _
	* @since 4.0.0
	* @category Lang
	* @param {*} value The value to process.
	* @returns {number} Returns the number.
	* @example
	*
	* _.toNumber(3.2);
	* // => 3.2
	*
	* _.toNumber(Number.MIN_VALUE);
	* // => 5e-324
	*
	* _.toNumber(Infinity);
	* // => Infinity
	*
	* _.toNumber('3.2');
	* // => 3.2
	*/
	function toNumber(value) {
		if (typeof value == "number") return value;
		if (isSymbol(value)) return NAN;
		if (isObject(value)) {
			var other = typeof value.valueOf == "function" ? value.valueOf() : value;
			value = isObject(other) ? other + "" : other;
		}
		if (typeof value != "string") return value === 0 ? value : +value;
		value = value.replace(reTrim, "");
		var isBinary = reIsBinary.test(value);
		return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
	}
	module.exports = throttle;
}));

//#endregion
//#region src/icons/clear-icon.tsx
function ClearIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className: cs("notion-icon", className),
		...rest,
		viewBox: "0 0 30 30",
		children: /* @__PURE__ */ jsx("path", { d: "M15,0C6.716,0,0,6.716,0,15s6.716,15,15,15s15-6.716,15-15S23.284,0,15,0z M22,20.6L20.6,22L15,16.4L9.4,22L8,20.6l5.6-5.6 L8,9.4L9.4,8l5.6,5.6L20.6,8L22,9.4L16.4,15L22,20.6z" })
	});
}

//#endregion
//#region src/icons/loading-icon.tsx
function LoadingIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsxs("svg", {
		className: cs("notion-icon", className),
		...rest,
		viewBox: "0 0 24 24",
		children: [/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
			x1: "28.1542969%",
			y1: "63.7402344%",
			x2: "74.6289062%",
			y2: "17.7832031%",
			id: "linearGradient-1",
			children: [/* @__PURE__ */ jsx("stop", {
				stopColor: "rgba(164, 164, 164, 1)",
				offset: "0%"
			}), /* @__PURE__ */ jsx("stop", {
				stopColor: "rgba(164, 164, 164, 0)",
				stopOpacity: "0",
				offset: "100%"
			})]
		}) }), /* @__PURE__ */ jsx("g", {
			id: "Page-1",
			stroke: "none",
			strokeWidth: "1",
			fill: "none",
			children: /* @__PURE__ */ jsx("g", {
				transform: "translate(-236.000000, -286.000000)",
				children: /* @__PURE__ */ jsxs("g", {
					transform: "translate(238.000000, 286.000000)",
					children: [
						/* @__PURE__ */ jsx("circle", {
							id: "Oval-2",
							stroke: "url(#linearGradient-1)",
							strokeWidth: "4",
							cx: "10",
							cy: "12",
							r: "10"
						}),
						/* @__PURE__ */ jsx("path", {
							d: "M10,2 C4.4771525,2 0,6.4771525 0,12",
							id: "Oval-2",
							stroke: "rgba(164, 164, 164, 1)",
							strokeWidth: "4"
						}),
						/* @__PURE__ */ jsx("rect", {
							id: "Rectangle-1",
							fill: "rgba(164, 164, 164, 1)",
							x: "8",
							y: "0",
							width: "4",
							height: "4",
							rx: "8"
						})
					]
				})
			})
		})]
	});
}

//#endregion
//#region \0@oxc-project+runtime@0.146.0/helpers/esm/typeof.js
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}

//#endregion
//#region \0@oxc-project+runtime@0.146.0/helpers/esm/toPrimitive.js
function toPrimitive(t, r) {
	if ("object" != _typeof(t) || !t) return t;
	var e = t[Symbol.toPrimitive];
	if (void 0 !== e) {
		var i = e.call(t, r || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === r ? String : Number)(t);
}

//#endregion
//#region \0@oxc-project+runtime@0.146.0/helpers/esm/toPropertyKey.js
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}

//#endregion
//#region \0@oxc-project+runtime@0.146.0/helpers/esm/defineProperty.js
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}

//#endregion
//#region src/components/search-dialog.tsx
var import_lodash_throttle = /* @__PURE__ */ __toESM(require_lodash_throttle(), 1);
var SearchDialog = class extends React.Component {
	constructor(props) {
		super(props);
		_defineProperty(this, "state", {
			isLoading: false,
			query: "",
			searchResult: null,
			searchError: null
		});
		_defineProperty(this, "_inputRef", void 0);
		_defineProperty(this, "_search", void 0);
		_defineProperty(this, "_onAfterOpen", () => {
			if (this._inputRef.current) this._inputRef.current.focus();
		});
		_defineProperty(this, "_onChangeQuery", (e) => {
			const query = e.target.value;
			this.setState({ query });
			if (!query.trim()) {
				this.setState({
					isLoading: false,
					searchResult: null,
					searchError: null
				});
				return;
			} else this._search();
		});
		_defineProperty(this, "_onClearQuery", () => {
			this._onChangeQuery({ target: { value: "" } });
		});
		_defineProperty(this, "_warmupSearch", async () => {
			const { searchNotion, rootBlockId } = this.props;
			await searchNotion({
				query: "",
				ancestorId: rootBlockId
			});
		});
		_defineProperty(this, "_searchImpl", async () => {
			const { searchNotion, rootBlockId } = this.props;
			const { query } = this.state;
			if (!query.trim()) {
				this.setState({
					isLoading: false,
					searchResult: null,
					searchError: null
				});
				return;
			}
			this.setState({ isLoading: true });
			const result = await searchNotion({
				query,
				ancestorId: rootBlockId
			});
			let searchResult = null;
			let searchError = null;
			if (result.error || result.errorId) searchError = result;
			else {
				searchResult = { ...result };
				const results = searchResult.results.map((result) => {
					var _result$highlight;
					const block = getBlockValue(searchResult.recordMap.block[result.id]);
					if (!block) return;
					const title = getBlockTitle(block, searchResult.recordMap);
					if (!title) return;
					result.title = title;
					result.block = block;
					result.recordMap = searchResult.recordMap;
					result.page = getBlockParentPage(block, searchResult.recordMap, { inclusive: true }) || block;
					if (!result.page.id) return;
					if ((_result$highlight = result.highlight) === null || _result$highlight === void 0 ? void 0 : _result$highlight.text) result.highlight.html = result.highlight.text.replaceAll(/<gzknfouu>/gi, "<b>").replaceAll(/<\/gzknfouu>/gi, "</b>");
					return result;
				}).filter(Boolean);
				const searchResultsMap = Object.fromEntries(results.map((result) => [result.page.id, result]));
				searchResult.results = Object.values(searchResultsMap);
			}
			if (this.state.query === query) this.setState({
				isLoading: false,
				searchResult,
				searchError
			});
		});
		this._inputRef = React.createRef();
	}
	componentDidMount() {
		this._search = (0, import_lodash_throttle.default)(this._searchImpl.bind(this), 1e3);
		this._warmupSearch();
	}
	render() {
		const { isOpen, onClose } = this.props;
		const { isLoading, query, searchResult, searchError } = this.state;
		const hasQuery = !!query.trim();
		return /* @__PURE__ */ jsx(NotionContextConsumer, { children: (ctx) => {
			const { components, defaultPageIcon, mapPageUrl } = ctx;
			return /* @__PURE__ */ jsx(components.Modal, {
				isOpen,
				contentLabel: "Search",
				className: "notion-search",
				overlayClassName: "notion-search-overlay",
				onRequestClose: onClose,
				onAfterOpen: this._onAfterOpen,
				children: /* @__PURE__ */ jsxs("div", {
					className: "quickFindMenu",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "searchBar",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "inlineIcon",
									children: isLoading ? /* @__PURE__ */ jsx(LoadingIcon, { className: "loadingIcon" }) : /* @__PURE__ */ jsx(SearchIcon, {})
								}),
								/* @__PURE__ */ jsx("input", {
									className: "searchInput",
									placeholder: "Search",
									value: query,
									ref: this._inputRef,
									onChange: this._onChangeQuery
								}),
								query && /* @__PURE__ */ jsx("div", {
									role: "button",
									className: "clearButton",
									onClick: this._onClearQuery,
									children: /* @__PURE__ */ jsx(ClearIcon, { className: "clearIcon" })
								})
							]
						}),
						hasQuery && searchResult && /* @__PURE__ */ jsx(Fragment, { children: searchResult.results.length ? /* @__PURE__ */ jsxs(NotionContextProvider, {
							...ctx,
							recordMap: searchResult.recordMap,
							children: [/* @__PURE__ */ jsx("div", {
								className: "resultsPane",
								children: searchResult.results.map((result) => {
									var _result$highlight2;
									return /* @__PURE__ */ jsxs(components.PageLink, {
										className: cs("result", "notion-page-link"),
										href: mapPageUrl(result.page.id, searchResult.recordMap),
										children: [/* @__PURE__ */ jsx(PageTitle, {
											block: result.page,
											defaultIcon: defaultPageIcon
										}), ((_result$highlight2 = result.highlight) === null || _result$highlight2 === void 0 ? void 0 : _result$highlight2.html) && /* @__PURE__ */ jsx("div", {
											className: "notion-search-result-highlight",
											dangerouslySetInnerHTML: { __html: result.highlight.html }
										})]
									}, result.id);
								})
							}), /* @__PURE__ */ jsx("footer", {
								className: "resultsFooter",
								children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "resultsCount",
									children: searchResult.total
								}), searchResult.total === 1 ? " result" : " results"] })
							})]
						}) : /* @__PURE__ */ jsxs("div", {
							className: "noResultsPane",
							children: [/* @__PURE__ */ jsx("div", {
								className: "noResults",
								children: "No results"
							}), /* @__PURE__ */ jsx("div", {
								className: "noResultsDetail",
								children: "Try different search terms"
							})]
						}) }),
						hasQuery && !searchResult && searchError && /* @__PURE__ */ jsx("div", {
							className: "noResultsPane",
							children: /* @__PURE__ */ jsx("div", {
								className: "noResults",
								children: "Search error"
							})
						})
					]
				})
			});
		} });
	}
};

//#endregion
//#region src/components/header.tsx
function Header({ block }) {
	return /* @__PURE__ */ jsx("header", {
		className: "notion-header",
		children: /* @__PURE__ */ jsxs("div", {
			className: "notion-nav-header",
			children: [/* @__PURE__ */ jsx(Breadcrumbs, { block }), /* @__PURE__ */ jsx(Search, { block })]
		})
	});
}
function Breadcrumbs({ block, rootOnly = false }) {
	const { recordMap, mapPageUrl, components } = useNotionContext();
	const breadcrumbs = React.useMemo(() => {
		const tempBreadcrumbs = getPageBreadcrumbs(recordMap, block.id);
		if (rootOnly) return [tempBreadcrumbs === null || tempBreadcrumbs === void 0 ? void 0 : tempBreadcrumbs[0]].filter(Boolean);
		return tempBreadcrumbs;
	}, [
		recordMap,
		block.id,
		rootOnly
	]);
	return /* @__PURE__ */ jsx("div", {
		className: "breadcrumbs",
		children: breadcrumbs === null || breadcrumbs === void 0 ? void 0 : breadcrumbs.map((breadcrumb, index) => {
			if (!breadcrumb) return null;
			const pageLinkProps = {};
			const componentMap = { pageLink: components.PageLink };
			if (breadcrumb.active) componentMap.pageLink = (props) => /* @__PURE__ */ jsx("div", { ...props });
			else pageLinkProps.href = mapPageUrl(breadcrumb.pageId);
			return /* @__PURE__ */ jsxs(React.Fragment, { children: [/* @__PURE__ */ jsxs(componentMap.pageLink, {
				className: cs("breadcrumb", breadcrumb.active && "active"),
				...pageLinkProps,
				children: [breadcrumb.icon && /* @__PURE__ */ jsx(PageIcon, {
					className: "icon",
					block: breadcrumb.block
				}), breadcrumb.title && /* @__PURE__ */ jsx("span", {
					className: "title",
					children: breadcrumb.title
				})]
			}), index < breadcrumbs.length - 1 && /* @__PURE__ */ jsx("span", {
				className: "spacer",
				children: "/"
			})] }, breadcrumb.pageId);
		})
	}, "breadcrumbs");
}
function Search({ block, search, title = "Search" }) {
	const { searchNotion, rootPageId, isShowingSearch, onHideSearch } = useNotionContext();
	const onSearchNotion = search || searchNotion;
	const [isSearchOpen, setIsSearchOpen] = React.useState(isShowingSearch);
	React.useEffect(() => {
		setIsSearchOpen(isShowingSearch);
	}, [isShowingSearch]);
	const onOpenSearch = React.useCallback(() => {
		setIsSearchOpen(true);
	}, []);
	const onCloseSearch = React.useCallback(() => {
		setIsSearchOpen(false);
		if (onHideSearch) onHideSearch();
	}, [onHideSearch]);
	useHotkeys("cmd+p", (event) => {
		onOpenSearch();
		event.preventDefault();
		event.stopPropagation();
	});
	useHotkeys("cmd+k", (event) => {
		onOpenSearch();
		event.preventDefault();
		event.stopPropagation();
	});
	const hasSearch = !!onSearchNotion;
	return /* @__PURE__ */ jsxs(Fragment, { children: [hasSearch && /* @__PURE__ */ jsxs("div", {
		role: "button",
		className: cs("breadcrumb", "button", "notion-search-button"),
		onClick: onOpenSearch,
		children: [/* @__PURE__ */ jsx(SearchIcon, { className: "searchIcon" }), title && /* @__PURE__ */ jsx("span", {
			className: "title",
			children: title
		})]
	}), isSearchOpen && hasSearch && /* @__PURE__ */ jsx(SearchDialog, {
		isOpen: isSearchOpen,
		rootBlockId: rootPageId || (block === null || block === void 0 ? void 0 : block.id),
		onClose: onCloseSearch,
		searchNotion: onSearchNotion
	})] });
}

//#endregion
//#region src/next.tsx
const wrapNextImage = (NextImage) => {
	return React.memo(function ReactNotionXNextImage({ src, alt = "", width, height, className, fill, preload, priority, loading, ...rest }) {
		const shouldFill = fill !== null && fill !== void 0 ? fill : !(typeof width === "number" && width > 0 && typeof height === "number" && height > 0);
		const shouldPreload = preload !== null && preload !== void 0 ? preload : priority;
		return /* @__PURE__ */ jsx(NextImage, {
			className,
			src,
			alt,
			width: shouldFill ? void 0 : width,
			height: shouldFill ? void 0 : height,
			fill: shouldFill,
			preload: shouldPreload || void 0,
			loading: shouldPreload ? void 0 : loading,
			...rest
		});
	}, isEqual);
};
function wrapNextLink(NextLink) {
	return ({ href, as, passHref, prefetch, replace, scroll, shallow, locale, ...linkProps }) => {
		return /* @__PURE__ */ jsx(NextLink, {
			href,
			as,
			passHref,
			prefetch,
			replace,
			scroll,
			shallow,
			locale,
			legacyBehavior: true,
			children: /* @__PURE__ */ jsx("a", { ...linkProps })
		});
	};
}

//#endregion
//#region src/context.tsx
function DefaultLink(props) {
	return /* @__PURE__ */ jsx("a", {
		target: "_blank",
		rel: "noopener noreferrer",
		...props
	});
}
const DefaultLinkMemo = React.memo(DefaultLink);
function DefaultPageLink(props) {
	return /* @__PURE__ */ jsx("a", { ...props });
}
const DefaultPageLinkMemo = React.memo(DefaultPageLink);
function DefaultEmbed(props) {
	return /* @__PURE__ */ jsx(AssetWrapper, { ...props });
}
const DefaultHeader = Header;
function dummyLink({ href, rel, target, title, ...rest }) {
	return /* @__PURE__ */ jsx("span", { ...rest });
}
const dummyComponent = (name) => () => {
	console.warn(`Warning: using empty component "${name}" (you should override this in NotionRenderer.components)`);
	return null;
};
const dummyOverrideFn = (_, defaultValueFn) => defaultValueFn();
const defaultComponents = {
	Image: null,
	Link: DefaultLinkMemo,
	PageLink: DefaultPageLinkMemo,
	Checkbox,
	Callout: void 0,
	Button: void 0,
	Code: dummyComponent("Code"),
	Equation: dummyComponent("Equation"),
	Collection: dummyComponent("Collection"),
	Property: void 0,
	propertyTextValue: dummyOverrideFn,
	propertySelectValue: dummyOverrideFn,
	propertyRelationValue: dummyOverrideFn,
	propertyFormulaValue: dummyOverrideFn,
	propertyTitleValue: dummyOverrideFn,
	propertyPersonValue: dummyOverrideFn,
	propertyFileValue: dummyOverrideFn,
	propertyCheckboxValue: dummyOverrideFn,
	propertyUrlValue: dummyOverrideFn,
	propertyEmailValue: dummyOverrideFn,
	propertyPhoneNumberValue: dummyOverrideFn,
	propertyNumberValue: dummyOverrideFn,
	propertyLastEditedTimeValue: dummyOverrideFn,
	propertyCreatedTimeValue: dummyOverrideFn,
	propertyDateValue: dummyOverrideFn,
	propertyAutoIncrementIdValue: dummyOverrideFn,
	Pdf: dummyComponent("Pdf"),
	Tweet: dummyComponent("Tweet"),
	Modal: dummyComponent("Modal"),
	Header: DefaultHeader,
	Embed: DefaultEmbed
};
const defaultNotionContext = {
	recordMap: {
		block: {},
		collection: {},
		collection_view: {},
		collection_query: {},
		notion_user: {},
		signed_urls: {}
	},
	components: defaultComponents,
	mapPageUrl: defaultMapPageUrl(),
	mapImageUrl: defaultMapImageUrl,
	searchNotion: void 0,
	isShowingSearch: false,
	onHideSearch: void 0,
	fullPage: false,
	darkMode: false,
	previewImages: false,
	forceCustomImages: false,
	showCollectionViewDropdown: true,
	linkTableTitleProperties: true,
	isLinkCollectionToUrlProperty: false,
	showTableOfContents: false,
	minTableOfContentsItems: 3,
	defaultPageIcon: null,
	defaultPageCover: null,
	defaultPageCoverPosition: .5,
	zoom: null
};
const ctx = React.createContext(defaultNotionContext);
const defaultImageMapperMarker = Symbol("defaultImageMapper");
const isDefaultImageMapper = (mapper) => mapper === void 0 || mapper === defaultMapImageUrl || Boolean(mapper === null || mapper === void 0 ? void 0 : mapper[defaultImageMapperMarker]);
function NotionContextProvider({ components: themeComponents = {}, children, mapPageUrl, mapImageUrl, rootPageId, recordMap = defaultNotionContext.recordMap, ...rest }) {
	for (const key of Object.keys(rest)) if (rest[key] === void 0) delete rest[key];
	const wrappedThemeComponents = React.useMemo(() => ({ ...themeComponents }), [themeComponents]);
	if (wrappedThemeComponents.nextImage) wrappedThemeComponents.Image = wrapNextImage(themeComponents.nextImage);
	if (wrappedThemeComponents.nextLink) wrappedThemeComponents.nextLink = wrapNextLink(themeComponents.nextLink);
	for (const key of Object.keys(wrappedThemeComponents)) if (!wrappedThemeComponents[key]) delete wrappedThemeComponents[key];
	const resolvedMapImageUrl = React.useMemo(() => {
		const resolveImageUrl = (url, block) => resolveDefaultImageUrl(url, block, {
			isPublic: isPublicNotionBlock(recordMap, block.id, rootPageId),
			signedUrls: recordMap.signed_urls
		});
		if (isDefaultImageMapper(mapImageUrl)) {
			Object.defineProperty(resolveImageUrl, defaultImageMapperMarker, { value: true });
			return resolveImageUrl;
		}
		const mapper = mapImageUrl;
		return (url, block) => mapper(resolveImageUrl(url, block), block);
	}, [
		mapImageUrl,
		recordMap,
		rootPageId
	]);
	const value = React.useMemo(() => ({
		...defaultNotionContext,
		...rest,
		recordMap,
		rootPageId,
		mapPageUrl: mapPageUrl !== null && mapPageUrl !== void 0 ? mapPageUrl : defaultMapPageUrl(rootPageId),
		mapImageUrl: resolvedMapImageUrl,
		components: {
			...defaultComponents,
			...wrappedThemeComponents
		}
	}), [
		mapPageUrl,
		recordMap,
		resolvedMapImageUrl,
		wrappedThemeComponents,
		rootPageId,
		rest
	]);
	return /* @__PURE__ */ jsx(ctx.Provider, {
		value,
		children
	});
}
const NotionContextConsumer = ctx.Consumer;
const useNotionContext = () => {
	return React.useContext(ctx);
};

//#endregion
//#region src/components/button.tsx
function Button({ block, blockId, className }) {
	var _block$format, _block$format2, _block$properties, _automation, _automation$propertie;
	const { recordMap, mapPageUrl } = useNotionContext();
	const [isSuccess, setIsSuccess] = React.useState(false);
	const [isLoading, setIsLoading] = React.useState(false);
	if (!block || block.type !== "button") {
		console.warn("Invalid button block:", { block });
		return null;
	}
	const automationId = (_block$format = block.format) === null || _block$format === void 0 ? void 0 : _block$format.automation_id;
	const blockColor = ((_block$format2 = block.format) === null || _block$format2 === void 0 ? void 0 : _block$format2.block_color) || "default";
	const title = (_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties.title;
	if (!automationId) return /* @__PURE__ */ jsx("div", {
		className: cs("notion-button-block", blockId),
		children: /* @__PURE__ */ jsx("button", {
			type: "button",
			className: cs("notion-button", `notion-${blockColor}`, className),
			children: title ? /* @__PURE__ */ jsx(Text, {
				value: title,
				block
			}) : "Button"
		})
	});
	const automation = getBlockValue((_automation = recordMap.automation) === null || _automation === void 0 ? void 0 : _automation[automationId]);
	if (!automation) {
		const buttonText = title ? getTextContent$1(title) : "Button";
		return /* @__PURE__ */ jsx("div", {
			className: cs("notion-button-block", blockId),
			children: /* @__PURE__ */ jsx("button", {
				type: "button",
				className: cs("notion-button", `notion-${blockColor}`, className),
				children: buttonText
			})
		});
	}
	const buttonText = ((_automation$propertie = automation.properties) === null || _automation$propertie === void 0 ? void 0 : _automation$propertie.name) || (title ? getTextContent$1(title) : "Button");
	const handleClick = async (e) => {
		e.preventDefault();
		if (isLoading) return;
		setIsSuccess(false);
		setIsLoading(true);
		try {
			await executeAction();
		} finally {
			setIsLoading(false);
		}
	};
	const executeAction = async () => {
		var _automation$action_id, _automation_action;
		const firstActionId = (_automation$action_id = automation.action_ids) === null || _automation$action_id === void 0 ? void 0 : _automation$action_id[0];
		if (!firstActionId) {
			console.warn("No actions defined for automation:", automationId);
			return;
		}
		const actionData = getBlockValue((_automation_action = recordMap.automation_action) === null || _automation_action === void 0 ? void 0 : _automation_action[firstActionId]);
		if (!actionData) {
			console.warn("No action data found for ID:", firstActionId);
			return;
		}
		switch (actionData.type) {
			case "open_page": {
				var _actionData$config;
				const target = (_actionData$config = actionData.config) === null || _actionData$config === void 0 ? void 0 : _actionData$config.target;
				if ((target === null || target === void 0 ? void 0 : target.type) === "url" && target.url) window.open(target.url, "_blank", "noopener,noreferrer");
				else if ((target === null || target === void 0 ? void 0 : target.type) === "page" && target.pageId) {
					const pageUrl = mapPageUrl(target.pageId);
					if (pageUrl) window.location.href = pageUrl;
				}
				break;
			}
			case "send_webhook":
			case "http_request": {
				var _actionData$config2;
				const webhookUrl = (_actionData$config2 = actionData.config) === null || _actionData$config2 === void 0 || (_actionData$config2 = _actionData$config2.url) === null || _actionData$config2 === void 0 ? void 0 : _actionData$config2.trim();
				if (webhookUrl) try {
					if (typeof window !== "undefined" && "/api/webhook-proxy") {
						var _recordMap$block$page, _pageBlock$format, _pageBlock$format2, _pageBlock$properties, _actionData$config3;
						const pageBlockId = Object.keys(recordMap.block || {}).find((id) => {
							var _recordMap$block$id;
							const b = (_recordMap$block$id = recordMap.block[id]) === null || _recordMap$block$id === void 0 ? void 0 : _recordMap$block$id.value;
							return b && "type" in b && b.type === "page";
						});
						const pageBlock = pageBlockId ? (_recordMap$block$page = recordMap.block[pageBlockId]) === null || _recordMap$block$page === void 0 ? void 0 : _recordMap$block$page.value : null;
						if (!pageBlock) {
							console.warn("No page block found for webhook payload");
							return;
						}
						const payload = {
							source: {
								type: "automation",
								automation_id: automationId,
								action_id: actionData.id,
								event_id: crypto.randomUUID(),
								user_id: pageBlock.created_by_id || "unknown",
								attempt: 1
							},
							data: {
								object: "page",
								id: pageBlock.id,
								created_time: new Date(pageBlock.created_time).toISOString(),
								last_edited_time: new Date(pageBlock.last_edited_time).toISOString(),
								created_by: {
									object: "user",
									id: pageBlock.created_by_id || "unknown"
								},
								last_edited_by: {
									object: "user",
									id: pageBlock.last_edited_by_id || "unknown"
								},
								cover: ((_pageBlock$format = pageBlock.format) === null || _pageBlock$format === void 0 ? void 0 : _pageBlock$format.page_cover) ? {
									type: "external",
									external: { url: pageBlock.format.page_cover.startsWith("/") ? `${notionImageProxyOrigin}${pageBlock.format.page_cover}` : pageBlock.format.page_cover }
								} : null,
								icon: ((_pageBlock$format2 = pageBlock.format) === null || _pageBlock$format2 === void 0 ? void 0 : _pageBlock$format2.page_icon) ? {
									type: "external",
									external: { url: pageBlock.format.page_icon }
								} : null,
								parent: {
									type: "workspace",
									workspace: true
								},
								archived: !pageBlock.alive,
								in_trash: false,
								is_locked: false,
								properties: { title: {
									id: "title",
									type: "title",
									title: ((_pageBlock$properties = pageBlock.properties) === null || _pageBlock$properties === void 0 ? void 0 : _pageBlock$properties.title) ? pageBlock.properties.title.map((t) => {
										const text = typeof t === "string" ? t : t[0] || "";
										return {
											type: "text",
											text: {
												content: text,
												link: null
											},
											annotations: {
												bold: false,
												italic: false,
												strikethrough: false,
												underline: false,
												code: false,
												color: "default"
											},
											plain_text: text,
											href: null
										};
									}) : []
								} },
								url: `https://www.notion.so/${pageBlock.id}`,
								public_url: window.location.href,
								request_id: crypto.randomUUID()
							}
						};
						const headers = { "Content-Type": "application/json" };
						if ((_actionData$config3 = actionData.config) === null || _actionData$config3 === void 0 ? void 0 : _actionData$config3.customHeaders) for (const header of actionData.config.customHeaders) headers[header.key] = header.value;
						console.log("Sending webhook:", {
							url: webhookUrl,
							payload,
							headers
						});
						const response = await fetch("/api/webhook-proxy", {
							method: "POST",
							headers: { "Content-Type": "application/json" },
							body: JSON.stringify({
								url: webhookUrl,
								payload,
								headers
							})
						});
						const result = await response.json();
						if (!response.ok || !result.success) console.error("Webhook request failed:", result);
						else {
							console.log("Webhook sent successfully:", result);
							setIsSuccess(true);
							setTimeout(() => setIsSuccess(false), 2e3);
						}
					} else console.warn("Webhook functionality requires /api/webhook-proxy endpoint");
				} catch (err) {
					console.error("Error sending webhook:", err);
				}
				break;
			}
			default: console.warn("Unsupported action type:", actionData.type);
		}
	};
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-button-block", blockId),
		children: /* @__PURE__ */ jsx("button", {
			type: "button",
			className: cs("notion-button", `notion-${blockColor}`, isSuccess ? "notion-success" : "", className),
			onClick: handleClick,
			title: buttonText,
			disabled: isLoading,
			children: buttonText
		})
	});
}
function getTextContent$1(text) {
	return text.map((t) => typeof t === "string" ? t : t[0] || "").join("");
}

//#endregion
//#region src/components/audio.tsx
function Audio({ block, className }) {
	var _block$properties;
	const { recordMap } = useNotionContext();
	const source = getSignedFileUrl((_block$properties = block.properties) === null || _block$properties === void 0 || (_block$properties = _block$properties.source) === null || _block$properties === void 0 || (_block$properties = _block$properties[0]) === null || _block$properties === void 0 ? void 0 : _block$properties[0], block, recordMap.signed_urls);
	if (!source) return null;
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-audio", className),
		children: /* @__PURE__ */ jsx("audio", {
			controls: true,
			preload: "none",
			src: source
		})
	});
}

//#endregion
//#region src/icons/file-icon.tsx
function FileIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className,
		...rest,
		viewBox: "0 0 30 30",
		children: /* @__PURE__ */ jsx("path", { d: "M22,8v12c0,3.866-3.134,7-7,7s-7-3.134-7-7V8c0-2.762,2.238-5,5-5s5,2.238,5,5v12c0,1.657-1.343,3-3,3s-3-1.343-3-3V8h-2v12c0,2.762,2.238,5,5,5s5-2.238,5-5V8c0-3.866-3.134-7-7-7S6,4.134,6,8v12c0,4.971,4.029,9,9,9s9-4.029,9-9V8H22z" })
	});
}

//#endregion
//#region src/components/file.tsx
function File({ block, className }) {
	var _block$properties, _block$properties2, _block$properties3;
	const { components, recordMap } = useNotionContext();
	const source = getSignedFileUrl((_block$properties = block.properties) === null || _block$properties === void 0 || (_block$properties = _block$properties.source) === null || _block$properties === void 0 || (_block$properties = _block$properties[0]) === null || _block$properties === void 0 ? void 0 : _block$properties[0], block, recordMap.signed_urls);
	if (!source) return null;
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-file", className),
		children: /* @__PURE__ */ jsxs(components.Link, {
			className: "notion-file-link",
			href: source,
			target: "_blank",
			rel: "noopener noreferrer",
			children: [/* @__PURE__ */ jsx(FileIcon, { className: "notion-file-icon" }), /* @__PURE__ */ jsxs("div", {
				className: "notion-file-info",
				children: [/* @__PURE__ */ jsx("div", {
					className: "notion-file-title",
					children: /* @__PURE__ */ jsx(Text, {
						value: ((_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2.title) || [["File"]],
						block
					})
				}), ((_block$properties3 = block.properties) === null || _block$properties3 === void 0 ? void 0 : _block$properties3.size) && /* @__PURE__ */ jsx("div", {
					className: "notion-file-size",
					children: /* @__PURE__ */ jsx(Text, {
						value: block.properties.size,
						block
					})
				})]
			})]
		})
	});
}

//#endregion
//#region src/components/google-drive.tsx
function GoogleDrive({ block, className }) {
	var _block$format;
	const { components, mapImageUrl } = useNotionContext();
	const properties = (_block$format = block.format) === null || _block$format === void 0 ? void 0 : _block$format.drive_properties;
	if (!properties) return null;
	let domain;
	try {
		domain = new URL(properties.url).hostname;
	} catch (_unused) {}
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-google-drive", className),
		children: /* @__PURE__ */ jsxs(components.Link, {
			className: "notion-google-drive-link",
			href: properties.url,
			target: "_blank",
			rel: "noopener noreferrer",
			children: [/* @__PURE__ */ jsx("div", {
				className: "notion-google-drive-preview",
				children: /* @__PURE__ */ jsx(GracefulImage, {
					src: mapImageUrl(properties.thumbnail, block),
					alt: properties.title || "Google Drive Document",
					loading: "lazy"
				})
			}), /* @__PURE__ */ jsxs("div", {
				className: "notion-google-drive-body",
				children: [properties.title && /* @__PURE__ */ jsx("div", {
					className: "notion-google-drive-body-title",
					children: properties.title
				}), properties.icon && domain && /* @__PURE__ */ jsxs("div", {
					className: "notion-google-drive-body-source",
					children: [properties.icon && /* @__PURE__ */ jsx("div", {
						className: "notion-google-drive-body-source-icon",
						style: { backgroundImage: `url(${properties.icon})` }
					}), domain && /* @__PURE__ */ jsx("div", {
						className: "notion-google-drive-body-source-domain",
						children: domain
					})]
				})]
			})]
		})
	});
}

//#endregion
//#region src/components/page-aside.tsx
function PageAside({ toc, tocTitle, activeSection, setActiveSection, hasToc, hasAside, pageAside, className }) {
	const throttleMs = 100;
	const actionSectionScrollSpy = React.useMemo(() => (0, import_lodash_throttle.default)(() => {
		const sections = document.getElementsByClassName("notion-h");
		let prevBBox = null;
		let currentSectionId = activeSection;
		for (const section of sections) {
			if (!section || !(section instanceof Element)) continue;
			if (!currentSectionId) currentSectionId = section.dataset.id;
			const bbox = section.getBoundingClientRect();
			const prevHeight = prevBBox ? bbox.top - prevBBox.bottom : 0;
			const offset = Math.max(150, prevHeight / 4);
			if (bbox.top - offset < 0) {
				currentSectionId = section.dataset.id;
				prevBBox = bbox;
				continue;
			}
			break;
		}
		setActiveSection(currentSectionId);
	}, throttleMs), [setActiveSection]);
	React.useEffect(() => {
		if (!hasToc) return;
		window.addEventListener("scroll", actionSectionScrollSpy);
		actionSectionScrollSpy();
		return () => {
			window.removeEventListener("scroll", actionSectionScrollSpy);
		};
	}, [hasToc, actionSectionScrollSpy]);
	if (!hasAside) return null;
	return /* @__PURE__ */ jsxs("aside", {
		className: cs("notion-aside", className),
		children: [hasToc && /* @__PURE__ */ jsxs("div", {
			className: "notion-aside-table-of-contents",
			children: [tocTitle !== null && /* @__PURE__ */ jsx("div", {
				className: "notion-aside-table-of-contents-header",
				children: tocTitle !== null && tocTitle !== void 0 ? tocTitle : "Table of Contents"
			}), /* @__PURE__ */ jsx("nav", {
				className: "notion-table-of-contents",
				children: toc.map((tocItem) => {
					const id = uuidToId(tocItem.id);
					return /* @__PURE__ */ jsx("a", {
						href: `#${id}`,
						className: cs("notion-table-of-contents-item", `notion-table-of-contents-item-indent-level-${tocItem.indentLevel}`, activeSection === id && "notion-table-of-contents-active-item"),
						children: /* @__PURE__ */ jsx("span", {
							className: "notion-table-of-contents-item-body",
							style: {
								display: "inline-block",
								marginLeft: tocItem.indentLevel * 16
							},
							children: tocItem.text
						})
					}, id);
				})
			})]
		}), pageAside]
	});
}

//#endregion
//#region src/components/sync-pointer-block.tsx
function SyncPointerBlock({ block, level }) {
	var _syncPointerBlock$for;
	if (!block) {
		console.warn("missing sync pointer block");
		return null;
	}
	const syncPointerBlock = block;
	const referencePointerId = syncPointerBlock === null || syncPointerBlock === void 0 || (_syncPointerBlock$for = syncPointerBlock.format) === null || _syncPointerBlock$for === void 0 || (_syncPointerBlock$for = _syncPointerBlock$for.transclusion_reference_pointer) === null || _syncPointerBlock$for === void 0 ? void 0 : _syncPointerBlock$for.id;
	if (!referencePointerId) return null;
	return /* @__PURE__ */ jsx(NotionBlockRenderer, {
		level,
		blockId: referencePointerId
	}, referencePointerId);
}

//#endregion
//#region src/components/tab-block.tsx
function TabBlock(props) {
	var _block$content, _activeTabBlock$conte;
	const { recordMap } = useNotionContext();
	const { block, blockId, level, ...forwardProps } = props;
	const tabIds = (_block$content = block.content) !== null && _block$content !== void 0 ? _block$content : [];
	const [activeIndex, setActiveIndex] = React.useState(0);
	const tabScrollRef = React.useRef(null);
	const [scrollFadeLeft, setScrollFadeLeft] = React.useState(false);
	const [scrollFadeRight, setScrollFadeRight] = React.useState(false);
	const updateTabScrollFades = React.useCallback(() => {
		const el = tabScrollRef.current;
		if (!el) return;
		const { scrollLeft, scrollWidth, clientWidth } = el;
		const maxScroll = scrollWidth - clientWidth;
		const epsilon = 1;
		setScrollFadeLeft(scrollLeft > epsilon);
		setScrollFadeRight(maxScroll > epsilon && scrollLeft < maxScroll - epsilon);
	}, []);
	React.useLayoutEffect(() => {
		updateTabScrollFades();
	}, [updateTabScrollFades]);
	React.useEffect(() => {
		const el = tabScrollRef.current;
		if (!el) return;
		const ro = new ResizeObserver(() => updateTabScrollFades());
		ro.observe(el);
		const list = el.firstElementChild;
		if (list) ro.observe(list);
		window.addEventListener("resize", updateTabScrollFades);
		return () => {
			ro.disconnect();
			window.removeEventListener("resize", updateTabScrollFades);
		};
	}, [updateTabScrollFades]);
	React.useEffect(() => {
		if (!tabIds.length) return;
		setActiveIndex((i) => Math.min(i, tabIds.length - 1));
	}, [tabIds.length]);
	const renderSubtree = (childBlockId, lvl) => {
		var _b$content;
		const b = getBlockValue(recordMap.block[childBlockId]);
		if (!b) return null;
		return /* @__PURE__ */ jsx(Block$1, {
			...forwardProps,
			block: b,
			level: lvl,
			children: (_b$content = b.content) === null || _b$content === void 0 ? void 0 : _b$content.map((cid) => renderSubtree(cid, lvl + 1))
		}, childBlockId);
	};
	if (!tabIds.length) return /* @__PURE__ */ jsx("div", { className: cs("notion-tab-block", "notion-blank", blockId) });
	const safeIndex = Math.min(activeIndex, tabIds.length - 1);
	const activeTabId = tabIds[safeIndex];
	if (!activeTabId) return /* @__PURE__ */ jsx("div", { className: cs("notion-tab-block", "notion-blank", blockId) });
	const activeTabBlock = getBlockValue(recordMap.block[activeTabId]);
	const panelBlocks = (_activeTabBlock$conte = activeTabBlock === null || activeTabBlock === void 0 ? void 0 : activeTabBlock.content) !== null && _activeTabBlock$conte !== void 0 ? _activeTabBlock$conte : [];
	const baseId = `notion-tab-${uuidToId(block.id)}`;
	return /* @__PURE__ */ jsx("div", {
		className: cs("notion-selectable", "notion-tab-block", blockId),
		"data-block-id": uuidToId(block.id),
		dir: "ltr",
		children: /* @__PURE__ */ jsxs("div", {
			className: "notion-tab-block-inner",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "notion-tab-header-row",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "notion-tab-scroll-host",
					children: [
						/* @__PURE__ */ jsx("div", {
							ref: tabScrollRef,
							className: "notion-tab-scroll",
							onScroll: updateTabScrollFades,
							children: /* @__PURE__ */ jsx("div", {
								role: "tablist",
								"aria-label": "Tab block",
								className: "notion-tab-list-inner",
								children: tabIds.map((tabId, i) => {
									var _tabLabelBlock$proper;
									const tabLabelBlock = getBlockValue(recordMap.block[tabId]);
									const rawTitle = tabLabelBlock ? getTextContent((_tabLabelBlock$proper = tabLabelBlock.properties) === null || _tabLabelBlock$proper === void 0 ? void 0 : _tabLabelBlock$proper.title) : "";
									const label = rawTitle.trim() !== "" ? rawTitle : `Tab ${i + 1}`;
									const isSelected = i === safeIndex;
									return /* @__PURE__ */ jsx("div", {
										className: "notion-tab-pill-wrap",
										children: /* @__PURE__ */ jsx("button", {
											type: "button",
											role: "tab",
											id: `${baseId}-tab-${i}`,
											"aria-selected": isSelected,
											"aria-controls": `${baseId}-panel`,
											"aria-posinset": i + 1,
											"aria-setsize": tabIds.length,
											tabIndex: isSelected ? 0 : -1,
											onClick: () => setActiveIndex(i),
											className: cs("notion-tab-button", isSelected && "notion-tab-button-active"),
											children: /* @__PURE__ */ jsx("span", {
												className: "notion-tab-button-label notranslate",
												children: label
											})
										})
									}, tabId);
								})
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: cs("notion-tab-scroll-fade notion-tab-scroll-fade-left", scrollFadeLeft && "notion-tab-scroll-fade-visible"),
							"aria-hidden": true
						}),
						/* @__PURE__ */ jsx("div", {
							className: cs("notion-tab-scroll-fade notion-tab-scroll-fade-right", scrollFadeRight && "notion-tab-scroll-fade-visible"),
							"aria-hidden": true
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "notion-tab-add-placeholder",
					"aria-hidden": true
				})]
			}), /* @__PURE__ */ jsx("div", {
				role: "tabpanel",
				id: `${baseId}-panel`,
				"aria-labelledby": `${baseId}-tab-${safeIndex}`,
				className: "notion-tab-panel",
				children: panelBlocks.map((childId) => renderSubtree(childId, level + 1))
			})]
		})
	});
}

//#endregion
//#region src/icons/link-icon.tsx
function LinkIcon(props) {
	const { className, ...rest } = props;
	return /* @__PURE__ */ jsx("svg", {
		className,
		...rest,
		viewBox: "0 0 16 16",
		width: "16",
		height: "16",
		children: /* @__PURE__ */ jsx("path", {
			fillRule: "evenodd",
			d: "M7.775 3.275a.75.75 0 001.06 1.06l1.25-1.25a2 2 0 112.83 2.83l-2.5 2.5a2 2 0 01-2.83 0 .75.75 0 00-1.06 1.06 3.5 3.5 0 004.95 0l2.5-2.5a3.5 3.5 0 00-4.95-4.95l-1.25 1.25zm-4.69 9.64a2 2 0 010-2.83l2.5-2.5a2 2 0 012.83 0 .75.75 0 001.06-1.06 3.5 3.5 0 00-4.95 0l-2.5 2.5a3.5 3.5 0 004.95 4.95l1.25-1.25a.75.75 0 00-1.06-1.06l-1.25 1.25a2 2 0 01-2.83 0z"
		})
	});
}

//#endregion
//#region src/block.tsx
const tocIndentLevelCache = {};
const pageCoverStyleCache = {};
function Block$1(props) {
	const ctx = useNotionContext();
	const { components, fullPage, darkMode, recordMap, mapPageUrl, mapImageUrl, showTableOfContents, minTableOfContentsItems, tableOfContentsTitle, defaultPageIcon, defaultPageCover, defaultPageCoverPosition } = ctx;
	const [activeSection, setActiveSection] = React.useState(null);
	const { block, children, level, className, bodyClassName, header, footer, pageHeader, pageFooter, pageTitle, pageAside, pageCover, hideBlockId, disableHeader } = props;
	if (!block) return null;
	if (level === 0 && block.type === "collection_view") block.type = "collection_view_page";
	const blockId = hideBlockId ? "notion-block" : `notion-block-${uuidToId(block.id)}`;
	switch (block.type) {
		case "collection_view_page":
		case "page": if (level === 0) {
			const { page_icon = defaultPageIcon, page_cover = defaultPageCover, page_cover_position = defaultPageCoverPosition, page_full_width, page_small_text } = block.format || {};
			if (fullPage) {
				var _getBlockValue, _getBlockIcon;
				const properties = block.type === "page" ? block.properties : { title: (_getBlockValue = getBlockValue(recordMap.collection[getBlockCollectionId(block, recordMap)])) === null || _getBlockValue === void 0 ? void 0 : _getBlockValue.name };
				const pageCoverObjectPosition = `center ${(1 - (page_cover_position || .5)) * 100}%`;
				let pageCoverStyle = pageCoverStyleCache[pageCoverObjectPosition];
				if (!pageCoverStyle) pageCoverStyle = pageCoverStyleCache[pageCoverObjectPosition] = { objectPosition: pageCoverObjectPosition };
				const pageIcon = (_getBlockIcon = getBlockIcon(block, recordMap)) !== null && _getBlockIcon !== void 0 ? _getBlockIcon : defaultPageIcon;
				const isPageIconUrl = pageIcon && isUrl(pageIcon);
				const toc = getPageTableOfContents(block, recordMap);
				const hasToc = showTableOfContents && toc.length >= minTableOfContentsItems;
				const hasAside = !!((hasToc || pageAside) && !page_full_width);
				const hasPageCover = !!(pageCover || page_cover);
				return /* @__PURE__ */ jsxs("div", {
					className: cs("notion", "notion-app", darkMode ? "dark-mode" : "light-mode", blockId, className),
					children: [/* @__PURE__ */ jsx("div", { className: "notion-viewport" }), /* @__PURE__ */ jsxs("div", {
						className: "notion-frame",
						children: [
							!disableHeader && /* @__PURE__ */ jsx(components.Header, { block }),
							header,
							/* @__PURE__ */ jsxs("div", {
								className: "notion-page-scroller",
								children: [
									hasPageCover && (pageCover !== null && pageCover !== void 0 ? pageCover : /* @__PURE__ */ jsx("div", {
										className: "notion-page-cover-wrapper",
										children: /* @__PURE__ */ jsx(LazyImage, {
											src: mapImageUrl(page_cover, block),
											alt: getTextContent(properties === null || properties === void 0 ? void 0 : properties.title),
											priority: true,
											fill: true,
											sizes: "100vw",
											className: "notion-page-cover",
											style: pageCoverStyle
										})
									})),
									/* @__PURE__ */ jsxs("main", {
										className: cs("notion-page", hasPageCover ? "notion-page-has-cover" : "notion-page-no-cover", page_icon ? "notion-page-has-icon" : "notion-page-no-icon", isPageIconUrl ? "notion-page-has-image-icon" : "notion-page-has-text-icon", "notion-full-page", page_full_width && "notion-full-width", page_small_text && "notion-small-text", bodyClassName),
										children: [
											page_icon && /* @__PURE__ */ jsx(PageIcon, {
												block,
												defaultIcon: defaultPageIcon,
												inline: false
											}),
											pageHeader,
											/* @__PURE__ */ jsx("h1", {
												className: "notion-title",
												children: pageTitle !== null && pageTitle !== void 0 ? pageTitle : /* @__PURE__ */ jsx(Text, {
													value: properties === null || properties === void 0 ? void 0 : properties.title,
													block
												})
											}),
											(block.type === "collection_view_page" || block.type === "page" && block.parent_table === "collection") && /* @__PURE__ */ jsx(components.Collection, {
												block,
												ctx
											}),
											block.type !== "collection_view_page" && /* @__PURE__ */ jsxs("div", {
												className: cs("notion-page-content", hasAside && "notion-page-content-has-aside", hasToc && "notion-page-content-has-toc"),
												children: [/* @__PURE__ */ jsx("article", {
													className: "notion-page-content-inner",
													children
												}), hasAside && /* @__PURE__ */ jsx(PageAside, {
													toc,
													tocTitle: tableOfContentsTitle,
													activeSection,
													setActiveSection,
													hasToc,
													hasAside,
													pageAside
												})]
											}),
											pageFooter
										]
									}),
									footer
								]
							})
						]
					})]
				});
			} else return /* @__PURE__ */ jsxs("main", {
				className: cs("notion", darkMode ? "dark-mode" : "light-mode", "notion-page", page_full_width && "notion-full-width", page_small_text && "notion-small-text", blockId, className, bodyClassName),
				children: [
					/* @__PURE__ */ jsx("div", { className: "notion-viewport" }),
					pageHeader,
					(block.type === "collection_view_page" || block.type === "page" && block.parent_table === "collection") && /* @__PURE__ */ jsx(components.Collection, {
						block,
						ctx
					}),
					block.type !== "collection_view_page" && children,
					pageFooter
				]
			});
		} else {
			var _block$format;
			const blockColor = (_block$format = block.format) === null || _block$format === void 0 ? void 0 : _block$format.block_color;
			return /* @__PURE__ */ jsx(components.PageLink, {
				className: cs("notion-page-link", blockColor && `notion-${blockColor}`, blockId),
				href: mapPageUrl(block.id),
				children: /* @__PURE__ */ jsx(PageTitle, { block })
			});
		}
		case "header":
		case "sub_header":
		case "sub_sub_header":
		case "header_4": {
			var _block$format2, _block$format3, _block$format4;
			if (!block.properties) return null;
			const blockColor = (_block$format2 = block.format) === null || _block$format2 === void 0 ? void 0 : _block$format2.block_color;
			const id = uuidToId(block.id);
			const title = getTextContent(block.properties.title) || `Notion Header ${id}`;
			let indentLevel = tocIndentLevelCache[block.id];
			let indentLevelClass;
			if (indentLevel === void 0) {
				const page = getBlockParentPage(block, recordMap);
				if (page) {
					const tocItem = getPageTableOfContents(page, recordMap).find((tocItem) => tocItem.id === block.id);
					if (tocItem) {
						indentLevel = tocItem.indentLevel;
						tocIndentLevelCache[block.id] = indentLevel;
					}
				}
			}
			if (indentLevel !== void 0) indentLevelClass = `notion-h-indent-${indentLevel}`;
			const isH1 = block.type === "header";
			const isH2 = block.type === "sub_header";
			const isH3 = block.type === "sub_sub_header";
			const isH4 = block.type === "header_4";
			const classNameStr = cs(isH1 && "notion-h notion-h1", isH2 && "notion-h notion-h2", isH3 && "notion-h notion-h3", isH4 && "notion-h notion-h4", blockColor && `notion-${blockColor}`, indentLevelClass, blockId);
			const innerHeader = /* @__PURE__ */ jsxs("span", { children: [
				/* @__PURE__ */ jsx("div", {
					id,
					className: "notion-header-anchor"
				}),
				!((_block$format3 = block.format) === null || _block$format3 === void 0 ? void 0 : _block$format3.toggleable) && /* @__PURE__ */ jsx("a", {
					className: "notion-hash-link",
					href: `#${id}`,
					title,
					children: /* @__PURE__ */ jsx(LinkIcon, {})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "notion-h-title",
					children: /* @__PURE__ */ jsx(Text, {
						value: block.properties.title,
						block
					})
				})
			] });
			let headerBlock = null;
			if (isH1) headerBlock = /* @__PURE__ */ jsx("h2", {
				className: classNameStr,
				"data-id": id,
				children: innerHeader
			});
			else if (isH2) headerBlock = /* @__PURE__ */ jsx("h3", {
				className: classNameStr,
				"data-id": id,
				children: innerHeader
			});
			else if (isH3) headerBlock = /* @__PURE__ */ jsx("h4", {
				className: classNameStr,
				"data-id": id,
				children: innerHeader
			});
			else headerBlock = /* @__PURE__ */ jsx("h5", {
				className: classNameStr,
				"data-id": id,
				children: innerHeader
			});
			if ((_block$format4 = block.format) === null || _block$format4 === void 0 ? void 0 : _block$format4.toggleable) return /* @__PURE__ */ jsxs("details", {
				className: cs("notion-toggle", blockId),
				children: [/* @__PURE__ */ jsx("summary", { children: headerBlock }), /* @__PURE__ */ jsx("div", { children })]
			});
			else return headerBlock;
		}
		case "divider": return /* @__PURE__ */ jsx("hr", { className: cs("notion-hr", blockId) });
		case "text": {
			var _block$content, _block$format5, _block$properties;
			if (!block.properties && !((_block$content = block.content) === null || _block$content === void 0 ? void 0 : _block$content.length)) return /* @__PURE__ */ jsx("div", {
				className: cs("notion-blank", blockId),
				children: "\xA0"
			});
			const blockColor = (_block$format5 = block.format) === null || _block$format5 === void 0 ? void 0 : _block$format5.block_color;
			return /* @__PURE__ */ jsxs("div", {
				className: cs("notion-text", blockColor && `notion-${blockColor}`, blockId),
				children: [((_block$properties = block.properties) === null || _block$properties === void 0 ? void 0 : _block$properties.title) && /* @__PURE__ */ jsx(Text, {
					value: block.properties.title,
					block
				}), children && /* @__PURE__ */ jsx("div", {
					className: "notion-text-children",
					children
				})]
			});
		}
		case "bulleted_list":
		case "numbered_list": {
			var _getBlockValue2;
			const wrapList = (content, start) => block.type === "bulleted_list" ? /* @__PURE__ */ jsx("ul", {
				className: cs("notion-list", "notion-list-disc", blockId),
				children: content
			}) : /* @__PURE__ */ jsx("ol", {
				start,
				className: cs("notion-list", "notion-list-numbered", blockId),
				style: block.type === "numbered_list" ? { listStyleType: getListStyle(getListNestingLevel(block.id, recordMap.block)) } : void 0,
				children: content
			});
			let output = null;
			const isTopLevel = block.type !== ((_getBlockValue2 = getBlockValue(recordMap.block[block.parent_id])) === null || _getBlockValue2 === void 0 ? void 0 : _getBlockValue2.type);
			const start = getListNumber(block.id, recordMap.block);
			if (block.content) {
				const listItem = block.properties ? /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Text, {
					value: block.properties.title,
					block
				}) }) : null;
				if (block.type === "bulleted_list") output = /* @__PURE__ */ jsxs(Fragment, { children: [listItem, /* @__PURE__ */ jsx("ul", {
					className: cs("notion-list", "notion-list-disc", blockId),
					children
				})] });
				else {
					const nestingLevel = getListNestingLevel(block.id, recordMap.block);
					output = /* @__PURE__ */ jsxs(Fragment, { children: [listItem, /* @__PURE__ */ jsx("ol", {
						className: cs("notion-list", "notion-list-numbered", blockId),
						style: { listStyleType: getListStyle(nestingLevel + 1) },
						children
					})] });
				}
			} else output = block.properties ? /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Text, {
				value: block.properties.title,
				block
			}) }) : null;
			return isTopLevel ? wrapList(output, start) : output;
		}
		case "embed": return /* @__PURE__ */ jsx(components.Embed, {
			blockId,
			block
		});
		case "replit":
		case "tweet":
		case "maps":
		case "pdf":
		case "figma":
		case "typeform":
		case "codepen":
		case "excalidraw":
		case "image":
		case "gist":
		case "video": return /* @__PURE__ */ jsx(AssetWrapper, {
			blockId,
			block
		});
		case "drive":
			var _block$format6;
			if (!((_block$format6 = block.format) === null || _block$format6 === void 0 ? void 0 : _block$format6.drive_properties)) {
				var _block$format7;
				if ((_block$format7 = block.format) === null || _block$format7 === void 0 ? void 0 : _block$format7.display_source) return /* @__PURE__ */ jsx(AssetWrapper, {
					blockId,
					block
				});
			}
			return /* @__PURE__ */ jsx(GoogleDrive, {
				block,
				className: blockId
			});
		case "audio": return /* @__PURE__ */ jsx(Audio, {
			block,
			className: blockId
		});
		case "file": return /* @__PURE__ */ jsx(File, {
			block,
			className: blockId
		});
		case "equation": return /* @__PURE__ */ jsx(components.Equation, {
			block,
			inline: false,
			className: blockId
		});
		case "code": return /* @__PURE__ */ jsx(components.Code, { block });
		case "column_list": return /* @__PURE__ */ jsx("div", {
			className: cs("notion-row", blockId),
			children
		});
		case "column": {
			var _block$format8, _parent$content;
			const spacerWidth = `min(32px, 4vw)`;
			const ratio = ((_block$format8 = block.format) === null || _block$format8 === void 0 ? void 0 : _block$format8.column_ratio) || .5;
			const parent = getBlockValue(recordMap.block[block.parent_id]);
			const style = { width: `calc((100% - (${((parent === null || parent === void 0 || (_parent$content = parent.content) === null || _parent$content === void 0 ? void 0 : _parent$content.length) || Math.max(2, Math.ceil(1 / ratio))) - 1} * ${spacerWidth})) * ${ratio})` };
			return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("div", {
				className: cs("notion-column", blockId),
				style,
				children
			}), /* @__PURE__ */ jsx("div", { className: "notion-spacer" })] });
		}
		case "quote": {
			var _block$format9;
			if (!block.properties) return null;
			const blockColor = (_block$format9 = block.format) === null || _block$format9 === void 0 ? void 0 : _block$format9.block_color;
			return /* @__PURE__ */ jsxs("blockquote", {
				className: cs("notion-quote", blockColor && `notion-${blockColor}`, blockId),
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Text, {
					value: block.properties.title,
					block
				}) }), children]
			});
		}
		case "collection_view": return /* @__PURE__ */ jsx(components.Collection, {
			block,
			className: blockId,
			ctx
		});
		case "callout": if (components.Callout) return /* @__PURE__ */ jsx(components.Callout, {
			block,
			className: blockId
		});
		else {
			var _block$format10, _block$format11, _block$properties2;
			return /* @__PURE__ */ jsxs("div", {
				className: cs("notion-callout", ((_block$format10 = block.format) === null || _block$format10 === void 0 ? void 0 : _block$format10.block_color) && `notion-${(_block$format11 = block.format) === null || _block$format11 === void 0 ? void 0 : _block$format11.block_color}_co`, blockId),
				children: [/* @__PURE__ */ jsx(PageIcon, {
					block,
					hideDefaultIcon: true
				}), /* @__PURE__ */ jsxs("div", {
					className: "notion-callout-text",
					children: [/* @__PURE__ */ jsx(Text, {
						value: (_block$properties2 = block.properties) === null || _block$properties2 === void 0 ? void 0 : _block$properties2.title,
						block
					}), children]
				})]
			});
		}
		case "bookmark": {
			var _link$, _block$format12, _block$properties3, _block$properties4, _block$format13, _block$format14, _block$format15, _block$format16, _block$properties5;
			if (!block.properties) return null;
			const link = block.properties.link;
			if (!link || !((_link$ = link[0]) === null || _link$ === void 0 ? void 0 : _link$[0])) return null;
			let title = getTextContent(block.properties.title);
			if (!title) title = getTextContent(link);
			if (title) {
				if (title.startsWith("http")) try {
					title = new URL(title).hostname;
				} catch (_unused) {}
			}
			return /* @__PURE__ */ jsx("div", {
				className: "notion-row",
				children: /* @__PURE__ */ jsxs(components.Link, {
					target: "_blank",
					rel: "noopener noreferrer",
					className: cs("notion-bookmark", ((_block$format12 = block.format) === null || _block$format12 === void 0 ? void 0 : _block$format12.block_color) && `notion-${block.format.block_color}`, blockId),
					href: link[0][0],
					children: [/* @__PURE__ */ jsxs("div", { children: [
						title && /* @__PURE__ */ jsx("div", {
							className: "notion-bookmark-title",
							children: /* @__PURE__ */ jsx(Text, {
								value: [[title]],
								block
							})
						}),
						((_block$properties3 = block.properties) === null || _block$properties3 === void 0 ? void 0 : _block$properties3.description) && /* @__PURE__ */ jsx("div", {
							className: "notion-bookmark-description",
							children: /* @__PURE__ */ jsx(Text, {
								value: (_block$properties4 = block.properties) === null || _block$properties4 === void 0 ? void 0 : _block$properties4.description,
								block
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "notion-bookmark-link",
							children: [((_block$format13 = block.format) === null || _block$format13 === void 0 ? void 0 : _block$format13.bookmark_icon) && /* @__PURE__ */ jsx("div", {
								className: "notion-bookmark-link-icon",
								children: /* @__PURE__ */ jsx(LazyImage, {
									src: mapImageUrl((_block$format14 = block.format) === null || _block$format14 === void 0 ? void 0 : _block$format14.bookmark_icon, block),
									alt: title,
									fill: true,
									sizes: "16px",
									unoptimized: true
								})
							}), /* @__PURE__ */ jsx("div", {
								className: "notion-bookmark-link-text",
								children: /* @__PURE__ */ jsx(Text, {
									value: link,
									block
								})
							})]
						})
					] }), ((_block$format15 = block.format) === null || _block$format15 === void 0 ? void 0 : _block$format15.bookmark_cover) && /* @__PURE__ */ jsx("div", {
						className: "notion-bookmark-image",
						children: /* @__PURE__ */ jsx(LazyImage, {
							src: mapImageUrl((_block$format16 = block.format) === null || _block$format16 === void 0 ? void 0 : _block$format16.bookmark_cover, block),
							alt: getTextContent((_block$properties5 = block.properties) === null || _block$properties5 === void 0 ? void 0 : _block$properties5.title),
							fill: true,
							sizes: "(max-width: 640px) 0px, 25vw",
							unoptimized: true,
							style: { objectFit: "cover" }
						})
					})]
				})
			});
		}
		case "toggle":
			var _block$properties6;
			return /* @__PURE__ */ jsxs("details", {
				className: cs("notion-toggle", blockId),
				children: [/* @__PURE__ */ jsx("summary", { children: /* @__PURE__ */ jsx(Text, {
					value: (_block$properties6 = block.properties) === null || _block$properties6 === void 0 ? void 0 : _block$properties6.title,
					block
				}) }), /* @__PURE__ */ jsx("div", { children })]
			});
		case "button": {
			const ButtonComponent = components.Button || Button;
			return /* @__PURE__ */ jsx(ButtonComponent, {
				blockId,
				block,
				className: blockId
			});
		}
		case "table_of_contents": {
			var _block$format17;
			const page = getBlockParentPage(block, recordMap);
			if (!page) return null;
			const toc = getPageTableOfContents(page, recordMap);
			const blockColor = (_block$format17 = block.format) === null || _block$format17 === void 0 ? void 0 : _block$format17.block_color;
			return /* @__PURE__ */ jsx("div", {
				className: cs("notion-table-of-contents", blockColor && `notion-${blockColor}`, blockId),
				children: toc.map((tocItem) => /* @__PURE__ */ jsx("a", {
					href: `#${uuidToId(tocItem.id)}`,
					className: "notion-table-of-contents-item",
					children: /* @__PURE__ */ jsx("span", {
						className: "notion-table-of-contents-item-body",
						style: {
							display: "inline-block",
							marginLeft: tocItem.indentLevel * 24
						},
						children: tocItem.text
					})
				}, tocItem.id))
			});
		}
		case "to_do": {
			var _block$properties7, _block$properties8;
			const isChecked = ((_block$properties7 = block.properties) === null || _block$properties7 === void 0 || (_block$properties7 = _block$properties7.checked) === null || _block$properties7 === void 0 || (_block$properties7 = _block$properties7[0]) === null || _block$properties7 === void 0 ? void 0 : _block$properties7[0]) === "Yes";
			return /* @__PURE__ */ jsxs("div", {
				className: cs("notion-to-do", blockId),
				children: [/* @__PURE__ */ jsxs("div", {
					className: "notion-to-do-item",
					children: [/* @__PURE__ */ jsx(components.Checkbox, {
						blockId,
						isChecked
					}), /* @__PURE__ */ jsx("div", {
						className: cs("notion-to-do-body", isChecked && `notion-to-do-checked`),
						children: /* @__PURE__ */ jsx(Text, {
							value: (_block$properties8 = block.properties) === null || _block$properties8 === void 0 ? void 0 : _block$properties8.title,
							block
						})
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "notion-to-do-children",
					children
				})]
			});
		}
		case "transclusion_container": return /* @__PURE__ */ jsx("div", {
			className: cs("notion-sync-block", blockId),
			children
		});
		case "transclusion_reference": return /* @__PURE__ */ jsx(SyncPointerBlock, {
			...props,
			level: level + 1
		});
		case "alias": {
			var _block$format18;
			const blockPointerId = block === null || block === void 0 || (_block$format18 = block.format) === null || _block$format18 === void 0 || (_block$format18 = _block$format18.alias_pointer) === null || _block$format18 === void 0 ? void 0 : _block$format18.id;
			const linkedBlock = getBlockValue(recordMap.block[blockPointerId]);
			if (!linkedBlock) {
				console.log("\"alias\" missing block", blockPointerId);
				return null;
			}
			return /* @__PURE__ */ jsx(components.PageLink, {
				className: cs("notion-page-link", blockPointerId),
				href: mapPageUrl(blockPointerId),
				children: /* @__PURE__ */ jsx(PageTitle, { block: linkedBlock })
			});
		}
		case "table": return /* @__PURE__ */ jsx("table", {
			className: cs("notion-simple-table", blockId),
			children: /* @__PURE__ */ jsx("tbody", { children })
		});
		case "table_row": {
			var _tableBlock$format, _tableBlock$format2, _block$format19, _tableBlock$format3, _tableBlock$format4, _tableBlock$content;
			const tableBlock = getBlockValue(recordMap.block[block.parent_id]);
			if (!tableBlock) return null;
			const order = (_tableBlock$format = tableBlock.format) === null || _tableBlock$format === void 0 ? void 0 : _tableBlock$format.table_block_column_order;
			const formatMap = (_tableBlock$format2 = tableBlock.format) === null || _tableBlock$format2 === void 0 ? void 0 : _tableBlock$format2.table_block_column_format;
			const backgroundColor = (_block$format19 = block.format) === null || _block$format19 === void 0 ? void 0 : _block$format19.block_color;
			const hasRowHeader = ((_tableBlock$format3 = tableBlock.format) === null || _tableBlock$format3 === void 0 ? void 0 : _tableBlock$format3.table_block_column_header) === true;
			const hasColumnHeader = ((_tableBlock$format4 = tableBlock.format) === null || _tableBlock$format4 === void 0 ? void 0 : _tableBlock$format4.table_block_row_header) === true;
			const isHeaderRow = hasRowHeader && ((_tableBlock$content = tableBlock.content) === null || _tableBlock$content === void 0 ? void 0 : _tableBlock$content[0]) === block.id;
			if (!tableBlock || !order) return null;
			return /* @__PURE__ */ jsx("tr", {
				className: cs("notion-simple-table-row", backgroundColor && `notion-${backgroundColor}`, isHeaderRow && "notion-simple-table-header-row", blockId),
				children: order.map((column, columnIndex) => {
					var _formatMap$column, _formatMap$column2, _block$properties9;
					const color = formatMap === null || formatMap === void 0 || (_formatMap$column = formatMap[column]) === null || _formatMap$column === void 0 ? void 0 : _formatMap$column.color;
					const isHeaderColumn = hasColumnHeader && columnIndex === 0;
					return /* @__PURE__ */ jsx("td", {
						className: cs(color ? `notion-${color}` : "", isHeaderColumn && "notion-simple-table-header-cell"),
						style: { width: (formatMap === null || formatMap === void 0 || (_formatMap$column2 = formatMap[column]) === null || _formatMap$column2 === void 0 ? void 0 : _formatMap$column2.width) || 120 },
						children: /* @__PURE__ */ jsx("div", {
							className: "notion-simple-table-cell",
							children: /* @__PURE__ */ jsx(Text, {
								value: ((_block$properties9 = block.properties) === null || _block$properties9 === void 0 ? void 0 : _block$properties9[column]) || [["ㅤ"]],
								block
							})
						})
					}, column);
				})
			});
		}
		case "tab": {
			const { children: _tabChildren, ...tabBlockProps } = props;
			return /* @__PURE__ */ jsx(TabBlock, {
				...tabBlockProps,
				block,
				blockId,
				level
			});
		}
		case "external_object_instance": return /* @__PURE__ */ jsx(EOI, {
			block,
			className: blockId
		});
		default:
			console.log("Unsupported block type " + block.type, JSON.stringify(block, null, 2));
			return /* @__PURE__ */ jsx("div", {});
	}
}

//#endregion
//#region src/renderer.tsx
function NotionRenderer({ components, recordMap, mapPageUrl, mapImageUrl, searchNotion, isShowingSearch, onHideSearch, fullPage, rootPageId, rootDomain, darkMode, previewImages, forceCustomImages, showCollectionViewDropdown, linkTableTitleProperties, isLinkCollectionToUrlProperty, isImageZoomable = true, showTableOfContents, minTableOfContentsItems, tableOfContentsTitle, defaultPageIcon, defaultPageCover, defaultPageCoverPosition, ...rest }) {
	const zoom = React$1.useMemo(() => !!globalThis.window && mediumZoom({
		background: "rgba(0, 0, 0, 0.8)",
		minZoomScale: 2,
		margin: getMediumZoomMargin()
	}), []);
	return /* @__PURE__ */ jsx(NotionContextProvider, {
		components,
		recordMap,
		mapPageUrl,
		mapImageUrl,
		searchNotion,
		isShowingSearch,
		onHideSearch,
		fullPage,
		rootPageId,
		rootDomain,
		darkMode,
		previewImages,
		forceCustomImages,
		showCollectionViewDropdown,
		linkTableTitleProperties,
		isLinkCollectionToUrlProperty,
		showTableOfContents,
		minTableOfContentsItems,
		tableOfContentsTitle,
		defaultPageIcon,
		defaultPageCover,
		defaultPageCoverPosition,
		zoom: isImageZoomable ? zoom : null,
		children: /* @__PURE__ */ jsx(NotionBlockRenderer, { ...rest })
	});
}
function NotionBlockRenderer({ level = 0, blockId, ...props }) {
	var _block$content;
	const { recordMap } = useNotionContext();
	const id = blockId || Object.keys(recordMap.block)[0];
	const block = getBlockValue(recordMap.block[id]);
	if (!block) {
		console.warn("missing block", blockId);
		return null;
	}
	return /* @__PURE__ */ jsx(Block$1, {
		level,
		block,
		...props,
		children: block === null || block === void 0 || (_block$content = block.content) === null || _block$content === void 0 ? void 0 : _block$content.map((contentBlockId) => /* @__PURE__ */ jsx(NotionBlockRenderer, {
			blockId: contentBlockId,
			level: level + 1,
			...props
		}, contentBlockId))
	}, id);
}
function getMediumZoomMargin() {
	const width = window.innerWidth;
	if (width < 500) return 8;
	else if (width < 800) return 20;
	else if (width < 1280) return 30;
	else if (width < 1600) return 40;
	else if (width < 1920) return 48;
	else return 72;
}

//#endregion
export { isBrowser as C, __toESM as E, getYoutubeId as S, __commonJSMin as T, cs as _, dummyLink as a, getHashFragmentValue as b, Header as c, Text as d, PageTitle as f, LazyImage as g, GracefulImage as h, NotionContextProvider as i, Search as l, PageIconImpl as m, Button as n, useNotionContext as o, PageIcon as p, NotionContextConsumer as r, Breadcrumbs as s, NotionRenderer as t, Checkbox as u, formatDate as v, isUrl as w, getUrlParams as x, formatNotionDateTime as y };
//# sourceMappingURL=src-Hmol2Mwb.js.map