# Cell 单元格

使用 CellGroup 和 CellItem 组成设置列表或信息行。

```xml
<apron-cell-group title="偏好设置">
  <apron-cell-item title="通知" description="管理消息提醒" link bindtap="openSettings" />
</apron-cell-group>
```

CellItem 支持标题、描述、尾部内容和点击交互；点击事件使用 `bindtap` 监听。
