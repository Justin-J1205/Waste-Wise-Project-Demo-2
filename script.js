function showPage(pageId, link) {
  // Hide all pages
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("visible");
  });

  // Show selected page
  document.getElementById(pageId).classList.add("visible");

  // Update active link underline
  document.querySelectorAll("nav a").forEach(a => a.classList.remove("active"));
  link.classList.add("active");
}