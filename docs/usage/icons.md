# 图标库

Icon Apron 是与 Apron Design 配套的独立图标项目，也可以在其他 React 项目中使用。

## React

安装 React 包：

```bash
npm install @icon-apron/react
```

组件通过 `name` 参数选择图标，名称统一使用 `ap-` 前缀：

```jsx
import IconApron from '@icon-apron/react';

export default function Example() {
  return <IconApron name="ap-icon-apron" />;
}
```

详细的图标名称、样式规则、参数和当前版本说明，请查看 [React 图标文档](/react/icons)。

## 其他技术栈

不同技术栈的图标包是相互独立的，请按照对应组件库文档安装。不要在 Vue 或 Flutter 项目中直接引用 React 包；没有适配包时，可以从图标项目获取 SVG 资源后按目标平台的方式使用。
