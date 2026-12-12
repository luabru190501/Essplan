/* Wochendaten für «Unser Essplan».
   Jede Woche wird oben eine neue Woche eingefügt. Höchstens 4 Wochen behalten, die älteste unten löschen. */
const WOCHEN = [
  {
    "id": "2026-KW51",
    "start": "2026-12-14",
    "label": "Woche ab Mo 14.12. · Grosseinkauf Sa 12.12. · Migros-Aktionen bis Mi 16.12.",
    "updated": "Preise Stand 10.12.2026, Kanton Zürich. Aldi-Aktionen (Basis-Sugo, Jasminreis, Magerquark, Vollmilch) von rappn.ch, solange Vorrat; Migros-Aktionen von eini.app und rappn.ch geprüft, aber nichts davon passt in den Plan. Alle anderen Preise sind geschätzt. Neue Rezepte, in eigenen Worten, dazu 10 Thermomix-Rezepte (Filter «Thermomix»); ein Rezept nach Fooby.",
    "products": {
      "rigatoni": {
        "name": "La Molisana Mezzi Rigatoni",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "erbsen": {
        "name": "Farmer's Best Gartenerbsen, tiefgekühlt",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3.75,
        "cat": "tk",
        "approx": true
      },
      "ricotta": {
        "name": "Ricotta",
        "label": "250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 250,
        "price": 2.3,
        "approx": true,
        "cat": "kuehl"
      },
      "zwiebeln": {
        "name": "Zwiebeln",
        "label": "1 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 2,
        "approx": true,
        "cat": "gemuese"
      },
      "zitronen": {
        "name": "Zitronen",
        "label": "500 g, ca. 4 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 4,
        "price": 2.2,
        "approx": true,
        "cat": "gemuese"
      },
      "grana": {
        "name": "Da Emilio Grana Padano gerieben",
        "label": "3 × 120 g",
        "store": "Migros",
        "unit": "beutel",
        "pack": 3,
        "price": 5.85,
        "cat": "kuehl",
        "approx": true
      },
      "pouletschenkel": {
        "name": "Optigal Poulet-Oberschenkel",
        "label": "ca. 600 g",
        "store": "Migros",
        "unit": "g",
        "pack": 600,
        "price": 5.61,
        "cat": "fleisch",
        "approx": true
      },
      "ruebli": {
        "name": "Rüebli",
        "label": "1 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 2,
        "approx": true,
        "cat": "gemuese"
      },
      "knoblauch": {
        "name": "Knoblauch",
        "label": "1 Knolle, ca. 10 Zehen",
        "store": "Migros",
        "unit": "stk",
        "pack": 10,
        "price": 1.5,
        "approx": true,
        "cat": "gemuese"
      },
      "tomatendose": {
        "name": "Gehackte Tomaten",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.69,
        "approx": true,
        "cat": "vorrat"
      },
      "oliven": {
        "name": "Schwarze Oliven, entsteint",
        "label": "Glas, 150 g",
        "store": "Migros",
        "unit": "g",
        "pack": 150,
        "price": 1.95,
        "approx": true,
        "cat": "vorrat"
      },
      "polenta": {
        "name": "Polenta (Maisgriess)",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.2,
        "approx": true,
        "cat": "vorrat"
      },
      "kartoffeln": {
        "name": "Kartoffeln festkochend",
        "label": "2,5 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 2500,
        "price": 4.5,
        "approx": true,
        "cat": "gemuese"
      },
      "fusilli": {
        "name": "La Molisana Fusilli",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "spinat": {
        "name": "Blattspinat, tiefgekühlt",
        "label": "750 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 750,
        "price": 2.29,
        "approx": true,
        "cat": "tk"
      },
      "gemuesemix": {
        "name": "Farmer's Best Schweizer Gemüsemischung, tiefgekühlt",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 4.6,
        "cat": "tk",
        "approx": true
      },
      "jasminreis": {
        "name": "Bon-Ri Jasminreis",
        "label": "1 kg",
        "store": "Aldi",
        "unit": "g",
        "pack": 1000,
        "price": 1.99,
        "cat": "vorrat"
      },
      "eier": {
        "name": "Freilandeier",
        "label": "10 Stück",
        "store": "Aldi",
        "unit": "stk",
        "pack": 10,
        "price": 4.49,
        "approx": true,
        "cat": "kuehl"
      },
      "fruehlingszw": {
        "name": "Frühlingszwiebeln",
        "label": "1 Bund",
        "store": "Migros",
        "unit": "bund",
        "pack": 1,
        "price": 1.8,
        "approx": true,
        "cat": "gemuese"
      },
      "ingwer": {
        "name": "Ingwer",
        "label": "1 Stück, ca. 100 g",
        "store": "Migros",
        "unit": "g",
        "pack": 100,
        "price": 1,
        "approx": true,
        "cat": "gemuese"
      },
      "rinderhack": {
        "name": "Rindshackfleisch IP-SUISSE",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 9.9,
        "approx": true,
        "cat": "fleisch"
      },
      "rotelinsen": {
        "name": "Rote Linsen",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.5,
        "approx": true,
        "cat": "vorrat"
      },
      "spaghetti": {
        "name": "La Molisana Spaghetti",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "patatli": {
        "name": "Kartoffeln Patatli",
        "label": "600 g",
        "store": "Migros",
        "unit": "g",
        "pack": 600,
        "price": 1.41,
        "cat": "gemuese",
        "approx": true
      },
      "cherry": {
        "name": "Cherrytomaten gemischt",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 3.45,
        "cat": "gemuese",
        "approx": true
      },
      "kraeuter": {
        "name": "Küchenkräuter (Peterli)",
        "label": "1 Topf",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 2.99,
        "cat": "gemuese",
        "approx": true
      },
      "tofu": {
        "name": "Tofu nature",
        "label": "400 g",
        "store": "Migros",
        "unit": "g",
        "pack": 400,
        "price": 3.8,
        "approx": true,
        "cat": "kuehl"
      },
      "broccoli": {
        "name": "Broccoli",
        "label": "1 Stück, ca. 500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.95,
        "approx": true,
        "cat": "gemuese"
      },
      "kokosmilch": {
        "name": "Kokosmilch",
        "label": "Dose, 400 ml",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 1.39,
        "approx": true,
        "cat": "vorrat"
      },
      "joghurt": {
        "name": "Joghurt nature",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.6,
        "approx": true,
        "cat": "kuehl"
      },
      "kuerbis": {
        "name": "Butternut-Kürbis",
        "label": "1 Stück, ca. 1,2 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1200,
        "price": 3.9,
        "approx": true,
        "cat": "gemuese"
      },
      "kichererbsen": {
        "name": "Kichererbsen",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.89,
        "approx": true,
        "cat": "vorrat"
      },
      "feta": {
        "name": "Feta",
        "label": "200 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 200,
        "price": 2.29,
        "approx": true,
        "cat": "kuehl"
      },
      "couscous": {
        "name": "Couscous",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.9,
        "approx": true,
        "cat": "vorrat"
      },
      "champignons": {
        "name": "Champignons weiss",
        "label": "250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 250,
        "price": 2.4,
        "approx": true,
        "cat": "gemuese"
      },
      "gnocchi": {
        "name": "Gnocchi",
        "label": "2 × 500 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 1000,
        "price": 2.99,
        "approx": true,
        "cat": "kuehl"
      },
      "mozzarella": {
        "name": "Mozzarella",
        "label": "150 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.2,
        "approx": true,
        "cat": "kuehl"
      },
      "zucchetti": {
        "name": "Bio-Zucchetti",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.44,
        "cat": "gemuese",
        "approx": true
      },
      "lasagne": {
        "name": "Lasagneblätter",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.2,
        "approx": true,
        "cat": "vorrat"
      },
      "magerquark": {
        "name": "Magerquark",
        "label": "250 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 250,
        "price": 1.25,
        "cat": "kuehl"
      },
      "risottoreis": {
        "name": "Risottoreis",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 2.9,
        "approx": true,
        "cat": "vorrat"
      },
      "padron": {
        "name": "Pimientos de Padrón",
        "label": "200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 1,
        "cat": "gemuese",
        "approx": true
      },
      "peperoni": {
        "name": "Peperoni rot",
        "label": "3 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 3,
        "price": 3.5,
        "approx": true,
        "cat": "gemuese"
      },
      "cottage": {
        "name": "Cottage Cheese nature",
        "label": "200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 1.54,
        "cat": "kuehl",
        "approx": true
      },
      "brot": {
        "name": "Ruchbrot",
        "label": "500 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.8,
        "approx": true,
        "cat": "brot"
      },
      "lauch47": {
        "name": "Bio-Lauch",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 3.5,
        "cat": "gemuese",
        "approx": true
      },
      "tomaten": {
        "name": "Longobardi Tomaten gehackt",
        "label": "6 × 230 g",
        "store": "Migros",
        "unit": "dose",
        "pack": 6,
        "price": 5.45,
        "cat": "vorrat",
        "approx": true
      },
      "penne": {
        "name": "Rummo Penne Rigate",
        "label": "2 kg",
        "store": "Aldi",
        "unit": "g",
        "pack": 2000,
        "price": 4.99,
        "cat": "vorrat",
        "approx": true
      },
      "gruyere": {
        "name": "Gruyère Reibkäse",
        "label": "3 × 130 g",
        "store": "Migros",
        "unit": "beutel",
        "pack": 3,
        "price": 6.95,
        "cat": "kuehl",
        "approx": true
      },
      "peterli": {
        "name": "Küchenkräuter (Peterli)",
        "label": "1 Topf",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 2.99,
        "cat": "gemuese",
        "approx": true
      },
      "aubergine": {
        "name": "Bio-Auberginen",
        "label": "1 Stück, ca. 300 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.15,
        "cat": "gemuese",
        "approx": true
      },
      "suesskartoffeln": {
        "name": "Süsskartoffeln",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3.5,
        "approx": true,
        "cat": "gemuese"
      },
      "kidney": {
        "name": "Kidneybohnen",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.89,
        "approx": true,
        "cat": "vorrat"
      },
      "sugo": {
        "name": "Le Gusto Basis-Sugo Basilikum",
        "label": "Glas, 500 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.99,
        "cat": "vorrat"
      },
      "currypaste": {
        "name": "Rote Currypaste",
        "label": "Glas, ca. 120 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 3.2,
        "cat": "vorrat",
        "approx": true
      },
      "basilikum": {
        "name": "Basilikum Topf",
        "label": "1 Topf",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.5,
        "cat": "gemuese",
        "approx": true
      },
      "pizzateig": {
        "name": "Pizzateig ausgewalzt, rechteckig",
        "label": "1 Stück, 380 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.6,
        "cat": "kuehl",
        "approx": true
      },
      "tortelloni": {
        "name": "Anna's Best Tortelloni Ricotta & Spinat",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 4.9,
        "cat": "kuehl",
        "approx": true
      },
      "pesto": {
        "name": "Pesto alla Genovese",
        "label": "Glas, 190 g",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 2.49,
        "cat": "vorrat",
        "approx": true
      },
      "kapern": {
        "name": "Kapern",
        "label": "Glas, 100 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.9,
        "cat": "vorrat",
        "approx": true
      },
      "bresaola": {
        "name": "Bresaola vom Rind, geschnitten",
        "label": "80 g",
        "store": "Migros",
        "unit": "g",
        "pack": 80,
        "price": 5.2,
        "cat": "fleisch",
        "approx": true
      },
      "salbei": {
        "name": "Salbei Topf",
        "label": "1 Topf",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.2,
        "cat": "gemuese",
        "approx": true
      },
      "dorade": {
        "name": "Dorade-Royale-Filets, tiefgekühlt",
        "label": "ca. 500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 11.9,
        "cat": "tk",
        "approx": true
      },
      "crevetten": {
        "name": "Crevetten ASC, tiefgekühlt",
        "label": "300 g",
        "store": "Migros",
        "unit": "g",
        "pack": 300,
        "price": 8.9,
        "cat": "tk",
        "approx": true
      },
      "pouletbrust": {
        "name": "Optigal Pouletbrust-Schnitzel",
        "label": "ca. 500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 10.9,
        "cat": "fleisch",
        "approx": true
      },
      "rahm": {
        "name": "Vollrahm",
        "label": "200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 1.95,
        "cat": "kuehl",
        "approx": true
      },
      "mehl": {
        "name": "Weissmehl",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 1.4,
        "cat": "vorrat",
        "approx": true
      },
      "paniermehl": {
        "name": "Paniermehl",
        "label": "250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 250,
        "price": 1.5,
        "cat": "vorrat",
        "approx": true
      },
      "kuchenteig": {
        "name": "Kuchenteig rund, ausgewalzt",
        "label": "1 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.6,
        "cat": "kuehl",
        "approx": true
      },
      "rucola": {
        "name": "Rucola",
        "label": "100 g",
        "store": "Migros",
        "unit": "g",
        "pack": 100,
        "price": 2.2,
        "cat": "gemuese",
        "approx": true
      },
      "gruenebohnen": {
        "name": "Grüne Bohnen, tiefgekühlt",
        "label": "600 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 600,
        "price": 2.6,
        "cat": "tk",
        "approx": true
      },
      "milch": {
        "name": "Vollmilch 3,5 %",
        "label": "1 l",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 1.39,
        "cat": "kuehl"
      },
      "hoernli": {
        "name": "Hörnli",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.7,
        "cat": "vorrat",
        "approx": true
      },
      "apfelmus": {
        "name": "Apfelmus",
        "label": "Glas, 360 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.7,
        "cat": "vorrat",
        "approx": true
      },
      "rindsgulasch": {
        "name": "Rindsgulasch IP-SUISSE",
        "label": "ca. 600 g",
        "store": "Migros",
        "unit": "g",
        "pack": 600,
        "price": 12.9,
        "cat": "fleisch",
        "approx": true
      },
      "linsendose": {
        "name": "Linsen, Dose",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 1.19,
        "cat": "vorrat",
        "approx": true
      }
    },
    "recipes": [
      {
        "id": "pasta-pomodoro",
        "name": "Spaghetti al pomodoro mit Basilikum",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 22,
        "kcal": 590,
        "items": [
          [
            "spaghetti",
            480
          ],
          [
            "sugo",
            2
          ],
          [
            "basilikum",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "grana",
            0.5
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "480 g Spaghetti",
          "2 Gläser Basis-Sugo",
          "1 Topf Basilikum",
          "2 Knoblauchzehen",
          "60 g Grana Padano, gerieben",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Reichlich Salzwasser aufkochen.",
          "Knoblauch fein hacken und in Olivenöl bei mittlerer Hitze 1 Minute andünsten, ohne dass er braun wird.",
          "Basis-Sugo dazugeben und 8 Minuten leise köcheln lassen.",
          "Spaghetti im Salzwasser nach Packungsangabe bissfest kochen und ein Tässchen Kochwasser aufbewahren.",
          "Spaghetti in die Sauce geben, mit einem Schuss Kochwasser vermengen und mit Salz und Pfeffer abschmecken.",
          "Basilikum zupfen und mit dem Grana Padano über die Teller streuen.",
          "Tipp für die Lunchboxen: Etwas mehr Sauce einfüllen, die Pasta saugt sie über Nacht auf. Kalt oder aufgewärmt gut."
        ]
      },
      {
        "id": "spaghetti-aglio-olio",
        "name": "Spaghetti aglio, olio e peperoncino mit Erbsen",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "15 Min.",
        "minutes": 15,
        "protein": 24,
        "kcal": 640,
        "items": [
          [
            "spaghetti",
            480
          ],
          [
            "knoblauch",
            5
          ],
          [
            "peterli",
            1
          ],
          [
            "zitronen",
            1
          ],
          [
            "erbsen",
            200
          ],
          [
            "grana",
            0.5
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Chiliflocken"
        ],
        "ingredients": [
          "480 g Spaghetti",
          "5 Knoblauchzehen",
          "1 Topf Peterli",
          "1 Zitrone",
          "200 g Erbsen, tiefgekühlt",
          "60 g Grana Padano, gerieben",
          "4 EL Olivenöl",
          "Salz, Chiliflocken"
        ],
        "steps": [
          "Salzwasser aufkochen und die Spaghetti nach Packungsangabe kochen, die Erbsen in den letzten 2 Minuten mitkochen.",
          "Knoblauch in dünne Scheiben schneiden.",
          "Olivenöl in einer grossen Pfanne bei kleiner Hitze erwärmen und den Knoblauch mit Chiliflocken 2 Minuten sanft gelb werden lassen.",
          "Spaghetti und Erbsen abgiessen, ein Tässchen Kochwasser aufbewahren und alles in die Pfanne geben.",
          "Mit einem Schuss Kochwasser, Zitronensaft und etwas Zitronenschale kräftig durchschwenken.",
          "Peterli hacken und mit Grana Padano darüberstreuen.",
          "Tipp für die Lunchboxen: Zitronensaft erst nach dem Aufwärmen dazugeben, sonst schmeckt es flach."
        ]
      },
      {
        "id": "pasta-puttanesca",
        "name": "Penne alla puttanesca (ohne Sardellen)",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 20,
        "kcal": 620,
        "items": [
          [
            "penne",
            480
          ],
          [
            "tomatendose",
            2
          ],
          [
            "oliven",
            150
          ],
          [
            "kapern",
            1
          ],
          [
            "knoblauch",
            3
          ],
          [
            "peterli",
            1
          ],
          [
            "zwiebeln",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Chiliflocken"
        ],
        "ingredients": [
          "480 g Penne",
          "2 Dosen gehackte Tomaten",
          "150 g schwarze Oliven, entsteint",
          "1 Glas Kapern",
          "3 Knoblauchzehen",
          "1 Zwiebel",
          "1 Topf Peterli",
          "3 EL Olivenöl",
          "Salz, Chiliflocken"
        ],
        "steps": [
          "Zwiebel und Knoblauch fein hacken, Oliven halbieren und Kapern abtropfen.",
          "Olivenöl erhitzen und die Zwiebel 4 Minuten andünsten, dann den Knoblauch mit Chiliflocken 1 Minute mitbraten.",
          "Gehackte Tomaten, Oliven und Kapern dazugeben und 12 Minuten einköcheln lassen.",
          "Penne in Salzwasser bissfest kochen und abgiessen.",
          "Penne mit der Sauce vermengen und mit Salz abschmecken, Kapern und Oliven sind schon salzig.",
          "Peterli hacken und darüberstreuen.",
          "Tipp für die Lunchboxen: Schmeckt aufgewärmt fast noch besser, wenn die Aromen durchgezogen sind."
        ]
      },
      {
        "id": "pasta-al-forno",
        "name": "Überbackene Rigatoni mit Tomatensauce und Mozzarella",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "20 Min. + 25 Min. Ofen",
        "minutes": 45,
        "protein": 30,
        "kcal": 760,
        "items": [
          [
            "rigatoni",
            400
          ],
          [
            "sugo",
            2
          ],
          [
            "mozzarella",
            2
          ],
          [
            "grana",
            0.5
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "basilikum",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Rigatoni",
          "2 Gläser Basis-Sugo",
          "300 g Mozzarella",
          "60 g Grana Padano, gerieben",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Topf Basilikum",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 200 °C Ober-/Unterhitze vorheizen.",
          "Zwiebel und Knoblauch hacken, in Olivenöl 4 Minuten andünsten und Basis-Sugo dazugeben, 5 Minuten köcheln lassen.",
          "Rigatoni in Salzwasser 3 Minuten kürzer als auf der Packung angegeben kochen und abgiessen.",
          "Rigatoni mit der Sauce und dem gezupften Basilikum mischen und in eine Gratinform füllen.",
          "Mozzarella in Stücke reissen, mit Grana Padano darüber verteilen.",
          "Im Ofen 25 Minuten überbacken, bis der Käse goldbraun ist.",
          "Tipp für die Lunchboxen: Portionen in der Form auskühlen lassen und direkt schneiden, so bleiben sie schön fest."
        ]
      },
      {
        "id": "carbonara-bresaola",
        "name": "Spaghetti carbonara mit Bresaola und Champignons",
        "tags": [
          "italienisch",
          "rind",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 34,
        "kcal": 700,
        "items": [
          [
            "spaghetti",
            480
          ],
          [
            "bresaola",
            80
          ],
          [
            "champignons",
            250
          ],
          [
            "eier",
            3
          ],
          [
            "grana",
            1
          ],
          [
            "knoblauch",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "480 g Spaghetti",
          "80 g Bresaola",
          "250 g Champignons",
          "3 Eier",
          "120 g Grana Padano, gerieben",
          "1 Knoblauchzehe",
          "1 EL Olivenöl",
          "Salz, viel Pfeffer"
        ],
        "steps": [
          "Salzwasser aufkochen. Bresaola in Streifen schneiden und Champignons vierteln.",
          "Eier mit Grana Padano und reichlich Pfeffer in einer Schüssel verquirlen.",
          "Champignons in Olivenöl 6 Minuten kräftig anbraten, Knoblauch fein hacken und kurz mitbraten, Bresaola zuletzt 1 Minute mitbraten.",
          "Spaghetti nach Packungsangabe kochen, ein Tässchen Kochwasser aufbewahren und abgiessen.",
          "Pfanne vom Herd nehmen, Spaghetti dazugeben und die Eiermischung mit einem Schuss Kochwasser rasch unterrühren, bis eine cremige Sauce entsteht.",
          "Sofort servieren.",
          "Tipp für die Lunchboxen: Am nächsten Tag mit einem Schuss Wasser in der Pfanne aufwärmen, nicht in der Mikrowelle kochen."
        ],
        "note": "Die Carbonara wird mit Bresaola vom Rind statt mit der klassischen Zutat gemacht."
      },
      {
        "id": "pilzrisotto",
        "name": "Pilzrisotto mit Grana Padano",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 22,
        "kcal": 690,
        "items": [
          [
            "risottoreis",
            320
          ],
          [
            "champignons",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ],
          [
            "grana",
            1
          ],
          [
            "peterli",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Butter",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "320 g Risottoreis",
          "500 g Champignons",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "120 g Grana Padano, gerieben",
          "1 Topf Peterli",
          "1,2 Liter Gemüsebouillon",
          "2 EL Olivenöl",
          "1 EL Butter",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Gemüsebouillon erhitzen und warm halten. Champignons in Scheiben schneiden, Zwiebel und Knoblauch fein hacken.",
          "Champignons in einer Pfanne in Olivenöl 8 Minuten kräftig anbraten und beiseitestellen.",
          "Zwiebel in Butter 3 Minuten glasig dünsten, Knoblauch und Risottoreis zugeben und 2 Minuten unter Rühren anrösten.",
          "Nach und nach Gemüsebouillon schöpfkellenweise dazugeben und 18 Minuten unter häufigem Rühren garen.",
          "Pilze unterheben und Grana Padano einrühren, mit Salz und Pfeffer abschmecken.",
          "Peterli hacken und darüberstreuen.",
          "Tipp für die Lunchboxen: Risotto mit einem Schuss Wasser aufwärmen, dann wird er wieder cremig."
        ]
      },
      {
        "id": "pesto-pasta-kartoffeln",
        "name": "Pasta alla Genovese mit Kartoffeln und Bohnen",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 24,
        "kcal": 690,
        "items": [
          [
            "fusilli",
            400
          ],
          [
            "kartoffeln",
            400
          ],
          [
            "gruenebohnen",
            300
          ],
          [
            "pesto",
            2
          ],
          [
            "grana",
            0.5
          ]
        ],
        "pantry": [
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Fusilli",
          "400 g Kartoffeln",
          "300 g grüne Bohnen, tiefgekühlt",
          "2 Gläser Pesto alla Genovese",
          "60 g Grana Padano, gerieben",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Kartoffeln schälen und in kleine Würfel von 1 cm schneiden.",
          "Salzwasser aufkochen und die Kartoffeln 5 Minuten kochen.",
          "Fusilli ins gleiche Wasser geben und nach Packungsangabe kochen, die grünen Bohnen in den letzten 4 Minuten mitgaren.",
          "Ein Tässchen Kochwasser aufbewahren, alles abgiessen.",
          "Zurück in den Topf geben, Pesto und einen Schuss Kochwasser unterrühren.",
          "Mit Grana Padano, Salz und Pfeffer abschmecken.",
          "Tipp für die Lunchboxen: Schmeckt auch kalt als Pastasalat, einfach mit etwas Olivenöl auffrischen."
        ]
      },
      {
        "id": "parmigiana",
        "name": "Parmigiana di melanzane",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "25 Min. + 50 Min. Ofen",
        "minutes": 75,
        "protein": 28,
        "kcal": 700,
        "items": [
          [
            "aubergine",
            4
          ],
          [
            "sugo",
            2
          ],
          [
            "mozzarella",
            2
          ],
          [
            "grana",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "basilikum",
            1
          ],
          [
            "brot",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "4 Auberginen",
          "2 Gläser Basis-Sugo",
          "300 g Mozzarella",
          "120 g Grana Padano, gerieben",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Topf Basilikum",
          "1 Ruchbrot",
          "4 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 200 °C Ober-/Unterhitze vorheizen. Auberginen in 1 cm dicke Scheiben schneiden, auf zwei Blechen mit Olivenöl und Salz mischen und 20 Minuten backen, bis sie weich sind.",
          "Zwiebel und Knoblauch hacken, in etwas Olivenöl andünsten, Basis-Sugo dazugeben und 8 Minuten köcheln lassen.",
          "Mozzarella in Scheiben schneiden.",
          "Eine Auflaufform abwechselnd mit Tomatensauce, Auberginen, Mozzarella, Basilikum und Grana Padano schichten, mit Sauce und Käse abschliessen.",
          "Im Ofen 30 Minuten backen, bis die Oberfläche goldbraun und blubbernd ist.",
          "10 Minuten ruhen lassen, dann in Stücke schneiden. Ruchbrot dazu servieren.",
          "Tipp für die Lunchboxen: Kalt oder aufgewärmt gleichermassen gut, das Brot separat einpacken."
        ]
      },
      {
        "id": "lasagne-classica",
        "name": "Lasagne al forno mit Rindshack",
        "tags": [
          "italienisch",
          "rind"
        ],
        "time": "35 Min. + 45 Min. Ofen",
        "minutes": 80,
        "protein": 42,
        "kcal": 840,
        "items": [
          [
            "lasagne",
            250
          ],
          [
            "rinderhack",
            500
          ],
          [
            "tomatendose",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "ruebli",
            2
          ],
          [
            "knoblauch",
            2
          ],
          [
            "milch",
            1
          ],
          [
            "mehl",
            50
          ],
          [
            "grana",
            1
          ],
          [
            "mozzarella",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Butter",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "250 g Lasagneblätter",
          "500 g Rindshackfleisch",
          "2 Dosen gehackte Tomaten",
          "1 Zwiebel",
          "2 Rüebli",
          "2 Knoblauchzehen",
          "1 Liter Vollmilch",
          "50 g Weissmehl",
          "50 g Butter",
          "120 g Grana Padano, gerieben",
          "150 g Mozzarella",
          "2 EL Olivenöl",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Zwiebel, Rüebli und Knoblauch fein hacken und in Olivenöl 6 Minuten andünsten.",
          "Rindshackfleisch dazugeben, krümelig anbraten, dann gehackte Tomaten zufügen und 20 Minuten köcheln lassen, mit Salz und Pfeffer würzen.",
          "Für die Béchamel Butter schmelzen, Weissmehl 1 Minute einrühren, die Vollmilch langsam einrühren und 6 Minuten köcheln, bis sie cremig ist. Mit Salz, Pfeffer und Muskat abschmecken.",
          "Ofen auf 190 °C Ober-/Unterhitze vorheizen.",
          "Eine Form mit Sauce, Lasagneblättern und Béchamel schichten, ein paar Mal wiederholen und mit Béchamel, Grana Padano und zerzupftem Mozzarella abschliessen.",
          "35 bis 40 Minuten backen, bis die Oberfläche goldbraun ist, dann 10 Minuten ruhen lassen.",
          "Tipp für die Lunchboxen: Am nächsten Tag lässt sich die Lasagne in festen Stücken schneiden und aufwärmen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "pizza-margherita",
        "name": "Blechpizza Margherita mit Rucola",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "10 Min. + 15 Min. Ofen",
        "minutes": 25,
        "protein": 28,
        "kcal": 700,
        "items": [
          [
            "pizzateig",
            2
          ],
          [
            "sugo",
            1
          ],
          [
            "mozzarella",
            3
          ],
          [
            "cherry",
            250
          ],
          [
            "basilikum",
            1
          ],
          [
            "rucola",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Oregano"
        ],
        "ingredients": [
          "2 Pizzateige, ausgewalzt",
          "1 Glas Basis-Sugo",
          "450 g Mozzarella",
          "250 g Cherrytomaten",
          "1 Topf Basilikum",
          "100 g Rucola",
          "2 EL Olivenöl",
          "Salz, Oregano"
        ],
        "steps": [
          "Ofen auf 230 °C Ober-/Unterhitze vorheizen. Pizzateige samt Backpapier auf zwei Bleche legen.",
          "Basis-Sugo mit Oregano und Salz würzen und dünn auf den Teigen verstreichen, dabei einen Rand frei lassen.",
          "Mozzarella in Stücke reissen, Cherrytomaten halbieren und beides auf den Pizzen verteilen.",
          "Mit etwas Olivenöl beträufeln und 12 bis 15 Minuten backen, bis der Rand goldbraun ist.",
          "Basilikum zupfen und Rucola darüberstreuen.",
          "Sofort servieren.",
          "Tipp für die Lunchboxen: Pizza kalt in Stücken mitnehmen, den Rucola separat einpacken."
        ]
      },
      {
        "id": "cannelloni-spinat-ricotta",
        "name": "Cannelloni-Röllchen mit Spinat und Ricotta",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "30 Min. + 30 Min. Ofen",
        "minutes": 60,
        "protein": 26,
        "kcal": 650,
        "items": [
          [
            "lasagne",
            250
          ],
          [
            "spinat",
            600
          ],
          [
            "ricotta",
            500
          ],
          [
            "sugo",
            2
          ],
          [
            "mozzarella",
            1
          ],
          [
            "grana",
            0.5
          ],
          [
            "knoblauch",
            1
          ],
          [
            "zwiebeln",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "250 g Lasagneblätter",
          "600 g Blattspinat, tiefgekühlt",
          "500 g Ricotta",
          "2 Gläser Basis-Sugo",
          "150 g Mozzarella",
          "60 g Grana Padano, gerieben",
          "1 Knoblauchzehe",
          "1 Zwiebel",
          "2 EL Olivenöl",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Blattspinat auftauen lassen und gut ausdrücken. Zwiebel und Knoblauch hacken und in Olivenöl 4 Minuten andünsten, Spinat 3 Minuten mitbraten.",
          "Ricotta und die Hälfte des Grana Padano unterrühren, mit Salz, Pfeffer und Muskat würzen.",
          "Lasagneblätter 2 Minuten in Salzwasser vorkochen, abtropfen und flach auslegen.",
          "Etwas Füllung auf jedes Blatt streichen und aufrollen.",
          "Basis-Sugo in einer Form verstreichen, die Röllchen mit der Naht nach unten hineinlegen, mit Mozzarella und restlichem Grana Padano bestreuen.",
          "Bei 190 °C 30 Minuten backen, bis es goldbraun ist.",
          "Tipp für die Lunchboxen: Röllchen lassen sich gut kalt oder aufgewärmt essen."
        ]
      },
      {
        "id": "tortelloni-tomaten",
        "name": "Tortelloni mit Cherrytomaten und Basilikum",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 28,
        "kcal": 760,
        "items": [
          [
            "tortelloni",
            750
          ],
          [
            "sugo",
            1
          ],
          [
            "cherry",
            250
          ],
          [
            "basilikum",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "grana",
            0.5
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "750 g Tortelloni Ricotta & Spinat",
          "1 Glas Basis-Sugo",
          "250 g Cherrytomaten",
          "1 Topf Basilikum",
          "1 Zwiebel",
          "60 g Grana Padano, gerieben",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel hacken und in Olivenöl 3 Minuten andünsten.",
          "Cherrytomaten halbieren, zur Zwiebel geben und 5 Minuten braten, bis sie weich werden.",
          "Basis-Sugo dazugeben und 5 Minuten leise köcheln lassen.",
          "Tortelloni in Salzwasser nach Packungsangabe garen und abgiessen.",
          "Tortelloni mit der Sauce vermengen, Basilikum zupfen und mit Grana Padano darüberstreuen.",
          "Mit Salz und Pfeffer abschmecken.",
          "Tipp für die Lunchboxen: Mit etwas mehr Sauce einpacken, damit nichts austrocknet."
        ]
      },
      {
        "id": "gnocchi-kuerbis-salbei",
        "name": "Gnocchi mit Butternut und Salbei",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 22,
        "kcal": 650,
        "items": [
          [
            "gnocchi",
            800
          ],
          [
            "kuerbis",
            600
          ],
          [
            "salbei",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "grana",
            0.5
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Butter",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "800 g Gnocchi",
          "600 g Butternut-Kürbis",
          "1 Topf Salbei",
          "1 Zwiebel",
          "60 g Grana Padano, gerieben",
          "2 EL Olivenöl",
          "2 EL Butter",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Butternut schälen und in kleine Würfel von 1 cm schneiden, Zwiebel hacken.",
          "Olivenöl erhitzen und Butternut mit Zwiebel 10 Minuten bei mittlerer Hitze braten, bis er weich ist.",
          "Gnocchi nach Packungsangabe in Salzwasser garen, bis sie oben schwimmen, und abgiessen.",
          "In einer zweiten Pfanne die Butter schäumen lassen und die Salbeiblätter 1 Minute darin knusprig braten.",
          "Gnocchi zum Butternut geben, mit Salbeibutter übergiessen und kurz schwenken.",
          "Mit Grana Padano, Salz und Pfeffer abschmecken.",
          "Tipp für die Lunchboxen: Gnocchi in einer Pfanne mit etwas Butter kurz aufbraten, das gibt Röstaromen."
        ]
      },
      {
        "id": "dorade-ofen",
        "name": "Dorade aus dem Ofen mit Kartoffeln, Oliven und Cherrytomaten",
        "tags": [
          "italienisch",
          "fisch"
        ],
        "time": "10 Min. + 30 Min. Ofen",
        "minutes": 40,
        "protein": 33,
        "kcal": 560,
        "items": [
          [
            "dorade",
            500
          ],
          [
            "patatli",
            1200
          ],
          [
            "cherry",
            500
          ],
          [
            "oliven",
            150
          ],
          [
            "zitronen",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "peterli",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Dorade-Filets, aufgetaut",
          "1,2 kg Patatli",
          "500 g Cherrytomaten",
          "150 g schwarze Oliven, entsteint",
          "1 Zitrone",
          "2 Knoblauchzehen",
          "1 Topf Peterli",
          "4 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C Ober-/Unterhitze vorheizen. Patatli halbieren, mit Olivenöl, Salz und Pfeffer mischen und auf einem Blech 15 Minuten vorbacken.",
          "Cherrytomaten halbieren, Oliven abtropfen und Knoblauch in Scheiben schneiden.",
          "Tomaten, Oliven und Knoblauch zu den Kartoffeln geben und gut mischen.",
          "Dorade-Filets trockentupfen, salzen und mit der Hautseite nach oben auf das Gemüse legen.",
          "Mit Zitronensaft und etwas Olivenöl beträufeln und weitere 12 bis 15 Minuten backen, bis der Fisch gar ist.",
          "Peterli hacken und darüberstreuen.",
          "Tipp für die Lunchboxen: Fisch am nächsten Tag nur kurz erwärmen oder kalt zu den Kartoffeln essen."
        ],
        "note": "Dorade tiefgekühlt einkaufen, so hält sie bis zum Kochen.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Dorade-Filets aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "crevetten-zucchetti-pasta",
        "name": "Spaghetti mit Crevetten, Zucchetti und Zitrone",
        "tags": [
          "italienisch",
          "fisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 32,
        "kcal": 640,
        "items": [
          [
            "crevetten",
            300
          ],
          [
            "spaghetti",
            400
          ],
          [
            "zucchetti",
            500
          ],
          [
            "knoblauch",
            3
          ],
          [
            "zitronen",
            1
          ],
          [
            "peterli",
            1
          ],
          [
            "cherry",
            250
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Chiliflocken"
        ],
        "ingredients": [
          "300 g Crevetten, aufgetaut",
          "400 g Spaghetti",
          "500 g Zucchetti",
          "3 Knoblauchzehen",
          "1 Zitrone",
          "1 Topf Peterli",
          "250 g Cherrytomaten",
          "3 EL Olivenöl",
          "Salz, Chiliflocken"
        ],
        "steps": [
          "Spaghetti in Salzwasser nach Packungsangabe kochen und ein Tässchen Kochwasser aufbewahren.",
          "Zucchetti in Halbmonde schneiden, Knoblauch hacken und Cherrytomaten halbieren.",
          "Olivenöl erhitzen und die Zucchetti 5 Minuten kräftig anbraten, Cherrytomaten zugeben und 3 Minuten weiterbraten.",
          "Knoblauch, Chiliflocken und Crevetten zugeben und 3 Minuten braten, bis die Crevetten rosa sind.",
          "Spaghetti dazugeben, mit Zitronensaft und einem Schuss Kochwasser schwenken.",
          "Peterli hacken und darüberstreuen.",
          "Tipp für die Lunchboxen: Crevetten nicht nochmals lange erhitzen, sonst werden sie zäh. Kalt als Pastasalat ist es auch gut."
        ],
        "prep": [
          {
            "daysBefore": 0,
            "text": "Crevetten am Morgen im Kühlschrank auftauen"
          }
        ]
      },
      {
        "id": "poulet-milanese",
        "name": "Pouletschnitzel Milanese mit Ofenkartoffeln und Rucola",
        "tags": [
          "italienisch",
          "poulet"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 48,
        "kcal": 780,
        "items": [
          [
            "pouletbrust",
            500
          ],
          [
            "eier",
            2
          ],
          [
            "paniermehl",
            150
          ],
          [
            "mehl",
            50
          ],
          [
            "zitronen",
            1
          ],
          [
            "rucola",
            1
          ],
          [
            "cherry",
            250
          ],
          [
            "patatli",
            600
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer",
          "Balsamico"
        ],
        "ingredients": [
          "500 g Pouletbrust-Schnitzel",
          "2 Eier",
          "150 g Paniermehl",
          "50 g Weissmehl",
          "1 Zitrone",
          "100 g Rucola",
          "250 g Cherrytomaten",
          "600 g Patatli",
          "5 EL Olivenöl",
          "Salz, Pfeffer, Balsamico"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit Olivenöl und Salz mischen und 30 Minuten backen.",
          "Pouletbrust-Schnitzel zwischen Backpapier flach klopfen und salzen.",
          "Weissmehl, verquirlte Eier und Paniermehl in drei flache Teller geben und die Schnitzel nacheinander darin wenden.",
          "Olivenöl in einer Pfanne erhitzen und die Schnitzel pro Seite 4 Minuten goldbraun braten.",
          "Cherrytomaten halbieren und mit Rucola, Balsamico und etwas Olivenöl mischen.",
          "Schnitzel mit Zitronenschnitzen, Salat und Ofenkartoffeln servieren.",
          "Tipp für die Lunchboxen: Schnitzel schmecken auch kalt, den Salat erst am Mittag anmachen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Pouletbrust-Schnitzel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "poulet-zitrone-rahm",
        "name": "Zitronen-Rahmpoulet mit Broccoli und Reis",
        "tags": [
          "poulet",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 45,
        "kcal": 760,
        "items": [
          [
            "pouletbrust",
            500
          ],
          [
            "jasminreis",
            320
          ],
          [
            "rahm",
            200
          ],
          [
            "zitronen",
            1
          ],
          [
            "broccoli",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Hühnerbouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Pouletbrust-Schnitzel",
          "320 g Jasminreis",
          "200 g Vollrahm",
          "1 Zitrone",
          "500 g Broccoli",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "2 EL Olivenöl",
          "150 ml Hühnerbouillon",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Jasminreis nach Packungsangabe kochen. Broccoli in Röschen teilen.",
          "Pouletbrust-Schnitzel in Streifen schneiden, salzen und in Olivenöl 5 Minuten goldbraun anbraten, dann herausnehmen.",
          "Zwiebel und Knoblauch hacken und im Bratfett 2 Minuten andünsten, Hühnerbouillon dazugiessen.",
          "Broccoli zugeben, zugedeckt 5 Minuten garen, dann Vollrahm und Zitronensaft einrühren.",
          "Poulet zurück in die Pfanne geben und 2 Minuten ziehen lassen, mit Pfeffer abschmecken.",
          "Mit dem Jasminreis servieren.",
          "Tipp für die Lunchboxen: Reis und Poulet getrennt einpacken, so wird der Reis nicht matschig."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Pouletbrust-Schnitzel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "poulet-gemuese-curry",
        "name": "Poulet-Gemüse-Curry mit Kokosmilch",
        "tags": [
          "poulet"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 40,
        "kcal": 780,
        "items": [
          [
            "pouletschenkel",
            600
          ],
          [
            "kokosmilch",
            1
          ],
          [
            "currypaste",
            1
          ],
          [
            "peperoni",
            2
          ],
          [
            "gemuesemix",
            400
          ],
          [
            "jasminreis",
            320
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "ingwer",
            20
          ]
        ],
        "pantry": [
          "Öl",
          "Salz"
        ],
        "ingredients": [
          "600 g Poulet-Oberschenkel",
          "1 Dose Kokosmilch",
          "3 EL Rote Currypaste",
          "2 Peperoni",
          "400 g Gemüsemischung, tiefgekühlt",
          "320 g Jasminreis",
          "1 Zwiebel",
          "20 g Ingwer",
          "2 EL Öl",
          "Salz"
        ],
        "steps": [
          "Jasminreis nach Packungsangabe kochen.",
          "Poulet-Oberschenkel in Stücke schneiden, Zwiebel hacken, Ingwer fein reiben und Peperoni in Streifen schneiden.",
          "Öl erhitzen und das Poulet 6 Minuten rundum anbraten, Zwiebel und Ingwer 2 Minuten mitbraten.",
          "Rote Currypaste einrühren und 1 Minute rösten, dann Kokosmilch dazugiessen.",
          "Peperoni und Gemüsemischung zugeben und 12 Minuten leise köcheln lassen, bis das Poulet gar ist.",
          "Mit Salz abschmecken und mit dem Jasminreis servieren.",
          "Tipp für die Lunchboxen: Curry und Reis zusammen einpacken, beides lässt sich gut aufwärmen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "zwiebel-lauch-quiche",
        "name": "Lauch-Zwiebel-Quiche mit Gruyère",
        "tags": [
          "vegetarisch"
        ],
        "time": "15 Min. + 30 Min. Ofen",
        "minutes": 45,
        "protein": 24,
        "kcal": 700,
        "items": [
          [
            "kuchenteig",
            1
          ],
          [
            "lauch47",
            500
          ],
          [
            "zwiebeln",
            2
          ],
          [
            "eier",
            3
          ],
          [
            "rahm",
            200
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Butter",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "1 Kuchenteig, ausgewalzt",
          "500 g Lauch",
          "2 Zwiebeln",
          "3 Eier",
          "200 g Vollrahm",
          "130 g Gruyère, gerieben",
          "1 EL Butter",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Ofen auf 200 °C Ober-/Unterhitze vorheizen und den Kuchenteig in eine Form legen, den Boden mehrmals einstechen.",
          "Lauch in Ringe und Zwiebeln in Streifen schneiden.",
          "Butter erhitzen und Lauch mit Zwiebeln 8 Minuten weich dünsten, mit Salz und Pfeffer würzen.",
          "Eier mit Vollrahm, Muskat und der Hälfte des Gruyère verquirlen.",
          "Gemüse auf dem Teig verteilen, Eiermasse darübergiessen und mit dem restlichen Gruyère bestreuen.",
          "30 Minuten backen, bis die Quiche gestockt und goldbraun ist.",
          "Tipp für die Lunchboxen: Quiche lässt sich kalt in Stücken essen, dazu passt ein Apfel."
        ]
      },
      {
        "id": "roesti-spinat-ei",
        "name": "Rösti mit Spinat und Spiegelei",
        "tags": [
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 28,
        "kcal": 700,
        "items": [
          [
            "kartoffeln",
            1200
          ],
          [
            "spinat",
            400
          ],
          [
            "eier",
            4
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Butter",
          "Öl",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "1,2 kg Kartoffeln, festkochend",
          "400 g Blattspinat, tiefgekühlt",
          "4 Eier",
          "1 Zwiebel",
          "130 g Gruyère, gerieben",
          "2 EL Butter",
          "2 EL Öl",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Kartoffeln mit der Schale 15 Minuten vorkochen, abkühlen lassen, schälen und grob raffeln.",
          "Blattspinat auftauen lassen und gut ausdrücken. Zwiebel hacken und in Butter 3 Minuten andünsten, Spinat 3 Minuten mitbraten, mit Salz, Pfeffer und Muskat würzen.",
          "Öl in einer grossen Pfanne erhitzen, die geraffelten Kartoffeln salzen, in die Pfanne drücken und 10 Minuten braten.",
          "Rösti wenden, mit Gruyère bestreuen und weitere 8 Minuten braten.",
          "Eier in einer zweiten Pfanne zu Spiegeleiern braten.",
          "Rösti mit Spinat und Spiegelei anrichten.",
          "Tipp für die Lunchboxen: Rösti in der Pfanne aufknuspern, das Ei kalt oder hart gekocht mitnehmen."
        ]
      },
      {
        "id": "aelplermagronen",
        "name": "Älplermagronen mit Apfelmus",
        "tags": [
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 32,
        "kcal": 850,
        "items": [
          [
            "hoernli",
            500
          ],
          [
            "kartoffeln",
            400
          ],
          [
            "zwiebeln",
            2
          ],
          [
            "gruyere",
            2
          ],
          [
            "rahm",
            200
          ],
          [
            "apfelmus",
            1
          ]
        ],
        "pantry": [
          "Butter",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "500 g Hörnli",
          "400 g Kartoffeln",
          "2 Zwiebeln",
          "260 g Gruyère, gerieben",
          "200 g Vollrahm",
          "1 Glas Apfelmus",
          "2 EL Butter",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Kartoffeln schälen und in 1 cm grosse Würfel schneiden.",
          "Salzwasser aufkochen, die Kartoffeln 5 Minuten kochen, dann die Hörnli zugeben und nach Packungsangabe fertig garen.",
          "Zwiebeln in Ringe schneiden und in Butter 15 Minuten bei mittlerer Hitze goldbraun rösten.",
          "Hörnli und Kartoffeln abgiessen und zurück in den Topf geben.",
          "Vollrahm und Gruyère unterrühren, bei kleiner Hitze schmelzen lassen und mit Salz, Pfeffer und Muskat abschmecken.",
          "Mit den Röstzwiebeln und Apfelmus servieren.",
          "Tipp für die Lunchboxen: Röstzwiebeln separat einpacken, damit sie knusprig bleiben."
        ]
      },
      {
        "id": "gebratener-reis-tofu",
        "name": "Gebratener Reis mit Ei, Tofu und Gemüse",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 32,
        "kcal": 720,
        "items": [
          [
            "jasminreis",
            320
          ],
          [
            "eier",
            4
          ],
          [
            "tofu",
            400
          ],
          [
            "gemuesemix",
            500
          ],
          [
            "fruehlingszw",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ingwer",
            20
          ]
        ],
        "pantry": [
          "Öl",
          "Sojasauce",
          "Salz"
        ],
        "ingredients": [
          "320 g Jasminreis",
          "4 Eier",
          "400 g Tofu nature",
          "500 g Gemüsemischung, tiefgekühlt",
          "1 Bund Frühlingszwiebeln",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "3 EL Öl",
          "3 EL Sojasauce",
          "Salz"
        ],
        "steps": [
          "Jasminreis nach Packungsangabe kochen und auf einem Blech ausbreiten, damit er abtrocknet.",
          "Tofu in Würfel schneiden und in Öl 8 Minuten knusprig braten, dann herausnehmen.",
          "Knoblauch und Ingwer fein hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Gemüsemischung mit Knoblauch und Ingwer in der gleichen Pfanne 6 Minuten braten.",
          "Reis zugeben und 4 Minuten mitbraten, dann an den Rand schieben, Eier in die Mitte schlagen und rühren, bis sie stocken.",
          "Tofu, Sojasauce und Frühlingszwiebeln untermischen.",
          "Tipp für die Lunchboxen: Der Reis vom Vortag gelingt am besten, er schmeckt auch kalt."
        ]
      },
      {
        "id": "linsen-suesskartoffel-eintopf",
        "name": "Linsen-Süsskartoffel-Eintopf mit Curry",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 18,
        "kcal": 640,
        "items": [
          [
            "suesskartoffeln",
            700
          ],
          [
            "rotelinsen",
            200
          ],
          [
            "kokosmilch",
            1
          ],
          [
            "currypaste",
            1
          ],
          [
            "zwiebeln",
            2
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz"
        ],
        "ingredients": [
          "700 g Süsskartoffeln",
          "200 g Rote Linsen",
          "1 Dose Kokosmilch",
          "3 EL Rote Currypaste",
          "2 Zwiebeln",
          "600 ml Wasser",
          "2 EL Olivenöl",
          "Salz"
        ],
        "steps": [
          "Zwiebeln fein hacken und Süsskartoffeln schälen und in kleine Würfel von etwa 1,5 cm schneiden.",
          "Olivenöl in einem grossen Topf erhitzen und die Zwiebeln mit den Süsskartoffeln 4 Minuten unter Rühren andünsten.",
          "Rote Linsen und Rote Currypaste dazugeben und 2 Minuten mitrösten, bis es kräftig duftet.",
          "Kokosmilch und Wasser dazugiessen und alles aufkochen.",
          "Die Hitze reduzieren und den Eintopf zugedeckt etwa 18 Minuten sanft köcheln lassen, bis Linsen und Süsskartoffeln weich sind.",
          "Mit Salz abschmecken. Ist er zu dick, einen Schluck Wasser unterrühren.",
          "Tipp für die Lunchboxen: Der Eintopf wird beim Stehen dicker. Beim Aufwärmen mit einem Schluck Wasser verdünnen."
        ],
        "source": {
          "name": "Fooby",
          "url": "https://fooby.ch/de/rezepte/amp.id-18979.html"
        }
      },
      {
        "id": "rindsgulasch-polenta",
        "name": "Rindsgulasch mit Polenta",
        "tags": [
          "rind"
        ],
        "time": "20 Min. + 100 Min. Schmoren",
        "minutes": 120,
        "protein": 45,
        "kcal": 760,
        "items": [
          [
            "rindsgulasch",
            600
          ],
          [
            "zwiebeln",
            3
          ],
          [
            "peperoni",
            2
          ],
          [
            "tomatendose",
            1
          ],
          [
            "polenta",
            250
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ruebli",
            2
          ]
        ],
        "pantry": [
          "Öl",
          "Paprikapulver",
          "Rinds- oder Gemüsebouillon",
          "Butter",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "600 g Rindsgulasch",
          "3 Zwiebeln",
          "2 Peperoni",
          "1 Dose gehackte Tomaten",
          "250 g Polenta (Maisgriess)",
          "2 Knoblauchzehen",
          "2 Rüebli",
          "2 EL Öl",
          "2 EL Paprikapulver",
          "500 ml Bouillon",
          "1 EL Butter",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Rindsgulasch trockentupfen, salzen und in Öl portionsweise kräftig anbraten, dann herausnehmen.",
          "Zwiebeln hacken und im Bratfett 6 Minuten bräunen, Knoblauch und Paprikapulver 1 Minute mitrösten.",
          "Fleisch zurück in den Topf geben, gehackte Tomaten und Bouillon zugeben und zugedeckt 60 Minuten bei kleiner Hitze schmoren.",
          "Rüebli in Scheiben und Peperoni in Würfel schneiden, zugeben und weitere 30 Minuten schmoren, bis das Fleisch zart ist.",
          "Polenta nach Packungsangabe in Salzwasser kochen, Butter unterrühren.",
          "Gulasch mit Salz und Pfeffer abschmecken und mit der Polenta servieren.",
          "Tipp für die Lunchboxen: Gulasch schmeckt am nächsten Tag noch besser, Polenta separat oder mit Wasser aufwärmen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindsgulasch aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "hacktaetschli-kartoffelstock",
        "name": "Hacktätschli mit Kartoffelstock und Erbsen",
        "tags": [
          "rind"
        ],
        "time": "45 Min.",
        "minutes": 45,
        "protein": 40,
        "kcal": 780,
        "items": [
          [
            "rinderhack",
            500
          ],
          [
            "kartoffeln",
            1000
          ],
          [
            "erbsen",
            400
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "eier",
            1
          ],
          [
            "paniermehl",
            50
          ],
          [
            "milch",
            1
          ]
        ],
        "pantry": [
          "Butter",
          "Öl",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "500 g Rindshackfleisch",
          "1 kg Kartoffeln",
          "400 g Erbsen, tiefgekühlt",
          "1 Zwiebel",
          "1 Ei",
          "50 g Paniermehl",
          "2 dl Vollmilch",
          "2 EL Butter",
          "1 EL Öl",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Kartoffeln schälen, vierteln und in Salzwasser 20 Minuten weich kochen.",
          "Zwiebel fein hacken und mit Rindshackfleisch, Ei, Paniermehl, Salz und Pfeffer gut verkneten, zu 8 flachen Tätschli formen.",
          "Öl erhitzen und die Tätschli pro Seite 5 Minuten braten.",
          "Kartoffeln abgiessen, mit warmer Vollmilch und Butter zerstampfen und mit Salz und Muskat abschmecken.",
          "Erbsen 4 Minuten in Salzwasser oder in der Bratpfanne erhitzen.",
          "Alles zusammen anrichten.",
          "Tipp für die Lunchboxen: Tätschli schmecken auch kalt, den Stock mit einem Schuss Milch aufwärmen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "linsensalat-feta",
        "name": "Linsensalat mit Rüebli, Feta und Ruchbrot",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 28,
        "kcal": 640,
        "items": [
          [
            "linsendose",
            3
          ],
          [
            "ruebli",
            3
          ],
          [
            "feta",
            200
          ],
          [
            "peterli",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "zitronen",
            1
          ],
          [
            "brot",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Senf",
          "Essig",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "3 Dosen Linsen",
          "3 Rüebli",
          "200 g Feta",
          "1 Topf Peterli",
          "1 Zwiebel",
          "1 Zitrone",
          "1 Ruchbrot",
          "4 EL Olivenöl",
          "1 EL Senf",
          "2 EL Essig",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Linsen abspülen und gut abtropfen.",
          "Rüebli raffeln, Zwiebel fein hacken und Peterli hacken.",
          "Für die Sauce Senf, Essig, Zitronensaft und Olivenöl verrühren, mit Salz und Pfeffer abschmecken.",
          "Linsen mit Rüebli, Zwiebel und Sauce mischen und 5 Minuten ziehen lassen.",
          "Feta darüberbröseln und mit Peterli bestreuen.",
          "Mit Ruchbrot servieren.",
          "Tipp für die Lunchboxen: Kalt gut, Feta und Brot separat einpacken."
        ]
      },
      {
        "id": "penne-aubergine",
        "name": "Penne mit Auberginen-Tomaten-Sauce",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 26,
        "kcal": 730,
        "items": [
          [
            "penne",
            500
          ],
          [
            "aubergine",
            2
          ],
          [
            "tomaten",
            3
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Penne",
          "2 Auberginen",
          "3 Dosen gehackte Tomaten (690 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "3 EL Olivenöl",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Auberginen in 2-cm-Würfel schneiden, Zwiebel und Knoblauch hacken.",
          "Öl in einer grossen Pfanne erhitzen, Auberginen mit ½ TL Salz 8 Minuten braten, bis sie weich und leicht braun sind.",
          "Zwiebel und Knoblauch 2 Minuten mitbraten.",
          "Tomaten dazugeben und 15 Minuten offen köcheln lassen.",
          "Gleichzeitig Penne in reichlich Salzwasser nach Packungsangabe kochen. Vor dem Abgiessen eine Tasse Kochwasser aufheben.",
          "Penne mit der Sauce mischen, bei Bedarf etwas Kochwasser dazugeben. Mit Pfeffer abschmecken.",
          "Mit Gruyère bestreuen."
        ]
      },
      {
        "id": "ofen-patatli-cottage",
        "name": "Ofen-Patatli mit Pimientos, Kräuter-Cottage und Spiegelei",
        "tags": [
          "vegetarisch"
        ],
        "time": "10 Min. + 30 Min. Ofen",
        "minutes": 40,
        "protein": 41,
        "kcal": 745,
        "items": [
          [
            "patatli",
            1800
          ],
          [
            "padron",
            200
          ],
          [
            "cottage",
            400
          ],
          [
            "magerquark",
            250
          ],
          [
            "eier",
            8
          ],
          [
            "kraeuter",
            0.5
          ],
          [
            "knoblauch",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Paprikapulver",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1800 g Kartoffeln Patatli",
          "200 g Pimientos de Padrón",
          "400 g Cottage Cheese",
          "250 g Magerquark",
          "8 Eier",
          "½ Topf Peterli",
          "1 Knoblauchzehe",
          "3 EL Olivenöl",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit Olivenöl, Paprikapulver und Salz mischen und auf einem Blech verteilen.",
          "30 Minuten backen, bis sie goldbraun sind, nach der Hälfte wenden.",
          "Cottage Cheese mit Magerquark, gepresstem Knoblauch, gehacktem Peterli, Salz und Pfeffer verrühren.",
          "Pimientos de Padrón für die letzten 8 Minuten mit aufs Blech geben.",
          "Eier in einer Bratpfanne als Spiegeleier braten.",
          "Patatli und Pimientos mit dem Kräuter-Cottage und den Spiegeleiern anrichten und mit grobem Salz bestreuen.",
          "Für die Lunchboxen: Eier hart kochen statt braten. Patatli kurz im Ofen oder in der Pfanne aufwärmen, den Dip kalt dazu."
        ]
      },
      {
        "id": "suesskartoffel-chili",
        "name": "Süsskartoffel-Chili sin Carne mit Reis und Joghurt",
        "tags": [
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 20,
        "kcal": 680,
        "items": [
          [
            "suesskartoffeln",
            800
          ],
          [
            "kidney",
            2
          ],
          [
            "tomatendose",
            2
          ],
          [
            "peperoni",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "joghurt",
            250
          ],
          [
            "jasminreis",
            250
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Kreuzkümmel",
          "Paprikapulver",
          "Chilipulver",
          "Salz"
        ],
        "ingredients": [
          "800 g Süsskartoffeln",
          "2 Dosen Kidneybohnen",
          "2 Dosen gehackte Tomaten (800 g)",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "250 g Joghurt nature",
          "250 g Jasminreis",
          "2 EL Olivenöl",
          "2 TL Kreuzkümmel",
          "2 TL Paprikapulver",
          "1 TL Chilipulver",
          "Salz"
        ],
        "steps": [
          "Zwiebel und Knoblauch hacken, Peperoni würfeln. Süsskartoffeln schälen und in 1,5 cm grosse Würfel schneiden.",
          "Olivenöl in einem Topf erhitzen. Zwiebel, Knoblauch und Peperoni 5 Minuten andünsten, dann Kreuzkümmel, Paprikapulver und Chilipulver 1 Minute mitrösten.",
          "Süsskartoffeln, Tomaten und einen Becher Wasser dazugeben. Zugedeckt 20 Minuten köcheln.",
          "Inzwischen Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Kidneybohnen abspülen, unter das Chili mischen und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Chili mit Reis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Chili wird über Nacht noch würziger. Joghurt separat einpacken."
        ]
      },
      {
        "id": "gefuellte-peperoni",
        "name": "Gefüllte Peperoni mit Couscous, Kichererbsen und Feta",
        "tags": [
          "vegetarisch"
        ],
        "time": "20 Min. + 35 Min. Ofen",
        "minutes": 55,
        "protein": 32,
        "kcal": 740,
        "items": [
          [
            "peperoni",
            4
          ],
          [
            "couscous",
            200
          ],
          [
            "kichererbsen",
            1
          ],
          [
            "feta",
            400
          ],
          [
            "sugo",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ],
          [
            "kraeuter",
            0.5
          ],
          [
            "joghurt",
            250
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Kreuzkümmel",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "4 Peperoni",
          "200 g Couscous",
          "1 Dose Kichererbsen",
          "400 g Feta",
          "1 Glas Sugo Basilikum (500 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "½ Topf Peterli",
          "250 g Joghurt nature",
          "2 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 200 °C vorheizen. Peperoni längs halbieren und entkernen.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Zwiebel und Knoblauch hacken und in Olivenöl 4 Minuten andünsten. Abgespülte Kichererbsen und Kreuzkümmel 2 Minuten mitbraten.",
          "Couscous, Kichererbsen, gehackten Peterli und die Hälfte des Fetas mischen, salzen und pfeffern.",
          "Sugo in eine Gratinform giessen, Peperoni hineinsetzen und mit der Couscousmasse füllen. Restlichen Feta darüberbröseln.",
          "Zugedeckt 20 Minuten, dann offen 15 Minuten backen, bis die Peperoni weich sind.",
          "Mit Joghurt servieren.",
          "Für die Lunchboxen: Peperoni mit etwas Sauce einpacken. Schmeckt aufgewärmt und lauwarm."
        ]
      },
      {
        "id": "tm-tomatencremesuppe",
        "name": "Tomatencremesuppe mit Basilikum und Ruchbrot",
        "tags": [
          "italienisch",
          "vegetarisch",
          "thermomix"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 17,
        "kcal": 560,
        "items": [
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "tomaten",
            3
          ],
          [
            "kartoffeln",
            300
          ],
          [
            "basilikum",
            1
          ],
          [
            "rahm",
            100
          ],
          [
            "grana",
            0.5
          ],
          [
            "brot",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "3 Dosen gehackte Tomaten (je 230 g)",
          "300 g Kartoffeln",
          "1 Topf Basilikum",
          "100 g Vollrahm",
          "60 g Grana Padano, gerieben",
          "1 Ruchbrot (500 g)",
          "2 EL Olivenöl",
          "600 ml Wasser",
          "1 EL Gemüsebouillon (Pulver)",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel und Knoblauch grob zerkleinern, in den Mixtopf geben und 5 Sekunden auf Stufe 5 hacken. Mit dem Spatel nach unten schieben.",
          "Olivenöl zugeben und 3 Minuten bei 100 °C auf Stufe 1 dünsten.",
          "Kartoffeln schälen und in kleine Würfel schneiden. Mit den Tomaten, dem Wasser und der Bouillon in den Mixtopf geben und 20 Minuten bei 100 °C auf Stufe 1 garen (Messbecher aufgesetzt).",
          "Basilikumblätter und Rahm zugeben, den Deckel gut verschliessen und die Suppe 1 Minute langsam von Stufe 1 auf Stufe 8 steigernd pürieren. Vorsicht, sie ist heiss.",
          "Mit Salz und Pfeffer abschmecken. Mit Grana Padano bestreuen, das Brot dazu schneiden.",
          "Tipp für die Lunchboxen: Die Suppe hält sich gut 3 Tage im Kühlschrank und schmeckt aufgewärmt noch besser."
        ]
      },
      {
        "id": "tm-kuerbis-kokos-suppe",
        "name": "Kürbis-Kokos-Suppe mit Kichererbsen",
        "tags": [
          "vegetarisch",
          "thermomix"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 20,
        "kcal": 620,
        "items": [
          [
            "kuerbis",
            700
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "ingwer",
            20
          ],
          [
            "kokosmilch",
            1
          ],
          [
            "kichererbsen",
            1
          ],
          [
            "brot",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer",
          "Muskat"
        ],
        "ingredients": [
          "700 g Butternut-Kürbis",
          "1 Zwiebel",
          "20 g Ingwer",
          "1 Dose Kokosmilch (400 ml)",
          "1 Dose Kichererbsen (400 g)",
          "1 Ruchbrot (500 g)",
          "2 EL Olivenöl",
          "400 ml Wasser",
          "1 EL Gemüsebouillon (Pulver)",
          "Salz, Pfeffer, Muskat"
        ],
        "steps": [
          "Kürbis schälen, entkernen und in Würfel schneiden. Zwiebel und Ingwer grob zerkleinern.",
          "Zwiebel und Ingwer in den Mixtopf geben und 5 Sekunden auf Stufe 5 hacken. Olivenöl zugeben und 3 Minuten bei 100 °C auf Stufe 1 dünsten.",
          "Kürbis, Wasser und Bouillon zugeben und 18 Minuten bei 100 °C auf Stufe 1 garen (Messbecher aufgesetzt).",
          "Kokosmilch zugeben und 1 Minute langsam von Stufe 1 auf Stufe 8 steigernd pürieren. Mit Salz, Pfeffer und etwas Muskat abschmecken.",
          "Kichererbsen abspülen, in einer Pfanne mit etwas Öl 5 Minuten knusprig anbraten und über die Suppe geben.",
          "Das Brot dazu schneiden."
        ]
      },
      {
        "id": "tm-erbsen-zitronen-risotto",
        "name": "Erbsen-Zitronen-Risotto aus dem Thermomix",
        "tags": [
          "italienisch",
          "vegetarisch",
          "thermomix"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 21,
        "kcal": 640,
        "items": [
          [
            "risottoreis",
            320
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "erbsen",
            250
          ],
          [
            "zitronen",
            1
          ],
          [
            "grana",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Butter",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "320 g Risottoreis",
          "1 Zwiebel",
          "250 g Erbsen, tiefgekühlt",
          "1 Zitrone",
          "120 g Grana Padano, gerieben",
          "1 Liter Wasser",
          "1 EL Gemüsebouillon (Pulver)",
          "1 EL Olivenöl",
          "2 EL Butter",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel grob zerkleinern, in den Mixtopf geben und 5 Sekunden auf Stufe 5 hacken. Mit dem Spatel nach unten schieben.",
          "Olivenöl und 1 EL Butter zugeben und 3 Minuten bei 100 °C auf Stufe 1 dünsten.",
          "Risottoreis zugeben und 2 Minuten bei 100 °C im Linkslauf auf Rührstufe anrösten.",
          "Wasser und Bouillon zugeben und 14 Minuten bei 100 °C im Linkslauf auf Rührstufe garen (Messbecher aufgesetzt).",
          "Gefrorene Erbsen zugeben und weitere 4 Minuten bei 100 °C im Linkslauf auf Rührstufe garen.",
          "Abrieb und Saft der Zitrone, Grana Padano und die restliche Butter zugeben und 30 Sekunden im Linkslauf auf Rührstufe verrühren. Mit Salz und Pfeffer abschmecken und 3 Minuten zugedeckt ruhen lassen.",
          "Tipp für die Lunchboxen: Mit einem Schuss Wasser aufwärmen, dann wird der Risotto wieder cremig."
        ]
      },
      {
        "id": "tm-bolognese-spaghetti",
        "name": "Ragù alla Bolognese mit Spaghetti",
        "tags": [
          "italienisch",
          "rind",
          "thermomix"
        ],
        "time": "45 Min.",
        "minutes": 45,
        "protein": 42,
        "kcal": 780,
        "items": [
          [
            "rinderhack",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "ruebli",
            2
          ],
          [
            "knoblauch",
            2
          ],
          [
            "tomaten",
            3
          ],
          [
            "spaghetti",
            400
          ],
          [
            "grana",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Rinds- oder Gemüsebouillon",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Rindshackfleisch",
          "1 Zwiebel",
          "2 Rüebli",
          "2 Knoblauchzehen",
          "3 Dosen gehackte Tomaten (je 230 g)",
          "400 g Spaghetti",
          "60 g Grana Padano, gerieben",
          "2 EL Olivenöl",
          "1 TL Bouillon (Pulver)",
          "1 TL Oregano",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Rüebli und Knoblauch grob zerkleinern, in den Mixtopf geben und 5 Sekunden auf Stufe 5 hacken. Mit dem Spatel nach unten schieben.",
          "Olivenöl zugeben und 4 Minuten bei 120 °C auf Stufe 1 dünsten.",
          "Hackfleisch zugeben und 6 Minuten bei 120 °C im Linkslauf auf Rührstufe anbraten, bis es nicht mehr rosa ist.",
          "Tomaten, Bouillon, Oregano, Salz und Pfeffer zugeben und 25 Minuten bei 100 °C im Linkslauf auf Rührstufe köcheln lassen. Anstelle des Messbechers den Gareinsatz als Spritzschutz aufsetzen, damit die Sauce eindickt.",
          "Während die Sauce kocht, die Spaghetti in Salzwasser nach Packungsangabe bissfest kochen.",
          "Spaghetti mit der Sauce mischen und mit Grana Padano bestreuen.",
          "Tipp für die Lunchboxen: Mehr Sauce einfüllen, die Pasta saugt sie über Nacht auf."
        ]
      },
      {
        "id": "tm-rote-linsen-dal",
        "name": "Rotes Linsen-Dal mit Kokosmilch und Reis",
        "tags": [
          "vegetarisch",
          "thermomix"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 28,
        "kcal": 730,
        "items": [
          [
            "rotelinsen",
            250
          ],
          [
            "kokosmilch",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ingwer",
            20
          ],
          [
            "currypaste",
            0.25
          ],
          [
            "tomaten",
            2
          ],
          [
            "spinat",
            150
          ],
          [
            "jasminreis",
            320
          ]
        ],
        "pantry": [
          "Öl",
          "Gemüsebouillon",
          "Salz",
          "Kreuzkümmel"
        ],
        "ingredients": [
          "250 g rote Linsen",
          "1 Dose Kokosmilch (400 ml)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "1 EL rote Currypaste",
          "2 Dosen gehackte Tomaten (je 230 g)",
          "150 g Blattspinat, tiefgekühlt",
          "320 g Jasminreis",
          "300 ml Wasser",
          "1 EL Öl",
          "1 TL Kreuzkümmel",
          "1 TL Gemüsebouillon (Pulver)",
          "Salz"
        ],
        "steps": [
          "Reis in einem Topf nach Packungsangabe kochen.",
          "Zwiebel, Knoblauch und Ingwer grob zerkleinern, in den Mixtopf geben und 5 Sekunden auf Stufe 5 hacken. Öl, Currypaste und Kreuzkümmel zugeben und 3 Minuten bei 100 °C auf Stufe 1 andünsten.",
          "Linsen in einem Sieb abspülen und mit Tomaten, Kokosmilch, Wasser und Bouillon in den Mixtopf geben.",
          "18 Minuten bei 100 °C im Linkslauf auf Rührstufe garen (Messbecher aufgesetzt).",
          "Gefrorenen Spinat zugeben und 3 Minuten bei 100 °C im Linkslauf auf Rührstufe weiterkochen. Mit Salz abschmecken.",
          "Das Dal über den Reis geben.",
          "Tipp für die Lunchboxen: Das Dal schmeckt am nächsten Tag noch intensiver."
        ]
      },
      {
        "id": "tm-polenta-pilzragout",
        "name": "Cremige Polenta mit Pilzragout",
        "tags": [
          "italienisch",
          "vegetarisch",
          "thermomix"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 26,
        "kcal": 660,
        "items": [
          [
            "polenta",
            250
          ],
          [
            "milch",
            0.5
          ],
          [
            "champignons",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ],
          [
            "grana",
            1
          ],
          [
            "peterli",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Butter",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "250 g Polenta (Maisgriess)",
          "500 ml Vollmilch",
          "700 ml Wasser",
          "500 g Champignons",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "120 g Grana Padano, gerieben",
          "1 Topf Peterli",
          "2 EL Olivenöl",
          "1 EL Butter",
          "1 EL Gemüsebouillon (Pulver)",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Milch, Wasser, Bouillon und 1 TL Salz in den Mixtopf geben und 7 Minuten bei 100 °C auf Stufe 1 aufkochen.",
          "Polenta zugeben und 15 Minuten bei 100 °C im Linkslauf auf Rührstufe garen (Messbecher aufgesetzt).",
          "In der Zwischenzeit Champignons in Scheiben schneiden, Zwiebel und Knoblauch fein hacken. Pilze in einer grossen Pfanne in Olivenöl 8 Minuten kräftig anbraten, Zwiebel und Knoblauch zugeben und 3 Minuten mitbraten.",
          "Grana Padano und Butter in die Polenta rühren (30 Sekunden im Linkslauf auf Rührstufe).",
          "Polenta auf Teller verteilen, das Pilzragout darübergeben und mit gehacktem Peterli bestreuen."
        ]
      },
      {
        "id": "tm-minestrone-hoernli",
        "name": "Minestrone mit Hörnli und Kichererbsen",
        "tags": [
          "italienisch",
          "vegetarisch",
          "thermomix"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 28,
        "kcal": 640,
        "items": [
          [
            "ruebli",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "kartoffeln",
            250
          ],
          [
            "gemuesemix",
            300
          ],
          [
            "tomaten",
            2
          ],
          [
            "hoernli",
            160
          ],
          [
            "kichererbsen",
            1
          ],
          [
            "grana",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "2 Rüebli",
          "1 Zwiebel",
          "250 g Kartoffeln",
          "300 g Gemüsemischung, tiefgekühlt",
          "2 Dosen gehackte Tomaten (je 230 g)",
          "160 g Hörnli",
          "1 Dose Kichererbsen (400 g)",
          "60 g Grana Padano, gerieben",
          "800 ml Wasser",
          "2 EL Olivenöl",
          "1 EL Gemüsebouillon (Pulver)",
          "1 TL Oregano",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Rüebli, Zwiebel und Kartoffeln in kleine Würfel schneiden.",
          "Zwiebel in den Mixtopf geben, 5 Sekunden auf Stufe 4 hacken. Olivenöl zugeben und 3 Minuten bei 100 °C auf Stufe 1 dünsten.",
          "Rüebli, Kartoffeln, Tomaten, Wasser, Bouillon und Oregano zugeben und 15 Minuten bei 100 °C im Linkslauf auf Rührstufe garen (Messbecher aufgesetzt).",
          "Gemüsemischung, abgespülte Kichererbsen und Hörnli zugeben und weitere 10 Minuten bei 100 °C im Linkslauf auf Rührstufe garen, bis die Hörnli weich sind.",
          "Mit Salz und Pfeffer abschmecken und mit Grana Padano bestreuen.",
          "Tipp für die Lunchboxen: Die Hörnli saugen Flüssigkeit auf. Beim Aufwärmen etwas Wasser zugeben."
        ]
      },
      {
        "id": "tm-lauch-kartoffelsuppe",
        "name": "Lauch-Kartoffel-Suppe mit Gruyère-Crostini",
        "tags": [
          "vegetarisch",
          "thermomix"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 26,
        "kcal": 690,
        "items": [
          [
            "lauch47",
            500
          ],
          [
            "kartoffeln",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "rahm",
            100
          ],
          [
            "brot",
            1
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Butter",
          "Gemüsebouillon",
          "Muskat",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Lauch",
          "500 g Kartoffeln",
          "1 Zwiebel",
          "100 g Vollrahm",
          "1 Ruchbrot (500 g)",
          "130 g Gruyère, gerieben",
          "1 EL Butter",
          "700 ml Wasser",
          "1 EL Gemüsebouillon (Pulver)",
          "Muskat, Salz, Pfeffer"
        ],
        "steps": [
          "Backofen auf 220 °C Oberhitze vorheizen. Brot in Scheiben schneiden, auf ein Blech legen und mit Gruyère belegen.",
          "Lauch in Ringe schneiden, Kartoffeln schälen und würfeln, Zwiebel grob zerkleinern.",
          "Zwiebel und Butter in den Mixtopf geben und 3 Minuten bei 100 °C auf Stufe 1 dünsten. Lauch zugeben und 3 Minuten mitdünsten.",
          "Kartoffeln, Wasser und Bouillon zugeben und 20 Minuten bei 100 °C auf Stufe 1 garen (Messbecher aufgesetzt). Währenddessen die Crostini 8 Minuten im Ofen überbacken.",
          "Rahm zugeben und 1 Minute langsam von Stufe 1 auf Stufe 8 steigernd pürieren. Mit Muskat, Salz und Pfeffer abschmecken.",
          "Die Suppe mit den Crostini servieren."
        ]
      },
      {
        "id": "tm-pizza-pilze-mozzarella",
        "name": "Pizza vom Blech mit Thermomix-Teig, Pilzen und Mozzarella",
        "tags": [
          "italienisch",
          "vegetarisch",
          "thermomix"
        ],
        "time": "60 Min.",
        "minutes": 60,
        "protein": 34,
        "kcal": 830,
        "items": [
          [
            "mehl",
            600
          ],
          [
            "tomaten",
            2
          ],
          [
            "knoblauch",
            1
          ],
          [
            "mozzarella",
            3
          ],
          [
            "champignons",
            250
          ],
          [
            "basilikum",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Trockenhefe",
          "Salz",
          "Oregano"
        ],
        "ingredients": [
          "600 g Weissmehl",
          "1 Beutel Trockenhefe (7 g)",
          "330 ml lauwarmes Wasser",
          "2 EL Olivenöl",
          "1,5 TL Salz",
          "2 Dosen gehackte Tomaten (je 230 g)",
          "1 Knoblauchzehe",
          "3 Mozzarella (je 150 g)",
          "250 g Champignons",
          "1 Topf Basilikum",
          "1 TL Oregano"
        ],
        "steps": [
          "Wasser, Hefe, Olivenöl, Salz und Mehl in den Mixtopf geben, 5 Sekunden auf Stufe 5 mischen und dann 3 Minuten auf Teigstufe kneten.",
          "Den Teig herausnehmen, mit einem feuchten Tuch bedecken und 30 Minuten an einem warmen Ort gehen lassen. Den Mixtopf kurz ausspülen.",
          "Knoblauch in den Mixtopf geben, 3 Sekunden auf Stufe 7 hacken. Tomaten, Oregano und eine Prise Salz zugeben und 10 Minuten bei 100 °C auf Stufe 1 köcheln lassen.",
          "Backofen auf 240 °C Ober- und Unterhitze vorheizen. Champignons in Scheiben schneiden, Mozzarella zerzupfen.",
          "Den Teig auf einem Blech mit Backpapier ausrollen, mit der Sauce bestreichen und mit Pilzen und Mozzarella belegen.",
          "12 bis 15 Minuten backen, bis der Rand goldbraun ist. Mit Basilikum bestreuen.",
          "Tipp für die Lunchboxen: Kalt und aufgewärmt gut. Eine Hälfte kann gleich eingepackt werden."
        ]
      },
      {
        "id": "tm-poulet-pilz-rahm",
        "name": "Poulet-Pilz-Geschnetzeltes in Rahmsauce mit Hörnli",
        "tags": [
          "poulet",
          "thermomix"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 48,
        "kcal": 790,
        "items": [
          [
            "pouletbrust",
            500
          ],
          [
            "champignons",
            250
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "rahm",
            200
          ],
          [
            "hoernli",
            320
          ],
          [
            "peterli",
            1
          ]
        ],
        "pantry": [
          "Öl",
          "Hühnerbouillon",
          "Salz",
          "Pfeffer",
          "Paprikapulver"
        ],
        "ingredients": [
          "500 g Pouletbrust",
          "250 g Champignons",
          "1 Zwiebel",
          "200 g Vollrahm",
          "320 g Hörnli",
          "1 Topf Peterli",
          "2 EL Öl",
          "200 ml Wasser",
          "1 TL Hühnerbouillon (Pulver)",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Pouletbrust in dünne Streifen schneiden und mit Salz, Pfeffer und Paprikapulver würzen. Champignons in Scheiben schneiden.",
          "Hörnli in einem Topf in Salzwasser nach Packungsangabe bissfest kochen.",
          "Zwiebel grob zerkleinern, in den Mixtopf geben und 5 Sekunden auf Stufe 4 hacken. Öl zugeben und 3 Minuten bei 120 °C auf Stufe 1 dünsten.",
          "Pouletstreifen zugeben und 6 Minuten bei 120 °C im Linkslauf auf Rührstufe anbraten. Champignons zugeben und 4 Minuten weiterbraten.",
          "Wasser, Bouillon und Rahm zugeben und 8 Minuten bei 100 °C im Linkslauf auf Rührstufe köcheln lassen. Mit Salz und Pfeffer abschmecken.",
          "Hörnli abgiessen, mit dem Geschnetzelten mischen und mit gehacktem Peterli bestreuen.",
          "Tipp für die Lunchboxen: Mit etwas mehr Sauce einfüllen, die Hörnli saugen sie auf."
        ]
      }
    ],
    "defaultSel": {
      "mo": "pizza-margherita",
      "di": "carbonara-bresaola",
      "mi": "gnocchi-kuerbis-salbei",
      "do": "roesti-spinat-ei",
      "fr": "pasta-pomodoro",
      "sa": "lasagne-classica",
      "so": "aelplermagronen"
    }
  },
  {
    "id": "2026-KW50",
    "start": "2026-12-07",
    "label": "Woche ab Mo 7.12. · Grosseinkauf Sa 5.12. · Migros-Aktionen bis Mi 9.12.",
    "updated": "Preise Stand 3.12.2026, Kanton Zürich. Die Aktionsseiten von Migros und Aldi waren heute nicht abrufbar, deshalb sind alle Preise geschätzt (Aktionen bitte im Laden prüfen). Die Auswahl besteht aus bewährten Rezepten von Fooby und GialloZafferano, in eigenen Worten.",
    "products": {
      "pouletschenkel": {
        "name": "Optigal Poulet-Oberschenkel",
        "label": "ca. 600 g",
        "store": "Migros",
        "unit": "g",
        "pack": 600,
        "price": 5.61,
        "cat": "fleisch",
        "approx": true
      },
      "lachs": {
        "name": "Lachsfilet ohne Haut, ASC",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 12.95,
        "cat": "fleisch",
        "approx": true
      },
      "kabeljau": {
        "name": "Kabeljaurückenfilets, MSC",
        "label": "450 g",
        "store": "Migros",
        "unit": "g",
        "pack": 450,
        "price": 14.95,
        "cat": "fleisch",
        "approx": true
      },
      "rindchinoise": {
        "name": "Fondue Chinoise Rind, tiefgekühlt",
        "label": "400 g",
        "store": "Migros",
        "unit": "g",
        "pack": 400,
        "price": 13.1,
        "cat": "tk",
        "approx": true
      },
      "rinderhack": {
        "name": "Rindshackfleisch IP-SUISSE",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 9.9,
        "approx": true,
        "cat": "fleisch"
      },
      "grana": {
        "name": "Da Emilio Grana Padano gerieben",
        "label": "3 × 120 g",
        "store": "Migros",
        "unit": "beutel",
        "pack": 3,
        "price": 5.85,
        "cat": "kuehl",
        "approx": true
      },
      "ravioli": {
        "name": "Anna's Best Ravioli Ricotta & Spinaci",
        "label": "4 × 250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 9.5,
        "cat": "kuehl",
        "approx": true
      },
      "agnesi": {
        "name": "Agnesi Tomatensauce Basilico",
        "label": "3 × 400 g",
        "store": "Migros",
        "unit": "dose",
        "pack": 3,
        "price": 5.9,
        "cat": "vorrat",
        "approx": true
      },
      "erbsen": {
        "name": "Farmer's Best Gartenerbsen, tiefgekühlt",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3.75,
        "cat": "tk",
        "approx": true
      },
      "gemuesemix": {
        "name": "Farmer's Best Schweizer Gemüsemischung, tiefgekühlt",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 4.6,
        "cat": "tk",
        "approx": true
      },
      "cherry": {
        "name": "Cherrytomaten gemischt",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 3.45,
        "cat": "gemuese",
        "approx": true
      },
      "padron": {
        "name": "Pimientos de Padrón",
        "label": "200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 1,
        "cat": "gemuese",
        "approx": true
      },
      "patatli": {
        "name": "Kartoffeln Patatli",
        "label": "600 g",
        "store": "Migros",
        "unit": "g",
        "pack": 600,
        "price": 1.41,
        "cat": "gemuese",
        "approx": true
      },
      "lauch": {
        "name": "Lauch grün",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3.8,
        "cat": "gemuese",
        "approx": true
      },
      "zucchetti": {
        "name": "Bio-Zucchetti",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.44,
        "cat": "gemuese",
        "approx": true
      },
      "fusilli": {
        "name": "La Molisana Fusilli",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "rigatoni": {
        "name": "La Molisana Mezzi Rigatoni",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "spaghetti": {
        "name": "La Molisana Spaghetti",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 3,
        "cat": "vorrat",
        "approx": true
      },
      "philadelphia": {
        "name": "Philadelphia Balance",
        "label": "2 × 200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 400,
        "price": 3.9,
        "cat": "kuehl",
        "approx": true
      },
      "cottage": {
        "name": "Cottage Cheese nature",
        "label": "200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 1.54,
        "cat": "kuehl",
        "approx": true
      },
      "raclette": {
        "name": "Raccard Raclette Nature, Scheiben",
        "label": "ca. 200 g",
        "store": "Migros",
        "unit": "g",
        "pack": 200,
        "price": 3.1,
        "cat": "kuehl",
        "approx": true
      },
      "jasminreis": {
        "name": "Bon-Ri Jasminreis",
        "label": "1 kg",
        "store": "Aldi",
        "unit": "g",
        "pack": 1000,
        "price": 1.99,
        "cat": "vorrat",
        "approx": true
      },
      "magerquark": {
        "name": "Magerquark",
        "label": "250 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 250,
        "price": 1.25,
        "cat": "kuehl",
        "approx": true
      },
      "walnuss": {
        "name": "Happy Harvest Walnusskerne",
        "label": "500 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 500,
        "price": 4.89,
        "cat": "vorrat",
        "approx": true
      },
      "kraeuter": {
        "name": "Küchenkräuter (Peterli)",
        "label": "1 Topf",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 2.99,
        "cat": "gemuese",
        "approx": true
      },
      "halloumi": {
        "name": "Halloumi",
        "label": "200 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 200,
        "price": 2.99,
        "approx": true,
        "cat": "kuehl"
      },
      "feta": {
        "name": "Feta",
        "label": "200 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 200,
        "price": 2.29,
        "approx": true,
        "cat": "kuehl"
      },
      "eier": {
        "name": "Freilandeier",
        "label": "10 Stück",
        "store": "Aldi",
        "unit": "stk",
        "pack": 10,
        "price": 4.49,
        "approx": true,
        "cat": "kuehl"
      },
      "kichererbsen": {
        "name": "Kichererbsen",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.89,
        "approx": true,
        "cat": "vorrat"
      },
      "bohnen": {
        "name": "Weisse Bohnen",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.89,
        "approx": true,
        "cat": "vorrat"
      },
      "tomatendose": {
        "name": "Gehackte Tomaten",
        "label": "Dose, 400 g",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 0.69,
        "approx": true,
        "cat": "vorrat"
      },
      "spinat": {
        "name": "Blattspinat, tiefgekühlt",
        "label": "750 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 750,
        "price": 2.29,
        "approx": true,
        "cat": "tk"
      },
      "wraps": {
        "name": "Weizentortillas",
        "label": "8 Stück",
        "store": "Aldi",
        "unit": "stk",
        "pack": 8,
        "price": 2.29,
        "approx": true,
        "cat": "brot"
      },
      "gnocchi": {
        "name": "Gnocchi",
        "label": "2 × 500 g",
        "store": "Aldi",
        "unit": "g",
        "pack": 1000,
        "price": 2.99,
        "approx": true,
        "cat": "kuehl"
      },
      "kokosmilch": {
        "name": "Kokosmilch",
        "label": "Dose, 400 ml",
        "store": "Aldi",
        "unit": "dose",
        "pack": 1,
        "price": 1.39,
        "approx": true,
        "cat": "vorrat"
      },
      "tofu": {
        "name": "Tofu nature",
        "label": "400 g",
        "store": "Migros",
        "unit": "g",
        "pack": 400,
        "price": 3.8,
        "approx": true,
        "cat": "kuehl"
      },
      "rotelinsen": {
        "name": "Rote Linsen",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.5,
        "approx": true,
        "cat": "vorrat"
      },
      "risottoreis": {
        "name": "Risottoreis",
        "label": "1 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1000,
        "price": 2.9,
        "approx": true,
        "cat": "vorrat"
      },
      "couscous": {
        "name": "Couscous",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.9,
        "approx": true,
        "cat": "vorrat"
      },
      "polenta": {
        "name": "Polenta (Maisgriess)",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.2,
        "approx": true,
        "cat": "vorrat"
      },
      "lasagne": {
        "name": "Lasagneblätter",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.2,
        "approx": true,
        "cat": "vorrat"
      },
      "oliven": {
        "name": "Schwarze Oliven, entsteint",
        "label": "Glas, 150 g",
        "store": "Migros",
        "unit": "g",
        "pack": 150,
        "price": 1.95,
        "approx": true,
        "cat": "vorrat"
      },
      "mozzarella": {
        "name": "Mozzarella",
        "label": "150 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.2,
        "approx": true,
        "cat": "kuehl"
      },
      "ricotta": {
        "name": "Ricotta",
        "label": "250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 250,
        "price": 2.3,
        "approx": true,
        "cat": "kuehl"
      },
      "joghurt": {
        "name": "Joghurt nature",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 1.6,
        "approx": true,
        "cat": "kuehl"
      },
      "kartoffeln": {
        "name": "Kartoffeln festkochend",
        "label": "2,5 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 2500,
        "price": 4.5,
        "approx": true,
        "cat": "gemuese"
      },
      "kuerbis": {
        "name": "Butternut-Kürbis",
        "label": "1 Stück, ca. 1,2 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1200,
        "price": 3.9,
        "approx": true,
        "cat": "gemuese"
      },
      "broccoli": {
        "name": "Broccoli",
        "label": "1 Stück, ca. 500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.95,
        "approx": true,
        "cat": "gemuese"
      },
      "champignons": {
        "name": "Champignons weiss",
        "label": "250 g",
        "store": "Migros",
        "unit": "g",
        "pack": 250,
        "price": 2.4,
        "approx": true,
        "cat": "gemuese"
      },
      "peperoni": {
        "name": "Peperoni rot",
        "label": "3 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 3,
        "price": 3.5,
        "approx": true,
        "cat": "gemuese"
      },
      "zwiebeln": {
        "name": "Zwiebeln",
        "label": "1 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 2,
        "approx": true,
        "cat": "gemuese"
      },
      "knoblauch": {
        "name": "Knoblauch",
        "label": "1 Knolle, ca. 10 Zehen",
        "store": "Migros",
        "unit": "stk",
        "pack": 10,
        "price": 1.5,
        "approx": true,
        "cat": "gemuese"
      },
      "ruebli": {
        "name": "Rüebli",
        "label": "1 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 2,
        "approx": true,
        "cat": "gemuese"
      },
      "zitronen": {
        "name": "Zitronen",
        "label": "500 g, ca. 4 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 4,
        "price": 2.2,
        "approx": true,
        "cat": "gemuese"
      },
      "ingwer": {
        "name": "Ingwer",
        "label": "1 Stück, ca. 100 g",
        "store": "Migros",
        "unit": "g",
        "pack": 100,
        "price": 1,
        "approx": true,
        "cat": "gemuese"
      },
      "fruehlingszw": {
        "name": "Frühlingszwiebeln",
        "label": "1 Bund",
        "store": "Migros",
        "unit": "bund",
        "pack": 1,
        "price": 1.8,
        "approx": true,
        "cat": "gemuese"
      },
      "brot": {
        "name": "Ruchbrot",
        "label": "500 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 2.8,
        "approx": true,
        "cat": "brot"
      },
      "lauch47": {
        "name": "Bio-Lauch",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 3.5,
        "cat": "gemuese",
        "approx": true
      },
      "weisskabis": {
        "name": "Weisskabis",
        "label": "1 Kopf, ca. 1,5 kg",
        "store": "Migros",
        "unit": "g",
        "pack": 1500,
        "price": 2.4,
        "cat": "gemuese",
        "approx": true
      },
      "karotten": {
        "name": "Karotten",
        "label": "1 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 2,
        "approx": true,
        "cat": "gemuese"
      },
      "tomaten": {
        "name": "Longobardi Tomaten gehackt",
        "label": "6 × 230 g",
        "store": "Migros",
        "unit": "dose",
        "pack": 6,
        "price": 5.45,
        "cat": "vorrat",
        "approx": true
      },
      "penne": {
        "name": "Rummo Penne Rigate",
        "label": "2 kg",
        "store": "Aldi",
        "unit": "g",
        "pack": 2000,
        "price": 4.99,
        "cat": "vorrat",
        "approx": true
      },
      "gruyere": {
        "name": "Gruyère Reibkäse",
        "label": "3 × 130 g",
        "store": "Migros",
        "unit": "beutel",
        "pack": 3,
        "price": 6.95,
        "cat": "kuehl",
        "approx": true
      },
      "peterli": {
        "name": "Küchenkräuter (Peterli)",
        "label": "1 Topf",
        "store": "Aldi",
        "unit": "stk",
        "pack": 1,
        "price": 2.99,
        "cat": "gemuese",
        "approx": true
      },
      "linsen": {
        "name": "Rote Linsen",
        "label": "500 g",
        "store": "Migros",
        "unit": "g",
        "pack": 500,
        "price": 2.5,
        "approx": true,
        "cat": "vorrat"
      },
      "eier47": {
        "name": "Eier",
        "label": "6 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 6,
        "price": 3.5,
        "approx": true,
        "cat": "kuehl"
      },
      "orangen": {
        "name": "Bio-Blondorangen",
        "label": "1,5 kg, ca. 8 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 8,
        "price": 3.9,
        "cat": "gemuese",
        "approx": true
      },
      "aepfel": {
        "name": "Jazz Äpfel",
        "label": "1 kg, ca. 6 Stück",
        "store": "Migros",
        "unit": "stk",
        "pack": 6,
        "price": 3.95,
        "cat": "gemuese",
        "approx": true
      },
      "fenchel": {
        "name": "Fenchel",
        "label": "1 Knolle, ca. 300 g",
        "store": "Migros",
        "unit": "stk",
        "pack": 1,
        "price": 1.4,
        "approx": true,
        "cat": "gemuese"
      }
    },
    "recipes": [
      {
        "id": "pasta-piselli",
        "name": "Pasta e piselli mit Ricotta und Zitrone",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 38,
        "kcal": 785,
        "items": [
          [
            "rigatoni",
            400
          ],
          [
            "erbsen",
            600
          ],
          [
            "ricotta",
            250
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "zitronen",
            1
          ],
          [
            "grana",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Mezzi Rigatoni",
          "600 g tiefgekühlte Erbsen",
          "250 g Ricotta",
          "1 Zwiebel",
          "1 Zitrone",
          "120 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "5 dl Gemüsebouillon",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel fein hacken. Olivenöl in einem breiten Topf erhitzen und die Zwiebel 3 Minuten glasig dünsten.",
          "Erbsen gefroren dazugeben, salzen, pfeffern und knapp mit Gemüsebouillon bedecken. Zugedeckt 10 Minuten köcheln, bis sie weich sind.",
          "Inzwischen die Mezzi Rigatoni in viel Salzwasser 2 Minuten kürzer als angegeben kochen. Eine Tasse Kochwasser aufheben.",
          "Etwa einen Drittel der Erbsen mit dem Stabmixer grob pürieren, damit die Sauce cremig wird.",
          "Pasta abgiessen, zu den Erbsen geben und mit etwas Kochwasser 2 Minuten fertig garen, bis alles sämig ist.",
          "Topf vom Herd ziehen. Ricotta, Grana Padano und abgeriebene Schale der Zitrone unterrühren und mit etwas Zitronensaft abschmecken.",
          "Für die Lunchboxen: Die Pasta zieht nach. Mit einem Schluck Wasser aufwärmen oder lauwarm wie einen Pastasalat essen."
        ],
        "source": {
          "name": "GialloZafferano",
          "url": "https://blog.giallozafferano.it/saporediarianna/ricetta-pasta-e-piselli-surgelati/"
        }
      },
      {
        "id": "pollo-cacciatora",
        "name": "Pollo alla cacciatora mit Oliven und Polenta",
        "tags": [
          "italienisch",
          "poulet"
        ],
        "time": "20 Min. + 45 Min. Schmoren",
        "minutes": 65,
        "protein": 52,
        "kcal": 810,
        "items": [
          [
            "pouletschenkel",
            1000
          ],
          [
            "ruebli",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            3
          ],
          [
            "tomatendose",
            2
          ],
          [
            "oliven",
            100
          ],
          [
            "polenta",
            200
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Weisswein",
          "Weissweinessig",
          "Gemüsebouillon",
          "Rosmarin",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1000 g Poulet-Oberschenkel",
          "2 Rüebli",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "2 Dosen gehackte Tomaten (800 g)",
          "100 g schwarze Oliven",
          "1 dl Weisswein",
          "2 EL Weissweinessig",
          "200 g Polenta",
          "8 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Rosmarin, Salz, Pfeffer"
        ],
        "steps": [
          "Poulet-Oberschenkel trocken tupfen, salzen und pfeffern. Olivenöl in einem Schmortopf erhitzen und das Fleisch rundum 8 Minuten goldbraun anbraten, dann herausnehmen.",
          "Zwiebel, Rüebli und Knoblauch fein hacken und im Bratfett 5 Minuten andünsten.",
          "Mit Weisswein und Weissweinessig ablöschen und kurz einkochen lassen. Tomaten, Oliven und Rosmarin dazugeben.",
          "Fleisch zurück in den Topf legen, zudecken und bei kleiner Hitze 40 bis 45 Minuten schmoren, ab und zu wenden.",
          "Nach 30 Minuten die Gemüsebouillon aufkochen, Polenta einrühren und bei kleiner Hitze unter Rühren 10 bis 15 Minuten quellen lassen.",
          "Grana Padano unter die Polenta rühren und mit Salz abschmecken. Mit Poulet und Sauce servieren.",
          "Für die Lunchboxen: Übrige Polenta in eine Form streichen und fest werden lassen. Am nächsten Tag in Scheiben mit Poulet und Sauce aufwärmen."
        ],
        "source": {
          "name": "GialloZafferano",
          "url": "https://blog.giallozafferano.it/letortediziadebby/cosce-di-pollo-alla-cacciatora/"
        },
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "lauch-kartoffel-halloumi",
        "name": "Lauch-Kartoffel-Pfanne mit Halloumi und Spiegeleiern",
        "tags": [
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 38,
        "kcal": 790,
        "items": [
          [
            "kartoffeln",
            1000
          ],
          [
            "lauch",
            400
          ],
          [
            "halloumi",
            400
          ],
          [
            "eier",
            8
          ],
          [
            "kraeuter",
            0.5
          ]
        ],
        "pantry": [
          "Öl",
          "Za'atar oder Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1000 g Kartoffeln",
          "400 g Lauch",
          "400 g Halloumi",
          "8 Eier",
          "½ Topf Peterli",
          "3 EL Öl",
          "1 TL Za'atar oder Oregano",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Kartoffeln schälen und in 1 cm grosse Würfel schneiden. Lauch längs halbieren, waschen und in Streifen schneiden. Halloumi würfeln.",
          "Öl in einer grossen beschichteten Bratpfanne erhitzen. Kartoffeln zugedeckt bei mittlerer Hitze 10 Minuten braten, ab und zu wenden.",
          "Deckel abnehmen, Hitze erhöhen und die Kartoffeln weitere 10 Minuten goldbraun braten.",
          "Lauch und Halloumi dazugeben und 5 Minuten mitbraten. Mit Za'atar, Salz und Pfeffer würzen.",
          "Mit einem Löffel Mulden formen und die Eier hineinschlagen. Zudecken und bei kleiner Hitze 6 bis 8 Minuten garen.",
          "Mit gehacktem Peterli bestreuen und servieren.",
          "Für die Lunchboxen: Die Eier ganz durchgaren lassen. Kurz in der Pfanne oder Mikrowelle aufwärmen."
        ],
        "source": {
          "name": "Fooby",
          "url": "https://fooby.ch/en/recipes/27682/leek-and-potato-dish-with-eggs"
        }
      },
      {
        "id": "pasta-patate",
        "name": "Pasta e patate mit Raclettekäse",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 30,
        "kcal": 750,
        "items": [
          [
            "kartoffeln",
            800
          ],
          [
            "fusilli",
            300
          ],
          [
            "ruebli",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ],
          [
            "raclette",
            200
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Tomatenpüree",
          "Gemüsebouillon",
          "Rosmarin",
          "Chili",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "800 g Kartoffeln",
          "300 g Fusilli",
          "2 Rüebli",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "2 EL Tomatenpüree",
          "1,2 l Gemüsebouillon",
          "200 g Raclettekäse",
          "40 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Kartoffeln schälen und in kleine Würfel schneiden.",
          "Olivenöl in einem grossen Topf erhitzen. Zwiebel, Rüebli, Knoblauch, Rosmarin und Chili 6 Minuten sanft andünsten.",
          "Tomatenpüree 1 Minute mitrösten, Kartoffeln dazugeben, mit Gemüsebouillon bedecken und 12 Minuten köcheln.",
          "Einen Teil der Kartoffeln mit einer Kelle zerdrücken. Fusilli dazugeben und unter häufigem Rühren 10 bis 12 Minuten garen, bei Bedarf Bouillon nachgiessen.",
          "Die Konsistenz soll cremig und nicht suppig sein. Mit Salz und Pfeffer abschmecken.",
          "Raclettekäse würfeln und zusammen mit Grana Padano unterrühren, bis er schmilzt. Sofort servieren.",
          "Für die Lunchboxen: Dickt stark ein. Mit einem Schluck Wasser oder Bouillon aufwärmen."
        ],
        "source": {
          "name": "GialloZafferano",
          "url": "https://blog.giallozafferano.it/ricettechepassione/pasta-e-patate-alla-napoletana/"
        },
        "note": "Das Originalrezept enthält Fleisch. Hier ohne, der Raclettekäse sorgt für den würzigen Geschmack."
      },
      {
        "id": "ravioli-cherry-zucchetti",
        "name": "Ravioli Ricotta-Spinat mit Cherrytomaten, Zucchetti und Walnüssen",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 29,
        "kcal": 790,
        "items": [
          [
            "ravioli",
            1000
          ],
          [
            "cherry",
            500
          ],
          [
            "zucchetti",
            500
          ],
          [
            "knoblauch",
            2
          ],
          [
            "walnuss",
            40
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Chili",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1000 g Ravioli Ricotta & Spinat",
          "500 g Cherrytomaten",
          "500 g Zucchetti",
          "2 Knoblauchzehen",
          "40 g Walnüsse",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        "steps": [
          "Zucchetti längs vierteln und in Scheiben schneiden. Cherrytomaten halbieren, Knoblauch in feine Scheiben schneiden.",
          "Walnüsse grob hacken, in einer grossen Bratpfanne ohne Fett 3 Minuten rösten und herausnehmen.",
          "Olivenöl in der Pfanne erhitzen und die Zucchetti 5 Minuten anbraten. Knoblauch und Cherrytomaten dazugeben und 3 Minuten weiterbraten. Mit Salz, Pfeffer und Chili würzen.",
          "Inzwischen die Ravioli in reichlich Salzwasser nach Packungsangabe 3 bis 4 Minuten ziehen lassen.",
          "Ravioli mit einer Schaumkelle direkt in die Pfanne heben und mit etwas Kochwasser sorgfältig schwenken.",
          "Mit Walnüssen und Grana Padano bestreuen und servieren.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen. Grana und Nüsse erst vor dem Essen darüberstreuen."
        ],
        "note": "Frische Ravioli: früh in der Woche kochen (Ablaufdatum beachten)."
      },
      {
        "id": "pasta-fagioli",
        "name": "Pasta e fagioli mit Rosmarin und Spinat",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 30,
        "kcal": 650,
        "items": [
          [
            "bohnen",
            3
          ],
          [
            "rigatoni",
            300
          ],
          [
            "ruebli",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "tomatendose",
            1
          ],
          [
            "spinat",
            200
          ],
          [
            "grana",
            0.67
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Rosmarin",
          "Chili",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "3 Dosen weisse Bohnen",
          "300 g Mezzi Rigatoni",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "1,2 l Gemüsebouillon",
          "200 g Blattspinat, tiefgekühlt",
          "80 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Weisse Bohnen in einem Sieb abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse mit Rosmarin und Chili 5 Minuten andünsten.",
          "Tomaten und die Hälfte der Bohnen dazugeben, mit Gemüsebouillon auffüllen und 10 Minuten köcheln.",
          "Mit dem Stabmixer kurz anpürieren, damit die Suppe sämig wird. Die restlichen Bohnen dazugeben.",
          "Mezzi Rigatoni und Blattspinat in den Topf geben und unter gelegentlichem Rühren 11 bis 12 Minuten garen.",
          "Mit Salz und Pfeffer abschmecken und mit Grana Padano und einem Schuss Olivenöl servieren.",
          "Für die Lunchboxen: Wird über Nacht dick wie ein Eintopf. Mit etwas Wasser aufwärmen."
        ]
      },
      {
        "id": "risotto-lauch-erbsen",
        "name": "Risotto mit Lauch, Erbsen und Zitrone",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 25,
        "kcal": 715,
        "items": [
          [
            "risottoreis",
            350
          ],
          [
            "lauch",
            400
          ],
          [
            "erbsen",
            300
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "zitronen",
            1
          ],
          [
            "grana",
            1
          ],
          [
            "philadelphia",
            200
          ]
        ],
        "pantry": [
          "Weisswein",
          "Gemüsebouillon",
          "Butter",
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "350 g Risottoreis",
          "400 g Lauch",
          "300 g tiefgekühlte Erbsen",
          "1 Zwiebel",
          "1 Zitrone",
          "1 dl Weisswein",
          "1,2 l Gemüsebouillon",
          "120 g Grana Padano gerieben",
          "200 g Philadelphia Balance",
          "2 EL Butter",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel fein hacken, Lauch in feine Ringe schneiden. Gemüsebouillon aufkochen und warm halten.",
          "Olivenöl in einem breiten Topf erhitzen, Zwiebel und Lauch 5 Minuten andünsten.",
          "Risottoreis dazugeben und 2 Minuten unter Rühren glasig werden lassen. Mit Weisswein ablöschen und einkochen lassen.",
          "Nach und nach heisse Bouillon dazugiessen und unter Rühren etwa 18 Minuten köcheln, bis der Reis cremig und bissfest ist.",
          "Nach 12 Minuten die Erbsen gefroren dazugeben.",
          "Topf vom Herd nehmen. Butter, Philadelphia, Grana Padano und abgeriebene Schale der Zitrone unterrühren, 2 Minuten ruhen lassen und mit Zitronensaft und Pfeffer abschmecken.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen – oder kleine Plätzchen formen und in der Pfanne knusprig braten."
        ]
      },
      {
        "id": "rind-wok",
        "name": "Rindfleisch-Wok mit Gemüse, Ei und Jasminreis",
        "tags": [
          "rind",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 38,
        "kcal": 650,
        "items": [
          [
            "rindchinoise",
            400
          ],
          [
            "gemuesemix",
            600
          ],
          [
            "jasminreis",
            350
          ],
          [
            "eier",
            4
          ],
          [
            "fruehlingszw",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ingwer",
            20
          ]
        ],
        "pantry": [
          "Sojasauce",
          "Maisstärke",
          "Öl",
          "Salz"
        ],
        "ingredients": [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "600 g Schweizer Gemüsemischung, tiefgekühlt",
          "350 g Jasminreis",
          "4 Eier",
          "1 Bund Frühlingszwiebeln",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "4 EL Sojasauce",
          "1 EL Maisstärke",
          "2 EL Öl",
          "Salz"
        ],
        "steps": [
          "Jasminreis mit der doppelten Menge Wasser und etwas Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Rindfleisch trocken tupfen, wenn nötig in Streifen schneiden und mit Maisstärke und der Hälfte der Sojasauce mischen.",
          "Knoblauch und Ingwer fein hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Eier verquirlen, in einem Wok oder einer grossen Bratpfanne in wenig Öl stocken lassen, grob zerteilen und herausnehmen.",
          "Restliches Öl stark erhitzen, Rindfleisch 2 Minuten scharf anbraten und herausnehmen.",
          "Gemüsemischung gefroren mit Knoblauch und Ingwer 5 Minuten unter Rühren braten. Fleisch, Eier, restliche Sojasauce und Frühlingszwiebeln untermischen.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Reis und Wok zusammen einpacken und mit einem Spritzer Wasser aufwärmen."
        ],
        "note": "Tiefgekühlt einkaufen und bis zum Vortag im Tiefkühler lassen.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "spaghetti-ragu-linsen",
        "name": "Spaghetti mit Rinds-Linsen-Ragù",
        "tags": [
          "italienisch",
          "rind"
        ],
        "time": "15 Min. + 30 Min. Köcheln",
        "minutes": 45,
        "protein": 45,
        "kcal": 850,
        "items": [
          [
            "rinderhack",
            500
          ],
          [
            "rotelinsen",
            100
          ],
          [
            "spaghetti",
            320
          ],
          [
            "ruebli",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "agnesi",
            1
          ],
          [
            "tomatendose",
            1
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Rindshackfleisch",
          "100 g rote Linsen",
          "320 g Spaghetti",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "2 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Rüebli und Knoblauch fein hacken.",
          "Olivenöl in einem Topf erhitzen und das Rindshackfleisch 5 Minuten krümelig anbraten. Gemüse dazugeben und 4 Minuten mitdünsten.",
          "Rote Linsen kurz abspülen und mit Tomatensauce, Tomaten, Gemüsebouillon und Oregano dazugeben.",
          "Aufkochen und offen bei kleiner Hitze 25 bis 30 Minuten köcheln, bis die Linsen zerfallen. Ab und zu umrühren.",
          "Inzwischen die Spaghetti in Salzwasser al dente kochen und abgiessen.",
          "Ragù mit Salz und Pfeffer abschmecken, mit den Spaghetti mischen und mit Grana Padano bestreuen.",
          "Für die Lunchboxen: Spaghetti und Ragù schon gemischt einpacken, dann bleibt alles saftig."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "kabeljau-livornese",
        "name": "Kabeljau alla livornese mit Ofen-Patatli",
        "tags": [
          "italienisch",
          "fisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 35,
        "kcal": 640,
        "items": [
          [
            "kabeljau",
            450
          ],
          [
            "patatli",
            1800
          ],
          [
            "cherry",
            500
          ],
          [
            "oliven",
            100
          ],
          [
            "bohnen",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "kraeuter",
            0.5
          ]
        ],
        "pantry": [
          "Kapern",
          "Olivenöl",
          "Chili",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "450 g Kabeljaurückenfilet",
          "1800 g Kartoffeln Patatli",
          "500 g Cherrytomaten",
          "100 g schwarze Oliven",
          "1 Dose weisse Bohnen",
          "2 EL Kapern",
          "2 Knoblauchzehen",
          "½ Topf Peterli",
          "3 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit der Hälfte des Olivenöls und Salz mischen und auf einem Blech 25 Minuten backen.",
          "Inzwischen Knoblauch in Scheiben schneiden, Cherrytomaten halbieren und weisse Bohnen abspülen.",
          "Restliches Öl in einer grossen Bratpfanne erhitzen. Knoblauch und Chili 1 Minute andünsten, Cherrytomaten dazugeben und 5 Minuten köcheln.",
          "Oliven, Kapern und Bohnen unterrühren, salzen und pfeffern.",
          "Kabeljaurückenfilet in Stücke schneiden, leicht salzen und in die Sauce legen. Zugedeckt bei kleiner Hitze 8 bis 10 Minuten gar ziehen lassen.",
          "Mit gehacktem Peterli bestreuen und mit den Ofen-Patatli servieren.",
          "Für die Lunchboxen: Sanft aufwärmen, damit der Fisch saftig bleibt – oder lauwarm essen."
        ],
        "note": "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        "id": "lachs-zitronen-pasta",
        "name": "Zitronen-Lachs-Pasta mit Erbsen",
        "tags": [
          "fisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 47,
        "kcal": 795,
        "items": [
          [
            "lachs",
            500
          ],
          [
            "fusilli",
            400
          ],
          [
            "erbsen",
            400
          ],
          [
            "philadelphia",
            200
          ],
          [
            "zitronen",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "fruehlingszw",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Lachsfilet ohne Haut",
          "400 g Fusilli",
          "400 g tiefgekühlte Erbsen",
          "200 g Philadelphia Balance",
          "1 Zitrone",
          "2 Knoblauchzehen",
          "1 Bund Frühlingszwiebeln",
          "1 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Fusilli in reichlich Salzwasser al dente kochen, 4 Minuten vor Ende die Erbsen dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Lachsfilet in Würfel schneiden und salzen. Knoblauch hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Olivenöl in einer grossen Bratpfanne erhitzen, den Lachs 3 Minuten rundum anbraten und herausnehmen.",
          "Knoblauch und Frühlingszwiebeln 1 Minute andünsten. Philadelphia, abgeriebene Schale und Saft der Zitrone und etwas Kochwasser einrühren.",
          "Pasta und Erbsen in die Sauce geben und gut mischen. Den Lachs vorsichtig unterheben.",
          "Mit Pfeffer abschmecken und sofort servieren.",
          "Für die Lunchboxen: Schmeckt auch kalt als Pastasalat. Zum Aufwärmen einen Schluck Wasser dazugeben."
        ],
        "note": "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        "id": "kuerbis-tofu-curry",
        "name": "Kürbis-Tofu-Curry mit Kokosmilch und Jasminreis",
        "tags": [
          "vegetarisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 26,
        "kcal": 820,
        "items": [
          [
            "kuerbis",
            800
          ],
          [
            "tofu",
            400
          ],
          [
            "kokosmilch",
            1
          ],
          [
            "kichererbsen",
            1
          ],
          [
            "spinat",
            300
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ingwer",
            20
          ],
          [
            "jasminreis",
            300
          ]
        ],
        "pantry": [
          "rote Currypaste",
          "Öl",
          "Sojasauce",
          "Salz"
        ],
        "ingredients": [
          "800 g Butternut-Kürbis",
          "400 g Tofu nature",
          "1 Dose Kokosmilch (400 ml)",
          "1 Dose Kichererbsen",
          "300 g Blattspinat, tiefgekühlt",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "300 g Jasminreis",
          "2 EL rote Currypaste",
          "2 EL Öl",
          "2 EL Sojasauce",
          "Salz"
        ],
        "steps": [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Butternut-Kürbis schälen und in 2 cm grosse Würfel schneiden. Zwiebel, Knoblauch und Ingwer fein hacken.",
          "Tofu trocken tupfen, würfeln und in einer Bratpfanne in einem Teil des Öls 6 Minuten goldbraun braten. Mit Sojasauce ablöschen und beiseitestellen.",
          "Restliches Öl in einem Topf erhitzen. Zwiebel, Knoblauch, Ingwer und Currypaste 3 Minuten andünsten.",
          "Kürbis, Kokosmilch und einen Becher Wasser dazugeben und zugedeckt 15 Minuten köcheln, bis der Kürbis weich ist.",
          "Abgespülte Kichererbsen, Blattspinat und Tofu dazugeben und 5 Minuten weiterköcheln. Mit Salz abschmecken.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Das Curry schmeckt am nächsten Tag noch besser. Reis dazu einpacken und alles zusammen aufwärmen."
        ]
      },
      {
        "id": "tofu-teriyaki-bowl",
        "name": "Knusprige Tofu-Teriyaki-Bowl mit Broccoli",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 33,
        "kcal": 700,
        "items": [
          [
            "tofu",
            800
          ],
          [
            "broccoli",
            500
          ],
          [
            "jasminreis",
            300
          ],
          [
            "fruehlingszw",
            1
          ],
          [
            "ruebli",
            2
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ingwer",
            20
          ]
        ],
        "pantry": [
          "Sojasauce",
          "Honig",
          "Maisstärke",
          "Öl",
          "Sesam",
          "Salz"
        ],
        "ingredients": [
          "800 g Tofu nature",
          "500 g Broccoli",
          "300 g Jasminreis",
          "1 Bund Frühlingszwiebeln",
          "2 Rüebli",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "5 EL Sojasauce",
          "2 EL Honig",
          "1 EL Maisstärke",
          "3 EL Öl",
          "1 EL Sesam",
          "Salz"
        ],
        "steps": [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Tofu trocken tupfen, in Würfel schneiden und mit Maisstärke bestäuben.",
          "Für die Sauce Sojasauce, Honig, fein gehackten Knoblauch, geriebenen Ingwer und einen Schluck Wasser verrühren.",
          "Öl in einer grossen Bratpfanne erhitzen und den Tofu 8 Minuten rundum knusprig braten.",
          "Broccoli in Röschen teilen und Rüebli in Scheiben schneiden. In wenig Salzwasser 4 Minuten garen und abgiessen.",
          "Sauce zum Tofu giessen und 1 Minute einkochen, bis sie glänzt. Frühlingszwiebeln in Ringe schneiden.",
          "Reis, Gemüse und Tofu in Schalen anrichten und mit Frühlingszwiebeln und Sesam bestreuen.",
          "Für die Lunchboxen: Schmeckt aufgewärmt und auch kalt. Sauce gut mit dem Reis mischen, damit nichts trocken wird."
        ]
      },
      {
        "id": "linsen-dal",
        "name": "Rote-Linsen-Dal mit Spinat, Joghurt und Jasminreis",
        "tags": [
          "vegetarisch"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 35,
        "kcal": 795,
        "items": [
          [
            "rotelinsen",
            400
          ],
          [
            "spinat",
            400
          ],
          [
            "tomatendose",
            1
          ],
          [
            "kokosmilch",
            0.5
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            3
          ],
          [
            "ingwer",
            20
          ],
          [
            "jasminreis",
            250
          ],
          [
            "joghurt",
            250
          ]
        ],
        "pantry": [
          "Öl",
          "Currypulver",
          "Kreuzkümmel",
          "Salz"
        ],
        "ingredients": [
          "400 g rote Linsen",
          "400 g Blattspinat, tiefgekühlt",
          "1 Dose gehackte Tomaten (400 g)",
          "½ Dose Kokosmilch (200 ml)",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "20 g Ingwer",
          "250 g Jasminreis",
          "250 g Joghurt nature",
          "2 EL Öl",
          "2 TL Currypulver",
          "1 TL Kreuzkümmel",
          "Salz"
        ],
        "steps": [
          "Zwiebel, Knoblauch und Ingwer fein hacken. Rote Linsen in einem Sieb abspülen.",
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Öl in einem Topf erhitzen. Zwiebel 4 Minuten andünsten, dann Knoblauch, Ingwer, Currypulver und Kreuzkümmel 1 Minute mitrösten.",
          "Linsen, Tomaten, Kokosmilch und so viel Wasser dazugeben, dass alles gut bedeckt ist. Aufkochen und 15 Minuten köcheln, bis die Linsen zerfallen.",
          "Blattspinat dazugeben und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Dal mit Jasminreis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Dal dickt ein. Mit einem Schluck Wasser aufwärmen, den Joghurt separat mitnehmen."
        ],
        "note": "Die übrige halbe Dose Kokosmilch passt ins Kürbis-Curry oder lässt sich einfrieren."
      },
      {
        "id": "ofenkuerbis-kichererbsen",
        "name": "Ofen-Kürbis mit Kichererbsen, Feta und Joghurt-Dip",
        "tags": [
          "vegetarisch"
        ],
        "time": "10 Min. + 35 Min. Ofen",
        "minutes": 45,
        "protein": 30,
        "kcal": 825,
        "items": [
          [
            "kuerbis",
            800
          ],
          [
            "ruebli",
            4
          ],
          [
            "zwiebeln",
            2
          ],
          [
            "kichererbsen",
            2
          ],
          [
            "feta",
            200
          ],
          [
            "joghurt",
            250
          ],
          [
            "knoblauch",
            1
          ],
          [
            "walnuss",
            60
          ],
          [
            "zitronen",
            1
          ],
          [
            "couscous",
            200
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Kreuzkümmel",
          "Paprikapulver",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "800 g Butternut-Kürbis",
          "4 Rüebli",
          "2 Zwiebeln",
          "2 Dosen Kichererbsen",
          "200 g Feta",
          "250 g Joghurt nature",
          "1 Knoblauchzehe",
          "60 g Walnüsse",
          "1 Zitrone",
          "200 g Couscous",
          "3 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Butternut-Kürbis schälen und würfeln, Rüebli in Stängel und Zwiebeln in Schnitze schneiden.",
          "Kichererbsen abspülen, gut abtropfen lassen und mit dem Gemüse, Olivenöl, Kreuzkümmel, Paprikapulver und Salz mischen.",
          "Auf einem Blech mit Backpapier verteilen und 30 bis 35 Minuten backen, nach der Hälfte wenden.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Joghurt mit gepresstem Knoblauch, etwas Saft der Zitrone und Salz verrühren.",
          "Walnüsse grob hacken. Ofengemüse auf dem Couscous anrichten, Feta darüberbröseln und mit Walnüssen und Joghurt-Dip servieren.",
          "Für die Lunchboxen: Schmeckt kalt als Salat. Den Dip separat einpacken."
        ]
      },
      {
        "id": "polenta-pilze-ei",
        "name": "Cremige Polenta mit Pilzragout und Spiegelei",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 32,
        "kcal": 680,
        "items": [
          [
            "polenta",
            250
          ],
          [
            "champignons",
            500
          ],
          [
            "eier",
            8
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "philadelphia",
            200
          ],
          [
            "grana",
            0.67
          ],
          [
            "kraeuter",
            0.5
          ]
        ],
        "pantry": [
          "Weisswein",
          "Gemüsebouillon",
          "Butter",
          "Olivenöl",
          "Thymian",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "250 g Polenta",
          "500 g Champignons",
          "8 Eier",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 dl Weisswein",
          "1 l Gemüsebouillon",
          "200 g Philadelphia Balance",
          "80 g Grana Padano gerieben",
          "2 EL Butter",
          "2 EL Olivenöl",
          "½ Topf Peterli",
          "Thymian, Salz, Pfeffer"
        ],
        "steps": [
          "Gemüsebouillon in einem Topf aufkochen. Polenta unter Rühren einrieseln lassen und bei kleiner Hitze 10 bis 15 Minuten quellen lassen, öfter umrühren.",
          "Champignons in Scheiben schneiden, Zwiebel und Knoblauch fein hacken.",
          "Olivenöl in einer grossen Bratpfanne erhitzen und die Champignons 6 Minuten kräftig anbraten. Zwiebel, Knoblauch und Thymian 2 Minuten mitbraten.",
          "Mit Weisswein ablöschen, Philadelphia einrühren und 3 Minuten sämig köcheln. Salzen und pfeffern.",
          "Butter und Grana Padano unter die Polenta rühren.",
          "Eier in einer zweiten Pfanne als Spiegeleier braten.",
          "Polenta mit Pilzragout und Spiegelei anrichten und mit gehacktem Peterli bestreuen.",
          "Für die Lunchboxen: Eier für die Boxen hart kochen statt braten. Polenta mit einem Schluck Wasser aufwärmen."
        ],
        "note": "Champignons: früh in der Woche kochen."
      },
      {
        "id": "gnocchi-sorrentina",
        "name": "Gnocchi alla sorrentina aus dem Ofen",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "10 Min. + 20 Min. Ofen",
        "minutes": 30,
        "protein": 28,
        "kcal": 770,
        "items": [
          [
            "gnocchi",
            1000
          ],
          [
            "agnesi",
            2
          ],
          [
            "mozzarella",
            2
          ],
          [
            "zucchetti",
            500
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1000 g Gnocchi",
          "2 Gläser Tomatensauce (800 g)",
          "2 Mozzarella (300 g)",
          "500 g Zucchetti",
          "40 g Grana Padano gerieben",
          "1 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Zucchetti in kleine Würfel schneiden und in einer Bratpfanne in Olivenöl 4 Minuten anbraten.",
          "Tomatensauce dazugeben, mit Oregano und Pfeffer würzen und kurz aufkochen.",
          "Gnocchi in Salzwasser 2 Minuten vorkochen, bis sie aufsteigen, abtropfen lassen und mit der Sauce mischen.",
          "Alles in eine grosse Gratinform geben. Mozzarella in Stücke zupfen und mit Grana Padano darüber verteilen.",
          "In der Ofenmitte 15 bis 20 Minuten backen, bis der Käse goldbraun ist.",
          "Kurz ruhen lassen und servieren.",
          "Für die Lunchboxen: Direkt in der Box aufwärmen – der Käse wird wieder schön weich."
        ]
      },
      {
        "id": "gemuese-lasagne",
        "name": "Gemüselasagne mit Linsen-Bolognese und Ricottacreme",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "40 Min. + 40 Min. Ofen",
        "minutes": 80,
        "protein": 46,
        "kcal": 835,
        "items": [
          [
            "lasagne",
            250
          ],
          [
            "rotelinsen",
            200
          ],
          [
            "ruebli",
            2
          ],
          [
            "zucchetti",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "agnesi",
            1
          ],
          [
            "tomatendose",
            1
          ],
          [
            "ricotta",
            250
          ],
          [
            "magerquark",
            250
          ],
          [
            "mozzarella",
            1
          ],
          [
            "grana",
            0.33
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "250 g Lasagneblätter",
          "200 g rote Linsen",
          "2 Rüebli",
          "500 g Zucchetti",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "250 g Ricotta",
          "250 g Magerquark",
          "1 Mozzarella (150 g)",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Knoblauch und Rüebli fein hacken, Zucchetti in kleine Würfel schneiden. Rote Linsen abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse 6 Minuten andünsten. Linsen, Tomatensauce, Tomaten, Oregano und ein Glas Wasser dazugeben und 15 Minuten köcheln. Salzen und pfeffern.",
          "Ricotta mit Magerquark, der Hälfte des Grana Padano, Salz und Pfeffer glatt rühren. Ist die Creme zu dick, etwas Wasser beigeben.",
          "Ofen auf 200 °C vorheizen. In einer Gratinform abwechselnd Linsen-Bolognese, Lasagneblätter und Ricottacreme schichten und mit Bolognese abschliessen.",
          "Mozzarella zerzupfen und zusammen mit dem restlichen Grana Padano darauf verteilen.",
          "Mit Alufolie zugedeckt 25 Minuten backen, dann offen weitere 15 Minuten, bis die Oberfläche goldbraun ist.",
          "Vor dem Anschneiden 10 Minuten ruhen lassen.",
          "Für die Lunchboxen: Lasagne lässt sich gut portionieren und schmeckt aufgewärmt sogar noch besser."
        ]
      },
      {
        "id": "poulet-reispfanne",
        "name": "Poulet-Reispfanne mit Pimientos de Padrón und Erbsen",
        "tags": [
          "poulet"
        ],
        "time": "40 Min.",
        "minutes": 40,
        "protein": 39,
        "kcal": 710,
        "items": [
          [
            "pouletschenkel",
            600
          ],
          [
            "risottoreis",
            300
          ],
          [
            "padron",
            200
          ],
          [
            "erbsen",
            300
          ],
          [
            "peperoni",
            1
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "tomatendose",
            1
          ],
          [
            "zitronen",
            1
          ]
        ],
        "pantry": [
          "Hühnerbouillon",
          "geräuchertes Paprikapulver",
          "Safran oder Kurkuma",
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "600 g Poulet-Oberschenkel",
          "300 g Risottoreis",
          "200 g Pimientos de Padrón",
          "300 g tiefgekühlte Erbsen",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "8 dl Hühnerbouillon",
          "1 Zitrone",
          "2 TL geräuchertes Paprikapulver",
          "1 Prise Safran oder Kurkuma",
          "3 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Poulet-Oberschenkel in mundgerechte Stücke schneiden (Knochen und Haut wenn nötig entfernen), salzen und mit der Hälfte des Paprikapulvers würzen.",
          "Zwiebel und Knoblauch hacken, Peperoni in Streifen schneiden.",
          "Olivenöl in einer grossen, weiten Pfanne erhitzen und das Poulet 6 Minuten goldbraun anbraten. Zwiebel, Knoblauch und Peperoni 3 Minuten mitbraten.",
          "Risottoreis, restliches Paprikapulver und Safran einrühren, Tomaten und heisse Hühnerbouillon dazugiessen.",
          "Ohne Rühren bei kleiner Hitze 18 Minuten köcheln. Nach 10 Minuten die Erbsen darüberstreuen.",
          "Pimientos de Padrón in einer kleinen Pfanne in wenig Öl 4 Minuten braten, bis sie Blasen werfen, und mit grobem Salz bestreuen.",
          "Reispfanne mit den Pimientos und Schnitzen der Zitrone servieren.",
          "Für die Lunchboxen: Mit einem Spritzer Wasser aufwärmen. Schmeckt auch lauwarm."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "kichererbsen-wraps",
        "name": "Knusprige Kichererbsen-Wraps mit Kräuter-Quark",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 32,
        "kcal": 690,
        "items": [
          [
            "wraps",
            8
          ],
          [
            "kichererbsen",
            2
          ],
          [
            "magerquark",
            250
          ],
          [
            "cottage",
            200
          ],
          [
            "cherry",
            250
          ],
          [
            "ruebli",
            2
          ],
          [
            "kraeuter",
            0.5
          ],
          [
            "zitronen",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Paprikapulver",
          "Kreuzkümmel",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "8 Weizentortillas",
          "2 Dosen Kichererbsen",
          "250 g Magerquark",
          "200 g Cottage Cheese",
          "250 g Cherrytomaten",
          "2 Rüebli",
          "½ Topf Peterli",
          "1 Zitrone",
          "2 EL Olivenöl",
          "1 TL Paprikapulver",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Kichererbsen abspülen und gut trocken tupfen.",
          "Olivenöl in einer Bratpfanne erhitzen und die Kichererbsen mit Paprikapulver, Kreuzkümmel und Salz 8 Minuten knusprig braten.",
          "Magerquark mit Cottage Cheese, gehacktem Peterli, abgeriebener Schale und etwas Saft der Zitrone, Salz und Pfeffer verrühren.",
          "Rüebli grob raffeln, Cherrytomaten vierteln.",
          "Weizentortillas in einer trockenen Pfanne kurz erwärmen.",
          "Tortillas mit dem Kräuter-Quark bestreichen, Kichererbsen, Rüebli und Cherrytomaten darauf verteilen und einrollen.",
          "Für die Lunchboxen: Füllung und Tortillas getrennt einpacken und erst vor dem Essen rollen, dann bleibt alles knusprig."
        ]
      },
      {
        "id": "spaghetti-broccoli-bohnen",
        "name": "Spaghetti mit Broccoli, weissen Bohnen und Zitronenbröseln",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 30,
        "kcal": 720,
        "items": [
          [
            "spaghetti",
            400
          ],
          [
            "broccoli",
            800
          ],
          [
            "bohnen",
            1
          ],
          [
            "knoblauch",
            3
          ],
          [
            "zitronen",
            1
          ],
          [
            "grana",
            0.67
          ]
        ],
        "pantry": [
          "Paniermehl",
          "Olivenöl",
          "Chili",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Spaghetti",
          "800 g Broccoli",
          "1 Dose weisse Bohnen",
          "3 Knoblauchzehen",
          "1 Zitrone",
          "80 g Grana Padano gerieben",
          "4 EL Paniermehl",
          "4 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        "steps": [
          "Broccoli in kleine Röschen teilen, den Strunk schälen und würfeln.",
          "Spaghetti in reichlich Salzwasser kochen, 4 Minuten vor Ende den Broccoli dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Paniermehl in einer Pfanne in etwas Olivenöl goldbraun rösten, mit abgeriebener Schale der Zitrone mischen und herausnehmen.",
          "Restliches Öl erhitzen. Knoblauch in Scheiben und Chili 1 Minute andünsten, abgespülte weisse Bohnen 2 Minuten mitbraten.",
          "Spaghetti, Broccoli und etwas Kochwasser dazugeben, gut schwenken und einen Teil des Broccolis zerdrücken, damit eine Sauce entsteht.",
          "Mit Grana Padano, Saft der Zitrone und Pfeffer abschmecken und mit den Bröseln bestreuen.",
          "Für die Lunchboxen: Brösel separat einpacken. Die Pasta mit einem Schluck Wasser aufwärmen."
        ]
      },
      {
        "id": "rind-stroganoff",
        "name": "Rinds-Stroganoff mit Champignons und Fusilli",
        "tags": [
          "rind",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 43,
        "kcal": 660,
        "items": [
          [
            "rindchinoise",
            400
          ],
          [
            "champignons",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "fusilli",
            400
          ],
          [
            "philadelphia",
            200
          ],
          [
            "kraeuter",
            0.5
          ]
        ],
        "pantry": [
          "Gemüsebouillon",
          "Paprikapulver",
          "Senf",
          "Öl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "500 g Champignons",
          "1 Zwiebel",
          "400 g Fusilli",
          "200 g Philadelphia Balance",
          "2 dl Gemüsebouillon",
          "1 EL Paprikapulver",
          "1 EL Senf",
          "½ Topf Peterli",
          "2 EL Öl",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Fusilli in reichlich Salzwasser al dente kochen und abgiessen.",
          "Rindfleisch in feine Streifen schneiden, Champignons in Scheiben und Zwiebel in feine Streifen.",
          "Öl in einer grossen Bratpfanne stark erhitzen, Rindfleisch portionsweise 1 bis 2 Minuten scharf anbraten, salzen und herausnehmen.",
          "Champignons und Zwiebel in der gleichen Pfanne 6 Minuten braten, dann Paprikapulver kurz mitrösten.",
          "Gemüsebouillon, Senf und Philadelphia einrühren und 3 Minuten köcheln lassen.",
          "Fleisch nur kurz in der Sauce erwärmen, mit Salz und Pfeffer abschmecken und mit Fusilli und gehacktem Peterli servieren.",
          "Für die Lunchboxen: Fusilli und Stroganoff gemischt einpacken und mit einem Schluck Wasser aufwärmen."
        ],
        "note": "Tiefgekühlt einkaufen. Champignons möglichst früh in der Woche verwenden.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "ofen-frittata",
        "name": "Ofen-Frittata mit Kartoffeln, Zucchetti und Ricotta",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "15 Min. + 25 Min. Ofen",
        "minutes": 40,
        "protein": 40,
        "kcal": 730,
        "items": [
          [
            "eier",
            10
          ],
          [
            "kartoffeln",
            800
          ],
          [
            "zucchetti",
            500
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "ricotta",
            250
          ],
          [
            "grana",
            0.67
          ],
          [
            "brot",
            0.5
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "10 Eier",
          "800 g Kartoffeln",
          "500 g Zucchetti",
          "1 Zwiebel",
          "250 g Ricotta",
          "80 g Grana Padano gerieben",
          "½ Ruchbrot",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 200 °C vorheizen. Kartoffeln schälen, in dünne Scheiben schneiden und in Salzwasser 6 Minuten vorkochen, abgiessen.",
          "Zucchetti grob raffeln, leicht salzen und nach 5 Minuten gut ausdrücken. Zwiebel in feine Streifen schneiden.",
          "Olivenöl in einer ofenfesten Bratpfanne erhitzen und Zwiebel und Kartoffeln 5 Minuten anbraten. Ohne ofenfeste Pfanne alles danach in eine Gratinform geben.",
          "Eier mit Ricotta, Grana Padano, Oregano, Salz und Pfeffer verquirlen und die Zucchetti untermischen.",
          "Eiermasse über die Kartoffeln giessen und 2 Minuten auf dem Herd stocken lassen.",
          "Im Ofen 20 bis 25 Minuten backen, bis die Frittata fest und goldbraun ist. Mit Ruchbrot servieren.",
          "Für die Lunchboxen: Kalt in Stücke schneiden – ideal als Sandwich mit Ruchbrot."
        ]
      },
      {
        "id": "polpette-al-sugo",
        "name": "Polpette al sugo mit Kartoffelstock und Broccoli",
        "tags": [
          "italienisch",
          "rind"
        ],
        "time": "30 Min. + 30 Min. Köcheln",
        "minutes": 60,
        "protein": 43,
        "kcal": 835,
        "items": [
          [
            "rinderhack",
            500
          ],
          [
            "eier",
            1
          ],
          [
            "grana",
            0.33
          ],
          [
            "agnesi",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            1
          ],
          [
            "kartoffeln",
            1000
          ],
          [
            "broccoli",
            500
          ],
          [
            "kraeuter",
            0.5
          ]
        ],
        "pantry": [
          "Paniermehl",
          "Milch",
          "Butter",
          "Olivenöl",
          "Muskat",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "500 g Rindshackfleisch",
          "1 Ei",
          "4 EL Paniermehl",
          "40 g Grana Padano gerieben",
          "2 Gläser Tomatensauce (800 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "1000 g Kartoffeln",
          "2 dl Milch",
          "1 EL Butter",
          "500 g Broccoli",
          "½ Topf Peterli",
          "2 EL Olivenöl",
          "Muskat, Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel und Knoblauch fein hacken. Die Hälfte davon mit Rindshackfleisch, Ei, Paniermehl, Grana Padano, gehacktem Peterli, Salz und Pfeffer gut vermengen.",
          "Mit nassen Händen walnussgrosse Polpette formen.",
          "Olivenöl in einem weiten Topf erhitzen und die Polpette rundum 6 Minuten anbraten, dann herausnehmen.",
          "Restliche Zwiebel und Knoblauch im Topf 2 Minuten andünsten, Tomatensauce und einen Schluck Wasser dazugeben. Polpette hineinlegen und zugedeckt 25 Minuten sanft köcheln.",
          "Inzwischen Kartoffeln schälen, in Stücke schneiden und in Salzwasser 20 Minuten weich kochen.",
          "Kartoffeln abgiessen und mit Milch und Butter zu Stock stampfen, mit Muskat und Salz würzen.",
          "Broccoli in Röschen teilen, 5 Minuten in Salzwasser garen und alles zusammen servieren.",
          "Für die Lunchboxen: Polpette mit Sauce auf den Kartoffelstock geben und zusammen aufwärmen."
        ],
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "minestrone",
        "name": "Minestrone mit weissen Bohnen und Penne",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 25,
        "kcal": 590,
        "items": [
          [
            "weisskabis",
            400
          ],
          [
            "karotten",
            2
          ],
          [
            "lauch47",
            200
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "tomaten",
            2
          ],
          [
            "bohnen",
            2
          ],
          [
            "penne",
            200
          ],
          [
            "gruyere",
            1
          ],
          [
            "peterli",
            0.5
          ]
        ],
        "pantry": [
          "Gemüsebouillon",
          "Olivenöl",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Weisskabis",
          "2 Karotten",
          "200 g Lauch",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "2 Dosen gehackte Tomaten (460 g)",
          "2 Dosen weisse Bohnen",
          "200 g Penne",
          "1,5 l Gemüsebouillon",
          "2 EL Olivenöl",
          "130 g Gruyère Reibkäse",
          "Peterli, Pfeffer"
        ],
        "steps": [
          "Zwiebel und Knoblauch hacken. Karotten in kleine Würfel, Lauch in Ringe und Kabis in Streifen schneiden.",
          "Öl in einem grossen Topf erhitzen. Zwiebel, Knoblauch, Karotten und Lauch 5 Minuten andünsten.",
          "Kabis, Tomaten und Bouillon dazugeben, aufkochen und zugedeckt 10 Minuten köcheln.",
          "Bohnen in einem Sieb abspülen. Zusammen mit den Penne in die Suppe geben.",
          "Weitere 10 bis 12 Minuten köcheln, bis die Penne gar sind. Ab und zu umrühren, damit nichts ansetzt.",
          "Mit Pfeffer abschmecken. Mit Gruyère und gehacktem Peterli servieren.",
          "Für die Lunchboxen: Die Suppe dickt über Nacht ein. Beim Aufwärmen einen Schluck Wasser dazugeben."
        ]
      },
      {
        "id": "linsen-bolognese",
        "name": "Linsen-Bolognese mit Penne",
        "tags": [
          "italienisch",
          "vegetarisch"
        ],
        "time": "35 Min.",
        "minutes": 35,
        "protein": 38,
        "kcal": 875,
        "items": [
          [
            "linsen",
            250
          ],
          [
            "tomaten",
            3
          ],
          [
            "karotten",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "penne",
            500
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Gemüsebouillon",
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "250 g rote Linsen",
          "3 Dosen gehackte Tomaten (690 g)",
          "2 Karotten",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "500 ml Gemüsebouillon",
          "500 g Penne",
          "2 EL Olivenöl",
          "1 TL Oregano",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Knoblauch und Karotten fein hacken.",
          "Olivenöl in einem Topf erhitzen, Gemüse 5 Minuten andünsten.",
          "Linsen in einem Sieb abspülen. Mit Tomaten, Bouillon und Oregano dazugeben.",
          "Aufkochen und 20 Minuten köcheln, bis die Linsen weich sind. Ab und zu umrühren.",
          "Gleichzeitig Penne in Salzwasser nach Packungsangabe kochen und abgiessen.",
          "Sauce mit Salz und Pfeffer abschmecken, mit den Penne mischen.",
          "Mit Gruyère bestreuen. Die Sauce lässt sich gut einfrieren."
        ]
      },
      {
        "id": "pasta-ceci",
        "name": "Pasta e ceci (Penne mit Kichererbsen)",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 30,
        "kcal": 770,
        "items": [
          [
            "penne",
            400
          ],
          [
            "kichererbsen",
            2
          ],
          [
            "tomaten",
            2
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "karotten",
            1
          ],
          [
            "gruyere",
            1
          ]
        ],
        "pantry": [
          "Gemüsebouillon",
          "Olivenöl",
          "Rosmarin, getrocknet",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "400 g Penne",
          "2 Dosen Kichererbsen",
          "2 Dosen gehackte Tomaten (460 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Karotte",
          "800 ml Gemüsebouillon",
          "3 EL Olivenöl",
          "1 TL Rosmarin",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel, Knoblauch und Karotte fein hacken.",
          "2 EL Olivenöl in einem grossen Topf erhitzen. Gemüse mit dem Rosmarin 5 Minuten andünsten.",
          "Kichererbsen abspülen. Mit Tomaten und Bouillon in den Topf geben und aufkochen.",
          "Eine Kelle Kichererbsen herausnehmen, mit der Gabel zerdrücken und zurückgeben. So wird es sämig.",
          "Penne roh dazugeben und 12 Minuten köcheln, dabei oft umrühren. Wird es zu dick, etwas Wasser nachgiessen.",
          "Mit Salz und Pfeffer abschmecken. Mit Gruyère und einem Schuss Olivenöl servieren.",
          "Für die Lunchboxen: Dickt ein, beim Aufwärmen etwas Wasser dazugeben."
        ]
      },
      {
        "id": "shakshuka",
        "name": "Shakshuka mit Kichererbsen und Brot",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "25 Min.",
        "minutes": 25,
        "protein": 30,
        "kcal": 740,
        "items": [
          [
            "eier47",
            8
          ],
          [
            "kichererbsen",
            2
          ],
          [
            "tomaten",
            3
          ],
          [
            "zwiebeln",
            1
          ],
          [
            "knoblauch",
            2
          ],
          [
            "peterli",
            0.5
          ],
          [
            "brot",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Paprikapulver",
          "Kreuzkümmel",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "8 Eier",
          "2 Dosen Kichererbsen",
          "3 Dosen gehackte Tomaten (690 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "2 EL Olivenöl",
          "1 TL Paprikapulver",
          "½ TL Kreuzkümmel",
          "Peterli",
          "1 Ruchbrot",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Zwiebel und Knoblauch hacken.",
          "Olivenöl in einer grossen Bratpfanne erhitzen. Zwiebel 4 Minuten andünsten, dann Knoblauch, Paprika und Kreuzkümmel 1 Minute mitrösten.",
          "Tomaten und abgespülte Kichererbsen dazugeben, salzen und 10 Minuten offen köcheln, bis die Sauce eindickt.",
          "Mit einem Löffel 8 Mulden in die Sauce drücken und in jede ein Ei schlagen.",
          "Deckel drauflegen und bei kleiner Hitze 6 bis 8 Minuten garen, bis das Eiweiss fest ist.",
          "Mit gehacktem Peterli bestreuen und mit Brot servieren.",
          "Für die Lunchboxen: Die Eier etwas länger garen, bis auch das Eigelb fest ist. Schmeckt aufgewärmt oder kalt mit Brot."
        ]
      },
      {
        "id": "senf-poulet-blech",
        "name": "Senf-Honig-Poulet vom Blech mit Patatli, Äpfeln und Rüebli",
        "tags": [
          "poulet"
        ],
        "time": "20 Min. + 45 Min. Ofen",
        "minutes": 65,
        "protein": 50,
        "kcal": 830,
        "items": [
          [
            "pouletschenkel",
            1000
          ],
          [
            "patatli",
            1000
          ],
          [
            "aepfel",
            2
          ],
          [
            "zwiebeln",
            2
          ],
          [
            "knoblauch",
            2
          ],
          [
            "ruebli",
            4
          ],
          [
            "joghurt",
            250
          ]
        ],
        "pantry": [
          "grober Senf",
          "Honig",
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "1000 g Poulet-Oberschenkel",
          "1000 g Kartoffeln Patatli",
          "2 Äpfel",
          "2 Zwiebeln",
          "4 Rüebli",
          "2 Knoblauchzehen",
          "4 EL grober Senf",
          "2 EL Honig",
          "2 EL Olivenöl",
          "250 g Joghurt nature",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, Rüebli in Stängel, Äpfel in Schnitze und Zwiebeln in Streifen schneiden.",
          "Gemüse und Äpfel mit der Hälfte von Olivenöl und Senf mischen, salzen und auf einem Blech mit Backpapier verteilen.",
          "Knoblauch pressen und mit Honig, dem restlichen Senf und Öl verrühren. Poulet-Oberschenkel damit einstreichen, salzen und auf das Gemüse legen.",
          "Im unteren Teil des Ofens 40 bis 45 Minuten backen, bis das Poulet goldbraun und die Patatli weich sind.",
          "Joghurt mit Salz, Pfeffer und einem Löffel Senf zu einem Dip verrühren.",
          "Poulet mit dem Ofengemüse und dem Dip servieren.",
          "Für die Lunchboxen: Fleisch in Stücke schneiden und mit dem Gemüse einpacken. Schmeckt aufgewärmt oder kalt mit dem Dip."
        ],
        "source": {
          "name": "Fooby",
          "url": "https://fooby.ch/en/recipes/14650/chicken-thighs-with-mustard-sauce"
        },
        "note": "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        "prep": [
          {
            "daysBefore": 1,
            "text": "Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"
          }
        ]
      },
      {
        "id": "couscous-orangen-feta",
        "name": "Couscous-Salat mit Kichererbsen, Orangen, Fenchel und Feta",
        "tags": [
          "vegetarisch",
          "schnell"
        ],
        "time": "20 Min.",
        "minutes": 20,
        "protein": 30,
        "kcal": 830,
        "items": [
          [
            "couscous",
            300
          ],
          [
            "kichererbsen",
            2
          ],
          [
            "orangen",
            3
          ],
          [
            "feta",
            200
          ],
          [
            "fenchel",
            2
          ],
          [
            "walnuss",
            60
          ],
          [
            "fruehlingszw",
            1
          ],
          [
            "kraeuter",
            0.5
          ],
          [
            "zitronen",
            1
          ]
        ],
        "pantry": [
          "Olivenöl",
          "Kreuzkümmel",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
          "300 g Couscous",
          "2 Dosen Kichererbsen",
          "3 Orangen",
          "200 g Feta",
          "2 Fenchel",
          "60 g Walnüsse",
          "1 Bund Frühlingszwiebeln",
          "½ Topf Peterli",
          "1 Zitrone",
          "4 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        "steps": [
          "Couscous in eine Schüssel geben, mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Kichererbsen abspülen. Fenchel fein hobeln, Frühlingszwiebeln in Ringe schneiden und Peterli hacken.",
          "Orangen schälen, in Stücke schneiden und den Saft auffangen. Walnüsse grob hacken und in einer trockenen Pfanne 3 Minuten rösten.",
          "Für die Sauce Orangensaft, Saft der Zitrone, Olivenöl, Kreuzkümmel, Salz und Pfeffer verrühren.",
          "Couscous mit Kichererbsen, Fenchel, Frühlingszwiebeln, Orangen und Sauce mischen.",
          "Feta darüberbröseln und mit Walnüssen und Peterli bestreuen.",
          "Für die Lunchboxen: Perfekt kalt. Walnüsse separat einpacken, damit sie knusprig bleiben."
        ]
      }
    ],
    "defaultSel": {
      "mo": "pasta-piselli",
      "di": "linsen-dal",
      "mi": "pasta-fagioli",
      "do": "kichererbsen-wraps",
      "fr": "tofu-teriyaki-bowl",
      "sa": "gemuese-lasagne",
      "so": "ofen-frittata"
    }
  },
  {
    id: "2026-KW49",
    start: "2026-11-30",
    label: "Woche ab Mo 30.11. · Grosseinkauf Sa 28.11. · Migros-Aktionen bis Mi 2.12.",
    updated: "Preise Stand 26.11.2026, Kanton Zürich. Die Aktionsseiten von Migros und Aldi waren nicht abrufbar, deshalb sind alle Preise geschätzt (Aktionen bitte im Laden prüfen). Alle bisherigen Rezepte (Fooby und GialloZafferano, in eigenen Worten) stehen als Auswahl bereit.",
    products: {
      pouletschenkel: {"name":"Optigal Poulet-Oberschenkel","label":"ca. 600 g","store":"Migros","unit":"g","pack":600,"price":5.61,"cat":"fleisch","approx":true},
      lachs: {"name":"Lachsfilet ohne Haut, ASC","label":"500 g","store":"Migros","unit":"g","pack":500,"price":12.95,"cat":"fleisch","approx":true},
      kabeljau: {"name":"Kabeljaurückenfilets, MSC","label":"450 g","store":"Migros","unit":"g","pack":450,"price":14.95,"cat":"fleisch","approx":true},
      rindchinoise: {"name":"Fondue Chinoise Rind, tiefgekühlt","label":"400 g","store":"Migros","unit":"g","pack":400,"price":13.1,"cat":"tk","approx":true},
      rinderhack: {"name":"Rindshackfleisch IP-SUISSE","label":"500 g","store":"Migros","unit":"g","pack":500,"price":9.9,"approx":true,"cat":"fleisch"},
      grana: {"name":"Da Emilio Grana Padano gerieben","label":"3 × 120 g","store":"Migros","unit":"beutel","pack":3,"price":5.85,"cat":"kuehl","approx":true},
      ravioli: {"name":"Anna's Best Ravioli Ricotta & Spinaci","label":"4 × 250 g","store":"Migros","unit":"g","pack":1000,"price":9.5,"cat":"kuehl","approx":true},
      agnesi: {"name":"Agnesi Tomatensauce Basilico","label":"3 × 400 g","store":"Migros","unit":"dose","pack":3,"price":5.9,"cat":"vorrat","approx":true},
      erbsen: {"name":"Farmer's Best Gartenerbsen, tiefgekühlt","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.75,"cat":"tk","approx":true},
      gemuesemix: {"name":"Farmer's Best Schweizer Gemüsemischung, tiefgekühlt","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":4.6,"cat":"tk","approx":true},
      cherry: {"name":"Cherrytomaten gemischt","label":"500 g","store":"Migros","unit":"g","pack":500,"price":3.45,"cat":"gemuese","approx":true},
      padron: {"name":"Pimientos de Padrón","label":"200 g","store":"Migros","unit":"g","pack":200,"price":1,"cat":"gemuese","approx":true},
      patatli: {"name":"Kartoffeln Patatli","label":"600 g","store":"Migros","unit":"g","pack":600,"price":1.41,"cat":"gemuese","approx":true},
      lauch: {"name":"Lauch grün","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.8,"cat":"gemuese","approx":true},
      zucchetti: {"name":"Bio-Zucchetti","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.44,"cat":"gemuese","approx":true},
      fusilli: {"name":"La Molisana Fusilli","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"cat":"vorrat","approx":true},
      rigatoni: {"name":"La Molisana Mezzi Rigatoni","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"cat":"vorrat","approx":true},
      spaghetti: {"name":"La Molisana Spaghetti","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"cat":"vorrat","approx":true},
      philadelphia: {"name":"Philadelphia Balance","label":"2 × 200 g","store":"Migros","unit":"g","pack":400,"price":3.9,"cat":"kuehl","approx":true},
      cottage: {"name":"Cottage Cheese nature","label":"200 g","store":"Migros","unit":"g","pack":200,"price":1.54,"cat":"kuehl","approx":true},
      raclette: {"name":"Raccard Raclette Nature, Scheiben","label":"ca. 200 g","store":"Migros","unit":"g","pack":200,"price":3.1,"cat":"kuehl","approx":true},
      jasminreis: {"name":"Bon-Ri Jasminreis","label":"1 kg","store":"Aldi","unit":"g","pack":1000,"price":1.99,"cat":"vorrat","approx":true},
      magerquark: {"name":"Magerquark","label":"250 g","store":"Aldi","unit":"g","pack":250,"price":1.25,"cat":"kuehl","approx":true},
      walnuss: {"name":"Happy Harvest Walnusskerne","label":"500 g","store":"Aldi","unit":"g","pack":500,"price":4.89,"cat":"vorrat","approx":true},
      kraeuter: {"name":"Küchenkräuter (Peterli)","label":"1 Topf","store":"Aldi","unit":"stk","pack":1,"price":2.99,"cat":"gemuese","approx":true},
      halloumi: {"name":"Halloumi","label":"200 g","store":"Aldi","unit":"g","pack":200,"price":2.99,"approx":true,"cat":"kuehl"},
      feta: {"name":"Feta","label":"200 g","store":"Aldi","unit":"g","pack":200,"price":2.29,"approx":true,"cat":"kuehl"},
      eier: {"name":"Freilandeier","label":"10 Stück","store":"Aldi","unit":"stk","pack":10,"price":4.49,"approx":true,"cat":"kuehl"},
      kichererbsen: {"name":"Kichererbsen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      bohnen: {"name":"Weisse Bohnen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      tomatendose: {"name":"Gehackte Tomaten","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.69,"approx":true,"cat":"vorrat"},
      spinat: {"name":"Blattspinat, tiefgekühlt","label":"750 g","store":"Aldi","unit":"g","pack":750,"price":2.29,"approx":true,"cat":"tk"},
      wraps: {"name":"Weizentortillas","label":"8 Stück","store":"Aldi","unit":"stk","pack":8,"price":2.29,"approx":true,"cat":"brot"},
      gnocchi: {"name":"Gnocchi","label":"2 × 500 g","store":"Aldi","unit":"g","pack":1000,"price":2.99,"approx":true,"cat":"kuehl"},
      kokosmilch: {"name":"Kokosmilch","label":"Dose, 400 ml","store":"Aldi","unit":"dose","pack":1,"price":1.39,"approx":true,"cat":"vorrat"},
      tofu: {"name":"Tofu nature","label":"400 g","store":"Migros","unit":"g","pack":400,"price":3.8,"approx":true,"cat":"kuehl"},
      rotelinsen: {"name":"Rote Linsen","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.5,"approx":true,"cat":"vorrat"},
      risottoreis: {"name":"Risottoreis","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":2.9,"approx":true,"cat":"vorrat"},
      couscous: {"name":"Couscous","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.9,"approx":true,"cat":"vorrat"},
      polenta: {"name":"Polenta (Maisgriess)","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.2,"approx":true,"cat":"vorrat"},
      lasagne: {"name":"Lasagneblätter","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.2,"approx":true,"cat":"vorrat"},
      oliven: {"name":"Schwarze Oliven, entsteint","label":"Glas, 150 g","store":"Migros","unit":"g","pack":150,"price":1.95,"approx":true,"cat":"vorrat"},
      mozzarella: {"name":"Mozzarella","label":"150 g","store":"Migros","unit":"stk","pack":1,"price":1.2,"approx":true,"cat":"kuehl"},
      ricotta: {"name":"Ricotta","label":"250 g","store":"Migros","unit":"g","pack":250,"price":2.3,"approx":true,"cat":"kuehl"},
      joghurt: {"name":"Joghurt nature","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.6,"approx":true,"cat":"kuehl"},
      kartoffeln: {"name":"Kartoffeln festkochend","label":"2,5 kg","store":"Migros","unit":"g","pack":2500,"price":4.5,"approx":true,"cat":"gemuese"},
      kuerbis: {"name":"Butternut-Kürbis","label":"1 Stück, ca. 1,2 kg","store":"Migros","unit":"g","pack":1200,"price":3.9,"approx":true,"cat":"gemuese"},
      broccoli: {"name":"Broccoli","label":"1 Stück, ca. 500 g","store":"Migros","unit":"g","pack":500,"price":2.95,"approx":true,"cat":"gemuese"},
      champignons: {"name":"Champignons weiss","label":"250 g","store":"Migros","unit":"g","pack":250,"price":2.4,"approx":true,"cat":"gemuese"},
      peperoni: {"name":"Peperoni rot","label":"3 Stück","store":"Migros","unit":"stk","pack":3,"price":3.5,"approx":true,"cat":"gemuese"},
      zwiebeln: {"name":"Zwiebeln","label":"1 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":2,"approx":true,"cat":"gemuese"},
      knoblauch: {"name":"Knoblauch","label":"1 Knolle, ca. 10 Zehen","store":"Migros","unit":"stk","pack":10,"price":1.5,"approx":true,"cat":"gemuese"},
      ruebli: {"name":"Rüebli","label":"1 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":2,"approx":true,"cat":"gemuese"},
      zitronen: {"name":"Zitronen","label":"500 g, ca. 4 Stück","store":"Migros","unit":"stk","pack":4,"price":2.2,"approx":true,"cat":"gemuese"},
      ingwer: {"name":"Ingwer","label":"1 Stück, ca. 100 g","store":"Migros","unit":"g","pack":100,"price":1,"approx":true,"cat":"gemuese"},
      fruehlingszw: {"name":"Frühlingszwiebeln","label":"1 Bund","store":"Migros","unit":"bund","pack":1,"price":1.8,"approx":true,"cat":"gemuese"},
      brot: {"name":"Ruchbrot","label":"500 g","store":"Migros","unit":"stk","pack":1,"price":2.8,"approx":true,"cat":"brot"},
      lauch47: {"name":"Bio-Lauch","label":"500 g","store":"Migros","unit":"g","pack":500,"price":3.5,"cat":"gemuese","approx":true},
      weisskabis: {"name":"Weisskabis","label":"1 Kopf, ca. 1,5 kg","store":"Migros","unit":"g","pack":1500,"price":2.4,"cat":"gemuese","approx":true},
      karotten: {"name":"Karotten","label":"1 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":2,"approx":true,"cat":"gemuese"},
      tomaten: {"name":"Longobardi Tomaten gehackt","label":"6 × 230 g","store":"Migros","unit":"dose","pack":6,"price":5.45,"cat":"vorrat","approx":true},
      penne: {"name":"Rummo Penne Rigate","label":"2 kg","store":"Aldi","unit":"g","pack":2000,"price":4.99,"cat":"vorrat","approx":true},
      gruyere: {"name":"Gruyère Reibkäse","label":"3 × 130 g","store":"Migros","unit":"beutel","pack":3,"price":6.95,"cat":"kuehl","approx":true},
      peterli: {"name":"Küchenkräuter (Peterli)","label":"1 Topf","store":"Aldi","unit":"stk","pack":1,"price":2.99,"cat":"gemuese","approx":true},
      aubergine: {"name":"Bio-Auberginen","label":"1 Stück, ca. 300 g","store":"Migros","unit":"stk","pack":1,"price":1.15,"cat":"gemuese","approx":true},
      linsen: {"name":"Rote Linsen","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.5,"approx":true,"cat":"vorrat"},
      eier47: {"name":"Eier","label":"6 Stück","store":"Migros","unit":"stk","pack":6,"price":3.5,"approx":true,"cat":"kuehl"},
      zitronen47: {"name":"Bio-Zitronen","label":"750 g, ca. 6 Stück","store":"Migros","unit":"stk","pack":6,"price":1.95,"cat":"gemuese","approx":true},
      reisnudeln: {"name":"Thai Kitchen Reisnudeln","label":"250 g","store":"Migros","unit":"g","pack":250,"price":2.2,"cat":"vorrat","approx":true},
      orangen: {"name":"Bio-Blondorangen","label":"1,5 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":3.9,"cat":"gemuese","approx":true},
      aepfel: {"name":"Jazz Äpfel","label":"1 kg, ca. 6 Stück","store":"Migros","unit":"stk","pack":6,"price":3.95,"cat":"gemuese","approx":true},
      suesskartoffeln: {"name":"Süsskartoffeln","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.5,"approx":true,"cat":"gemuese"},
      kidney: {"name":"Kidneybohnen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      sugo: {"name":"Le Gusto Basis-Sugo Basilikum","label":"Glas, 500 g","store":"Aldi","unit":"dose","pack":1,"price":0.99,"cat":"vorrat","approx":true},
      fenchel: {"name":"Fenchel","label":"1 Knolle, ca. 300 g","store":"Migros","unit":"stk","pack":1,"price":1.4,"approx":true,"cat":"gemuese"},
      datteltomaten: {"name":"Snack Datteltomaten","label":"250 g","store":"Migros","unit":"g","pack":250,"price":1.75,"cat":"gemuese","approx":true},
      lachs47: {"name":"Lachsfiletportionen, tiefgekühlt","label":"500 g","store":"Aldi","unit":"g","pack":500,"price":9.69,"cat":"tk","approx":true},
      poulet: {"name":"Optigal Poulet ganz","label":"1 Stück, ca. 1,2 kg","store":"Migros","unit":"stk","pack":1,"price":8.35,"cat":"fleisch","approx":true},
      gnocchi47: {"name":"Anna's Best Gnocchi Caprese","label":"2 × 400 g","store":"Migros","unit":"g","pack":800,"price":7.9,"cat":"kuehl","approx":true}
    },
    recipes: [
      {
        id: "pasta-piselli",
        name: "Pasta e piselli mit Ricotta und Zitrone",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 38,
        kcal: 785,
        items: [["rigatoni",400],["erbsen",600],["ricotta",250],["zwiebeln",1],["zitronen",1],["grana",1]],
        pantry: ["Olivenöl","Gemüsebouillon","Salz","Pfeffer"],
        ingredients: [
          "400 g Mezzi Rigatoni",
          "600 g tiefgekühlte Erbsen",
          "250 g Ricotta",
          "1 Zwiebel",
          "1 Zitrone",
          "120 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "5 dl Gemüsebouillon",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel fein hacken. Olivenöl in einem breiten Topf erhitzen und die Zwiebel 3 Minuten glasig dünsten.",
          "Erbsen gefroren dazugeben, salzen, pfeffern und knapp mit Gemüsebouillon bedecken. Zugedeckt 10 Minuten köcheln, bis sie weich sind.",
          "Inzwischen die Mezzi Rigatoni in viel Salzwasser 2 Minuten kürzer als angegeben kochen. Eine Tasse Kochwasser aufheben.",
          "Etwa einen Drittel der Erbsen mit dem Stabmixer grob pürieren, damit die Sauce cremig wird.",
          "Pasta abgiessen, zu den Erbsen geben und mit etwas Kochwasser 2 Minuten fertig garen, bis alles sämig ist.",
          "Topf vom Herd ziehen. Ricotta, Grana Padano und abgeriebene Schale der Zitrone unterrühren und mit etwas Zitronensaft abschmecken.",
          "Für die Lunchboxen: Die Pasta zieht nach. Mit einem Schluck Wasser aufwärmen oder lauwarm wie einen Pastasalat essen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/saporediarianna/ricetta-pasta-e-piselli-surgelati/"}
      },
      {
        id: "pollo-cacciatora",
        name: "Pollo alla cacciatora mit Oliven und Polenta",
        tags: ["italienisch","poulet"],
        time: "20 Min. + 45 Min. Schmoren",
        minutes: 65,
        protein: 52,
        kcal: 810,
        items: [["pouletschenkel",1000],["ruebli",2],["zwiebeln",1],["knoblauch",3],["tomatendose",2],["oliven",100],["polenta",200],["grana",0.33]],
        pantry: ["Olivenöl","Weisswein","Weissweinessig","Gemüsebouillon","Rosmarin","Salz","Pfeffer"],
        ingredients: [
          "1000 g Poulet-Oberschenkel",
          "2 Rüebli",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "2 Dosen gehackte Tomaten (800 g)",
          "100 g schwarze Oliven",
          "1 dl Weisswein",
          "2 EL Weissweinessig",
          "200 g Polenta",
          "8 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Rosmarin, Salz, Pfeffer"
        ],
        steps: [
          "Poulet-Oberschenkel trocken tupfen, salzen und pfeffern. Olivenöl in einem Schmortopf erhitzen und das Fleisch rundum 8 Minuten goldbraun anbraten, dann herausnehmen.",
          "Zwiebel, Rüebli und Knoblauch fein hacken und im Bratfett 5 Minuten andünsten.",
          "Mit Weisswein und Weissweinessig ablöschen und kurz einkochen lassen. Tomaten, Oliven und Rosmarin dazugeben.",
          "Fleisch zurück in den Topf legen, zudecken und bei kleiner Hitze 40 bis 45 Minuten schmoren, ab und zu wenden.",
          "Nach 30 Minuten die Gemüsebouillon aufkochen, Polenta einrühren und bei kleiner Hitze unter Rühren 10 bis 15 Minuten quellen lassen.",
          "Grana Padano unter die Polenta rühren und mit Salz abschmecken. Mit Poulet und Sauce servieren.",
          "Für die Lunchboxen: Übrige Polenta in eine Form streichen und fest werden lassen. Am nächsten Tag in Scheiben mit Poulet und Sauce aufwärmen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/letortediziadebby/cosce-di-pollo-alla-cacciatora/"},
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "lauch-kartoffel-halloumi",
        name: "Lauch-Kartoffel-Pfanne mit Halloumi und Spiegeleiern",
        tags: ["vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 38,
        kcal: 790,
        items: [["kartoffeln",1000],["lauch",400],["halloumi",400],["eier",8],["kraeuter",0.5]],
        pantry: ["Öl","Za'atar oder Oregano","Salz","Pfeffer"],
        ingredients: [
          "1000 g Kartoffeln",
          "400 g Lauch",
          "400 g Halloumi",
          "8 Eier",
          "½ Topf Peterli",
          "3 EL Öl",
          "1 TL Za'atar oder Oregano",
          "Salz, Pfeffer"
        ],
        steps: [
          "Kartoffeln schälen und in 1 cm grosse Würfel schneiden. Lauch längs halbieren, waschen und in Streifen schneiden. Halloumi würfeln.",
          "Öl in einer grossen beschichteten Bratpfanne erhitzen. Kartoffeln zugedeckt bei mittlerer Hitze 10 Minuten braten, ab und zu wenden.",
          "Deckel abnehmen, Hitze erhöhen und die Kartoffeln weitere 10 Minuten goldbraun braten.",
          "Lauch und Halloumi dazugeben und 5 Minuten mitbraten. Mit Za'atar, Salz und Pfeffer würzen.",
          "Mit einem Löffel Mulden formen und die Eier hineinschlagen. Zudecken und bei kleiner Hitze 6 bis 8 Minuten garen.",
          "Mit gehacktem Peterli bestreuen und servieren.",
          "Für die Lunchboxen: Die Eier ganz durchgaren lassen. Kurz in der Pfanne oder Mikrowelle aufwärmen."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/27682/leek-and-potato-dish-with-eggs"}
      },
      {
        id: "pasta-patate",
        name: "Pasta e patate mit Raclettekäse",
        tags: ["italienisch","vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 30,
        kcal: 750,
        items: [["kartoffeln",800],["fusilli",300],["ruebli",2],["zwiebeln",1],["knoblauch",1],["raclette",200],["grana",0.33]],
        pantry: ["Olivenöl","Tomatenpüree","Gemüsebouillon","Rosmarin","Chili","Salz","Pfeffer"],
        ingredients: [
          "800 g Kartoffeln",
          "300 g Fusilli",
          "2 Rüebli",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "2 EL Tomatenpüree",
          "1,2 l Gemüsebouillon",
          "200 g Raclettekäse",
          "40 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Kartoffeln schälen und in kleine Würfel schneiden.",
          "Olivenöl in einem grossen Topf erhitzen. Zwiebel, Rüebli, Knoblauch, Rosmarin und Chili 6 Minuten sanft andünsten.",
          "Tomatenpüree 1 Minute mitrösten, Kartoffeln dazugeben, mit Gemüsebouillon bedecken und 12 Minuten köcheln.",
          "Einen Teil der Kartoffeln mit einer Kelle zerdrücken. Fusilli dazugeben und unter häufigem Rühren 10 bis 12 Minuten garen, bei Bedarf Bouillon nachgiessen.",
          "Die Konsistenz soll cremig und nicht suppig sein. Mit Salz und Pfeffer abschmecken.",
          "Raclettekäse würfeln und zusammen mit Grana Padano unterrühren, bis er schmilzt. Sofort servieren.",
          "Für die Lunchboxen: Dickt stark ein. Mit einem Schluck Wasser oder Bouillon aufwärmen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/ricettechepassione/pasta-e-patate-alla-napoletana/"},
        note: "Das Originalrezept enthält Fleisch. Hier ohne, der Raclettekäse sorgt für den würzigen Geschmack."
      },
      {
        id: "ravioli-cherry-zucchetti",
        name: "Ravioli Ricotta-Spinat mit Cherrytomaten, Zucchetti und Walnüssen",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 29,
        kcal: 790,
        items: [["ravioli",1000],["cherry",500],["zucchetti",500],["knoblauch",2],["walnuss",40],["grana",0.33]],
        pantry: ["Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "1000 g Ravioli Ricotta & Spinat",
          "500 g Cherrytomaten",
          "500 g Zucchetti",
          "2 Knoblauchzehen",
          "40 g Walnüsse",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zucchetti längs vierteln und in Scheiben schneiden. Cherrytomaten halbieren, Knoblauch in feine Scheiben schneiden.",
          "Walnüsse grob hacken, in einer grossen Bratpfanne ohne Fett 3 Minuten rösten und herausnehmen.",
          "Olivenöl in der Pfanne erhitzen und die Zucchetti 5 Minuten anbraten. Knoblauch und Cherrytomaten dazugeben und 3 Minuten weiterbraten. Mit Salz, Pfeffer und Chili würzen.",
          "Inzwischen die Ravioli in reichlich Salzwasser nach Packungsangabe 3 bis 4 Minuten ziehen lassen.",
          "Ravioli mit einer Schaumkelle direkt in die Pfanne heben und mit etwas Kochwasser sorgfältig schwenken.",
          "Mit Walnüssen und Grana Padano bestreuen und servieren.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen. Grana und Nüsse erst vor dem Essen darüberstreuen."
        ],
        note: "Frische Ravioli: früh in der Woche kochen (Ablaufdatum beachten)."
      },
      {
        id: "pasta-fagioli",
        name: "Pasta e fagioli mit Rosmarin und Spinat",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 30,
        kcal: 650,
        items: [["bohnen",3],["rigatoni",300],["ruebli",2],["zwiebeln",1],["knoblauch",2],["tomatendose",1],["spinat",200],["grana",0.67]],
        pantry: ["Olivenöl","Gemüsebouillon","Rosmarin","Chili","Salz","Pfeffer"],
        ingredients: [
          "3 Dosen weisse Bohnen",
          "300 g Mezzi Rigatoni",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "1,2 l Gemüsebouillon",
          "200 g Blattspinat, tiefgekühlt",
          "80 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Weisse Bohnen in einem Sieb abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse mit Rosmarin und Chili 5 Minuten andünsten.",
          "Tomaten und die Hälfte der Bohnen dazugeben, mit Gemüsebouillon auffüllen und 10 Minuten köcheln.",
          "Mit dem Stabmixer kurz anpürieren, damit die Suppe sämig wird. Die restlichen Bohnen dazugeben.",
          "Mezzi Rigatoni und Blattspinat in den Topf geben und unter gelegentlichem Rühren 11 bis 12 Minuten garen.",
          "Mit Salz und Pfeffer abschmecken und mit Grana Padano und einem Schuss Olivenöl servieren.",
          "Für die Lunchboxen: Wird über Nacht dick wie ein Eintopf. Mit etwas Wasser aufwärmen."
        ]
      },
      {
        id: "risotto-lauch-erbsen",
        name: "Risotto mit Lauch, Erbsen und Zitrone",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 25,
        kcal: 715,
        items: [["risottoreis",350],["lauch",400],["erbsen",300],["zwiebeln",1],["zitronen",1],["grana",1],["philadelphia",200]],
        pantry: ["Weisswein","Gemüsebouillon","Butter","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "350 g Risottoreis",
          "400 g Lauch",
          "300 g tiefgekühlte Erbsen",
          "1 Zwiebel",
          "1 Zitrone",
          "1 dl Weisswein",
          "1,2 l Gemüsebouillon",
          "120 g Grana Padano gerieben",
          "200 g Philadelphia Balance",
          "2 EL Butter",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel fein hacken, Lauch in feine Ringe schneiden. Gemüsebouillon aufkochen und warm halten.",
          "Olivenöl in einem breiten Topf erhitzen, Zwiebel und Lauch 5 Minuten andünsten.",
          "Risottoreis dazugeben und 2 Minuten unter Rühren glasig werden lassen. Mit Weisswein ablöschen und einkochen lassen.",
          "Nach und nach heisse Bouillon dazugiessen und unter Rühren etwa 18 Minuten köcheln, bis der Reis cremig und bissfest ist.",
          "Nach 12 Minuten die Erbsen gefroren dazugeben.",
          "Topf vom Herd nehmen. Butter, Philadelphia, Grana Padano und abgeriebene Schale der Zitrone unterrühren, 2 Minuten ruhen lassen und mit Zitronensaft und Pfeffer abschmecken.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen – oder kleine Plätzchen formen und in der Pfanne knusprig braten."
        ]
      },
      {
        id: "rind-wok",
        name: "Rindfleisch-Wok mit Gemüse, Ei und Jasminreis",
        tags: ["rind","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 38,
        kcal: 650,
        items: [["rindchinoise",400],["gemuesemix",600],["jasminreis",350],["eier",4],["fruehlingszw",1],["knoblauch",2],["ingwer",20]],
        pantry: ["Sojasauce","Maisstärke","Öl","Salz"],
        ingredients: [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "600 g Schweizer Gemüsemischung, tiefgekühlt",
          "350 g Jasminreis",
          "4 Eier",
          "1 Bund Frühlingszwiebeln",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "4 EL Sojasauce",
          "1 EL Maisstärke",
          "2 EL Öl",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und etwas Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Rindfleisch trocken tupfen, wenn nötig in Streifen schneiden und mit Maisstärke und der Hälfte der Sojasauce mischen.",
          "Knoblauch und Ingwer fein hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Eier verquirlen, in einem Wok oder einer grossen Bratpfanne in wenig Öl stocken lassen, grob zerteilen und herausnehmen.",
          "Restliches Öl stark erhitzen, Rindfleisch 2 Minuten scharf anbraten und herausnehmen.",
          "Gemüsemischung gefroren mit Knoblauch und Ingwer 5 Minuten unter Rühren braten. Fleisch, Eier, restliche Sojasauce und Frühlingszwiebeln untermischen.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Reis und Wok zusammen einpacken und mit einem Spritzer Wasser aufwärmen."
        ],
        note: "Tiefgekühlt einkaufen und bis zum Vortag im Tiefkühler lassen.",
        prep: [{"daysBefore":1,"text":"Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "spaghetti-ragu-linsen",
        name: "Spaghetti mit Rinds-Linsen-Ragù",
        tags: ["italienisch","rind"],
        time: "15 Min. + 30 Min. Köcheln",
        minutes: 45,
        protein: 45,
        kcal: 850,
        items: [["rinderhack",500],["rotelinsen",100],["spaghetti",320],["ruebli",2],["zwiebeln",1],["knoblauch",2],["agnesi",1],["tomatendose",1],["grana",0.33]],
        pantry: ["Olivenöl","Gemüsebouillon","Oregano","Salz","Pfeffer"],
        ingredients: [
          "500 g Rindshackfleisch",
          "100 g rote Linsen",
          "320 g Spaghetti",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "2 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken.",
          "Olivenöl in einem Topf erhitzen und das Rindshackfleisch 5 Minuten krümelig anbraten. Gemüse dazugeben und 4 Minuten mitdünsten.",
          "Rote Linsen kurz abspülen und mit Tomatensauce, Tomaten, Gemüsebouillon und Oregano dazugeben.",
          "Aufkochen und offen bei kleiner Hitze 25 bis 30 Minuten köcheln, bis die Linsen zerfallen. Ab und zu umrühren.",
          "Inzwischen die Spaghetti in Salzwasser al dente kochen und abgiessen.",
          "Ragù mit Salz und Pfeffer abschmecken, mit den Spaghetti mischen und mit Grana Padano bestreuen.",
          "Für die Lunchboxen: Spaghetti und Ragù schon gemischt einpacken, dann bleibt alles saftig."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "kabeljau-livornese",
        name: "Kabeljau alla livornese mit Ofen-Patatli",
        tags: ["italienisch","fisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 35,
        kcal: 640,
        items: [["kabeljau",450],["patatli",1800],["cherry",500],["oliven",100],["bohnen",1],["knoblauch",2],["kraeuter",0.5]],
        pantry: ["Kapern","Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "450 g Kabeljaurückenfilet",
          "1800 g Kartoffeln Patatli",
          "500 g Cherrytomaten",
          "100 g schwarze Oliven",
          "1 Dose weisse Bohnen",
          "2 EL Kapern",
          "2 Knoblauchzehen",
          "½ Topf Peterli",
          "3 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit der Hälfte des Olivenöls und Salz mischen und auf einem Blech 25 Minuten backen.",
          "Inzwischen Knoblauch in Scheiben schneiden, Cherrytomaten halbieren und weisse Bohnen abspülen.",
          "Restliches Öl in einer grossen Bratpfanne erhitzen. Knoblauch und Chili 1 Minute andünsten, Cherrytomaten dazugeben und 5 Minuten köcheln.",
          "Oliven, Kapern und Bohnen unterrühren, salzen und pfeffern.",
          "Kabeljaurückenfilet in Stücke schneiden, leicht salzen und in die Sauce legen. Zugedeckt bei kleiner Hitze 8 bis 10 Minuten gar ziehen lassen.",
          "Mit gehacktem Peterli bestreuen und mit den Ofen-Patatli servieren.",
          "Für die Lunchboxen: Sanft aufwärmen, damit der Fisch saftig bleibt – oder lauwarm essen."
        ],
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "lachs-zitronen-pasta",
        name: "Zitronen-Lachs-Pasta mit Erbsen",
        tags: ["fisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 47,
        kcal: 795,
        items: [["lachs",500],["fusilli",400],["erbsen",400],["philadelphia",200],["zitronen",1],["knoblauch",2],["fruehlingszw",1]],
        pantry: ["Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "500 g Lachsfilet ohne Haut",
          "400 g Fusilli",
          "400 g tiefgekühlte Erbsen",
          "200 g Philadelphia Balance",
          "1 Zitrone",
          "2 Knoblauchzehen",
          "1 Bund Frühlingszwiebeln",
          "1 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Fusilli in reichlich Salzwasser al dente kochen, 4 Minuten vor Ende die Erbsen dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Lachsfilet in Würfel schneiden und salzen. Knoblauch hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Olivenöl in einer grossen Bratpfanne erhitzen, den Lachs 3 Minuten rundum anbraten und herausnehmen.",
          "Knoblauch und Frühlingszwiebeln 1 Minute andünsten. Philadelphia, abgeriebene Schale und Saft der Zitrone und etwas Kochwasser einrühren.",
          "Pasta und Erbsen in die Sauce geben und gut mischen. Den Lachs vorsichtig unterheben.",
          "Mit Pfeffer abschmecken und sofort servieren.",
          "Für die Lunchboxen: Schmeckt auch kalt als Pastasalat. Zum Aufwärmen einen Schluck Wasser dazugeben."
        ],
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "kuerbis-tofu-curry",
        name: "Kürbis-Tofu-Curry mit Kokosmilch und Jasminreis",
        tags: ["vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 26,
        kcal: 820,
        items: [["kuerbis",800],["tofu",400],["kokosmilch",1],["kichererbsen",1],["spinat",300],["zwiebeln",1],["knoblauch",2],["ingwer",20],["jasminreis",300]],
        pantry: ["rote Currypaste","Öl","Sojasauce","Salz"],
        ingredients: [
          "800 g Butternut-Kürbis",
          "400 g Tofu nature",
          "1 Dose Kokosmilch (400 ml)",
          "1 Dose Kichererbsen",
          "300 g Blattspinat, tiefgekühlt",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "300 g Jasminreis",
          "2 EL rote Currypaste",
          "2 EL Öl",
          "2 EL Sojasauce",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Butternut-Kürbis schälen und in 2 cm grosse Würfel schneiden. Zwiebel, Knoblauch und Ingwer fein hacken.",
          "Tofu trocken tupfen, würfeln und in einer Bratpfanne in einem Teil des Öls 6 Minuten goldbraun braten. Mit Sojasauce ablöschen und beiseitestellen.",
          "Restliches Öl in einem Topf erhitzen. Zwiebel, Knoblauch, Ingwer und Currypaste 3 Minuten andünsten.",
          "Kürbis, Kokosmilch und einen Becher Wasser dazugeben und zugedeckt 15 Minuten köcheln, bis der Kürbis weich ist.",
          "Abgespülte Kichererbsen, Blattspinat und Tofu dazugeben und 5 Minuten weiterköcheln. Mit Salz abschmecken.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Das Curry schmeckt am nächsten Tag noch besser. Reis dazu einpacken und alles zusammen aufwärmen."
        ]
      },
      {
        id: "tofu-teriyaki-bowl",
        name: "Knusprige Tofu-Teriyaki-Bowl mit Broccoli",
        tags: ["vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 33,
        kcal: 700,
        items: [["tofu",800],["broccoli",500],["jasminreis",300],["fruehlingszw",1],["ruebli",2],["knoblauch",2],["ingwer",20]],
        pantry: ["Sojasauce","Honig","Maisstärke","Öl","Sesam","Salz"],
        ingredients: [
          "800 g Tofu nature",
          "500 g Broccoli",
          "300 g Jasminreis",
          "1 Bund Frühlingszwiebeln",
          "2 Rüebli",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "5 EL Sojasauce",
          "2 EL Honig",
          "1 EL Maisstärke",
          "3 EL Öl",
          "1 EL Sesam",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Tofu trocken tupfen, in Würfel schneiden und mit Maisstärke bestäuben.",
          "Für die Sauce Sojasauce, Honig, fein gehackten Knoblauch, geriebenen Ingwer und einen Schluck Wasser verrühren.",
          "Öl in einer grossen Bratpfanne erhitzen und den Tofu 8 Minuten rundum knusprig braten.",
          "Broccoli in Röschen teilen und Rüebli in Scheiben schneiden. In wenig Salzwasser 4 Minuten garen und abgiessen.",
          "Sauce zum Tofu giessen und 1 Minute einkochen, bis sie glänzt. Frühlingszwiebeln in Ringe schneiden.",
          "Reis, Gemüse und Tofu in Schalen anrichten und mit Frühlingszwiebeln und Sesam bestreuen.",
          "Für die Lunchboxen: Schmeckt aufgewärmt und auch kalt. Sauce gut mit dem Reis mischen, damit nichts trocken wird."
        ]
      },
      {
        id: "linsen-dal",
        name: "Rote-Linsen-Dal mit Spinat, Joghurt und Jasminreis",
        tags: ["vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 35,
        kcal: 795,
        items: [["rotelinsen",400],["spinat",400],["tomatendose",1],["kokosmilch",0.5],["zwiebeln",1],["knoblauch",3],["ingwer",20],["jasminreis",250],["joghurt",250]],
        pantry: ["Öl","Currypulver","Kreuzkümmel","Salz"],
        ingredients: [
          "400 g rote Linsen",
          "400 g Blattspinat, tiefgekühlt",
          "1 Dose gehackte Tomaten (400 g)",
          "½ Dose Kokosmilch (200 ml)",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "20 g Ingwer",
          "250 g Jasminreis",
          "250 g Joghurt nature",
          "2 EL Öl",
          "2 TL Currypulver",
          "1 TL Kreuzkümmel",
          "Salz"
        ],
        steps: [
          "Zwiebel, Knoblauch und Ingwer fein hacken. Rote Linsen in einem Sieb abspülen.",
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Öl in einem Topf erhitzen. Zwiebel 4 Minuten andünsten, dann Knoblauch, Ingwer, Currypulver und Kreuzkümmel 1 Minute mitrösten.",
          "Linsen, Tomaten, Kokosmilch und so viel Wasser dazugeben, dass alles gut bedeckt ist. Aufkochen und 15 Minuten köcheln, bis die Linsen zerfallen.",
          "Blattspinat dazugeben und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Dal mit Jasminreis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Dal dickt ein. Mit einem Schluck Wasser aufwärmen, den Joghurt separat mitnehmen."
        ],
        note: "Die übrige halbe Dose Kokosmilch passt ins Kürbis-Curry oder lässt sich einfrieren."
      },
      {
        id: "ofenkuerbis-kichererbsen",
        name: "Ofen-Kürbis mit Kichererbsen, Feta und Joghurt-Dip",
        tags: ["vegetarisch"],
        time: "10 Min. + 35 Min. Ofen",
        minutes: 45,
        protein: 30,
        kcal: 825,
        items: [["kuerbis",800],["ruebli",4],["zwiebeln",2],["kichererbsen",2],["feta",200],["joghurt",250],["knoblauch",1],["walnuss",60],["zitronen",1],["couscous",200]],
        pantry: ["Olivenöl","Kreuzkümmel","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "800 g Butternut-Kürbis",
          "4 Rüebli",
          "2 Zwiebeln",
          "2 Dosen Kichererbsen",
          "200 g Feta",
          "250 g Joghurt nature",
          "1 Knoblauchzehe",
          "60 g Walnüsse",
          "1 Zitrone",
          "200 g Couscous",
          "3 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Butternut-Kürbis schälen und würfeln, Rüebli in Stängel und Zwiebeln in Schnitze schneiden.",
          "Kichererbsen abspülen, gut abtropfen lassen und mit dem Gemüse, Olivenöl, Kreuzkümmel, Paprikapulver und Salz mischen.",
          "Auf einem Blech mit Backpapier verteilen und 30 bis 35 Minuten backen, nach der Hälfte wenden.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Joghurt mit gepresstem Knoblauch, etwas Saft der Zitrone und Salz verrühren.",
          "Walnüsse grob hacken. Ofengemüse auf dem Couscous anrichten, Feta darüberbröseln und mit Walnüssen und Joghurt-Dip servieren.",
          "Für die Lunchboxen: Schmeckt kalt als Salat. Den Dip separat einpacken."
        ]
      },
      {
        id: "polenta-pilze-ei",
        name: "Cremige Polenta mit Pilzragout und Spiegelei",
        tags: ["italienisch","vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 32,
        kcal: 680,
        items: [["polenta",250],["champignons",500],["eier",8],["zwiebeln",1],["knoblauch",2],["philadelphia",200],["grana",0.67],["kraeuter",0.5]],
        pantry: ["Weisswein","Gemüsebouillon","Butter","Olivenöl","Thymian","Salz","Pfeffer"],
        ingredients: [
          "250 g Polenta",
          "500 g Champignons",
          "8 Eier",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 dl Weisswein",
          "1 l Gemüsebouillon",
          "200 g Philadelphia Balance",
          "80 g Grana Padano gerieben",
          "2 EL Butter",
          "2 EL Olivenöl",
          "½ Topf Peterli",
          "Thymian, Salz, Pfeffer"
        ],
        steps: [
          "Gemüsebouillon in einem Topf aufkochen. Polenta unter Rühren einrieseln lassen und bei kleiner Hitze 10 bis 15 Minuten quellen lassen, öfter umrühren.",
          "Champignons in Scheiben schneiden, Zwiebel und Knoblauch fein hacken.",
          "Olivenöl in einer grossen Bratpfanne erhitzen und die Champignons 6 Minuten kräftig anbraten. Zwiebel, Knoblauch und Thymian 2 Minuten mitbraten.",
          "Mit Weisswein ablöschen, Philadelphia einrühren und 3 Minuten sämig köcheln. Salzen und pfeffern.",
          "Butter und Grana Padano unter die Polenta rühren.",
          "Eier in einer zweiten Pfanne als Spiegeleier braten.",
          "Polenta mit Pilzragout und Spiegelei anrichten und mit gehacktem Peterli bestreuen.",
          "Für die Lunchboxen: Eier für die Boxen hart kochen statt braten. Polenta mit einem Schluck Wasser aufwärmen."
        ],
        note: "Champignons: früh in der Woche kochen."
      },
      {
        id: "gnocchi-sorrentina",
        name: "Gnocchi alla sorrentina aus dem Ofen",
        tags: ["italienisch","vegetarisch"],
        time: "10 Min. + 20 Min. Ofen",
        minutes: 30,
        protein: 28,
        kcal: 770,
        items: [["gnocchi",1000],["agnesi",2],["mozzarella",2],["zucchetti",500],["grana",0.33]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "1000 g Gnocchi",
          "2 Gläser Tomatensauce (800 g)",
          "2 Mozzarella (300 g)",
          "500 g Zucchetti",
          "40 g Grana Padano gerieben",
          "1 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Zucchetti in kleine Würfel schneiden und in einer Bratpfanne in Olivenöl 4 Minuten anbraten.",
          "Tomatensauce dazugeben, mit Oregano und Pfeffer würzen und kurz aufkochen.",
          "Gnocchi in Salzwasser 2 Minuten vorkochen, bis sie aufsteigen, abtropfen lassen und mit der Sauce mischen.",
          "Alles in eine grosse Gratinform geben. Mozzarella in Stücke zupfen und mit Grana Padano darüber verteilen.",
          "In der Ofenmitte 15 bis 20 Minuten backen, bis der Käse goldbraun ist.",
          "Kurz ruhen lassen und servieren.",
          "Für die Lunchboxen: Direkt in der Box aufwärmen – der Käse wird wieder schön weich."
        ]
      },
      {
        id: "gemuese-lasagne",
        name: "Gemüselasagne mit Linsen-Bolognese und Ricottacreme",
        tags: ["italienisch","vegetarisch"],
        time: "40 Min. + 40 Min. Ofen",
        minutes: 80,
        protein: 46,
        kcal: 835,
        items: [["lasagne",250],["rotelinsen",200],["ruebli",2],["zucchetti",500],["zwiebeln",1],["knoblauch",2],["agnesi",1],["tomatendose",1],["ricotta",250],["magerquark",250],["mozzarella",1],["grana",0.33]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "250 g Lasagneblätter",
          "200 g rote Linsen",
          "2 Rüebli",
          "500 g Zucchetti",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "250 g Ricotta",
          "250 g Magerquark",
          "1 Mozzarella (150 g)",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Knoblauch und Rüebli fein hacken, Zucchetti in kleine Würfel schneiden. Rote Linsen abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse 6 Minuten andünsten. Linsen, Tomatensauce, Tomaten, Oregano und ein Glas Wasser dazugeben und 15 Minuten köcheln. Salzen und pfeffern.",
          "Ricotta mit Magerquark, der Hälfte des Grana Padano, Salz und Pfeffer glatt rühren. Ist die Creme zu dick, etwas Wasser beigeben.",
          "Ofen auf 200 °C vorheizen. In einer Gratinform abwechselnd Linsen-Bolognese, Lasagneblätter und Ricottacreme schichten und mit Bolognese abschliessen.",
          "Mozzarella zerzupfen und zusammen mit dem restlichen Grana Padano darauf verteilen.",
          "Mit Alufolie zugedeckt 25 Minuten backen, dann offen weitere 15 Minuten, bis die Oberfläche goldbraun ist.",
          "Vor dem Anschneiden 10 Minuten ruhen lassen.",
          "Für die Lunchboxen: Lasagne lässt sich gut portionieren und schmeckt aufgewärmt sogar noch besser."
        ]
      },
      {
        id: "poulet-reispfanne",
        name: "Poulet-Reispfanne mit Pimientos de Padrón und Erbsen",
        tags: ["poulet"],
        time: "40 Min.",
        minutes: 40,
        protein: 39,
        kcal: 710,
        items: [["pouletschenkel",600],["risottoreis",300],["padron",200],["erbsen",300],["peperoni",1],["zwiebeln",1],["knoblauch",2],["tomatendose",1],["zitronen",1]],
        pantry: ["Hühnerbouillon","geräuchertes Paprikapulver","Safran oder Kurkuma","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "600 g Poulet-Oberschenkel",
          "300 g Risottoreis",
          "200 g Pimientos de Padrón",
          "300 g tiefgekühlte Erbsen",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "8 dl Hühnerbouillon",
          "1 Zitrone",
          "2 TL geräuchertes Paprikapulver",
          "1 Prise Safran oder Kurkuma",
          "3 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Poulet-Oberschenkel in mundgerechte Stücke schneiden (Knochen und Haut wenn nötig entfernen), salzen und mit der Hälfte des Paprikapulvers würzen.",
          "Zwiebel und Knoblauch hacken, Peperoni in Streifen schneiden.",
          "Olivenöl in einer grossen, weiten Pfanne erhitzen und das Poulet 6 Minuten goldbraun anbraten. Zwiebel, Knoblauch und Peperoni 3 Minuten mitbraten.",
          "Risottoreis, restliches Paprikapulver und Safran einrühren, Tomaten und heisse Hühnerbouillon dazugiessen.",
          "Ohne Rühren bei kleiner Hitze 18 Minuten köcheln. Nach 10 Minuten die Erbsen darüberstreuen.",
          "Pimientos de Padrón in einer kleinen Pfanne in wenig Öl 4 Minuten braten, bis sie Blasen werfen, und mit grobem Salz bestreuen.",
          "Reispfanne mit den Pimientos und Schnitzen der Zitrone servieren.",
          "Für die Lunchboxen: Mit einem Spritzer Wasser aufwärmen. Schmeckt auch lauwarm."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "kichererbsen-wraps",
        name: "Knusprige Kichererbsen-Wraps mit Kräuter-Quark",
        tags: ["vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 32,
        kcal: 690,
        items: [["wraps",8],["kichererbsen",2],["magerquark",250],["cottage",200],["cherry",250],["ruebli",2],["kraeuter",0.5],["zitronen",1]],
        pantry: ["Olivenöl","Paprikapulver","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "8 Weizentortillas",
          "2 Dosen Kichererbsen",
          "250 g Magerquark",
          "200 g Cottage Cheese",
          "250 g Cherrytomaten",
          "2 Rüebli",
          "½ Topf Peterli",
          "1 Zitrone",
          "2 EL Olivenöl",
          "1 TL Paprikapulver",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Kichererbsen abspülen und gut trocken tupfen.",
          "Olivenöl in einer Bratpfanne erhitzen und die Kichererbsen mit Paprikapulver, Kreuzkümmel und Salz 8 Minuten knusprig braten.",
          "Magerquark mit Cottage Cheese, gehacktem Peterli, abgeriebener Schale und etwas Saft der Zitrone, Salz und Pfeffer verrühren.",
          "Rüebli grob raffeln, Cherrytomaten vierteln.",
          "Weizentortillas in einer trockenen Pfanne kurz erwärmen.",
          "Tortillas mit dem Kräuter-Quark bestreichen, Kichererbsen, Rüebli und Cherrytomaten darauf verteilen und einrollen.",
          "Für die Lunchboxen: Füllung und Tortillas getrennt einpacken und erst vor dem Essen rollen, dann bleibt alles knusprig."
        ]
      },
      {
        id: "spaghetti-broccoli-bohnen",
        name: "Spaghetti mit Broccoli, weissen Bohnen und Zitronenbröseln",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 30,
        kcal: 720,
        items: [["spaghetti",400],["broccoli",800],["bohnen",1],["knoblauch",3],["zitronen",1],["grana",0.67]],
        pantry: ["Paniermehl","Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "400 g Spaghetti",
          "800 g Broccoli",
          "1 Dose weisse Bohnen",
          "3 Knoblauchzehen",
          "1 Zitrone",
          "80 g Grana Padano gerieben",
          "4 EL Paniermehl",
          "4 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Broccoli in kleine Röschen teilen, den Strunk schälen und würfeln.",
          "Spaghetti in reichlich Salzwasser kochen, 4 Minuten vor Ende den Broccoli dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Paniermehl in einer Pfanne in etwas Olivenöl goldbraun rösten, mit abgeriebener Schale der Zitrone mischen und herausnehmen.",
          "Restliches Öl erhitzen. Knoblauch in Scheiben und Chili 1 Minute andünsten, abgespülte weisse Bohnen 2 Minuten mitbraten.",
          "Spaghetti, Broccoli und etwas Kochwasser dazugeben, gut schwenken und einen Teil des Broccolis zerdrücken, damit eine Sauce entsteht.",
          "Mit Grana Padano, Saft der Zitrone und Pfeffer abschmecken und mit den Bröseln bestreuen.",
          "Für die Lunchboxen: Brösel separat einpacken. Die Pasta mit einem Schluck Wasser aufwärmen."
        ]
      },
      {
        id: "rind-stroganoff",
        name: "Rinds-Stroganoff mit Champignons und Fusilli",
        tags: ["rind","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 43,
        kcal: 660,
        items: [["rindchinoise",400],["champignons",500],["zwiebeln",1],["fusilli",400],["philadelphia",200],["kraeuter",0.5]],
        pantry: ["Gemüsebouillon","Paprikapulver","Senf","Öl","Salz","Pfeffer"],
        ingredients: [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "500 g Champignons",
          "1 Zwiebel",
          "400 g Fusilli",
          "200 g Philadelphia Balance",
          "2 dl Gemüsebouillon",
          "1 EL Paprikapulver",
          "1 EL Senf",
          "½ Topf Peterli",
          "2 EL Öl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Fusilli in reichlich Salzwasser al dente kochen und abgiessen.",
          "Rindfleisch in feine Streifen schneiden, Champignons in Scheiben und Zwiebel in feine Streifen.",
          "Öl in einer grossen Bratpfanne stark erhitzen, Rindfleisch portionsweise 1 bis 2 Minuten scharf anbraten, salzen und herausnehmen.",
          "Champignons und Zwiebel in der gleichen Pfanne 6 Minuten braten, dann Paprikapulver kurz mitrösten.",
          "Gemüsebouillon, Senf und Philadelphia einrühren und 3 Minuten köcheln lassen.",
          "Fleisch nur kurz in der Sauce erwärmen, mit Salz und Pfeffer abschmecken und mit Fusilli und gehacktem Peterli servieren.",
          "Für die Lunchboxen: Fusilli und Stroganoff gemischt einpacken und mit einem Schluck Wasser aufwärmen."
        ],
        note: "Tiefgekühlt einkaufen. Champignons möglichst früh in der Woche verwenden.",
        prep: [{"daysBefore":1,"text":"Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "ofen-frittata",
        name: "Ofen-Frittata mit Kartoffeln, Zucchetti und Ricotta",
        tags: ["italienisch","vegetarisch"],
        time: "15 Min. + 25 Min. Ofen",
        minutes: 40,
        protein: 40,
        kcal: 730,
        items: [["eier",10],["kartoffeln",800],["zucchetti",500],["zwiebeln",1],["ricotta",250],["grana",0.67],["brot",0.5]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "10 Eier",
          "800 g Kartoffeln",
          "500 g Zucchetti",
          "1 Zwiebel",
          "250 g Ricotta",
          "80 g Grana Padano gerieben",
          "½ Ruchbrot",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Kartoffeln schälen, in dünne Scheiben schneiden und in Salzwasser 6 Minuten vorkochen, abgiessen.",
          "Zucchetti grob raffeln, leicht salzen und nach 5 Minuten gut ausdrücken. Zwiebel in feine Streifen schneiden.",
          "Olivenöl in einer ofenfesten Bratpfanne erhitzen und Zwiebel und Kartoffeln 5 Minuten anbraten. Ohne ofenfeste Pfanne alles danach in eine Gratinform geben.",
          "Eier mit Ricotta, Grana Padano, Oregano, Salz und Pfeffer verquirlen und die Zucchetti untermischen.",
          "Eiermasse über die Kartoffeln giessen und 2 Minuten auf dem Herd stocken lassen.",
          "Im Ofen 20 bis 25 Minuten backen, bis die Frittata fest und goldbraun ist. Mit Ruchbrot servieren.",
          "Für die Lunchboxen: Kalt in Stücke schneiden – ideal als Sandwich mit Ruchbrot."
        ]
      },
      {
        id: "polpette-al-sugo",
        name: "Polpette al sugo mit Kartoffelstock und Broccoli",
        tags: ["italienisch","rind"],
        time: "30 Min. + 30 Min. Köcheln",
        minutes: 60,
        protein: 43,
        kcal: 835,
        items: [["rinderhack",500],["eier",1],["grana",0.33],["agnesi",2],["zwiebeln",1],["knoblauch",1],["kartoffeln",1000],["broccoli",500],["kraeuter",0.5]],
        pantry: ["Paniermehl","Milch","Butter","Olivenöl","Muskat","Salz","Pfeffer"],
        ingredients: [
          "500 g Rindshackfleisch",
          "1 Ei",
          "4 EL Paniermehl",
          "40 g Grana Padano gerieben",
          "2 Gläser Tomatensauce (800 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "1000 g Kartoffeln",
          "2 dl Milch",
          "1 EL Butter",
          "500 g Broccoli",
          "½ Topf Peterli",
          "2 EL Olivenöl",
          "Muskat, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel und Knoblauch fein hacken. Die Hälfte davon mit Rindshackfleisch, Ei, Paniermehl, Grana Padano, gehacktem Peterli, Salz und Pfeffer gut vermengen.",
          "Mit nassen Händen walnussgrosse Polpette formen.",
          "Olivenöl in einem weiten Topf erhitzen und die Polpette rundum 6 Minuten anbraten, dann herausnehmen.",
          "Restliche Zwiebel und Knoblauch im Topf 2 Minuten andünsten, Tomatensauce und einen Schluck Wasser dazugeben. Polpette hineinlegen und zugedeckt 25 Minuten sanft köcheln.",
          "Inzwischen Kartoffeln schälen, in Stücke schneiden und in Salzwasser 20 Minuten weich kochen.",
          "Kartoffeln abgiessen und mit Milch und Butter zu Stock stampfen, mit Muskat und Salz würzen.",
          "Broccoli in Röschen teilen, 5 Minuten in Salzwasser garen und alles zusammen servieren.",
          "Für die Lunchboxen: Polpette mit Sauce auf den Kartoffelstock geben und zusammen aufwärmen."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "minestrone",
        name: "Minestrone mit weissen Bohnen und Penne",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 25,
        kcal: 590,
        items: [["weisskabis",400],["karotten",2],["lauch47",200],["zwiebeln",1],["knoblauch",2],["tomaten",2],["bohnen",2],["penne",200],["gruyere",1],["peterli",0.5]],
        pantry: ["Gemüsebouillon","Olivenöl","Pfeffer"],
        ingredients: [
          "400 g Weisskabis",
          "2 Karotten",
          "200 g Lauch",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "2 Dosen gehackte Tomaten (460 g)",
          "2 Dosen weisse Bohnen",
          "200 g Penne",
          "1,5 l Gemüsebouillon",
          "2 EL Olivenöl",
          "130 g Gruyère Reibkäse",
          "Peterli, Pfeffer"
        ],
        steps: [
          "Zwiebel und Knoblauch hacken. Karotten in kleine Würfel, Lauch in Ringe und Kabis in Streifen schneiden.",
          "Öl in einem grossen Topf erhitzen. Zwiebel, Knoblauch, Karotten und Lauch 5 Minuten andünsten.",
          "Kabis, Tomaten und Bouillon dazugeben, aufkochen und zugedeckt 10 Minuten köcheln.",
          "Bohnen in einem Sieb abspülen. Zusammen mit den Penne in die Suppe geben.",
          "Weitere 10 bis 12 Minuten köcheln, bis die Penne gar sind. Ab und zu umrühren, damit nichts ansetzt.",
          "Mit Pfeffer abschmecken. Mit Gruyère und gehacktem Peterli servieren.",
          "Für die Lunchboxen: Die Suppe dickt über Nacht ein. Beim Aufwärmen einen Schluck Wasser dazugeben."
        ]
      },
      {
        id: "penne-aubergine",
        name: "Penne mit Auberginen-Tomaten-Sauce",
        tags: ["italienisch","vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 26,
        kcal: 730,
        items: [["penne",500],["aubergine",2],["tomaten",3],["zwiebeln",1],["knoblauch",2],["gruyere",1]],
        pantry: ["Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "500 g Penne",
          "2 Auberginen",
          "3 Dosen gehackte Tomaten (690 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "3 EL Olivenöl",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        steps: [
          "Auberginen in 2-cm-Würfel schneiden, Zwiebel und Knoblauch hacken.",
          "Öl in einer grossen Pfanne erhitzen, Auberginen mit ½ TL Salz 8 Minuten braten, bis sie weich und leicht braun sind.",
          "Zwiebel und Knoblauch 2 Minuten mitbraten.",
          "Tomaten dazugeben und 15 Minuten offen köcheln lassen.",
          "Gleichzeitig Penne in reichlich Salzwasser nach Packungsangabe kochen. Vor dem Abgiessen eine Tasse Kochwasser aufheben.",
          "Penne mit der Sauce mischen, bei Bedarf etwas Kochwasser dazugeben. Mit Pfeffer abschmecken.",
          "Mit Gruyère bestreuen."
        ]
      },
      {
        id: "linsen-bolognese",
        name: "Linsen-Bolognese mit Penne",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 38,
        kcal: 875,
        items: [["linsen",250],["tomaten",3],["karotten",2],["zwiebeln",1],["knoblauch",2],["penne",500],["gruyere",1]],
        pantry: ["Olivenöl","Gemüsebouillon","Oregano","Salz","Pfeffer"],
        ingredients: [
          "250 g rote Linsen",
          "3 Dosen gehackte Tomaten (690 g)",
          "2 Karotten",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "500 ml Gemüsebouillon",
          "500 g Penne",
          "2 EL Olivenöl",
          "1 TL Oregano",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Knoblauch und Karotten fein hacken.",
          "Olivenöl in einem Topf erhitzen, Gemüse 5 Minuten andünsten.",
          "Linsen in einem Sieb abspülen. Mit Tomaten, Bouillon und Oregano dazugeben.",
          "Aufkochen und 20 Minuten köcheln, bis die Linsen weich sind. Ab und zu umrühren.",
          "Gleichzeitig Penne in Salzwasser nach Packungsangabe kochen und abgiessen.",
          "Sauce mit Salz und Pfeffer abschmecken, mit den Penne mischen.",
          "Mit Gruyère bestreuen. Die Sauce lässt sich gut einfrieren."
        ]
      },
      {
        id: "pasta-ceci",
        name: "Pasta e ceci (Penne mit Kichererbsen)",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 30,
        kcal: 770,
        items: [["penne",400],["kichererbsen",2],["tomaten",2],["zwiebeln",1],["knoblauch",2],["karotten",1],["gruyere",1]],
        pantry: ["Gemüsebouillon","Olivenöl","Rosmarin, getrocknet","Salz","Pfeffer"],
        ingredients: [
          "400 g Penne",
          "2 Dosen Kichererbsen",
          "2 Dosen gehackte Tomaten (460 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Karotte",
          "800 ml Gemüsebouillon",
          "3 EL Olivenöl",
          "1 TL Rosmarin",
          "130 g Gruyère Reibkäse",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Knoblauch und Karotte fein hacken.",
          "2 EL Olivenöl in einem grossen Topf erhitzen. Gemüse mit dem Rosmarin 5 Minuten andünsten.",
          "Kichererbsen abspülen. Mit Tomaten und Bouillon in den Topf geben und aufkochen.",
          "Eine Kelle Kichererbsen herausnehmen, mit der Gabel zerdrücken und zurückgeben. So wird es sämig.",
          "Penne roh dazugeben und 12 Minuten köcheln, dabei oft umrühren. Wird es zu dick, etwas Wasser nachgiessen.",
          "Mit Salz und Pfeffer abschmecken. Mit Gruyère und einem Schuss Olivenöl servieren.",
          "Für die Lunchboxen: Dickt ein, beim Aufwärmen etwas Wasser dazugeben."
        ]
      },
      {
        id: "shakshuka",
        name: "Shakshuka mit Kichererbsen und Brot",
        tags: ["vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 30,
        kcal: 740,
        items: [["eier47",8],["kichererbsen",2],["tomaten",3],["zwiebeln",1],["knoblauch",2],["peterli",0.5],["brot",1]],
        pantry: ["Olivenöl","Paprikapulver","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "8 Eier",
          "2 Dosen Kichererbsen",
          "3 Dosen gehackte Tomaten (690 g)",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "2 EL Olivenöl",
          "1 TL Paprikapulver",
          "½ TL Kreuzkümmel",
          "Peterli",
          "1 Ruchbrot",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel und Knoblauch hacken.",
          "Olivenöl in einer grossen Bratpfanne erhitzen. Zwiebel 4 Minuten andünsten, dann Knoblauch, Paprika und Kreuzkümmel 1 Minute mitrösten.",
          "Tomaten und abgespülte Kichererbsen dazugeben, salzen und 10 Minuten offen köcheln, bis die Sauce eindickt.",
          "Mit einem Löffel 8 Mulden in die Sauce drücken und in jede ein Ei schlagen.",
          "Deckel drauflegen und bei kleiner Hitze 6 bis 8 Minuten garen, bis das Eiweiss fest ist.",
          "Mit gehacktem Peterli bestreuen und mit Brot servieren.",
          "Für die Lunchboxen: Die Eier etwas länger garen, bis auch das Eigelb fest ist. Schmeckt aufgewärmt oder kalt mit Brot."
        ]
      },
      {
        id: "reisnudeln",
        name: "Reisnudel-Pfanne mit Tofu, Weisskabis und Ei",
        tags: ["vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 25,
        kcal: 625,
        items: [["reisnudeln",300],["tofu",400],["weisskabis",500],["karotten",2],["fruehlingszw",0.6],["eier47",4],["knoblauch",2],["ingwer",30],["zitronen47",0.5]],
        pantry: ["Sojasauce","Öl"],
        ingredients: [
          "300 g Reisnudeln",
          "400 g Tofu nature",
          "500 g Weisskabis",
          "2 Karotten",
          "3 Frühlingszwiebeln",
          "4 Eier",
          "2 Knoblauchzehen",
          "1 daumengrosses Stück Ingwer",
          "5 EL Sojasauce",
          "3 EL Öl",
          "½ Zitrone"
        ],
        steps: [
          "Reisnudeln nach Packungsangabe in heissem Wasser einweichen, abgiessen.",
          "Tofu mit Küchenpapier trockendrücken und in 2-cm-Würfel schneiden. Weisskabis in feine Streifen, Karotten in dünne Stifte, Frühlingszwiebeln in Ringe schneiden. Knoblauch und Ingwer fein hacken.",
          "2 EL Öl in einer grossen Pfanne stark erhitzen. Tofu 5 bis 6 Minuten rundum goldbraun braten, mit 1 EL Sojasauce ablöschen und auf einen Teller geben.",
          "Restliches Öl in die Pfanne geben. Kabis und Karotten 5 Minuten unter Rühren braten, dann Knoblauch und Ingwer 1 Minute mitbraten.",
          "Gemüse an den Rand schieben, Eier in die Mitte schlagen und zu Rührei verrühren.",
          "Nudeln, Tofu und restliche Sojasauce dazugeben, alles 2 Minuten mischen.",
          "Mit Zitronensaft abschmecken und Frühlingszwiebeln darüberstreuen."
        ]
      },
      {
        id: "lachs-walnuss-orange",
        name: "Ofenlachs mit Walnusskruste, Orangen-Dressing und Couscous",
        tags: ["fisch"],
        time: "15 Min. + 20 Min. Ofen",
        minutes: 35,
        protein: 41,
        kcal: 810,
        items: [["lachs",500],["orangen",2],["zitronen",1],["walnuss",60],["grana",0.33],["couscous",250],["broccoli",500]],
        pantry: ["Butter","Honig","Gemüsebouillon","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "500 g Lachsfilet ohne Haut",
          "2 Orangen",
          "1 Zitrone",
          "60 g Walnüsse",
          "40 g Grana Padano gerieben",
          "1 EL weiche Butter",
          "1 EL Honig",
          "250 g Couscous",
          "2,5 dl Gemüsebouillon",
          "500 g Broccoli",
          "3 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Walnüsse grob hacken und mit Grana Padano, Butter und einer Prise Salz zwischen den Fingern zu Streuseln verreiben.",
          "Lachsfilet in gleich grosse Stücke schneiden, auf ein Blech mit Backpapier legen, mit Honig bestreichen, salzen und die Streusel darauf verteilen.",
          "Broccoli in Röschen teilen, mit einem Teil des Olivenöls und Salz mischen und neben den Lachs legen. Alles 18 bis 20 Minuten in der Ofenmitte backen.",
          "Couscous in eine Schüssel geben, mit kochender Gemüsebouillon übergiessen, zudecken und 5 Minuten quellen lassen. Mit einer Gabel auflockern.",
          "Von einer der Orangen etwas Schale abreiben. Orangen schälen, in Stücke schneiden und den Saft auffangen.",
          "Orangensaft mit Saft der Zitrone, restlichem Öl, Salz und Pfeffer verrühren und die Orangenstücke dazugeben.",
          "Couscous mit Broccoli und Lachs anrichten und das Dressing darüberträufeln.",
          "Für die Lunchboxen: Der Lachs schmeckt auch kalt. Das Dressing in ein kleines Glas füllen und erst vor dem Essen darübergeben."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/28868/salmon-fillet-with-orange-dressing"},
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "senf-poulet-blech",
        name: "Senf-Honig-Poulet vom Blech mit Patatli, Äpfeln und Rüebli",
        tags: ["poulet"],
        time: "20 Min. + 45 Min. Ofen",
        minutes: 65,
        protein: 50,
        kcal: 830,
        items: [["pouletschenkel",1000],["patatli",1000],["aepfel",2],["zwiebeln",2],["knoblauch",2],["ruebli",4],["joghurt",250]],
        pantry: ["grober Senf","Honig","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "1000 g Poulet-Oberschenkel",
          "1000 g Kartoffeln Patatli",
          "2 Äpfel",
          "2 Zwiebeln",
          "4 Rüebli",
          "2 Knoblauchzehen",
          "4 EL grober Senf",
          "2 EL Honig",
          "2 EL Olivenöl",
          "250 g Joghurt nature",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, Rüebli in Stängel, Äpfel in Schnitze und Zwiebeln in Streifen schneiden.",
          "Gemüse und Äpfel mit der Hälfte von Olivenöl und Senf mischen, salzen und auf einem Blech mit Backpapier verteilen.",
          "Knoblauch pressen und mit Honig, dem restlichen Senf und Öl verrühren. Poulet-Oberschenkel damit einstreichen, salzen und auf das Gemüse legen.",
          "Im unteren Teil des Ofens 40 bis 45 Minuten backen, bis das Poulet goldbraun und die Patatli weich sind.",
          "Joghurt mit Salz, Pfeffer und einem Löffel Senf zu einem Dip verrühren.",
          "Poulet mit dem Ofengemüse und dem Dip servieren.",
          "Für die Lunchboxen: Fleisch in Stücke schneiden und mit dem Gemüse einpacken. Schmeckt aufgewärmt oder kalt mit dem Dip."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/14650/chicken-thighs-with-mustard-sauce"},
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "suesskartoffel-chili",
        name: "Süsskartoffel-Chili sin Carne mit Reis und Joghurt",
        tags: ["vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 20,
        kcal: 680,
        items: [["suesskartoffeln",800],["kidney",2],["tomatendose",2],["peperoni",1],["zwiebeln",1],["knoblauch",2],["joghurt",250],["jasminreis",250]],
        pantry: ["Olivenöl","Kreuzkümmel","Paprikapulver","Chilipulver","Salz"],
        ingredients: [
          "800 g Süsskartoffeln",
          "2 Dosen Kidneybohnen",
          "2 Dosen gehackte Tomaten (800 g)",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "250 g Joghurt nature",
          "250 g Jasminreis",
          "2 EL Olivenöl",
          "2 TL Kreuzkümmel",
          "2 TL Paprikapulver",
          "1 TL Chilipulver",
          "Salz"
        ],
        steps: [
          "Zwiebel und Knoblauch hacken, Peperoni würfeln. Süsskartoffeln schälen und in 1,5 cm grosse Würfel schneiden.",
          "Olivenöl in einem Topf erhitzen. Zwiebel, Knoblauch und Peperoni 5 Minuten andünsten, dann Kreuzkümmel, Paprikapulver und Chilipulver 1 Minute mitrösten.",
          "Süsskartoffeln, Tomaten und einen Becher Wasser dazugeben. Zugedeckt 20 Minuten köcheln.",
          "Inzwischen Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Kidneybohnen abspülen, unter das Chili mischen und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Chili mit Reis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Chili wird über Nacht noch würziger. Joghurt separat einpacken."
        ]
      },
      {
        id: "gefuellte-peperoni",
        name: "Gefüllte Peperoni mit Couscous, Kichererbsen und Feta",
        tags: ["vegetarisch"],
        time: "20 Min. + 35 Min. Ofen",
        minutes: 55,
        protein: 32,
        kcal: 740,
        items: [["peperoni",4],["couscous",200],["kichererbsen",1],["feta",400],["sugo",1],["zwiebeln",1],["knoblauch",1],["kraeuter",0.5],["joghurt",250]],
        pantry: ["Olivenöl","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "4 Peperoni",
          "200 g Couscous",
          "1 Dose Kichererbsen",
          "400 g Feta",
          "1 Glas Sugo Basilikum (500 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "½ Topf Peterli",
          "250 g Joghurt nature",
          "2 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Peperoni längs halbieren und entkernen.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Zwiebel und Knoblauch hacken und in Olivenöl 4 Minuten andünsten. Abgespülte Kichererbsen und Kreuzkümmel 2 Minuten mitbraten.",
          "Couscous, Kichererbsen, gehackten Peterli und die Hälfte des Fetas mischen, salzen und pfeffern.",
          "Sugo in eine Gratinform giessen, Peperoni hineinsetzen und mit der Couscousmasse füllen. Restlichen Feta darüberbröseln.",
          "Zugedeckt 20 Minuten, dann offen 15 Minuten backen, bis die Peperoni weich sind.",
          "Mit Joghurt servieren.",
          "Für die Lunchboxen: Peperoni mit etwas Sauce einpacken. Schmeckt aufgewärmt und lauwarm."
        ]
      },
      {
        id: "couscous-orangen-feta",
        name: "Couscous-Salat mit Kichererbsen, Orangen, Fenchel und Feta",
        tags: ["vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 30,
        kcal: 830,
        items: [["couscous",300],["kichererbsen",2],["orangen",3],["feta",200],["fenchel",2],["walnuss",60],["fruehlingszw",1],["kraeuter",0.5],["zitronen",1]],
        pantry: ["Olivenöl","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "300 g Couscous",
          "2 Dosen Kichererbsen",
          "3 Orangen",
          "200 g Feta",
          "2 Fenchel",
          "60 g Walnüsse",
          "1 Bund Frühlingszwiebeln",
          "½ Topf Peterli",
          "1 Zitrone",
          "4 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Couscous in eine Schüssel geben, mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Kichererbsen abspülen. Fenchel fein hobeln, Frühlingszwiebeln in Ringe schneiden und Peterli hacken.",
          "Orangen schälen, in Stücke schneiden und den Saft auffangen. Walnüsse grob hacken und in einer trockenen Pfanne 3 Minuten rösten.",
          "Für die Sauce Orangensaft, Saft der Zitrone, Olivenöl, Kreuzkümmel, Salz und Pfeffer verrühren.",
          "Couscous mit Kichererbsen, Fenchel, Frühlingszwiebeln, Orangen und Sauce mischen.",
          "Feta darüberbröseln und mit Walnüssen und Peterli bestreuen.",
          "Für die Lunchboxen: Perfekt kalt. Walnüsse separat einpacken, damit sie knusprig bleiben."
        ]
      },
      {
        id: "ofen-patatli-cottage",
        name: "Ofen-Patatli mit Pimientos, Kräuter-Cottage und Spiegelei",
        tags: ["vegetarisch"],
        time: "10 Min. + 30 Min. Ofen",
        minutes: 40,
        protein: 41,
        kcal: 745,
        items: [["patatli",1800],["padron",200],["cottage",400],["magerquark",250],["eier",8],["kraeuter",0.5],["knoblauch",1]],
        pantry: ["Olivenöl","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "1800 g Kartoffeln Patatli",
          "200 g Pimientos de Padrón",
          "400 g Cottage Cheese",
          "250 g Magerquark",
          "8 Eier",
          "½ Topf Peterli",
          "1 Knoblauchzehe",
          "3 EL Olivenöl",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit Olivenöl, Paprikapulver und Salz mischen und auf einem Blech verteilen.",
          "30 Minuten backen, bis sie goldbraun sind, nach der Hälfte wenden.",
          "Cottage Cheese mit Magerquark, gepresstem Knoblauch, gehacktem Peterli, Salz und Pfeffer verrühren.",
          "Pimientos de Padrón für die letzten 8 Minuten mit aufs Blech geben.",
          "Eier in einer Bratpfanne als Spiegeleier braten.",
          "Patatli und Pimientos mit dem Kräuter-Cottage und den Spiegeleiern anrichten und mit grobem Salz bestreuen.",
          "Für die Lunchboxen: Eier hart kochen statt braten. Patatli kurz im Ofen oder in der Pfanne aufwärmen, den Dip kalt dazu."
        ]
      },
      {
        id: "lachs",
        name: "Lachs und Süsskartoffeln vom Blech",
        tags: ["fisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 29,
        kcal: 540,
        items: [["lachs47",500],["suesskartoffeln",1000],["datteltomaten",250],["zitronen47",1],["peterli",0.5]],
        pantry: ["Öl","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "500 g Lachsfilet (am Morgen zum Auftauen in den Kühlschrank legen)",
          "1 kg Süsskartoffeln",
          "250 g Datteltomaten",
          "1 Zitrone",
          "2 EL Öl",
          "1 TL Paprikapulver",
          "Peterli, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 Grad Umluft vorheizen.",
          "Süsskartoffeln waschen und mit Schale in Schnitze schneiden. Auf dem Blech mit Öl, Paprika und 1 TL Salz mischen.",
          "Blech 15 Minuten in den Ofen schieben.",
          "Lachs trockentupfen, salzen und pfeffern. Die halbe Zitrone in Scheiben schneiden.",
          "Blech herausnehmen, Süsskartoffeln wenden, Lachs dazulegen und mit Zitronenscheiben belegen.",
          "Weitere 12 bis 15 Minuten backen, bis der Lachs sich mit der Gabel leicht teilen lässt.",
          "Datteltomaten halbieren und leicht salzen. Alles mit dem Saft der anderen Zitronenhälfte und gehacktem Peterli servieren."
        ],
        prep: [{"daysBefore":0,"text":"Lachs am Morgen zum Auftauen in den Kühlschrank legen"}]
      },
      {
        id: "suppe",
        name: "Süsskartoffel-Lauch-Suppe mit knusprigen Kichererbsen",
        tags: ["vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 14,
        kcal: 415,
        items: [["suesskartoffeln",600],["lauch47",400],["bohnen",1],["kichererbsen",1],["zwiebeln",1],["knoblauch",1],["zitronen47",0.5]],
        pantry: ["Gemüsebouillon","Öl","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "600 g Süsskartoffeln",
          "400 g Lauch",
          "1 Dose weisse Bohnen",
          "1 Dose Kichererbsen",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "1 l Gemüsebouillon",
          "2 EL Öl",
          "1 TL Paprikapulver",
          "½ Zitrone",
          "Salz, Pfeffer"
        ],
        steps: [
          "Lauch längs halbieren, gründlich waschen und in Ringe schneiden. Zwiebel und Knoblauch hacken, Süsskartoffeln schälen und würfeln.",
          "1 EL Öl in einem grossen Topf erhitzen, Zwiebel, Knoblauch und Lauch 3 Minuten andünsten.",
          "Süsskartoffeln, abgespülte Bohnen und Bouillon dazugeben, aufkochen und zugedeckt 15 Minuten köcheln.",
          "In der Zwischenzeit die Kichererbsen abspülen und mit Küchenpapier gut trockentupfen. In einer Pfanne mit 1 EL Öl 8 bis 10 Minuten knusprig braten, mit Paprika und etwas Salz würzen.",
          "Suppe mit dem Stabmixer pürieren. Ohne Mixer: mit dem Kartoffelstampfer grob zerdrücken.",
          "Mit Zitronensaft und Pfeffer abschmecken, Kichererbsen darüberstreuen.",
          "Für die Lunchboxen: Kichererbsen separat einpacken, damit sie knusprig bleiben."
        ]
      },
      {
        id: "poulet-ofen",
        name: "Zwei Poulets aus dem Ofen mit Gemüse",
        tags: ["poulet"],
        time: "15 Min. + 75 Min. Ofen",
        minutes: 90,
        protein: 40,
        kcal: 750,
        items: [["poulet",2],["suesskartoffeln",1000],["lauch47",400],["zwiebeln",2],["zitronen47",1],["knoblauch",3]],
        pantry: ["Öl","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "2 Poulets (aufgetaut)",
          "1 kg Süsskartoffeln",
          "400 g Lauch",
          "2 Zwiebeln",
          "1 Zitrone",
          "3 Knoblauchzehen",
          "3 EL Öl",
          "2 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 Grad Ober- und Unterhitze vorheizen.",
          "Poulets trockentupfen. Jedes mit 1 EL Öl, 1 TL Paprika, 1 TL Salz und Pfeffer einreiben. Je eine Zitronenhälfte in den Bauch stecken.",
          "Süsskartoffeln in grobe Stücke, Lauch in 3-cm-Stücke, Zwiebeln in Viertel schneiden. Mit dem ganzen Knoblauch und 1 EL Öl auf einem tiefen Blech verteilen, salzen.",
          "Poulets mit der Brust nach oben auf das Gemüse setzen.",
          "70 bis 80 Minuten braten. Das Poulet ist gar, wenn beim Einstechen am Schenkel klarer Saft austritt.",
          "10 Minuten ruhen lassen, dann ein Poulet zerteilen und mit dem Gemüse servieren.",
          "Vom zweiten Poulet das Fleisch ablösen und im Kühlschrank aufbewahren. Die Knochen von beiden Poulets für Sonntag aufheben."
        ],
        note: "Poulets beim Einkauf einfrieren und am Donnerstagabend in den Kühlschrank legen.",
        prep: [{"daysBefore":2,"text":"Poulets aus dem Tiefkühler in den Kühlschrank legen (für Samstag)"}]
      },
      {
        id: "poulet-suppe",
        name: "Poulet-Nudelsuppe",
        tags: ["poulet"],
        time: "20 Min. + 60 Min. köcheln",
        minutes: 80,
        protein: 30,
        kcal: 500,
        items: [["weisskabis",300],["karotten",2],["zwiebeln",1],["ingwer",30],["reisnudeln",200],["zitronen47",0.5],["fruehlingszw",0.4]],
        pantry: ["Sojasauce","Salz"],
        ingredients: [
          "Knochen und Restfleisch vom Ofen-Poulet",
          "2 l Wasser",
          "1 Zwiebel",
          "2 Karotten",
          "300 g Weisskabis",
          "1 Stück Ingwer",
          "200 g Reisnudeln",
          "2 EL Sojasauce",
          "½ Zitrone",
          "restliche Frühlingszwiebeln",
          "Salz"
        ],
        steps: [
          "Knochen mit Wasser, der halbierten Zwiebel, Ingwerscheiben und 1 TL Salz in einem grossen Topf aufkochen.",
          "Hitze reduzieren und 60 Minuten leise köcheln lassen. Schaum an der Oberfläche abschöpfen.",
          "Brühe durch ein Sieb in einen zweiten Topf giessen, Knochen entsorgen.",
          "Karotten in Scheiben und Kabis in Streifen schneiden. In der Brühe 8 Minuten kochen.",
          "Reisnudeln und Pouletfleisch dazugeben und 3 Minuten ziehen lassen.",
          "Mit Sojasauce, Zitronensaft und Salz abschmecken, Frühlingszwiebeln darüberstreuen.",
          "Für die Lunchboxen: Nudeln separat einpacken, sonst saugen sie die Brühe auf."
        ],
        note: "Braucht die Reste vom Ofen-Poulet. Ohne Ofen-Poulet kommt automatisch ein Poulet auf die Einkaufsliste: dann das ganze Poulet in Schritt 1 mitkochen und nach 60 Minuten das Fleisch ablösen.",
        prep: [{"daysBefore":1,"text":"Knochen und Reste vom Ofen-Poulet für die Suppe aufheben"}],
        needs: "poulet-ofen",
        fallback: [["poulet",1]]
      },
      {
        id: "gnocchi-gratin",
        name: "Gnocchi-Gratin mit Aubergine und Mozzarella",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "30 Min.",
        minutes: 30,
        protein: 24,
        kcal: 690,
        items: [["gnocchi47",800],["aubergine",1],["tomaten",2],["bohnen",1],["mozzarella",2],["zwiebeln",1],["knoblauch",1]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "800 g Gnocchi",
          "1 Aubergine",
          "2 Dosen gehackte Tomaten (460 g)",
          "1 Dose weisse Bohnen",
          "2 Mozzarella (300 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "2 EL Olivenöl",
          "1 TL Oregano",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 Grad Ober- und Unterhitze vorheizen.",
          "Aubergine würfeln, Zwiebel und Knoblauch hacken.",
          "Olivenöl in einer Pfanne erhitzen, Aubergine 6 Minuten braten, Zwiebel und Knoblauch 2 Minuten mitbraten.",
          "Tomaten, abgespülte Bohnen und Oregano dazugeben, 5 Minuten köcheln, salzen und pfeffern.",
          "Gnocchi roh unter die Sauce mischen und alles in eine Auflaufform geben.",
          "Mozzarella zerzupfen und darauf verteilen.",
          "15 Minuten backen, bis der Käse goldbraun ist."
        ]
      },
      {
        id: "risotto",
        name: "Lauch-Risotto mit weissen Bohnen",
        tags: ["italienisch","vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 23,
        kcal: 700,
        items: [["risottoreis",350],["lauch47",400],["bohnen",2],["zwiebeln",1],["zitronen47",0.5],["gruyere",1]],
        pantry: ["Gemüsebouillon","Olivenöl","Butter","Pfeffer"],
        ingredients: [
          "350 g Risottoreis",
          "400 g Lauch",
          "2 Dosen weisse Bohnen",
          "1 Zwiebel",
          "1,2 l heisse Gemüsebouillon",
          "2 EL Olivenöl",
          "1 EL Butter",
          "½ Zitrone",
          "130 g Gruyère Reibkäse",
          "Pfeffer"
        ],
        steps: [
          "Bouillon in einem kleinen Topf heiss halten. Zwiebel hacken, Lauch in feine Ringe schneiden.",
          "Olivenöl in einem breiten Topf erhitzen. Zwiebel und Lauch 4 Minuten andünsten.",
          "Reis dazugeben und 1 Minute rühren, bis er glasig ist.",
          "Eine Kelle Bouillon dazugeben und rühren, bis sie fast aufgesogen ist. So weitermachen, etwa 18 Minuten lang.",
          "Bohnen abspülen und in den letzten 5 Minuten dazugeben.",
          "Topf vom Herd nehmen. Butter, Gruyère und etwas Zitronensaft unterrühren, 2 Minuten ruhen lassen.",
          "Mit Pfeffer abschmecken. Für die Lunchboxen beim Aufwärmen etwas Wasser dazugeben."
        ]
      }
    ],
    defaultSel: {"mo":"spaghetti-broccoli-bohnen","di":"tofu-teriyaki-bowl","mi":"linsen-dal","do":"pasta-fagioli","fr":"gnocchi-sorrentina","sa":"gemuese-lasagne","so":"pollo-cacciatora"}
  },
  {
    id: "2026-KW48",
    start: "2026-11-23",
    label: "Woche ab Mo 23.11. · Grosseinkauf Sa 21.11. · Migros-Aktionen bis Mi 25.11.",
    updated: "Preise Stand 19.11.2026, Kanton Zürich. Aktionspreise von aktionis.ch, eini.app, rappn.ch und aldi-suisse.ch; Preise ohne Aktion sind geschätzt. Rezeptideen von Fooby und GialloZafferano, in eigenen Worten.",
    products: {
      pouletschenkel: {"name":"Optigal Poulet-Oberschenkel","label":"ca. 600 g","store":"Migros","unit":"g","pack":600,"price":5.61,"statt":8.4,"cat":"fleisch"},
      lachs: {"name":"Lachsfilet ohne Haut, ASC","label":"500 g","store":"Migros","unit":"g","pack":500,"price":12.95,"statt":22.25,"cat":"fleisch"},
      kabeljau: {"name":"Kabeljaurückenfilets, MSC","label":"450 g","store":"Migros","unit":"g","pack":450,"price":14.95,"statt":26.75,"cat":"fleisch"},
      rindchinoise: {"name":"Fondue Chinoise Rind, tiefgekühlt","label":"400 g","store":"Migros","unit":"g","pack":400,"price":13.1,"statt":19.9,"cat":"tk"},
      rinderhack: {"name":"Rindshackfleisch IP-SUISSE","label":"500 g","store":"Migros","unit":"g","pack":500,"price":9.9,"approx":true,"cat":"fleisch"},
      grana: {"name":"Da Emilio Grana Padano gerieben","label":"3 × 120 g","store":"Migros","unit":"beutel","pack":3,"price":5.85,"statt":8.4,"cat":"kuehl"},
      ravioli: {"name":"Anna's Best Ravioli Ricotta & Spinaci","label":"4 × 250 g","store":"Migros","unit":"g","pack":1000,"price":9.5,"statt":19,"cat":"kuehl"},
      agnesi: {"name":"Agnesi Tomatensauce Basilico","label":"3 × 400 g","store":"Migros","unit":"dose","pack":3,"price":5.9,"statt":8.85,"cat":"vorrat"},
      erbsen: {"name":"Farmer's Best Gartenerbsen, tiefgekühlt","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.75,"statt":5.6,"cat":"tk"},
      gemuesemix: {"name":"Farmer's Best Schweizer Gemüsemischung, tiefgekühlt","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":4.6,"statt":6.93,"cat":"tk"},
      cherry: {"name":"Cherrytomaten gemischt","label":"500 g","store":"Migros","unit":"g","pack":500,"price":3.45,"statt":4.95,"cat":"gemuese"},
      padron: {"name":"Pimientos de Padrón","label":"200 g","store":"Migros","unit":"g","pack":200,"price":1,"statt":1.95,"cat":"gemuese"},
      patatli: {"name":"Kartoffeln Patatli","label":"600 g","store":"Migros","unit":"g","pack":600,"price":1.41,"statt":2.1,"cat":"gemuese"},
      lauch: {"name":"Lauch grün","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.8,"statt":4.8,"cat":"gemuese"},
      zucchetti: {"name":"Bio-Zucchetti","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.44,"statt":2.4,"cat":"gemuese"},
      fusilli: {"name":"La Molisana Fusilli","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"statt":5,"cat":"vorrat"},
      rigatoni: {"name":"La Molisana Mezzi Rigatoni","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"statt":5,"cat":"vorrat"},
      spaghetti: {"name":"La Molisana Spaghetti","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3,"statt":5,"cat":"vorrat"},
      philadelphia: {"name":"Philadelphia Balance","label":"2 × 200 g","store":"Migros","unit":"g","pack":400,"price":3.9,"statt":5.6,"cat":"kuehl"},
      cottage: {"name":"Cottage Cheese nature","label":"200 g","store":"Migros","unit":"g","pack":200,"price":1.54,"statt":2.2,"cat":"kuehl"},
      raclette: {"name":"Raccard Raclette Nature, Scheiben","label":"ca. 200 g","store":"Migros","unit":"g","pack":200,"price":3.1,"statt":5.2,"cat":"kuehl"},
      orangen: {"name":"Bio-Blondorangen","label":"1,5 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":3.9,"statt":5.6,"cat":"gemuese"},
      aepfel: {"name":"Jazz Äpfel","label":"1 kg, ca. 6 Stück","store":"Migros","unit":"stk","pack":6,"price":3.95,"statt":5.2,"cat":"gemuese"},
      jasminreis: {"name":"Bon-Ri Jasminreis","label":"1 kg","store":"Aldi","unit":"g","pack":1000,"price":1.99,"cat":"vorrat"},
      sugo: {"name":"Le Gusto Basis-Sugo Basilikum","label":"Glas, 500 g","store":"Aldi","unit":"dose","pack":1,"price":0.99,"cat":"vorrat"},
      magerquark: {"name":"Magerquark","label":"250 g","store":"Aldi","unit":"g","pack":250,"price":1.25,"cat":"kuehl"},
      walnuss: {"name":"Happy Harvest Walnusskerne","label":"500 g","store":"Aldi","unit":"g","pack":500,"price":4.89,"cat":"vorrat"},
      kraeuter: {"name":"Küchenkräuter (Peterli)","label":"1 Topf","store":"Aldi","unit":"stk","pack":1,"price":2.99,"cat":"gemuese"},
      halloumi: {"name":"Halloumi","label":"200 g","store":"Aldi","unit":"g","pack":200,"price":2.99,"approx":true,"cat":"kuehl"},
      feta: {"name":"Feta","label":"200 g","store":"Aldi","unit":"g","pack":200,"price":2.29,"approx":true,"cat":"kuehl"},
      eier: {"name":"Freilandeier","label":"10 Stück","store":"Aldi","unit":"stk","pack":10,"price":4.49,"approx":true,"cat":"kuehl"},
      kichererbsen: {"name":"Kichererbsen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      bohnen: {"name":"Weisse Bohnen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      kidney: {"name":"Kidneybohnen","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.89,"approx":true,"cat":"vorrat"},
      tomatendose: {"name":"Gehackte Tomaten","label":"Dose, 400 g","store":"Aldi","unit":"dose","pack":1,"price":0.69,"approx":true,"cat":"vorrat"},
      spinat: {"name":"Blattspinat, tiefgekühlt","label":"750 g","store":"Aldi","unit":"g","pack":750,"price":2.29,"approx":true,"cat":"tk"},
      wraps: {"name":"Weizentortillas","label":"8 Stück","store":"Aldi","unit":"stk","pack":8,"price":2.29,"approx":true,"cat":"brot"},
      gnocchi: {"name":"Gnocchi","label":"2 × 500 g","store":"Aldi","unit":"g","pack":1000,"price":2.99,"approx":true,"cat":"kuehl"},
      kokosmilch: {"name":"Kokosmilch","label":"Dose, 400 ml","store":"Aldi","unit":"dose","pack":1,"price":1.39,"approx":true,"cat":"vorrat"},
      tofu: {"name":"Tofu nature","label":"400 g","store":"Migros","unit":"g","pack":400,"price":3.8,"approx":true,"cat":"kuehl"},
      rotelinsen: {"name":"Rote Linsen","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.5,"approx":true,"cat":"vorrat"},
      risottoreis: {"name":"Risottoreis","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":2.9,"approx":true,"cat":"vorrat"},
      couscous: {"name":"Couscous","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.9,"approx":true,"cat":"vorrat"},
      polenta: {"name":"Polenta (Maisgriess)","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.2,"approx":true,"cat":"vorrat"},
      lasagne: {"name":"Lasagneblätter","label":"500 g","store":"Migros","unit":"g","pack":500,"price":2.2,"approx":true,"cat":"vorrat"},
      oliven: {"name":"Schwarze Oliven, entsteint","label":"Glas, 150 g","store":"Migros","unit":"g","pack":150,"price":1.95,"approx":true,"cat":"vorrat"},
      mozzarella: {"name":"Mozzarella","label":"150 g","store":"Migros","unit":"stk","pack":1,"price":1.2,"approx":true,"cat":"kuehl"},
      ricotta: {"name":"Ricotta","label":"250 g","store":"Migros","unit":"g","pack":250,"price":2.3,"approx":true,"cat":"kuehl"},
      joghurt: {"name":"Joghurt nature","label":"500 g","store":"Migros","unit":"g","pack":500,"price":1.6,"approx":true,"cat":"kuehl"},
      kartoffeln: {"name":"Kartoffeln festkochend","label":"2,5 kg","store":"Migros","unit":"g","pack":2500,"price":4.5,"approx":true,"cat":"gemuese"},
      suesskartoffeln: {"name":"Süsskartoffeln","label":"1 kg","store":"Migros","unit":"g","pack":1000,"price":3.5,"approx":true,"cat":"gemuese"},
      kuerbis: {"name":"Butternut-Kürbis","label":"1 Stück, ca. 1,2 kg","store":"Migros","unit":"g","pack":1200,"price":3.9,"approx":true,"cat":"gemuese"},
      broccoli: {"name":"Broccoli","label":"1 Stück, ca. 500 g","store":"Migros","unit":"g","pack":500,"price":2.95,"approx":true,"cat":"gemuese"},
      champignons: {"name":"Champignons weiss","label":"250 g","store":"Migros","unit":"g","pack":250,"price":2.4,"approx":true,"cat":"gemuese"},
      peperoni: {"name":"Peperoni rot","label":"3 Stück","store":"Migros","unit":"stk","pack":3,"price":3.5,"approx":true,"cat":"gemuese"},
      fenchel: {"name":"Fenchel","label":"1 Knolle, ca. 300 g","store":"Migros","unit":"stk","pack":1,"price":1.4,"approx":true,"cat":"gemuese"},
      zwiebeln: {"name":"Zwiebeln","label":"1 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":2,"approx":true,"cat":"gemuese"},
      knoblauch: {"name":"Knoblauch","label":"1 Knolle, ca. 10 Zehen","store":"Migros","unit":"stk","pack":10,"price":1.5,"approx":true,"cat":"gemuese"},
      ruebli: {"name":"Rüebli","label":"1 kg, ca. 8 Stück","store":"Migros","unit":"stk","pack":8,"price":2,"approx":true,"cat":"gemuese"},
      zitronen: {"name":"Zitronen","label":"500 g, ca. 4 Stück","store":"Migros","unit":"stk","pack":4,"price":2.2,"approx":true,"cat":"gemuese"},
      ingwer: {"name":"Ingwer","label":"1 Stück, ca. 100 g","store":"Migros","unit":"g","pack":100,"price":1,"approx":true,"cat":"gemuese"},
      fruehlingszw: {"name":"Frühlingszwiebeln","label":"1 Bund","store":"Migros","unit":"bund","pack":1,"price":1.8,"approx":true,"cat":"gemuese"},
      brot: {"name":"Ruchbrot","label":"500 g","store":"Migros","unit":"stk","pack":1,"price":2.8,"approx":true,"cat":"brot"}
    },
    recipes: [
      {
        id: "lachs-walnuss-orange",
        name: "Ofenlachs mit Walnusskruste, Orangen-Dressing und Couscous",
        tags: ["fisch"],
        time: "15 Min. + 20 Min. Ofen",
        minutes: 35,
        protein: 41,
        kcal: 810,
        items: [["lachs",500],["orangen",2],["zitronen",1],["walnuss",60],["grana",0.33],["couscous",250],["broccoli",500]],
        pantry: ["Butter","Honig","Gemüsebouillon","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "500 g Lachsfilet ohne Haut",
          "2 Orangen",
          "1 Zitrone",
          "60 g Walnüsse",
          "40 g Grana Padano gerieben",
          "1 EL weiche Butter",
          "1 EL Honig",
          "250 g Couscous",
          "2,5 dl Gemüsebouillon",
          "500 g Broccoli",
          "3 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Walnüsse grob hacken und mit Grana Padano, Butter und einer Prise Salz zwischen den Fingern zu Streuseln verreiben.",
          "Lachsfilet in gleich grosse Stücke schneiden, auf ein Blech mit Backpapier legen, mit Honig bestreichen, salzen und die Streusel darauf verteilen.",
          "Broccoli in Röschen teilen, mit einem Teil des Olivenöls und Salz mischen und neben den Lachs legen. Alles 18 bis 20 Minuten in der Ofenmitte backen.",
          "Couscous in eine Schüssel geben, mit kochender Gemüsebouillon übergiessen, zudecken und 5 Minuten quellen lassen. Mit einer Gabel auflockern.",
          "Von einer der Orangen etwas Schale abreiben. Orangen schälen, in Stücke schneiden und den Saft auffangen.",
          "Orangensaft mit Saft der Zitrone, restlichem Öl, Salz und Pfeffer verrühren und die Orangenstücke dazugeben.",
          "Couscous mit Broccoli und Lachs anrichten und das Dressing darüberträufeln.",
          "Für die Lunchboxen: Der Lachs schmeckt auch kalt. Das Dressing in ein kleines Glas füllen und erst vor dem Essen darübergeben."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/28868/salmon-fillet-with-orange-dressing"},
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "pasta-piselli",
        name: "Pasta e piselli mit Ricotta und Zitrone",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 38,
        kcal: 785,
        items: [["rigatoni",400],["erbsen",600],["ricotta",250],["zwiebeln",1],["zitronen",1],["grana",1]],
        pantry: ["Olivenöl","Gemüsebouillon","Salz","Pfeffer"],
        ingredients: [
          "400 g Mezzi Rigatoni",
          "600 g tiefgekühlte Erbsen",
          "250 g Ricotta",
          "1 Zwiebel",
          "1 Zitrone",
          "120 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "5 dl Gemüsebouillon",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel fein hacken. Olivenöl in einem breiten Topf erhitzen und die Zwiebel 3 Minuten glasig dünsten.",
          "Erbsen gefroren dazugeben, salzen, pfeffern und knapp mit Gemüsebouillon bedecken. Zugedeckt 10 Minuten köcheln, bis sie weich sind.",
          "Inzwischen die Mezzi Rigatoni in viel Salzwasser 2 Minuten kürzer als angegeben kochen. Eine Tasse Kochwasser aufheben.",
          "Etwa einen Drittel der Erbsen mit dem Stabmixer grob pürieren, damit die Sauce cremig wird.",
          "Pasta abgiessen, zu den Erbsen geben und mit etwas Kochwasser 2 Minuten fertig garen, bis alles sämig ist.",
          "Topf vom Herd ziehen. Ricotta, Grana Padano und abgeriebene Schale der Zitrone unterrühren und mit etwas Zitronensaft abschmecken.",
          "Für die Lunchboxen: Die Pasta zieht nach. Mit einem Schluck Wasser aufwärmen oder lauwarm wie einen Pastasalat essen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/saporediarianna/ricetta-pasta-e-piselli-surgelati/"}
      },
      {
        id: "pollo-cacciatora",
        name: "Pollo alla cacciatora mit Oliven und Polenta",
        tags: ["italienisch","poulet"],
        time: "20 Min. + 45 Min. Schmoren",
        minutes: 65,
        protein: 52,
        kcal: 810,
        items: [["pouletschenkel",1000],["ruebli",2],["zwiebeln",1],["knoblauch",3],["tomatendose",2],["oliven",100],["polenta",200],["grana",0.33]],
        pantry: ["Olivenöl","Weisswein","Weissweinessig","Gemüsebouillon","Rosmarin","Salz","Pfeffer"],
        ingredients: [
          "1000 g Poulet-Oberschenkel",
          "2 Rüebli",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "2 Dosen gehackte Tomaten (800 g)",
          "100 g schwarze Oliven",
          "1 dl Weisswein",
          "2 EL Weissweinessig",
          "200 g Polenta",
          "8 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Rosmarin, Salz, Pfeffer"
        ],
        steps: [
          "Poulet-Oberschenkel trocken tupfen, salzen und pfeffern. Olivenöl in einem Schmortopf erhitzen und das Fleisch rundum 8 Minuten goldbraun anbraten, dann herausnehmen.",
          "Zwiebel, Rüebli und Knoblauch fein hacken und im Bratfett 5 Minuten andünsten.",
          "Mit Weisswein und Weissweinessig ablöschen und kurz einkochen lassen. Tomaten, Oliven und Rosmarin dazugeben.",
          "Fleisch zurück in den Topf legen, zudecken und bei kleiner Hitze 40 bis 45 Minuten schmoren, ab und zu wenden.",
          "Nach 30 Minuten die Gemüsebouillon aufkochen, Polenta einrühren und bei kleiner Hitze unter Rühren 10 bis 15 Minuten quellen lassen.",
          "Grana Padano unter die Polenta rühren und mit Salz abschmecken. Mit Poulet und Sauce servieren.",
          "Für die Lunchboxen: Übrige Polenta in eine Form streichen und fest werden lassen. Am nächsten Tag in Scheiben mit Poulet und Sauce aufwärmen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/letortediziadebby/cosce-di-pollo-alla-cacciatora/"},
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "senf-poulet-blech",
        name: "Senf-Honig-Poulet vom Blech mit Patatli, Äpfeln und Rüebli",
        tags: ["poulet"],
        time: "20 Min. + 45 Min. Ofen",
        minutes: 65,
        protein: 50,
        kcal: 830,
        items: [["pouletschenkel",1000],["patatli",1000],["aepfel",2],["zwiebeln",2],["knoblauch",2],["ruebli",4],["joghurt",250]],
        pantry: ["grober Senf","Honig","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "1000 g Poulet-Oberschenkel",
          "1000 g Kartoffeln Patatli",
          "2 Äpfel",
          "2 Zwiebeln",
          "4 Rüebli",
          "2 Knoblauchzehen",
          "4 EL grober Senf",
          "2 EL Honig",
          "2 EL Olivenöl",
          "250 g Joghurt nature",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, Rüebli in Stängel, Äpfel in Schnitze und Zwiebeln in Streifen schneiden.",
          "Gemüse und Äpfel mit der Hälfte von Olivenöl und Senf mischen, salzen und auf einem Blech mit Backpapier verteilen.",
          "Knoblauch pressen und mit Honig, dem restlichen Senf und Öl verrühren. Poulet-Oberschenkel damit einstreichen, salzen und auf das Gemüse legen.",
          "Im unteren Teil des Ofens 40 bis 45 Minuten backen, bis das Poulet goldbraun und die Patatli weich sind.",
          "Joghurt mit Salz, Pfeffer und einem Löffel Senf zu einem Dip verrühren.",
          "Poulet mit dem Ofengemüse und dem Dip servieren.",
          "Für die Lunchboxen: Fleisch in Stücke schneiden und mit dem Gemüse einpacken. Schmeckt aufgewärmt oder kalt mit dem Dip."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/14650/chicken-thighs-with-mustard-sauce"},
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "lauch-kartoffel-halloumi",
        name: "Lauch-Kartoffel-Pfanne mit Halloumi und Spiegeleiern",
        tags: ["vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 38,
        kcal: 790,
        items: [["kartoffeln",1000],["lauch",400],["halloumi",400],["eier",8],["kraeuter",0.5]],
        pantry: ["Öl","Za'atar oder Oregano","Salz","Pfeffer"],
        ingredients: [
          "1000 g Kartoffeln",
          "400 g Lauch",
          "400 g Halloumi",
          "8 Eier",
          "½ Topf Peterli",
          "3 EL Öl",
          "1 TL Za'atar oder Oregano",
          "Salz, Pfeffer"
        ],
        steps: [
          "Kartoffeln schälen und in 1 cm grosse Würfel schneiden. Lauch längs halbieren, waschen und in Streifen schneiden. Halloumi würfeln.",
          "Öl in einer grossen beschichteten Bratpfanne erhitzen. Kartoffeln zugedeckt bei mittlerer Hitze 10 Minuten braten, ab und zu wenden.",
          "Deckel abnehmen, Hitze erhöhen und die Kartoffeln weitere 10 Minuten goldbraun braten.",
          "Lauch und Halloumi dazugeben und 5 Minuten mitbraten. Mit Za'atar, Salz und Pfeffer würzen.",
          "Mit einem Löffel Mulden formen und die Eier hineinschlagen. Zudecken und bei kleiner Hitze 6 bis 8 Minuten garen.",
          "Mit gehacktem Peterli bestreuen und servieren.",
          "Für die Lunchboxen: Die Eier ganz durchgaren lassen. Kurz in der Pfanne oder Mikrowelle aufwärmen."
        ],
        source: {"name":"Fooby","url":"https://fooby.ch/en/recipes/27682/leek-and-potato-dish-with-eggs"}
      },
      {
        id: "pasta-patate",
        name: "Pasta e patate mit Raclettekäse",
        tags: ["italienisch","vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 30,
        kcal: 750,
        items: [["kartoffeln",800],["fusilli",300],["ruebli",2],["zwiebeln",1],["knoblauch",1],["raclette",200],["grana",0.33]],
        pantry: ["Olivenöl","Tomatenpüree","Gemüsebouillon","Rosmarin","Chili","Salz","Pfeffer"],
        ingredients: [
          "800 g Kartoffeln",
          "300 g Fusilli",
          "2 Rüebli",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "2 EL Tomatenpüree",
          "1,2 l Gemüsebouillon",
          "200 g Raclettekäse",
          "40 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Kartoffeln schälen und in kleine Würfel schneiden.",
          "Olivenöl in einem grossen Topf erhitzen. Zwiebel, Rüebli, Knoblauch, Rosmarin und Chili 6 Minuten sanft andünsten.",
          "Tomatenpüree 1 Minute mitrösten, Kartoffeln dazugeben, mit Gemüsebouillon bedecken und 12 Minuten köcheln.",
          "Einen Teil der Kartoffeln mit einer Kelle zerdrücken. Fusilli dazugeben und unter häufigem Rühren 10 bis 12 Minuten garen, bei Bedarf Bouillon nachgiessen.",
          "Die Konsistenz soll cremig und nicht suppig sein. Mit Salz und Pfeffer abschmecken.",
          "Raclettekäse würfeln und zusammen mit Grana Padano unterrühren, bis er schmilzt. Sofort servieren.",
          "Für die Lunchboxen: Dickt stark ein. Mit einem Schluck Wasser oder Bouillon aufwärmen."
        ],
        source: {"name":"GialloZafferano","url":"https://blog.giallozafferano.it/ricettechepassione/pasta-e-patate-alla-napoletana/"},
        note: "Das Originalrezept nimmt Pancetta. Hier ohne Fleisch, der Raclettekäse sorgt für den würzigen Geschmack."
      },
      {
        id: "ravioli-cherry-zucchetti",
        name: "Ravioli Ricotta-Spinat mit Cherrytomaten, Zucchetti und Walnüssen",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 29,
        kcal: 790,
        items: [["ravioli",1000],["cherry",500],["zucchetti",500],["knoblauch",2],["walnuss",40],["grana",0.33]],
        pantry: ["Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "1000 g Ravioli Ricotta & Spinat",
          "500 g Cherrytomaten",
          "500 g Zucchetti",
          "2 Knoblauchzehen",
          "40 g Walnüsse",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zucchetti längs vierteln und in Scheiben schneiden. Cherrytomaten halbieren, Knoblauch in feine Scheiben schneiden.",
          "Walnüsse grob hacken, in einer grossen Bratpfanne ohne Fett 3 Minuten rösten und herausnehmen.",
          "Olivenöl in der Pfanne erhitzen und die Zucchetti 5 Minuten anbraten. Knoblauch und Cherrytomaten dazugeben und 3 Minuten weiterbraten. Mit Salz, Pfeffer und Chili würzen.",
          "Inzwischen die Ravioli in reichlich Salzwasser nach Packungsangabe 3 bis 4 Minuten ziehen lassen.",
          "Ravioli mit einer Schaumkelle direkt in die Pfanne heben und mit etwas Kochwasser sorgfältig schwenken.",
          "Mit Walnüssen und Grana Padano bestreuen und servieren.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen. Grana und Nüsse erst vor dem Essen darüberstreuen."
        ],
        note: "Frische Ravioli: früh in der Woche kochen (Ablaufdatum beachten)."
      },
      {
        id: "pasta-fagioli",
        name: "Pasta e fagioli mit Rosmarin und Spinat",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 30,
        kcal: 650,
        items: [["bohnen",3],["rigatoni",300],["ruebli",2],["zwiebeln",1],["knoblauch",2],["tomatendose",1],["spinat",200],["grana",0.67]],
        pantry: ["Olivenöl","Gemüsebouillon","Rosmarin","Chili","Salz","Pfeffer"],
        ingredients: [
          "3 Dosen weisse Bohnen",
          "300 g Mezzi Rigatoni",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "1,2 l Gemüsebouillon",
          "200 g Blattspinat, tiefgekühlt",
          "80 g Grana Padano gerieben",
          "3 EL Olivenöl",
          "Rosmarin, Chili, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken. Weisse Bohnen in einem Sieb abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse mit Rosmarin und Chili 5 Minuten andünsten.",
          "Tomaten und die Hälfte der Bohnen dazugeben, mit Gemüsebouillon auffüllen und 10 Minuten köcheln.",
          "Mit dem Stabmixer kurz anpürieren, damit die Suppe sämig wird. Die restlichen Bohnen dazugeben.",
          "Mezzi Rigatoni und Blattspinat in den Topf geben und unter gelegentlichem Rühren 11 bis 12 Minuten garen.",
          "Mit Salz und Pfeffer abschmecken und mit Grana Padano und einem Schuss Olivenöl servieren.",
          "Für die Lunchboxen: Wird über Nacht dick wie ein Eintopf. Mit etwas Wasser aufwärmen."
        ]
      },
      {
        id: "risotto-lauch-erbsen",
        name: "Risotto mit Lauch, Erbsen und Zitrone",
        tags: ["italienisch","vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 25,
        kcal: 715,
        items: [["risottoreis",350],["lauch",400],["erbsen",300],["zwiebeln",1],["zitronen",1],["grana",1],["philadelphia",200]],
        pantry: ["Weisswein","Gemüsebouillon","Butter","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "350 g Risottoreis",
          "400 g Lauch",
          "300 g tiefgekühlte Erbsen",
          "1 Zwiebel",
          "1 Zitrone",
          "1 dl Weisswein",
          "1,2 l Gemüsebouillon",
          "120 g Grana Padano gerieben",
          "200 g Philadelphia Balance",
          "2 EL Butter",
          "2 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel fein hacken, Lauch in feine Ringe schneiden. Gemüsebouillon aufkochen und warm halten.",
          "Olivenöl in einem breiten Topf erhitzen, Zwiebel und Lauch 5 Minuten andünsten.",
          "Risottoreis dazugeben und 2 Minuten unter Rühren glasig werden lassen. Mit Weisswein ablöschen und einkochen lassen.",
          "Nach und nach heisse Bouillon dazugiessen und unter Rühren etwa 18 Minuten köcheln, bis der Reis cremig und bissfest ist.",
          "Nach 12 Minuten die Erbsen gefroren dazugeben.",
          "Topf vom Herd nehmen. Butter, Philadelphia, Grana Padano und abgeriebene Schale der Zitrone unterrühren, 2 Minuten ruhen lassen und mit Zitronensaft und Pfeffer abschmecken.",
          "Für die Lunchboxen: Mit einem Schluck Wasser aufwärmen – oder kleine Plätzchen formen und in der Pfanne knusprig braten."
        ]
      },
      {
        id: "rind-wok",
        name: "Rindfleisch-Wok mit Gemüse, Ei und Jasminreis",
        tags: ["rind","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 38,
        kcal: 650,
        items: [["rindchinoise",400],["gemuesemix",600],["jasminreis",350],["eier",4],["fruehlingszw",1],["knoblauch",2],["ingwer",20]],
        pantry: ["Sojasauce","Maisstärke","Öl","Salz"],
        ingredients: [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "600 g Schweizer Gemüsemischung, tiefgekühlt",
          "350 g Jasminreis",
          "4 Eier",
          "1 Bund Frühlingszwiebeln",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "4 EL Sojasauce",
          "1 EL Maisstärke",
          "2 EL Öl",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und etwas Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Rindfleisch trocken tupfen, wenn nötig in Streifen schneiden und mit Maisstärke und der Hälfte der Sojasauce mischen.",
          "Knoblauch und Ingwer fein hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Eier verquirlen, in einem Wok oder einer grossen Bratpfanne in wenig Öl stocken lassen, grob zerteilen und herausnehmen.",
          "Restliches Öl stark erhitzen, Rindfleisch 2 Minuten scharf anbraten und herausnehmen.",
          "Gemüsemischung gefroren mit Knoblauch und Ingwer 5 Minuten unter Rühren braten. Fleisch, Eier, restliche Sojasauce und Frühlingszwiebeln untermischen.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Reis und Wok zusammen einpacken und mit einem Spritzer Wasser aufwärmen."
        ],
        note: "Tiefgekühlt einkaufen und bis zum Vortag im Tiefkühler lassen.",
        prep: [{"daysBefore":1,"text":"Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "spaghetti-ragu-linsen",
        name: "Spaghetti mit Rinds-Linsen-Ragù",
        tags: ["italienisch","rind"],
        time: "15 Min. + 30 Min. Köcheln",
        minutes: 45,
        protein: 45,
        kcal: 850,
        items: [["rinderhack",500],["rotelinsen",100],["spaghetti",320],["ruebli",2],["zwiebeln",1],["knoblauch",2],["agnesi",1],["tomatendose",1],["grana",0.33]],
        pantry: ["Olivenöl","Gemüsebouillon","Oregano","Salz","Pfeffer"],
        ingredients: [
          "500 g Rindshackfleisch",
          "100 g rote Linsen",
          "320 g Spaghetti",
          "2 Rüebli",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "2 dl Gemüsebouillon",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Rüebli und Knoblauch fein hacken.",
          "Olivenöl in einem Topf erhitzen und das Rindshackfleisch 5 Minuten krümelig anbraten. Gemüse dazugeben und 4 Minuten mitdünsten.",
          "Rote Linsen kurz abspülen und mit Tomatensauce, Tomaten, Gemüsebouillon und Oregano dazugeben.",
          "Aufkochen und offen bei kleiner Hitze 25 bis 30 Minuten köcheln, bis die Linsen zerfallen. Ab und zu umrühren.",
          "Inzwischen die Spaghetti in Salzwasser al dente kochen und abgiessen.",
          "Ragù mit Salz und Pfeffer abschmecken, mit den Spaghetti mischen und mit Grana Padano bestreuen.",
          "Für die Lunchboxen: Spaghetti und Ragù schon gemischt einpacken, dann bleibt alles saftig."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "kabeljau-livornese",
        name: "Kabeljau alla livornese mit Ofen-Patatli",
        tags: ["italienisch","fisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 35,
        kcal: 640,
        items: [["kabeljau",450],["patatli",1800],["cherry",500],["oliven",100],["bohnen",1],["knoblauch",2],["kraeuter",0.5]],
        pantry: ["Kapern","Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "450 g Kabeljaurückenfilet",
          "1800 g Kartoffeln Patatli",
          "500 g Cherrytomaten",
          "100 g schwarze Oliven",
          "1 Dose weisse Bohnen",
          "2 EL Kapern",
          "2 Knoblauchzehen",
          "½ Topf Peterli",
          "3 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit der Hälfte des Olivenöls und Salz mischen und auf einem Blech 25 Minuten backen.",
          "Inzwischen Knoblauch in Scheiben schneiden, Cherrytomaten halbieren und weisse Bohnen abspülen.",
          "Restliches Öl in einer grossen Bratpfanne erhitzen. Knoblauch und Chili 1 Minute andünsten, Cherrytomaten dazugeben und 5 Minuten köcheln.",
          "Oliven, Kapern und Bohnen unterrühren, salzen und pfeffern.",
          "Kabeljaurückenfilet in Stücke schneiden, leicht salzen und in die Sauce legen. Zugedeckt bei kleiner Hitze 8 bis 10 Minuten gar ziehen lassen.",
          "Mit gehacktem Peterli bestreuen und mit den Ofen-Patatli servieren.",
          "Für die Lunchboxen: Sanft aufwärmen, damit der Fisch saftig bleibt – oder lauwarm essen."
        ],
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "lachs-zitronen-pasta",
        name: "Zitronen-Lachs-Pasta mit Erbsen",
        tags: ["fisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 47,
        kcal: 795,
        items: [["lachs",500],["fusilli",400],["erbsen",400],["philadelphia",200],["zitronen",1],["knoblauch",2],["fruehlingszw",1]],
        pantry: ["Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "500 g Lachsfilet ohne Haut",
          "400 g Fusilli",
          "400 g tiefgekühlte Erbsen",
          "200 g Philadelphia Balance",
          "1 Zitrone",
          "2 Knoblauchzehen",
          "1 Bund Frühlingszwiebeln",
          "1 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Fusilli in reichlich Salzwasser al dente kochen, 4 Minuten vor Ende die Erbsen dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Lachsfilet in Würfel schneiden und salzen. Knoblauch hacken, Frühlingszwiebeln in Ringe schneiden.",
          "Olivenöl in einer grossen Bratpfanne erhitzen, den Lachs 3 Minuten rundum anbraten und herausnehmen.",
          "Knoblauch und Frühlingszwiebeln 1 Minute andünsten. Philadelphia, abgeriebene Schale und Saft der Zitrone und etwas Kochwasser einrühren.",
          "Pasta und Erbsen in die Sauce geben und gut mischen. Den Lachs vorsichtig unterheben.",
          "Mit Pfeffer abschmecken und sofort servieren.",
          "Für die Lunchboxen: Schmeckt auch kalt als Pastasalat. Zum Aufwärmen einen Schluck Wasser dazugeben."
        ],
        note: "Frischer Fisch: am Montag oder Dienstag kochen."
      },
      {
        id: "kuerbis-tofu-curry",
        name: "Kürbis-Tofu-Curry mit Kokosmilch und Jasminreis",
        tags: ["vegetarisch"],
        time: "35 Min.",
        minutes: 35,
        protein: 26,
        kcal: 820,
        items: [["kuerbis",800],["tofu",400],["kokosmilch",1],["kichererbsen",1],["spinat",300],["zwiebeln",1],["knoblauch",2],["ingwer",20],["jasminreis",300]],
        pantry: ["rote Currypaste","Öl","Sojasauce","Salz"],
        ingredients: [
          "800 g Butternut-Kürbis",
          "400 g Tofu nature",
          "1 Dose Kokosmilch (400 ml)",
          "1 Dose Kichererbsen",
          "300 g Blattspinat, tiefgekühlt",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "300 g Jasminreis",
          "2 EL rote Currypaste",
          "2 EL Öl",
          "2 EL Sojasauce",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Butternut-Kürbis schälen und in 2 cm grosse Würfel schneiden. Zwiebel, Knoblauch und Ingwer fein hacken.",
          "Tofu trocken tupfen, würfeln und in einer Bratpfanne in einem Teil des Öls 6 Minuten goldbraun braten. Mit Sojasauce ablöschen und beiseitestellen.",
          "Restliches Öl in einem Topf erhitzen. Zwiebel, Knoblauch, Ingwer und Currypaste 3 Minuten andünsten.",
          "Kürbis, Kokosmilch und einen Becher Wasser dazugeben und zugedeckt 15 Minuten köcheln, bis der Kürbis weich ist.",
          "Abgespülte Kichererbsen, Blattspinat und Tofu dazugeben und 5 Minuten weiterköcheln. Mit Salz abschmecken.",
          "Mit dem Jasminreis servieren.",
          "Für die Lunchboxen: Das Curry schmeckt am nächsten Tag noch besser. Reis dazu einpacken und alles zusammen aufwärmen."
        ]
      },
      {
        id: "tofu-teriyaki-bowl",
        name: "Knusprige Tofu-Teriyaki-Bowl mit Broccoli",
        tags: ["vegetarisch","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 33,
        kcal: 700,
        items: [["tofu",800],["broccoli",500],["jasminreis",300],["fruehlingszw",1],["ruebli",2],["knoblauch",2],["ingwer",20]],
        pantry: ["Sojasauce","Honig","Maisstärke","Öl","Sesam","Salz"],
        ingredients: [
          "800 g Tofu nature",
          "500 g Broccoli",
          "300 g Jasminreis",
          "1 Bund Frühlingszwiebeln",
          "2 Rüebli",
          "2 Knoblauchzehen",
          "20 g Ingwer",
          "5 EL Sojasauce",
          "2 EL Honig",
          "1 EL Maisstärke",
          "3 EL Öl",
          "1 EL Sesam",
          "Salz"
        ],
        steps: [
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Tofu trocken tupfen, in Würfel schneiden und mit Maisstärke bestäuben.",
          "Für die Sauce Sojasauce, Honig, fein gehackten Knoblauch, geriebenen Ingwer und einen Schluck Wasser verrühren.",
          "Öl in einer grossen Bratpfanne erhitzen und den Tofu 8 Minuten rundum knusprig braten.",
          "Broccoli in Röschen teilen und Rüebli in Scheiben schneiden. In wenig Salzwasser 4 Minuten garen und abgiessen.",
          "Sauce zum Tofu giessen und 1 Minute einkochen, bis sie glänzt. Frühlingszwiebeln in Ringe schneiden.",
          "Reis, Gemüse und Tofu in Schalen anrichten und mit Frühlingszwiebeln und Sesam bestreuen.",
          "Für die Lunchboxen: Schmeckt aufgewärmt und auch kalt. Sauce gut mit dem Reis mischen, damit nichts trocken wird."
        ]
      },
      {
        id: "linsen-dal",
        name: "Rote-Linsen-Dal mit Spinat, Joghurt und Jasminreis",
        tags: ["vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 35,
        kcal: 795,
        items: [["rotelinsen",400],["spinat",400],["tomatendose",1],["kokosmilch",0.5],["zwiebeln",1],["knoblauch",3],["ingwer",20],["jasminreis",250],["joghurt",250]],
        pantry: ["Öl","Currypulver","Kreuzkümmel","Salz"],
        ingredients: [
          "400 g rote Linsen",
          "400 g Blattspinat, tiefgekühlt",
          "1 Dose gehackte Tomaten (400 g)",
          "½ Dose Kokosmilch (200 ml)",
          "1 Zwiebel",
          "3 Knoblauchzehen",
          "20 g Ingwer",
          "250 g Jasminreis",
          "250 g Joghurt nature",
          "2 EL Öl",
          "2 TL Currypulver",
          "1 TL Kreuzkümmel",
          "Salz"
        ],
        steps: [
          "Zwiebel, Knoblauch und Ingwer fein hacken. Rote Linsen in einem Sieb abspülen.",
          "Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Öl in einem Topf erhitzen. Zwiebel 4 Minuten andünsten, dann Knoblauch, Ingwer, Currypulver und Kreuzkümmel 1 Minute mitrösten.",
          "Linsen, Tomaten, Kokosmilch und so viel Wasser dazugeben, dass alles gut bedeckt ist. Aufkochen und 15 Minuten köcheln, bis die Linsen zerfallen.",
          "Blattspinat dazugeben und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Dal mit Jasminreis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Dal dickt ein. Mit einem Schluck Wasser aufwärmen, den Joghurt separat mitnehmen."
        ],
        note: "Die übrige halbe Dose Kokosmilch passt ins Kürbis-Curry oder lässt sich einfrieren."
      },
      {
        id: "ofenkuerbis-kichererbsen",
        name: "Ofen-Kürbis mit Kichererbsen, Feta und Joghurt-Dip",
        tags: ["vegetarisch"],
        time: "10 Min. + 35 Min. Ofen",
        minutes: 45,
        protein: 30,
        kcal: 825,
        items: [["kuerbis",800],["ruebli",4],["zwiebeln",2],["kichererbsen",2],["feta",200],["joghurt",250],["knoblauch",1],["walnuss",60],["zitronen",1],["couscous",200]],
        pantry: ["Olivenöl","Kreuzkümmel","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "800 g Butternut-Kürbis",
          "4 Rüebli",
          "2 Zwiebeln",
          "2 Dosen Kichererbsen",
          "200 g Feta",
          "250 g Joghurt nature",
          "1 Knoblauchzehe",
          "60 g Walnüsse",
          "1 Zitrone",
          "200 g Couscous",
          "3 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Butternut-Kürbis schälen und würfeln, Rüebli in Stängel und Zwiebeln in Schnitze schneiden.",
          "Kichererbsen abspülen, gut abtropfen lassen und mit dem Gemüse, Olivenöl, Kreuzkümmel, Paprikapulver und Salz mischen.",
          "Auf einem Blech mit Backpapier verteilen und 30 bis 35 Minuten backen, nach der Hälfte wenden.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Joghurt mit gepresstem Knoblauch, etwas Saft der Zitrone und Salz verrühren.",
          "Walnüsse grob hacken. Ofengemüse auf dem Couscous anrichten, Feta darüberbröseln und mit Walnüssen und Joghurt-Dip servieren.",
          "Für die Lunchboxen: Schmeckt kalt als Salat. Den Dip separat einpacken."
        ]
      },
      {
        id: "polenta-pilze-ei",
        name: "Cremige Polenta mit Pilzragout und Spiegelei",
        tags: ["italienisch","vegetarisch"],
        time: "30 Min.",
        minutes: 30,
        protein: 32,
        kcal: 680,
        items: [["polenta",250],["champignons",500],["eier",8],["zwiebeln",1],["knoblauch",2],["philadelphia",200],["grana",0.67],["kraeuter",0.5]],
        pantry: ["Weisswein","Gemüsebouillon","Butter","Olivenöl","Thymian","Salz","Pfeffer"],
        ingredients: [
          "250 g Polenta",
          "500 g Champignons",
          "8 Eier",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 dl Weisswein",
          "1 l Gemüsebouillon",
          "200 g Philadelphia Balance",
          "80 g Grana Padano gerieben",
          "2 EL Butter",
          "2 EL Olivenöl",
          "½ Topf Peterli",
          "Thymian, Salz, Pfeffer"
        ],
        steps: [
          "Gemüsebouillon in einem Topf aufkochen. Polenta unter Rühren einrieseln lassen und bei kleiner Hitze 10 bis 15 Minuten quellen lassen, öfter umrühren.",
          "Champignons in Scheiben schneiden, Zwiebel und Knoblauch fein hacken.",
          "Olivenöl in einer grossen Bratpfanne erhitzen und die Champignons 6 Minuten kräftig anbraten. Zwiebel, Knoblauch und Thymian 2 Minuten mitbraten.",
          "Mit Weisswein ablöschen, Philadelphia einrühren und 3 Minuten sämig köcheln. Salzen und pfeffern.",
          "Butter und Grana Padano unter die Polenta rühren.",
          "Eier in einer zweiten Pfanne als Spiegeleier braten.",
          "Polenta mit Pilzragout und Spiegelei anrichten und mit gehacktem Peterli bestreuen.",
          "Für die Lunchboxen: Eier für die Boxen hart kochen statt braten. Polenta mit einem Schluck Wasser aufwärmen."
        ],
        note: "Champignons: früh in der Woche kochen."
      },
      {
        id: "gnocchi-sorrentina",
        name: "Gnocchi alla sorrentina aus dem Ofen",
        tags: ["italienisch","vegetarisch"],
        time: "10 Min. + 20 Min. Ofen",
        minutes: 30,
        protein: 28,
        kcal: 770,
        items: [["gnocchi",1000],["agnesi",2],["mozzarella",2],["zucchetti",500],["grana",0.33]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "1000 g Gnocchi",
          "2 Gläser Tomatensauce (800 g)",
          "2 Mozzarella (300 g)",
          "500 g Zucchetti",
          "40 g Grana Padano gerieben",
          "1 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Zucchetti in kleine Würfel schneiden und in einer Bratpfanne in Olivenöl 4 Minuten anbraten.",
          "Tomatensauce dazugeben, mit Oregano und Pfeffer würzen und kurz aufkochen.",
          "Gnocchi in Salzwasser 2 Minuten vorkochen, bis sie aufsteigen, abtropfen lassen und mit der Sauce mischen.",
          "Alles in eine grosse Gratinform geben. Mozzarella in Stücke zupfen und mit Grana Padano darüber verteilen.",
          "In der Ofenmitte 15 bis 20 Minuten backen, bis der Käse goldbraun ist.",
          "Kurz ruhen lassen und servieren.",
          "Für die Lunchboxen: Direkt in der Box aufwärmen – der Käse wird wieder schön weich."
        ]
      },
      {
        id: "gemuese-lasagne",
        name: "Gemüselasagne mit Linsen-Bolognese und Ricottacreme",
        tags: ["italienisch","vegetarisch"],
        time: "40 Min. + 40 Min. Ofen",
        minutes: 80,
        protein: 46,
        kcal: 835,
        items: [["lasagne",250],["rotelinsen",200],["ruebli",2],["zucchetti",500],["zwiebeln",1],["knoblauch",2],["agnesi",1],["tomatendose",1],["ricotta",250],["magerquark",250],["mozzarella",1],["grana",0.33]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "250 g Lasagneblätter",
          "200 g rote Linsen",
          "2 Rüebli",
          "500 g Zucchetti",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Glas Tomatensauce (400 g)",
          "1 Dose gehackte Tomaten (400 g)",
          "250 g Ricotta",
          "250 g Magerquark",
          "1 Mozzarella (150 g)",
          "40 g Grana Padano gerieben",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel, Knoblauch und Rüebli fein hacken, Zucchetti in kleine Würfel schneiden. Rote Linsen abspülen.",
          "Olivenöl in einem Topf erhitzen und das Gemüse 6 Minuten andünsten. Linsen, Tomatensauce, Tomaten, Oregano und ein Glas Wasser dazugeben und 15 Minuten köcheln. Salzen und pfeffern.",
          "Ricotta mit Magerquark, der Hälfte des Grana Padano, Salz und Pfeffer glatt rühren. Ist die Creme zu dick, etwas Wasser beigeben.",
          "Ofen auf 200 °C vorheizen. In einer Gratinform abwechselnd Linsen-Bolognese, Lasagneblätter und Ricottacreme schichten und mit Bolognese abschliessen.",
          "Mozzarella zerzupfen und zusammen mit dem restlichen Grana Padano darauf verteilen.",
          "Mit Alufolie zugedeckt 25 Minuten backen, dann offen weitere 15 Minuten, bis die Oberfläche goldbraun ist.",
          "Vor dem Anschneiden 10 Minuten ruhen lassen.",
          "Für die Lunchboxen: Lasagne lässt sich gut portionieren und schmeckt aufgewärmt sogar noch besser."
        ]
      },
      {
        id: "poulet-reispfanne",
        name: "Poulet-Reispfanne mit Pimientos de Padrón und Erbsen",
        tags: ["poulet"],
        time: "40 Min.",
        minutes: 40,
        protein: 39,
        kcal: 710,
        items: [["pouletschenkel",600],["risottoreis",300],["padron",200],["erbsen",300],["peperoni",1],["zwiebeln",1],["knoblauch",2],["tomatendose",1],["zitronen",1]],
        pantry: ["Hühnerbouillon","geräuchertes Paprikapulver","Safran oder Kurkuma","Olivenöl","Salz","Pfeffer"],
        ingredients: [
          "600 g Poulet-Oberschenkel",
          "300 g Risottoreis",
          "200 g Pimientos de Padrón",
          "300 g tiefgekühlte Erbsen",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "1 Dose gehackte Tomaten (400 g)",
          "8 dl Hühnerbouillon",
          "1 Zitrone",
          "2 TL geräuchertes Paprikapulver",
          "1 Prise Safran oder Kurkuma",
          "3 EL Olivenöl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Poulet-Oberschenkel in mundgerechte Stücke schneiden (Knochen und Haut wenn nötig entfernen), salzen und mit der Hälfte des Paprikapulvers würzen.",
          "Zwiebel und Knoblauch hacken, Peperoni in Streifen schneiden.",
          "Olivenöl in einer grossen, weiten Pfanne erhitzen und das Poulet 6 Minuten goldbraun anbraten. Zwiebel, Knoblauch und Peperoni 3 Minuten mitbraten.",
          "Risottoreis, restliches Paprikapulver und Safran einrühren, Tomaten und heisse Hühnerbouillon dazugiessen.",
          "Ohne Rühren bei kleiner Hitze 18 Minuten köcheln. Nach 10 Minuten die Erbsen darüberstreuen.",
          "Pimientos de Padrón in einer kleinen Pfanne in wenig Öl 4 Minuten braten, bis sie Blasen werfen, und mit grobem Salz bestreuen.",
          "Reispfanne mit den Pimientos und Schnitzen der Zitrone servieren.",
          "Für die Lunchboxen: Mit einem Spritzer Wasser aufwärmen. Schmeckt auch lauwarm."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Poulet-Oberschenkel aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "suesskartoffel-chili",
        name: "Süsskartoffel-Chili sin Carne mit Reis und Joghurt",
        tags: ["vegetarisch"],
        time: "40 Min.",
        minutes: 40,
        protein: 20,
        kcal: 680,
        items: [["suesskartoffeln",800],["kidney",2],["tomatendose",2],["peperoni",1],["zwiebeln",1],["knoblauch",2],["joghurt",250],["jasminreis",250]],
        pantry: ["Olivenöl","Kreuzkümmel","Paprikapulver","Chilipulver","Salz"],
        ingredients: [
          "800 g Süsskartoffeln",
          "2 Dosen Kidneybohnen",
          "2 Dosen gehackte Tomaten (800 g)",
          "1 Peperoni",
          "1 Zwiebel",
          "2 Knoblauchzehen",
          "250 g Joghurt nature",
          "250 g Jasminreis",
          "2 EL Olivenöl",
          "2 TL Kreuzkümmel",
          "2 TL Paprikapulver",
          "1 TL Chilipulver",
          "Salz"
        ],
        steps: [
          "Zwiebel und Knoblauch hacken, Peperoni würfeln. Süsskartoffeln schälen und in 1,5 cm grosse Würfel schneiden.",
          "Olivenöl in einem Topf erhitzen. Zwiebel, Knoblauch und Peperoni 5 Minuten andünsten, dann Kreuzkümmel, Paprikapulver und Chilipulver 1 Minute mitrösten.",
          "Süsskartoffeln, Tomaten und einen Becher Wasser dazugeben. Zugedeckt 20 Minuten köcheln.",
          "Inzwischen Jasminreis mit der doppelten Menge Wasser und Salz aufkochen und zugedeckt bei kleinster Hitze 12 Minuten garen.",
          "Kidneybohnen abspülen, unter das Chili mischen und 5 Minuten mitköcheln. Mit Salz abschmecken.",
          "Chili mit Reis und einem Klecks Joghurt servieren.",
          "Für die Lunchboxen: Chili wird über Nacht noch würziger. Joghurt separat einpacken."
        ]
      },
      {
        id: "kichererbsen-wraps",
        name: "Knusprige Kichererbsen-Wraps mit Kräuter-Quark",
        tags: ["vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 32,
        kcal: 690,
        items: [["wraps",8],["kichererbsen",2],["magerquark",250],["cottage",200],["cherry",250],["ruebli",2],["kraeuter",0.5],["zitronen",1]],
        pantry: ["Olivenöl","Paprikapulver","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "8 Weizentortillas",
          "2 Dosen Kichererbsen",
          "250 g Magerquark",
          "200 g Cottage Cheese",
          "250 g Cherrytomaten",
          "2 Rüebli",
          "½ Topf Peterli",
          "1 Zitrone",
          "2 EL Olivenöl",
          "1 TL Paprikapulver",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Kichererbsen abspülen und gut trocken tupfen.",
          "Olivenöl in einer Bratpfanne erhitzen und die Kichererbsen mit Paprikapulver, Kreuzkümmel und Salz 8 Minuten knusprig braten.",
          "Magerquark mit Cottage Cheese, gehacktem Peterli, abgeriebener Schale und etwas Saft der Zitrone, Salz und Pfeffer verrühren.",
          "Rüebli grob raffeln, Cherrytomaten vierteln.",
          "Weizentortillas in einer trockenen Pfanne kurz erwärmen.",
          "Tortillas mit dem Kräuter-Quark bestreichen, Kichererbsen, Rüebli und Cherrytomaten darauf verteilen und einrollen.",
          "Für die Lunchboxen: Füllung und Tortillas getrennt einpacken und erst vor dem Essen rollen, dann bleibt alles knusprig."
        ]
      },
      {
        id: "spaghetti-broccoli-bohnen",
        name: "Spaghetti mit Broccoli, weissen Bohnen und Zitronenbröseln",
        tags: ["italienisch","vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 30,
        kcal: 720,
        items: [["spaghetti",400],["broccoli",800],["bohnen",1],["knoblauch",3],["zitronen",1],["grana",0.67]],
        pantry: ["Paniermehl","Olivenöl","Chili","Salz","Pfeffer"],
        ingredients: [
          "400 g Spaghetti",
          "800 g Broccoli",
          "1 Dose weisse Bohnen",
          "3 Knoblauchzehen",
          "1 Zitrone",
          "80 g Grana Padano gerieben",
          "4 EL Paniermehl",
          "4 EL Olivenöl",
          "Chili, Salz, Pfeffer"
        ],
        steps: [
          "Broccoli in kleine Röschen teilen, den Strunk schälen und würfeln.",
          "Spaghetti in reichlich Salzwasser kochen, 4 Minuten vor Ende den Broccoli dazugeben. Eine Tasse Kochwasser aufheben, dann abgiessen.",
          "Inzwischen Paniermehl in einer Pfanne in etwas Olivenöl goldbraun rösten, mit abgeriebener Schale der Zitrone mischen und herausnehmen.",
          "Restliches Öl erhitzen. Knoblauch in Scheiben und Chili 1 Minute andünsten, abgespülte weisse Bohnen 2 Minuten mitbraten.",
          "Spaghetti, Broccoli und etwas Kochwasser dazugeben, gut schwenken und einen Teil des Broccolis zerdrücken, damit eine Sauce entsteht.",
          "Mit Grana Padano, Saft der Zitrone und Pfeffer abschmecken und mit den Bröseln bestreuen.",
          "Für die Lunchboxen: Brösel separat einpacken. Die Pasta mit einem Schluck Wasser aufwärmen."
        ]
      },
      {
        id: "gefuellte-peperoni",
        name: "Gefüllte Peperoni mit Couscous, Kichererbsen und Feta",
        tags: ["vegetarisch"],
        time: "20 Min. + 35 Min. Ofen",
        minutes: 55,
        protein: 32,
        kcal: 740,
        items: [["peperoni",4],["couscous",200],["kichererbsen",1],["feta",400],["sugo",1],["zwiebeln",1],["knoblauch",1],["kraeuter",0.5],["joghurt",250]],
        pantry: ["Olivenöl","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "4 Peperoni",
          "200 g Couscous",
          "1 Dose Kichererbsen",
          "400 g Feta",
          "1 Glas Sugo Basilikum (500 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "½ Topf Peterli",
          "250 g Joghurt nature",
          "2 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Peperoni längs halbieren und entkernen.",
          "Couscous mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Zwiebel und Knoblauch hacken und in Olivenöl 4 Minuten andünsten. Abgespülte Kichererbsen und Kreuzkümmel 2 Minuten mitbraten.",
          "Couscous, Kichererbsen, gehackten Peterli und die Hälfte des Fetas mischen, salzen und pfeffern.",
          "Sugo in eine Gratinform giessen, Peperoni hineinsetzen und mit der Couscousmasse füllen. Restlichen Feta darüberbröseln.",
          "Zugedeckt 20 Minuten, dann offen 15 Minuten backen, bis die Peperoni weich sind.",
          "Mit Joghurt servieren.",
          "Für die Lunchboxen: Peperoni mit etwas Sauce einpacken. Schmeckt aufgewärmt und lauwarm."
        ]
      },
      {
        id: "rind-stroganoff",
        name: "Rinds-Stroganoff mit Champignons und Fusilli",
        tags: ["rind","schnell"],
        time: "25 Min.",
        minutes: 25,
        protein: 43,
        kcal: 660,
        items: [["rindchinoise",400],["champignons",500],["zwiebeln",1],["fusilli",400],["philadelphia",200],["kraeuter",0.5]],
        pantry: ["Gemüsebouillon","Paprikapulver","Senf","Öl","Salz","Pfeffer"],
        ingredients: [
          "400 g Rindfleisch (Fondue Chinoise), tiefgekühlt",
          "500 g Champignons",
          "1 Zwiebel",
          "400 g Fusilli",
          "200 g Philadelphia Balance",
          "2 dl Gemüsebouillon",
          "1 EL Paprikapulver",
          "1 EL Senf",
          "½ Topf Peterli",
          "2 EL Öl",
          "Salz, Pfeffer"
        ],
        steps: [
          "Fusilli in reichlich Salzwasser al dente kochen und abgiessen.",
          "Rindfleisch in feine Streifen schneiden, Champignons in Scheiben und Zwiebel in feine Streifen.",
          "Öl in einer grossen Bratpfanne stark erhitzen, Rindfleisch portionsweise 1 bis 2 Minuten scharf anbraten, salzen und herausnehmen.",
          "Champignons und Zwiebel in der gleichen Pfanne 6 Minuten braten, dann Paprikapulver kurz mitrösten.",
          "Gemüsebouillon, Senf und Philadelphia einrühren und 3 Minuten köcheln lassen.",
          "Fleisch nur kurz in der Sauce erwärmen, mit Salz und Pfeffer abschmecken und mit Fusilli und gehacktem Peterli servieren.",
          "Für die Lunchboxen: Fusilli und Stroganoff gemischt einpacken und mit einem Schluck Wasser aufwärmen."
        ],
        note: "Tiefgekühlt einkaufen. Champignons möglichst früh in der Woche verwenden.",
        prep: [{"daysBefore":1,"text":"Rindfleisch (Fondue Chinoise) aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "ofen-frittata",
        name: "Ofen-Frittata mit Kartoffeln, Zucchetti und Ricotta",
        tags: ["italienisch","vegetarisch"],
        time: "15 Min. + 25 Min. Ofen",
        minutes: 40,
        protein: 40,
        kcal: 730,
        items: [["eier",10],["kartoffeln",800],["zucchetti",500],["zwiebeln",1],["ricotta",250],["grana",0.67],["brot",0.5]],
        pantry: ["Olivenöl","Oregano","Salz","Pfeffer"],
        ingredients: [
          "10 Eier",
          "800 g Kartoffeln",
          "500 g Zucchetti",
          "1 Zwiebel",
          "250 g Ricotta",
          "80 g Grana Padano gerieben",
          "½ Ruchbrot",
          "2 EL Olivenöl",
          "Oregano, Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 200 °C vorheizen. Kartoffeln schälen, in dünne Scheiben schneiden und in Salzwasser 6 Minuten vorkochen, abgiessen.",
          "Zucchetti grob raffeln, leicht salzen und nach 5 Minuten gut ausdrücken. Zwiebel in feine Streifen schneiden.",
          "Olivenöl in einer ofenfesten Bratpfanne erhitzen und Zwiebel und Kartoffeln 5 Minuten anbraten. Ohne ofenfeste Pfanne alles danach in eine Gratinform geben.",
          "Eier mit Ricotta, Grana Padano, Oregano, Salz und Pfeffer verquirlen und die Zucchetti untermischen.",
          "Eiermasse über die Kartoffeln giessen und 2 Minuten auf dem Herd stocken lassen.",
          "Im Ofen 20 bis 25 Minuten backen, bis die Frittata fest und goldbraun ist. Mit Ruchbrot servieren.",
          "Für die Lunchboxen: Kalt in Stücke schneiden – ideal als Sandwich mit Ruchbrot."
        ]
      },
      {
        id: "couscous-orangen-feta",
        name: "Couscous-Salat mit Kichererbsen, Orangen, Fenchel und Feta",
        tags: ["vegetarisch","schnell"],
        time: "20 Min.",
        minutes: 20,
        protein: 30,
        kcal: 830,
        items: [["couscous",300],["kichererbsen",2],["orangen",3],["feta",200],["fenchel",2],["walnuss",60],["fruehlingszw",1],["kraeuter",0.5],["zitronen",1]],
        pantry: ["Olivenöl","Kreuzkümmel","Salz","Pfeffer"],
        ingredients: [
          "300 g Couscous",
          "2 Dosen Kichererbsen",
          "3 Orangen",
          "200 g Feta",
          "2 Fenchel",
          "60 g Walnüsse",
          "1 Bund Frühlingszwiebeln",
          "½ Topf Peterli",
          "1 Zitrone",
          "4 EL Olivenöl",
          "1 TL Kreuzkümmel",
          "Salz, Pfeffer"
        ],
        steps: [
          "Couscous in eine Schüssel geben, mit gleich viel kochendem Salzwasser übergiessen, zugedeckt 5 Minuten quellen lassen und auflockern.",
          "Kichererbsen abspülen. Fenchel fein hobeln, Frühlingszwiebeln in Ringe schneiden und Peterli hacken.",
          "Orangen schälen, in Stücke schneiden und den Saft auffangen. Walnüsse grob hacken und in einer trockenen Pfanne 3 Minuten rösten.",
          "Für die Sauce Orangensaft, Saft der Zitrone, Olivenöl, Kreuzkümmel, Salz und Pfeffer verrühren.",
          "Couscous mit Kichererbsen, Fenchel, Frühlingszwiebeln, Orangen und Sauce mischen.",
          "Feta darüberbröseln und mit Walnüssen und Peterli bestreuen.",
          "Für die Lunchboxen: Perfekt kalt. Walnüsse separat einpacken, damit sie knusprig bleiben."
        ]
      },
      {
        id: "polpette-al-sugo",
        name: "Polpette al sugo mit Kartoffelstock und Broccoli",
        tags: ["italienisch","rind"],
        time: "30 Min. + 30 Min. Köcheln",
        minutes: 60,
        protein: 43,
        kcal: 835,
        items: [["rinderhack",500],["eier",1],["grana",0.33],["agnesi",2],["zwiebeln",1],["knoblauch",1],["kartoffeln",1000],["broccoli",500],["kraeuter",0.5]],
        pantry: ["Paniermehl","Milch","Butter","Olivenöl","Muskat","Salz","Pfeffer"],
        ingredients: [
          "500 g Rindshackfleisch",
          "1 Ei",
          "4 EL Paniermehl",
          "40 g Grana Padano gerieben",
          "2 Gläser Tomatensauce (800 g)",
          "1 Zwiebel",
          "1 Knoblauchzehe",
          "1000 g Kartoffeln",
          "2 dl Milch",
          "1 EL Butter",
          "500 g Broccoli",
          "½ Topf Peterli",
          "2 EL Olivenöl",
          "Muskat, Salz, Pfeffer"
        ],
        steps: [
          "Zwiebel und Knoblauch fein hacken. Die Hälfte davon mit Rindshackfleisch, Ei, Paniermehl, Grana Padano, gehacktem Peterli, Salz und Pfeffer gut vermengen.",
          "Mit nassen Händen walnussgrosse Polpette formen.",
          "Olivenöl in einem weiten Topf erhitzen und die Polpette rundum 6 Minuten anbraten, dann herausnehmen.",
          "Restliche Zwiebel und Knoblauch im Topf 2 Minuten andünsten, Tomatensauce und einen Schluck Wasser dazugeben. Polpette hineinlegen und zugedeckt 25 Minuten sanft köcheln.",
          "Inzwischen Kartoffeln schälen, in Stücke schneiden und in Salzwasser 20 Minuten weich kochen.",
          "Kartoffeln abgiessen und mit Milch und Butter zu Stock stampfen, mit Muskat und Salz würzen.",
          "Broccoli in Röschen teilen, 5 Minuten in Salzwasser garen und alles zusammen servieren.",
          "Für die Lunchboxen: Polpette mit Sauce auf den Kartoffelstock geben und zusammen aufwärmen."
        ],
        note: "Frisches Fleisch: am Samstag nach dem Einkauf einfrieren, ausser du kochst es am Montag oder Dienstag.",
        prep: [{"daysBefore":1,"text":"Rindshackfleisch aus dem Tiefkühler in den Kühlschrank legen"}]
      },
      {
        id: "ofen-patatli-cottage",
        name: "Ofen-Patatli mit Pimientos, Kräuter-Cottage und Spiegelei",
        tags: ["vegetarisch"],
        time: "10 Min. + 30 Min. Ofen",
        minutes: 40,
        protein: 41,
        kcal: 745,
        items: [["patatli",1800],["padron",200],["cottage",400],["magerquark",250],["eier",8],["kraeuter",0.5],["knoblauch",1]],
        pantry: ["Olivenöl","Paprikapulver","Salz","Pfeffer"],
        ingredients: [
          "1800 g Kartoffeln Patatli",
          "200 g Pimientos de Padrón",
          "400 g Cottage Cheese",
          "250 g Magerquark",
          "8 Eier",
          "½ Topf Peterli",
          "1 Knoblauchzehe",
          "3 EL Olivenöl",
          "1 TL Paprikapulver",
          "Salz, Pfeffer"
        ],
        steps: [
          "Ofen auf 220 °C vorheizen. Patatli halbieren, mit Olivenöl, Paprikapulver und Salz mischen und auf einem Blech verteilen.",
          "30 Minuten backen, bis sie goldbraun sind, nach der Hälfte wenden.",
          "Cottage Cheese mit Magerquark, gepresstem Knoblauch, gehacktem Peterli, Salz und Pfeffer verrühren.",
          "Pimientos de Padrón für die letzten 8 Minuten mit aufs Blech geben.",
          "Eier in einer Bratpfanne als Spiegeleier braten.",
          "Patatli und Pimientos mit dem Kräuter-Cottage und den Spiegeleiern anrichten und mit grobem Salz bestreuen.",
          "Für die Lunchboxen: Eier hart kochen statt braten. Patatli kurz im Ofen oder in der Pfanne aufwärmen, den Dip kalt dazu."
        ]
      }
    ],
    defaultSel: {"mo":"lachs-zitronen-pasta","di":"linsen-dal","mi":"pasta-fagioli","do":"suesskartoffel-chili","fr":"pasta-piselli","sa":"gefuellte-peperoni","so":"pollo-cacciatora"}
  }
];
