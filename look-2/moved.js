// Sends an old look-2 address to the same page of the shop, and keeps the part after # so links to a section still work.
location.replace(document.currentScript.dataset.to + location.search + location.hash)
