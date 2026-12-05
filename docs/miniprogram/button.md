# Button 按钮

按钮用于触发提交、确认、导航等操作。

```xml
<apron-button variant="primary" bindtap="handleSubmit">提交</apron-button>
<apron-button variant="default" size="sm" disabled="{{loading}}">取消</apron-button>
```

支持 `primary`、`secondary`、`default`、`text`、`link` 变体，以及 `mini`、`sm`、`md` 尺寸；`loading`、`disabled`、`danger`、`block` 可控制常见状态。点击通过 `bindtap` 监听。
