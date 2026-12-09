import type { CSSProperties, VNode, Component } from "vue";

export type DoneFn = (cancel?: boolean) => void;
export type DialogEventType =
  | "open"
  | "close"
  | "openAutoFocus"
  | "closeAutoFocus"
  | "fullscreenCallBack";
export type EventType = DialogEventType;
export type ArgsType = {
  command: "cancel" | "sure" | "close";
};
export type ButtonType =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "text";

export type DialogProps = {
  visible?: boolean;
  title?: string;
  width?: string;
  fullscreen?: boolean;
  fullscreenIcon?: boolean;
  top?: string;
  modal?: boolean;
  modalPenetrable?: boolean;
  modalClass?: string;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  appendToBody?: boolean;
  appendTo?: string | HTMLElement;
  lockScroll?: boolean;
  class?: string;
  style?: CSSProperties;
  openDelay?: number;
  closeDelay?: number;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  showClose?: boolean;
  beforeClose?: (done: DoneFn) => void;
  draggable?: boolean;
  overflow?: boolean;
  center?: boolean;
  alignCenter?: boolean;
  destroyOnClose?: boolean;
  closeIcon?: string | Component;
  zIndex?: number;
  headerAriaLevel?: string;
  transition?: string | object;
};

export type Popconfirm = {
  title?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonType?: ButtonType;
  cancelButtonType?: ButtonType;
  icon?: string | Component;
  iconColor?: string;
  hideIcon?: boolean;
  hideAfter?: number;
  teleported?: boolean;
  persistent?: boolean;
  width?: string | number;
};

export type BtnClickDialog = {
  options?: DialogOptions;
  index?: number;
};

export type BtnClickButton = {
  btn?: DialogButtonProps;
  index?: number;
};

export type DialogButtonProps = {
  label: string;
  size?: "large" | "default" | "small";
  type?: "primary" | "success" | "warning" | "danger" | "info";
  plain?: boolean;
  text?: boolean;
  bg?: boolean;
  link?: boolean;
  round?: boolean;
  circle?: boolean;
  popconfirm?: Popconfirm;
  loading?: boolean;
  loadingIcon?: string | Component;
  disabled?: boolean;
  icon?: string | Component;
  autofocus?: boolean;
  nativeType?: "button" | "submit" | "reset";
  autoInsertSpace?: boolean;
  color?: string;
  dark?: boolean;
  tag?: string | Component;
  btnClick?: ({
    dialog,
    button
  }: {
    dialog: BtnClickDialog;
    button: BtnClickButton;
  }) => void;
};

export type ButtonProps = DialogButtonProps;

export interface DialogOptions extends DialogProps {
  props?: any;
  hideFooter?: boolean;
  popconfirm?: Popconfirm;
  sureBtnLoading?: boolean;
  headerRenderer?: ({
    close,
    titleId,
    titleClass
  }: {
    close: () => void;
    titleId: string;
    titleClass: string;
  }) => VNode | Component;
  contentRenderer?: ({
    options,
    index
  }: {
    options: DialogOptions;
    index: number;
  }) => VNode | Component;
  footerRenderer?: ({
    options,
    index
  }: {
    options: DialogOptions;
    index: number;
  }) => VNode | Component;
  footerButtons?: Array<DialogButtonProps>;
  open?: ({ options, index }: { options: DialogOptions; index: number }) => void;
  close?: ({ options, index }: { options: DialogOptions; index: number }) => void;
  closeCallBack?: ({
    options,
    index,
    args
  }: {
    options: DialogOptions;
    index: number;
    args: any;
  }) => void;
  fullscreenCallBack?: ({
    options,
    index
  }: {
    options: DialogOptions;
    index: number;
  }) => void;
  openAutoFocus?: ({
    options,
    index
  }: {
    options: DialogOptions;
    index: number;
  }) => void;
  closeAutoFocus?: ({
    options,
    index
  }: {
    options: DialogOptions;
    index: number;
  }) => void;
  onChange?: (data: any) => void;
  beforeCancel?: (
    done: () => void,
    { options, index }: { options: DialogOptions; index: number }
  ) => void;
  beforeSure?: (
    done: () => void,
    {
      options,
      index,
      closeLoading
    }: {
      options: DialogOptions;
      index: number;
      closeLoading: () => void;
    }
  ) => void;
}
