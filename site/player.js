const canvas = document.querySelector("#unity-canvas");
const screen = document.querySelector("#screen");
const loading = document.querySelector("#loading");
const loadingMessage = document.querySelector("#loading-message");
const progressBar = document.querySelector("#loading-progress");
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
  retry.hidden = false;
  loadingMessage.textContent = "游戏加载失败，请重新加载。";
  console.error(error);
}

const loader = document.createElement("script");
loader.src = "Build/WebGL.loader.js";
loader.addEventListener("error", loadingFailed);
loader.addEventListener("load", async () => {
  try {
    await createUnityInstance(canvas, {
      dataUrl: "Build/WebGL.data.unityweb",
      frameworkUrl: "Build/WebGL.framework.js.unityweb",
      codeUrl: "Build/WebGL.wasm.unityweb",
      streamingAssetsUrl: "StreamingAssets",
      companyName: "Capybara Action",
      productName: "Capybara Action",
      productVersion: "0.1.0",
      devicePixelRatio: Math.min(window.devicePixelRatio, 1.5),
    }, fraction => {
      progressBar.value = fraction;
    });
    loading.hidden = true;
    fullscreen.disabled = !screen.requestFullscreen;
    canvas.focus({ preventScroll: true });
  } catch (error) {
    loadingFailed(error);
  }
});
document.body.append(loader);
