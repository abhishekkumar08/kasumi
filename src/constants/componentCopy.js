import { ACHIEVEMENT_COPY } from "./copy/achievement.js";
import { APP_SWITCHER_COPY } from "./copy/appSwitcher.js";
import { BREADCRUMB_COPY } from "./copy/breadcrumb.js";
import { CALENDAR_COPY } from "./copy/calendar.js";
import { CODE_BLOCK_COPY } from "./copy/codeBlock.js";
import { COLOR_SWATCHES_COPY } from "./copy/colorSwatches.js";
import { COMMAND_PALETTE_COPY } from "./copy/commandPalette.js";
import { DATE_RANGE_COPY } from "./copy/dateRange.js";
import { DATE_RANGE_SELECT_COPY } from "./copy/dateRangeSelect.js";
import { ERROR_BOUNDARY_COPY } from "./copy/errorBoundary.js";
import { ERROR_STATE_COPY } from "./copy/errorState.js";
import { FILE_DROPZONE_COPY } from "./copy/fileDropzone.js";
import { FILE_TREE_COPY } from "./copy/fileTree.js";
import { INLINE_CONFIRM_COPY } from "./copy/inlineConfirm.js";
import { LOAD_MORE_COPY } from "./copy/loadMore.js";
import { LOADING_COPY } from "./copy/loading.js";
import { MENU_COPY } from "./copy/menu.js";
import { MODAL_COPY } from "./copy/modal.js";
import { NUMBER_STEPPER_COPY } from "./copy/numberStepper.js";
import { PAGINATION_COPY } from "./copy/pagination.js";
import { PROGRESS_COPY } from "./copy/progress.js";
import { QUIZ_COPY } from "./copy/quiz.js";
import { RANGE_CALENDAR_COPY } from "./copy/rangeCalendar.js";
import { SELECT_MENU_COPY } from "./copy/selectMenu.js";
import { SPINNER_COPY } from "./copy/spinner.js";
import { SPLIT_VIEW_COPY } from "./copy/splitView.js";
import { TABLE_COPY } from "./copy/table.js";
import { TABLE_OF_CONTENTS_COPY } from "./copy/tableOfContents.js";
import { TEST_RESULT_COPY } from "./copy/testResult.js";
import { TEXT_SIZE_CONTROL_COPY } from "./copy/textSizeControl.js";
import { TIMER_COPY } from "./copy/timer.js";
import { USER_MENU_COPY } from "./copy/userMenu.js";
import { VOTE_BOX_COPY } from "./copy/voteBox.js";
import { NOTIFICATION_PROVIDER_COPY } from "./copy/notificationProvider.js";
import { APP_LAYOUT_COPY } from "./copy/appLayout.js";
import { MOBILE_TOP_BAR_COPY } from "./copy/mobileTopBar.js";
import { TOP_NAV_COPY } from "./copy/topNav.js";

/**
 * Strings the shared components render themselves, all in one object. Each
 * component reads only its own module in ./copy/, so importing one component
 * never pulls in the others' strings; this combined object is for apps.
 */
export const COMPONENT_COPY = {
  ...ACHIEVEMENT_COPY,
  ...APP_SWITCHER_COPY,
  ...BREADCRUMB_COPY,
  ...CALENDAR_COPY,
  ...CODE_BLOCK_COPY,
  ...COLOR_SWATCHES_COPY,
  ...COMMAND_PALETTE_COPY,
  ...DATE_RANGE_COPY,
  ...DATE_RANGE_SELECT_COPY,
  ...ERROR_BOUNDARY_COPY,
  ...ERROR_STATE_COPY,
  ...FILE_DROPZONE_COPY,
  ...FILE_TREE_COPY,
  ...INLINE_CONFIRM_COPY,
  ...LOAD_MORE_COPY,
  ...LOADING_COPY,
  ...MENU_COPY,
  ...MODAL_COPY,
  ...NUMBER_STEPPER_COPY,
  ...PAGINATION_COPY,
  ...PROGRESS_COPY,
  ...QUIZ_COPY,
  ...RANGE_CALENDAR_COPY,
  ...SELECT_MENU_COPY,
  ...SPINNER_COPY,
  ...SPLIT_VIEW_COPY,
  ...TABLE_COPY,
  ...TABLE_OF_CONTENTS_COPY,
  ...TEST_RESULT_COPY,
  ...TEXT_SIZE_CONTROL_COPY,
  ...TIMER_COPY,
  ...USER_MENU_COPY,
  ...VOTE_BOX_COPY,
  ...NOTIFICATION_PROVIDER_COPY,
  ...APP_LAYOUT_COPY,
  ...MOBILE_TOP_BAR_COPY,
  ...TOP_NAV_COPY,
  CLEAR: "Clear",
  SEE_ALL: "See all",
  SAVE: "Save",
};

export { SUPPORT_COPY } from "./copy/support.js";
