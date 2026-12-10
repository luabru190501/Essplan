/* Wochendaten für «Unser Essplan».
   Jede Woche wird oben eine neue Woche eingefügt. Höchstens 4 Wochen behalten, die älteste unten löschen. */
const WOCHEN = [
  {
    "id": "2026-KW51",
    "start": "2026-12-14",
    "label": "Woche ab Mo 14.12. · Grosseinkauf Sa 12.12. · Migros-Aktionen bis Mi 16.12.",
    "updated": "Preise Stand 10.12.2026, Kanton Zürich. Die Aktionsseiten von Migros und Aldi waren heute nicht abrufbar, deshalb sind alle Preise geschätzt (Aktionen bitte im Laden prüfen). Die Auswahl besteht aus bewährten Rezepten von Fooby und GialloZafferano sowie eigenen Rezepten, in eigenen Worten.",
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
        "cat": "vorrat",
        "approx": true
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
        "cat": "kuehl",
        "approx": true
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
      "gnocchi47": {
        "name": "Anna's Best Gnocchi Caprese",
        "label": "2 × 400 g",
        "store": "Migros",
        "unit": "g",
        "pack": 800,
        "price": 7.9,
        "cat": "kuehl",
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
        "cat": "vorrat",
        "approx": true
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
        "id": "gnocchi-gratin",
        "name": "Gnocchi-Gratin mit Aubergine und Mozzarella",
        "tags": [
          "italienisch",
          "vegetarisch",
          "schnell"
        ],
        "time": "30 Min.",
        "minutes": 30,
        "protein": 24,
        "kcal": 690,
        "items": [
          [
            "gnocchi47",
            800
          ],
          [
            "aubergine",
            1
          ],
          [
            "tomaten",
            2
          ],
          [
            "bohnen",
            1
          ],
          [
            "mozzarella",
            2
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
          "Oregano",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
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
        "steps": [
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
        "id": "lachs-walnuss-orange",
        "name": "Ofenlachs mit Walnusskruste, Orangen-Dressing und Couscous",
        "tags": [
          "fisch"
        ],
        "time": "15 Min. + 20 Min. Ofen",
        "minutes": 35,
        "protein": 41,
        "kcal": 810,
        "items": [
          [
            "lachs",
            500
          ],
          [
            "orangen",
            2
          ],
          [
            "zitronen",
            1
          ],
          [
            "walnuss",
            60
          ],
          [
            "grana",
            0.33
          ],
          [
            "couscous",
            250
          ],
          [
            "broccoli",
            500
          ]
        ],
        "pantry": [
          "Butter",
          "Honig",
          "Gemüsebouillon",
          "Olivenöl",
          "Salz",
          "Pfeffer"
        ],
        "ingredients": [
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
        "steps": [
          "Ofen auf 200 °C vorheizen. Walnüsse grob hacken und mit Grana Padano, Butter und einer Prise Salz zwischen den Fingern zu Streuseln verreiben.",
          "Lachsfilet in gleich grosse Stücke schneiden, auf ein Blech mit Backpapier legen, mit Honig bestreichen, salzen und die Streusel darauf verteilen.",
          "Broccoli in Röschen teilen, mit einem Teil des Olivenöls und Salz mischen und neben den Lachs legen. Alles 18 bis 20 Minuten in der Ofenmitte backen.",
          "Couscous in eine Schüssel geben, mit kochender Gemüsebouillon übergiessen, zudecken und 5 Minuten quellen lassen. Mit einer Gabel auflockern.",
          "Von einer der Orangen etwas Schale abreiben. Orangen schälen, in Stücke schneiden und den Saft auffangen.",
          "Orangensaft mit Saft der Zitrone, restlichem Öl, Salz und Pfeffer verrühren und die Orangenstücke dazugeben.",
          "Couscous mit Broccoli und Lachs anrichten und das Dressing darüberträufeln.",
          "Für die Lunchboxen: Der Lachs schmeckt auch kalt. Das Dressing in ein kleines Glas füllen und erst vor dem Essen darübergeben."
        ],
        "source": {
          "name": "Fooby",
          "url": "https://fooby.ch/en/recipes/28868/salmon-fillet-with-orange-dressing"
        },
        "note": "Frischer Fisch: am Montag oder Dienstag kochen."
      }
    ],
    "defaultSel": {
      "mo": "poulet-reispfanne",
      "di": "penne-aubergine",
      "mi": "pasta-ceci",
      "do": "gnocchi-gratin",
      "fr": "linsen-bolognese",
      "sa": "gefuellte-peperoni",
      "so": "suesskartoffel-chili"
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
