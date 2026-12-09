import { ref, type Ref } from "vue";
import type { DialogOptions } from "./types";

export const dialogStore: Ref<Array<DialogOptions>> = ref<Array<DialogOptions>>([]);

export const addDialog = (options: DialogOptions) => {
  const open = () =>
    dialogStore.value.push(Object.assign(options, { visible: true }));
  if (options?.openDelay) {
    setTimeout(open, options.openDelay);
  } else {
    open();
  }
};

export const closeDialog = (
  options: DialogOptions,
  index: number,
  args?: any
) => {
  if (!dialogStore.value[index]) return;
  dialogStore.value[index].visible = false;
  if (options.closeCallBack) {
    options.closeCallBack({ options, index, args });
  }
  const closeDelay = options?.closeDelay ?? 200;
  setTimeout(() => {
    const curIndex = dialogStore.value.indexOf(options);
    if (curIndex !== -1) {
      dialogStore.value.splice(curIndex, 1);
    }
  }, closeDelay);
};

export const updateDialog = (value: any, key = "title", index = 0) => {
  if (dialogStore.value[index]) {
    (dialogStore.value[index] as any)[key] = value;
  }
};

export const closeAllDialog = () => {
  dialogStore.value = [];
};
