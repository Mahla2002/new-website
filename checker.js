/* Mirava Live Mirror & Package Inspector client
   Drives the checker form, proxies via /api/v1/check, and renders results. */
(function () {
  "use strict";

  const T = {
    fa: {
      sectionTitle: "بررسی زنده میرور و نسخه پکیج",
      sectionSub:
        "اکوسیستم و آدرس میرور را انتخاب کنید تا وضعیت اتصال، سرعت دانلود یا نسخه فعلی پکیج‌ها و تاریخچه آن را لحظه‌ای بررسی کنید.",
      apiDocs: "مرجع API",
      groupOs: "میرورهای سیستم‌عامل",
      groupLanguage: "مخازن زبان‌های برنامه‌نویسی",
      groupContainer: "رجیستری‌های کانتینر",
      mirrorUrl: "آدرس میرور",
      copyHint: "برای کپی کلیک کنید",
      checkType: "نوع بررسی",
      typeVersion: "نسخه پکیج",
      typeStatus: "وضعیت",
      typeSpeed: "سرعت",
      namePackage: "نام پکیج",
      nameModule: "نام ماژول",
      nameImage: "نام ایمیج",
      nameCrate: "نام کرِیت",
      versionPin: "نسخه (اختیاری)",
      aptRelease: "سوئیت",
      aptComponent: "کامپوننت",
      aptArch: "معماری",
      timeoutLabel: "مدت آزمون (ثانیه)",
      checkBtn: "اجرای بررسی",
      checking: "در حال بررسی...",
      online: "آنلاین",
      offline: "آفلاین",
      found: "پیدا شد",
      notFound: "پیدا نشد",
      historyTitle: "تاریخچه نسخه‌ها",
      copiedGeneric: "در حافظه کپی شد.",
      errNetwork: "خطای شبکه — اتصال سرور بررسی را کنترل کنید.",
      errMissingName: "نام پکیج را وارد کنید.",
      errAptParams:
        "برای بررسی پکیج اوبونتو یا دبیان، سوئیت، کامپوننت و معماری را انتخاب کنید.",
      errHttp: "خطا از سرور:",
      lblTestPath: "مسیر آزمون",
      lblWorkingPath: "مسیر موفق",
      lblTestedPaths: "مسیرهای آزمون‌شده",
      lblMessage: "پیام",
      lblStatusCode: "کد وضعیت",
      lblDuration: "مدت زمان",
      lblDownloaded: "حجم دانلود",
      lblRecordedAt: "زمان ثبت",
      lblSeconds: "ثانیه",
      lblMB: "مگابایت",
      ratingExcellent: "عالی",
      ratingGood: "خوب",
      ratingAverage: "متوسط",
      ratingSlow: "کند",
      noHistory: "هنوز نسخه‌ای ثبت نشده است.",
      cliHintTitle: "اجرا روی شبکه خودتان با mirava-cli",
      cliHintNote:
        "این فرم بررسی را از سمت سرور اجرا می‌کند. برای سنجش دقیق روی شبکه خودتان، دستور بالا را با mirava-cli اجرا کنید:",
      presetLabel: "آزمون سریع:",
      idleTitle: "آماده برای بررسی زنده",
      idleSub:
        "نتایج واقعی وضعیت، سرعت دانلود و تاریخچه نسخه‌ها بلافاصله اینجا نمایش داده می‌شود.",
      idleCapStatus: "وضعیت اتصال",
      idleCapStatusDesc: "مسیر آزمون و پاسخ HTTP",
      idleCapVersion: "نسخه پکیج",
      idleCapVersionDesc: "نسخه فعلی و تاریخچه ثبت‌شده",
      idleCapSpeed: "سنجش سرعت",
      idleCapSpeedDesc: "نرخ واقعی دانلود بر حسب MB/s",
    },
    en: {
      sectionTitle: "Live Mirror & Package Inspector",
      sectionSub:
        "Select a package ecosystem, enter any mirror URL, and verify live reachability, download throughput, or package version history.",
      apiDocs: "API reference",
      groupOs: "OS mirrors",
      groupLanguage: "Language registries",
      groupContainer: "Container registries",
      mirrorUrl: "Mirror URL",
      copyHint: "Click to copy",
      checkType: "Check type",
      typeVersion: "Package version",
      typeStatus: "Status",
      typeSpeed: "Speed",
      namePackage: "Package",
      nameModule: "Module",
      nameImage: "Image",
      nameCrate: "Crate",
      versionPin: "Version (optional)",
      aptRelease: "Suite",
      aptComponent: "Component",
      aptArch: "Architecture",
      timeoutLabel: "Test duration (seconds)",
      checkBtn: "Run check",
      checking: "Checking...",
      online: "Online",
      offline: "Offline",
      found: "Found",
      notFound: "Not found",
      historyTitle: "Version history",
      copiedGeneric: "Copied to clipboard.",
      errNetwork: "Network error — could not reach check service.",
      errMissingName: "Enter a package name.",
      errAptParams:
        "For ubuntu/debian package checks, select suite, component, and architecture.",
      errHttp: "Server error:",
      lblTestPath: "Test path",
      lblWorkingPath: "Working path",
      lblTestedPaths: "Tested paths",
      lblMessage: "Message",
      lblStatusCode: "Status code",
      lblDuration: "Duration",
      lblDownloaded: "Downloaded",
      lblRecordedAt: "Recorded at",
      lblSeconds: "s",
      lblMB: "MB",
      ratingExcellent: "Excellent",
      ratingGood: "Good",
      ratingAverage: "Average",
      ratingSlow: "Slow",
      noHistory: "No versions recorded yet.",
      cliHintTitle: "Run on your own network with mirava-cli",
      cliHintNote:
        "This form runs the check from our server. For results from your own ISP, run the command above locally using mirava-cli:",
      presetLabel: "Quick run:",
      idleTitle: "Ready for live inspection",
      idleSub:
        "Live reachability, throughput, and package version history appear here as soon as you run a check.",
      idleCapStatus: "Reachability",
      idleCapStatusDesc: "Probed endpoint & HTTP status",
      idleCapVersion: "Package version",
      idleCapVersionDesc: "Live version & recorded history",
      idleCapSpeed: "Throughput",
      idleCapSpeedDesc: "Measured download rate in MB/s",
    },
  };

  const META = {
    techs: {
      ubuntu: {
        tech: "ubuntu",
        registry: "ubuntu",
        label: "Ubuntu",
        group: "os",
        apt: true,
        name_required: false,
        name_optional: true,
        default_mirror: "https://mirror.aminidc.com/ubuntu",
        name_label: "Package",
        suggestions: [
          "https://mirror.aminidc.com/ubuntu",
          "https://mirror.arvancloud.ir/ubuntu",
          "https://mirror.iranserver.com/ubuntu",
          "https://mirror.mobinhost.com/ubuntu",
          "https://repo.hmirror.ir/ubuntu",
        ],
      },
      debian: {
        tech: "debian",
        registry: "debian",
        label: "Debian",
        group: "os",
        apt: true,
        name_required: false,
        name_optional: true,
        default_mirror: "https://mirror.aminidc.com/debian",
        name_label: "Package",
        suggestions: [
          "https://mirror.aminidc.com/debian",
          "https://mirror.arvancloud.ir/debian",
          "https://mirror.iranserver.com/debian",
          "https://mirror.mobinhost.com/debian",
          "https://repo.hmirror.ir/debian",
        ],
      },
      pacman: {
        tech: "pacman",
        registry: "pacman",
        label: "Pacman (Arch)",
        group: "os",
        apt: false,
        name_required: false,
        name_optional: true,
        default_mirror: "https://mirror.arvancloud.ir/archlinux",
        name_label: "Package",
        suggestions: [
          "https://mirror.arvancloud.ir/archlinux",
          "https://mirror.mobinhost.com/archlinux",
        ],
      },
      npm: {
        tech: "npm",
        registry: "npm",
        label: "npm",
        group: "language",
        apt: false,
        name_required: true,
        name_optional: true,
        default_mirror: "https://repo.hmirror.ir/npm",
        name_label: "Package",
        suggestions: [
          "https://repo.hmirror.ir/npm",
          "https://package-mirror.liara.ir/repository/npm",
          "https://npm.mobinhost.com",
          "https://npm.iranserver.com/repository/npm",
        ],
      },
      pypi: {
        tech: "pypi",
        registry: "pypi",
        label: "PyPI",
        group: "language",
        apt: false,
        name_required: true,
        name_optional: true,
        default_mirror: "https://mirror-pypi.runflare.com",
        name_label: "Package",
        suggestions: [
          "https://mirror-pypi.runflare.com",
          "https://repo.hmirror.ir/python",
          "https://package-mirror.liara.ir/repository/pypi",
          "https://pypi.iranserver.com/repository/pypi",
        ],
      },
      cargo: {
        tech: "cargo",
        registry: "cargo",
        label: "Cargo",
        group: "language",
        apt: false,
        name_required: true,
        name_optional: true,
        default_mirror: "https://mirror.wecan-co.ir/repository/cargo",
        name_label: "Crate",
        suggestions: [
          "https://mirror.wecan-co.ir/repository/cargo",
          "https://mirror-cargo.pkg.shecan.ir/index",
        ],
      },
      composer: {
        tech: "composer",
        registry: "composer",
        label: "Composer",
        group: "language",
        apt: false,
        name_required: true,
        name_optional: true,
        default_mirror: "https://packagist.runflare.com",
        name_label: "Package",
        suggestions: ["https://packagist.runflare.com"],
      },
      go: {
        tech: "go",
        registry: "go",
        label: "Go proxy",
        group: "language",
        apt: false,
        name_required: true,
        name_optional: true,
        default_mirror: "https://repo.hmirror.ir/go",
        name_label: "Module",
        suggestions: [
          "https://repo.hmirror.ir/go",
          "https://mirrors.pardisco.co/goproxy",
          "https://mirrors.hyperclouds.ir/goproxy",
        ],
      },
      docker: {
        tech: "docker",
        registry: "docker",
        label: "Docker",
        group: "container",
        apt: false,
        name_required: true,
        name_optional: false,
        default_mirror: "https://docker.mobinhost.com",
        name_label: "Image",
        suggestions: [
          "https://docker.mobinhost.com",
          "https://docker.iranserver.com",
          "https://hub.mecan.ir",
          "https://docker.kernel.ir",
          "https://docker-mirror.liara.ir",
        ],
      },
    },
  };

  let lang = "fa";
  function getLang() {
    const htmlLang = document.documentElement.lang;
    if (htmlLang === "en" || htmlLang === "fa") return htmlLang;
    try {
      const saved = localStorage.getItem("mirava-lang");
      if (saved === "en" || saved === "fa") return saved;
    } catch {
      /* ignore */
    }
    return "fa";
  }

  function t(key) {
    return (T[lang] && T[lang][key]) || T.en[key] || key;
  }

  const $ = (id) => document.getElementById(id);
  const mirrorInput = $("mirror-input");
  const nameInput = $("name-input");
  const versionInput = $("version-input");
  const nameLabel = $("name-label");
  const releaseSelect = $("release-select");
  const componentSelect = $("component-select");
  const archSelect = $("arch-select");
  const timeoutInput = $("timeout-input");
  const checkBtn = $("check-btn");
  const resultCard = $("result-card");
  const resultPill = $("result-pill");
  const resultRegistry = $("result-registry");
  const resultBody = $("result-body");
  const historyBlock = $("history-block");
  const historyList = $("history-list");
  const errorBanner = $("error-banner");
  const suggestionBox = $("mirror-suggestions");
  const copyToast = $("copyToast");
  const cliHint = $("cli-hint");
  const cliCommand = $("cli-command");
  const idleBox = $("checker-idle");
  const idleTarget = $("idle-target");

  if (!mirrorInput || !$("check-form")) return;

  const state = { tech: null, type: "version", busy: false };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function bytesToMB(n) {
    if (typeof n !== "number" || Number.isNaN(n)) return null;
    return (n / (1024 * 1024)).toFixed(2);
  }

  function ratingKey(r) {
    switch (r) {
      case "Excellent":
        return "ratingExcellent";
      case "Good":
        return "ratingGood";
      case "Average":
        return "ratingAverage";
      case "Slow":
        return "ratingSlow";
      default:
        return "";
    }
  }

  function detailRow(k, v) {
    return (
      '<div class="detail-row"><span class="k">' +
      esc(k) +
      '</span><span class="v">' +
      esc(v) +
      "</span></div>"
    );
  }

  function showError(msg) {
    if (idleBox) idleBox.hidden = true;
    errorBanner.textContent = msg;
    errorBanner.hidden = false;
    resultCard.hidden = true;
  }

  function hideError() {
    errorBanner.hidden = true;
  }

  function showToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add("show");
    setTimeout(() => copyToast.classList.remove("show"), 1800);
  }

  function copyText(text) {
    const done = () => showToast(t("copiedGeneric"));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      done();
    }
  }

  function applyCheckerLang(nextLang) {
    lang = nextLang || getLang();
    document.querySelectorAll("[data-checker-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-checker-i18n"));
    });
    document.querySelectorAll("[data-checker-title]").forEach((el) => {
      el.title = t(el.getAttribute("data-checker-title"));
    });
    syncFields();
  }

  function buildCliCommand() {
    if (!state.tech) return "";
    const mirror =
      mirrorInput.value.trim() || mirrorInput.placeholder || "<mirror-url>";
    const parts = ["mirava", state.tech];

    if (state.type === "version") {
      parts.push("package", mirror);
      const name = nameInput.value.trim();
      if (name) parts.push(name);
      const meta = META.techs[state.tech] || {};
      if (meta.apt) {
        if (releaseSelect.value) parts.push("-r", releaseSelect.value);
        if (componentSelect.value) parts.push("-c", componentSelect.value);
        if (archSelect.value) parts.push("-a", archSelect.value);
      }
      const ver = versionInput.value.trim();
      if (ver) parts.push("--version", ver);
    } else if (state.type === "speed") {
      parts.push("speed", mirror);
      const meta2 = META.techs[state.tech] || {};
      if (meta2.name_optional && nameInput.value.trim() !== "") {
        parts.push("-p", nameInput.value.trim());
      }
      const to = parseInt(timeoutInput.value, 10);
      if (!Number.isNaN(to) && to > 0 && to !== 10) parts.push("-t", String(to));
    } else {
      parts.push("status", mirror);
    }
    return parts.join(" ");
  }

  function updateCliHint() {
    if (!state.tech) {
      cliHint.hidden = true;
      return;
    }
    const cmd = buildCliCommand();
    if (!cmd) {
      cliHint.hidden = true;
      return;
    }
    cliCommand.textContent = cmd;
    cliHint.hidden = false;
  }

  function syncFields() {
    const meta = META.techs[state.tech] || {};
    const isVersion = state.type === "version";
    const isSpeed = state.type === "speed";

    $("fields-apt").hidden = !(meta.apt && isVersion);

    const nameRow = $("fields-name");
    const nameNeeded = isVersion
      ? !!(meta.name_required || meta.apt)
      : isSpeed && !!meta.name_optional;
    nameRow.hidden = !nameNeeded;
    if (nameNeeded) {
      nameLabel.textContent = t(
        meta.name_label === "Module"
          ? "nameModule"
          : meta.name_label === "Image"
            ? "nameImage"
            : meta.name_label === "Crate"
              ? "nameCrate"
              : "namePackage",
      );
      nameInput.required = isVersion && !!meta.name_required;
      nameInput.placeholder =
        state.tech === "docker"
          ? "library/nginx"
          : state.tech === "go"
            ? "github.com/gin-gonic/gin"
            : state.tech === "pypi"
              ? "requests"
              : state.tech === "ubuntu" || state.tech === "debian"
                ? "curl"
                : "react";
      const versionCol = $("version-col");
      if (versionCol) versionCol.hidden = !isVersion;
    }

    $("fields-speed").hidden = !isSpeed;

    if (meta.default_mirror) {
      mirrorInput.placeholder = meta.default_mirror;
    }
    suggestionBox.innerHTML = "";
    (meta.suggestions || []).forEach((url) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "suggestion-chip";
      b.textContent = url.replace(/^https?:\/\//, "");
      b.title = url;
      b.addEventListener("click", () => {
        mirrorInput.value = url;
        updateCliHint();
        mirrorInput.focus();
      });
      suggestionBox.appendChild(b);
    });

    if (idleTarget && state.tech) {
      const modeLabel = state.type === "version" ? "package" : state.type;
      idleTarget.textContent = state.tech + " · " + modeLabel;
    }

    updateCliHint();
  }

  function selectTech(tech) {
    state.tech = tech;
    document.querySelectorAll(".tech-chip").forEach((chip) => {
      const active = chip.getAttribute("data-tech") === tech;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    syncFields();
  }

  function selectType(type) {
    state.type = type;
    document.querySelectorAll(".type-chip").forEach((chip) => {
      const active = chip.getAttribute("data-type") === type;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    syncFields();
  }

  function buildBody() {
    const meta = META.techs[state.tech] || {};
    const apiType = state.type === "version" ? "package" : state.type;
    const body = {
      tech: state.tech,
      type: apiType,
      mirror: mirrorInput.value.trim(),
    };
    if (state.type === "version") {
      body.name = nameInput.value.trim();
      if (meta.apt) {
        body.release = releaseSelect.value;
        body.component = componentSelect.value;
        body.arch = archSelect.value;
      }
      if (versionInput.value.trim() !== "") {
        body.version = versionInput.value.trim();
      }
    } else if (state.type === "speed") {
      if (meta.name_optional && nameInput.value.trim() !== "") {
        body.name = nameInput.value.trim();
      }
      const to = parseInt(timeoutInput.value, 10);
      if (!Number.isNaN(to) && to > 0) body.timeout = to;
    }
    return body;
  }

  function validate(body) {
    const meta = META.techs[state.tech] || {};
    if (!body.mirror) return t("mirrorUrl");
    if (state.type === "version") {
      if (!meta.apt && !body.name) return t("errMissingName");
      if (
        meta.apt &&
        (!body.name || !body.release || !body.component || !body.arch)
      ) {
        return t("errAptParams");
      }
    }
    return null;
  }

  function setBusy(b) {
    state.busy = b;
    checkBtn.disabled = b;
    checkBtn.setAttribute("aria-busy", String(b));
    if (b) {
      if (idleBox) idleBox.hidden = true;
      resultCard.hidden = false;
      resultBody.innerHTML = "";
      historyBlock.hidden = true;
      resultPill.className = "status-pill checking";
      resultPill.textContent = t("checking");
      resultRegistry.textContent = state.tech || "";
    }
  }

  function pill(cls, key) {
    resultPill.className = "status-pill " + cls;
    resultPill.textContent = t(key);
  }

  function render(data) {
    resultCard.hidden = false;
    historyBlock.hidden = true;
    resultBody.innerHTML = "";
    resultRegistry.textContent = data.registry || "";

    if (data.check === "status") {
      const s = data.result || {};
      pill(s.success ? "up" : "down", s.success ? "online" : "offline");
      let html = "";
      if (s.detail) {
        if (s.detail.message) {
          html += detailRow(t("lblMessage"), s.detail.message);
        }
        if (s.detail.error) {
          html += detailRow(t("lblMessage"), s.detail.error);
        }
        if (s.detail.test_path) {
          html += detailRow(t("lblTestPath"), s.detail.test_path);
        }
        if (s.detail.working_path) {
          html += detailRow(t("lblWorkingPath"), s.detail.working_path);
        }
        if (Array.isArray(s.detail.tested_paths) && s.detail.tested_paths.length) {
          html += detailRow(t("lblTestedPaths"), s.detail.tested_paths.join(", "));
        }
        if (typeof s.detail.status_code === "number") {
          html += detailRow(t("lblStatusCode"), s.detail.status_code);
        }
      }
      resultBody.innerHTML = html || '<div class="empty-state">—</div>';
    } else if (data.check === "speed") {
      const sp = data.result || {};
      const rating = sp.speed_rating || "";
      pill(
        rating === "Slow" ? "down" : rating === "Average" ? "warn" : "up",
        ratingKey(rating) || "online",
      );
      let html2 =
        '<div class="big-figure">' +
        (typeof sp.speed_mbps === "number" ? sp.speed_mbps.toFixed(2) : "—") +
        "<small>MB/s</small></div>";
      if (typeof sp.duration_sec === "number") {
        html2 += detailRow(
          t("lblDuration"),
          sp.duration_sec.toFixed(2) + " " + t("lblSeconds"),
        );
      }
      const mb = bytesToMB(sp.bytes_downloaded);
      if (mb !== null) {
        html2 += detailRow(t("lblDownloaded"), mb + " " + t("lblMB"));
      }
      if (rating) {
        html2 += detailRow(t("checkType"), t(ratingKey(rating) || rating));
      }
      resultBody.innerHTML = html2;
    } else if (data.check === "package") {
      const live = data.live || {};
      pill(live.found ? "up" : "down", live.found ? "found" : "notFound");
      let html3 = "";
      if (live.version) {
        html3 += '<div class="big-figure">' + esc(live.version) + "</div>";
      }
      if (data.recorded_at) {
        html3 += detailRow(t("lblRecordedAt"), data.recorded_at);
      }
      resultBody.innerHTML = html3 || '<div class="empty-state">—</div>';

      const hist = (data.history || []).slice().reverse();
      historyBlock.hidden = false;
      if (hist.length) {
        historyList.innerHTML = hist
          .map(
            (h) =>
              '<div class="history-row"><span class="ver">' +
              esc(h.version) +
              '</span><span class="when">' +
              esc(h.first_seen_at || "") +
              "</span></div>",
          )
          .join("");
      } else {
        historyList.innerHTML =
          '<div class="empty-state">' + esc(t("noHistory")) + "</div>";
      }
    }
  }

  function executeCheck() {
    if (state.busy || !state.tech) return;
    const body = buildBody();
    const err = validate(body);
    if (err) {
      showError(err);
      return;
    }
    hideError();
    setBusy(true);

    fetch((window.MIRAVA_API_BASE || "") + "/api/v1/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((res) =>
        res
          .json()
          .then((data) => ({ ok: res.ok, data }))
          .catch(() => ({ ok: false, data: null })),
      )
      .then((r) => {
        setBusy(false);
        if (!r.ok) {
          const e = (r.data && r.data.error) || {};
          showError(
            (e.message || t("errHttp")) + (e.code ? " (" + e.code + ")" : ""),
          );
          return;
        }
        render(r.data);
      })
      .catch(() => {
        setBusy(false);
        showError(t("errNetwork"));
      });
  }

  function init() {
    document.querySelectorAll(".tech-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectTech(chip.getAttribute("data-tech"));
      });
    });
    document.querySelectorAll(".type-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        selectType(chip.getAttribute("data-type"));
      });
    });

    document.querySelectorAll(".preset-chip").forEach((preset) => {
      preset.addEventListener("click", () => {
        if (state.busy) return;
        const pTech = preset.getAttribute("data-preset-tech");
        const pType = preset.getAttribute("data-preset-type") || "version";
        const pMirror = preset.getAttribute("data-preset-mirror") || "";
        const pName = preset.getAttribute("data-preset-name") || "";
        if (pTech) selectTech(pTech);
        selectType(pType);
        mirrorInput.value = pMirror;
        nameInput.value = pName;
        versionInput.value = "";
        updateCliHint();
        executeCheck();
      });
    });

    $("check-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      executeCheck();
    });
    ["mirror-input", "name-input", "version-input", "timeout-input"].forEach(
      (id) => {
        $(id).addEventListener("input", updateCliHint);
      },
    );
    [releaseSelect, componentSelect, archSelect].forEach((sel) => {
      sel.addEventListener("change", updateCliHint);
    });
    $("cli-copy").addEventListener("click", () => {
      const cmd = cliCommand.textContent;
      if (cmd) copyText(cmd);
    });
    cliCommand.addEventListener("click", () => {
      const cmd = cliCommand.textContent;
      if (cmd) copyText(cmd);
    });
    $("copy-mirror").addEventListener("click", () => {
      const v = mirrorInput.value || mirrorInput.placeholder;
      if (v) copyText(v);
    });

    window.addEventListener("mirava-lang-change", (ev) => {
      const next = ev && ev.detail && ev.detail.lang;
      applyCheckerLang(next);
    });

    const first =
      document.querySelector('.tech-chip[data-tech="npm"]') ||
      document.querySelector(".tech-chip");
    if (first) selectTech(first.getAttribute("data-tech"));
    selectType("version");
    applyCheckerLang(getLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
