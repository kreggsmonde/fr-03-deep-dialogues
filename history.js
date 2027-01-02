// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Cognitive Traps We Fall Into: Navigating Bias for Smarter Decisions",
    "date": "2026-10-15T18:40:27.346675",
    "duration_sec": 1324.41,
    "duration_min": 22.07,
    "video_file": "podcast_ep1_20261015_182743.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "L'Art de la Décision Contre-Intuitive : Réussir là où les autres échouent",
    "date": "2026-10-17T11:55:57.702819",
    "duration_sec": 1206.24,
    "duration_min": 20.1,
    "video_file": "podcast_ep2_20261017_113802.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "L'Art de l'Écoute Profonde : Comprendre l'Autre pour Mieux se Comprendre Soi-même",
    "date": "2026-10-18T04:51:06.883519",
    "duration_sec": 1277.62,
    "duration_min": 21.29,
    "video_file": "podcast_ep3_20261018_043454.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "L'Éveil de la Conscience Corporelle : La Sagesse du Corps dans Nos Décisions",
    "date": "2026-10-18T05:33:19.200039",
    "duration_sec": 1135.27,
    "duration_min": 18.92,
    "video_file": "podcast_ep4_20261018_051420.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "La Force Tranquille : Cultiver la Résilience Mentale face aux Épreuves",
    "date": "2026-10-19T05:38:08.157104",
    "duration_sec": 1262.42,
    "duration_min": 21.04,
    "video_file": "podcast_ep5_20261019_052536.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "La Symphonie des Émotions : Diriger l'Orchestre Intérieur pour une Vie Équilibrée",
    "date": "2026-10-20T05:41:24.065199",
    "duration_sec": 1285.32,
    "duration_min": 21.42,
    "video_file": "podcast_ep6_20261020_052748.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 7,
    "topic": "L'Égarement du Soi : Comment Reconnaître et Surmonter les Illusions Personnelles",
    "date": "2026-10-21T05:44:28.060832",
    "duration_sec": 1235.78,
    "duration_min": 20.6,
    "video_file": "podcast_ep7_20261021_052619.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "L'Architecture Invisible de Nos Croyances : Comment Redessiner nos Pensées Fondamentales",
    "date": "2026-10-22T05:54:02.999460",
    "duration_sec": 1328.52,
    "duration_min": 22.14,
    "video_file": "podcast_ep8_20261022_053206.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 9,
    "topic": "Le Miroir Déformant de la Perception : Comment notre réalité est-elle construite ?",
    "date": "2026-10-23T05:51:44.568494",
    "duration_sec": 1202.95,
    "duration_min": 20.05,
    "video_file": "podcast_ep9_20261023_053025.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "L'Art subtil de l'Auto-Compassion : Cultiver la bienveillance envers soi pour une vie plus riche",
    "date": "2026-10-24T05:29:32.265683",
    "duration_sec": 1233.05,
    "duration_min": 20.55,
    "video_file": "podcast_ep10_20261024_050905.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "L'Ancre et la Voile : Naviguer entre Stabilité et Changement dans une Vie en Mouvement",
    "date": "2026-10-25T05:39:17.393720",
    "duration_sec": 1236.07,
    "duration_min": 20.6,
    "video_file": "podcast_ep11_20261025_052516.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 12,
    "topic": "La Sagesse des Silences : Décrypter les Messages Inaudibles pour une Communication Authentique",
    "date": "2026-10-26T05:49:57.091021",
    "duration_sec": 1192.63,
    "duration_min": 19.88,
    "video_file": "podcast_ep12_20261026_052950.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "La Dialectique de l'Ambition : Réconcilier le Désir d'Accomplissement et le Bien-être Présent",
    "date": "2026-10-27T05:58:34.512708",
    "duration_sec": 1175.33,
    "duration_min": 19.59,
    "video_file": "podcast_ep13_20261027_054535.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 14,
    "topic": "Le Paradoxe de l'Attention : Comment Retrouver le Contrôle dans un Monde Hyperconnecté",
    "date": "2026-10-29T06:54:26.569522",
    "duration_sec": 1280.23,
    "duration_min": 21.34,
    "video_file": "podcast_ep14_20261029_063435.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 15,
    "topic": "Le Vertige de l'Infini : Comment Embrasser l'Incertitude pour une Liberté Retrouvée",
    "date": "2026-10-30T06:48:48.690595",
    "duration_sec": 1137.17,
    "duration_min": 18.95,
    "video_file": "podcast_ep15_20261030_063425.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "L'Art de la Contemplation : Cultiver la Profondeur dans le Tumulte Moderne",
    "date": "2026-10-31T06:41:27.993620",
    "duration_sec": 1144.8,
    "duration_min": 19.08,
    "video_file": "podcast_ep16_20261031_062340.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "L'Art de la Persuasion Subtile : Influencer avec Éthique et Intelligence",
    "date": "2026-11-01T07:15:54.727337",
    "duration_sec": 1232.45,
    "duration_min": 20.54,
    "video_file": "podcast_ep17_20261101_065616.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 18,
    "topic": "L'Art de Cultiver l'Optimisme Réaliste : Naviguer entre Espoir et Pragmatisme",
    "date": "2026-11-02T07:12:51.549015",
    "duration_sec": 1146.29,
    "duration_min": 19.1,
    "video_file": "podcast_ep18_20261102_065622.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "L'Art de l'Équilibre Dynamique : Ancrer sa Pensée dans un Monde en Perpétuel Changement",
    "date": "2026-11-03T07:32:14.798244",
    "duration_sec": 1209.1,
    "duration_min": 20.15,
    "video_file": "podcast_ep19_20261103_071950.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 20,
    "topic": "Le Chemin Étroit de la Sagesse : Discernement et Discernement Face aux Choix Cruciaux",
    "date": "2026-11-04T07:19:44.475734",
    "duration_sec": 1098.74,
    "duration_min": 18.31,
    "video_file": "podcast_ep20_20261104_070223.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "La Danse des Perspectives : Comment Voir le Monde à Travers d'Autres Yeux",
    "date": "2026-11-05T07:40:16.230816",
    "duration_sec": 1153.73,
    "duration_min": 19.23,
    "video_file": "podcast_ep21_20261105_072826.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 22,
    "topic": "L'Art de la Résilience Narrative : Comment Réécrire Votre Histoire Pour Transformer Votre Réalité",
    "date": "2026-11-06T07:40:05.520665",
    "duration_sec": 1251.17,
    "duration_min": 20.85,
    "video_file": "podcast_ep22_20261106_072729.mp4",
    "platform": "None"
  },
  {
    "episode": 23,
    "topic": "L'Art de Naviguer le Flux Constant : Comment Ancrer sa Sérénité dans le Tourbillon Moderne",
    "date": "2026-11-07T06:52:19.105219",
    "duration_sec": 1218.41,
    "duration_min": 20.31,
    "video_file": "podcast_ep23_20261107_064015.mp4",
    "platform": "None"
  },
  {
    "episode": 24,
    "topic": "L'Art de l'Apprentissage Continu : Cultiver un Esprit Curieux et Adaptable",
    "date": "2026-11-08T07:06:45.553167",
    "duration_sec": 1274.26,
    "duration_min": 21.24,
    "video_file": "podcast_ep24_20261108_064625.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 25,
    "topic": "La Clarté Éclairée : Comment Dépasser le Brouillard Mental pour des Décisions Audacieuses",
    "date": "2026-11-09T07:37:03.784822",
    "duration_sec": 1207.13,
    "duration_min": 20.12,
    "video_file": "podcast_ep25_20261109_071817.mp4",
    "platform": "None"
  },
  {
    "episode": 26,
    "topic": "Le Labyrinthe de la Motivation : Comment Trouver et Maintenir son Feu Intérieur",
    "date": "2026-11-10T08:03:26.720067",
    "duration_sec": 1284.29,
    "duration_min": 21.4,
    "video_file": "podcast_ep26_20261110_074950.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 27,
    "topic": "L'Art de la Discrétion Mentale : Protéger son Espace Intérieur face à la Sollicitation Constante",
    "date": "2026-11-11T07:34:00.367659",
    "duration_sec": 1244.64,
    "duration_min": 20.74,
    "video_file": "podcast_ep27_20261111_071806.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "L'Art de la Dissociation Lucidité : Se Détacher Pour Mieux Appréhender Sa Réalité",
    "date": "2026-11-12T08:07:24.378286",
    "duration_sec": 1198.89,
    "duration_min": 19.98,
    "video_file": "podcast_ep28_20261112_074908.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 29,
    "topic": "L'Art de la Sagesse Paradoxale : Réconcilier les Opposés pour une Pensée Plus Riche",
    "date": "2026-11-13T07:45:07.986091",
    "duration_sec": 1179.79,
    "duration_min": 19.66,
    "video_file": "podcast_ep29_20261113_072642.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "L'Art de la Vulnérabilité Authentique : Se Révéler Pour Mieux Se Connecter",
    "date": "2026-11-14T07:21:28.361392",
    "duration_sec": 1175.73,
    "duration_min": 19.6,
    "video_file": "podcast_ep30_20261114_070648.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "L'Écoute Intérieure : Savoir Décoder les Messages Subtils de Votre Âme",
    "date": "2026-11-15T07:33:20.719322",
    "duration_sec": 1196.23,
    "duration_min": 19.94,
    "video_file": "podcast_ep31_20261115_071758.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 32,
    "topic": "L'Art de l'Adaptabilité Émotionnelle : Naviguer les Marées de nos Sentiments",
    "date": "2026-11-16T07:35:52.218995",
    "duration_sec": 1178.04,
    "duration_min": 19.63,
    "video_file": "podcast_ep32_20261116_072349.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "L'Art de Cultiver le Détachement : Gagner en Sérénité face à l'Agitation du Monde",
    "date": "2026-11-17T08:48:41.381547",
    "duration_sec": 1194.86,
    "duration_min": 19.91,
    "video_file": "podcast_ep33_20261117_083632.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 34,
    "topic": "L'Art de la Lucidité Créative : Accéder à l'Inspiration Profonde et la Cultiver",
    "date": "2026-11-18T08:12:28.792013",
    "duration_sec": 1192.94,
    "duration_min": 19.88,
    "video_file": "podcast_ep34_20261118_080006.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "L'Art de la Reconnexion : Retrouver le Fil Perdu de Soi",
    "date": "2026-11-19T08:15:27.249123",
    "duration_sec": 1163.47,
    "duration_min": 19.39,
    "video_file": "podcast_ep35_20261119_080256.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 36,
    "topic": "L'Art de l'Auto-Observation : Observer Sans Juger Pour Mieux Se Comprendre",
    "date": "2026-11-20T08:10:03.742087",
    "duration_sec": 1223.62,
    "duration_min": 20.39,
    "video_file": "podcast_ep36_20261120_075119.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "L'Art de Naviguer les Eaux Troubles de la Comparaison Sociale",
    "date": "2026-11-21T08:03:08.959660",
    "duration_sec": 1243.32,
    "duration_min": 20.72,
    "video_file": "podcast_ep37_20261121_074810.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "La Symphonie Intérieure : Orchestrer ses Émotions pour une Harmonie Durable",
    "date": "2026-11-22T07:45:37.625223",
    "duration_sec": 1173.24,
    "duration_min": 19.55,
    "video_file": "podcast_ep38_20261122_073401.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 39,
    "topic": "L'Art de Cultiver la Paix Intérieure : Ancrer sa Sérénité face aux Tempêtes de la Vie",
    "date": "2026-11-23T08:39:49.026701",
    "duration_sec": 1227.96,
    "duration_min": 20.47,
    "video_file": "podcast_ep39_20261123_082104.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "L'Art de Décrypter le Langage Corporel : Lire Entre les Lignes pour une Compréhension Humaine Profonde",
    "date": "2026-11-24T10:49:35.007236",
    "duration_sec": 1212.74,
    "duration_min": 20.21,
    "video_file": "podcast_ep40_20261124_103023.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 41,
    "topic": "L'Art de la Concordance Intérieure : Aligner Pensées, Mots et Actions pour une Vie Authentique",
    "date": "2026-11-25T09:38:00.009526",
    "duration_sec": 1194.6,
    "duration_min": 19.91,
    "video_file": "podcast_ep41_20261125_091858.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "L'Architecture Invisible : Comment Bâtir Votre Réalité par la Pensée Stratégique",
    "date": "2026-11-26T09:15:26.321175",
    "duration_sec": 1140.82,
    "duration_min": 19.01,
    "video_file": "podcast_ep42_20261126_085823.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 43,
    "topic": "L'Art de la Connaissance de Soi Éclairée : Naviguer les Zones d'Ombre pour une Croissance Profonde",
    "date": "2026-11-27T09:21:59.268523",
    "duration_sec": 1097.54,
    "duration_min": 18.29,
    "video_file": "podcast_ep43_20261127_091057.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "L'Art de Cultiver la Discipline Intérieure : Dompter l'Impulsion pour une Vie Maîtrisée",
    "date": "2026-11-28T08:42:46.375885",
    "duration_sec": 1227.12,
    "duration_min": 20.45,
    "video_file": "podcast_ep44_20261128_083135.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "Le Pouvoir des Questions Clés : Transformer Votre Réalité par la Curiosité Stratégique",
    "date": "2026-11-29T08:14:30.369077",
    "duration_sec": 1100.62,
    "duration_min": 18.34,
    "video_file": "podcast_ep45_20261129_080118.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 46,
    "topic": "Le Fil d'Ariane de la Décision : Tracer sa Voie dans le Labyrinthe des Choix",
    "date": "2026-11-30T09:26:53.780060",
    "duration_sec": 1138.87,
    "duration_min": 18.98,
    "video_file": "podcast_ep46_20261130_090932.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "L'Art de la Pensée Contrefactuelle : Apprendre du Non-Vécu pour Mieux Vivre",
    "date": "2026-12-01T17:02:11.935663",
    "duration_sec": 1132.06,
    "duration_min": 18.87,
    "video_file": "podcast_ep47_20261201_164505.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 48,
    "topic": "L'Art de l'Écoute Consciente : Accorder son Ouïe Intérieure aux Nuances du Monde",
    "date": "2026-12-02T22:25:13.113173",
    "duration_sec": 1089.65,
    "duration_min": 18.16,
    "video_file": "podcast_ep48_20261202_221032.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "Why We Make Irrational Decisions",
    "date": "2026-12-04T02:19:10.125978",
    "duration_sec": 1445.16,
    "duration_min": 24.09,
    "video_file": "podcast_ep49_20261204_015944.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "L'Équilibre Subtil : Comment Harmoniser les Opposés en Soi pour une Vie Authentique",
    "date": "2026-12-05T08:51:49.136485",
    "duration_sec": 1249.17,
    "duration_min": 20.82,
    "video_file": "podcast_ep50_20261205_083313.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "L'Art de la Persuasion Silencieuse : Influencer le Monde Sans Dire un Mot",
    "date": "2026-12-06T08:35:45.844110",
    "duration_sec": 1242.43,
    "duration_min": 20.71,
    "video_file": "podcast_ep51_20261206_081950.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 52,
    "topic": "L'Art de la Perspicacité Temporelle : Naviguer le Passé, le Présent et l'Avenir pour une Sagesse Durable",
    "date": "2026-12-07T09:28:08.767835",
    "duration_sec": 1328.4,
    "duration_min": 22.14,
    "video_file": "podcast_ep52_20261207_090748.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "Le Réveil de l'Intuition : Comment Débloquer votre Boussole Intérieure",
    "date": "2026-12-08T11:42:57.987805",
    "duration_sec": 1182.02,
    "duration_min": 19.7,
    "video_file": "podcast_ep53_20261208_112421.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 54,
    "topic": "La Fabrique des Croyances : Comment Déconstruire vos Prisons Mentales",
    "date": "2026-12-09T12:17:29.503912",
    "duration_sec": 1249.78,
    "duration_min": 20.83,
    "video_file": "podcast_ep54_20261209_120514.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "L'Art de la Neutralité Émotionnelle : Cultiver la Sérénité face à l'Agitation Intérieure",
    "date": "2026-12-10T15:11:55.022449",
    "duration_sec": 1207.75,
    "duration_min": 20.13,
    "video_file": "podcast_ep55_20261210_145407.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 56,
    "topic": "L'Art de la Sérénité Paradoxale : Trouver la Paix dans la Contradiction",
    "date": "2026-12-11T16:14:09.205766",
    "duration_sec": 1195.17,
    "duration_min": 19.92,
    "video_file": "podcast_ep56_20261211_155343.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "L'Art de la Relecture : Décrypter les Échos du Passé Pour Sculpter l'Avenir",
    "date": "2026-12-12T15:21:57.614579",
    "duration_sec": 1138.49,
    "duration_min": 18.97,
    "video_file": "podcast_ep57_20261212_150847.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "L'Art de la Résilience Créative : Transformer les Obstacles en Tremplins d'Innovation",
    "date": "2026-12-13T14:14:04.942060",
    "duration_sec": 1202.09,
    "duration_min": 20.03,
    "video_file": "podcast_ep58_20261213_135646.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 59,
    "topic": "L'Art de la Pensée Distanciée : Observer ses Émotions Sans Se Laisser Submerger",
    "date": "2026-12-14T15:09:46.387707",
    "duration_sec": 1135.8,
    "duration_min": 18.93,
    "video_file": "podcast_ep59_20261214_145823.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "L'Art de la Clarté Mentale : Démêler le Chaos pour une Vision Affûtée",
    "date": "2026-12-15T20:09:25.368497",
    "duration_sec": 1236.96,
    "duration_min": 20.62,
    "video_file": "podcast_ep60_20261215_195330.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 61,
    "topic": "L'Architecture de l'Attention : Comment Structurer Votre Esprit Pour une Maîtrise Absolue",
    "date": "2026-12-16T12:11:57.068063",
    "duration_sec": 1158.41,
    "duration_min": 19.31,
    "video_file": "podcast_ep61_20261216_115741.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "L'Art de la Résonance Authentique : Accorder Votre Voix Intérieure au Monde Extérieur",
    "date": "2026-12-17T06:59:41.047755",
    "duration_sec": 1230.38,
    "duration_min": 20.51,
    "video_file": "podcast_ep62_20261217_064401.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 63,
    "topic": "L'Art de la Prudence Éclairée : Naviguer l'Incertitude avec Sagesse et Discernement",
    "date": "2026-12-18T06:13:06.857234",
    "duration_sec": 1139.88,
    "duration_min": 19.0,
    "video_file": "podcast_ep63_20261218_055856.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "L'Art de la Pensée Dialectique : Maîtriser les Paradoxes pour une Vision Plus Riche",
    "date": "2026-12-19T06:05:21.097884",
    "duration_sec": 1129.44,
    "duration_min": 18.82,
    "video_file": "podcast_ep64_20261219_054817.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "The Art of Meaningful Conversation",
    "date": "2026-12-20T06:06:21.871042",
    "duration_sec": 1445.18,
    "duration_min": 24.09,
    "video_file": "podcast_ep65_20261220_054510.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 66,
    "topic": "Books That Reshape How We Think",
    "date": "2026-12-21T06:50:46.718497",
    "duration_sec": 1444.97,
    "duration_min": 24.08,
    "video_file": "podcast_ep66_20261221_063140.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "L'Art de l'Auto-Observation : Observer ses Pensées pour Transformer son Réel",
    "date": "2026-12-22T07:21:43.752554",
    "duration_sec": 1113.05,
    "duration_min": 18.55,
    "video_file": "podcast_ep67_20261222_070731.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 68,
    "topic": "La Cartographie des Désirs : Naviguer les Aspirations Profondes pour une Vie Substantielle",
    "date": "2026-12-23T06:58:20.718903",
    "duration_sec": 1305.45,
    "duration_min": 21.76,
    "video_file": "podcast_ep68_20261223_064100.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "L'Art de Structurer sa Pensée : Bâtir des Architectures Mentales Solides",
    "date": "2026-12-24T07:06:19.279141",
    "duration_sec": 1188.82,
    "duration_min": 19.81,
    "video_file": "podcast_ep69_20261224_065157.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 70,
    "topic": "L'Art de Cultiver la Sagacité Sociale : Décrypter les Dynamiques Humaines et Naviguer les Interactions avec Grace",
    "date": "2026-12-25T07:22:50.910095",
    "duration_sec": 1265.11,
    "duration_min": 21.09,
    "video_file": "podcast_ep70_20261225_070846.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "L'Écoute Profonde : Résonner avec Soi et l'Autre au-delà des Mots",
    "date": "2026-12-26T07:01:07.480533",
    "duration_sec": 1235.4,
    "duration_min": 20.59,
    "video_file": "podcast_ep71_20261226_064933.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "L'Écho des Silences : Apprivoiser le Non-Dit pour une Compréhension Plus Profonde",
    "date": "2026-12-27T06:58:59.369415",
    "duration_sec": 1177.97,
    "duration_min": 19.63,
    "video_file": "podcast_ep72_20261227_064133.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 73,
    "topic": "L'Art de la Pensée Fluide : Comment Surmonter la Rigidité Mentale et Embrasser le Changement",
    "date": "2026-12-28T07:45:39.335647",
    "duration_sec": 1221.0,
    "duration_min": 20.35,
    "video_file": "podcast_ep73_20261228_073203.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "Navigating Uncertainty in Life",
    "date": "2026-12-29T08:06:01.425299",
    "duration_sec": 1249.3,
    "duration_min": 20.82,
    "video_file": "podcast_ep74_20261229_074655.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 75,
    "topic": "L'Art de l'Analyse Rétrospective : Transformer les Souvenirs en Leçons Vivantes",
    "date": "2026-12-30T07:39:15.760049",
    "duration_sec": 1391.64,
    "duration_min": 23.19,
    "video_file": "podcast_ep75_20261230_072533.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "L'Art de la Décentration : Observer ses Pensées comme un Spectateur Sage",
    "date": "2026-12-31T07:46:02.148669",
    "duration_sec": 1288.87,
    "duration_min": 21.48,
    "video_file": "podcast_ep76_20261231_073017.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 77,
    "topic": "L'Art de la Modélisation Mentale : Construire des Représentations Utiles de la Réalité",
    "date": "2027-01-01T07:56:30.842946",
    "duration_sec": 1413.05,
    "duration_min": 23.55,
    "video_file": "podcast_ep77_20270101_074349.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "L'Art de la Navigation Intentionnelle : Tracer sa Route à Travers le Chaos des Choix",
    "date": "2027-01-02T07:35:53.523309",
    "duration_sec": 1360.15,
    "duration_min": 22.67,
    "video_file": "podcast_ep78_20270102_071726.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
