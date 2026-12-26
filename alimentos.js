// Valores aproximados por 100 g (o 100 ml). nombre|kcal|proteína|carbohidratos|grasa|ración|peso de la ración|otros nombres para buscar|ml si es líquido
const ALIMENTOS = `
Manzana|52|0.3|14|0.2|unidad|180
Plátano|89|1.1|23|0.3|unidad|120|banana guineo cambur
Naranja|47|0.9|12|0.1|unidad|180
Mandarina|53|0.8|13|0.3|unidad|90
Pera|57|0.4|15|0.1|unidad|170
Fresas|32|0.7|7.7|0.3|bol|150|frutillas
Uvas|69|0.7|18|0.2|racimo|120
Melocotón|39|0.9|9.5|0.3|unidad|150|durazno
Piña|50|0.5|13|0.1|rodaja|100|anana
Mango|60|0.8|15|0.4|taza|165
Papaya|43|0.5|11|0.3|taza|145|lechosa fruta bomba
Sandía|30|0.6|7.6|0.2|rodaja|280|patilla
Melón|34|0.8|8.2|0.2|rodaja|200
Kiwi|61|1.1|15|0.5|unidad|75
Arándanos|57|0.7|14|0.3|puñado|75
Frambuesas|52|1.2|12|0.7|puñado|60
Cerezas|63|1.1|16|0.2|puñado|100
Aguacate|160|2|8.5|14.7|medio|75|palta
Limón|29|1.1|9.3|0.3|unidad|60
Dátiles|282|2.5|75|0.4|unidad|8
Pasas|299|3.1|79|0.5|puñado|30
Tomate|18|0.9|3.9|0.2|unidad|125|jitomate
Lechuga|15|1.4|2.9|0.2|bol|80
Pepino|15|0.7|3.6|0.1|medio|150
Zanahoria|41|0.9|9.6|0.2|unidad|70
Cebolla|40|1.1|9.3|0.1|unidad|110
Pimiento rojo|31|1|6|0.3|unidad|150|morron pimenton aji
Brócoli cocido|35|2.4|7.2|0.4|ración|150|brecol
Coliflor cocida|23|1.8|4.1|0.5|ración|150
Espinacas|23|2.9|3.6|0.4|bol|60
Calabacín|17|1.2|3.1|0.3|unidad|200|zucchini zapallito
Berenjena cocida|35|0.8|8.7|0.2|ración|150
Champiñones|22|3.1|3.3|0.3|ración|100|setas hongos
Judías verdes cocidas|35|1.9|7.9|0.3|ración|150|ejotes chauchas vainitas
Espárragos|20|2.2|3.9|0.1|ración|100
Calabaza cocida|20|0.7|4.9|0.1|ración|150|zapallo auyama
Guisantes cocidos|84|5.4|16|0.2|ración|100|arvejas chicharos
Maíz dulce|96|3.4|21|1.5|mazorca|100|elote choclo
Patata cocida|87|1.9|20|0.1|unidad|170|papa hervida
Patata asada|93|2.5|21|0.1|unidad|170|papa horno
Patatas fritas|312|3.4|41|15|ración|120|papas
Puré de patatas|113|2|17|4.2|ración|200|papa
Boniato asado|90|2|21|0.2|unidad|150|batata camote
Yuca cocida|159|1.4|38|0.3|ración|150|mandioca
Plátano macho frito|236|1.5|42|7.5|ración|100|tostones patacones maduro
Arroz blanco cocido|130|2.7|28|0.3|ración|180
Arroz integral cocido|123|2.7|26|1|ración|180
Pasta cocida|158|5.8|31|0.9|ración|200|macarrones espaguetis fideos
Pasta integral cocida|149|6|30|1.7|ración|200
Quinoa cocida|120|4.4|21|1.9|ración|150
Cuscús cocido|112|3.8|23|0.2|ración|150
Avena en copos|379|13|68|6.5|ración|40|gachas porridge
Pan blanco|265|9|49|3.2|rebanada|30|barra
Pan integral|247|13|41|3.4|rebanada|35
Pan de molde|266|8.9|49|3.3|rebanada|28|caja bimbo
Tortilla de maíz|218|5.7|45|2.9|unidad|26
Tortilla de trigo|310|8|51|8|unidad|45|wrap
Arepa|219|5|44|2.5|unidad|120
Cereales de maíz|357|7.5|84|0.4|bol|30|corn flakes
Granola|471|10|64|20|ración|45|muesli
Galletas María|440|7|74|13|unidad|6
Croissant|406|8.2|46|21|unidad|60|cruasan medialuna
Lentejas cocidas|116|9|20|0.4|ración|200
Garbanzos cocidos|164|8.9|27|2.6|ración|180
Alubias cocidas|127|8.7|23|0.5|ración|180|frijoles judias porotos habichuelas
Hummus|237|7.4|15|17|cucharada|30
Tofu|144|15|3|9|ración|125
Soja texturizada|330|50|33|1.2|ración|30
Pechuga de pollo a la plancha|165|31|0|3.6|filete|130
Muslo de pollo asado|209|26|0|11|unidad|110
Pavo a la plancha|147|30|0|2.1|filete|120
Ternera magra a la plancha|187|29|0|7|filete|130|res bistec
Carne picada de ternera|250|26|0|15|ración|120|molida res
Lomo de cerdo|188|27|0|8|filete|110
Costillas de cerdo|321|24|0|25|ración|150
Cordero asado|258|25|0|17|ración|130
Jamón serrano|241|31|0.5|13|loncha|15
Jamón cocido|107|18|1.5|3.2|loncha|20|york
Fiambre de pavo|104|17|3.5|2|loncha|20
Chorizo|455|24|1.9|38|rodaja|8
Salchicha|300|12|2.5|27|unidad|50
Beicon frito|541|37|1.4|42|loncha|10|bacon tocino panceta
Salmón a la plancha|206|22|0|12.5|filete|130
Merluza|86|17|0|1.8|filete|150
Bacalao|105|23|0|0.9|filete|150
Atún en lata al natural|116|26|0|0.8|lata|56
Atún en lata en aceite|198|29|0|8.2|lata|56
Sardinas en lata|208|25|0|11.5|lata|85
Gambas cocidas|99|24|0.2|0.3|ración|100|camarones langostinos
Calamares a la romana|215|13|14|12|ración|150
Mejillones cocidos|172|24|7.4|4.5|ración|100
Huevo cocido|155|12.6|1.1|10.6|unidad|50|duro
Huevo frito|196|13.6|0.8|15|unidad|46
Huevos revueltos|149|10|1.6|11|ración|120
Clara de huevo|52|11|0.7|0.2|clara|33
Leche entera|62|3.2|4.8|3.3|vaso|200||ml
Leche semidesnatada|46|3.3|4.8|1.6|vaso|200||ml
Leche desnatada|35|3.4|5|0.1|vaso|200||ml
Bebida de avena|45|1|7|1.4|vaso|200|leche vegetal|ml
Bebida de soja|39|3.3|2.5|1.8|vaso|200|leche vegetal|ml
Bebida de almendra sin azúcar|14|0.5|0.3|1.1|vaso|200|leche vegetal|ml
Yogur natural|61|3.5|4.7|3.3|unidad|125
Yogur griego|97|9|3.6|5|unidad|125
Yogur de sabores|84|3|14|1.8|unidad|125
Kéfir|59|3.3|4.5|3.2|vaso|200
Queso fresco batido 0 %|46|8|3.5|0.1|bol|200
Queso fresco|174|12|3|13|ración|60|burgos
Requesón|98|11|3.4|4.3|ración|100|cottage
Mozzarella|280|22|2.2|20|ración|60
Queso curado|402|25|1.3|33|loncha|25|cheddar manchego
Queso en lonchas|310|18|6|24|loncha|20
Queso crema|342|6|4.1|34|cucharada|20|philadelphia
Mantequilla|717|0.9|0.1|81|cucharadita|7|manteca
Aceite de oliva|884|0|0|100|cucharada|13
Mayonesa|680|1|1|75|cucharada|15
Kétchup|101|1|27|0.1|cucharada|17|catsup
Tomate frito|80|1.5|10|3.5|ración|60|salsa
Azúcar|387|0|100|0|cucharadita|5
Miel|304|0.3|82|0|cucharada|21
Mermelada|250|0.4|62|0.1|cucharada|20
Crema de cacahuete|588|25|20|50|cucharada|16|mantequilla mani
Crema de cacao y avellanas|539|6.3|57|31|cucharada|15|nutella nocilla
Almendras|579|21|22|50|puñado|28
Nueces|654|15|14|65|puñado|28
Cacahuetes|567|26|16|49|puñado|28|mani
Anacardos|553|18|30|44|puñado|28|castanas caju
Pistachos|560|20|28|45|puñado|28
Pipas de girasol|584|21|20|51|puñado|25
Semillas de chía|486|17|42|31|cucharada|12
Aceitunas|145|1|4|15|ración|30|olivas
Chocolate negro 70 %|598|7.8|46|43|onza|10
Chocolate con leche|535|7.7|59|30|onza|10
Helado de vainilla|207|3.5|24|11|bola|65
Patatas chips|536|7|53|35|bolsa|30|papas
Palomitas|387|13|78|4.5|bol|25|pochoclo crispetas
Barrita de cereales|400|6|68|12|unidad|25
Barrita de proteínas|360|33|35|11|unidad|55
Proteína de suero en polvo|390|78|8|6|cacito|30|whey batido
Donut|421|5|50|22|unidad|55|rosquilla dona
Magdalena|390|6|50|19|unidad|35|muffin
Tarta de queso|321|5.5|26|23|porción|120|cheesecake
Flan|126|4.5|19|3.7|unidad|110
Arroz con leche|130|3.5|21|3.5|unidad|130
Churros|375|4.6|42|21|unidad|30
Tortilla de patatas|195|6.5|13|13|porción|130|espanola papas
Paella|155|8|20|5|plato|300|arroz
Gazpacho|45|0.8|4|2.9|vaso|250
Croquetas|235|7|21|14|unidad|35
Empanada de carne|280|10|28|14|unidad|110
Lasaña|140|8|13|6.5|porción|300
Espaguetis a la boloñesa|135|7|17|4.3|plato|350
Pizza margarita|250|11|32|8.5|porción|110
Pizza de pepperoni|290|12|31|13|porción|110
Hamburguesa con queso|265|14|24|13|unidad|200|cheeseburger
Perrito caliente|280|10|22|17|unidad|110|hot dog pancho
Kebab de pollo|215|14|20|9|unidad|300|doner shawarma
Bocadillo de jamón|260|14|33|8|unidad|180|sandwich torta
Sándwich mixto|270|13|27|12|unidad|140
Tacos de carne|215|11|20|10|unidad|90
Burrito|190|9|23|7|unidad|250
Guacamole|150|1.8|8|13|ración|60
Nachos con queso|306|7|33|16|ración|120
Ceviche|85|13|6|1|plato|200
Tamal|175|6|20|8|unidad|140
Sushi|145|5.5|27|1.8|pieza|30|maki nigiri
Ensalada césar con pollo|140|10|6|8.5|plato|280
Ensalada mixta con aceite|65|1.5|3.5|5|plato|250
Cocido de garbanzos|130|9|11|5.5|plato|350
Sopa de fideos|35|1.6|5|0.9|plato|300
Crema de verduras|45|1.2|5.5|2|plato|300
Pollo al curry|135|12|6|7|plato|300
Nuggets de pollo|290|15|16|18|unidad|17
Café solo|2|0.1|0|0|taza|50|espresso negro tinto|ml
Café con leche|38|2|3|2|taza|200|latte|ml
Capuchino|45|2.4|3.8|2.4|taza|180|cappuccino|ml
Té o infusión|1|0|0.2|0|taza|200|mate manzanilla|ml
Zumo de naranja|45|0.7|10|0.2|vaso|200|jugo|ml
Refresco de cola|42|0|10.6|0|lata|330|coca gaseosa|ml
Refresco sin azúcar|0|0|0|0|lata|330|zero light gaseosa|ml
Bebida isotónica|25|0|6|0|botella|500|aquarius gatorade|ml
Bebida energética|45|0|11|0|lata|250|red bull monster|ml
Cerveza|43|0.5|3.6|0|caña|200||ml
Cerveza sin alcohol|26|0.3|5.5|0|lata|330||ml
Vino tinto|85|0.1|2.6|0|copa|150||ml
Vino blanco|82|0.1|2.6|0|copa|150||ml
Cacao soluble en polvo|375|5|79|3|cucharada|15|colacao
`.trim().split("\n").map(l => { const a = l.split("|"); return {n:a[0], k:+a[1], p:+a[2], c:+a[3], f:+a[4], per:100, u:a[5], uw:+a[6], alt:a[7]||"", ml:a[8]==="ml"}; });

// Ejercicio: nombre|MET aproximado
const EJERCICIOS = `Caminar|3.5
Caminar rápido|4.8
Correr suave (8 km/h)|8.3
Correr rápido (11 km/h)|11
Bicicleta moderada|6.8
Bicicleta estática|6.8
Natación|6
Pesas|5
Entrenamiento HIIT|8
Yoga|2.5
Pilates|3
Elíptica|5
Remo|7
Baile|5
Fútbol|7
Baloncesto|6.5
Tenis|7.3
Pádel|6
Senderismo|6
Tareas de casa|3.3`.split("\n").map(l => { const [n, m] = l.split("|"); return {n, met:+m}; });
