import { describe, expect, it, beforeEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { h, nextTick } from "vue";
import {
  ReDialog,
  ReDrawer,
  addDialog,
  closeDialog,
  updateDialog,
  closeAllDialog,
  dialogStore,
  addDrawer,
  closeDrawer,
  updateDrawer,
  closeAllDrawer,
  drawerStore
} from "../src";

describe("@farfarfun-ui/dialog", () => {
  beforeEach(() => {
    closeAllDialog();
    closeAllDrawer();
  });

  it("manages dialog store lifecycle: add, update, close", async () => {
    vi.useFakeTimers();
    const onCloseCb = vi.fn();
    addDialog({
      title: "Initial",
      closeDelay: 50,
      contentRenderer: () => h("div", "body"),
      closeCallBack: onCloseCb
    });
    expect(dialogStore.value).toHaveLength(1);
    expect(dialogStore.value[0].visible).toBe(true);

    updateDialog("Updated Title", "title", 0);
    expect(dialogStore.value[0].title).toBe("Updated Title");

    closeDialog(dialogStore.value[0], 0, { command: "sure" });
    expect(dialogStore.value[0].visible).toBe(false);
    expect(onCloseCb).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(60);
    expect(dialogStore.value).toHaveLength(0);
    vi.useRealTimers();
  });

  it("manages drawer store lifecycle: add, update, close", () => {
    vi.useFakeTimers();
    const onCloseCb = vi.fn();
    addDrawer({
      title: "Drawer 1",
      closeDelay: 50,
      contentRenderer: () => h("div", "drawer-body"),
      closeCallBack: onCloseCb
    });
    expect(drawerStore.value).toHaveLength(1);
    updateDrawer("Drawer Updated");
    expect(drawerStore.value[0].title).toBe("Drawer Updated");

    closeDrawer(drawerStore.value[0], 0, { command: "cancel" });
    expect(onCloseCb).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(60);
    expect(drawerStore.value).toHaveLength(0);
    vi.useRealTimers();
  });

  it("mounts ReDialog and ReDrawer without requiring vue-i18n", async () => {
    const dialogWrapper = mount(ReDialog);
    const drawerWrapper = mount(ReDrawer);
    addDialog({
      title: "Hello Dialog",
      contentRenderer: () => h("span", { class: "test-content" }, "inside")
    });
    addDrawer({
      title: "Hello Drawer",
      contentRenderer: () => h("span", { class: "drawer-content" }, "inside-drawer")
    });
    await nextTick();
    expect(dialogWrapper.exists()).toBe(true);
    expect(drawerWrapper.exists()).toBe(true);
    dialogWrapper.unmount();
    drawerWrapper.unmount();
  });
});
