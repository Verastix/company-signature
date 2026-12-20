"use strict";
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const links = [
  ["profile", "Team profile"],
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["website", "Personal website / portfolio"],
  ["behance", "Behance"],
  ["dribbble", "Dribbble"],
  ["scholar", "Google Scholar / ORCID"],
  ["other", "Other professional link"],
];
function profileURL(id = "profile") {
  const raw = $(id).value.trim();
  if (!raw) return "";
  try {
    const u = new URL(raw);
    return u.protocol === "https:" ? u.href : "";
  } catch {
    return "";
  }
}
function signature() {
  const name = esc($("name").value.trim() || "Your Name"),
    role = esc($("role").value.trim() || "Your Designation");
  const optional = links
    .map(([id, label]) => [profileURL(id), label])
    .filter(([u]) => u)
    .map(
      ([u, label]) =>
        `<a href="${esc(u)}" style="color:#104570;text-decoration:none;">${esc(label)}</a>`,
    );
  const email = $("email").value.trim(),
    phone = $("phone").value.trim();
  if (email)
    optional.push(
      `<a href="mailto:${esc(email)}" style="color:#104570;">${esc(email)}</a>`,
    );
  if (phone) optional.push(`<span>${esc(phone)}</span>`);
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="font-family:Arial,sans-serif;border-collapse:collapse;color:#142b43;background-color:#ffffff;"><tr><td valign="middle" style="padding:12px 20px 12px 0;border-right:2px solid #104570;"><img src="https://www.verastix.com/verastix_logo.png" width="190" alt="Verastix – Innovate Adopt Lead" style="display:block;width:190px;height:auto;border:0;"></td><td valign="middle" style="padding:4px 0 4px 20px;"><div style="font-size:21px;font-weight:bold;line-height:1.3;color:#142b43;">${name}</div><div style="font-size:14px;font-weight:bold;color:#104570;line-height:1.5;">${role}</div><div style="font-size:14px;color:#526174;line-height:1.5;">Verastix Technologies</div><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td style="padding-top:10px;border-bottom:1px solid #e0e3e7;font-size:1px;line-height:1px;">&nbsp;</td></tr></table><div style="padding-top:10px;font-size:13px;line-height:1.5;"><a href="https://www.verastix.com" style="color:#104570;text-decoration:none;">www.verastix.com</a>${optional.length ? `<div style="padding-top:4px;">${optional.join(" &nbsp;|&nbsp; ")}</div>` : ""}</div><div style="font-size:11px;letter-spacing:1px;color:#778398;padding-top:7px;">INNOVATE · ADOPT · LEAD</div></td></tr></table>`;
}
function render() {
  $("preview").innerHTML = signature();
  for (const [id] of links)
    $(id).setCustomValidity(
      $(id).value.trim() && !profileURL(id) ? "Enter a valid HTTPS URL." : "",
    );
  $("status").textContent = "";
}
for (const id of ["name", "role", "email", "phone", ...links.map(([id]) => id)])
  $(id).addEventListener("input", render);
function valid() {
  if (!$("name").value.trim() || !$("role").value.trim()) {
    $("status").textContent = "Enter your name and designation.";
    return false;
  }
  return [...links.map(([id]) => id), "email"].every((id) =>
    $(id).reportValidity(),
  );
}
$("copy").onclick = async () => {
  if (!valid()) return;
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([signature()], { type: "text/html" }),
        "text/plain": new Blob([$("preview").innerText], {
          type: "text/plain",
        }),
      }),
    ]);
    $("status").textContent =
      "Formatted signature copied. Paste into your email settings.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("preview"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $("status").textContent =
      "Preview selected. Press Ctrl+C or Command+C to copy it.";
  }
};
$("html").onclick = async () => {
  if (!valid()) return;
  try {
    await navigator.clipboard.writeText(signature());
    $("status").textContent = "HTML copied.";
  } catch {
    $("status").textContent =
      "HTML copying requires clipboard access on HTTPS or localhost.";
  }
};
render();
