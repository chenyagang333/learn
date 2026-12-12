# Client Installation & Configuration

This page covers installing the **sing-box** client, configuring TUN-mode routing with Reality, and verifying connectivity.

::: info Prerequisite
Complete [Server Installation & Configuration](/cloud-native/sing-box/server) first and keep your `<YOUR_SERVER_IP>`, `<YOUR_UUID>`, `<YOUR_PUBLIC_KEY>`, and `<YOUR_SHORT_ID>` ready.
:::

## 1. Install the Client

Choose the client for your platform:

- **Windows / macOS / Linux (CLI)**: Download the latest `sing-box` release from [SagerNet/sing-box Releases](https://github.com/SagerNet/sing-box/releases).
  - Windows (Scoop): `scoop install sing-box`
  - macOS (Homebrew): `brew install sing-box`
- **GUI Clients**:
  - **iOS / macOS**: `sing-box` official app (App Store)
  - **Android**: `sing-box` for Android (GitHub Releases / Google Play)
  - **Windows GUI**: Official `sing-box` Windows client or compatible GUI wrappers (e.g., v2rayN, GUI.for.SingBox)

## 2. Create Client Configuration (`config.json`)

Save the following configuration locally (e.g., `client-config.json`), replacing:

- `<YOUR_SERVER_IP>`: Your VPS public IP address
- `<YOUR_UUID>`: Same UUID as the server
- `<YOUR_PUBLIC_KEY>`: The `PublicKey` from `sing-box generate reality-keypair`
- `<YOUR_SHORT_ID>`: Same `short_id` as the server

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

::: tip Why include `sniff`, `hijack-dns`, `ip_is_private`, and `route_exclude_address`?
- `{"action": "sniff"}` and `{"protocol": "dns", "action": "hijack-dns"}` follow the [official sing-box Client guide](https://sing-box.sagernet.org/manual/proxy/client/) to inspect traffic and route DNS queries through sing-box's internal DNS engine.
- `{"ip_is_private": true, "outbound": "direct"}` is the concise official shorthand for routing all loopback and private LAN ranges directly instead of listing CIDRs manually.
- Keeping `"strict_route": true` prevents Windows multihomed DNS leaks, while `"address"` (including IPv6) + `"route_exclude_address"` ensures `localhost` / `127.0.0.1` local dev servers (such as VitePress on port `5173`) remain reachable.
:::

## 3. Run the Client

Validate the configuration first:

```bash
sing-box check -c client-config.json
```

Start `sing-box` (TUN mode requires Administrator privileges on Windows or `sudo` on Linux/macOS):

```bash
# Linux / macOS
sudo sing-box run -c client-config.json

# Windows (Run PowerShell as Administrator)
sing-box.exe run -c client-config.json
```

## 4. Verification & Troubleshooting

- **Verify egress IP**: Visit `https://ifconfig.me` or run `curl https://ifconfig.me` — it should return `<YOUR_SERVER_IP>`.
- **Time synchronization**: Reality rejects handshakes if the clock skew between server and client exceeds the threshold. Keep NTP enabled on both sides.
- **Keypair mismatch**: Ensure `private_key` is only in the server config and `public_key` is only in the client config.
- **Port 8443 unreachable**: Check `docker ps`, `ss -tulnp | grep 8443`, and your cloud provider's inbound security group rules.
