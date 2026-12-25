# Linux 安装后的 Docker Engine 配置步骤

> [!NOTE]
> 本教程提炼 Docker Linux 安装后的推荐配置。最新官方说明请查看 [Docker Engine 的 Linux 安装后配置步骤](https://docs.docker.com/engine/install/linux-postinstall/)。

以下是 Docker Engine 安装后可选的 Linux 主机配置步骤。

## 以非 root 用户使用 Docker

Docker Daemon 默认使用 Unix Socket 通信，而不是 TCP 端口。Socket 默认归 `root` 所有，普通用户通常需要 `sudo`。

Docker 启动后会创建 `docker` 用户组可访问的 Socket。部分软件包安装方式会自动创建该用户组。

> [!WARNING]
> 加入 `docker` 用户组会授予与 root 类似的主机权限。恶意代码可能借此控制 Docker Daemon 和宿主机。详情请参考 [Docker Daemon 攻击面](https://docs.docker.com/engine/security/#docker-daemon-attack-surface)。

需要更强隔离时，请使用 [Docker Rootless 模式](https://docs.docker.com/engine/security/rootless/)或虚拟机。

### 长期加入 docker 用户组

创建用户组并将当前用户加入：

```bash
sudo groupadd --force docker
sudo usermod -aG docker "$USER"
```

完全退出登录并重新登录，使用户组成员关系生效。虚拟机环境可能需要重启。

在当前 Shell 刷新用户组：

```bash
newgrp docker
```

验证无需 `sudo` 即可运行 Docker：

```bash
docker run --rm hello-world
```

如果之前使用 `sudo docker` 时生成了权限异常的 Docker 配置：

```bash
sudo chown "$USER":"$USER" /home/"$USER"/.docker -R
sudo chmod g+rwx "$HOME/.docker" -R
```

不需要保留自定义 Docker CLI 配置时，也可以删除 `~/.docker`。

### 按需进入 docker 用户组

在单用户工作站中，可使用 `gpasswd` 与 `newgrp` 要求认证后再进入 Docker 用户组。

```bash
command -v gpasswd newgrp
sudo groupadd --force docker
sudo gpasswd --delete "$USER" docker
```

完全退出桌面或 SSH 会话并重新登录，然后确认用户组中不包含 `docker`：

```bash
id -nG
```

设置用户组密码：

```bash
sudo gpasswd docker
```

不要将当前用户重新加入该用户组，创建以 `docker` 为主组的子 Shell：

```bash
newgrp docker
Password:
```

验证用户身份和主组，然后测试 Docker：

```bash
id -un
id -gn
docker run --rm hello-world
exit
```

> [!CAUTION]
> 退出子 Shell 不会撤销已启动的后台进程或守护进程继承的 Docker 访问权限。

恢复普通用户组成员制，不再要求共享密码：

```bash
sudo gpasswd --restrict docker
```

该命令主要修改本机 `/etc/group` 和 `/etc/gshadow`。使用 LDAP、NIS 或其他目录服务时，应使用相应系统的用户组管理方式。

## 配置 Docker 开机启动

Ubuntu 上 Docker 和 containerd 通常默认开机启动。其他 systemd 发行版可执行：

```bash
sudo systemctl enable docker.service
sudo systemctl enable containerd.service
```

取消开机启动：

```bash
sudo systemctl disable docker.service
sudo systemctl disable containerd.service
```

可通过 systemd Unit 配置代理、运行目录和其他 Daemon 启动参数。参考 [配置 Docker Daemon 使用代理](https://docs.docker.com/engine/daemon/proxy/#systemd-unit-file)。

## 配置默认日志驱动

Docker 默认使用 `json-file` 日志驱动，将日志写入宿主机文件。日志持续增长可能耗尽磁盘空间。

- [启用 JSON 日志轮转](https://docs.docker.com/engine/logging/drivers/json-file/)
- [配置默认日志驱动](https://docs.docker.com/engine/logging/configure/#configure-the-default-logging-driver)
- [使用 Local 日志驱动](https://docs.docker.com/engine/logging/drivers/local/)

## 下一步

- [Docker 容器快速入门](https://docs.docker.com/learn/paths/get-started-with-docker-containers/)
