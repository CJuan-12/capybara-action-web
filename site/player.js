const canvas = document.querySelector("#unity-canvas");
const screen = document.querySelector("#screen");
const loading = document.querySelector("#loading");
const loadingMessage = document.querySelector("#loading-message");
const progressBar = document.querySelector("#loading-progress");
const loadingPercent = document.querySelector("#loading-percent");
const retry = document.querySelector("#retry");
const fullscreen = document.querySelector("#fullscreen");

retry.addEventListener("click", () => location.reload());
fullscreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await screen.requestFullscreen();
  } catch {
    fullscreen.textContent = "全屏不可用";
  }
});
document.addEventListener("fullscreenchange", () => {
  fullscreen.textContent = document.fullscreenElement ? "退出全屏" : "全屏";
});
canvas.addEventListener("pointerdown", () => canvas.focus());

function loadingFailed(error) {
  progressBar.hidden = true;
  loadingPercent.hidden = true;
  retry.hidden = false;
  loadingMessage.textContent = "游戏加载失败，请重新加载。";
  console.error(error);
}

function showProgress(fraction) {
  progressBar.value = fraction;
  const percent = Math.floor(progressBar.value * 100) + "%";
  if (loadingPercent.textContent !== percent) loadingPercent.textContent = percent;
}

const gameVersion = "0.1.1";
const buildUrl = name => "Build/" + name + "?v=" + gameVersion;
const loader = document.createElement("script");
loader.src = buildUrl("WebGL.loader.js");
loader.addEventListener("error", loadingFailed);
loader.addEventListener("load", async () => {
  try {
    await createUnityInstance(canvas, {
      dataUrl: buildUrl("WebGL.data.unityweb"),
      frameworkUrl: buildUrl("WebGL.framework.js.unityweb"),
      codeUrl: buildUrl("WebGL.wasm.unityweb"),
      streamingAssetsUrl: "StreamingAssets",
      companyName: "Capybara Action",
      productName: "Capybara Action",
      productVersion: gameVersion,
      devicePixelRatio: Math.min(window.devicePixelRatio, 1.5),
    }, showProgress);
    loading.classList.add("is-ready");
    canvas.tabIndex = 0;
    fullscreen.disabled = !screen.requestFullscreen;
    canvas.focus({ preventScroll: true });
  } catch (error) {
    loadingFailed(error);
  }
});
document.body.append(loader);
