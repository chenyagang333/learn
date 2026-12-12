# How to generate Reality keypairs, UUID, and `short_id`?

Use the official `sing-box` CLI (or the Docker image directly without installing locally):

- **Reality keypair** (`private_key` for server, `public_key` for client):
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate reality-keypair
  ```
- **UUID** (for `users[].uuid` on server and `uuid` on client):
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate uuid
  ```
- **Short ID** (hexadecimal string, 0–8 bytes / up to 16 hex chars):
  ```bash
  docker run --rm ghcr.io/sagernet/sing-box generate rand --hex 8
  ```

Keep `private_key` strictly on the server and `public_key` on the client. See [Server Installation & Configuration](/cloud-native/sing-box/docs/) for full context.
