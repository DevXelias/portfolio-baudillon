// Données des projets du portfolio d'Alexis Baudillon.
// Pour ajouter un projet, copiez un bloc ci-dessous et placez vos médias dans assets/.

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
    "summary": "Développement d'un shader pour reproduire les imperfections de l'écriture en réalité virtuelle.",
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
    "summary": "Un petit conte né en game jam, récompensé par le jury.",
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
    "summary": "Une très modeste lettre d'amour à Star Wars, conçu sous Unreal Engine.",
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
        "src": "assets/AOTC/image_2025-06-24_110654969.png",
        "alt": "Attack Of The Clones — combat"
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_111116100.png",
        "alt": "Attack Of The Clones — gameplay"
      }
    ],
    "links": [
      {
        "label": "Télécharger le jeu",
        "url": "https://drive.google.com/file/d/1ocXQVKPDxg3FwIIgEUJ9yvv5U8igdyi1/view?usp=drive_link",
        "primary": true
      }
    ]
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
    "summary": "Un jeu mobile en réalité augmentée qui invite le jeu dans le monde réel.",
    "description": "Dans Head War, détruisez un maximum de têtes présentes dans le monde réel depuis votre téléphone dans un temps défini pour remporter la partie !\n\nJe me suis attelé au développement du tir de balle ainsi que du score. J'ai appris à prendre en main Vuforia et j'ai développé un script permettant de continuer à voir les objets AR y compris lorsque le téléphone ne se focalise plus sur l'image censée les faire apparaître.\n\nIl est nécessaire d'imprimer une image et de placer la caméra dessus afin de faire apparaître les ennmis. Vous pouvez télécharger l'image cible dans les liens ci-dessous.",
    "cover": "assets/HeadWar/HW_cover.png",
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
    "links": [
      {
        "label": "Télécharger le jeu",
        "url": "assets/HeadWar/HeadWar.apk",
        "primary": true
      },
      {
        "label": "L'image cible",
        "url": "assets/HeadWar/target_image.png",
        "primary": false,
        "download": true
      }
    ]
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
    "summary": "Un voyage de pirate sous la forme d'un rogue-like",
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
    "summary": "Un puzzle-game 3D mêlant portails et manipulation d'objets afin de résoudre les énigmes.",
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
    "links": [
      {
        "label": "Télécharger le jeu",
        "url": "https://drive.google.com/file/d/1rmdu2aH0wY82Z_aWmVt87vD-4LK-XKZy/view?usp=drive_link",
        "primary": true
      }
    ]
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
    "summary": "Un serious game convivial mêlant application mobile et interactions réelles pour briser la glace.",
    "description": "Balance ton archétype est un serious game de type icebreaker dans lequel des personnes se présentent selon l'archétype qui leur est aléatoirement assigné ; leur but est de retrouver l'archétype de chacun à la fin. Le jeu combine support virtuel et physique.\n\nJe me suis chargé du développement des assignations aléatoires de rôles ainsi que des différentes phases de vote et de présentation en mettant à jour l'UI.",
    "cover": "assets/Icebreaker/Cover.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02 195107_edited.jpg",
        "alt": "Balance ton archétype — écran titre"
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02 195050_edited.png",
        "alt": "Balance ton archétype — interface"
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02.jpg",
        "alt": "Balance ton archétype — phase de jeu"
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/image_2025-02-02_195605755.png",
        "alt": "Balance ton archétype — support hybride"
      }
    ],
    "links": [
      {
        "label": "Télécharger le jeu",
        "url": "assets/Icebreaker/icebreaker.apk",
        "primary": true,
        "download": true
      },
      {
        "label": "Les règles",
        "url": "assets/Icebreaker/BTA_rules.pdf",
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
    "summary": "Modéliser l'espace et la lumière d'un bâtiment en 3D pour une balade fluide sous Unity.",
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
    "summary": "Un shoot'em up arcade inspiré des classiques, entièrement programmé sous Unity.",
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
