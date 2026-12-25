# Client Installation & Configuration

This page covers installing the **sing-box** client, configuring TUN-mode routing with Reality, and verifying connectivity.

::: info Prerequisite
Complete [Server Installation & Configuration](/en-us/cloud-native/sing-box/server) first and keep your `<YOUR_SERVER_IP>`, `<YOUR_UUID>`, `<YOUR_PUBLIC_KEY>`, and `<YOUR_SHORT_ID>` ready.
:::

## 1. Download a Client

Choose a supported client for your platform from the [official sing-box Clients documentation](https://sing-box.sagernet.org/en/docs/clients/). The platform-specific installer, package manager, and GUI are maintained outside this guide.

## 2. Create the Client Configuration

The configuration fields are defined in the [sing-box configuration reference](https://sing-box.sagernet.org/en/docs/configuration/).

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
- `{"action": "sniff"}` and `{"protocol": "dns", "action": "hijack-dns"}` follow the [official sing-box configuration reference](https://sing-box.sagernet.org/en/docs/configuration/) to inspect traffic and route DNS queries through sing-box's internal DNS engine.
- `{"ip_is_private": true, "outbound": "direct"}` is the concise official shorthand for routing all loopback and private LAN ranges directly instead of listing CIDRs manually.
- Keeping `"strict_route": true` prevents Windows multihomed DNS leaks, while `"address"` (including IPv6) + `"route_exclude_address"` ensures `localhost` / `127.0.0.1` local dev servers (such as VitePress on port `5173`) remain reachable.
:::

## 3. Import and Start

Save the JSON as a new profile in your selected GUI client, import or paste the configuration, and start the proxy profile. TUN mode may require administrator or root privileges depending on the selected client and operating system.
