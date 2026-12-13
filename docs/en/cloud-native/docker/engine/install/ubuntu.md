# Install Docker Engine on Ubuntu

This guide installs Docker Engine on 64-bit Ubuntu using Docker's official APT repository. It covers supported Ubuntu 22.04 LTS and newer releases.

> [!NOTE]
> This guide covers Docker Engine installation on Ubuntu only. Docker Desktop and Ubuntu derivative distributions are outside this page's scope.
>
> For Debian, RHEL, Fedora, or another supported Linux distribution, see the [official Docker Engine installation guide](https://docs.docker.com/engine/install/ubuntu/)

## 1. Remove Conflicting Packages

Uninstall legacy or distribution-provided Docker packages before installing Docker Engine:

```bash
sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc | cut -f1)
```

Existing data under `/var/lib/docker/` and `/var/lib/containerd/` is not removed automatically.

## 2. Configure Docker's APT Repository

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

- `ca-certificates` provides HTTPS certificate validation.
- `curl` downloads Docker's signing key.
- `/etc/apt/keyrings/docker.asc` stores the package verification key.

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

## 3. Install Docker Engine

```bash
sudo apt install -y docker-ce docker-ce-cli containerd.io \
  docker-buildx-plugin docker-compose-plugin
```

Check and enable Docker:

```bash
sudo systemctl status docker
sudo systemctl enable --now docker
```

## 4. Verify the Installation

```bash
sudo docker run --rm hello-world
```

> [!WARNING]
> Docker commands require `sudo` by default. Before granting non-root access, review [Linux post-installation steps](./linux-postinstall).
