# Server Installation & Configuration

This guide walks through deploying the **sing-box** server from scratch using **VLESS + XTLS-Vision + Reality** inside Docker.

## Overview

- **Protocol**: `vless` with `xtls-rprx-vision` flow
- **Transport Security**: TLS **Reality** (no domain name or TLS certificate required on the server; uses `www.microsoft.com:443` as the camouflage handshake target)
- **Server Runtime**: Official Docker image `ghcr.io/sagernet/sing-box` listening on port `8443`

## 1. Install Docker

On your Linux VPS (Ubuntu/Debian example):

```bash
curl -fsSL https://get.docker.com | sh
sudo systemctl enable --now docker
```

Create the configuration directory:

```bash
sudo mkdir -p /etc/sing-box
```

## 2. Generate Credentials (Keypair, UUID, Short ID)

You can generate all required credentials directly using the official `sing-box` Docker image without installing the binary on the host.

### Generate Reality Keypair (`private_key` & `public_key`)

Per the [sing-box TLS Reality documentation](https://sing-box.sagernet.org/configuration/shared/tls/#public_key), both `private_key` (server) and `public_key` (client) are generated together via `sing-box generate reality-keypair`:

```bash
docker run --rm ghcr.io/sagernet/sing-box generate reality-keypair
```

Example output:

```text
PrivateKey: <YOUR_PRIVATE_KEY>
PublicKey: <YOUR_PUBLIC_KEY>
```

- Keep `PrivateKey` **only** on the server (`tls.reality.private_key`).
- Distribute `PublicKey` to clients (`tls.reality.public_key`).

### Generate UUID

```bash
docker run --rm ghcr.io/sagernet/sing-box generate uuid
```

Example output: `96962c9b-1f6f-43fd-95a8-da57a8517ba8` (use your newly generated UUID on both server and client).

### Generate `short_id`

`short_id` is a hexadecimal string of 0 to 8 bytes (up to 16 hex characters):

```bash
docker run --rm ghcr.io/sagernet/sing-box generate rand --hex 8
```

Example output: `ed3b16c4db48c763`.

::: tip Alternative on Linux
If `sing-box` is not available locally, you can also generate UUID via `cat /proc/sys/kernel/random/uuid` and `short_id` via `openssl rand -hex 8`. However, the Reality X25519 keypair must be generated with `sing-box generate reality-keypair`.
:::

## 3. Create Server Configuration

Save the following configuration to `/etc/sing-box/config.json`, replacing `<YOUR_UUID>`, `<YOUR_PRIVATE_KEY>`, and `<YOUR_SHORT_ID>` with the values you generated in Step 2:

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

## 4. Start the Server Container & Open Firewall

Allow TCP port `8443` in your VPS cloud security group and host firewall (e.g., `sudo ufw allow 8443/tcp`), then start the container:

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

Verify the container is running and check logs:

```bash
docker ps --filter name=sing-box
docker logs -f sing-box
```

Next step: continue to [Client Installation & Configuration](/cloud-native/sing-box/docs/client).
