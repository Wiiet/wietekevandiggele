// Alle gegevens die op meerdere pagina's terugkomen staan hier.
// Pas je cijfers, prijzen of links aan? Dan hoeft dat alleen hier.
export default {
  url: "https://www.wietekevandiggele.nl",
  name: "Wieteke van Diggele",
  persona: "Wiet",
  email: "vuur@wietekevandiggele.nl",
  kvk: "76209482",
  btw: "NL003067228B57",
  since: 2019,
  // Jaartal voor de © in de footer. Wordt bij elke publicatie vanzelf het huidige jaar (Nederlandse tijd).
  year: new Date().toLocaleString("nl-NL", { year: "numeric", timeZone: "Europe/Amsterdam" }),

  // Cijfers voor merken. Werk ze bij en zet de peildatum erbij.
  stats: {
    followers: "18.200+", // afgerond naar beneden, zodat het blijft kloppen terwijl Wiet groeit
    followersPrefix: "", // klein woordje vóór het volgersaantal, zoals "bijna"; leeg laten ("") als het niet nodig is
    views30d: "2,9 mln",
    storyViews: "4.000+",
    jarenOndernemer: "7",
    asOf: "januari 2027",
  },

  prices: {
    aanslingercall: "€150",
    va: "€80",
    matchmaking: "€399",
  },

  links: {
    aanslingercall: "https://wietekevandiggele.kennis.shop/pay/aanslingercall",
    aanslingercallXXL: "https://wietekevandiggele.kennis.shop/pay/aanslingercall-xxl",
    vaKennismaking: "https://calendly.com/wietekevandiggele/wiet-als-va-kennismaking",
    matchmakingForm: "https://forms.gle/reES8eCsu8rb3NNd6",
    dipTest: "https://forms.gle/FLyaXEQy8gXZob886",
    wintersporten: "https://www.wintersporten.nl/",
    vergelijker: "https://vergelijker.nl/",
    leerzameScreensavers: "https://www.youtube.com/@LeerzameScreensavers",
    newsletter: "https://wietekevandiggele.activehosted.com/f/10",
    // Wiets vaste Zoom-room (de pagina /zoom/ linkt hierheen)
    zoom: "https://us06web.zoom.us/j/7637392161",
    zoomId: "763 739 2161",
  },

  socials: {
    instagram: "https://www.instagram.com/wietekevandiggele/",
    instagramHandle: "@wietekevandiggele",
    linkedin: "https://www.linkedin.com/in/wietekevandiggele/",
    facebook: "https://www.facebook.com/wietekevdiggele",
    tiktok: "https://www.tiktok.com/@wietvindterwatvan",
    tiktokHandle: "@wietvindterwatvan",
  },

  // Live Instagram-feed: vul hier de URL van je JSON-feed in (bijv. van Behold.so).
  // Leeg = de site toont een nette 'Volg mij'-blok in plaats van de feed.
  instagramFeedUrl: "",

  // Contactformulier: vul hier een Web3Forms access key in om het formulier aan te zetten.
  // Leeg = de contactpagina toont alleen mail, agenda en DM.
  web3formsKey: "",
};
