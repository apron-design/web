# 图标 Icon

Icon Apron 是 Apron Design 的独立图标库。React 项目可安装 `@icon-apron/react`，并通过图标名称渲染字体图标。

## 安装

```bash
npm install @icon-apron/react
```

也可以使用 Yarn：

```bash
yarn add @icon-apron/react
```

## 基本用法

图标名称使用 `ap-` 前缀，例如 `ap-search`、`ap-setting` 和 `ap-github`。

```jsx
import IconApron from '@icon-apron/react';

export default function IconDemo() {
  return <IconApron name="ap-search" />;
}
```

> `27.0.0` 已发布到 npm，但该版本的包元数据暂未声明 `main`、`exports` 或类型入口，因此包管理器可以完成安装，构建工具目前不能通过上面的公共入口解析组件。这里先记录正式 API；请在后续修复版本发布后使用，不建议依赖 `src/` 下的内部路径。

## 时间图标

`ap-set-time` 是一个动态时间图标，需要单独传入 `time`。组件会根据时间值计算时针和分针的位置；`time` 支持 `Date` 实例或可被 `new Date(value)` 解析的值。下面的文档示例展示当前时间，并会自动更新。

<div class="icon-apron-set-time-demo" data-set-time-icon="true">
  <svg viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="15" cy="15" r="13" stroke="currentColor" stroke-width="2.4"></circle>
    <line data-hour-hand x1="15" y1="15" x2="15" y2="8.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"></line>
    <line data-minute-hand x1="15" y1="15" x2="15" y2="5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></line>
    <circle cx="15" cy="15" r="1.4" fill="currentColor"></circle>
  </svg>
  <div class="icon-apron-set-time-meta"><strong>ap-set-time</strong><span data-time-label>--:--</span></div>
  <span class="icon-apron-actions">
    <button type="button" class="icon-apron-action icon-apron-copy" aria-label="复制 ap-set-time 的 React 代码" title="复制 React 代码">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 2.5h-2a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><rect x="6.5" y="1.5" width="7" height="9" rx="1" stroke="currentColor" stroke-width="1.5"></rect></svg>
      <span>复制代码</span>
    </button>
  </span>
</div>

```jsx
import IconApron from '@icon-apron/react';

export default function CurrentTimeIcon() {
  return <IconApron name="ap-set-time" time={new Date()} />;
}
```

图标只负责显示传入的时间，不会自行触发 React 重新渲染。如果需要时钟持续走动，请在业务组件中定时更新传入的 `time`。

传入固定时间：

```jsx
<IconApron name="ap-set-time" time="2026-12-19T10:30:00" />
```

### ap-set-time 参数

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| time | 设置时针和分针显示的时间 | `Date \| string \| number` | - |

## 图标一览

除 `ap-set-time` 外，下方按照 Icon Apron React 首页的分类和顺序展示其余图标。鼠标移到图标卡片上会显示复制代码和下载 SVG 按钮。单色图标在浅色模式下显示为黑色，在深色模式下显示为白色；图标本身带有颜色时保留原色。

<div class="icon-apron-gallery" data-icon-gallery="true"></div>

图标名称区分大小写，使用时需要保留 `ap-` 前缀。

## 颜色与尺寸

Icon Apron 的普通图标继承当前文本颜色和字号。组件当前没有单独的 `color` 或 `size` 参数；在父元素上设置 `color` 和 `font-size` 即可控制外观。

```jsx
import IconApron from '@icon-apron/react';

export default function StyledIconDemo() {
  return (
    <span style={{ color: '#1677ff', fontSize: 24 }}>
      <IconApron name="ap-setting" />
    </span>
  );
}
```

部分名称以 `-colored` 结尾的图标带有预设颜色，不一定完全跟随文本颜色。

## API

### IconApron Props

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 图标名称，需要包含 `ap-` 前缀 | `string` | - |
| time | `ap-set-time` 专用的时间值 | `Date \| string \| number` | - |

除 `ap-set-time` 使用的 `time` 外，普通图标只读取 `name`。`className`、`style`、`title`、事件和 `aria-*` 等属性不会透传到内部元素；需要附加这些属性时，可在组件外层包装一个元素。

## 可访问性

仅用于装饰的图标建议在外层添加 `aria-hidden="true"`。表达操作含义的图标应配合可见文本，或为按钮提供明确的 `aria-label`。

```jsx
<button type="button" aria-label="搜索">
  <span aria-hidden="true">
    <IconApron name="ap-search" />
  </span>
</button>
```
