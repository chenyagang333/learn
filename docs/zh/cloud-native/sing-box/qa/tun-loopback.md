# 开启全局 TUN 后本地 `localhost` / `127.0.0.1` 服务无法访问怎么办？

当客户端启用 `tun` 入站且 `route.final` 设为 `"proxy"` 时，在 Windows 上如果 `tun` 未配置 IPv6 地址却开启了 `"strict_route": true`，系统层会直接拦截 `::1`（`localhost`）访问；同时未配置分流规则也会导致本地请求被误导流到代理：

1. 在 `inbounds`（`tun`）中保持 `"strict_route": true`（防止 Windows 多网卡 DNS 泄漏导致外网打不开），在 `"address"` 中补充 IPv6 网段（如 `"fdfe:dcba:9876::1/126"`），并在 `"route_exclude_address"` 中排除 `127.0.0.0/8`、`::1/128`、`192.168.0.0/16`、`10.0.0.0/8`。
2. 在 `dns` 中设置 `"strategy": "ipv4_only"`（避免服务端无 IPv6 时浏览器优先走 AAAA 记录超时），增加 `local` 类型（`dns-local`，`"detour": "direct"`），并在 `dns.rules` 中将 `localhost` 指派给 `dns-local`。
3. 在 `route` 中设置 `"default_domain_resolver": "dns-local"`，并使用官方推荐的规则动作 `{"action": "sniff"}`、`{"protocol": "dns", "action": "hijack-dns"}` 以及 `{"ip_is_private": true, "outbound": "direct"}`。

完整客户端配置模板参见 [客户端安装与配置](/zh/cloud-native/sing-box/docs/client)。
