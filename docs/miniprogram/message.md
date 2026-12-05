# Message 消息提示

用于短暂展示全局操作结果或状态信息。

```js
const message = this.selectComponent('#message');
message.show({ content: '保存成功', type: 'success' });
```

Message 通过组件方法调用，适用于不打断当前流程的轻量反馈。具体方法参数见组件演示与 `components/message/message.js`。
