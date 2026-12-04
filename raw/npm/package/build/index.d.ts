import { a as dummyLink, c as CollectionGroupProps, d as MapImageUrlFn, f as MapPageUrlFn, i as PartialNotionContext, l as CollectionViewProps, m as SearchNotionFn, n as NotionContextConsumer, o as useNotionContext, p as NotionComponents, r as NotionContextProvider, s as CollectionCardProps, t as NotionContext, u as ComponentOverrideFn } from "./context-Cf8rk8ej.js";
import { formatDate, formatNotionDateTime, isUrl } from "notion-utils";
import * as React$1 from "react";
import React from "react";
import * as types from "notion-types";
import { Block, Decoration, ExtendedRecordMap } from "notion-types";
//#region src/components/button.d.ts
declare function Button({ block, blockId, className }: {
  blockId: string;
  block: types.ButtonBlock;
  className?: string;
}): React.JSX.Element | null;
//#endregion
//#region src/components/header.d.ts
declare function Header({ block }: {
  block: types.CollectionViewPageBlock | types.PageBlock;
}): React.JSX.Element;
declare function Breadcrumbs({ block, rootOnly }: {
  block: types.Block;
  rootOnly?: boolean;
}): React.JSX.Element;
declare function Search({ block, search, title }: {
  block: types.Block;
  search?: SearchNotionFn;
  title?: React.ReactNode;
}): React.JSX.Element;
//#endregion
//#region src/components/page-icon.d.ts
declare function PageIconImpl({ block, className, inline, hideDefaultIcon, defaultIcon }: {
  block: Block;
  className?: string;
  inline?: boolean;
  hideDefaultIcon?: boolean;
  defaultIcon?: string | null;
}): React.JSX.Element | null;
declare const PageIcon: React.MemoExoticComponent<typeof PageIconImpl>;
//#endregion
//#region src/components/text.d.ts
/**
 * Renders a single piece of Notion text, including basic rich text formatting.
 *
 * These represent the innermost leaf nodes of a Notion subtree.
 *
 * TODO: I think this implementation would be more correct if the reduce just added
 * attributes to the final element's style.
 */
declare function Text({ value, block, linkProps, linkProtocol }: {
  value?: Decoration[];
  block: Block;
  linkProps?: any;
  linkProtocol?: string;
  inline?: boolean;
}): React.JSX.Element;
//#endregion
//#region src/renderer.d.ts
declare function NotionRenderer({ components, recordMap, mapPageUrl, mapImageUrl, searchNotion, isShowingSearch, onHideSearch, fullPage, rootPageId, rootDomain, darkMode, previewImages, forceCustomImages, showCollectionViewDropdown, linkTableTitleProperties, isLinkCollectionToUrlProperty, isImageZoomable, showTableOfContents, minTableOfContentsItems, tableOfContentsTitle, defaultPageIcon, defaultPageCover, defaultPageCoverPosition, ...rest }: {
  recordMap: ExtendedRecordMap;
  components?: Partial<NotionComponents>;
  mapPageUrl?: MapPageUrlFn;
  mapImageUrl?: MapImageUrlFn;
  searchNotion?: SearchNotionFn;
  isShowingSearch?: boolean;
  onHideSearch?: () => void;
  rootPageId?: string;
  rootDomain?: string;
  fullPage?: boolean;
  darkMode?: boolean;
  previewImages?: boolean;
  forceCustomImages?: boolean;
  showCollectionViewDropdown?: boolean;
  linkTableTitleProperties?: boolean;
  isLinkCollectionToUrlProperty?: boolean;
  isImageZoomable?: boolean;
  showTableOfContents?: boolean;
  minTableOfContentsItems?: number;
  tableOfContentsTitle?: string | null;
  defaultPageIcon?: string;
  defaultPageCover?: string;
  defaultPageCoverPosition?: number;
  className?: string;
  bodyClassName?: string;
  header?: React$1.ReactNode;
  footer?: React$1.ReactNode;
  pageHeader?: React$1.ReactNode;
  pageFooter?: React$1.ReactNode;
  pageTitle?: React$1.ReactNode;
  pageAside?: React$1.ReactNode;
  pageCover?: React$1.ReactNode;
  blockId?: string;
  hideBlockId?: boolean;
  disableHeader?: boolean;
}): React$1.JSX.Element;
//#endregion
//#region src/utils.d.ts
declare const cs: (...classes: Array<string | undefined | false>) => string;
declare const getHashFragmentValue: (url: string) => string;
declare const isBrowser = true;
declare const getYoutubeId: (url: string) => string | null;
declare const getUrlParams: (url: string) => Record<string, string> | undefined;
//#endregion
export { Breadcrumbs, Button, CollectionCardProps, CollectionGroupProps, CollectionViewProps, ComponentOverrideFn, Header, MapImageUrlFn, MapPageUrlFn, NotionComponents, NotionContext, NotionContextConsumer, NotionContextProvider, NotionRenderer, PageIcon, PageIconImpl, PartialNotionContext, Search, SearchNotionFn, Text, cs, dummyLink, formatDate, formatNotionDateTime, getHashFragmentValue, getUrlParams, getYoutubeId, isBrowser, isUrl, useNotionContext };
//# sourceMappingURL=index.d.ts.map