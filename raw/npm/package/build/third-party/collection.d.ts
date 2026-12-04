import { t as NotionContext } from "../context-Cf8rk8ej.js";
import React from "react";
import * as types from "notion-types";
//#region src/third-party/property.d.ts
interface IPropertyProps {
  propertyId?: string;
  schema?: types.CollectionPropertySchema;
  data?: types.Decoration[];
  block?: types.Block;
  collection?: types.Collection;
  inline?: boolean;
  linkToTitlePage?: boolean;
  pageHeader?: boolean;
}
declare function PropertyImpl(props: IPropertyProps): React.JSX.Element | null;
declare const PropertyImplMemo: React.MemoExoticComponent<typeof PropertyImpl>;
//#endregion
//#region src/third-party/collection.d.ts
declare function Collection({ block, className, ctx }: {
  block: types.CollectionViewBlock | types.CollectionViewPageBlock | types.PageBlock;
  className?: string;
  ctx: NotionContext;
}): React.JSX.Element | null;
//#endregion
export { Collection, PropertyImplMemo as Property };
//# sourceMappingURL=collection.d.ts.map