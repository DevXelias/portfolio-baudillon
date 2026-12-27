// Données des projets du portfolio d'Alexis Baudillon.
// Pour ajouter un projet, copiez un bloc ci-dessous et placez vos médias dans assets/.
// Note : les chemins correspondent exactement à vos sous-dossiers Google Drive 'Site Portfolio'.

const PROJECTS = [
  {
    "id": "shader-vr",
    "title": "Shader en réalité virtuelle",
    "role": "Tech Artist / Développeur Unity",
    "year": "2026",
    "type": "Shader / VR",
    "platform": "Casque de réalité virtuelle",
    "categories": [
      "shader-3d",
      "unity"
    ],
    "tech": [
      "Unity",
      "ShaderLab",
      "HLSL",
      "VR"
    ],
    "caption": "Démo en réalité virtuelle — réglage dynamique du noise",
    "summary": "Écriture sur tableau en VR avec un shader ShaderLab / HLSL reproduisant les imperfections du tracé via un noise paramétrable.",
    "description": "J'ai développé en réalité virtuelle la possibilité d'écrire sur un tableau.\n\nEn ShaderLab et HLSL, j'ai conçu un shader censé reproduire les imperfections de l'écriture avec un bruit (noise) dont il est possible d'ajuster l'intensité en temps réel, comme démontré dans la vidéo.",
    "cover": "assets/Shader/image_2026-02-22_122922581.png",
    "media": [
      {
        "type": "video",
        "src": "assets/Shader/DemoDrawInVr.mp4",
        "label": "Vidéo Démo VR"
      },
      {
        "type": "image",
        "src": "assets/Shader/image_2026-02-22_122922581.png",
        "alt": "Rendu du shader d'écriture en réalité virtuelle"
      }
    ],
    "links": []
  },
  {
    "id": "lulus-bubbles",
    "title": "Lulu's Bubbles",
    "award": "Coup de cœur du jury — GGJ Var 2025",
    "role": "Développeur Gameplay",
    "year": "2025",
    "type": "Platformer",
    "platform": "PC",
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "2D Animation",
      "Gameplay"
    ],
    "caption": "Combat de boss",
    "summary": "Platformer 2D réalisé lors de la Global Game Jam Var 2025 : boss final, intégration complète des animations et mécaniques de tir/déplacement.",
    "description": "Je me suis attelé au développement du combat face au boss final. Je me suis aussi occupé de toutes les intégrations des animations : notre artiste nous envoyait des sprites et je me chargeais de les animer dans Unity.\n\nJ'ai également aidé au développement de la mécanique de tir et de déplacement.",
    "cover": "assets/Lulu/Capture d'écran 2025-01-27 154604.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154604.png",
        "alt": "Lulu's Bubbles — capture 1"
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154647.png",
        "alt": "Lulu's Bubbles — capture 2"
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154748.png",
        "alt": "Lulu's Bubbles — capture 3"
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 155659.png",
        "alt": "Lulu's Bubbles — combat de boss"
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 155850.png",
        "alt": "Lulu's Bubbles — capture 5"
      }
    ],
    "links": [
      {
        "label": "Jouer sur Global Game Jam",
        "url": "https://globalgamejam.org/games/2025/lulus-bubbles-5",
        "primary": true
      }
    ]
  },
  {
    "id": "attack-of-the-clones",
    "title": "Attack Of The Clones",
    "role": "Développeur Gameplay / UI / Sound Design",
    "year": "2025",
    "type": "Hack and Slash",
    "platform": "PC",
    "categories": [
      "unreal"
    ],
    "tech": [
      "Unreal Engine",
      "Blueprint",
      "Behavior Trees",
      "UI"
    ],
    "caption": "Renvoyez les coups avec votre sabre",
    "summary": "Hack and Slash sous Unreal Engine : renvoi de tirs de blaster au sabre, IA par Behavior Trees et combat de boss face à un Jedi.",
    "description": "Attack of the Clones est un jeu où vous devez vous venger d'un Jedi vous ayant fait du mal par le passé. Pour cela, vous devrez arriver à bout des clones qui le protègent en renvoyant leurs tirs de blaster avec votre sabre ou en les attaquant directement. Récupérez ensuite les badges et avancez dans le niveau pour un combat d'anthologie face au Jedi ! Attention, celui-ci a plusieurs attaques à son arc et peut même esquiver vos coups.\n\nVous pouvez modifier la langue dans les options.\n\nJ'ai développé toutes les mécaniques du jeu, ce qui m'a permis de me familiariser avec Unreal Engine, le Blueprint et tout particulièrement les Behavior Trees.",
    "cover": "assets/AOTC/image_2025-06-24_110326241.png",
    "media": [
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_110326241.png",
        "alt": "Attack Of The Clones — scène principale"
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_110427822.png",
        "alt": "Attack Of The Clones — dialogue DarthKelvor"
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_110654969.png",
        "alt": "Attack Of The Clones — combat"
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_111116100.png",
        "alt": "Attack Of The Clones — gameplay"
      }
    ],
    "links": []
  },
  {
    "id": "head-war",
    "title": "Head War",
    "role": "Développeur Gameplay / UI",
    "year": "2025",
    "type": "Jeu AR",
    "platform": "Android",
    "categories": [
      "unity",
      "mobile"
    ],
    "tech": [
      "Unity",
      "C#",
      "Vuforia",
      "AR",
      "Android"
    ],
    "caption": "Personnalisation des ennemis",
    "summary": "Jeu mobile en réalité augmentée avec Unity & Vuforia : tir, score et persistance des objets AR hors champ de l'image cible.",
    "description": "Dans Head War, détruisez un maximum de têtes présentes dans le monde réel depuis votre téléphone dans un temps défini pour remporter la partie !\n\nJe me suis attelé au développement du tir de balle ainsi que du score. J'ai appris à prendre en main Vuforia et j'ai développé un script permettant de continuer à voir les objets AR y compris lorsque le téléphone ne se focalise plus sur l'image censée les faire apparaître.",
    "cover": "assets/HeadWar/image_2025-06-24_103015009_edited.jpg",
    "media": [
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103015009_edited.jpg",
        "alt": "Head War — aperçu 1"
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103238985_edited.jpg",
        "alt": "Head War — aperçu 2"
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103947627.png",
        "alt": "Head War — personnalisation des ennemis"
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_104044650.png",
        "alt": "Head War — interface"
      }
    ],
    "links": []
  },
  {
    "id": "pirates-de-letang",
    "title": "Pirates de l'étang",
    "role": "Développeur Gameplay",
    "year": "2024",
    "type": "Rogue-Like",
    "platform": "PC",
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "Gameplay",
      "UI"
    ],
    "caption": "Améliorez votre équipement pour espérer un meilleur score !",
    "summary": "Rogue-like PC : mouvements, transitions de scènes, système de combat, boutique/améliorations et intégration complète des animations.",
    "description": "Je me suis occupé du développement du mouvement du personnage, de son déplacement à travers les scènes, des interactions avec le marchand, du système de combat, de l'amélioration de certaines capacités ainsi que de certains éléments d'UI.\n\nJ'ai aussi implémenté toutes les animations présentes dans le jeu.",
    "cover": "assets/Pirates/image_2025-02-02_184050440.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Pirates/image_2025-02-02_184050440.png",
        "alt": "Pirates de l'étang — visuel principal"
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 100659.png",
        "alt": "Pirates de l'étang — capture 1"
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 100715.png",
        "alt": "Pirates de l'étang — capture 2"
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 131401.png",
        "alt": "Pirates de l'étang — capture 3"
      }
    ],
    "links": [
      {
        "label": "Jouer sur Itch.io",
        "url": "https://ryzerox0.itch.io/pirates-de-letang",
        "primary": true
      }
    ]
  },
  {
    "id": "shards-of-identity",
    "title": "Shards of Identity",
    "role": "Développeur Gameplay",
    "year": "2024",
    "type": "Puzzle-Game",
    "platform": "PC",
    "categories": [
      "unity",
      "shader-3d"
    ],
    "tech": [
      "Unity",
      "C#",
      "Blender",
      "UV Mapping"
    ],
    "caption": "Trouvez un moyen de poser la sphère sur la base pour sortir !",
    "summary": "Puzzle-game 3D avec mécanique de portails, contrôle du personnage et texturage du niveau via UV maps sous Blender.",
    "description": "Je me suis occupé des déplacements du personnage et de la mécanique de portails, qui m'a donné du fil à retordre !\n\nJ'ai aussi texturé le niveau en manipulant les UV maps sur Blender.",
    "cover": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180226.png",
    "media": [
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180226.png",
        "alt": "Shards of Identity — capture 1"
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180246.png",
        "alt": "Shards of Identity — capture 2"
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180257.png",
        "alt": "Shards of Identity — capture 3"
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180327.png",
        "alt": "Shards of Identity — capture 4"
      }
    ],
    "links": []
  },
  {
    "id": "balance-ton-archetype",
    "title": "Balance ton archétype",
    "role": "Développeur Gameplay / Chef de projet",
    "year": "2024",
    "type": "Serious Game",
    "platform": "Android",
    "categories": [
      "unity",
      "mobile"
    ],
    "tech": [
      "Unity",
      "C#",
      "Android",
      "UI"
    ],
    "caption": "Un jeu hybride combinant support virtuel et physique !",
    "summary": "Serious game icebreaker hybride (app Android + cartes physiques) : attribution aléatoire des rôles, phases de présentation et de vote.",
    "description": "Balance ton archétype est un serious game de type icebreaker dans lequel des personnes se présentent selon l'archétype qui leur est aléatoirement assigné ; leur but est de retrouver l'archétype de chacun à la fin. Le jeu combine support virtuel et physique.\n\nJe me suis chargé du développement des assignations aléatoires de rôles ainsi que des différentes phases de vote et de présentation en mettant à jour l'UI.",
    "cover": "assets/Icebraker/Capture d'écran 2025-02-02 195107_edited.jpg",
    "media": [
      {
        "type": "image",
        "src": "assets/Icebraker/Capture d'écran 2025-02-02 195107_edited.jpg",
        "alt": "Balance ton archétype — écran titre"
      },
      {
        "type": "image",
        "src": "assets/Icebraker/Capture d'écran 2025-02-02 195050_edited.jpg",
        "alt": "Balance ton archétype — interface"
      },
      {
        "type": "image",
        "src": "assets/Icebraker/Capture d'écran 2025-02-02 195139.png",
        "alt": "Balance ton archétype — phase de jeu"
      },
      {
        "type": "image",
        "src": "assets/Icebraker/image_2025-02-02_195605755.png",
        "alt": "Balance ton archétype — support hybride"
      }
    ],
    "links": [
      {
        "label": "Télécharger le build (.zip)",
        "url": "assets/Icebraker/Icebreaker_Build.zip",
        "primary": true,
        "download": true
      },
      {
        "label": "Les règles (.docx)",
        "url": "assets/Icebraker/BALANCE TON ARCHETYPE.docx",
        "primary": false,
        "download": true
      }
    ]
  },
  {
    "id": "visite-virtuelle-campus",
    "title": "Visite virtuelle campus",
    "role": "Artiste 3D / Lighting",
    "year": "2023",
    "type": "Visite Virtuelle",
    "platform": "PC",
    "categories": [
      "shader-3d",
      "unity"
    ],
    "tech": [
      "Blender",
      "Unity",
      "Baked Lighting",
      "Modélisation 3D"
    ],
    "caption": "Visite virtuelle du campus modélisé sous Blender et éclairé sous Unity",
    "summary": "Modélisation complète d'un bâtiment en 3D sous Blender et éclairage optimisé sur Unity via baking des lumières.",
    "description": "Je me suis chargé de la modélisation complète du bâtiment en 3D via Blender.\n\nJe suis aussi à l'origine de l'éclairage de la scène sur Unity, où j'ai dû bake les lumières pour assurer une meilleure optimisation en temps réel.",
    "cover": "assets/Campus/Capture d'écran 2024-01-14 124408.png",
    "media": [
      {
        "type": "video",
        "src": "assets/Campus/Enregistrement de l'écran 2024-11-24 171746.mp4",
        "label": "Vidéo de la visite"
      },
      {
        "type": "image",
        "src": "assets/Campus/Capture d'écran 2024-01-14 124408.png",
        "alt": "Visite virtuelle campus — rendu 3D"
      }
    ],
    "links": []
  },
  {
    "id": "tie-invaders",
    "title": "TIE Invaders",
    "role": "Développeur Gameplay",
    "year": "2023",
    "type": "Arcade",
    "platform": "PC",
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "Singletons",
      "Instanciation"
    ],
    "caption": "Survivez le plus longtemps pour marquer un maximum de points !",
    "summary": "Jeu d'arcade inspiré de Space Invaders entièrement programmé sous Unity autour des singletons et de l'instanciation dynamique.",
    "description": "Je suis à l'origine de tout ce qui est présent dans le jeu en termes de programmation.\n\nIl s'agit d'un projet débuté en classe visant à mettre en pratique l'utilisation des singletons et des instanciations de GameObjects dans Unity.",
    "cover": "assets/TIEInvaders/image_2025-02-02_175239322_edited.jpg",
    "media": [
      {
        "type": "image",
        "src": "assets/TIEInvaders/image_2025-02-02_175239322_edited.jpg",
        "alt": "TIE Invaders — visuel principal"
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/Capture d'écran 2025-02-02 174918.png",
        "alt": "TIE Invaders — gameplay 1"
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/Capture d'écran 2025-02-02 174930.png",
        "alt": "TIE Invaders — gameplay 2"
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/image_2025-02-02_175239322.png",
        "alt": "TIE Invaders — écran complet"
      }
    ],
    "links": [
      {
        "label": "Télécharger le jeu (.zip)",
        "url": "assets/TIEInvaders/TIE Invader Build.zip",
        "primary": true,
        "download": true
      }
    ]
  }
];
