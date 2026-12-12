// ===== Speisekarte & Getränkekarte – Sapore Italiano (Stand: aktuelle Karte) =====
// Preise ändern: einfach die Zahl anpassen (Punkt statt Komma, z. B. 7.5 = 7,50 €).
// Speisen:   [Nummer, Kategorie, Name, Preis, Beschreibung, Sonderart, [Zutaten für "ohne …"]]
//            Sonderart: "" oder "blech" = Pizzablech, "steak" = Garstufe abfragen
//            Zutaten: nur diese erscheinen als "ohne …"-Knopf (leere Liste = keine "ohne"-Knöpfe)
// Getränke:  [Nummer, Kategorie, Name, Preis ODER [[Größe, Preis], ...], Info, [Auswahl-Titel, [Optionen]]]
window.MENU = {
  foodCats: [["piz","Pizza"],["pas","Pasta"],["ant","Vorspeisen"],["sup","Suppen"],["sal","Salate"],["fis","Fisch"],["fle","Fleisch"],["des","Dessert"]],
  drinkCats: [["soft","Alkoholfrei"],["bier","Bier"],["hot","Heiß"],["wein","Wein & Sekt"],["aper","Aperitif"],["spir","Spirituosen"]],

  // Optionen, die beim Bestellen abgefragt werden
  options: {
    pizzaSmallLabel: "Ø 24 cm", pizzaSmallDiscount: 1.0,          // Pizza auch in 24 cm je 1,00 € weniger
    extrasPremium: ["Parmaschinken","Gamberetti","Hähnchen","Lachs"], extrasPremiumPrice: 3.0,
    extrasNormal: ["Salami","Schinken","Pilze","Zwiebeln","Paprika","Oliven","Peperoni","Knoblauch","Thunfisch","Ananas","Mozzarella","Spinat","Rucola","Ei","Artischocken","Broccoli","Krabben"], extrasNormalPrice: 1.7,
    blechExtraPrice: 5.5,
    pastaSauces: ["Tomatensoße","Sahnesoße","Tomatensahnesoße","Currysahnesoße"],  // Soße als Zusatz bei allen Pasta-Gerichten
    pastaSaucePrice: 0,                                            // Aufpreis je Soße (0 = ohne Aufpreis) – Chef kann es im Reiter „Karte“ ändern                                          // Pizzablech: jede weitere Zutat
    pastaOhne: ["Tomatensoße","Sahnesoße","Tomatensahnesoße","Currysahnesoße"],  // bei ALLEN Pasta-Gerichten als "ohne …"-Knopf
    dressings: ["Joghurt","Cocktail","Essig-Öl","Balsamico"], saladSmallDiscount: 1.0,
    soupBread: ["mit Brot","ohne Brot"],  // Auswahl bei allen Suppen (im Preis enthalten)
    // Hinweise laut „Website Überarbeitung.pdf“ (Vorgaben des Chefs)
    pizzaNotes: ["knusprig","extra scharf","geschnitten","für Kinder"],   // alle Pizzen
    paneNotes: ["extra scharf","geschnitten","für Kinder"],                // 6 Pizza Pane con Aglio
    dessertNotes: { 117: ["alkoholfrei","mit Kaffee"], 118: ["alkoholfrei"], 119: [] },  // Tiramisu, Panna Cotta, Zabaglione
    itemInfo: {                                                             // Info für den Kellner (kein Bestell-Hinweis)
      118: "Nicht laktosefrei – bei Laktose bitte den Gast darauf hinweisen",
      119: "Enthält Alkohol – alkoholfrei nicht möglich"
    },
    fishSides: ["Pasta","Salat","gegrilltes Gemüse"],  // Beilage bei allen Fisch- UND Fleischgerichten (im Preis enthalten)
    steakCooking: ["Blutig","Medium","Durch"]
  },

  food: [
    // Suppen
    [1,"sup","Zuppa di Pommodoro",5.5,"Tomatencremesuppe mit Sahne","",["Sahne"]],
    [2,"sup","Zuppa di Verdura",5.5,"Gemüsesuppe","",[]],
    [3,"sup","Zuppa di Spinaci",5.5,"Spinatsuppe mit Sahne","",["Sahne"]],
    [4,"sup","Zuppa di Pesce",7,"Fischsuppe","",[]],
    [5,"sup","Zuppa di Pollo",6.5,"Hühnersuppe","",[]],
    // Vorspeisen
    [6,"ant","Pizza Pane con Aglio",4.9,"Pizzabrot mit Knoblauch","",["Knoblauch"]],
    [7,"ant","Pizza Brötchen",5.5,"","",[]],
    [8,"ant","Bruschetta Tradizionale",5.9,"Geröstetes Brot mit frischen Tomaten, Knoblauch und Basilikum","",["Tomaten","Knoblauch","Basilikum"]],
    [9,"ant","Bruschetta Capricciosa",5.9,"Geröstetes Brot mit Kapern, Oliven, Sardellen und Thunfischcreme","",["Kapern","Oliven","Sardellen","Thunfischcreme"]],
    [10,"ant","Antipasto Rustico",11,"Gegrilltes Gemüse, Parmaschinken, Oliven, Parmesan","",["Gegrilltes Gemüse","Parmaschinken","Oliven","Parmesan"]],
    [11,"ant","Tricolore Italiano",10,"Frische Tomaten, Mozzarella, Basilikum","",["Tomaten","Mozzarella","Basilikum"]],
    [12,"ant","Lumaca Aglio",9,"Schnecken mit Knoblauch und Sahnesoße","",["Knoblauch","Sahnesoße"]],
    [13,"ant","Lumaca Provenzial",9.5,"Schnecken mit Tomaten, Sahnesoße, Kräuter der Provence","",["Tomaten","Sahnesoße","Kräuter der Provence"]],
    [14,"ant","Carpaccio di Manzo",12.5,"Rinder-Carpaccio","",[]],
    [15,"ant","Vitello Tonnato",13,"Hauchdünnes Kalbfleisch in Thunfischsoße","",[]],
    [16,"ant","Melanzana Parmigiana",8,"Auberginen-Auflauf","",[]],
    // Salate
    [17,"sal","Insalata Verde e Rucola",5,"Grüner Salat mit Rucola","",["Rucola"]],
    [18,"sal","Insalata di Pomodoro",6.5,"Tomatensalat mit Zwiebeln","",["Zwiebeln"]],
    [19,"sal","Insalata Mista",7,"Gemischter Salat mit Gurken, Tomaten und Zwiebeln","",["Gurken","Tomaten","Zwiebeln"]],
    [20,"sal","Insalata Prosciutto e Formaggio",9.5,"Tomaten, Gurken, gekochter Schinken, Mozzarella","",["Tomaten","Gurken","Schinken","Mozzarella"]],
    [21,"sal","Insalata della Casa",12.5,"Tomaten, Gurken, Schinken, Mozzarella, Artischocken, Paprika, Thunfisch, Ei, Oliven","",["Tomaten","Gurken","Schinken","Mozzarella","Artischocken","Paprika","Thunfisch","Ei","Oliven"]],
    [22,"sal","Insalata Campagnola",13.5,"Tomaten, Gurken, Hähnchen, gebratene Pilze","",["Tomaten","Gurken","Hähnchen","Pilze"]],
    [23,"sal","Insalata di Salmone e Gamberi",14,"Rucola, Tomaten, Gurken, gebratener Lachs, Garnelen, Zucchinistreifen","",["Rucola","Tomaten","Gurken","Lachs","Garnelen","Zucchini"]],
    [24,"sal","Insalata Verdure e Parmigiano",12,"Rucola, Tomaten, Gurken, gegrilltes Gemüse, Parmesan","",["Rucola","Tomaten","Gurken","Gegrilltes Gemüse","Parmesan"]],
    [25,"sal","Insalata Tonno",11.5,"Zwiebeln, Thunfisch, Oliven, Paprika, Tomaten, Gurken, Ei","",["Zwiebeln","Thunfisch","Oliven","Paprika","Tomaten","Gurken","Ei"]],
    // Pizza 28 cm
    [26,"piz","Pizza Margherita",6.9,"Tomatensauce, Käse","",["Tomatensoße","Käse"]],
    [27,"piz","Pizza Salami",7.9,"Tomatensauce, Käse, Salami","",["Tomatensoße","Käse","Salami"]],
    [28,"piz","Pizza Prosciutto",7.9,"Tomatensauce, Käse, Schinken","",["Tomatensoße","Käse","Schinken"]],
    [29,"piz","Pizza Cipolla",7.9,"Tomatensauce, Käse, Zwiebeln","",["Tomatensoße","Käse","Zwiebeln"]],
    [30,"piz","Pizza Funghi",7.5,"Tomatensauce, Käse, Pilze","",["Tomatensoße","Käse","Pilze"]],
    [31,"piz","Pizza Tonno",8.5,"Tomatensauce, Käse, Thunfisch","",["Tomatensoße","Käse","Thunfisch"]],
    [32,"piz","Pizza Paprika",7.5,"Tomatensauce, Käse, Paprika","",["Tomatensoße","Käse","Paprika"]],
    [33,"piz","Pizza Caprese",8.5,"Frische Tomaten, Mozzarella, Balsamico","",["Tomaten","Mozzarella","Balsamico"]],
    [34,"piz","Pizza Parmigiana",9.5,"Tomatensauce, Käse, Auberginen, Basilikum, Parmesan","",["Tomatensoße","Käse","Auberginen","Basilikum","Parmesan"]],
    [35,"piz","Pizza Broccoli",8.5,"Broccoli, Knoblauch","",["Broccoli","Knoblauch"]],
    [36,"piz","Pizza Genovese",9,"Tomatensauce, Käse, Schinken, Pilze","",["Tomatensoße","Käse","Schinken","Pilze"]],
    [37,"piz","Pizza Sopresa",9,"Tomatensauce, Käse, Salami, Pilze, Paprika","",["Tomatensoße","Käse","Salami","Pilze","Paprika"]],
    [38,"piz","Pizza Capricciosa",9.5,"Tomatensauce, Käse, Schinken, Artischocken, Thunfisch","",["Tomatensoße","Käse","Schinken","Artischocken","Thunfisch"]],
    [39,"piz","Pizza Salmone",12.5,"Tomatensauce, Käse, Lachs","",["Tomatensoße","Käse","Lachs"]],
    [40,"piz","Pizza Scampi",12.5,"Tomatensauce, Käse, Krabben","",["Tomatensoße","Käse","Krabben"]],
    [41,"piz","Pizza al Pollo",11.5,"Tomatensauce, Käse, Hähnchen, frische Tomaten, Basilikum","",["Tomatensoße","Käse","Hähnchen","frische Tomaten","Basilikum"]],
    [42,"piz","Pizza Parma",12.5,"Tomatensauce, Käse, Parmaschinken, Rucola, Parmesan","",["Tomatensoße","Käse","Parmaschinken","Rucola","Parmesan"]],
    [43,"piz","Pizza Rucola",9,"Tomatensauce, Käse, Rucola, Parmesan","",["Tomatensoße","Käse","Rucola","Parmesan"]],
    [44,"piz","Pizza Spinaci",8.5,"Tomatensauce, Käse, Spinat, Knoblauch","",["Tomatensoße","Käse","Spinat","Knoblauch"]],
    [45,"piz","Pizza Vegetaria",9,"Tomatensauce, Käse, Artischocken, Broccoli, Pilze","",["Tomatensoße","Käse","Artischocken","Broccoli","Pilze"]],
    [46,"piz","Pizza Marinara",12,"Tomatensauce, Käse, Meeresfrüchte, Knoblauch","",["Tomatensoße","Käse","Meeresfrüchte","Knoblauch"]],
    [47,"piz","Pizza Diavolo",12,"Tomatensauce, Käse, Salami, Schinken, Pilze, Paprika, Peperoni","",["Tomatensoße","Käse","Salami","Schinken","Pilze","Paprika","Peperoni"]],
    [48,"piz","Pizza Pugliese",10.5,"Tomatensauce, Käse, Zwiebeln, Oliven, Sardellenfilet, Kapern","",["Tomatensoße","Käse","Zwiebeln","Oliven","Sardellen","Kapern"]],
    [49,"piz","Pizza Quattro Stagioni",10.5,"Tomatensauce, Käse, Salami, Schinken, Artischocken, Pilze","",["Tomatensoße","Käse","Salami","Schinken","Artischocken","Pilze"]],
    [50,"piz","Pizza Quattro Formaggi",10,"Tomatensauce, 4 Käsesorten","",["Tomatensoße"]],
    [51,"piz","Pizza Sanleo",10.5,"Tomatensauce, Käse, Ei, Schinken, Zwiebeln","",["Tomatensoße","Käse","Ei","Schinken","Zwiebeln"]],
    [52,"piz","Pizza Sapore Italiano",13.5,"Tomatensauce, Käse, Hähnchen, Erbsen, Pilze, Currysauce","",["Tomatensoße","Käse","Hähnchen","Erbsen","Pilze","Currysoße"]],
    [53,"piz","Pizza Hawaii",9,"Tomatensauce, Käse, Schinken, Ananas","",["Tomatensoße","Käse","Schinken","Ananas"]],
    [54,"piz","Pizza Calzone",11.5,"Tomatensauce, Käse, Salami, Aubergine, Schinken, Zucchini","",["Tomatensoße","Käse","Salami","Aubergine","Schinken","Zucchini"]],
    [119,"piz","Pizzablech Margherita",24,"Pizza-Angebot · jede weitere Zutat 5,50 €","blech",["Tomatensoße","Käse"]],
    // Pasta
    [55,"pas","Spaghetti Aglio, Olio e Peperoncino",9.5,"Knoblauch, Olivenöl, Peperoni","",["Knoblauch","Peperoni"]],
    [56,"pas","Spaghetti Carbonara",10.5,"Guanciale, Ei, Pfeffer, Hartkäse","",["Guanciale","Ei","Pfeffer","Hartkäse"]],
    [57,"pas","Spaghetti Bolognese",9.5,"Rinderhackfleisch","",[]],
    [58,"pas","Spaghetti Marinara",12.5,"Meeresfrüchte, Tomatensauce","",[]],
    [59,"pas","Spaghetti Spinaci",9.5,"Spinat, Knoblauch, Tomatensahnesauce","",["Spinat","Knoblauch"]],
    [60,"pas","Spaghetti al Tonno",11.5,"Thunfisch, Zwiebeln, Kapern, Tomatensauce","",["Zwiebeln","Kapern"]],
    [61,"pas","Spaghetti al Pesto",8.5,"Basilikum-Pesto","",[]],
    [62,"pas","Spaghetti Sapore Italiano",11.5,"Zucchini, Knoblauch, Walnuss, Rucola in Tomatensauce","",["Zucchini","Knoblauch","Walnuss","Rucola"]],
    [63,"pas","Spaghetti con Gamberoni",14.5,"Riesengarnelen, Knoblauch, Tomatensauce","",["Knoblauch"]],
    [64,"pas","Penne Arrabiata",9.5,"Tomatensauce, Knoblauch, Peperoni, Basilikum","",["Knoblauch","Peperoni","Basilikum"]],
    [65,"pas","Penne al Salmone",13.5,"Lachs, Spinat, Knoblauch, Tomatensahnesoße","",["Spinat","Knoblauch"]],
    [66,"pas","Penne con Melanzane",9,"Auberginen, Knoblauch, Basilikum, Tomatensoße","",["Knoblauch","Basilikum"]],
    [67,"pas","Penne Mare e Monti",13.5,"Krabben, Pilze, Tomatensahnesoße","",["Krabben","Pilze"]],
    [68,"pas","Penne al Pollo",13.5,"Hähnchen, Erbsen, Pilze, Currysahnesoße","",["Hähnchen","Erbsen","Pilze"]],
    [69,"pas","Penne Quattro Formaggi",9,"Vier Sorten Käse, Sahnesoße","",[]],
    [70,"pas","Penne Caprese",9.5,"Tomatensoße, Mozzarella, Basilikum","",["Mozzarella","Basilikum"]],
    [71,"pas","Penne con Broccoli, Gorgonzola e Noci",12,"Broccoli, Gorgonzola, Knoblauch, Walnuss, Sahnesoße","",["Broccoli","Gorgonzola","Knoblauch","Walnuss"]],
    [72,"pas","Penne alla Bolognese",9.5,"Rinderhackfleisch","",[]],
    [73,"pas","Penne Gamberi e Zucchini",13,"Krabben, Zucchini, Tomaten, Knoblauch, Basilikum","",["Krabben","Zucchini","Tomaten","Knoblauch","Basilikum"]],
    [74,"pas","Tagliatelle al Gorgonzola",9,"Gorgonzola","",[]],
    [75,"pas","Tagliatelle dello Chef",12.5,"Hähnchen, Artischocken, Pilze, Currysahnesoße","",["Hähnchen","Artischocken","Pilze"]],
    [76,"pas","Tagliatelle Salmone e Broccoli",13.5,"Lachs, Broccoli, Knoblauch, Tomatensahnesoße","",["Broccoli","Knoblauch"]],
    [77,"pas","Tagliatelle Bolognese",9.5,"Rinderhackfleisch","",[]],
    [78,"pas","Tagliatelle Calamari e Piselli",13.5,"Calamari, Erbsen, Knoblauch, Currysahnesoße","",["Erbsen","Knoblauch"]],
    [79,"pas","Tagliatelle Sapore Italiano",12.5,"Tomaten, Walnuss, Knoblauch, Peperoni, Basilikum, Parmesan","",["Tomaten","Walnuss","Knoblauch","Peperoni","Basilikum","Parmesan"]],
    [80,"pas","Tortellini alla Panna",10.5,"Gefüllte Teigtaschen mit Schinken und Sahne","",["Schinken"]],
    [81,"pas","Tortellini Mamma Mia",11,"Gefüllte Teigtaschen mit Spinat, Tomaten und Sahne","",["Spinat","Tomaten"]],
    [82,"pas","Tortellini Pasticciati",11,"Gefüllte Teigtaschen mit Erbsen, Champignons, Tomaten und Sahne","",["Erbsen","Champignons","Tomaten"]],
    [83,"pas","Gnocchi Pomodore e Mozzarella",10,"Tomatensoße, Mozzarella, Basilikum","",["Mozzarella","Basilikum"]],
    [84,"pas","Gnocchi Bolognese",9,"Rinderhackfleisch","",[]],
    [85,"pas","Gnocchi Burro e Salvia",9,"Butter, Salbei, Parmesan","",["Salbei","Parmesan"]],
    [86,"pas","Gnocchi Gorgonzola",10,"Gorgonzola","",[]],
    [87,"pas","Gnocchi con Spinaci",11.5,"Spinat, Knoblauch, Walnuss, Gorgonzola, Sahnesoße","",["Spinat","Knoblauch","Walnuss","Gorgonzola"]],
    [88,"pas","Gnocchi al Curry",13.5,"Hähnchen, Knoblauch, Artischocken, Pilze, Erbsen, Currysahnesoße","",["Hähnchen","Knoblauch","Artischocken","Pilze","Erbsen"]],
    [89,"pas","Penne al Forno",12.5,"Schinken, Erbsen, Ei, mit Käse überbacken","",["Schinken","Erbsen","Ei","Käse"]],
    [90,"pas","Misto di Pasta al Forno",12,"Gemischte Nudeln, Rinderhackfleisch, Tomatensahnesoße, überbacken","",[]],
    [91,"pas","Lasagne Tradizionale",12,"Rinderhackfleisch, Ei, Pilze, mit Käse überbacken","",["Ei","Pilze"]],
    [92,"pas","Cannelloni Vegetaria",12,"Nudelrohr mit Spinat und Ricotta, überbacken","",[]],
    [93,"pas","Lasagne Salmone e Spinaci",13.5,"Lachs, Spinat","",["Spinat"]],
    [94,"pas","Lasagne Vegetariana",11.5,"Verschiedenes Gemüse","",[]],
    // Fisch (Beilage wahlweise Nudeln, Salat oder Gemüse)
    [95,"fis","Salmone alle Griglia",21,"Gegrillter Lachs","",[]],
    [96,"fis","Salmone Provinciale",22,"Lachs, Tomatensahnesoße, Kapern, Oliven","",["Kapern","Oliven"]],
    [97,"fis","Gamberoni al Prosciutto",25.5,"Riesengarnelen, Parmaschinken, Currysahnesoße","",["Parmaschinken"]],
    [98,"fis","Calamari alle Griglia",17.5,"Calamari vom Grill","",[]],
    [99,"fis","Calamari Livornese",19.5,"Calamari, Kapern, Oliven, Tomatensoße","",["Kapern","Oliven"]],
    [100,"fis","Salmone all Limone",23.5,"Lachs in frischer Zitronensoße","",[]],
    [101,"fis","Sogliola all Limone",19.5,"Seezungenfilet in frischer Zitronensoße","",[]],
    [102,"fis","Sogliola all Vino Bianco",19.5,"Seezungenfilet in Weißweinsoße","",[]],
    // Fleisch
    [103,"fle","Bistecca alla Griglia",23.9,"Rinderrumpsteak vom Grill","steak",[]],
    [104,"fle","Bistecca Campagnola",25.5,"Rinderrumpsteak mit Pilzen und Sahnesoße","steak",["Pilze"]],
    [105,"fle","Filetto di Manzo alla Griglia",26,"Rinderfilet vom Grill","steak",[]],
    [106,"fle","Filetto al Pepe Verde",27.5,"Rinderfilet mit grünem Pfeffer und Sahnesoße","steak",["grüner Pfeffer"]],
    [107,"fle","Filetto al Gorgonzola",28,"Rinderfilet mit Gorgonzolasoße","steak",[]],
    [108,"fle","Petti di Pollo alla Griglia",16.5,"Hähnchenbrust vom Grill","",[]],
    [109,"fle","Pollo al Limone",17.5,"Hähnchenbrust in Zitronensoße","",[]],
    [110,"fle","Pollo al Marsala",16.5,"Hähnchenbrust mit Marsalaweinsoße","",[]],
    [111,"fle","Pollo al Curry",16.5,"Hähnchenbrust mit Currysahnesoße","",[]],
    [112,"fle","Cotoletta di Pollo",16.5,"Panierte Hähnchenbrust","",[]],
    [113,"fle","Filetto di Agnello alla Griglia",29.5,"Lammfilet vom Grill","",[]],
    [114,"fle","Filetto di Agnello al Rosmarin",30,"Lammfilet mit Rosmarin in Weißweinsoße","",["Rosmarin"]],
    [115,"fle","Cotoletta di Agnello alle Griglia",22.5,"Lammkotelett vom Grill","",[]],
    [116,"fle","Cotoletta di Agnello all Curry",23.5,"Lammkotelett mit Kapern, Oliven und Currysahnesoße","",["Kapern","Oliven"]],
    // Dessert
    [117,"des","Tiramisu",6.5,"","",[]],
    [118,"des","Panna Cotta",5.5,"","",[]],
    [119,"des","Zabaglione",7,"","",[]]
  ],

  // ===== Nur bei LIEFERUNG zusätzlich angeboten =====
  // [Getränke-Nummer, Größe, Preis]
  // ⚠ PREIS FEHLT: null durch den Preis ersetzen (z. B. 3.9). Solange null drinsteht,
  //   ist die Größe in der App sichtbar, aber GESPERRT ("Preis fehlt").
  deliveryOnly: [
    [14, "1,0 l Flasche", null],   // Coca Cola        ← Preis fehlt noch (vom Chef) – kann im Reiter „Karte“ eingetragen werden
    [15, "1,0 l Flasche", null],   // Coca Cola Light  ← Preis fehlt noch (vom Chef) – kann im Reiter „Karte“ eingetragen werden
    [16, "1,0 l Flasche", null],   // Fanta            ← Preis fehlt noch (vom Chef) – kann im Reiter „Karte“ eingetragen werden
    [17, "1,0 l Flasche", null]    // Sprite           ← Preis fehlt noch (vom Chef) – kann im Reiter „Karte“ eingetragen werden
  ],

  drinks: [
    // Heiße Getränke
    [1,"hot","Kaffee",3.2,"",["Milch",["ohne Milch","etwas Milch","mit Milch"]]],[2,"hot","Espresso",2.9],[57,"hot","Doppel Espresso",5.8],[3,"hot","Cappuccino",3.9],[4,"hot","Latte Macchiato",3.9],
    [5,"hot","Tee",2.9,"",["Sorte",["Kamille","Schwarz","Grün","Pfefferminze","Früchte"]]],
    // Biere
    [6,"bier","Pott's Land vom Fass",[["0,3 l",3.9],["0,5 l",5.9]]],
    [7,"bier","Krombacher Pilsener vom Fass",[["0,3 l",3.9],["0,5 l",5.9]]],
    [8,"bier","Krombacher Alkoholfrei",[["0,3 l",3.9],["0,5 l",5.9]]],
    [9,"bier","Krombacher Fassbrause Holunder",3.9,"0,3 l Flasche"],
    [10,"bier","Krombacher Fassbrause Zitrone",[["0,3 l",3.9],["0,5 l",5.9]],"Flasche"],
    [11,"bier","Krombacher Weißbier hell",5.9,"0,5 l Flasche"],
    [12,"bier","Krombacher Weißbier Alkoholfrei",5.9,"0,5 l Flasche"],
    [13,"bier","Malzbier",3.9,"0,3 l Flasche"],
    // Alkoholfreie Getränke
    [14,"soft","Coca Cola",[["0,3 l",3.9],["0,5 l",5.1]]],
    [15,"soft","Coca Cola Light",[["0,3 l",3.9],["0,5 l",5.1]]],
    [16,"soft","Fanta",[["0,3 l",3.9],["0,5 l",5.1]]],
    [17,"soft","Sprite",[["0,3 l",3.9],["0,5 l",5.1]]],
    [18,"soft","Wasser",[["0,3 l",3.3],["0,5 l",5.4]],"",["Sorte",["mit Kohlensäure","ohne Kohlensäure"]]],
    [19,"soft","San Pellegrino",[["0,25 l",3.1],["0,75 l",5.9]],"Wasser, Flasche"],
    [20,"soft","Acqua Panna",[["0,25 l",2.8],["0,75 l",5.9]],"Stilles Wasser, Flasche"],
    [21,"soft","Eistee",3.9,"0,33 l",["Sorte",["Pfirsich","Zitrone"]]],
    [22,"soft","Orangensaft",[["0,3 l",3.9],["0,5 l",5.9]],"100 %"],
    [23,"soft","Apfelsaft",[["0,3 l",3.9],["0,5 l",5.9]],"100 %"],
    [25,"soft","Apfelschorle",[["0,3 l",3.9],["0,5 l",5.9]]],
    [26,"soft","Schweppes Bitter Lemon",3.6,"0,2 l"],
    [27,"soft","Schweppes Tonic Water",3.6,"0,2 l"],
    // Aperitifs
    [24,"aper","Weinschorle",6.9,"0,3 l"],
    [28,"aper","Martini",4.5,"5 cl",["Sorte",["Bianco","Rosso"]]],
    [29,"aper","Aperol",7.2,"5 cl"],
    [30,"aper","Wildberry Lillet",7.2,"0,3 l"],
    [31,"aper","Sarti Lemon",7.9,"0,3 l"],
    // Schaum- und Perlweine, Rot-, Weiß- und Roséweine (0,2 l / Flasche)
    [44,"wein","Prosecco",[["0,2 l",4.8],["Flasche",15]],"fruchtig frisch"],
    [45,"wein","Frizzantino",[["0,2 l",3.9],["Flasche",12]],"süß"],
    [46,"wein","Lambrusco",[["0,2 l",5.2],["Flasche",19]],"Rot, würzig, aromatisch süß"],
    [47,"wein","Montepulciano",[["0,2 l",5.2],["Flasche",19]],"Rot, würzig weich, trocken"],
    [48,"wein","Chianti",[["0,2 l",6.2],["Flasche",20]],"Rot, vielschichtig aromatisch, trocken"],
    [49,"wein","Primitivo Paradosso",[["0,2 l",6.6],["Flasche",22]],"Rot, aus Apulien, trocken"],
    [50,"wein","Nero d'Avola",[["0,2 l",6.2],["Flasche",21]],"Rot, aus Sizilien, halbtrocken"],
    [51,"wein","Regaleali Rosso",[["0,2 l",7.2],["Flasche",24]],"Rot, aus Sizilien, trocken"],
    [52,"wein","Pinot Grigio",[["0,2 l",5.2],["Flasche",18]],"Weiß, trocken"],
    [53,"wein","Regaleali Bianco",[["0,2 l",6.9],["Flasche",21]],"Weiß, aus Sizilien, trocken"],
    [54,"wein","Lugana",[["0,2 l",7.2],["Flasche",22]],"Weiß, trocken"],
    [55,"wein","Gavi",[["0,2 l",7.2],["Flasche",22]],"Weiß, trocken"],
    [56,"wein","Regaleali Rosé",[["0,2 l",6.9],["Flasche",20]],"Rosé, aus Sizilien, trocken"],
    // Kräuter, Schnäpse, Liköre
    [31,"spir","Jägermeister",4.5,"2 cl"],[32,"spir","Averna",4.5,"2 cl"],[33,"spir","Ramazzotti",4.5,"2 cl"],[34,"spir","Fernet Branca",4.5,"2 cl"],
    [35,"spir","Grappa",4.5,"2 cl"],[36,"spir","Grappa Invecchiata",4.5,"2 cl"],[37,"spir","Tequila",3.9,"2 cl"],[38,"spir","Vecchia Romagna",4.5,"2 cl"],
    [39,"spir","Marsala",3.9,"2 cl"],[40,"spir","Sambuca",3.7,"2 cl"],[41,"spir","Amaretto",3.8,"2 cl"],[42,"spir","Baileys on Ice",3.5,"4 cl"],[43,"spir","Limoncello",4.5,"2 cl"]
  ]
};
