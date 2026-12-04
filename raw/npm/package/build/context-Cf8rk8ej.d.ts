import React$1 from "react";
import * as types from "notion-types";
import { ExtendedRecordMap } from "notion-types";
//#region src/types.d.ts
type MapPageUrlFn = (pageId: string, recordMap?: types.ExtendedRecordMap) => string;
type MapImageUrlFn = (url: string | undefined, block: types.Block) => string | undefined;
type SearchNotionFn = (params: types.SearchParams) => Promise<types.SearchResults>;
type ComponentOverrideFn = (props: any, defaultValueFn: () => React.ReactNode) => any;
interface NotionComponents {
  Image: any;
  Link: any;
  PageLink: any;
  Checkbox: React.FC<{
    isChecked: boolean;
    blockId?: string;
  }>;
  Code: any;
  Equation: any;
  Callout?: any;
  Button?: React.ComponentType<{
    blockId: string;
    block: types.ButtonBlock;
    className?: string;
  }>;
  Collection: any;
  Property?: any;
  propertyTextValue: ComponentOverrideFn;
  propertySelectValue: ComponentOverrideFn;
  propertyRelationValue: ComponentOverrideFn;
  propertyFormulaValue: ComponentOverrideFn;
  propertyTitleValue: ComponentOverrideFn;
  propertyPersonValue: ComponentOverrideFn;
  propertyFileValue: ComponentOverrideFn;
  propertyCheckboxValue: ComponentOverrideFn;
  propertyUrlValue: ComponentOverrideFn;
  propertyEmailValue: ComponentOverrideFn;
  propertyPhoneNumberValue: ComponentOverrideFn;
  propertyNumberValue: ComponentOverrideFn;
  propertyLastEditedTimeValue: ComponentOverrideFn;
  propertyCreatedTimeValue: ComponentOverrideFn;
  propertyDateValue: ComponentOverrideFn;
  propertyAutoIncrementIdValue: ComponentOverrideFn;
  Pdf: any;
  Tweet: any;
  Modal: any;
  Embed: any;
  Header: any;
  nextImage?: any;
  nextLink?: any;
}
interface CollectionViewProps {
  collection: types.Collection;
  collectionView: types.CollectionView;
  collectionData: types.CollectionQueryResult;
  padding?: number;
  width?: number;
}
interface CollectionCardProps {
  collection: types.Collection;
  block: types.PageBlock;
  cover: types.CollectionCardCover;
  coverSize: types.CollectionCardCoverSize;
  coverAspect: types.CollectionCardCoverAspect;
  properties?: Array<{
    property: types.PropertyID;
    visible: boolean;
  }>;
  className?: string;
}
interface CollectionGroupProps {
  collection: types.Collection;
  collectionViewComponent: React.ElementType;
  collectionGroup: any;
  hidden: boolean;
  schema: any;
  value: any;
  summaryProps: any;
  detailsProps: any;
}
//#endregion
//#region src/context.d.ts
interface NotionContext {
  recordMap: ExtendedRecordMap;
  components: NotionComponents;
  mapPageUrl: MapPageUrlFn;
  mapImageUrl: MapImageUrlFn;
  searchNotion?: SearchNotionFn;
  isShowingSearch?: boolean;
  onHideSearch?: () => void;
  rootPageId?: string;
  rootDomain?: string;
  fullPage: boolean;
  darkMode: boolean;
  previewImages: boolean;
  forceCustomImages: boolean;
  showCollectionViewDropdown: boolean;
  linkTableTitleProperties: boolean;
  isLinkCollectionToUrlProperty: boolean;
  showTableOfContents: boolean;
  minTableOfContentsItems: number;
  tableOfContentsTitle?: string | null;
  defaultPageIcon?: string | null;
  defaultPageCover?: string | null;
  defaultPageCoverPosition?: number;
  zoom: any;
}
interface PartialNotionContext {
  recordMap?: ExtendedRecordMap;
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
  showTableOfContents?: boolean;
  minTableOfContentsItems?: number;
  tableOfContentsTitle?: string | null;
  defaultPageIcon?: string | null;
  defaultPageCover?: string | null;
  defaultPageCoverPosition?: number;
  zoom?: any;
}
declare function dummyLink({ href, rel, target, title, ...rest }: any): React$1.JSX.Element;
declare function NotionContextProvider({ components: themeComponents, children, mapPageUrl, mapImageUrl, rootPageId, recordMap, ...rest }: PartialNotionContext & {
  children?: React$1.ReactNode;
}): React$1.JSX.Element;
declare const NotionContextConsumer: React$1.Consumer<NotionContext>;
declare const useNotionContext: () => NotionContext;
//#endregion
export { dummyLink as a, CollectionGroupProps as c, MapImageUrlFn as d, MapPageUrlFn as f, PartialNotionContext as i, CollectionViewProps as l, SearchNotionFn as m, NotionContextConsumer as n, useNotionContext as o, NotionComponents as p, NotionContextProvider as r, CollectionCardProps as s, NotionContext as t, ComponentOverrideFn as u };
//# sourceMappingURL=context-Cf8rk8ej.d.ts.map