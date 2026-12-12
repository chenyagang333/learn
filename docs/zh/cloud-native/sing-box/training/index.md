# sing-box 网络代理基础与 Reality 原理

本培训课程讲解 **sing-box** 如何结合 **VLESS**、**XTLS-Vision** 与 **Reality** TLS 伪装协议工作，并覆盖 Docker 容器化部署与安全加固实践。

## 学习目标

1. 理解 Reality 中 `server_name` 与 `handshake.server`（如 `www.microsoft.com:443`）的配对原理。
2. 掌握服务端 `private_key` 与客户端 `public_key`、`short_id` 的无证书鉴权机制。
3. 实践使用 Docker 运行 `ghcr.io/sagernet/sing-box`，完成 `/etc/sing-box` 持久化挂载与 `8443` 端口防火墙放行。

## 动手实验

- 参考 [服务端安装与配置](/zh/cloud-native/sing-box/docs/) 完成服务端 Docker 部署。
- 参考 [客户端安装与配置](/zh/cloud-native/sing-box/docs/client) 完成本地 TUN 模式配置与出口 IP 验证。
