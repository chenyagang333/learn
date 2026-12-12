# Markdown 扩展语法示例

本页面展示了 VitePress 内置的部分 Markdown 扩展语法。

## 代码块高亮

VitePress 使用 [Shiki](https://github.com/shikijs/shiki) 提供语法高亮，并支持行高亮：

```js{4}
export default {
  data () {
    return {
      msg: 'Highlighted!'
    }
  }
}
```

## 自定义提示容器

::: info
这是一个信息提示框。
:::

::: tip
这是一个技巧提示框。
:::

::: warning
这是一个警告提示框。
:::

::: danger
这是一个危险警告框。
:::

::: details
这是一个可折叠详情块。
:::
