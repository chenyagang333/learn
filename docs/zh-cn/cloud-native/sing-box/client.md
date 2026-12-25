# 客户端安装与配置

本页面记录 **sing-box** 客户端安装、TUN 模式与 Reality 路由配置，以及连通性验证与排障方法。

::: info 前置条件
请先完成 [服务端安装与配置](/zh-cn/cloud-native/sing-box/server)，并准备好 `<YOUR_SERVER_IP>`、`<YOUR_UUID>`、`<YOUR_PUBLIC_KEY>` 与 `<YOUR_SHORT_ID>`。
:::

## 1. 下载客户端

请根据操作系统从 [sing-box 官方客户端文档](https://sing-box.sagernet.org/en/docs/clients/)选择并下载受支持的客户端；具体安装包、包管理器和 GUI 的维护由官方文档负责。

## 2. 编写客户端配置

配置字段和校验规则请参考 [sing-box 配置文档](https://sing-box.sagernet.org/en/docs/configuration/)。

在本地新建 `client-config.json`，并替换以下占位符：

- `<YOUR_SERVER_IP>`：VPS 公网 IP 地址
- `<YOUR_UUID>`：与服务端一致的 UUID
- `<YOUR_PUBLIC_KEY>`：`sing-box generate reality-keypair` 输出的 `PublicKey`
- `<YOUR_SHORT_ID>`：与服务端一致的 `short_id`

```json
{
  "$schema": "https://sing-box.sagernet.org/schema.json",
  "log": {
    "level": "info",
    "timestamp": true
  },
  "inbounds": [
    {
      "type": "tun",
      "tag": "tun-in",
      "address": [
        "172.18.0.1/30",
        "fdfe:dcba:9876::1/126"
      ],
      "auto_route": true,
      "strict_route": true,
      "route_exclude_address": [
        "127.0.0.0/8",
        "::1/128",
        "192.168.0.0/16",
        "10.0.0.0/8"
      ]
    }
  ],
  "outbounds": [
    {
      "type": "vless",
      "tag": "proxy",
      "server": "<YOUR_SERVER_IP>",
      "server_port": 8443,
      "uuid": "<YOUR_UUID>",
      "flow": "xtls-rprx-vision",
      "tls": {
        "enabled": true,
        "server_name": "www.microsoft.com",
        "utls": {
          "enabled": true,
          "fingerprint": "chrome"
        },
        "reality": {
          "enabled": true,
          "public_key": "<YOUR_PUBLIC_KEY>",
          "short_id": "<YOUR_SHORT_ID>"
        }
      }
    },
    {
      "type": "direct",
      "tag": "direct"
    }
  ],
  "dns": {
    "strategy": "ipv4_only",
    "servers": [
      {
        "type": "udp",
        "tag": "dns-remote",
        "server": "8.8.8.8",
        "detour": "proxy"
      },
      {
        "type": "local",
        "tag": "dns-local",
        "detour": "direct"
      }
    ],
    "rules": [
      {
        "domain": [
          "localhost"
        ],
        "domain_suffix": [
          "localhost"
        ],
        "server": "dns-local"
      }
    ],
    "final": "dns-remote"
  },
  "route": {
    "auto_detect_interface": true,
    "default_domain_resolver": "dns-local",
    "rules": [
      {
        "action": "sniff"
      },
      {
        "protocol": "dns",
        "action": "hijack-dns"
      },
      {
        "ip_is_private": true,
        "outbound": "direct"
      }
    ],
    "final": "proxy"
  }
}
```

::: tip 为什么推荐 `sniff`、`hijack-dns`、`ip_is_private` 与 `route_exclude_address`？
- `{"action": "sniff"}` 与 `{"protocol": "dns", "action": "hijack-dns"}` 遵循 [sing-box 官方配置文档](https://sing-box.sagernet.org/en/docs/configuration/)，先嗅探协议/域名再劫持 DNS 交给内部 DNS 引擎处理。
- `{"ip_is_private": true, "outbound": "direct"}` 是官方推荐的简写，替代手写一长串私有网段，自动放行回环与局域网流量。
- 在 `tun` 中保持 `"strict_route": true` 可防止 Windows 多网卡 DNS 泄漏，同时配合双栈 `"address"` 与 `"route_exclude_address"` 排除本地回环/内网段，确保 `localhost:5173` 等本地开发服务与外网网站均可正常访问。
:::

## 3. 导入并启动

将 JSON 保存为新的客户端配置，导入或粘贴到所选 GUI 后，启动对应代理配置。具体是否需要管理员或 root 权限，由所选客户端和操作系统决定。
