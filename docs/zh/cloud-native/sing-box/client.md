# 客户端安装与配置

本页面记录 **sing-box** 客户端安装、TUN 模式与 Reality 路由配置，以及连通性验证与排障方法。

::: info 前置条件
请先完成 [服务端安装与配置](/zh/cloud-native/sing-box/server)，并准备好 `<YOUR_SERVER_IP>`、`<YOUR_UUID>`、`<YOUR_PUBLIC_KEY>` 与 `<YOUR_SHORT_ID>`。
:::

## 1. 安装客户端

按系统选择对应的客户端：

- **Windows / macOS / Linux（命令行核心）**：前往 [SagerNet/sing-box Releases](https://github.com/SagerNet/sing-box/releases) 下载对应平台版本。
  - Windows（Scoop）：`scoop install sing-box`
  - macOS（Homebrew）：`brew install sing-box`
- **图形化客户端**：
  - **iOS / macOS**：App Store 搜索官方 `sing-box`
  - **Android**：`sing-box` for Android（GitHub Releases / Google Play）
  - **Windows GUI**：官方 `sing-box` Windows 客户端或兼容内核的 GUI（如 v2rayN、GUI.for.SingBox 等）

## 2. 编写客户端配置文件（`client-config.json`）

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
- `{"action": "sniff"}` 与 `{"protocol": "dns", "action": "hijack-dns"}` 遵循 [sing-box 官方客户端手册](https://sing-box.sagernet.org/zh/manual/proxy/client/)，先嗅探协议/域名再劫持 DNS 交给内部 DNS 引擎处理。
- `{"ip_is_private": true, "outbound": "direct"}` 是官方推荐的简写，替代手写一长串私有网段，自动放行回环与局域网流量。
- 在 `tun` 中保持 `"strict_route": true` 可防止 Windows 多网卡 DNS 泄漏，同时配合双栈 `"address"` 与 `"route_exclude_address"` 排除本地回环/内网段，确保 `localhost:5173` 等本地开发服务与外网网站均可正常访问。
:::

## 3. 启动客户端

先校验配置语法是否正确：

```bash
sing-box check -c client-config.json
```

启动 `sing-box`（TUN 模式需要管理员 / root 权限）：

```bash
# Linux / macOS
sudo sing-box run -c client-config.json

# Windows（以管理员身份运行 PowerShell）
sing-box.exe run -c client-config.json
```

## 4. 验证与常见问题排查

- **验证出口 IP**：终端执行 `curl https://ifconfig.me` 或浏览器访问，返回应为 `<YOUR_SERVER_IP>`。
- **系统时间同步**：Reality 会校验握手时间差，服务端与客户端时间偏差过大会导致连接失败，建议开启 NTP 自动校时。
- **公私钥配对检查**：服务端填写 `private_key`，客户端填写同一组生成的 `public_key`，切勿混用。
- **端口连通性检查**：若连接超时，请核对云安全组、宿主机防火墙及 `docker ps` 端口映射是否均为 `8443`。
