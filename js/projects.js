// Données bilingues (FR / EN) des projets du portfolio d'Alexis Baudillon.

const PROJECTS = [
  {
    "id": "shader-vr",
    "title": {
      "fr": "Shader en réalité virtuelle",
      "en": "VR Writing Shader"
    },
    "role": {
      "fr": "Tech Artist / Développeur Unity",
      "en": "Tech Artist / Unity Developer"
    },
    "year": "2026",
    "type": {
      "fr": "Shader / VR",
      "en": "Shader / VR"
    },
    "platform": {
      "fr": "Casque de réalité virtuelle",
      "en": "VR Headset"
    },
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
    "caption": {
      "fr": "Démo en réalité virtuelle — réglage dynamique du noise",
      "en": "VR demo — real-time noise intensity adjustment"
    },
    "summary": {
      "fr": "Développement d'un shader pour reproduire les imperfections de l'écriture en réalité virtuelle.",
      "en": "Custom shader reproducing the natural imperfections of handwriting in virtual reality."
    },
    "description": {
      "fr": "J'ai développé en réalité virtuelle la possibilité d'écrire sur un tableau.\n\nEn ShaderLab et HLSL, j'ai conçu un shader censé reproduire les imperfections de l'écriture avec un bruit (noise) dont il est possible d'ajuster l'intensité en temps réel, comme démontré dans la vidéo.",
      "en": "I developed a virtual reality system allowing users to write on a board.\n\nUsing ShaderLab and HLSL, I designed a custom shader that reproduces the natural imperfections of handwriting through procedural noise whose intensity can be adjusted in real time, as shown in the demo video."
    },
    "cover": "assets/Shader/image_2026-02-22_122922581.png",
    "media": [
      {
        "type": "video",
        "src": "assets/Shader/DemoDrawInVr.mp4",
        "label": {
          "fr": "Vidéo Démo VR",
          "en": "VR Demo Video"
        }
      },
      {
        "type": "image",
        "src": "assets/Shader/image_2026-02-22_122922581.png",
        "alt": {
          "fr": "Rendu du shader d'écriture en réalité virtuelle",
          "en": "VR handwriting shader render"
        }
      }
    ],
    "links": []
  },
  {
    "id": "lulus-bubbles",
    "featured": true,
    "title": {
      "fr": "Lulu's Bubbles",
      "en": "Lulu's Bubbles"
    },
    "award": {
      "fr": "Coup de cœur du jury — GGJ Var 2025",
      "en": "Jury's Favorite — GGJ Var 2025"
    },
    "role": {
      "fr": "Développeur Gameplay",
      "en": "Gameplay Programmer"
    },
    "year": "2025",
    "type": {
      "fr": "Platformer",
      "en": "Platformer"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "2D Animation",
      "Gameplay"
    ],
    "caption": {
      "fr": "Combat de boss",
      "en": "Boss fight"
    },
    "summary": {
      "fr": "Un petit conte né en game jam, récompensé par le jury.",
      "en": "A charming game jam tale awarded Jury's Favorite."
    },
    "description": {
      "fr": "Je me suis attelé au développement du combat face au boss final. Je me suis aussi occupé de toutes les intégrations des animations : notre artiste nous envoyait des sprites et je me chargeais de les animer dans Unity.\n\nJ'ai également aidé au développement de la mécanique de tir et de déplacement.",
      "en": "I developed the final boss fight and handled all animation integration: our artist provided the sprite sheets and I animated and wired them in Unity.\n\nI also contributed to the shooting and movement mechanics."
    },
    "cover": "assets/Lulu/Capture d'écran 2025-01-27 154604.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154604.png",
        "alt": {
          "fr": "Lulu's Bubbles — capture 1",
          "en": "Lulu's Bubbles — screenshot 1"
        }
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154647.png",
        "alt": {
          "fr": "Lulu's Bubbles — capture 2",
          "en": "Lulu's Bubbles — screenshot 2"
        }
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 154748.png",
        "alt": {
          "fr": "Lulu's Bubbles — capture 3",
          "en": "Lulu's Bubbles — screenshot 3"
        }
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 155659.png",
        "alt": {
          "fr": "Lulu's Bubbles — combat de boss",
          "en": "Lulu's Bubbles — boss fight"
        }
      },
      {
        "type": "image",
        "src": "assets/Lulu/Capture d'écran 2025-01-27 155850.png",
        "alt": {
          "fr": "Lulu's Bubbles — capture 5",
          "en": "Lulu's Bubbles — screenshot 5"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Jouer sur Global Game Jam",
          "en": "Play on Global Game Jam"
        },
        "url": "https://globalgamejam.org/games/2025/lulus-bubbles-5",
        "primary": true
      }
    ]
  },
  {
    "id": "attack-of-the-clones",
    "title": {
      "fr": "Attack Of The Clones",
      "en": "Attack Of The Clones"
    },
    "role": {
      "fr": "Développeur Gameplay / UI / Sound Design",
      "en": "Gameplay / UI / Sound Design"
    },
    "year": "2025",
    "type": {
      "fr": "Hack and Slash",
      "en": "Hack and Slash"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
    "categories": [
      "unreal"
    ],
    "tech": [
      "Unreal Engine",
      "Blueprint",
      "Behavior Trees",
      "UI"
    ],
    "caption": {
      "fr": "Renvoyez les coups avec votre sabre",
      "en": "Deflect blaster bolts with your lightsaber"
    },
    "summary": {
      "fr": "Une très modeste lettre d'amour à Star Wars, conçu sous Unreal Engine.",
      "en": "A modest love letter to Star Wars, built in Unreal Engine."
    },
    "description": {
      "fr": "Attack of the Clones est un jeu où vous devez vous venger d'un Jedi vous ayant fait du mal par le passé. Pour cela, vous devrez arriver à bout des clones qui le protègent en renvoyant leurs tirs de blaster avec votre sabre ou en les attaquant directement. Récupérez ensuite les badges et avancez dans le niveau pour un combat d'anthologie face au Jedi ! Attention, celui-ci a plusieurs attaques à son arc et peut même esquiver vos coups.\n\nVous pouvez modifier la langue dans les options.\n\nJ'ai développé toutes les mécaniques du jeu, ce qui m'a permis de me familiariser avec Unreal Engine, le Blueprint et tout particulièrement les Behavior Trees.",
      "en": "Attack of the Clones is an action game where you seek revenge against a Jedi who wronged you in the past. Fight your way through the clones protecting him by deflecting their blaster bolts with your lightsaber or attacking head-on. Collect badges and progress through the level to face the Jedi in a final duel—watch out, he has multiple attacks and can even dodge your strikes!\n\nYou can switch the game language in the options menu.\n\nI developed all gameplay mechanics, which allowed me to get hands-on experience with Unreal Engine, Blueprints, and especially Behavior Trees."
    },
    "cover": "assets/AOTC/image_2025-06-24_110326241.png",
    "media": [
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_110326241.png",
        "alt": {
          "fr": "Attack Of The Clones — scène principale",
          "en": "Attack Of The Clones — main scene"
        }
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_110654969.png",
        "alt": {
          "fr": "Attack Of The Clones — combat",
          "en": "Attack Of The Clones — combat"
        }
      },
      {
        "type": "image",
        "src": "assets/AOTC/image_2025-06-24_111116100.png",
        "alt": {
          "fr": "Attack Of The Clones — gameplay",
          "en": "Attack Of The Clones — gameplay"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Télécharger le jeu",
          "en": "Download the game"
        },
        "url": "https://drive.google.com/file/d/1ocXQVKPDxg3FwIIgEUJ9yvv5U8igdyi1/view?usp=drive_link",
        "primary": true
      }
    ]
  },
  {
    "id": "head-war",
    "title": {
      "fr": "Head War",
      "en": "Head War"
    },
    "role": {
      "fr": "Développeur Gameplay / UI",
      "en": "Gameplay / UI Developer"
    },
    "year": "2025",
    "type": {
      "fr": "Jeu AR",
      "en": "AR Game"
    },
    "platform": {
      "fr": "Android",
      "en": "Android"
    },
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
    "caption": {
      "fr": "Personnalisation des ennemis",
      "en": "Enemy customization"
    },
    "summary": {
      "fr": "Un jeu mobile en réalité augmentée qui invite le jeu dans le monde réel.",
      "en": "An augmented reality mobile game bringing gameplay into the real world."
    },
    "description": {
      "fr": "Dans Head War, détruisez un maximum de têtes présentes dans le monde réel depuis votre téléphone dans un temps défini pour remporter la partie !\n\nJe me suis attelé au développement du tir de balle ainsi que du score. J'ai appris à prendre en main Vuforia et développé un script permettant de continuer à voir les objets AR y compris lorsque le téléphone ne se focalise plus sur l'image censée les faire apparaître.\n\nIl est nécessaire d'imprimer une image et de placer la caméra dessus afin de faire apparaître les ennemis. Vous pouvez télécharger l'image cible dans les liens ci-dessous.",
      "en": "In Head War, destroy as many floating heads in the real world as you can from your phone before time runs out!\n\nI developed the shooting mechanics and scoring system. I also learned Vuforia and wrote a custom script keeping AR objects visible even when the phone's camera is no longer pointed directly at the target image.\n\nYou need to print the target image and point your camera at it to spawn the enemies. You can download the target image using the link below."
    },
    "cover": "assets/HeadWar/HW_cover.png",
    "media": [
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103015009_edited.jpg",
        "alt": {
          "fr": "Head War — aperçu 1",
          "en": "Head War — preview 1"
        }
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103238985_edited.jpg",
        "alt": {
          "fr": "Head War — aperçu 2",
          "en": "Head War — preview 2"
        }
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_103947627.png",
        "alt": {
          "fr": "Head War — personnalisation des ennemis",
          "en": "Head War — enemy customization"
        }
      },
      {
        "type": "image",
        "src": "assets/HeadWar/image_2025-06-24_104044650.png",
        "alt": {
          "fr": "Head War — interface",
          "en": "Head War — UI"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Télécharger le jeu",
          "en": "Download the game"
        },
        "url": "assets/HeadWar/HeadWar.apk",
        "primary": true
      },
      {
        "label": {
          "fr": "L'image cible",
          "en": "Target image"
        },
        "url": "assets/HeadWar/target_image.png",
        "primary": false,
        "download": true
      }
    ]
  },
  {
    "id": "pirates-de-letang",
    "title": {
      "fr": "Pirates de l'étang",
      "en": "Pirates de l'étang"
    },
    "role": {
      "fr": "Développeur Gameplay",
      "en": "Gameplay Programmer"
    },
    "year": "2024",
    "type": {
      "fr": "Rogue-Like",
      "en": "Rogue-Like"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "Gameplay",
      "UI"
    ],
    "caption": {
      "fr": "Améliorez votre équipement pour espérer un meilleur score !",
      "en": "Upgrade your gear to push for a higher score!"
    },
    "summary": {
      "fr": "Un voyage de pirate sous la forme d'un rogue-like.",
      "en": "A pirate adventure crafted as a fast-paced rogue-like."
    },
    "description": {
      "fr": "Je me suis occupé du développement du mouvement du personnage, de son déplacement à travers les scènes, des interactions avec le marchand, du système de combat, de l'amélioration de certaines capacités ainsi que de certains éléments d'UI.\n\nJ'ai aussi implémenté toutes les animations présentes dans le jeu.",
      "en": "I developed character movement, scene transitions, merchant interactions, the combat system, ability upgrades, and several UI elements.\n\nI also implemented all animations throughout the game."
    },
    "cover": "assets/Pirates/image_2025-02-02_184050440.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Pirates/image_2025-02-02_184050440.png",
        "alt": {
          "fr": "Pirates de l'étang — visuel principal",
          "en": "Pirates de l'étang — main visual"
        }
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 100659.png",
        "alt": {
          "fr": "Pirates de l'étang — capture 1",
          "en": "Pirates de l'étang — screenshot 1"
        }
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 100715.png",
        "alt": {
          "fr": "Pirates de l'étang — capture 2",
          "en": "Pirates de l'étang — screenshot 2"
        }
      },
      {
        "type": "image",
        "src": "assets/Pirates/Capture d'écran 2024-10-16 131401.png",
        "alt": {
          "fr": "Pirates de l'étang — capture 3",
          "en": "Pirates de l'étang — screenshot 3"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Jouer sur Itch.io",
          "en": "Play on Itch.io"
        },
        "url": "https://ryzerox0.itch.io/pirates-de-letang",
        "primary": true
      }
    ]
  },
  {
    "id": "shards-of-identity",
    "title": {
      "fr": "Shards of Identity",
      "en": "Shards of Identity"
    },
    "role": {
      "fr": "Développeur Gameplay",
      "en": "Gameplay Programmer"
    },
    "year": "2024",
    "type": {
      "fr": "Puzzle-Game",
      "en": "Puzzle Game"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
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
    "caption": {
      "fr": "Trouvez un moyen de poser la sphère sur la base pour sortir !",
      "en": "Find a way to place the sphere on the pedestal to escape!"
    },
    "summary": {
      "fr": "Un puzzle-game 3D mêlant portails et manipulation d'objets afin de résoudre les énigmes.",
      "en": "A 3D puzzle game combining portals and object manipulation."
    },
    "description": {
      "fr": "Je me suis occupé des déplacements du personnage et de la mécanique de portails, qui m'a donné du fil à retordre !\n\nJ'ai aussi texturé le niveau en manipulant les UV maps sur Blender.",
      "en": "I implemented character movement and the portal mechanic, which was a great technical challenge!\n\nI also textured the level by working with UV maps in Blender."
    },
    "cover": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180226.png",
    "media": [
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180226.png",
        "alt": {
          "fr": "Shards of Identity — capture 1",
          "en": "Shards of Identity — screenshot 1"
        }
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180246.png",
        "alt": {
          "fr": "Shards of Identity — capture 2",
          "en": "Shards of Identity — screenshot 2"
        }
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180257.png",
        "alt": {
          "fr": "Shards of Identity — capture 3",
          "en": "Shards of Identity — screenshot 3"
        }
      },
      {
        "type": "image",
        "src": "assets/ShardsOfIdentity/Capture d'écran 2025-02-02 180327.png",
        "alt": {
          "fr": "Shards of Identity — capture 4",
          "en": "Shards of Identity — screenshot 4"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Télécharger le jeu",
          "en": "Download the game"
        },
        "url": "https://drive.google.com/file/d/1rmdu2aH0wY82Z_aWmVt87vD-4LK-XKZy/view?usp=drive_link",
        "primary": true
      }
    ]
  },
  {
    "id": "balance-ton-archetype",
    "title": {
      "fr": "Balance ton archétype",
      "en": "Balance ton archétype"
    },
    "role": {
      "fr": "Développeur Gameplay / Chef de projet",
      "en": "Gameplay Programmer / Project Lead"
    },
    "year": "2024",
    "type": {
      "fr": "Serious Game",
      "en": "Serious Game"
    },
    "platform": {
      "fr": "Android",
      "en": "Android"
    },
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
    "caption": {
      "fr": "Un jeu hybride combinant support virtuel et physique !",
      "en": "A hybrid game combining digital and physical play!"
    },
    "summary": {
      "fr": "Un serious game convivial mêlant application mobile et interactions réelles pour briser la glace.",
      "en": "A social icebreaker serious game blending a mobile app with real-world interaction."
    },
    "description": {
      "fr": "Balance ton archétype est un serious game de type icebreaker dans lequel des personnes se présentent selon l'archétype qui leur est aléatoirement assigné ; leur but est de retrouver l'archétype de chacun à la fin. Le jeu combine support virtuel et physique.\n\nJe me suis chargé du développement des assignations aléatoires de rôles ainsi que des différentes phases de vote et de présentation en mettant à jour l'UI.",
      "en": "Balance ton archétype is an icebreaker serious game where players introduce themselves according to a randomly assigned archetype, then try to guess everyone else's archetype at the end. The game combines a mobile app with physical cards.\n\nI developed the random role assignment system as well as the presentation and voting phases, along with dynamic UI updates."
    },
    "cover": "assets/Icebreaker/Cover.png",
    "media": [
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02 195107_edited.jpg",
        "alt": {
          "fr": "Balance ton archétype — écran titre",
          "en": "Balance ton archétype — title screen"
        }
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02 195050_edited.png",
        "alt": {
          "fr": "Balance ton archétype — interface",
          "en": "Balance ton archétype — interface"
        }
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/Capture d'écran 2025-02-02.jpg",
        "alt": {
          "fr": "Balance ton archétype — phase de jeu",
          "en": "Balance ton archétype — gameplay phase"
        }
      },
      {
        "type": "image",
        "src": "assets/Icebreaker/image_2025-02-02_195605755.png",
        "alt": {
          "fr": "Balance ton archétype — support hybride",
          "en": "Balance ton archétype — hybrid cards"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Télécharger le jeu",
          "en": "Download the game"
        },
        "url": "assets/Icebreaker/icebreaker.apk",
        "primary": true,
        "download": true
      },
      {
        "label": {
          "fr": "Les règles",
          "en": "Game rules (PDF)"
        },
        "url": "assets/Icebreaker/BTA_rules.pdf",
        "primary": false,
        "download": true
      }
    ]
  },
  {
    "id": "visite-virtuelle-campus",
    "title": {
      "fr": "Visite virtuelle campus",
      "en": "Campus Virtual Tour"
    },
    "role": {
      "fr": "Artiste 3D / Lighting",
      "en": "3D Artist / Lighting"
    },
    "year": "2023",
    "type": {
      "fr": "Visite Virtuelle",
      "en": "Virtual Tour"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
    "categories": [
      "shader-3d",
      "unity"
    ],
    "tech": [
      "Blender",
      "Unity",
      "Baked Lighting",
      "3D Modeling"
    ],
    "caption": {
      "fr": "Visite virtuelle du campus modélisé sous Blender et éclairé sous Unity",
      "en": "Virtual campus tour modeled in Blender and lit in Unity"
    },
    "summary": {
      "fr": "Modéliser l'espace et la lumière d'un bâtiment en 3D pour une balade fluide sous Unity.",
      "en": "3D architectural modeling and baked lighting for a smooth real-time walkthrough in Unity."
    },
    "description": {
      "fr": "Je me suis chargé de la modélisation complète du bâtiment en 3D via Blender.\n\nJe suis aussi à l'origine de l'éclairage de la scène sur Unity, où j'ai dû bake les lumières pour assurer une meilleure optimisation en temps réel.",
      "en": "I modeled the entire building in 3D using Blender.\n\nI was also responsible for scene lighting in Unity, where I baked the lights to ensure smooth real-time performance."
    },
    "cover": "assets/Campus/Capture d'écran 2024-01-14 124408.png",
    "media": [
      {
        "type": "video",
        "src": "assets/Campus/Enregistrement de l'écran 2024-11-24 171746.mp4",
        "label": {
          "fr": "Vidéo de la visite",
          "en": "Tour Video"
        }
      },
      {
        "type": "image",
        "src": "assets/Campus/Capture d'écran 2024-01-14 124408.png",
        "alt": {
          "fr": "Visite virtuelle campus — rendu 3D",
          "en": "Campus virtual tour — 3D render"
        }
      }
    ],
    "links": []
  },
  {
    "id": "tie-invaders",
    "title": {
      "fr": "TIE Invaders",
      "en": "TIE Invaders"
    },
    "role": {
      "fr": "Développeur Gameplay",
      "en": "Gameplay Programmer"
    },
    "year": "2023",
    "type": {
      "fr": "Arcade",
      "en": "Arcade"
    },
    "platform": {
      "fr": "PC",
      "en": "PC"
    },
    "categories": [
      "unity"
    ],
    "tech": [
      "Unity",
      "C#",
      "Singletons",
      "Instantiation"
    ],
    "caption": {
      "fr": "Survivez le plus longtemps pour marquer un maximum de points !",
      "en": "Survive as long as you can to rack up the highest score!"
    },
    "summary": {
      "fr": "Un shoot'em up arcade inspiré des classiques, entièrement programmé sous Unity.",
      "en": "A classic-inspired arcade shoot'em up programmed from scratch in Unity."
    },
    "description": {
      "fr": "Je suis à l'origine de tout ce qui est présent dans le jeu en termes de programmation.\n\nIl s'agit d'un projet débuté en classe visant à mettre en pratique l'utilisation des singletons et des instanciations de GameObjects dans Unity.",
      "en": "I programmed every system in the game from scratch.\n\nThis project started as a class assignment designed to practice the Singleton pattern and dynamic GameObject instantiation in Unity."
    },
    "cover": "assets/TIEInvaders/image_2025-02-02_175239322_edited.jpg",
    "media": [
      {
        "type": "image",
        "src": "assets/TIEInvaders/image_2025-02-02_175239322_edited.jpg",
        "alt": {
          "fr": "TIE Invaders — visuel principal",
          "en": "TIE Invaders — main visual"
        }
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/Capture d'écran 2025-02-02 174918.png",
        "alt": {
          "fr": "TIE Invaders — gameplay 1",
          "en": "TIE Invaders — gameplay 1"
        }
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/Capture d'écran 2025-02-02 174930.png",
        "alt": {
          "fr": "TIE Invaders — gameplay 2",
          "en": "TIE Invaders — gameplay 2"
        }
      },
      {
        "type": "image",
        "src": "assets/TIEInvaders/image_2025-02-02_175239322.png",
        "alt": {
          "fr": "TIE Invaders — écran complet",
          "en": "TIE Invaders — full screen"
        }
      }
    ],
    "links": [
      {
        "label": {
          "fr": "Télécharger le jeu (.zip)",
          "en": "Download the game (.zip)"
        },
        "url": "assets/TIEInvaders/TIE Invader Build.zip",
        "primary": true,
        "download": true
      }
    ]
  }
];
