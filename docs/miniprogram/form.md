# Form 表单

组织表单项并汇总输入值，适用于信息录入和提交流程。

```xml
<apron-form layout="vertical" bind:submit="onSubmit">
  <apron-form-item name="nickname" label="昵称">
    <apron-input value="{{nickname}}" />
  </apron-form-item>
  <apron-button form-type="submit">保存</apron-button>
</apron-form>
```

`layout` 支持 `vertical` 与 `horizontal`；提交时通过 `submit` 事件取得表单值。字段布局见 [FormItem](/miniprogram/form-item)。
