import { EquationBlock } from "notion-types";
//#region src/third-party/equation.d.ts
declare function Equation({ block, math, inline, className, ...rest }: {
  block: EquationBlock;
  math?: string;
  inline?: boolean;
  className?: string;
}): import("react").JSX.Element | null;
//#endregion
export { Equation };
//# sourceMappingURL=equation.d.ts.map