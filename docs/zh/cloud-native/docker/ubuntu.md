# 在 Ubuntu 上安装 Docker Engine

本文使用 Docker 官方 APT 软件源，在 64 位 Ubuntu 上安装 Docker Engine。适用于 Ubuntu 22.04 LTS 及后续受支持版本。

> [!NOTE]
> 本教程不涵盖 Docker Desktop，也不覆盖其他 Linux 发行版。Docker 不提供 Ubuntu 衍生发行版的官方支持。
>
> [查看 Docker 官方文档](https://docs.docker.com/engine/install/ubuntu/)

## 1. 卸载冲突的软件包

安装 Docker Engine 前，先卸载发行版提供或旧版的 Docker 软件包：

```bash
sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc | cut -f1)
```

部分软件包可能本来就未安装，`apt` 会提示相应信息。`/var/lib/docker/` 和 `/var/lib/containerd/` 中已有的镜像、容器和卷不会自动删除。

## 2. 配置 Docker 官方 APT 软件源

安装证书与下载工具，并保存 Docker 签名密钥：

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

- `ca-certificates` 提供 HTTPS 证书校验所需的根证书。
- `curl` 用于下载 Docker 签名密钥。
- `/etc/apt/keyrings/docker.asc` 保存用于校验 Docker 软件包的密钥。

注册 Docker 官方软件源：

```bash
sudo tee /etc/apt/sources.list.d/docker.sources <<EOF
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: $(. /etc/os-release && echo "${UBUNTU_CODENAME:-$VERSION_CODENAME}")
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
EOF

sudo apt update
```

脚本会读取 Ubuntu 系统代号，并自动选择对应的软件源。

## 3. 安装 Docker Engine

安装 Docker Engine、Docker CLI、容器运行时、Buildx 和 Compose：

```bash
sudo apt install -y docker-ce docker-ce-cli containerd.io \
  docker-buildx-plugin docker-compose-plugin
```

检查 Docker 服务状态：

```bash
sudo systemctl status docker
```

如果服务未启动，启用并立即启动：

```bash
sudo systemctl enable --now docker
```

## 4. 验证安装

运行官方测试容器：

```bash
sudo docker run --rm hello-world
```

容器成功运行后，应看到 Docker 安装成功的确认信息。

> [!WARNING]
> 默认情况下，Docker 告令需要 `sudo` 权限。授予普通用户 Docker Socket 权限前，请先阅读 [Docker Linux 安装后配置文档](https://docs.docker.com/engine/install/linux-postinstall/)。
