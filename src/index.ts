import { withInstall } from "@farfarfun-ui/utils";
import ReDialogComp from "./dialog/ReDialog.vue";
import ReDrawerComp from "./drawer/ReDrawer.vue";

export const ReDialog = withInstall(ReDialogComp);
export const ReDrawer = withInstall(ReDrawerComp);

export {
  dialogStore,
  addDialog,
  closeDialog,
  updateDialog,
  closeAllDialog
} from "./dialog/store";

export {
  drawerStore,
  addDrawer,
  closeDrawer,
  updateDrawer,
  closeAllDrawer
} from "./drawer/store";

export type {
  ArgsType,
  ButtonProps,
  ButtonType,
  DialogButtonProps,
  DialogEventType,
  DialogOptions,
  DialogProps,
  DoneFn,
  EventType,
  Popconfirm
} from "./dialog/types";

export type {
  DrawerButtonProps,
  DrawerEventType,
  DrawerOptions,
  DrawerProps,
  PopConfirm
} from "./drawer/types";
