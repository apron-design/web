# 音频 Audio

`Audio` 是 `@media-apron/vue-next` 提供的音频播放器，支持单曲、播放列表、封面、进度与音量控制，以及 LRC 歌词同步。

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
import { Audio } from '@media-apron/vue-next'
</script>

<template>
  <ad-audio src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
</template>
```
:::

## 单曲播放

使用 `src` 指定音频地址。`poster` 会启用带封面的播放器布局；传入 LRC 文件地址后，歌词会随播放时间高亮并自动滚动。

:::demo
```vue
<script setup lang="ts">
import { Audio } from '@media-apron/vue-next'
</script>

<template>
  <ad-audio
    src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    poster="/images/album-cover.jpg"
    lyrics="/lyrics/song.lrc"
    primary-color="#1890ff"
  />
</template>
```
:::

## 播放列表

`source` 支持 URL 字符串数组，也支持包含标题、摘要、封面和歌词地址的对象数组。

:::demo
```vue
<script setup lang="ts">
import { Audio } from '@media-apron/vue-next'

const tracks = [
  {
    title: '第一首歌曲',
    summary: '专辑中的第一首歌',
    poster: '/images/album-cover.jpg',
    url: '/media/track-1.mp3',
    lyrics: '/lyrics/track-1.lrc',
  },
  { title: '第二首歌曲', url: '/media/track-2.mp3' },
]
</script>

<template>
  <ad-audio :source="tracks" primary-color="#1890ff" />
</template>
```
:::

## API

### Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| src | 单曲音频地址；设置后优先于 `source` | `string` | - |
| source | 播放列表，可传 URL 数组或 `AudioSource[]` | `string[] \| AudioSource[]` | - |
| poster | 单曲封面图地址 | `string` | - |
| lyrics | 单曲 LRC 歌词地址；播放列表可在每项中单独设置 | `string` | - |
| primary-color | 进度条主题色 | `string` | `#333333` |
| autoplay | 是否自动播放 | `boolean` | `false` |
| loop | 是否循环播放当前音频 | `boolean` | `false` |
| muted | 是否静音 | `boolean` | `false` |
| preload | 预加载策略 | `'none' \| 'metadata' \| 'auto'` | `'metadata'` |
| class | 播放器根节点类名 | `string` | - |
| style | 播放器根节点内联样式 | `Record<string, string \| number>` | - |

其余原生 `<audio>` 属性（如 `controls`、`crossorigin`）会透传到内部音频元素。

### AudioSource

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| title | 曲目标题 | `string` |
| summary | 曲目摘要 | `string` |
| poster | 封面地址 | `string` |
| url | 音频地址 | `string` |
| lyrics | LRC 歌词地址 | `string` |

播放列表结束后不会自动循环切回第一首；需要循环播放当前曲目时可使用 `loop`。
