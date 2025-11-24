document.addEventListener("DOMContentLoaded", (event) => {
  Draggable.create(".item", {
    type: "x,y",
    bounds: document.querySelector(".content"),
    inertia: true,
    snap: {
      x: gsap.utils.snap(10),
      y: gsap.utils.snap(10),
    },
  });
});
