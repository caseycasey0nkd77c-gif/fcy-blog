const yearElement = document.querySelector("#year");
const updatedElement = document.querySelector("#last-updated");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (updatedElement) {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  updatedElement.textContent = formatter.format(new Date());
}
