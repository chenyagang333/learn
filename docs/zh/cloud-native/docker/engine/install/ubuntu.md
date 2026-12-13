# 在 Ubuntu 上安装 Docker Engine

本文使用 Docker 官方 APT 软件源，在 64 位 Ubuntu 上安装 Docker Engine，适用于受支持的 Ubuntu 22.04 LTS及后续版本。

> [!NOTE]
> 本教程仅覆盖 Ubuntu 上的 Docker Engine 安装；Docker Desktop 与 Ubuntu 衍生发行版不在本文范围内。
>
> Debian、RHEL、Fedora 或其他受支持的 Linux 发行版，请查看 [Docker 官方安装文档](https://docs.docker.com/engine/install/ubuntu/)

## 1. 卸载冲突的软件包

```bash
sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc | cut -f1)
```

已有镜像、容器、卷和自定义配置不会自动删除。

## 2. 配置 Docker 官方 APT 软件源

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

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

## 3. 安装 Docker Engine

```bash
sudo apt install -y docker-ce docker-ce-cli containerd.io \
  docker-buildx-plugin docker-compose-plugin
```

检查并启用 Docker：

```bash
sudo systemctl status docker
sudo systemctl enable --now docker
```

## 4. 验证安装

```bash
sudo docker run --rm hello-world
```

> [!WARNING]
> 默认情况下，Docker 命令需要 `sudo`。授予普通用户 Docker Socket 权限前，请先阅读 [Linux 安装后配置步骤](./linux-postinstall)。
