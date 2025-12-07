export function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.remove("is-open");
}

export function Sidebar() {
  const sidebar = document.getElementById("sidebar");
  const sidebarOpenBtn = document.querySelector(".dashboard__siderbar-btn");
  const sidebarCloseBtn = document.querySelector(".sidebar__cross");

  sidebarCloseBtn.addEventListener("click", () => {
    closeSidebar();
  });

  sidebarOpenBtn.addEventListener("click", () => {
    sidebar.classList.add("is-open");
  });

  return;
}