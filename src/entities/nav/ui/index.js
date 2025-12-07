export function Nav() {
  const nav = document.getElementById("nav");
  const navOpenBtn = document.querySelector(".header__burger");

  navOpenBtn.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    navOpenBtn.classList.toggle("is-active");
  });

  return;
}