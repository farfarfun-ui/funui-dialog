import type { CSSProperties, VNode, Component } from "vue";
import type { ArgsType, ButtonType, DoneFn } from "../dialog/types";

export type DrawerEventType =
  | "open"
  | "close"
  | "openAutoFocus"
  | "closeAutoFocus";

export type DrawerProps = {
  visible?: boolean;
  appendToBody?: boolean;
  appendTo?: string;
  lockScroll?: boolean;
  beforeClose?: (done: DoneFn) => void;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  showClose?: boolean;
  openDelay?: number;
  closeDelay?: number;
  class?: string;
  style?: CSSProperties;
  destroyOnClose?: boolean;
  modal?: boolean;
  modalPenetrable?: boolean;
  direction?: "rtl" | "ltr" | "ttb" | "btt";
  resizable?: boolean;
  size?: string | number;
  title?: string;
  withHeader?: boolean;
  modalClass?: string;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  zIndex?: number;
  headerAriaLevel?: string;
};

export type PopConfirm = {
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

export type BtnClickDrawer = {
  options?: DrawerOptions;
  index?: number;
};

export type DrawerButtonProps = {
  label: string;
  size?: "large" | "default" | "small";
  type?: "primary" | "success" | "warning" | "danger" | "info";
  plain?: boolean;
  text?: boolean;
  bg?: boolean;
  link?: boolean;
  round?: boolean;
  circle?: boolean;
  popConfirm?: PopConfirm;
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
    drawer,
    button
  }: {
    drawer: BtnClickDrawer;
    button: { btn?: DrawerButtonProps; index?: number };
  }) => void;
};

export interface DrawerOptions extends DrawerProps {
  props?: any;
  hideFooter?: boolean;
  popConfirm?: PopConfirm;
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
    options: DrawerOptions;
    index: number;
  }) => VNode | Component;
  footerRenderer?: ({
    options,
    index
  }: {
    options: DrawerOptions;
    index: number;
  }) => VNode | Component;
  footerButtons?: Array<DrawerButtonProps>;
  open?: ({ options, index }: { options: DrawerOptions; index: number }) => void;
  close?: ({ options, index }: { options: DrawerOptions; index: number }) => void;
  closeCallBack?: ({
    options,
    index,
    args
  }: {
    options: DrawerOptions;
    index: number;
    args: any;
  }) => void;
  openAutoFocus?: ({
    options,
    index
  }: {
    options: DrawerOptions;
    index: number;
  }) => void;
  closeAutoFocus?: ({
    options,
    index
  }: {
    options: DrawerOptions;
    index: number;
  }) => void;
  onChange?: (data: any) => void;
  beforeCancel?: (
    done: () => void,
    { options, index }: { options: DrawerOptions; index: number }
  ) => void;
  beforeSure?: (
    done: () => void,
    {
      options,
      index,
      closeLoading
    }: {
      options: DrawerOptions;
      index: number;
      closeLoading: () => void;
    }
  ) => void;
}

export type { ArgsType };
