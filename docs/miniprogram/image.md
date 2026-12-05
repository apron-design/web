# Image 图片

带加载与错误状态处理的图片展示组件。

```xml
<apron-image src="{{imageUrl}}" mode="aspectFill" bind:load="onImageLoad" bind:error="onImageError" />
```

图片成功和失败分别触发 `load`、`error` 事件；布局模式遵循小程序图片组件习惯。
