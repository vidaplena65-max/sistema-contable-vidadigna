const config = {
  streamUrl: "https://zeno.fm/",
  social: {
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/@YouTube",
    tiktok: "https://www.tiktok.com/@tiktok"
  },
  embeds: {
    youtubeVideoId: "dQw4w9WgXcQ",
    tiktokProfile: "https://www.tiktok.com/@tiktok"
  },
  schedule: [
    { hour: "06:00", show: "Noticiero Amanecer", host: "Laura Díaz", live: true },
    { hour: "10:00", show: "Economía al Día", host: "Carlos Mena", live: false },
    { hour: "14:00", show: "Voces de la Comunidad", host: "Sonia Pardo", live: false },
    { hour: "18:00", show: "Resumen NotiDipurdu", host: "Equipo Central", live: false }
  ]
};

function applyLinks() {
  document.getElementById("btnStream").href = config.streamUrl;

  const facebookLink = document.getElementById("facebookLink");
  const youtubeLink = document.getElementById("youtubeLink");
  const tiktokLink = document.getElementById("tiktokLink");

  facebookLink.href = config.social.facebook;
  youtubeLink.href = config.social.youtube;
  tiktokLink.href = config.social.tiktok;

  const youtubeEmbed = document.getElementById("youtubeEmbed");
  youtubeEmbed.src = `https://www.youtube.com/embed/${config.embeds.youtubeVideoId}`;

  const tiktokEmbed = document.getElementById("tiktokEmbed");
  tiktokEmbed.src = config.embeds.tiktokProfile;
}

function renderSchedule() {
  const tableBody = document.getElementById("scheduleBody");
  tableBody.innerHTML = config.schedule
    .map(
      ({ hour, show, host, live }) => `
      <tr>
        <td>${hour}</td>
        <td>${show}</td>
        <td>${host}</td>
        <td>
          <span class="badge ${live ? "live" : "offline"}">
            ${live ? "En vivo" : "Programado"}
          </span>
        </td>
      </tr>
    `
    )
    .join("");
}

function setupCopyButton() {
  const copyButton = document.getElementById("btnCopy");

  copyButton.addEventListener("click", async () => {
    const payload = [
      `Facebook: ${config.social.facebook}`,
      `YouTube: ${config.social.youtube}`,
      `TikTok: ${config.social.tiktok}`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(payload);
      copyButton.textContent = "Enlaces copiados ✅";
    } catch {
      copyButton.textContent = "Copia manual requerida";
    }

    setTimeout(() => {
      copyButton.textContent = "Copiar enlaces sociales";
    }, 1800);
  });
}

applyLinks();
renderSchedule();
setupCopyButton();
