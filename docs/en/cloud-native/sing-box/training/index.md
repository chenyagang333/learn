# sing-box & Reality Protocol Fundamentals

This training module explains how **sing-box** works with **VLESS**, **XTLS-Vision**, and **Reality** TLS camouflage, and walks through containerized deployment and hardening.

## Learning Objectives

1. Understand why `server_name` and `handshake.server` (such as `www.microsoft.com:443`) are paired in Reality.
2. Understand how `private_key` (server) and `public_key` + `short_id` (client) authenticate connections without a server-side certificate.
3. Practice running `ghcr.io/sagernet/sing-box` in Docker with `/etc/sing-box` mounted and TCP `8443` firewalled.

## Hands-On Lab

- Follow [Server Installation & Configuration](/cloud-native/sing-box/docs/) to provision the Docker server.
- Follow [Client Installation & Configuration](/cloud-native/sing-box/docs/client) to configure TUN mode and verify egress IP.
