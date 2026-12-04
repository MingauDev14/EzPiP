chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.url || tab.url.startsWith('chrome://')) return;

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const video = Array.from(document.querySelectorAll('video')).find(v => v.currentTime > 0 && !v.paused && !v.ended) || document.querySelector('video');
        
        if (!video) {
          alert('No video found!');
          return;
        }

        video.disablePictureInPicture = false;

        if (document.pictureInPictureElement) {
          document.exitPictureInPicture();
        } else {
          video.requestPictureInPicture().catch((err) => {
            console.log("Retrying PiP with interaction handshake...");
            video.play().then(() => {
              video.requestPictureInPicture();
            });
          });
        }
      }
    });
  } catch (err) {
    console.error("Script injection failed: ", err);
  }
});