import "styled-components";
import type { ThemeType } from "../types";

declare module "styled-components" {
  export interface DefaultTheme extends ThemeType {}
}