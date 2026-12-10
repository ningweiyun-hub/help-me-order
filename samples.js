/* 歐洲各地的示範餐廳（店名為虛構，菜色是當地常見的家常菜）。
   每間都預先寫好繁中、英文翻譯與繁中菜色故事，沒有金鑰也能展示。照片在打開時從 Wikipedia 抓。 */
window.MT_SAMPLES = (function () {
  const W = f => 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + f;
  return [
    /* ---------- 維也納 ---------- */
    {
      id:'sample-wien', demo:true, createdAt: Date.parse('2026-12-05T18:45:00Z'),
      restaurant:'Gasthaus Edelweiß', city:'Wien', lat:48.2031, lng:16.3557,
      thumb: W('a/ae/Wiener-Schnitzel02.jpg/330px-Wiener-Schnitzel02.jpg'),
      src:'de-AT', srcName:'Deutsch', currency:'€', tasty:'好吃', revisit:'值得再去', style:'bistro',
      intro:'Grüß Gott, wir möchten gerne bestellen:', outro:'Danke schön!',
      sections:[
        {id:'s0', original:'Suppen & Vorspeisen', items:[
          {id:'s0i0', original:'Frittatensuppe', originalDesc:'Klare Rindsuppe mit Palatschinkenstreifen', price:'5,90 €', tags:['beef','gluten']},
          {id:'s0i1', original:'Liptauer mit Schwarzbrot', originalDesc:'Pikanter Topfenaufstrich mit Paprika', price:'6,50 €', tags:['vegetarian','dairy','gluten']},
        ]},
        {id:'s1', original:'Hauptspeisen', items:[
          {id:'s1i0', original:'Wiener Schnitzel vom Kalb', originalDesc:'Mit Petersilerdäpfeln und Preiselbeeren', price:'24,50 €', tags:['gluten']},
          {id:'s1i1', original:'Tafelspitz', originalDesc:'Gekochtes Rindfleisch mit Apfelkren, Schnittlauchsauce und Rösterdäpfeln', price:'26,00 €', tags:['beef','dairy']},
          {id:'s1i2', original:'Rindsgulasch mit Semmelknödel', originalDesc:'', price:'17,90 €', tags:['beef','gluten']},
        ]},
        {id:'s2', original:'Mehlspeisen', items:[
          {id:'s2i0', original:'Kaiserschmarrn', originalDesc:'Mit Zwetschkenröster', price:'12,50 €', tags:['dairy','gluten']},
          {id:'s2i1', original:'Apfelstrudel', originalDesc:'Mit Schlagobers oder Vanillesauce', price:'6,90 €', tags:['dairy','gluten','nuts']},
        ]},
      ],
      tr:{
        'zh-TW':{intro:'您好，我們想點餐：', sections:{s0:'湯品與前菜', s1:'主菜', s2:'甜點'}, items:{
          s0i0:{name:'可麗餅絲清湯', desc:'清澈的牛肉湯裡放切成細條的薄煎餅。'},
          s0i1:{name:'利普陶起司抹醬配黑麥麵包', desc:'加了紅椒粉、微辣的白起司抹醬。'},
          s1i0:{name:'維也納炸小牛排', desc:'小牛肉排拍薄裹粉炸，配香芹馬鈴薯和越橘果醬。'},
          s1i1:{name:'清燉牛肉', desc:'水煮牛肉配蘋果辣根醬、細香蔥醬與煎馬鈴薯絲。'},
          s1i2:{name:'牛肉匈牙利湯配麵包丸子', desc:'紅椒燉牛肉，配用白麵包做的大丸子。'},
          s2i0:{name:'皇帝煎餅', desc:'撕成小塊的厚煎餅撒糖粉，配燉李子。'},
          s2i1:{name:'蘋果捲', desc:'薄酥皮包蘋果與葡萄乾，可選鮮奶油或香草醬。'},
        }},
        'en':{intro:"Hello, we'd like to order, please:", sections:{s0:'Soups & Starters', s1:'Mains', s2:'Desserts'}, items:{
          s0i0:{name:'Pancake Strip Soup', desc:'Clear beef broth with thin strips of pancake.'},
          s0i1:{name:'Liptauer Spread with Rye Bread', desc:'Tangy curd-cheese spread with paprika.'},
          s1i0:{name:'Viennese Veal Schnitzel', desc:'Breaded, fried veal cutlet with parsley potatoes and lingonberries.'},
          s1i1:{name:'Boiled Beef (Tafelspitz)', desc:'Boiled beef with apple-horseradish, chive sauce and fried potatoes.'},
          s1i2:{name:'Beef Goulash with Bread Dumpling', desc:'Paprika beef stew with a large bread dumpling.'},
          s2i0:{name:'Kaiserschmarrn', desc:'Torn, caramelised pancake dusted with sugar, with stewed plums.'},
          s2i1:{name:'Apple Strudel', desc:'Thin pastry filled with apple and raisins, with whipped cream or vanilla sauce.'},
        }},
      },
      details:{},
      stories:{
        s0i0:{badge:'', wiki:'Frittatensuppe', story:'奧地利人把薄煎餅叫 Palatschinken，切成細條放進牛肉清湯就是這道湯，常當作正餐前的第一道。'},
        s0i1:{badge:'', wiki:'Liptauer', story:'源自今天斯洛伐克一帶的起司抹醬，在維也納的酒館（Heuriger）很常見，配黑麥麵包和一杯白酒剛好。'},
        s1i0:{badge:'來奧地利必吃！', wiki:'Wiener schnitzel', story:'依奧地利規定，菜單寫「Wiener Schnitzel」就必須用小牛肉；用豬肉的會寫成「vom Schwein」。正宗做法麵衣要蓬鬆、和肉之間微微分離，擠上檸檬汁再吃。'},
        s1i1:{badge:'維也納經典', wiki:'Tafelspitz', story:'據說是奧皇法蘭茲・約瑟夫最愛的菜。有些店會連湯整鍋上桌，先喝湯、再吃牛肉，配蘋果辣根醬一起吃。'},
        s1i2:{badge:'', wiki:'Goulash', story:'從匈牙利傳來，在奧地利變成更濃稠、紅椒味很重的燉牛肉。旁邊的麵包丸子很適合把醬汁吸乾淨。'},
        s2i0:{badge:'奧地利國民甜點', wiki:'Kaiserschmarrn', story:'名字意思是「皇帝的碎煎餅」。份量通常很大，可以兩個人分一份；配的燉李子（Zwetschkenröster）酸甜解膩。'},
        s2i1:{badge:'', wiki:'Apfelstrudel', story:'酥皮傳統上要拉到薄得能透過去看見報紙的字。在咖啡館點的時候，店員常會問你要鮮奶油（Schlagobers）還是香草醬。'},
      },
    },

    /* ---------- 阿姆斯特丹 ---------- */
    {
      id:'sample-ams', demo:true, createdAt: Date.parse('2026-12-02T12:30:00Z'),
      restaurant:'Eetcafé De Gouden Tulp', city:'Amsterdam', lat:52.3752, lng:4.8838,
      thumb: W('5/50/Boerenkool_stamppot.jpg/330px-Boerenkool_stamppot.jpg'),
      src:'nl-NL', srcName:'Nederlands', currency:'€', tasty:'普通', revisit:'', style:'nordic',
      intro:'Goedendag, wij willen graag bestellen:', outro:'Dank u wel!',
      sections:[
        {id:'s0', original:'Borrelhapjes', items:[
          {id:'s0i0', original:'Bitterballen (8 stuks)', originalDesc:'Met grove mosterd', price:'8,50 €', tags:['beef','gluten']},
          {id:'s0i1', original:'Hollandse nieuwe haring', originalDesc:'Met uitjes en zuur', price:'4,50 €', tags:['seafood']},
        ]},
        {id:'s1', original:'Hoofdgerechten', items:[
          {id:'s1i0', original:'Erwtensoep', originalDesc:'Snert met rookworst en roggebrood met katenspek', price:'9,50 €', tags:['pork','gluten']},
          {id:'s1i1', original:'Stamppot boerenkool', originalDesc:'Met rookworst en jus', price:'16,50 €', tags:['pork','dairy']},
          {id:'s1i2', original:'Kibbeling', originalDesc:'Gebakken kabeljauw met remoulade', price:'13,00 €', tags:['seafood','gluten']},
        ]},
        {id:'s2', original:'Nagerechten', items:[
          {id:'s2i0', original:'Appeltaart met slagroom', originalDesc:'', price:'5,50 €', tags:['dairy','gluten']},
          {id:'s2i1', original:'Poffertjes', originalDesc:'Met roomboter en poedersuiker', price:'7,00 €', tags:['dairy','gluten']},
        ]},
      ],
      tr:{
        'zh-TW':{intro:'您好，我們想點餐：', sections:{s0:'下酒小點', s1:'主菜', s2:'甜點'}, items:{
          s0i0:{name:'荷蘭炸肉丸（8 顆）', desc:'外酥內軟的燉牛肉炸丸子，沾粗粒芥末。'},
          s0i1:{name:'荷蘭新鯡魚', desc:'醃漬生鯡魚，配洋蔥丁和醃黃瓜。'},
          s1i0:{name:'荷蘭豌豆湯', desc:'濃稠的豌豆湯配煙燻香腸，附黑麥麵包和培根。'},
          s1i1:{name:'羽衣甘藍馬鈴薯泥', desc:'羽衣甘藍和馬鈴薯一起搗成泥，配煙燻香腸與肉汁。'},
          s1i2:{name:'炸鱈魚塊', desc:'裹粉油炸的鱈魚塊，沾塔塔風味醬。'},
          s2i0:{name:'荷蘭蘋果派佐鮮奶油', desc:'厚實的格子蘋果派，配一大匙打發鮮奶油。'},
          s2i1:{name:'荷蘭迷你鬆餅', desc:'一口大小的小鬆餅，放奶油再撒糖粉。'},
        }},
        'en':{intro:"Hello, we'd like to order, please:", sections:{s0:'Bar Snacks', s1:'Mains', s2:'Desserts'}, items:{
          s0i0:{name:'Bitterballen (8)', desc:'Crispy fried balls of beef ragout, with coarse mustard.'},
          s0i1:{name:'Dutch New Herring', desc:'Lightly cured raw herring with onions and pickles.'},
          s1i0:{name:'Dutch Pea Soup', desc:'Thick split-pea soup with smoked sausage, rye bread and bacon.'},
          s1i1:{name:'Kale Stamppot', desc:'Potatoes mashed with kale, with smoked sausage and gravy.'},
          s1i2:{name:'Fried Cod Bites', desc:'Battered, fried cod with remoulade sauce.'},
          s2i0:{name:'Dutch Apple Pie with Cream', desc:'Deep lattice apple pie with whipped cream.'},
          s2i1:{name:'Poffertjes', desc:'Tiny fluffy pancakes with butter and powdered sugar.'},
        }},
      },
      details:{},
      stories:{
        s0i0:{badge:'荷蘭酒館必點', wiki:'Bitterballen', story:'在荷蘭酒吧點啤酒時最常配的小點。剛炸好裡面非常燙，先咬一小口放涼再吃，沾芥末是標準吃法。'},
        s0i1:{badge:'', wiki:'Soused herring', story:'每年初夏上市的新鯡魚最受歡迎。在地吃法是抓著尾巴、仰頭整條放進嘴裡；不敢的話可以請店家切段。'},
        s1i0:{badge:'冬天限定', wiki:'Split pea soup', story:'荷蘭人說好的豌豆湯要濃到湯匙能直立在碗裡。冬天才常見，份量很足，一碗就能當一餐。'},
        s1i1:{badge:'荷蘭家常味', wiki:'Stamppot', story:'把蔬菜和馬鈴薯一起搗成泥，是荷蘭最具代表性的冬季家常菜。習慣在中間壓出一個小洞，把肉汁倒進去。'},
        s1i2:{badge:'', wiki:'Kibbeling', story:'原本是用鱈魚頰肉做的路邊攤小吃，在市場和海邊很常見，現在多用鱈魚塊。熱熱的沾醬吃最好。'},
        s2i0:{badge:'', wiki:'Apple pie', story:'荷蘭蘋果派比美式的更高更厚，派皮像餅乾。阿姆斯特丹不少咖啡館以這道出名，點的時候記得說要 slagroom（鮮奶油）。'},
        s2i1:{badge:'', wiki:'Poffertjes', story:'用特製的小洞鐵盤煎出來，口感比一般鬆餅更蓬鬆。常在市集和冬天的節慶攤位看到。'},
      },
    },

    /* ---------- 羅馬 ---------- */
    {
      id:'sample-roma', demo:true, createdAt: Date.parse('2026-11-28T19:15:00Z'),
      restaurant:'Trattoria da Lucia', city:'Roma', lat:41.8890, lng:12.4697,
      thumb: W('9/99/Cacio_e_pepe.jpg/330px-Cacio_e_pepe.jpg'),
      src:'it-IT', srcName:'Italiano', currency:'€', tasty:'好吃', revisit:'值得再去', style:'chalk',
      intro:'Buonasera, vorremmo ordinare:', outro:'Grazie mille!',
      sections:[
        {id:'s0', original:'Antipasti', items:[
          {id:'s0i0', original:'Supplì al telefono', originalDesc:'Crocchette di riso con ragù e mozzarella', price:'3 €', tags:['beef','dairy','gluten']},
          {id:'s0i1', original:'Carciofi alla giudia', originalDesc:'Carciofi fritti', price:'8 €', tags:['vegan']},
        ]},
        {id:'s1', original:'Primi', items:[
          {id:'s1i0', original:'Cacio e pepe', originalDesc:'Tonnarelli, pecorino romano, pepe nero', price:'12 €', tags:['vegetarian','dairy','gluten']},
          {id:'s1i1', original:'Spaghetti alla carbonara', originalDesc:'Guanciale, uovo, pecorino', price:'13 €', tags:['pork','dairy','gluten']},
          {id:'s1i2', original:"Bucatini all'amatriciana", originalDesc:'Guanciale, pomodoro, pecorino', price:'12 €', tags:['pork','dairy','gluten']},
        ]},
        {id:'s2', original:'Secondi & Dolci', items:[
          {id:'s2i0', original:'Saltimbocca alla romana', originalDesc:'Vitello, prosciutto, salvia, vino bianco', price:'18 €', tags:['pork','alcohol']},
          {id:'s2i1', original:'Tiramisù della casa', originalDesc:'', price:'6 €', tags:['dairy','gluten','alcohol']},
        ]},
      ],
      tr:{
        'zh-TW':{intro:'晚安，我們想點餐：', sections:{s0:'前菜', s1:'第一道（麵食）', s2:'主菜與甜點'}, items:{
          s0i0:{name:'羅馬炸飯球', desc:'包肉醬和莫札瑞拉起司的炸飯球。'},
          s0i1:{name:'猶太式炸朝鮮薊', desc:'整顆朝鮮薊炸成花朵狀，外酥內軟。'},
          s1i0:{name:'起司胡椒麵', desc:'粗麵條拌羅馬羊奶起司和黑胡椒。'},
          s1i1:{name:'培根蛋黃義大利麵', desc:'醃豬頰肉、蛋和羊奶起司，不加鮮奶油。'},
          s1i2:{name:'阿瑪翠斯辣番茄管麵', desc:'空心粗麵配醃豬頰肉、番茄和羊奶起司。'},
          s2i0:{name:'羅馬跳進嘴裡小牛肉', desc:'小牛肉片疊生火腿和鼠尾草，用白酒煎。'},
          s2i1:{name:'自製提拉米蘇', desc:'咖啡浸手指餅乾配馬斯卡彭起司。'},
        }},
        'en':{intro:"Good evening, we'd like to order:", sections:{s0:'Starters', s1:'Pasta', s2:'Mains & Desserts'}, items:{
          s0i0:{name:'Roman Rice Croquettes', desc:'Fried rice balls with meat sauce and a mozzarella centre.'},
          s0i1:{name:'Jewish-Style Fried Artichokes', desc:'Whole artichokes fried until they open like a flower.'},
          s1i0:{name:'Cacio e Pepe', desc:'Thick spaghetti with pecorino romano and black pepper.'},
          s1i1:{name:'Spaghetti Carbonara', desc:'Cured pork cheek, egg and pecorino — no cream.'},
          s1i2:{name:"Bucatini all'Amatriciana", desc:'Hollow pasta with cured pork cheek, tomato and pecorino.'},
          s2i0:{name:'Saltimbocca alla Romana', desc:'Veal with prosciutto and sage, cooked in white wine.'},
          s2i1:{name:'House Tiramisu', desc:'Coffee-soaked ladyfingers with mascarpone.'},
        }},
      },
      details:{},
      stories:{
        s0i0:{badge:'羅馬街頭小吃', wiki:'Supplì', story:'「al telefono」是指咬開時起司會拉成長絲，像舊式電話線。羅馬人常在吃披薩前先點一顆當開胃菜。'},
        s0i1:{badge:'', wiki:'Carciofi alla giudia', story:'源自羅馬猶太區幾百年的料理，冬天到春天是朝鮮薊產季。外層花瓣炸得像洋芋片一樣脆。'},
        s1i0:{badge:'來羅馬必吃！', wiki:'Cacio e pepe', story:'只有起司、胡椒和麵三種材料，難在讓起司和煮麵水乳化成滑順的醬汁。是羅馬四大經典麵之一。'},
        s1i1:{badge:'羅馬經典', wiki:'Carbonara', story:'正宗羅馬做法用醃豬頰肉（guanciale）和蛋黃，不加鮮奶油。醬汁靠麵的餘溫讓蛋變稠，所以要趁熱吃。'},
        s1i2:{badge:'', wiki:'Amatriciana', story:'名字來自羅馬東北邊的小鎮阿瑪翠斯。用的是中間有洞的 bucatini 粗麵，醬汁會流進麵管裡。'},
        s2i0:{badge:'', wiki:'Saltimbocca', story:'名字意思是「跳進嘴裡」，形容好吃到停不下來。肉片很薄、煎得很快，鍋底的白酒醬汁會淋在上面。'},
        s2i1:{badge:'', wiki:'Tiramisu', story:'名字在義大利文是「把我拉起來」，指咖啡讓人提神。義大利餐廳多半自製，每家酒和咖啡的比例都不太一樣。'},
      },
    },

    /* ---------- 馬德里 ---------- */
    {
      id:'sample-mad', demo:true, createdAt: Date.parse('2026-11-24T21:00:00Z'),
      restaurant:'Taberna El Farolillo', city:'Madrid', lat:40.4117, lng:-3.7085,
      thumb: W('1/16/Patatas_bravas_madrid.jpg/330px-Patatas_bravas_madrid.jpg'),
      src:'es-ES', srcName:'Español', currency:'€', tasty:'', revisit:'', style:'chalk',
      intro:'Hola, queremos pedir, por favor:', outro:'¡Muchas gracias!',
      sections:[
        {id:'s0', original:'Tapas', items:[
          {id:'s0i0', original:'Patatas bravas', originalDesc:'Con salsa brava y alioli', price:'5,50 €', tags:['spicy','vegetarian']},
          {id:'s0i1', original:'Croquetas caseras de jamón (6 uds.)', originalDesc:'', price:'8 €', tags:['pork','dairy','gluten']},
          {id:'s0i2', original:'Pimientos de Padrón', originalDesc:'Unos pican y otros no', price:'7 €', tags:['vegan']},
          {id:'s0i3', original:'Gambas al ajillo', originalDesc:'En cazuela de barro con guindilla', price:'12 €', tags:['seafood','spicy']},
        ]},
        {id:'s1', original:'Raciones', items:[
          {id:'s1i0', original:'Tortilla española', originalDesc:'Con o sin cebolla', price:'9 €', tags:['vegetarian']},
          {id:'s1i1', original:'Bocadillo de calamares', originalDesc:'', price:'6 €', tags:['seafood','gluten']},
        ]},
        {id:'s2', original:'Postres', items:[
          {id:'s2i0', original:'Churros con chocolate', originalDesc:'', price:'5 €', tags:['dairy','gluten']},
        ]},
      ],
      tr:{
        'zh-TW':{intro:'您好，我們想點餐：', sections:{s0:'小菜（Tapas）', s1:'份量餐點', s2:'甜點'}, items:{
          s0i0:{name:'辣醬炸馬鈴薯', desc:'炸馬鈴薯塊淋微辣紅醬和蒜味美乃滋。'},
          s0i1:{name:'自製火腿可樂餅（6 顆）', desc:'白醬裡拌西班牙火腿，裹粉炸得外酥內滑。'},
          s0i2:{name:'煎帕德隆小青椒', desc:'油煎小青椒撒粗鹽，大部分不辣，偶爾一顆很辣。'},
          s0i3:{name:'蒜香辣蝦', desc:'陶鍋裡用橄欖油、大蒜和辣椒煮的蝦。'},
          s1i0:{name:'西班牙馬鈴薯烘蛋', desc:'馬鈴薯和蛋做的厚烘蛋，可選加或不加洋蔥。'},
          s1i1:{name:'炸魷魚圈三明治', desc:'長棍麵包夾炸魷魚圈。'},
          s2i0:{name:'吉拿棒配熱巧克力', desc:'炸麵條沾濃稠熱巧克力吃。'},
        }},
        'en':{intro:"Hello, we'd like to order, please:", sections:{s0:'Tapas', s1:'Sharing Plates', s2:'Dessert'}, items:{
          s0i0:{name:'Patatas Bravas', desc:'Fried potatoes with spicy brava sauce and garlic mayo.'},
          s0i1:{name:'House Ham Croquettes (6)', desc:'Creamy béchamel with Spanish ham, crisp-fried.'},
          s0i2:{name:'Padrón Peppers', desc:'Fried small green peppers with sea salt — some are hot, most are not.'},
          s0i3:{name:'Garlic Prawns', desc:'Prawns sizzled in olive oil with garlic and chilli, in a clay dish.'},
          s1i0:{name:'Spanish Omelette', desc:'Thick potato and egg omelette, with or without onion.'},
          s1i1:{name:'Fried Squid Sandwich', desc:'Crusty roll filled with fried squid rings.'},
          s2i0:{name:'Churros with Chocolate', desc:'Fried dough sticks for dipping in thick hot chocolate.'},
        }},
      },
      details:{},
      stories:{
        s0i0:{badge:'馬德里招牌 Tapa', wiki:'Patatas bravas', story:'馬德里每家酒館都有自己的辣醬配方。習慣幾個人分一盤，配一杯小杯啤酒（caña）一起點。'},
        s0i1:{badge:'', wiki:'Croquette', story:'西班牙家庭常用剩下的火腿或雞肉做可樂餅，好吃的關鍵是裡面的白醬要滑到快流出來。'},
        s0i2:{badge:'', wiki:'Padrón peppers', story:'來自加利西亞的小青椒，菜單上那句「有的辣有的不辣」是當地俗語，吃起來像在玩輪盤。'},
        s0i3:{badge:'', wiki:'Gambas al ajillo', story:'上桌時陶鍋裡的油還在滋滋作響。吃完蝦別浪費，剩下的蒜油用麵包沾來吃才是精華。'},
        s1i0:{badge:'西班牙國民料理', wiki:'Spanish omelette', story:'加不加洋蔥在西班牙是永遠吵不完的話題，所以菜單會讓你選。好的烘蛋中間是半熟、微微流動的。'},
        s1i1:{badge:'馬德里限定', wiki:'Bocadillo de calamares', story:'明明離海很遠，炸魷魚三明治卻是馬德里最有名的小吃，尤其在主廣場（Plaza Mayor）周邊。'},
        s2i0:{badge:'', wiki:'Churro', story:'西班牙的熱巧克力很濃，幾乎是用來沾的醬。馬德里人常在早餐或深夜狂歡後來一份。'},
      },
    },
  ];
})();
