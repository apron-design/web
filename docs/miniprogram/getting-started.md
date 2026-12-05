# 微信小程序开始使用

Apron Design 微信小程序版使用原生 `Component`、WXML 与 WXSS 实现。扫码可直接在微信中体验组件目录和交互示例。

## 扫码体验

使用微信扫描下方小程序码，打开 Apron Design 小程序体验组件。

![Apron Design 微信小程序体验码](/miniprogram-code.jpg)

## 本地运行

1. 安装并打开微信开发者工具。
2. 导入项目中的 `miniprogram/` 目录；项目 AppID 与运行配置见该目录的 `project.config.json`。
3. 编译后从首页点击“开始使用”或左上角菜单进入组件目录，选择组件查看示例。

## 注册组件

在页面 JSON 中注册需要的组件，路径相对于小程序项目根目录：

```json
{
  "usingComponents": {
    "apron-button": "/components/button/button",
    "apron-cell-group": "/components/cell/cell-group",
    "apron-cell-item": "/components/cell/cell-item"
  }
}
```

之后即可在 WXML 中组合：

```xml
<apron-button variant="primary" bindtap="handleSubmit">继续</apron-button>

<apron-cell-group title="偏好设置">
  <apron-cell-item title="语言" description="选择界面语言" link bindtap="chooseLanguage">
    <text slot="content">简体中文</text>
  </apron-cell-item>
</apron-cell-group>
```

组件使用小程序原生属性和 `bind事件名` 监听事件。各组件的属性、事件和插槽约定请查看对应文档；主题设计变量位于 `miniprogram/styles/variables.wxss`。
