document.querySelectorAll(".mv-play").forEach((playButton) => {
  playButton.hidden = false;
  playButton.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${playButton.dataset.video}?autoplay=1`;
    frame.title = playButton.dataset.title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    playButton.parentElement.replaceChildren(frame);
    frame.focus();
  }, { once: true });
});
