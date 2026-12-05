# Badge 徽标

在子内容周围显示数量、文字或圆点提示。

```xml
<apron-badge count="5"><view>消息</view></apron-badge>
<apron-badge dot="{{true}}"><view>通知</view></apron-badge>
```

支持 `count`、`overflowCount`、`content` 和 `dot`；超过最大显示值时呈现带加号的计数。圆点模式适合不强调具体数量的提醒。
