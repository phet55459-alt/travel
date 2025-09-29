// AOS init
AOS.init({
  duration: 1000,
  once: true
});

// Vanilla Tilt for 3D floating effect
if (document.querySelectorAll("[data-tilt]")) {
  VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
  });
}
