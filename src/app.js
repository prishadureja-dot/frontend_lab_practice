function versionText(version) {
  return "Backend version: " + version;
}

if (typeof module !== "undefined") {
  module.exports = { versionText };
} else {
  fetch("/api/version")
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("version").textContent = versionText(data.version);
    });
}
