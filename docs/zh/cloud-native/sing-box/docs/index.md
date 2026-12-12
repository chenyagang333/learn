# 服务端安装与配置

本页面记录 **sing-box** 基于 **VLESS + XTLS-Vision + Reality** 的 Docker 服务端部署流程，包括环境准备、密钥生成、配置文件编写与容器启动。

## 架构概览

- **协议栈**：`vless` + `xtls-rprx-vision`
- **传输安全**：TLS **Reality**（服务端无需购买域名和申请 SSL 证书，直接借用 `www.microsoft.com:443` 进行握手伪装）
- **服务端运行方式**：官方 Docker 镜像 `ghcr.io/sagernet/sing-box`，监听 `8443` 端口

## 1. 安装 Docker

在 Linux VPS 上安装并启动 Docker（以 Ubuntu/Debian 为例）：

```bash
curl -fsSL https://get.docker.com | sh
sudo systemctl enable --now docker
```

创建配置持久化目录：

```bash
sudo mkdir -p /etc/sing-box
```

## 2. 生成密钥与凭据（公私钥、UUID、short_id）

无需在宿主机额外安装 `sing-box` 二进制文件，直接通过官方 Docker 镜像即可生成所有必需凭据。

### 生成 Reality 公私钥（`private_key` 与 `public_key`）

参考 [sing-box 官方 TLS Reality 文档](https://sing-box.sagernet.org/configuration/shared/tls/#public_key)，服务端 `private_key` 与客户端 `public_key` 均通过 `sing-box generate reality-keypair` 成对生成：

```bash
docker run --rm ghcr.io/sagernet/sing-box generate reality-keypair
```

输出示例：

```text
PrivateKey: <YOUR_PRIVATE_KEY>
PublicKey: <YOUR_PUBLIC_KEY>
```

- `PrivateKey` **仅**填在服务端配置（`tls.reality.private_key`），切勿泄露。
- `PublicKey` 填在客户端配置（`tls.reality.public_key`）。

### 生成 UUID

```bash
docker run --rm ghcr.io/sagernet/sing-box generate uuid
```

输出示例：`96962c9b-1f6f-43fd-95a8-da57a8517ba8`（服务端与客户端必须一致）。

### 生成 `short_id`

`short_id` 为 0~8 字节的十六进制字符串（最多 16 位十六进制字符）：

```bash
docker run --rm ghcr.io/sagernet/sing-box generate rand --hex 8
```

输出示例：`ed3b16c4db48c763`。

::: tip 补充说明
Linux 下也可用 `cat /proc/sys/kernel/random/uuid` 生成 UUID、用 `openssl rand -hex 8` 生成 `short_id`，但 Reality 的 X25519 公私钥对必须使用 `sing-box generate reality-keypair` 生成。
:::

## 3. 编写服务端配置文件

将以下内容保存为 `/etc/sing-box/config.json`，并将 `<YOUR_UUID>`、`<YOUR_PRIVATE_KEY>`、`<YOUR_SHORT_ID>` 替换为上一步生成的值：

```json
{
  "$schema": "https://sing-box.sagernet.org/schema.json",
  "log": {
    "level": "info",
    "timestamp": true
  },
  "inbounds": [
    {
      "type": "vless",
      "tag": "vless-in",
      "listen": "::",
      "listen_port": 8443,
      "users": [
        {
          "uuid": "<YOUR_UUID>",
          "flow": "xtls-rprx-vision"
        }
      ],
      "tls": {
        "enabled": true,
        "server_name": "www.microsoft.com",
        "reality": {
          "enabled": true,
          "handshake": {
            "server": "www.microsoft.com",
            "server_port": 443
          },
          "private_key": "<YOUR_PRIVATE_KEY>",
          "short_id": [
            "<YOUR_SHORT_ID>"
          ]
        }
      }
    }
  ],
  "outbounds": [
    {
      "type": "direct",
      "tag": "direct"
    }
  ]
}
```

## 4. 启动服务端容器并放行防火墙

在云厂商安全组及宿主机防火墙中放行 **TCP 8443** 端口（例如 `sudo ufw allow 8443/tcp`），随后启动容器：

```bash
docker run -d \
  -v /etc/sing-box:/etc/sing-box/ \
  --name=sing-box \
  --restart=always \
  -p 8443:8443 \
  ghcr.io/sagernet/sing-box \
  -D /var/lib/sing-box \
  -C /etc/sing-box/ run
```

检查容器状态与运行日志：

```bash
docker ps --filter name=sing-box
docker logs -f sing-box
```

下一步：继续查看 [客户端安装与配置](/zh/cloud-native/sing-box/docs/client)。
