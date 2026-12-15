/** Vaste gegevens die op meerdere plekken terugkomen. */
export const site = {
  email: "mike@acecreativeagency.nl",
  whatsapp: "https://wa.me/31629212150",
  instagram: "https://instagram.com/Ace.Creative.Agency",
  instagramHandle: "@Ace.Creative.Agency",
  youtube: "https://www.youtube.com/@Ace_Creative_Agency",
  plaats: "Roosendaal, Noord-Brabant",
};

export const navLinks = [
  { href: "/", label: "Home", beeld: "/web/sdb-mik08213.jpg" },
  { href: "/portfolio", label: "Werk", beeld: "/raoul-thumbnail.jpg" },
  { href: "/about", label: "Over", beeld: "/mike-bogers-team.jpg" },
  { href: "/contact", label: "Contact", beeld: "/web/Gezin Shoot/MIK00421.jpeg" },
];

/** Namen voor de credits-wand, met link naar het project als dat er is. */
export const credits: { naam: string; id?: string }[] = [
  { naam: "Raoul", id: "raoul" },
  { naam: "ITV Studios", id: "itv-studios" },
  { naam: "BNNVARA", id: "landscape-series" },
  { naam: "NPO Radio 2" },
  { naam: "3FM" },
  { naam: "Love Island" },
  { naam: "Russo", id: "russo" },
  { naam: "Hanwe", id: "hanwe" },
  { naam: "Marco Spadaro", id: "marco-spadaro" },
  { naam: "VetFitMetFleur", id: "vetfitmetfleur" },
  { naam: "Demi van Thuil", id: "demi-van-thuil" },
  { naam: "SDB Coaching", id: "portrait-series" },
  { naam: "VI Coaching", id: "vi-coaching" },
  { naam: "FlevoNautica", id: "social-next-agency" },
  { naam: "Theorio", id: "social-next-agency" },
  { naam: "Am I Nuts", id: "social-next-agency" },
  { naam: "Social Next Agency", id: "social-next-agency" },
];

export type Review = { text: string; name: string; role: string };

export const reviews: Review[] = [
  {
    text: "Mike heeft al meerdere shoots voor ons gedaan en we zijn elke keer super tevreden. Hij werkt nauwkeurig, denkt mee en luistert echt naar wat je wilt. Dat maakt het samenwerken heel fijn. Echt een aanrader 😊",
    name: "Sabrina de Bruijn",
    role: "SDB Coaching",
  },
  {
    text: "Wij werken inmiddels al een aantal maanden samen met Mike, bij wie wij onze short-form video edits uit handen geven voor een aantal klanten. Als je iemand zoekt die snel kan schakelen, super flexibel en kwaliteitsgedreven is, dan ben je bij Mike zeker aan het juiste adres!",
    name: "Robbert Groot",
    role: "Social Next Agency",
  },
  {
    text: "Sinds een paar maanden werk ik met ACE samen en ik ben er heel tevreden over! Snelle communicatie, denkt goed mee en levert alles op tijd aan. Erg fijn!",
    name: "Fleur Hogenkamp",
    role: "VetFitMetFleur",
  },
  {
    text: "Tijdje geleden een gezinsshoot gedaan bij Mike. Er hing een super relaxte sfeer en hij hielp ons ook heel goed met poses etc. De foto's waren uiteindelijk zo ontzettend mooi geworden, dus zeker een aanrader!!",
    name: "Ashley Timmers",
    role: "Google Review",
  },
  {
    text: "Hele mooie professionele foto's laten maken door Mike tijdens het trainen. De foto's zijn erg gedetailleerd. Ik ben zeer tevreden over het eind resultaat.",
    name: "Dennis Elst",
    role: "Google Review",
  },
];

export type ReelSlide = {
  type: "tiktok" | "youtube" | "instagram" | "local";
  tiktokUrl?: string;
  youtubeId?: string;
  instagramUrl?: string;
  src?: string;
  poster?: string;
  label: string;
};

/** Short-form werk voor de reels-muur op de homepage. */
export const reelSlides: ReelSlide[] = [
  { type: "youtube", youtubeId: "xRICVIOfsfo", label: "Raoul" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7647505162797452576", poster: "/flevonautica/7647505162797452576.jpg", label: "FlevoNautica" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/C4N_T_ct1r6/", label: "Russo" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@theorio.app/video/7718005494622735649", poster: "/tiktok/7718005494622735649.jpg", label: "Theorio" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/DVGx89sDBm1/", label: "SDB Coaching" },
  { type: "local", src: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD1_V2.mp4", poster: "/vi-coaching-ad1-thumbnail.jpg", label: "VI Coaching" },
  { type: "youtube", youtubeId: "TJnhf092bL4", label: "Raoul" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7647846376432291104", poster: "/flevonautica/7647846376432291104.jpg", label: "FlevoNautica" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/C0ep7YzsR_d/", label: "Russo" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/DTXVAqdjLRf/", label: "SDB Coaching" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@aminuts.app/video/7696451622901222689", poster: "/tiktok/7696451622901222689.jpg", label: "Am I Nuts" },
  { type: "local", src: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD2_V2.mp4", poster: "/vi-coaching-ad2-thumbnail.jpg", label: "VI Coaching" },
  { type: "youtube", youtubeId: "ZUcQNLzgpso", label: "Raoul" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7650073900973378848", poster: "/flevonautica/7650073900973378848.jpg", label: "FlevoNautica" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/Cwhz8efsXOT/", label: "Russo" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@theorio.app/video/7708771676829306144", poster: "/tiktok/7708771676829306144.jpg", label: "Theorio" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/DP5yRypjL6e/", label: "SDB Coaching" },
  { type: "local", src: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD3_V2.mp4", poster: "/vi-coaching-ad3-thumbnail.jpg", label: "VI Coaching" },
  { type: "youtube", youtubeId: "eS3QtcZDdsw", label: "Raoul" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7653035915811523872", poster: "/flevonautica/7653035915811523872.jpg", label: "FlevoNautica" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/DYwesi9MMGu/", label: "SDB Coaching" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@aminuts.app/video/7712793288243432737", poster: "/tiktok/7712793288243432737.jpg", label: "Am I Nuts" },
  { type: "youtube", youtubeId: "bSVjcv0-zXY", label: "Raoul" },
  { type: "local", src: "/videos/vi-coaching/VICOACHING_SEPTEMBER_AD4_V2.mp4", poster: "/vi-coaching-ad4-thumbnail.jpg", label: "VI Coaching" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7652658822967774496", poster: "/flevonautica/7652658822967774496.jpg", label: "FlevoNautica" },
  { type: "instagram", instagramUrl: "https://www.instagram.com/reel/DWOXj97sLyn/", label: "SDB Coaching" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@theorio.app/video/7719161719339109671", poster: "/tiktok/7719161719339109671.jpg", label: "Theorio" },
  { type: "tiktok", tiktokUrl: "https://www.tiktok.com/@flevonautica/video/7651922264752934177", poster: "/flevonautica/7651922264752934177.jpg", label: "FlevoNautica" },
];
