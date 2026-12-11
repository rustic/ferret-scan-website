# The web UI

Prefer a window to a prompt?

```bash
ferret-scan --web
```

That opens a local interface for drag-and-drop folder scanning and for managing suppressions in bulk. It listens only on `127.0.0.1` by default and uses CSRF and content-security protections.

!!! warning "No login screen"
    The web UI has no authentication. Keep it on localhost, or forward the port over a trusted tunnel.

![Web UI main screen](../assets/img/webui-main-interface.png)

![Web UI scan results](../assets/img/webui-scan-results.png)
