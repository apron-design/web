# Tabs 标签页

在同一页面区域切换相关内容视图。

```xml
<apron-tabs default-active-key="overview" bind:change="onTabChange">
  <apron-tab-list>
    <apron-tab tab-key="overview">概览</apron-tab>
    <apron-tab tab-key="details">详情</apron-tab>
  </apron-tab-list>
  <apron-tab-panel tab-key="overview">概览内容</apron-tab-panel>
  <apron-tab-panel tab-key="details">详细内容</apron-tab-panel>
</apron-tabs>
```

标签切换触发 `change` 并返回当前 key。
