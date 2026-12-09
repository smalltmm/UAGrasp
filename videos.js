const videos = document.querySelectorAll(".clips video");

videos.forEach((video) => {
  const figure = video.closest("figure");
  const scene = figure.querySelector("figcaption span").textContent.trim();
  const frame = document.createElement("div");
  const overlay = document.createElement("div");

  frame.className = "video-frame";
  overlay.className = "video-overlay";
  overlay.textContent = `Scene: ${scene}\nSpeed: 1x`;
  overlay.setAttribute("aria-hidden", "true");

  video.before(frame);
  frame.append(video, overlay);
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;

      if (entry.isIntersecting) {
        video.muted = true;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.35 });

  videos.forEach((video) => observer.observe(video));
}
