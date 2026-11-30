/* Base de connaissances — tirée du support
   "Data Centers : des enjeux à l'ère de l'IA — Formation PMO · Octobre 2026"
   (44 slides : enjeux & équipements, acteurs & PMO, ère de l'IA, glossaire). */

const QCM = [
  // ---------- PARTIE 1 : Enjeux & équipements ----------
  {
    part: 1, slide: 4,
    q: "Quelle est la capacité du marché européen des data centers en 2025 ?",
    choices: ["≈ 15 GW", "≈ 23 GW", "≈ 35 GW", "≈ 50 GW"],
    answer: 1,
    explain: "Le marché européen atteint environ 23 GW en 2025, avec une croissance annuelle d'environ 10 %."
  },
  {
    part: 1, slide: 4,
    q: "Comment évolue la consommation électrique des data centers de l'UE entre 2024 et 2030 (estimation) ?",
    choices: ["De 40 à 60 TWh/an", "De 70 à 115 TWh/an", "De 100 à 150 TWh/an", "De 115 à 200 TWh/an"],
    answer: 1,
    explain: "De 70 à 115 TWh/an entre 2024 et 2030 selon les estimations citées."
  },
  {
    part: 1, slide: 4,
    q: "Quel est le PUE moyen pondéré des 776 sites déclarés à la base européenne ?",
    choices: ["1,19", "1,36", "1,58", "2,0"],
    answer: 1,
    explain: "Le PUE moyen pondéré est de 1,36. (1,19 est la valeur basse annoncée pour un site modulaire à refroidissement liquide.)"
  },
  {
    part: 1, slide: 4,
    q: "Quelles directives européennes classent les data centers en infrastructure critique ?",
    choices: ["RGPD · EED", "NIS2 · CER", "EN 50600 · ISO 27001", "CSRD · Taxonomie"],
    answer: 1,
    explain: "NIS2 (cybersécurité) et CER (résilience des entités critiques) classent les data centers en infrastructure critique."
  },
  {
    part: 1, slide: 4,
    q: "Selon Eurelectric, quel est aujourd'hui le goulot d'étranglement du marché ?",
    choices: ["La demande de calcul", "L'accès rapide à une puissance ferme et abordable", "Le prix des GPU", "Le manque de fibre optique"],
    answer: 1,
    explain: "Le goulot n'est plus la demande, mais l'accès rapide à une puissance ferme et abordable."
  },
  {
    part: 1, slide: 5,
    q: "Quels sont les trois circuits interdépendants d'un data center ?",
    choices: ["Éclairage, CVC, sécurité", "Alimentation, refroidissement, équipements IT", "Réseau, stockage, calcul", "Bâtiment, énergie, télécom"],
    answer: 1,
    explain: "Alimentation, refroidissement et équipements IT. Le bâtiment, la sécurité physique et la supervision (BMS/DCIM) fédèrent les trois circuits."
  },
  {
    part: 1, slide: 6,
    q: "Parmi les six enjeux clés d'un projet, lequel est cité comme « première barrière à l'expansion » ?",
    choices: ["La réglementation", "L'accès à la puissance", "Le recrutement", "L'acceptabilité locale"],
    answer: 1,
    explain: "L'accès à la puissance : délais de raccordement et réseau à renforcer."
  },
  {
    part: 1, slide: 7,
    q: "Quel Tier Uptime Institute prévoit une redondance N+1 avec maintenance sans arrêt de service ?",
    choices: ["Tier I", "Tier II", "Tier III", "Tier IV"],
    answer: 2,
    explain: "Tier III : N+1, maintenance sans arrêt, disponibilité 99,982 %, arrêt max ≈ 1,6 h/an."
  },
  {
    part: 1, slide: 7,
    q: "Quelle est la disponibilité et l'arrêt maximal annuel d'un data center Tier IV ?",
    choices: ["99,982 % · ≈ 1,6 h", "99,995 % · ≈ 26 min", "99,741 % · ≈ 22 h", "99,671 % · ≈ 28,8 h"],
    answer: 1,
    explain: "Tier IV : 2N / 2N+1, tolérance aux pannes, 99,995 %, arrêt max ≈ 26 min/an."
  },
  {
    part: 1, slide: 7,
    q: "Quel schéma de redondance prévoit deux chaînes A/B totalement indépendantes ?",
    choices: ["N", "N+1", "2N", "N+2 partiel"],
    answer: 2,
    explain: "2N = deux chaînes A/B indépendantes. N = juste le nécessaire ; N+1 = un module de secours."
  },
  {
    part: 1, slide: 7,
    q: "En Europe, quelle norme définit des classes de disponibilité 1 à 4 ?",
    choices: ["EN 50600", "ISO 50001", "IEC 61850", "EN 60601"],
    answer: 0,
    explain: "La norme européenne EN 50600 définit des classes de disponibilité 1 à 4 (équivalent des Tiers de l'Uptime Institute)."
  },
  {
    part: 1, slide: 8,
    q: "Quel est le bon ordre de la chaîne d'alimentation, du réseau jusqu'aux serveurs ?",
    choices: [
      "Réseau HTA → TGBT → transfo → UPS → PDU",
      "Réseau HTA → transfo HTA/BT → TGBT → UPS + batteries → RPP/busway → PDU de rack",
      "Réseau HTA → UPS → transfo → TGBT → PDU",
      "Transfo → HTA → UPS → TGBT → busway"
    ],
    answer: 1,
    explain: "Réseau HTA (poste de livraison) → transfo HTA/BT (20 kV → 400 V) → TGBT → onduleurs (UPS) + batteries → distribution (RPP, busway) → PDU de rack → serveurs."
  },
  {
    part: 1, slide: 8,
    q: "Que fait le transformateur HTA/BT d'un data center ?",
    choices: ["Il redresse le courant en DC", "Il abaisse la tension du réseau, typiquement 20 kV → 400 V", "Il bascule vers les groupes électrogènes", "Il filtre les harmoniques"],
    answer: 1,
    explain: "Le transfo abaisse la tension du réseau HTA (ici 20 kV) vers la basse tension 400 V."
  },
  {
    part: 1, slide: 8,
    q: "Dans quel ordre se déroule la continuité d'alimentation en cas de coupure ?",
    choices: [
      "Groupes électrogènes → batteries → retour réseau",
      "Batteries → retour réseau → groupes électrogènes",
      "Onduleurs et batteries (secondes à minutes) → groupes électrogènes (heures) → retour réseau",
      "Retour réseau → onduleurs → groupes"
    ],
    answer: 2,
    explain: "1) onduleurs et batteries (secondes à minutes) ; 2) groupes électrogènes (heures) ; 3) retour réseau."
  },
  {
    part: 1, slide: 9,
    q: "Quelle vigilance PMO est associée aux transformateurs et cellules HTA ?",
    choices: ["Sécurité incendie des batteries", "Délais de fabrication longs et coordination avec le gestionnaire de réseau", "Supervision au niveau prise", "Sélectivité des protections"],
    answer: 1,
    explain: "Délais de fabrication longs et coordination avec le gestionnaire de réseau."
  },
  {
    part: 1, slide: 9,
    q: "Quel est le rôle des batteries dans le circuit d'alimentation ?",
    choices: ["Alimenter le site pendant une coupure prolongée", "Fournir la réserve d'énergie entre la coupure et le démarrage des groupes électrogènes", "Filtrer le courant des GPU", "Basculer entre deux sources"],
    answer: 1,
    explain: "Les batteries assurent la réserve d'énergie entre la coupure et le démarrage des groupes électrogènes."
  },
  {
    part: 1, slide: 10,
    q: "Quel est le bon ordre du circuit de refroidissement ?",
    choices: [
      "Boucle d'eau glacée → serveurs → CRAH/CDU → rejet",
      "Serveurs → air ou liquide (allées, cold plates) → CRAH/CDU → boucle d'eau glacée → groupes froids / dry-coolers → rejet ou réutilisation",
      "Serveurs → groupes froids → dry-coolers → CRAH",
      "CRAH → serveurs → rejet → boucle d'eau glacée"
    ],
    answer: 1,
    explain: "Trois boucles : salle (air ou liquide), eau glacée du bâtiment, rejet vers l'extérieur ou un réseau de chaleur."
  },
  {
    part: 1, slide: 10,
    q: "Qu'est-ce que le free cooling ?",
    choices: ["Un refroidissement sans eau", "Utiliser l'air extérieur frais pour éviter de faire tourner les groupes froids", "Un contrat de froid gratuit", "La suppression des CRAH"],
    answer: 1,
    explain: "Quand l'air extérieur est assez frais, les groupes froids sont évités : forte baisse de la consommation du circuit de froid."
  },
  {
    part: 1, slide: 10,
    q: "Que retient-on du REX Capgemini / OVH (2018) ?",
    choices: [
      "« 30 % d'air + 70 % d'eau » : environ 70 % de la chaleur d'un serveur est captée par un liquide caloporteur, sans climatisation",
      "« 70 % d'air + 30 % d'eau »",
      "100 % d'immersion obligatoire",
      "Refroidissement adiabatique exclusivement"
    ],
    answer: 0,
    explain: "La combinaison « 30 % d'air + 70 % d'eau » capte ≈ 70 % de la chaleur du serveur par un liquide, sans climatisation."
  },
  {
    part: 1, slide: 11,
    q: "Quelle plage de densité couvre le refroidissement par air confiné (allées chaudes/froides, CRAH) ?",
    choices: ["≈ 1–5 kW/rack", "≈ 4–20 kW/rack", "≈ 20–40 kW/rack", "≥ 40 kW/rack"],
    answer: 1,
    explain: "Air confiné : ≈ 4–20 kW/rack. Rear-door : ≈ 20–40 kW. Direct-to-chip : ≥ 40 kW. Immersion : très haute densité."
  },
  {
    part: 1, slide: 11,
    q: "À partir de quelle densité le direct-to-chip devient-il pertinent, et jusqu'où ?",
    choices: ["Dès 10 kW, jusqu'à 60 kW", "Dès 20 kW, jusqu'à 80 kW", "Dès 40 kW, jusqu'à 120–140 kW", "Dès 100 kW, jusqu'à 1 MW"],
    answer: 2,
    explain: "Direct-to-chip : plaques froides sur CPU/GPU + CDU, à partir de ≈ 40 kW jusqu'à 120–140 kW par rack."
  },
  {
    part: 1, slide: 12,
    q: "Quelle est la norme structurelle des racks et baies d'un data center ?",
    choices: ["Structure 10 pouces", "Structure 19 pouces", "Structure 23 pouces", "Structure 42 pouces"],
    answer: 1,
    explain: "Racks et baies : structure 19\", confinement, PDU, gestion de câbles — premier point d'interface avec l'alimentation et le froid."
  },
  {
    part: 1, slide: 13,
    q: "Comment le PUE est-il calculé ?",
    choices: [
      "Énergie consommée par l'IT ÷ énergie totale du site",
      "Énergie totale du site ÷ énergie consommée par l'IT",
      "Énergie de refroidissement ÷ énergie totale",
      "Énergie IT × énergie de refroidissement"
    ],
    answer: 1,
    explain: "PUE = énergie totale du site ÷ énergie consommée par l'IT. Plus il est proche de 1, mieux c'est."
  },
  {
    part: 1, slide: 13,
    q: "Que mesure le WUE ?",
    choices: ["Le bruit en décibels par rack", "Les litres d'eau consommés par kWh d'énergie IT", "La chaleur réutilisée par an", "Le taux d'utilisation des serveurs"],
    answer: 1,
    explain: "WUE = litres d'eau par kWh d'énergie IT : enjeu croissant avec les systèmes évaporatifs."
  },
  {
    part: 1, slide: 13,
    q: "Que désigne la « réutilisation de chaleur » suivie par l'EED ?",
    choices: ["Recycler les serveurs en fin de vie", "Valoriser la chaleur fatale sur un réseau de chaleur voisin", "Réutiliser l'eau de refroidissement", "Régénérer les batteries"],
    answer: 1,
    explain: "Valoriser la chaleur fatale sur un réseau de chaleur voisin ; suivi par l'EED (Energy Efficiency Directive)."
  },
  {
    part: 1, slide: 14,
    q: "En quelle forme d'énergie se transforme presque toute l'électricité consommée par l'IT ?",
    choices: ["En lumière", "En chaleur", "En énergie mécanique", "En énergie chimique"],
    answer: 1,
    explain: "Un data center transforme l'électricité en calcul, stockage et réseau… et toute la puissance IT doit être évacuée sous forme de chaleur."
  },

  // ---------- PARTIE 2 : Acteurs & PMO ----------
  {
    part: 2, slide: 16,
    q: "Quelles sont les missions types d'un PMO dans un projet data center ?",
    choices: [
      "Concevoir, estimer et contrôler les plans",
      "Planning, interfaces, risques, reporting",
      "Réaliser les lots électricité et CVC",
      "Exploiter le site après recette"
    ],
    answer: 1,
    explain: "Le PMO assure planning · interfaces · risques · reporting au centre de l'écosystème."
  },
  {
    part: 2, slide: 16,
    q: "Qui « porte le besoin, le budget et l'exploitation » dans l'écosystème du projet ?",
    choices: ["L'ingénierie / maîtrise d'œuvre", "Le maître d'ouvrage / opérateur", "Le PMO", "Le commissioning"],
    answer: 1,
    explain: "Le maître d'ouvrage / opérateur porte le besoin, le budget et l'exploitation."
  },
  {
    part: 2, slide: 17,
    q: "Quelle interface critique est associée au lot « Électricité HTA / BT » ?",
    choices: ["Hydraulique et bâtiment", "Raccordement réseau et sélectivité", "Câblage et interconnexions", "Intégration des protocoles"],
    answer: 1,
    explain: "Lot électricité : équipements à délais longs (transfos, cellules HTA, groupes, UPS) ; interfaces critiques = raccordement réseau et sélectivité."
  },
  {
    part: 2, slide: 18,
    q: "Quelle est la gamme d'onduleurs Galaxy de Schneider Electric ?",
    choices: ["1 à 100 kW", "10 à 1 500 kW", "100 à 3 000 kW", "500 kW à 5 MW"],
    answer: 1,
    explain: "Schneider Electric (France) : onduleurs Galaxy de 10 à 1 500 kW, racks APC NetShelter, DCIM EcoStruxure."
  },
  {
    part: 2, slide: 18,
    q: "Quel constructeur est basé en Suisse et annonce un portefeuille courant continu en 2026 ?",
    choices: ["Eaton", "Legrand", "ABB", "Socomec"],
    answer: 2,
    explain: "ABB (Suisse) : « du point d'alimentation au rack », busway, solutions préfabriquées, portefeuille DC annoncé en 2026."
  },
  {
    part: 2, slide: 18,
    q: "Quelle marque d'onduleurs et de distribution Eaton a-t-il intégrée ?",
    choices: ["Raritan", "Tripp Lite", "Starline", "Uniflair"],
    answer: 1,
    explain: "Eaton (Irlande) a intégré la marque Tripp Lite."
  },
  {
    part: 2, slide: 18,
    q: "Quel constructeur développe avec NVIDIA une architecture de référence 800 VDC ?",
    choices: ["Vertiv", "Legrand", "Riello", "Siemens"],
    answer: 0,
    explain: "Vertiv (États-Unis) : spécialiste alimentation + refroidissement, architecture de référence 800 VDC avec NVIDIA (MGX)."
  },
  {
    part: 2, slide: 18,
    q: "Legrand est connu pour quels produits de distribution terminale ?",
    choices: ["Les onduleurs Galaxy", "La busbar Starline et les PDU intelligents Raritan", "Les groupes froids Uniflair", "Les transceivers optiques"],
    answer: 1,
    explain: "Legrand (France) : busbar Starline, PDU intelligents Raritan, câblage et distribution terminale."
  },
  {
    part: 2, slide: 18,
    q: "Quels fabricants de groupes électrogènes sont cités dans le support ?",
    choices: ["Rolls-Royce mtu et Kohler-SDMO", "Caterpillar et Wärtsilä", "Deutz et Yanmar", "Cummins et Perkins"],
    answer: 0,
    explain: "Groupes : Rolls-Royce mtu et Kohler-SDMO (cités aux côtés de Socomec · Siemens · Riello pour les onduleurs et l'appareillage)."
  },
  {
    part: 2, slide: 19,
    q: "Quel opérateur conçoit son propre water-cooling depuis 2003, sans climatisation dans ses nouveaux sites ?",
    choices: ["Equinix", "OVHcloud", "Scaleway", "Digital Realty"],
    answer: 1,
    explain: "OVHcloud (France) : water-cooling maison depuis 2003, sans climatisation dans ses nouveaux sites."
  },
  {
    part: 2, slide: 19,
    q: "Quels acteurs allemands sont cités pour la climatisation de précision et les racks ?",
    choices: ["Munters et Alfa Laval", "Stulz et Rittal", "Submer et Asperitas", "CoolIT et nVent"],
    answer: 1,
    explain: "Stulz (climatisation de précision) et Rittal (racks, enveloppes, refroidissement) sont allemands."
  },
  {
    part: 2, slide: 19,
    q: "Quels spécialistes sont cités pour l'immersion ?",
    choices: ["Submer et Asperitas", "CoolIT et nVent", "Delta et Vertiv", "Munters et Rittal"],
    answer: 0,
    explain: "Immersion : Submer et Asperitas (NL · ES). Plaques froides et CDU : CoolIT et nVent (CA · US)."
  },
  {
    part: 2, slide: 19,
    q: "À quoi servent les systèmes Uniflair de Schneider Electric ?",
    choices: ["À la distribution électrique", "À la gestion thermique des environnements IT critiques", "À la supervision DCIM", "Au câblage structuré"],
    answer: 1,
    explain: "Uniflair : gestion thermique des environnements IT critiques, associés au DCIM."
  },
  {
    part: 2, slide: 20,
    q: "Quels processeurs et accélérateurs sont associés à AMD ?",
    choices: ["Xeon et Gaudi", "EPYC et Instinct", "Grace et Blackwell", "UCS et Nexus"],
    answer: 1,
    explain: "AMD : processeurs EPYC et accélérateurs Instinct. Intel : Xeon. NVIDIA : GPU et plateformes rack-scale (GB200, Vera Rubin)."
  },
  {
    part: 2, slide: 20,
    q: "Quel acteur français est cité pour le calcul haute performance et l'IA ?",
    choices: ["Eviden", "Thales", "OVHcloud", "Wallix"],
    answer: 0,
    explain: "Eviden (France) : calcul haute performance et IA, offre européenne."
  },
  {
    part: 2, slide: 20,
    q: "Quels intégrateurs européens sont cités pour l'IT et le stockage ?",
    choices: ["Computacenter (UK) et Bechtle (DE)", "Capgemini et Sopra", "Accenture et Deloitte", "Worldwide Technology et CDW"],
    answer: 0,
    explain: "Computacenter (UK) : ingénierie et logistique ; Bechtle (DE) : intégrateur et revendeur européens."
  },
  {
    part: 2, slide: 21,
    q: "Combien de couches compte le modèle OSI ?",
    choices: ["5", "6", "7", "8"],
    answer: 2,
    explain: "Le modèle OSI (ISO/IEC 7498-1) comporte 7 couches : physique, liaison, réseau, transport, session, présentation, application."
  },
  {
    part: 2, slide: 22,
    q: "Quels équipements relèvent de la couche 1 (physique) du modèle OSI ?",
    choices: [
      "Hyperviseurs et conteneurs",
      "Pare-feu et répartiteurs de charge",
      "Câblage cuivre Cat6A, fibre OM4/OS2, connecteurs MPO, transceivers SFP/QSFP/OSFP",
      "Commutateurs leaf/spine et VLAN"
    ],
    answer: 2,
    explain: "Couche 1 : câblage cuivre et fibre, MPO, panneaux de brassage, transceivers optiques, liaisons inter-sites (DCI). Acteurs : Nexans, Prysmian, R&M, Corning, CommScope."
  },
  {
    part: 2, slide: 22,
    q: "Quel acteur fournit InfiniBand et Spectrum-X pour les clusters d'IA (couche 2) ?",
    choices: ["Arista", "NVIDIA", "Huawei", "Ciena"],
    answer: 1,
    explain: "NVIDIA : InfiniBand et Spectrum-X pour l'IA. Couche 2 : commutateurs top-of-rack, leaf/spine, NIC, VLAN/VXLAN."
  },
  {
    part: 2, slide: 23,
    q: "Quels points d'échange Internet (IX) sont cités en colocation ?",
    choices: ["DE-CIX, AMS-IX, France-IX", "LINX, Equinix IX, Netnod", "Open-IX, Peer-IX", "France-IX, IRIS, MICE"],
    answer: 0,
    explain: "DE-CIX (DE), AMS-IX (NL) et France-IX (FR) : points d'échange Internet en colocation (couche 3)."
  },
  {
    part: 2, slide: 23,
    q: "Quel fabricant français de pare-feu dispose de certifications ANSSI (couche 4) ?",
    choices: ["Thales", "Wallix", "Stormshield", "Utimaco"],
    answer: 2,
    explain: "Stormshield (France) : pare-feu avec certifications ANSSI."
  },
  {
    part: 2, slide: 23,
    q: "Quel est le rôle d'une DPU (couche 4) ?",
    choices: ["Accélérer le calcul IA", "Décharger le CPU des tâches réseau", "Stocker les données froides", "Router le trafic BGP"],
    answer: 1,
    explain: "Couche 4 : DPU / SmartNIC qui déchargent le CPU (NVIDIA BlueField, AMD Pensando)."
  },
  {
    part: 2, slide: 24,
    q: "Quel acteur français est cité pour les bastions d'accès privilégiés (PAM, couche 5) ?",
    choices: ["Wallix", "Okta", "Zscaler", "Entrust"],
    answer: 0,
    explain: "Wallix (France) : bastion d'accès privilégiés. Couche 5 : VPN/ZTNA, bastions PAM, IAM."
  },
  {
    part: 2, slide: 24,
    q: "Quels équipements relèvent de la couche 6 (présentation) ?",
    choices: ["DNS et middleware", "Chiffrement TLS, PKI, HSM, compression", "Routeurs de bordure", "Hyperviseurs et conteneurs"],
    answer: 1,
    explain: "Couche 6 : TLS, PKI, HSM, compression. Acteurs : Thales, Utimaco, Entrust, F5/NetScaler (terminaison TLS)."
  },
  {
    part: 2, slide: 24,
    q: "Qui fournit la virtualisation en couche 7 (application) ?",
    choices: ["Broadcom (VMware)", "F5", "CommScope", "Munters"],
    answer: 0,
    explain: "Couche 7 : OS, hyperviseurs, conteneurs, DNS, supervision. Broadcom (VMware) : virtualisation ; Red Hat, SUSE, Microsoft, Schneider/Vertiv (DCIM)."
  },
  {
    part: 2, slide: 25,
    q: "Quelles entreprises générales et lots techniques sont citées ?",
    choices: ["Vinci Energies, Eiffage, Bouygues Energies & Services, Spie", "Arup, Arcadis, AECOM", "Data4, Equinix, Scaleway", "RTE et Enedis"],
    answer: 0,
    explain: "Entreprises générales & lots techniques : Vinci Energies, Eiffage, Bouygues ES, Spie, Mace. (Arup, Arcadis… = ingénierie et coûts.)"
  },
  {
    part: 2, slide: 25,
    q: "Qui gère le raccordement électrique d'un site en France ?",
    choices: ["DE-CIX", "RTE et Enedis", "ANSSI", "EUDCA"],
    answer: 1,
    explain: "Énergie & réseau : RTE, Enedis et leurs homologues européens — raccordement, capacité, date de mise sous tension."
  },
  {
    part: 2, slide: 25,
    q: "Que couvrent les essais L1 à L5 ?",
    choices: ["Les niveaux de sécurité physique", "Le commissioning, de l'usine à l'essai intégré", "Les Tiers de disponibilité", "Les classes EN 50600"],
    answer: 1,
    explain: "Commissioning : essais L1 à L5, de l'usine à l'essai intégré, puis transfert à l'exploitation."
  },
  {
    part: 2, slide: 26,
    q: "Quel est le bon ordre des jalons de gouvernance PMO ?",
    choices: [
      "Faisabilité → Conception → Achats → Construction → Commissioning → Mise en service",
      "Achats → Faisabilité → Conception → Commissioning → Construction → Mise en service",
      "Conception → Faisabilité → Construction → Achats → Mise en service → Commissioning",
      "Faisabilité → Achats → Conception → Construction → Mise en service → Commissioning"
    ],
    answer: 0,
    explain: "Faisabilité (puissance sécurisée, permis) → conception (design gelé) → achats (UPS, groupes, transfo, chillers) → construction → commissioning (L1 à L5) → mise en service."
  },
  {
    part: 2, slide: 26,
    q: "Quel frein arrive en tête des cinq identifiés par les opérateurs et constructeurs européens (RLB 2026) ?",
    choices: ["Les permis", "L'accès à la puissance", "Les compétences", "La chaîne d'approvisionnement"],
    answer: 1,
    explain: "Les cinq freins : accès à la puissance (première barrière), permis, chaîne d'approvisionnement, IA (densité, froid, conception), compétences."
  },

  // ---------- PARTIE 3 : L'ère de l'IA ----------
  {
    part: 3, slide: 28,
    q: "Quelle part de l'IA dans les charges des data centers est prévue d'ici 2030 (contre 25 % en 2025) ?",
    choices: ["35 %", "50 %", "65 %", "80 %"],
    answer: 1,
    explain: "25 % → 50 % entre 2025 et 2030."
  },
  {
    part: 3, slide: 28,
    q: "Quelle densité électrique par rack caractérise une infrastructure « prête pour l'IA » ?",
    choices: ["8 à 12 kW", "20 à 40 kW", "40 à 100+ kW", "200 kW et plus"],
    answer: 2,
    explain: "40–100+ kW par rack pour une infrastructure IA-ready."
  },
  {
    part: 3, slide: 28,
    q: "Quelle proportion des nouveaux sites sera en refroidissement liquide d'ici 2030 ?",
    choices: ["50 %", "65 %", "80 %", "95 %"],
    answer: 2,
    explain: "80 % des nouveaux sites en refroidissement liquide d'ici 2030."
  },
  {
    part: 3, slide: 28,
    q: "Quel est l'objectif européen de capacité de calcul ?",
    choices: ["La doubler en 10 ans", "La tripler en 5 à 7 ans", "La quadrupler en 3 ans", "La multiplier par 10 d'ici 2035"],
    answer: 1,
    explain: "Objectif européen : tripler la capacité de calcul en 5 à 7 ans (×3)."
  },
  {
    part: 3, slide: 28,
    q: "Quand l'inférence devrait-elle dépasser l'entraînement comme première demande en Europe ?",
    choices: ["Fin 2026 – 2027", "En 2025", "Vers 2030", "Jamais"],
    answer: 0,
    explain: "L'inférence en temps réel devrait dépasser l'entraînement comme première demande d'ici fin 2026 – 2027."
  },
  {
    part: 3, slide: 28,
    q: "Que sont les « néoclouds » ?",
    choices: [
      "Des clouds souverains européens",
      "Des opérateurs qui louent des GPU à la demande (leurs signatures de capacité ont presque triplé en 2025)",
      "Des data centers alimentés 100 % en renouvelable",
      "Des clusters d'inférence en edge"
    ],
    answer: 1,
    explain: "Les néoclouds louent des GPU à la demande et ont presque triplé leurs signatures de capacité en 2025."
  },
  {
    part: 3, slide: 29,
    q: "De combien la densité par rack a-t-elle augmenté en quinze ans ?",
    choices: ["×3", "×7", "×14", "×50"],
    answer: 2,
    explain: "La densité par rack a été multipliée par 14 en quinze ans (Labo LLM, d'après Tom's Hardware)."
  },
  {
    part: 3, slide: 29,
    q: "À volume égal, combien de fois l'eau transporte-t-elle plus d'énergie que l'air ?",
    choices: ["≈ 350 fois", "≈ 3 500 fois", "≈ 35 000 fois", "≈ 4 fois"],
    answer: 1,
    explain: "À volume égal, l'eau transporte environ 3 500 fois plus d'énergie que l'air."
  },
  {
    part: 3, slide: 29,
    q: "Un rack de 120 kW représente combien de fois un rack d'entreprise classique (8–12 kW) ?",
    choices: ["2 à 3 fois", "5 à 8 fois", "10 à 15 fois", "20 à 30 fois"],
    answer: 2,
    explain: "120 kW, c'est 10 à 15 fois un rack d'entreprise classique (8 à 12 kW)."
  },
  {
    part: 3, slide: 30,
    q: "Combien pèse environ un rack NVL72 complet ?",
    choices: ["≈ 500 kg", "≈ 900 kg", "≈ 1 360 kg", "≈ 2 500 kg"],
    answer: 2,
    explain: "≈ 1 360 kg : planchers et manutention à reconcevoir."
  },
  {
    part: 3, slide: 30,
    q: "Que sont les « charges oscillantes » créées par l'IA ?",
    choices: [
      "Les vibrations des ventilateurs",
      "Les variations de puissance de l'entraînement synchronisé qui perturbent le réseau",
      "Les oscillations des groupes froids",
      "Les mouvements des racks en manutention"
    ],
    answer: 1,
    explain: "L'entraînement synchronisé crée des variations de puissance qui perturbent le réseau — d'où le stockage multi-échelle (condensateurs + batteries)."
  },
  {
    part: 3, slide: 31,
    q: "Que signifie FLAP-D ?",
    choices: [
      "France, Luxembourg, Allemagne, Portugal, Danemark",
      "Francfort, Londres, Amsterdam, Paris, Dublin",
      "Fibre, Latence, Alimentation, Puissance, Densité",
      "Free cooling, Liquide, Air, PUE, DCIM"
    ],
    answer: 1,
    explain: "FLAP-D = Francfort, Londres, Amsterdam, Paris, Dublin — les grandes métropoles de l'inférence."
  },
  {
    part: 3, slide: 31,
    q: "Où privilégie-t-on l'implantation des sites d'entraînement IA ?",
    choices: [
      "Au cœur des métropoles FLAP-D",
      "Dans les régions à énergie renouvelable abondante et économique (Nordics, Europe du Sud)",
      "Près des points d'échange Internet",
      "En zone montagnarde"
    ],
    answer: 1,
    explain: "Entraînement : Nordics, Europe du Sud — contrainte dominante = puissance disponible et refroidissement. Inférence : proche des utilisateurs (FLAP-D, edge) — contrainte = latence et connectivité."
  },
  {
    part: 3, slide: 32,
    q: "Que contient un rack GB200 NVL72 ?",
    choices: ["72 GPU Blackwell + 36 CPU Grace", "36 GPU Blackwell + 72 CPU Grace", "72 GPU + 72 CPU", "8 GPU + 2 CPU"],
    answer: 0,
    explain: "72 GPU Blackwell + 36 CPU Grace dans un seul rack (domaine NVLink de 72 GPU)."
  },
  {
    part: 3, slide: 32,
    q: "Quelle est la performance IA d'un rack GB200 NVL72 ?",
    choices: ["0,7 EFLOPS", "1,4 EFLOPS", "14 EFLOPS", "140 EFLOPS"],
    answer: 1,
    explain: "1,4 EFLOPS de performance IA, avec 30 To de mémoire rapide et 130 To/s de bande passante NVLink."
  },
  {
    part: 3, slide: 32,
    q: "Quelle puissance nominale et quel refroidissement pour un rack GB200 NVL72 ?",
    choices: [
      "≈ 40 kW · air confiné",
      "≈ 80 kW · rear-door",
      "≈ 120 kW (130–132 kW en charge soutenue) · 100 % liquide direct-to-chip obligatoire",
      "≈ 250 kW · immersion à deux phases"
    ],
    answer: 2,
    explain: "≈ 120 kW nominal (130–132 kW en charge soutenue), refroidissement 100 % liquide direct-to-chip obligatoire."
  },
  {
    part: 3, slide: 33,
    q: "Que désigne le « scale-up » du réseau IA ?",
    choices: [
      "Relier des data centers entre eux",
      "Connecter les GPU dans le rack et le domaine NVLink, comme un seul GPU",
      "Ajouter des racks au cluster",
      "Monter en fréquence les GPU"
    ],
    answer: 1,
    explain: "Scale-up : dans le rack (72 GPU connectés comme un seul, liaisons cuivre très courte portée). Scale-out : entre racks (InfiniBand / Spectrum-X). Scale-across : entre data centers (Spectrum-XGS)."
  },
  {
    part: 3, slide: 33,
    q: "Quelle carte réseau à 800 Gb/s est citée pour le scale-out ?",
    choices: ["ConnectX-9", "BlueField-4", "Mellanox CX-7", "Pensando DPU"],
    answer: 0,
    explain: "Scale-out : InfiniBand ou Ethernet Spectrum-X, cartes ConnectX-9 à 800 Gb/s."
  },
  {
    part: 3, slide: 34,
    q: "Quel est l'intérêt principal du 800 VDC ?",
    choices: [
      "Moins de conversions AC/DC : meilleure efficacité, moins de matériaux, racks de plus de 1 MW",
      "Augmenter la tension de sécurité",
      "Remplacer les batteries",
      "Supprimer le refroidissement liquide"
    ],
    answer: 0,
    explain: "Distribution native en courant continu : moins de conversions (rectifieur/SST → bus 800 VDC → DC/DC 64:1 → 12 V pour le GPU)."
  },
  {
    part: 3, slide: 34,
    q: "Quel rapport de conversion DC/DC est cité pour alimenter les GPU en 800 VDC ?",
    choices: ["16:1", "32:1", "64:1 (800 → 12 V)", "128:1"],
    answer: 2,
    explain: "DC/DC 64:1 : 800 → 12 V."
  },
  {
    part: 3, slide: 34,
    q: "Quels acteurs de l'écosystème 800 VDC sont cités ?",
    choices: [
      "Vertiv (MGX 800 VDC), ABB (portefeuille DC), Delta (in-row 660 kW, SST), Foxconn (site 40 MW)",
      "Legrand, Eaton, Riello, Socomec",
      "Nexans, Prysmian, Corning, CommScope",
      "Equinix, Data4, Scaleway, OVHcloud"
    ],
    answer: 0,
    explain: "Écosystème 800 VDC : Vertiv (architecture MGX), ABB (portefeuille DC 2026), Delta (in-row 660 kW, SST), Foxconn (site 40 MW)."
  },
  {
    part: 3, slide: 35,
    q: "Quelle capacité annoncent les CDU en rangée de Delta Electronics ?",
    choices: ["660 kW", "1 MW", "3,6 MW", "10 MW"],
    answer: 2,
    explain: "CDU haute capacité en rangée jusqu'à 3,6 MW annoncés (Delta), en version liquide-air ou liquide-liquide. (660 kW = l'in-row 800 VDC.)"
  },
  {
    part: 3, slide: 35,
    q: "Quelle valeur basse de PUE est annoncée avec une CDU liquide-air (60 kW/rack) ?",
    choices: ["1,10", "1,19", "1,25", "1,36"],
    answer: 1,
    explain: "PUE 1,19 annoncé pour un conteneur de 60 kW/rack avec CDU liquide-air."
  },
  {
    part: 3, slide: 36,
    q: "Quelle charge au sol EcoDataCenter prévoit-elle pour ses zones IA (contre 2 200 kg/m²) ?",
    choices: ["4 000 kg/m²", "6 000 kg/m²", "8 000 kg/m²", "12 000 kg/m²"],
    answer: 2,
    explain: "Planchers renforcés : de 2 200 à 8 000 kg/m² chez EcoDataCenter."
  },
  {
    part: 3, slide: 36,
    q: "Quels essais spécifiques le refroidissement liquide ajoute-t-il au chantier ?",
    choices: ["Essais de sélectivité électrique", "Rinçage et essais d'étanchéité, commissioning liquide", "Tests de charge des batteries", "Mesures acoustiques"],
    answer: 1,
    explain: "Domaine refroidissement IA : CDU, collecteurs, raccords rapides, boucle secondaire → rinçage, essais d'étanchéité, commissioning liquide."
  },
  {
    part: 3, slide: 37,
    q: "Quelle plage de densité caractérisait l'époque H100 (2020-2023) ?",
    choices: ["8 à 12 kW/rack", "20 à 40 kW/rack", "60 à 90 kW/rack", "120 à 140 kW/rack"],
    answer: 1,
    explain: "H100 DGX (Hopper) : 20 à 40 kW/rack — c'est le seuil de bascule de l'air vers le liquide."
  },
  {
    part: 3, slide: 37,
    q: "Que prévoit la feuille de route pour Rubin Ultra · Kyber (2027 et après) ?",
    choices: [
      "576 GPU Rubin Ultra reliés, 800 VDC, immersion envisagée",
      "72 GPU en air confiné",
      "Un retour au 415 VAC",
      "L'abandon du liquide"
    ],
    answer: 0,
    explain: "Rubin Ultra · Kyber : 576 GPU reliés, 800 VDC, immersion envisagée (l'immersion pourrait décoller entre 2027 et 2028 selon TrendForce)."
  },
  {
    part: 3, slide: 38,
    q: "Quelle est la recommandation PMO n°1 pour un projet « IA-ready » ?",
    choices: ["Acheter tôt les GPU", "Sécuriser la puissance d'abord (raccordement, calendrier réseau, PPA)", "Choisir le fournisseur de racks", "Négocier le PUE contractuel"],
    answer: 1,
    explain: "1) Sécuriser la puissance d'abord — le premier chemin critique. Suivent : densité cible, liquide dès la conception, 800 VDC, achats anticipés, commissioning IA."
  },
  {
    part: 3, slide: 38,
    q: "Que recommande le PMO pour la densité cible ?",
    choices: [
      "Un rack moyen homogène",
      "Prévoir des zones haute densité évolutives plutôt qu'un rack moyen",
      "Maximiser partout à 140 kW",
      "Reporter la décision au commissioning"
    ],
    answer: 1,
    explain: "Recommandation n°2 : fixer la densité cible — des zones haute densité évolutives plutôt qu'un rack moyen."
  },
  {
    part: 3, slide: 38,
    q: "Pourquoi acheter tôt les équipements à délais longs ?",
    choices: [
      "Pour bénéficier de remises",
      "Commandes anticipées, contrats-cadres et double sourcing face aux délais et prix volatils",
      "Pour éviter le commissioning",
      "Parce que les normes 800 VDC sont finalisées"
    ],
    answer: 1,
    explain: "Recommandation n°5 : commandes anticipées, contrats-cadres, double sourcing pour les équipements longs (transfos, groupes, UPS, chillers)."
  }
];

// ---------- VRAI / FAUX ----------
const VRAI_FAUX = [
  { part: 1, slide: 4, q: "Un data center transforme de l'électricité en calcul, stockage et réseau, 24 h/24 et 365 j/an.", answer: true, explain: "C'est le cœur du métier : de l'énergie en service numérique, en continu." },
  { part: 1, slide: 4, q: "Le marché européen des data centers croît d'environ 10 % par an.", answer: true, explain: "≈ 23 GW de capacité en 2025, croissance annuelle ≈ 10 %." },
  { part: 1, slide: 6, q: "La directive EED impose un reporting d'efficacité énergétique aux data centers.", answer: true, explain: "EED (Energy Efficiency Directive) : reporting ; NIS2 et CER : résilience." },
  { part: 1, slide: 7, q: "Un Tier II offre la maintenance sans arrêt de service.", answer: false, explain: "La maintenance sans arrêt est la caractéristique du Tier III (N+1). Le Tier II n'a qu'une redondance N+1 partielle (≈ 22 h d'arrêt/an)." },
  { part: 1, slide: 7, q: "En Europe, la norme EN 50600 définit des classes de disponibilité de 1 à 4.", answer: true, explain: "Équivalent européen des Tiers de l'Uptime Institute." },
  { part: 1, slide: 8, q: "En architecture 2N, chaque serveur est alimenté par deux chemins indépendants A et B.", answer: true, explain: "Une maintenance ou une panne n'interrompt pas le service." },
  { part: 1, slide: 8, q: "Le STS bascule automatiquement vers les groupes électrogènes.", answer: false, explain: "Le STS est une bascule statique de source ; c'est l'ATS (Automatic Transfer Switch) qui gère la bascule vers les groupes en secours longue durée." },
  { part: 1, slide: 9, q: "La vigilance PMO pour les batteries porte notamment sur la sécurité incendie, l'espace et la maintenance.", answer: true, explain: "Sécurité incendie, espace, maintenance : les trois points de vigilance cités." },
  { part: 1, slide: 10, q: "Le circuit de refroidissement comprend trois boucles : salle, eau glacée du bâtiment, et rejet/réutilisation.", answer: true, explain: "Trois boucles interconnectées, du rack jusqu'au réseau de chaleur." },
  { part: 1, slide: 11, q: "La porte échangeuse (rear-door) couvre une zone de transition d'environ 20 à 40 kW par rack.", answer: true, explain: "Le rear-door est la zone de transition entre l'air (4–20 kW) et le direct-to-chip (≥ 40 kW)." },
  { part: 1, slide: 11, q: "L'immersion consiste à plonger les serveurs dans un fluide diélectrique, en 1 ou 2 phases.", answer: true, explain: "Immersion monophasée ou biphasée : très haute densité." },
  { part: 1, slide: 13, q: "Un PUE de 1,36 signifie qu'environ 36 % de l'énergie du site va aux infrastructures (froid, pertes).", answer: true, explain: "PUE = énergie totale ÷ énergie IT ; l'excédent au-dessus de 1 correspond aux infrastructures." },
  { part: 2, slide: 16, q: "Le PMO conçoit et contrôle les plans d'exécution des lots.", answer: false, explain: "C'est le rôle de l'ingénierie / maîtrise d'œuvre. Le PMO assure planning, interfaces, risques et reporting." },
  { part: 2, slide: 18, q: "Vertiv est un acteur européen spécialisé uniquement dans le froid.", answer: false, explain: "Vertiv est américain et couvre l'alimentation ET le refroidissement, avec l'architecture 800 VDC de référence avec NVIDIA." },
  { part: 2, slide: 19, q: "Alfa Laval fabrique des échangeurs à plaques.", answer: true, explain: "Alfa Laval (Suède) : échangeurs à plaques ; Munters : refroidissement adiabatique et évaporatif." },
  { part: 2, slide: 20, q: "Les hyperscalers conçoivent leurs propres ASIC pour l'inférence et l'entraînement.", answer: true, explain: "Puces maison des hyperscalers pour l'inférence et l'entraînement." },
  { part: 2, slide: 22, q: "Le cuivre Cat6A et la fibre OM4/OS2 relèvent de la couche 2 du modèle OSI.", answer: false, explain: "C'est la couche 1 (physique). La couche 2 concerne les commutateurs, NIC, VLAN/VXLAN et InfiniBand." },
  { part: 2, slide: 23, q: "F5 et NetScaler sont des répartiteurs de charge applicative.", answer: true, explain: "ADC (Application Delivery Controller) en couche 4." },
  { part: 2, slide: 25, q: "Data4 est un opérateur de colocation français.", answer: true, explain: "Data4 (FR), aux côtés d'Equinix, Digital Realty, OVHcloud et Scaleway." },
  { part: 2, slide: 26, q: "Le jalon « Achats » doit être bouclé avant la conception.", answer: false, explain: "L'ordre est : faisabilité → conception (design gelé) → achats. Les commandes suivent la conception." },
  { part: 3, slide: 28, q: "98 % des responsables IT prévoient un mix colocation + cloud public.", answer: true, explain: "Chiffre cité pour les architectures hybrides." },
  { part: 3, slide: 30, q: "Un rack NVL72 pèse environ 1 360 kg, ce qui impose de reconcevoir planchers et manutention.", answer: true, explain: "Un des six nouveaux défis de conception." },
  { part: 3, slide: 32, q: "Le rack GB200 NVL72 peut fonctionner en refroidissement par air.", answer: false, explain: "Le refroidissement 100 % liquide direct-to-chip est obligatoire (≈ 120 kW, 130–132 kW en charge soutenue)." },
  { part: 3, slide: 33, q: "Le « scale-across » relie plusieurs data centers en un seul cluster logique (Spectrum-XGS).", answer: true, explain: "Troisième niveau du réseau IA : scale-up (rack), scale-out (cluster), scale-across (sites)." },
  { part: 3, slide: 34, q: "Le 800 VDC impose davantage de conversions AC/DC que l'architecture actuelle.", answer: false, explain: "C'est l'inverse : moins de conversions (rectifieur/SST → bus 800 VDC → DC/DC), donc meilleure efficacité et racks de plus de 1 MW." },
  { part: 3, slide: 35, q: "L'eau transporte environ 3 500 fois plus d'énergie que l'air à volume égal.", answer: true, explain: "Argument physique clé du passage au liquide." },
  { part: 3, slide: 35, q: "Le plateau Vera Rubin NVL72 est refroidi 100 % par liquide et remplace les câbles par un midplane.", answer: true, explain: "Direct-to-chip généralisé, réseau 800 Gb/s, plus de 50 partenaires MGX." },
  { part: 3, slide: 38, q: "Le liquide ne doit être intégré qu'après la mise en service.", answer: false, explain: "Recommandation n°3 : intégrer le liquide dès la conception (boucle secondaire, CDU, espaces, rinçage, essais d'étanchéité)." }
];

// ---------- FLASHCARDS (révision) ----------
const FLASHCARDS = [
  { front: "PUE", back: "Power Usage Effectiveness = énergie totale du site ÷ énergie IT. Moyenne UE : 1,36 ; basse annoncée liquide : 1,19. Plus proche de 1 = mieux." },
  { front: "WUE", back: "Water Usage Effectiveness : litres d'eau consommés par kWh d'énergie IT. Enjeu croissant avec les systèmes évaporatifs." },
  { front: "Chaîne d'alimentation", back: "Réseau HTA → transfo HTA/BT (20 kV → 400 V) → TGBT → UPS + batteries → RPP/busway → PDU de rack → serveurs. Groupes électrogènes en secours via ATS." },
  { front: "Continuité en 3 temps", back: "1) Onduleurs et batteries (secondes à minutes) ; 2) Groupes électrogènes (heures) ; 3) Retour réseau." },
  { front: "Redondance", back: "N = juste le nécessaire · N+1 = un module de secours · 2N = deux chaînes A/B indépendantes." },
  { front: "Tiers I à IV (arrêt max/an)", back: "I : ≈ 28,8 h (99,671 %) · II : ≈ 22 h (99,741 %) · III : ≈ 1,6 h (99,982 %) · IV : ≈ 26 min (99,995 %)." },
  { front: "Frontières de densité", back: "Air confiné : 4–20 kW/rack · Rear-door : 20–40 kW · Direct-to-chip : ≥ 40 jusqu'à 120–140 kW · Immersion : très haute densité." },
  { front: "Circuit de refroidissement", back: "Serveurs → air ou liquide (allées, cold plates) → CRAH/CDU → boucle d'eau glacée → groupes froids / dry-coolers → rejet ou réseau de chaleur." },
  { front: "Free cooling", back: "Quand l'air extérieur est assez frais, les groupes froids sont évités : forte baisse de consommation du circuit de froid." },
  { front: "REX OVH (2018)", back: "« 30 % d'air + 70 % d'eau » : ≈ 70 % de la chaleur du serveur captée par un liquide caloporteur, sans climatisation." },
  { front: "Six enjeux d'un projet", back: "Disponibilité · Efficacité énergétique · Accès à la puissance (1re barrière) · Délais & chaîne d'appro · Réglementation (EED, NIS2, CER) · Souveraineté & durabilité." },
  { front: "PMO", back: "Project Management Office : planning · interfaces · risques · reporting, au centre de l'écosystème (MOA, ingénierie, entreprises, réseau, commissioning)." },
  { front: "Jalons de gouvernance", back: "Faisabilité → Conception → Achats → Construction → Commissioning (L1 à L5) → Mise en service." },
  { front: "Cinq freins (RLB 2026)", back: "Accès à la puissance (1re barrière) · Permis · Chaîne d'approvisionnement · IA (densité, froid, conception) · Compétences." },
  { front: "Écosystème alimentation", back: "Schneider Electric (Galaxy 10–1 500 kW, APC, EcoStruxure) · ABB (CH) · Eaton (Tripp Lite) · Vertiv (800 VDC) · Legrand (Starline, Raritan) · Socomec, Siemens, Riello · Groupes : Rolls-Royce mtu, Kohler-SDMO." },
  { front: "Écosystème refroidissement", back: "Vertiv · Schneider Uniflair · Stulz & Rittal (DE) · Munters & Alfa Laval (SE) · Immersion : Submer, Asperitas · CDU : CoolIT, nVent · OVHcloud (water-cooling depuis 2003)." },
  { front: "OSI en bref", back: "L1 physique (câblage, optique) · L2 liaison (switches, InfiniBand) · L3 réseau (routeurs, BGP, IX) · L4 transport (ADC, pare-feu, DPU) · L5 session (VPN, PAM, IAM) · L6 présentation (TLS, PKI, HSM) · L7 application (OS, hyperviseurs, DCIM)." },
  { front: "FLAP-D", back: "Francfort, Londres, Amsterdam, Paris, Dublin — métropoles de l'inférence (contrainte : latence et connectivité)." },
  { front: "Entraînement vs inférence", back: "Entraînement : Nordics / Europe du Sud (énergie abondante, puissance et froid). Inférence : proche des utilisateurs (FLAP-D, edge) ; dépasse l'entraînement fin 2026–2027 en Europe." },
  { front: "Chiffres IA 2030", back: "IA : 25 % → 50 % des charges · 40–100+ kW/rack · 80 % des nouveaux sites en liquide · capacité de calcul ×3 en 5–7 ans." },
  { front: "GB200 NVL72", back: "72 GPU Blackwell + 36 CPU Grace · 1,4 EFLOPS · 30 To mémoire · 130 To/s NVLink · ≈ 120 kW (130–132 en charge) · ≈ 1 360 kg · 100 % liquide direct-to-chip." },
  { front: "Scale-up / scale-out / scale-across", back: "Scale-up : NVLink dans le rack (cuivre court) · Scale-out : InfiniBand / Spectrum-X, ConnectX-9 800 Gb/s · Scale-across : Spectrum-XGS entre sites." },
  { front: "800 VDC", back: "Rectifieur/SST → bus 800 VDC (+ stockage multi-échelle) → DC/DC 64:1 (800 → 12 V) → GPU. Moins de conversions, racks > 1 MW. Vertiv MGX, ABB DC 2026, Delta in-row 660 kW, Foxconn 40 MW." },
  { front: "Feuille de route NVIDIA", back: "H100 (2020-23) : 20–40 kW · GB200 NVL72 (2024-26) : 120–140 kW liquide · Vera Rubin (2026) : 100 % liquide, 800 Gb/s · Rubin Ultra · Kyber (2027+) : 576 GPU, 800 VDC, immersion envisagée." },
  { front: "Six nouveaux défis de conception", back: "Puissance ferme · Densité thermique (120–140 kW) · Poids (NVL72 ≈ 1 360 kg) · Charges oscillantes · Réglementation (Cloud and AI Development Act) · Chaleur & durabilité." },
  { front: "Recommandations PMO IA-ready", back: "1. Sécuriser la puissance · 2. Fixer la densité cible (zones évolutives) · 3. Liquide dès la conception · 4. Préparer le 800 VDC · 5. Acheter tôt les équipements longs · 6. Planifier le commissioning IA." },
  { front: "Eau vs air", back: "À volume égal, l'eau transporte ≈ 3 500 fois plus d'énergie que l'air. 120 kW = 10 à 15 fois un rack d'entreprise (8–12 kW). Densité ×14 en 15 ans." }
];

// ---------- GLOSSAIRE (acronyme → signification) ----------
const GLOSSAIRE = [
  ["HTA", "Haute Tension A : réseau de 1 à 50 kV"],
  ["BT", "Basse Tension : 1 kV et moins"],
  ["MT", "Moyenne Tension : équivalent international de HTA"],
  ["TGBT", "Tableau Général Basse Tension"],
  ["UPS", "Uninterruptible Power Supply : onduleur"],
  ["ATS", "Automatic Transfer Switch : bascule automatique de source"],
  ["STS", "Static Transfer Switch : bascule statique de source"],
  ["PDU", "Power Distribution Unit : distribution de rack"],
  ["RPP", "Remote Power Panel : armoire de distribution de rangée"],
  ["SST", "Solid State Transformer : transformateur statique"],
  ["PPA", "Power Purchase Agreement : contrat d'achat d'électricité"],
  ["CRAH", "Computer Room Air Handler : unité de traitement d'air"],
  ["CDU", "Coolant Distribution Unit : distribution de liquide"],
  ["CVC", "Chauffage, Ventilation, Climatisation"],
  ["GTB", "Gestion Technique du Bâtiment"],
  ["BMS", "Building Management System : équivalent anglais de GTB"],
  ["DCIM", "Data Center Infrastructure Management : supervision"],
  ["PUE", "Power Usage Effectiveness : énergie totale / énergie IT"],
  ["WUE", "Water Usage Effectiveness : litres d'eau par kWh IT"],
  ["PMO", "Project Management Office : pilotage de projet"],
  ["NIS2", "Network and Information Security 2 : directive UE cybersécurité"],
  ["CER", "Critical Entities Resilience : directive UE résilience"],
  ["EED", "Energy Efficiency Directive : directive efficacité énergétique"],
  ["EN 50600", "Norme européenne des infrastructures de data centers"],
  ["EUDCA", "European Data Centre Association"],
  ["OCP", "Open Compute Project : standards matériels ouverts"],
  ["ANSSI", "Agence nationale de la sécurité des systèmes d'information"],
  ["RTE", "Réseau de transport d'électricité (France)"],
  ["FLAP-D", "Francfort, Londres, Amsterdam, Paris, Dublin"],
  ["CPU", "Central Processing Unit : processeur"],
  ["GPU", "Graphics Processing Unit : accélérateur de calcul"],
  ["ASIC", "Application-Specific Integrated Circuit : puce dédiée"],
  ["DPU", "Data Processing Unit : puce de traitement réseau"],
  ["NIC", "Network Interface Card : carte réseau"],
  ["SAN", "Storage Area Network : réseau de stockage bloc"],
  ["NAS", "Network Attached Storage : stockage fichier en réseau"],
  ["NVMe", "Non-Volatile Memory express : flash rapide"],
  ["OSI", "Open Systems Interconnection : modèle à 7 couches"],
  ["VLAN", "Virtual Local Area Network : réseau local virtuel"],
  ["VXLAN", "Virtual eXtensible LAN : VLAN étendu sur réseau L3"],
  ["BGP", "Border Gateway Protocol : protocole de routage"],
  ["ECMP", "Equal-Cost Multi-Path : routage sur chemins équivalents"],
  ["DCI", "Data Center Interconnect : liaison entre sites"],
  ["MPO", "Multi-fiber Push-On : connecteur multi-fibres"],
  ["ADC", "Application Delivery Controller : répartiteur de charge"],
  ["InfiniBand", "Réseau haut débit et faible latence pour le calcul"],
  ["TLS", "Transport Layer Security : chiffrement des échanges"],
  ["PKI", "Public Key Infrastructure : gestion des certificats"],
  ["HSM", "Hardware Security Module : module de sécurité matériel"],
  ["VPN", "Virtual Private Network : réseau privé virtuel"],
  ["ZTNA", "Zero Trust Network Access : accès « zéro confiance »"],
  ["PAM", "Privileged Access Management : accès à privilèges"],
  ["IAM", "Identity and Access Management : identités et accès"],
  ["NVL72", "Domaine NVLink de 72 GPU dans un rack"],
  ["NVLink", "Interconnexion très haut débit entre GPU (NVIDIA)"],
  ["MGX", "Architecture de serveurs modulaires de NVIDIA"],
  ["EFLOPS", "10 puissance 18 opérations flottantes par seconde"],
  ["REX", "Retour d'expérience"],
  ["L1 à L5", "Niveaux de commissioning, de l'usine à l'essai intégré"]
];
