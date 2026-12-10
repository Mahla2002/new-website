// MCP section (index.html): fills snippets from the single endpoint URL,
// switches client tabs and wires the copy buttons.
(function () {
  // Single source of truth for the deployed MCP endpoint.
  const MCP_URL = "https://mcp.miravaorg.ir/mcp";

  const endpointUrl = document.getElementById("mcpEndpointUrl");
  if (!endpointUrl) return; // section only exists on index.html
  endpointUrl.textContent = MCP_URL;

  const commands = {
    "claude-code": "claude mcp add --transport http mirava " + MCP_URL,
    codex:
      "# ~/.codex/config.toml\n[mcp_servers.mirava]\nurl = \"" + MCP_URL + "\"",
    "claude-desktop": JSON.stringify(
      { mcpServers: { mirava: { url: MCP_URL } } },
      null,
      2
    ),
    chatgpt: MCP_URL,
    opencode: JSON.stringify(
      { mcp: { mirava: { type: "remote", url: MCP_URL, enabled: true } } },
      null,
      2
    ),
  };

  document.querySelectorAll("[data-mcp-cmd]").forEach((el) => {
    const cmd = commands[el.getAttribute("data-mcp-cmd")];
    if (cmd) el.textContent = cmd;
  });

  const tabs = Array.prototype.slice.call(document.querySelectorAll(".mcp-tab"));
  const panels = Array.prototype.slice.call(
    document.querySelectorAll(".mcp-panel")
  );
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const client = tab.getAttribute("data-client");
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach((p) => {
        p.hidden = p.getAttribute("data-panel") !== client;
      });
    });
  });

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    // Fallback for older browsers / non-secure contexts.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (err) {
      /* ignore */
    }
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  Array.prototype.slice
    .call(document.querySelectorAll(".mcp-copy"))
    .forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-copy");
        const text = key === "url" ? MCP_URL : commands[key];
        if (!text) return;
        writeClipboard(text).then(() => {
          btn.classList.add("copied");
          setTimeout(() => btn.classList.remove("copied"), 1200);
        });
      });
    });
})();
