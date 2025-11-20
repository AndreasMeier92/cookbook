const recipes = [
    {
        id: 1,
        title: "Spaghetti Carbonara",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Klassisches italienisches Pastagericht mit Eiern, Käse, Pancetta und Pfeffer.",
        ingredients: [
            "400g Spaghetti",
            "150g Pancetta",
            "100g Pecorino Romano",
            "3 große Eier",
            "Schwarzer Pfeffer"
        ],
        instructions: "Pasta kochen. Pancetta anbraten. Eier und Käse vermischen. Alles ohne Hitze vermengen."
    },
    {
        id: 2,
        title: "Avocado Toast",
        image: "https://images.unsplash.com/photo-1588137372308-15f75323ca8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Einfaches und gesundes Frühstück.",
        ingredients: [
            "2 Scheiben Sauerteigbrot",
            "1 Reife Avocado",
            "Zitronensaft",
            "Chiliflocken",
            "Salz & Pfeffer"
        ],
        instructions: "Brot toasten. Avocado mit Zitrone und Gewürzen zerdrücken. Auf dem Toast verteilen."
    },
    {
        id: 3,
        title: "Beeren Smoothie",
        image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Erfrischendes Sommergetränk.",
        ingredients: [
            "1 Tasse gefrorene Beeren",
            "1 Banane",
            "1 Tasse Mandelmilch",
            "1 EL Honig"
        ],
        instructions: "Alle Zutaten glatt mixen. Sofort servieren."
    },
    {
        id: 4,
        title: "Pizza Margherita",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Pizza nach neapolitanischer Art.",
        ingredients: [
            "Pizzateig",
            "San Marzano Tomaten",
            "Frischer Mozzarella",
            "Basilikum",
            "Olivenöl"
        ],
        instructions: "Teig ausziehen. Mit Soße und Käse belegen. Bei maximaler Hitze backen. Basilikum hinzufügen."
    },
    {
        id: 5,
        title: "Caesar Salad",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Knackiger Römersalat mit hausgemachtem Dressing.",
        ingredients: [
            "Römersalat",
            "Croutons",
            "Parmesan",
            "Caesar Dressing"
        ],
        instructions: "Salat schneiden. Mit Dressing, Croutons und Käse vermengen."
    },
    {
        id: 6,
        title: "Schokoladenkuchen",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Reichhaltiger und saftiger Schokoladenkuchen.",
        ingredients: [
            "Mehl",
            "Zucker",
            "Kakaopulver",
            "Eier",
            "Milch",
            "Butter"
        ],
        instructions: "Trockene Zutaten mischen. Nasse Zutaten hinzufügen. Bei 180°C für 30 Min. backen."
    },
    // New German Recipes
    {
        id: 7,
        title: "Wiener Schnitzel",
        image: "https://images.unsplash.com/photo-1599921841143-e31e8efd5154?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Der österreichische Klassiker. Dünnes Kalbfleisch, knusprig paniert.",
        ingredients: [
            "4 Kalbsschnitzel",
            "Mehl",
            "2 Eier",
            "Semmelbrösel",
            "Butterschmalz",
            "Zitrone"
        ],
        instructions: "Schnitzel klopfen. In Mehl, Ei und Bröseln wenden. In reichlich Butterschmalz goldbraun backen."
    },
    {
        id: 8,
        title: "Kartoffelsalat",
        image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Süddeutscher Kartoffelsalat mit Brühe, Essig und Öl.",
        ingredients: [
            "1kg Festkochende Kartoffeln",
            "1 Zwiebel",
            "250ml Gemüsebrühe",
            "3 EL Weißweinessig",
            "4 EL Öl",
            "Senf, Salz, Pfeffer"
        ],
        instructions: "Kartoffeln kochen und schälen. In Scheiben schneiden. Heiße Brühe mit Zwiebeln und Gewürzen darübergießen. Ziehen lassen."
    },
    {
        id: 9,
        title: "Kaiserschmarrn",
        image: "https://images.unsplash.com/photo-1584854905696-e5391eb56457?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Fluffiger Pfannkuchenteig, zerrissen und karamellisiert.",
        ingredients: [
            "4 Eier",
            "30g Zucker",
            "1 Prise Salz",
            "300ml Milch",
            "125g Mehl",
            "Rosinen (optional)",
            "Butter zum Braten",
            "Puderzucker"
        ],
        instructions: "Eier trennen. Eigelb mit Zucker, Milch, Mehl mischen. Eischnee unterheben. In Pfanne backen, zerreißen und karamellisieren."
    },
    {
        id: 10,
        title: "Brezeln",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        description: "Selbstgemachte Laugenbrezeln.",
        ingredients: [
            "500g Mehl",
            "1 Würfel Hefe",
            "1 TL Zucker",
            "1 TL Salz",
            "250ml warmes Wasser",
            "Natronlauge",
            "Grobkörniges Salz"
        ],
        instructions: "Hefeteig herstellen und gehen lassen. Brezeln formen. In Lauge tauchen. Mit Salz bestreuen und backen."
    }
];
