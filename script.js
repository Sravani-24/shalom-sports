function card(title, text) {
  return `<article class="card"><h3>${title}</h3><p>${text}</p></article>`;
}

function render(data) {
  const app = document.getElementById("app");
  const phoneHref = `tel:${data.phone}`;
  const waMessage = encodeURIComponent("Hi Shalom Sports, I am interested in your products.");
  const waHref = `https://wa.me/91${data.phone}?text=${waMessage}`;
  const tickerText = "EXPERT GUIDANCE ✦ FAIR PRICING ✦ QUALITY PRODUCTS ✦ LOCAL & TRUSTED ✦ TRAINER-RUN ✦ SECUNDERABAD ✦ ";

  app.innerHTML = `
    <section class="hero">
      <div class="container">
        <p class="eyebrow">${data.locationLine}</p>
        <h1>${data.heroTitle}</h1>
        <p>${data.heroSubtitle}</p>
        <div class="cta-row">
          <a class="btn" href="${phoneHref}">Call Now</a>
          <a class="btn secondary" href="${waHref}" target="_blank" rel="noreferrer">Ask a Trainer</a>
        </div>
        <div class="stats">
          ${data.heroStats.map((s) => `<div class="stat"><b>${s.value}</b><span>${s.label}</span></div>`).join("")}
        </div>
      </div>
    </section>

    <section class="about">
      <div class="container">
        <p class="eyebrow">About ${data.brand}</p>
        <h2 class="section-title">${data.aboutTitle}</h2>
        <p class="section-copy">${data.aboutCopy}</p>
        <div class="grid-4">
          ${data.aboutPoints.map((p) => card(p.title, p.text)).join("")}
        </div>
      </div>
    </section>

    <section>
      <div class="container">
        <p class="eyebrow">What We Stock</p>
        <h2 class="section-title">Categories built for performance.</h2>
        <div class="grid-4">
          ${data.categories.map((c) => card(c.title, c.subtitle)).join("")}
        </div>
      </div>
    </section>

    <div class="ticker"><div class="ticker-track">${tickerText.repeat(4)}</div></div>

    <section class="trust">
      <div class="container">
        <p class="eyebrow">Why Athletes Trust Us</p>
        <h2 class="section-title">Four reasons. Zero excuses.</h2>
        <div class="grid-4">
          ${data.trustPoints.map((t, i) => card(`0${i + 1}`, t)).join("")}
        </div>
      </div>
    </section>

    <section class="reviews">
      <div class="container">
        <p class="eyebrow">Word on the street</p>
        <h2 class="section-title">Real reviews. Real athletes.</h2>
        <div class="grid-4">
          ${data.reviews.map((r) => `<article class="card review"><p>${r.text}</p><strong>${r.name}</strong><small>Google Reviewer</small></article>`).join("")}
        </div>
      </div>
    </section>

    <section class="contact">
      <div class="container">
        <p class="eyebrow">Find Us · Contact</p>
        <h2 class="section-title">Drop by. Or ring us up.</h2>
        <div class="contact-grid">
          ${card("Store Address", data.address)}
          ${card("Business Hours", data.hours.join("<br>"))}
          ${card("Call", `<a class="btn" href="${phoneHref}">${data.phone}</a>`)}
        </div>
      </div>
    </section>

    <footer>
      <div class="container">${data.brand} · Secunderabad</div>
    </footer>
  `;
}

async function bootstrap() {
  try {
    const response = await fetch("./content.json", { cache: "no-store" });
    const data = await response.json();
    render(data);
  } catch (error) {
    document.getElementById("app").innerHTML = "<p style='padding:2rem'>Could not load site content.</p>";
    console.error(error);
  }
}

bootstrap();
