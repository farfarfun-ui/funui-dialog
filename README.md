# @farfarfun-ui/dialog

基于 Vue 3 + Element Plus 的命令式弹窗（`ReDialog`）、命令式抽屉（`ReDrawer`）与统一风格消息提示（`message` / `closeAllMessage`）。不强依赖 `vue-i18n` 与图标构建插件，开箱即用。

## 安装

```bash
pnpm add @farfarfun-ui/dialog element-plus
```

## 核心功能

- **命令式弹窗 (`ReDialog` + `addDialog`)**：通过函数调用打开弹窗，无需在每个业务页面维护 `visible` 状态；内置全屏切换、确认按钮 Loading、二次确认气泡（`popconfirm`）、自定义 header / content / footer 渲染器。
- **命令式抽屉 (`ReDrawer` + `addDrawer`)**：与 `addDialog` 对称的函数式 API，支持 `closeDrawer` / `updateDrawer` / `closeAllDrawer`。
- **统一消息提示 (`message` / `closeAllMessage`)**：基于 `ElMessage` 的轻量封装，默认 `duration: 2000` 并支持 `antd`（`pure-message` 类名）与 `el` 两种风格切换。
- **零强耦合国际化**：按钮文案支持 `cancelText` / `sureText` 直接传参、自动识别宿主 `$t`，默认内置中文文案。

## 使用方法

### 1. 在应用根组件挂载容器

```vue
<!-- App.vue -->
<script setup lang="ts">
import { ReDialog, ReDrawer } from "@farfarfun-ui/dialog";
</script>

<template>
  <router-view />
  <ReDialog />
  <ReDrawer />
</template>
```

### 2. 命令式打开弹窗 / 抽屉

```ts
import { h, ref } from "vue";
import { addDialog, addDrawer, closeAllDialog } from "@farfarfun-ui/dialog";
import UserForm from "./UserForm.vue";

const formRef = ref();

addDialog({
  title: "编辑用户",
  width: "520px",
  draggable: true,
  fullscreenIcon: true,
  sureBtnLoading: true,
  props: {
    initialData: { name: "Alice" }
  },
  contentRenderer: ({ options }) =>
    h(UserForm, { ref: formRef, model: options.props?.initialData }),
  beforeSure: async (done, { closeLoading }) => {
    try {
      await formRef.value?.submit();
      done(); // 关闭弹窗
    } finally {
      closeLoading();
    }
  }
});

// 抽屉用法一致
addDrawer({
  title: "详情查看",
  size: "40%",
  hideFooter: true,
  contentRenderer: () => h("div", "抽屉正文内容")
});
```

### 3. 统一消息提示

```ts
import { message, closeAllMessage } from "@farfarfun-ui/dialog";

message("保存成功", { type: "success" });
message("操作失败，请重试", { type: "error", duration: 3000, showClose: true });

// 批量关闭当前所有消息
closeAllMessage();
```

## 主要导出

| 类别 | 导出符号 |
| --- | --- |
| 弹窗组件与控制 | `ReDialog`、`dialogStore`、`addDialog`、`closeDialog`、`updateDialog`、`closeAllDialog` |
| 抽屉组件与控制 | `ReDrawer`、`drawerStore`、`addDrawer`、`closeDrawer`、`updateDrawer`、`closeAllDrawer` |
| 消息提示 | `message`、`closeAllMessage` |
| 类型定义 | `DialogOptions`、`DrawerOptions`、`DialogButtonProps`、`DrawerButtonProps`、`MessageParams` 等 |

## 开发与校验

```bash
pnpm run build      # vite build + vue-tsc 类型声明
pnpm run typecheck  # vue-tsc --noEmit
pnpm run test       # vitest run -c test/vitest.config.ts
```

## License

MIT
