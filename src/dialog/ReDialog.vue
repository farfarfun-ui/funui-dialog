<script setup lang="ts">
import { ref, computed, getCurrentInstance } from "vue";
import { ElDialog, ElButton, ElPopconfirm } from "element-plus";
import { isFunction } from "@farfarfun-ui/utils";
import { closeDialog, dialogStore } from "./store";
import type {
  DialogButtonProps,
  DialogEventType,
  DialogOptions
} from "./types";

defineOptions({
  name: "ReDialog"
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
const fullscreen = ref(false);

const footerButtons = computed(() => {
  return (options: DialogOptions): Array<DialogButtonProps> => {
    return options?.footerButtons && options.footerButtons.length > 0
      ? options.footerButtons
      : [
          {
            label: translate("buttons.cancel", props.cancelText),
            text: true,
            bg: true,
            btnClick: ({ dialog: { options, index } }) => {
              const done = () =>
                handleCloseDialog(options!, index!, { command: "cancel" });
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
            popconfirm: options?.popconfirm,
            btnClick: ({ dialog: { options, index } }) => {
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
                handleCloseDialog(options!, index!, { command: "sure" });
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

const fullscreenClass = computed(() => [
  "el-icon",
  "el-dialog__close",
  "-translate-x-2",
  "cursor-pointer",
  "hover:text-[red]!"
]);

function eventsCallBack(
  event: DialogEventType,
  options: DialogOptions,
  index: number,
  isClickFullScreen = false
) {
  if (!isClickFullScreen) fullscreen.value = options?.fullscreen ?? false;
  if (options?.[event] && isFunction(options[event])) {
    return (options[event] as any)({ options, index });
  }
}

function handleCloseDialog(options: DialogOptions, index: number, args: any) {
  if (options?.sureBtnLoading && sureBtnMap.value[index]?.loading) {
    sureBtnMap.value[index].loading = false;
  }
  closeDialog(options, index, args);
}

function handleClose(
  options: DialogOptions,
  index: number,
  args = { command: "close" }
) {
  handleCloseDialog(options, index, args);
  eventsCallBack("close", options, index);
}

function handleChange(options: DialogOptions, index: number, values: any) {
  options?.onChange && options.onChange({ options, index, values });
}
</script>

<template>
  <ElDialog
    v-for="(options, index) in dialogStore"
    :key="index"
    v-bind="options"
    v-model="options.visible"
    class="pure-dialog"
    :fullscreen="fullscreen ? true : options?.fullscreen ? true : false"
    @closed="handleClose(options, index)"
    @opened="eventsCallBack('open', options, index)"
    @open-auto-focus="eventsCallBack('openAutoFocus', options, index)"
    @close-auto-focus="eventsCallBack('closeAutoFocus', options, index)"
  >
    <template
      v-if="options?.fullscreenIcon || options?.headerRenderer"
      #header="{ close, titleId, titleClass }"
    >
      <div
        v-if="options?.fullscreenIcon"
        style="display: flex; align-items: center; justify-content: space-between"
      >
        <span :id="titleId" :class="titleClass">{{ options?.title }}</span>
        <i
          v-if="!options?.fullscreen"
          :class="fullscreenClass"
          @click="
            () => {
              fullscreen = !fullscreen;
              eventsCallBack(
                'fullscreenCallBack',
                { ...options, fullscreen },
                index,
                true
              );
            }
          "
        >
          <svg
            v-if="options?.fullscreen || fullscreen"
            class="pure-dialog-svg"
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="currentColor"
          >
            <path
              d="M18 7h4v2h-6V3h2v4zM8 9H2V7h4V3h2v6zm10 8v4h-2v-6h6v2h-4zM8 15v6H6v-4H2v-2h6z"
            />
          </svg>
          <svg
            v-else
            class="pure-dialog-svg"
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="currentColor"
          >
            <path
              d="M16 3h6v6h-2V5h-4V3zM2 3h6v2H4v4H2V3zm18 16v-4h2v6h-6v-2h4zM4 19h4v2H2v-6h2v4z"
            />
          </svg>
        </i>
      </div>
      <component
        :is="options.headerRenderer({ close, titleId, titleClass })"
        v-else-if="options?.headerRenderer"
      />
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
            v-if="btn.popconfirm"
            v-bind="btn.popconfirm"
            @confirm="
              btn.btnClick?.({
                dialog: { options, index },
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
            v-bind="btn"
            :loading="key === 1 && sureBtnMap[index]?.loading"
            @click="
              btn.btnClick?.({
                dialog: { options, index },
                button: { btn, index: key }
              })
            "
          >
            {{ btn?.label }}
          </ElButton>
        </template>
      </span>
    </template>
  </ElDialog>
</template>
