<script lang="ts" setup>
import { computed, getCurrentInstance, ref } from "vue";
import { ElDrawer, ElButton, ElPopconfirm } from "element-plus";
import { isFunction } from "@farfarfun-ui/utils";
import { closeDrawer, drawerStore } from "./store";
import type {
  DrawerButtonProps,
  DrawerEventType,
  DrawerOptions
} from "./types";

defineOptions({
  name: "ReDrawer"
});

const props = withDefaults(
  defineProps<{
    cancelText?: string;
    sureText?: string;
  }>(),
  {
    cancelText: "取消",
    sureText: "确定"
  }
);

const instance = getCurrentInstance();
function translate(key: string, fallback: string): string {
  const gp = instance?.appContext.config.globalProperties as any;
  if (typeof gp?.$t === "function") {
    const res = gp.$t(key);
    if (res && res !== key) return res;
  }
  return fallback;
}

const sureBtnMap = ref<Record<number, { loading?: boolean }>>({});

const footerButtons = computed(() => {
  return (options: DrawerOptions): Array<DrawerButtonProps> => {
    return options?.footerButtons && options.footerButtons.length > 0
      ? options.footerButtons
      : [
          {
            label: translate("buttons.cancel", props.cancelText),
            text: true,
            bg: true,
            btnClick: ({ drawer: { options, index } }) => {
              const done = () =>
                handleCloseDrawer(options!, index!, { command: "cancel" });
              if (options?.beforeCancel && isFunction(options.beforeCancel)) {
                options.beforeCancel(done, { options, index: index! });
              } else {
                done();
              }
            }
          },
          {
            label: translate("buttons.save", props.sureText),
            type: "primary",
            text: true,
            bg: true,
            popConfirm: options?.popConfirm,
            btnClick: ({ drawer: { options, index } }) => {
              if (options?.sureBtnLoading) {
                sureBtnMap.value[index!] = Object.assign(
                  {},
                  sureBtnMap.value[index!],
                  { loading: true }
                );
              }
              const closeLoading = () => {
                if (options?.sureBtnLoading && sureBtnMap.value[index!]) {
                  sureBtnMap.value[index!].loading = false;
                }
              };
              const done = () => {
                handleCloseDrawer(options!, index!, { command: "sure" });
              };
              if (options?.beforeSure && isFunction(options.beforeSure)) {
                options.beforeSure(done, {
                  options,
                  index: index!,
                  closeLoading
                });
              } else {
                done();
              }
            }
          }
        ];
  };
});

function eventsCallBack(
  event: DrawerEventType,
  options: DrawerOptions,
  index: number
) {
  if (options?.[event] && isFunction(options[event])) {
    return (options[event] as any)({ options, index });
  }
}

function handleCloseDrawer(options: DrawerOptions, index: number, args: any) {
  if (options?.sureBtnLoading && sureBtnMap.value[index]?.loading) {
    sureBtnMap.value[index].loading = false;
  }
  closeDrawer(options, index, args);
}

function handleClose(
  options: DrawerOptions,
  index: number,
  args = { command: "close" }
) {
  handleCloseDrawer(options, index, args);
  eventsCallBack("close", options, index);
}

function handleChange(options: DrawerOptions, index: number, values: any) {
  options?.onChange && options.onChange({ options, index, values });
}
</script>

<template>
  <ElDrawer
    v-for="(options, index) in drawerStore"
    :key="index"
    v-model="options.visible"
    :append-to="options?.appendTo ? options.appendTo : 'body'"
    class="pure-drawer"
    v-bind="options"
    @closed="handleClose(options, index)"
    @opened="eventsCallBack('open', options, index)"
    @open-auto-focus="eventsCallBack('openAutoFocus', options, index)"
    @close-auto-focus="eventsCallBack('closeAutoFocus', options, index)"
  >
    <template
      v-if="options?.headerRenderer"
      #header="{ close, titleId, titleClass }"
    >
      <component :is="options.headerRenderer({ close, titleId, titleClass })" />
    </template>

    <component
      :is="options.contentRenderer({ options, index })"
      v-if="options?.contentRenderer"
      v-bind="options?.props"
      @change="(values: any) => handleChange(options, index, values)"
      @close="(args: any) => handleClose(options, index, args)"
    />

    <template v-if="!options?.hideFooter" #footer>
      <template v-if="options?.footerRenderer">
        <component :is="options.footerRenderer({ options, index })" />
      </template>
      <span v-else>
        <template v-for="(btn, key) in footerButtons(options)" :key="key">
          <ElPopconfirm
            v-if="btn.popConfirm"
            v-bind="btn.popConfirm"
            @confirm="
              btn.btnClick?.({
                drawer: { options, index },
                button: { btn, index: key }
              })
            "
          >
            <template #reference>
              <ElButton v-bind="btn">{{ btn?.label }}</ElButton>
            </template>
          </ElPopconfirm>
          <ElButton
            v-else
            :loading="key === 1 && sureBtnMap[index]?.loading"
            v-bind="btn"
            @click="
              btn.btnClick?.({
                drawer: { options, index },
                button: { btn, index: key }
              })
            "
          >
            {{ btn?.label }}
          </ElButton>
        </template>
      </span>
    </template>
  </ElDrawer>
</template>
