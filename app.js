"use strict";
{
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const form = $("formulaire");
  const FUSEAU = "Africa/Algiers";
  let lang = "fr";

  const TEXTES = {
    fr: {
      ouvert: (h) => `Ouvert, jusqu'à ${h}`, ferme: "Fermé en ce moment", jourFerme: "Fermé",
      nom: "Indiquez votre nom.", tel: "Indiquez un numéro valide, par exemple 0550 12 34 56.",
      voiture: "Indiquez votre voiture.", date: "Choisissez un jour.", heure: "Choisissez une heure.",
      message: "Écrivez votre question.",
      whatsapp: "WhatsApp s'est ouvert avec votre message : appuyez sur Envoyer pour nous le transmettre.",
      sms: "Vos SMS s'ouvrent avec le message : appuyez sur Envoyer pour nous le transmettre.",
      envoi: "Envoi en cours…", merci: "Votre demande est envoyée. Nous vous rappelons au numéro indiqué.",
      echec: "L'email n'est pas parti. Envoyez votre demande par WhatsApp ou appelez-nous.",
      types: { rdv: "Demande de rendez-vous", piece: "Demande de pièce", message: "Question" },
      l: { nom: "Nom", tel: "Téléphone", voiture: "Voiture", service: "Service ou pièce", quand: "Souhaité le", reference: "Référence", message: "Message" },
      a: "à",
    },
    ar: {
      ouvert: (h) => `مفتوح الآن، إلى غاية ${h}`, ferme: "مغلق حاليًا", jourFerme: "مغلق",
      nom: "أدخل اسمك.", tel: "أدخل رقمًا صحيحًا، مثل 0550 12 34 56.",
      voiture: "أدخل نوع سيارتك.", date: "اختر اليوم.", heure: "اختر الساعة.", message: "اكتب سؤالك.",
      whatsapp: "تم فتح واتساب مع رسالتك: اضغط على إرسال لتصلنا.",
      sms: "تم فتح الرسائل القصيرة مع النص: اضغط على إرسال لتصلنا.",
      envoi: "جارٍ الإرسال…", merci: "تم إرسال طلبك. سنتصل بك على الرقم المذكور.",
      echec: "لم يتم إرسال البريد. أرسل طلبك عبر واتساب أو اتصل بنا.",
      types: { rdv: "طلب موعد", piece: "طلب قطعة", message: "سؤال" },
      l: { nom: "الاسم", tel: "الهاتف", voiture: "السيارة", service: "الخدمة أو القطعة", quand: "الموعد المطلوب", reference: "المرجع", message: "الرسالة" },
      a: "على",
    },
  };
  const T = () => TEXTES[lang];
  const minutes = (h) => { const [a, b] = h.split(":").map(Number); return a * 60 + b; };
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

  // Date et heure au magasin, quel que soit le fuseau du visiteur.
  function maintenant() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: FUSEAU, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
  }
  const versDate = (iso) => new Date(`${iso}T12:00:00Z`);
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const horaireDu = (iso) => (S.datesFermees.includes(iso) ? null : S.horaires[JOURS[versDate(iso).getUTCDay()]]);
  const locale = () => (lang === "ar" ? "ar-DZ-u-nu-latn" : "fr-FR");
  const nomDate = (iso) => new Intl.DateTimeFormat(locale(), { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(versDate(iso));

  function creneaux(iso) {
    const n = maintenant(), liste = [], h = horaireDu(iso);
    if (!h) return liste;
    for (let m = minutes(h[0]); m <= minutes(h[1]) - 30; m += 30)
      if (iso !== n.date || m > n.min + 30) liste.push(hhmm(m));
    return liste;
  }

  function remplir(select, options, garder) {
    select.replaceChildren(...options.map(([v, texte]) => new Option(texte, v)));
    if (options.some(([v]) => v === garder)) select.value = garder;
  }
  function majDates() {
    const jours = [], d = versDate(maintenant().date);
    for (let i = 0; i < 30; i++, d.setUTCDate(d.getUTCDate() + 1)) {
      const iso = d.toISOString().slice(0, 10);
      if (creneaux(iso).length) jours.push([iso, nomDate(iso)]);
    }
    remplir($("date"), jours, $("date").value);
    majHeures();
  }
  function majHeures() { remplir($("heure"), creneaux($("date").value).map((h) => [h, h]), $("heure").value); }

  function majHoraires() {
    const n = maintenant(), auj = versDate(n.date).getUTCDay();
    $("horaires").replaceChildren(...[6, 0, 1, 2, 3, 4, 5].map((j) => {
      const tr = document.createElement("tr"), th = document.createElement("th"), td = document.createElement("td"), b = document.createElement("bdi");
      th.scope = "row";
      // Le 3 janvier 2027 est un dimanche.
      th.textContent = new Intl.DateTimeFormat(locale(), { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2027, 0, 3 + j)));
      const h = S.horaires[JOURS[j]];
      b.textContent = h ? `${h[0]} – ${h[1]}` : T().jourFerme;
      if (h) b.dir = "ltr";
      td.append(b); tr.append(th, td);
      if (j === auj) tr.className = "jour";
      return tr;
    }));
    const h = horaireDu(n.date), ouvert = !!h && n.min >= minutes(h[0]) && n.min < minutes(h[1]);
    $("etat").textContent = ouvert ? T().ouvert(h[1]) : T().ferme;
    $("etat").classList.toggle("ouvert", ouvert);
    $("etat").hidden = false;
  }

  // Le français est écrit dans index.html, l'arabe dans les attributs data-ar.
  const traduits = [...document.querySelectorAll("[data-ar]")].map((el) => ({ el, fr: el.innerHTML, ar: el.dataset.ar }));
  function changerLangue(l) {
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    for (const t of traduits) t.el.innerHTML = t[l];
    $("langue").textContent = l === "ar" ? "Français" : "العربية";
    $("langue").lang = l === "ar" ? "fr" : "ar";
    try { localStorage.setItem("langue", l); } catch { /* navigation privée */ }
    form.querySelectorAll("[aria-invalid]").forEach(effacerErreur);
    $("retour").hidden = true;
    majDates(); majHoraires();
  }

  const type = () => form.elements.type.value;
  function choisirType(t) {
    form.elements.type.value = t;
    document.querySelectorAll("[data-pour]").forEach((el) => { el.hidden = !el.dataset.pour.split(" ").includes(t); });
    $("facultatif").hidden = t === "message";
    form.querySelectorAll("[aria-invalid]").forEach(effacerErreur);
    $("retour").hidden = true;
  }

  function effacerErreur(champ) {
    champ.removeAttribute("aria-invalid"); champ.removeAttribute("aria-describedby");
    $(`err-${champ.id}`)?.remove();
  }
  function valider() {
    let premier;
    for (const id of ["nom", "tel", "voiture", "date", "heure", "message"]) {
      const champ = $(id);
      effacerErreur(champ);
      if (champ.closest("[hidden]") || (id === "message" && type() !== "message")) continue;
      const v = champ.value.trim();
      const chiffres = v.replace(/[\s.\-()]/g, "");
      const bon = id === "tel" ? /^(0|\+|00)\d{8,14}$/.test(chiffres) : v !== "";
      if (bon) continue;
      const p = document.createElement("p");
      p.className = "erreur"; p.id = `err-${id}`; p.textContent = T()[id];
      champ.after(p);
      champ.setAttribute("aria-invalid", "true"); champ.setAttribute("aria-describedby", p.id);
      premier ??= champ;
    }
    premier?.focus();
    return !premier;
  }

  function lignes() {
    const t = type(), l = T().l, v = (id) => $(id).value.trim(), r = [[l.nom, v("nom")], [l.tel, v("tel")]];
    if (t !== "message") {
      r.push([l.voiture, v("voiture")]);
      if (v("service")) r.push([l.service, $("service").selectedOptions[0].textContent]);
    }
    if (t === "rdv") r.push([l.quand, `${nomDate(v("date"))} ${T().a} ${v("heure")}`]);
    if (t === "piece" && v("reference")) r.push([l.reference, v("reference")]);
    if (v("message")) r.push([l.message, v("message")]);
    return r;
  }
  const texte = (gras) => [gras ? `*${T().types[type()]}*` : T().types[type()], ...lignes().map(([k, v]) => `${k} : ${v}`)].join("\n");
  function dire(message, mal) {
    const r = $("retour");
    r.textContent = message; r.classList.toggle("mal", !!mal); r.hidden = false;
  }

  const principal = S.telephones[0];
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!valider()) return;
    const url = `https://wa.me/${principal.numero}?text=${encodeURIComponent(texte(true))}`;
    const fenetre = window.open(url, "_blank");
    if (fenetre) fenetre.opener = null; else location.href = url;
    dire(T().whatsapp);
  });
  $("par-sms").addEventListener("click", () => {
    if (!valider()) return;
    location.href = `sms:+${principal.numero}?&body=${encodeURIComponent(texte(false))}`;
    dire(T().sms);
  });
  $("par-email").hidden = !S.email;
  $("par-email").addEventListener("click", async (e) => {
    if (!valider() || $("site_web").value) return;
    const bouton = e.currentTarget;
    bouton.disabled = true; dire(T().envoi);
    try {
      const rep = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(S.email)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `${T().types[type()]} : ${$("nom").value.trim()}`, _template: "table", ...Object.fromEntries(lignes()) }),
      });
      const corps = await rep.json();
      if (!rep.ok || String(corps.success) !== "true") throw new Error(corps.message);
      dire(T().merci);
    } catch (err) {
      console.error("Envoi email :", err);
      dire(T().echec, true);
    } finally { bouton.disabled = false; }
  });

  $("numeros").replaceChildren(...S.telephones.map((t) => {
    const li = document.createElement("li"), a = document.createElement("a"), nom = document.createElement("span");
    a.href = `tel:+${t.numero}`; a.dir = "ltr"; a.textContent = t.affichage; nom.textContent = t.nom;
    li.append(nom, a);
    return li;
  }));
  $("appeler").href = `tel:+${principal.numero}`;
  $("wa").href = `https://wa.me/${principal.numero}`;

  form.addEventListener("change", (e) => { if (e.target.name === "type") choisirType(type()); });
  form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid")) effacerErreur(e.target); });
  $("date").addEventListener("change", majHeures);
  $("langue").addEventListener("click", () => changerLangue(lang === "fr" ? "ar" : "fr"));
  document.querySelectorAll("a[data-type]").forEach((a) => a.addEventListener("click", () => choisirType(a.dataset.type)));
  document.querySelectorAll("[data-service]").forEach((b) => b.addEventListener("click", () => {
    if (type() === "message") choisirType("rdv");
    $("service").value = b.dataset.service;
    $("demande").scrollIntoView();
    $("nom").focus({ preventScroll: true });
  }));

  let memoire;
  try { memoire = localStorage.getItem("langue"); } catch { /* navigation privée */ }
  const voulue = new URLSearchParams(location.search).get("lang") || memoire;
  choisirType("rdv");
  changerLangue(voulue === "ar" ? "ar" : "fr");
  setInterval(majHoraires, 60000);
}
