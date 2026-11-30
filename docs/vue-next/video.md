# 视频 Video

`Video` 是 `@media-apron/vue-next` 提供的视频播放器，支持单个视频和播放列表，并提供自定义控制栏、字幕、播放速度、全屏及沉浸模式。

## 安装

```bash
npm install @media-apron/vue-next
```

在应用入口导入样式，并按需注册组件：

```ts
import '@media-apron/vue-next/dist/style.css'
```

:::demo
```vue
<script setup lang="ts">
import { Video } from '@media-apron/vue-next'
</script>

<template>
  <ad-video src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
</template>
```
:::

## 单个视频

`src` 指定视频地址，`poster` 指定封面，`cc` 指定字幕文件。支持 WebVTT；SRT 文件会在浏览器中转换为 WebVTT 后加载。

:::demo
```vue
<script setup lang="ts">
import { Video } from '@media-apron/vue-next'
</script>

<template>
  <ad-video
    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
    poster="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
    cc="/subtitles/movie.srt"
    primary-color="#1890ff"
  />
</template>
```
:::

## 播放列表

简单列表可以传入 URL 数组。对象列表还可以配置标题、摘要、封面及每个视频对应的字幕。

:::demo
```vue
<script setup lang="ts">
import { Video } from '@media-apron/vue-next'

const episodes = [
  {
    title: '第一集',
    summary: '系列视频简介',
    poster: '/images/episode-1.jpg',
    url: '/media/episode-1.mp4',
    cc: '/subtitles/episode-1.vtt',
  },
  { title: '第二集', url: '/media/episode-2.mp4' },
]
</script>

<template>
  <ad-video :source="episodes" primary-color="#1890ff" />
</template>
```
:::

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| src | 单个视频地址；设置后优先于 `source` | `string` | - |
| source | 播放列表，可传单个 URL、URL 数组或 `VideoSource[]` | `string \| string[] \| VideoSource[]` | - |
| poster | 单个视频封面图地址 | `string` | - |
| cc | 字幕文件地址，支持 VTT 和 SRT | `string` | - |
| primary-color | 播放进度主题色 | `string` | `#1890ff` |
| autoplay | 是否自动播放 | `boolean` | `false` |
| loop | 是否循环播放 | `boolean` | `false` |
| muted | 是否静音 | `boolean` | `false` |
| preload | 预加载策略 | `'none' \| 'metadata' \| 'auto'` | `'metadata'` |
| class | 播放器根节点类名 | `string` | - |
| style | 播放器根节点内联样式 | `Record<string, string \| number>` | - |

其余原生 `<video>` 属性会透传到内部视频元素。播放器控制栏支持播放/暂停、进度拖动、音量、播放速度、字幕开关、播放列表、全屏及沉浸模式。浏览器可能会限制未静音的视频自动播放。

### VideoSource

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| title | 视频标题 | `string` |
| summary | 视频摘要 | `string` |
| poster | 视频封面地址 | `string` |
| url | 视频地址 | `string` |
| cc | 当前视频字幕地址 | `string` |
