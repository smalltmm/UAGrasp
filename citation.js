const copyBibtex = document.getElementById("copy-bibtex");
const bibtex = document.getElementById("bibtex");
const citationStatus = document.getElementById("citation-status");

if (navigator.clipboard?.writeText) {
  copyBibtex.hidden = false;
  copyBibtex.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bibtex.textContent.trim());
      citationStatus.textContent = "Copied to clipboard.";
    } catch {
      citationStatus.textContent = "Select and copy the BibTeX above.";
    }
  });
}
