/**
 * ============================================================
 * DONNÉES DU MARIAGE
 * ------------------------------------------------------------
 * Ce fichier centralise toutes les informations spécifiques
 * au couple. Pour personnaliser le site pour un autre client,
 * il suffit de modifier les valeurs ci-dessous — aucun
 * composant n'a besoin d'être touché.
 * ============================================================
 */

export const wedding = {
  couple: {
    bride: {
      firstName: "Victoria",
      lastName: "Mbuyi",
    },
    groom: {
      firstName: "Jordan",
      lastName: "Ilunga",
    },

    // Utilisé pour le monogramme (écran de chargement, footer…)
    monogram: "V & J",
  },


  // Grande image de couverture du mariage
  // À placer dans : public/images/cover.jpg
  coverImage: "/images/cover.png",


  event: {
    // Date ISO utilisée par le compte à rebours
    isoDate: "2027-08-15T14:00:00+02:00",
    displayDate: "15 Août 2027",
    dayLabel: "Dimanche",

    city: "Kinshasa",
    country: "République Démocratique du Congo",
    venueName: "Fleuve Congo Hotel",
  },


  hero: {
    eyebrow: "Nous nous marions",

    invitationLine:
      "ont l'honneur et l'immense joie de vous convier à la célébration de leur union",

    scrollHint: "Découvrir l'invitation",
  },


  welcome: {
    eyebrow: "Bienvenue",

    title: "Bienvenue dans notre histoire",

    text:
      "Merci d'être ici. Cette page rassemble tout ce qu'il faut savoir pour célébrer avec nous ce jour si précieux — notre histoire, le programme, le lieu, et bien sûr, votre confirmation de présence. Nous avons hâte de vous accueillir.",
  },


  story: {
    eyebrow: "Notre histoire",

    title: "Le chemin parcouru ensemble",

    milestones: [
      {
        year: "2019",
        title: "Une première rencontre",

        text:
          "Deux regards échangés lors d'un mariage à Kinshasa. Ni l'un ni l'autre ne savait encore ce que cette soirée allait changer.",
      },

      {
        year: "2021",
        title: "Le premier voyage",

        text:
          "Un séjour à Zanzibar qui confirme l'évidence : le temps passé ensemble ne suffit jamais.",
      },

      {
        year: "2023",
        title: "Emménagement",

        text:
          "Une maison à eux, à Kinshasa, où les projets communs prennent enfin racine.",
      },

      {
        year: "2025",
        title: "La demande",

        text:
          "Sur le toit-terrasse où tout avait commencé, Jordan pose un genou à terre. Victoria dit oui, en larmes de joie.",
      },
    ],
  },


  gallery: {
    eyebrow: "Souvenirs",

    title: "Quelques instants à nous",

    text:
      "Un aperçu en images de notre histoire — la galerie complète sera partagée après la cérémonie.",


    // Ajouter les photos dans :
    // public/gallery/photo1.png
    // public/gallery/photo2.png
    // etc.
photos: [
  {
    id: 1,
    caption: "Notre rencontre",
    src: "/images/gallery/photo1.png",
  },

  {
    id: 2,
    caption: "Nos fiançailles",
    src: "/images/gallery/photo2.png",
  },

  {
    id: 3,
    caption: "Notre voyage",
    src: "/images/gallery/photo3.png",
  },

  {
    id: 4,
    caption: "En famille",
    src: "/images/gallery/photo4.png",
  },

  {
    id: 5,
    caption: "Nos souvenirs",
    src: "/images/gallery/photo5.png",
  },

  {
    id: 6,
    caption: "Notre séance photo",
    src: "/images/gallery/photo6.png",
  },
],
  
  },
    schedule: {
    eyebrow: "Programme",

    title: "Le déroulé du grand jour",

    events: [
      {
        time: "10h00",
        title: "Cérémonie civile",

        description:
          "Mairie de la Gombe — cercle restreint de famille et témoins.",
      },

      {
        time: "13h00",
        title: "Cérémonie religieuse",

        description:
          "Bénédiction nuptiale en l'église Notre-Dame, ouverte à tous les invités.",
      },

      {
        time: "16h00",
        title: "Cocktail de bienvenue",

        description:
          "Jardins du Fleuve Congo Hotel — rafraîchissements et musique live.",
      },

      {
        time: "19h00",
        title: "Réception & dîner",

        description:
          "Salle de réception — dîner assis, discours et premières danses.",
      },

      {
        time: "22h00",
        title: "Soirée dansante",

        description:
          "La piste s'ouvre jusqu'au bout de la nuit. Venez danser avec nous !",
      },
    ],
  },


  location: {
    eyebrow: "Localisation",

    title: "Où nous célébrer",

    venueName: "Fleuve Congo Hotel",

    address:
      "Avenue Batetela, Kinshasa, République Démocratique du Congo",

    text:
      "La cérémonie religieuse et la réception se tiennent au même endroit — un parking gratuit est à disposition des invités sur place.",

    mapsQuery:
      "Fleuve Congo Hotel, Kinshasa",

    mapsEmbedSrc:
      "https://www.google.com/maps?q=Fleuve+Congo+Hotel+Kinshasa&output=embed",

    mapsDirectionsHref:
      "https://www.google.com/maps/dir/?api=1&destination=Fleuve+Congo+Hotel+Kinshasa",
  },


  dressCode: {
    eyebrow: "Dress code",

    title: "Élégance & couleurs de la cérémonie",

    text:
      "Nous serions ravis que vous vous joigniez à la palette de notre mariage. Tenue chic exigée — pensez tissus fluides et matières nobles, à la manière de l'élégance kinoise.",

    palette: [
      { name: "Ivoire", hex: "#fbf7f0" },
      { name: "Champagne", hex: "#f0e4d3" },
      { name: "Beige clair", hex: "#e8dcc8" },
      { name: "Rose poudré", hex: "#e8c7c4" },
      { name: "Vert sauge", hex: "#a8b5a0" },
      { name: "Or", hex: "#c9a44c" },
    ],

    avoid:
      "Merci d'éviter le blanc intégral (réservé à la mariée) et le noir strict.",
  },


  gifts: {
    eyebrow: "Cadeaux",

    title: "Votre présence, notre plus beau cadeau",

    text:
      "Votre présence à nos côtés est le plus précieux des cadeaux. Pour celles et ceux qui souhaiteraient néanmoins nous accompagner dans nos projets futurs, une cagnotte est à votre disposition.",

    registryName:
      "Cagnotte Lune de miel",

    registryNote:
      "Chaque contribution nous rapproche un peu plus de notre voyage de noces à Zanzibar.",

    bankDetails: {
      accountName:
        "Victoria Mbuyi & Jordan Ilunga",

      bank:
        "Rawbank",

      iban:
        "CD00 0000 0000 0000 0000 00",
    },
  },


  rsvp: {
    eyebrow: "RSVP",

    title: "Confirmez votre présence",

    text:
      "Merci de répondre avant le 30 juillet 2027 afin de nous aider à organiser au mieux cette journée.",

    deadline:
      "30 Juillet 2027",
  },


  faq: {
    eyebrow: "Questions fréquentes",

    title: "Tout ce qu'il faut savoir",

    items: [
      {
        question:
          "Les enfants sont-ils les bienvenus ?",

        answer:
          "Avec tout notre amour pour les petits, la cérémonie et la réception sont réservées aux adultes, à l'exception des enfants du cortège.",
      },

      {
        question:
          "Y a-t-il un parking sur place ?",

        answer:
          "Oui, un parking gratuit et surveillé est disponible directement sur le site du Fleuve Congo Hotel.",
      },

      {
        question:
          "Quel est le dress code exact ?",

        answer:
          "Tenue chic dans les tons ivoire, champagne, rose poudré, vert sauge ou or. Merci d'éviter le blanc intégral et le noir strict.",
      },

      {
        question:
          "Puis-je venir accompagné(e) ?",

        answer:
          "Le nombre de places étant limité, merci de vous référer au nombre d'invités mentionné sur votre confirmation RSVP.",
      },

      {
        question:
          "Y aura-t-il des transports organisés ?",

        answer:
          "Une navette sera disponible entre l'église et le lieu de réception pour les invités qui en font la demande via le formulaire RSVP.",
      },
    ],
  },


  footer: {
    thankYou:
      "Avec toute notre gratitude",

    text:
      "Merci de faire partie de notre histoire et de célébrer avec nous le début de notre nouvelle vie à deux.",

    hashtag:
      "#VictoriaEtJordan2027",
  },


  seo: {
  title:
    "Victoria & Jordan | Invitation de mariage",

  description:
    "Découvrez l'invitation officielle du mariage de Victoria et Jordan à Kinshasa.",
},
} as const;


export type WeddingData = typeof wedding;