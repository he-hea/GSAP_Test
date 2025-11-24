document.addEventListener("DOMContentLoaded", (event) => {
  // SplitText로 한 글자씩 나누고
  const myText = new SplitText(".text", { type: "chars" });
  const chars = myText.chars;

  // 마우스 오버 시 흩어지게
  chars.forEach((char) => {
    char.addEventListener("mouseenter", () => {
      gsap.to(char, {
        x: gsap.utils.random(-50, 50),
        y: gsap.utils.random(-50, 50),
        rotation: gsap.utils.random(-20, 20),
        duration: 0.5,
        ease: "power2.out",
      });
    });
  });
});
