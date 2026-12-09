import type { VNode } from "vue";
import { isFunction } from "@farfarfun-ui/utils";
import { type MessageHandler, ElMessage } from "element-plus";

export type MessageStyle = "el" | "antd";
export type MessageTypes = "info" | "success" | "warning" | "error";
export type MessagePlacement =
  | "top"
  | "top-left"
  | "top-right"
  | "bottom"
  | "bottom-left"
  | "bottom-right";

export interface MessageParams {
  /** 消息类型，默认 `info` */
  type?: MessageTypes;
  /** 是否纯色，默认 `false` */
  plain?: boolean;
  /** 自定义图标，该属性会覆盖 `type` 的图标 */
  icon?: any;
  /** 是否将 `message` 属性作为 HTML 片段处理，默认 `false` */
  dangerouslyUseHTMLString?: boolean;
  /** 消息风格，可选 `el` / `antd`，默认 `antd` */
  customClass?: MessageStyle;
  /** 显示时间（ms），设为 `0` 则不会自动关闭，默认 `2000` */
  duration?: number;
  /** 是否显示关闭按钮，默认 `false` */
  showClose?: boolean;
  /** 消息距离窗口边缘的偏移量，默认 `16` */
  offset?: number;
  /** 放置位置，默认 `top` */
  placement?: MessagePlacement;
  /** 根元素，默认 `document.body` */
  appendTo?: string | HTMLElement;
  /** 合并内容相同的消息，默认 `false` */
  grouping?: boolean;
  /** 重复次数，默认 `1` */
  repeatNum?: number;
  /** 关闭时的回调函数 */
  onClose?: (() => void) | null;
}

/** 统一风格消息提示函数 */
export const message = (
  msg: string | VNode | (() => VNode),
  params?: MessageParams
): MessageHandler => {
  if (!params) {
    return ElMessage({
      message: msg,
      customClass: "pure-message"
    });
  }
  const {
    icon,
    type = "info",
    plain = false,
    dangerouslyUseHTMLString = false,
    customClass = "antd",
    duration = 2000,
    showClose = false,
    offset = 16,
    placement = "top",
    appendTo = document.body,
    grouping = false,
    repeatNum = 1,
    onClose
  } = params;

  return ElMessage({
    message: msg,
    icon,
    type,
    plain,
    dangerouslyUseHTMLString,
    duration,
    showClose,
    offset,
    placement,
    appendTo,
    grouping,
    repeatNum,
    customClass: customClass === "antd" ? "pure-message" : "",
    onClose: () => {
      if (isFunction(onClose)) onClose();
    }
  });
};

/** 关闭所有消息提示 */
export const closeAllMessage = (): void => ElMessage.closeAll();
