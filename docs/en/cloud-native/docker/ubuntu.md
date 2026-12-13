# Install Docker Engine on Ubuntu

This guide installs Docker Engine on 64-bit Ubuntu using Docker's official APT repository. It covers Ubuntu 22.04 LTS and newer supported Ubuntu releases.

> [!NOTE]
> This guide does not cover Docker Desktop or other Linux distributions. Installation on Ubuntu derivatives is not officially supported by Docker.
>
> [View the official Docker documentation](https://docs.docker.com/engine/install/ubuntu/)

## 1. Remove Conflicting Packages

Uninstall distribution-provided or legacy Docker packages before installing Docker Engine:

```bash
sudo apt remove $(dpkg --get-selections docker.io docker-compose docker-compose-v2 docker-doc docker-buildx podman-docker containerd runc | cut -f1)
```

`apt` may report that some packages are not installed. Existing data under `/var/lib/docker/` and `/var/lib/containerd/` is not removed automatically.

## 2. Configure Docker's APT Repository

Install the required tools and Docker's signing key:

```bash
sudo apt update
sudo apt install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg \
  -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
```

- `ca-certificates` provides the root certificates used for HTTPS connections.
- `curl` downloads Docker's signing key.
- `/etc/apt/keyrings/docker.asc` stores the key used to verify Docker packages.

Register the official Docker repository:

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

The detected Ubuntu codename selects the matching package repository for your system.

## 3. Install Docker Engine

Install Docker Engine, the Docker CLI, container runtime, Buildx, and Compose:

```bash
sudo apt install -y docker-ce docker-ce-cli containerd.io \
  docker-buildx-plugin docker-compose-plugin
```

Verify Docker's service status:

```bash
sudo systemctl status docker
```

If the service is stopped, start and enable it:

```bash
sudo systemctl enable --now docker
```

## 4. Verify the Installation

Run the official test container:

```bash
sudo docker run --rm hello-world
```

The container should print a successful Docker installation message.

> [!WARNING]
> By default, Docker commands require `sudo`. Review the [Docker Linux post-installation documentation](https://docs.docker.com/engine/install/linux-postinstall/) before granting a non-root user access to the Docker socket.
