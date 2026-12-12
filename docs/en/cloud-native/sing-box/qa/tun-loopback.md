# Why can’t I access `localhost` / `127.0.0.1` with TUN enabled?

When `inbounds` uses `tun` with `route.final: "proxy"`, loopback and LAN traffic can be blocked (especially IPv6 `::1` on Windows when `strict_route: true` is set without an IPv6 `tun` address) or hijacked into the proxy:

1. In `inbounds` (`tun`), keep `"strict_route": true` (to prevent Windows multihomed DNS leaks), include an IPv6 prefix in `"address"` (e.g. `"fdfe:dcba:9876::1/126"`), and add `127.0.0.0/8`, `::1/128`, `192.168.0.0/16`, and `10.0.0.0/8` to `"route_exclude_address"`.
2. In `dns`, set `"strategy": "ipv4_only"` (if your VPS lacks IPv6 egress), add a `local` DNS server (`dns-local`) with `"detour": "direct"`, and route `localhost` to it in `dns.rules`.
3. In `route`, set `"default_domain_resolver": "dns-local"`, and use the official rule actions `{"action": "sniff"}`, `{"protocol": "dns", "action": "hijack-dns"}`, and `{"ip_is_private": true, "outbound": "direct"}`.

See [Client Installation & Configuration](/cloud-native/sing-box/docs/client) for the complete client template.
