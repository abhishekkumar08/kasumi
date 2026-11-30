import { MENU, OPEN_MENU, NAVIGATION, SIGN_OUT } from "./shared.js";

/** Strings MobileTopBar renders itself. */
export const MOBILE_TOP_BAR_COPY = {
  MENU,
  OPEN_MENU,
  CLOSE_MENU: "Close menu",
  NAVIGATION,
  MENU_LABEL: (appName) => `${appName} menu`,
  SWITCH_TO_LIGHT: "Switch to light theme",
  SWITCH_TO_DARK: "Switch to dark theme",
  SIGN_OUT,
  SIGNED_IN_AS: (name) => `Signed in as ${name}`,
};
