// Without JavaScript the papers are simply shown already filed.
const papers = document.getElementById("papers");
const button = document.getElementById("file");
[...papers.children].forEach((slip, i) => { slip.style.viewTransitionName = "slip-" + i; });

function show(loose) {
  papers.classList.toggle("loose", loose);
  button.textContent = loose ? "File these papers" : "Scatter them again";
}
show(true);
button.hidden = false;
button.addEventListener("click", () => {
  const next = !papers.classList.contains("loose");
  if (document.startViewTransition) document.startViewTransition(() => show(next));
  else show(next);
});
