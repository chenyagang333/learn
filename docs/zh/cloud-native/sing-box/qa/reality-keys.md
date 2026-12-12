# 如何生成并校验 Reality 公私钥、UUID 与 `short_id`？

可直接使用官方 `sing-box` CLI（或通过 Docker 临时容器运行，无需本机额外安装）：

- **Reality 密钥对**（服务端填 `private_key`，客户端填 `public_key`）：
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate reality-keypair
  ```
- **UUID**（服务端 `users[].uuid` 与客户端 `uuid` 必须一致）：
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate uuid
  ```
- **Short ID**（十六进制字符串，0–8 字节，即最多 16 位十六进制字符）：
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate rand --hex 8
  ```

请务必将 `private_key` 仅保留在服务端，客户端配置对应的 `public_key`。完整步骤参见 [服务端安装与配置](/zh/cloud-native/sing-box/docs/)。
