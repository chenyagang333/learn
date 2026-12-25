# Linux Post-Installation Steps for Docker Engine

> [!NOTE]
> This guide summarizes Docker's Linux post-installation recommendations. For the latest official reference, see [Linux post-installation steps for Docker Engine](https://docs.docker.com/engine/install/linux-postinstall/).

These optional procedures describe how to configure a Linux host after installing Docker Engine.

## Manage Docker as a Non-Root User

The Docker daemon uses a Unix socket rather than a TCP port. By default, `root` owns the socket, and other users need `sudo`.

When Docker starts, it creates a socket accessible to members of the `docker` group. Some package-based installations create this group automatically.

> [!WARNING]
> The `docker` group grants root-level privileges. It can allow code running as the user to control the Docker daemon and the host. See [Docker daemon attack surface](https://docs.docker.com/engine/security/#docker-daemon-attack-surface).

For stronger isolation, use [Rootless mode](https://docs.docker.com/engine/security/rootless/) or a virtual machine.

### Add Your User Permanently

Create the group if necessary and add the current user:

```bash
sudo groupadd --force docker
sudo usermod -aG docker "$USER"
```

Sign out completely and sign back in. A virtual machine may require a restart.

Activate the group membership in the current shell:

```bash
newgrp docker
```

Verify Docker access without `sudo`:

```bash
docker run --rm hello-world
```

If a previous `sudo docker` invocation created an inaccessible Docker configuration:

```bash
sudo chown "$USER":"$USER" /home/"$USER"/.docker -R
sudo chmod g+rwx "$HOME/.docker" -R
```

You can also remove `~/.docker` if custom Docker CLI settings are not required.

### Access the Docker Group on Demand

For a single-user workstation, `gpasswd` and `newgrp` can require authentication before a shell receives Docker access.

```bash
command -v gpasswd newgrp
sudo groupadd --force docker
sudo gpasswd --delete "$USER" docker
```

Sign out completely and verify that `docker` is absent:

```bash
id -nG
```

Set a dedicated password:

```bash
sudo gpasswd docker
```

Start a Docker-enabled child shell:

```bash
newgrp docker
Password:
```

Verify the identity and primary group, then test Docker:

```bash
id -un
id -gn
docker run --rm hello-world
exit
```

> [!CAUTION]
> Exiting the shell does not revoke access inherited by detached or daemonized processes. Files created from this shell may belong to the `docker` group.

To stop password-gated entry:

```bash
sudo gpasswd --restrict docker
```

Only configured `docker` group members will retain access afterward. Existing Docker-enabled shells remain unaffected.

## Configure Docker to Start on Boot

Docker and containerd normally start automatically on Ubuntu. For other systemd-based distributions:

```bash
sudo systemctl enable docker.service
sudo systemctl enable containerd.service
```

Disable automatic startup:

```bash
sudo systemctl disable docker.service
sudo systemctl disable containerd.service
```

Use systemd unit files for proxy settings, runtime directories, and other daemon startup options. See [Configure the Docker daemon to use a proxy](https://docs.docker.com/engine/daemon/proxy/#systemd-unit-file).

## Configure the Default Logging Driver

Docker uses the `json-file` logging driver by default. Log data grows over time and can exhaust disk capacity.

Recommended options:

- [Enable JSON log rotation](https://docs.docker.com/engine/logging/drivers/json-file/)
- [Configure the default logging driver](https://docs.docker.com/engine/logging/configure/#configure-the-default-logging-driver)
- [Use the local logging driver](https://docs.docker.com/engine/logging/drivers/local/)

## Next Steps

- [Get started with Docker containers](https://docs.docker.com/learn/paths/get-started-with-docker-containers/)
