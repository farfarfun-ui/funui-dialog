import { ref, type Ref } from "vue";
import type { DrawerOptions } from "./types";

export const drawerStore: Ref<Array<DrawerOptions>> = ref<Array<DrawerOptions>>([]);

export const addDrawer = (options: DrawerOptions) => {
  const open = () =>
    drawerStore.value.push(Object.assign(options, { visible: true }));
  if (options?.openDelay) {
    setTimeout(open, options.openDelay);
  } else {
    open();
  }
};

export const closeDrawer = (
  options: DrawerOptions,
  index: number,
  args?: any
) => {
  if (!drawerStore.value[index]) return;
  drawerStore.value[index].visible = false;
  if (options.closeCallBack) {
    options.closeCallBack({ options, index, args });
  }
  const closeDelay = options?.closeDelay ?? 200;
  setTimeout(() => {
    const curIndex = drawerStore.value.indexOf(options);
    if (curIndex !== -1) {
      drawerStore.value.splice(curIndex, 1);
    }
  }, closeDelay);
};

export const updateDrawer = (value: any, key = "title", index = 0) => {
  if (drawerStore.value[index]) {
    (drawerStore.value[index] as any)[key] = value;
  }
};

export const closeAllDrawer = () => {
  drawerStore.value = [];
};
