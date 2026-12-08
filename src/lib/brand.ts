/** Absolute path to the MFAB logo in /public */
export const MFAB_LOGO_SRC = "/assets/images/logo/LogoMFAB_3.svg";

export const ARROW_RIGHT_SRC = "/assets/images/svg/arrow-right.png";

/** Root-absolute public path so nested routes do not resolve `assets/...` as `/work/assets/...`. */
export function publicAsset(path: string): string {
  if (!path) return path;
  if (
    /^(https?:)?\/\//i.test(path) ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  return path.startsWith("/") ? path : `/${path}`;
}
