# Dock 底部导航

固定或内嵌展示一组主要导航入口。

```xml
<apron-dock items="{{items}}" current-index="{{currentIndex}}" bind:change="onTabChange" />
```

`items` 配置导航项，`currentIndex` 指定选中项；`fixedToBottom` 控制底部固定，`showLabels` 控制标签显示。切换触发 `change` 并返回索引与项目。
