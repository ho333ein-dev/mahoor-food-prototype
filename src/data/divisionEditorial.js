// Editorial layer for the five division pages (hero kicker, buyer guidance, three highlights).
// The division intro paragraphs themselves come from the generated products.js (content pack).

export const DIVISION_EDITORIAL = {
  'fisheries-caviar': {
    en: {
      kicker: 'Deep Caspian · mountain springs',
      lead: 'Frozen farmed fish, Vannamei shrimp, and the caviar and sturgeon line — raised in Iranian waters from the springs of Chaharmahal to the Caspian coast.',
      buyer: [
        'Buyers of this division are usually importers of frozen seafood, wholesalers supplying fish markets, and restaurant groups that need a steady year-round supply of whole fish and ready-to-cook cuts.',
        'The range runs from whole frozen salmon, trout, seabass and sturgeon to cleaned Vannamei shrimp and several caviar types. Tell us the cut, the glaze and the pack you work with, and we will match the closest line from the portfolio.',
      ],
      highlights: [
        { t: 'Whole fish or ready-to-cook', d: 'Gutted and trimmed to order before freezing — with or without head and tail.' },
        { t: 'A caviar line of its own', d: 'Beluga, Sevruga, Siberian, Ozonbrun and tiger caviar, plus sturgeon meat from the same farms.' },
        { t: 'One cold chain to the port', d: 'Frozen and chilled product stays under an unbroken chain through consolidation and loading.' },
      ],
    },
    ar: {
      kicker: 'قزوين العميق · ينابيع الجبال',
      lead: 'أسماك مستزرعة مجمّدة، وروبيان فانامي، وخطّ الكافيار والحفش — تُربّى في المياه الإيرانية من ينابيع تشهارمحال إلى ساحل قزوين.',
      buyer: [
        'المشترون في هذا القسم هم عادةً مستوردو ثمار البحر المجمّدة، وتجّار الجملة الذين يزوّدون أسواق السمك، ومجموعات المطاعم التي تحتاج إلى توريد منتظم على مدار السنة من الأسماك الكاملة والقطع المهيأة للطهي.',
        'تمتد التشكيلة من السلمون والتراوت والقاروص والحفش الكاملة المجمّدة إلى الروبيان المنظّف بعدة أنواع من الكافيار. أخبرونا بالقطع ونسبة التغليف والعبوة التي تعملون بها، وسنطابق أقرب منتج من التشكيلة.',
      ],
      highlights: [
        { t: 'سمكة كاملة أو مهيأة للطهي', d: 'منظّفة من الأحشاء ومشذّبة حسب الطلب قبل التجميد — بالرأس والذيل أو بدونهما.' },
        { t: 'خطّ كافيار مستقل', d: 'كافيار البلوغا والسيفروغا والسيبيري والأوزونبرون والنمر، مع لحم الحفش من المزارع ذاتها.' },
        { t: 'سلسلة تبريد واحدة إلى الميناء', d: 'يبقى المنتج المجمّد والمبرّد ضمن سلسلة متصلة أثناء التجميع والتحميل.' },
      ],
    },
  },
  'dried-fruits-nuts': {
    en: {
      kicker: 'Orchards of the Zagros and the plateau',
      lead: 'Mamai almonds, four pistachio cultivars, Estahban figs, sun-dried apricots and freeze-dried fruit — the orchard side of the Iranian table.',
      buyer: [
        'This division serves importers of nuts and dried fruits, roasters and repackers, and retail chains that want consistent grading and a clean, well-presented product of origin.',
        'Each cultivar and each fig variety is a separate line with its own character: Akbari and Ahmad Aghaei pistachios are long and elegant, Fandoghi round, Kaleh Ghouchi jumbo; Estahban figs come black, three-season yellow and pear-shaped. Specify the cultivar, not just the fruit.',
      ],
      highlights: [
        { t: 'Cultivar by cultivar', d: 'Four pistachio varieties and three Estahban fig types, each described on its own page.' },
        { t: 'Orchard to pack', d: 'Sun-dried and shade-dried lines, with freeze-dried fruit for modern retail.' },
        { t: 'Retail or bulk', d: 'Supplied in the pack format you specify, with private label available.' },
      ],
    },
    ar: {
      kicker: 'بساتين زاغروس والهضبة',
      lead: 'لوز مامائي، وأربعة أصناف من الفستق، وتين أستهبان، ومشمش مجفّف على الشمس، وفواكه بالتجفيف المتسامي — الجانب البستاني من المائدة الإيرانية.',
      buyer: [
        'يخدم هذا القسم مستوردي المكسرات والفواكه المجفّفة، والمحمّصين ومعبّئي العبوات، وسلاسل التجزئة التي تريد تصنيفاً متجانساً ومنتجاً نظيفاً وحسن التقديم.',
        'كل صنف وكل نوع من التين منتج مستقل بطابعه: الفستق الأكبري والأحمد آغائي طويل وأنيق، والفندقي مستدير، والكله قوجي ضخم؛ وتين أستهبان يأتي أسود وثلاثي الفصول أصفر وكمثري الشكل. حدّدوا الصنف لا الفاكهة فحسب.',
      ],
      highlights: [
        { t: 'صنفاً بصنف', d: 'أربعة أصناف من الفستق وثلاثة أنواع من تين أستهبان، لكل منها صفحته ووصفه.' },
        { t: 'من البستان إلى العبوة', d: 'منتجات مجفّفة على الشمس وفي الظل، وفواكه مجفّفة بالتجميد للتجزئة الحديثة.' },
        { t: 'تجزئة أو سائب', d: 'توريد بشكل العبوة الذي تحدّدونه، مع إمكانية العلامة الخاصة.' },
      ],
    },
  },
  'saffron-speciality': {
    en: {
      kicker: 'Qain · the red gold of Iran',
      lead: 'Qain saffron in four grades, organic saffron, Persian gaz and two barberries — the small, precious lines that define Iranian generosity.',
      buyer: [
        'Saffron buyers range from spice houses and repackers to food manufacturers and premium retail. The Qain grading — Bunch (Dasteh), Pushal, Negin and Super Negin — is the first thing to agree: it decides the look of the threads, the strength of colour and the price basis.',
        'Alongside saffron the division carries Persian gaz, the saffron-and-pistachio nougat of Isfahan, and two barberries — puffy Pofaki and shiny red Anari — traditionally paired with rice dishes.',
      ],
      highlights: [
        { t: 'Four Qain grades', d: 'Dasteh, Pushal, Negin and Super Negin, each presented with its own description.' },
        { t: 'Organic option', d: 'An organic saffron line for buyers whose market asks for it.' },
        { t: 'Gaz and barberry', d: 'Two specialities that travel well alongside saffron in the same order.' },
      ],
    },
    ar: {
      kicker: 'قائن · الذهب الأحمر الإيراني',
      lead: 'زعفران قائن بأربع درجات، وزعفران عضوي، والغز الفارسي، ونوعان من الزرشك — المنتجات الصغيرة النفيسة التي تعبّر عن الكرم الإيراني.',
      buyer: [
        'يتراوح مشترو الزعفران بين بيوت التوابل ومعبّئي العبوات ومصنّعي الأغذية والتجزئة الراقية. وتصنيف قائن — الدسته (الحزمة)، والپوشال، والنغين، والسوبر نغين — هو أول ما يجب الاتفاق عليه: فهو يحدّد مظهر الخيوط وقوة اللون وأساس السعر.',
        'وإلى جانب الزعفران يضمّ القسم الغز الفارسي، وهي حلوى إصفهان بالزعفران والفستق، ونوعين من الزرشك — البوفكي المنتفخ والعنابي الأحمر اللامع — يُقدَّمان تقليدياً مع أطباق الأرز.',
      ],
      highlights: [
        { t: 'أربع درجات من قائن', d: 'الدسته والپوشال والنغين والسوبر نغين، لكل منها وصف خاص.' },
        { t: 'خيار عضوي', d: 'خطّ زعفران عضوي للمشترين الذين يطلبه سوقهم.' },
        { t: 'الغز والزرشك', d: 'منتجان مميزان يرافقان الزعفران في الطلب ذاته.' },
      ],
    },
  },
  'canned-processed-foods': {
    en: {
      kicker: 'The pantry shelf',
      lead: 'Tomato paste, pickles, canned vegetables, honey, jams, biscuits and fruit compotes — the shelf-stable heart of the Mahoor range.',
      buyer: [
        'This is the largest division: twenty lines for retail shelves, catering and food-service buyers. It covers the everyday Iranian table — the paste and the pickles, the peas and the mixed vegetables, the honey and the jam, the biscuits and the compotes.',
        'Because these products are ambient, they consolidate efficiently with frozen and dried lines in a mixed load. Pack formats, label language and private label are the usual questions at enquiry stage; bring them with you.',
      ],
      highlights: [
        { t: 'Twenty shelf-stable lines', d: 'From tomato and pomegranate paste to pickles, honey, jams, biscuits and compotes.' },
        { t: 'Retail and catering', d: 'Listed for both supermarket shelves and food-service kitchens.' },
        { t: 'Private label ready', d: 'Label copy, artwork and pack formats agreed with the factory.' },
      ],
    },
    ar: {
      kicker: 'رفّ المؤونة',
      lead: 'معجون الطماطم، والمخللات، والخضار المعلّبة، والعسل، والمربّى، والبسكويت، والكمبوت — قلب تشكيلة ماهور الثابت على الرف.',
      buyer: [
        'هذا أكبر أقسامنا: عشرون منتجاً لرفوف التجزئة ومشتري التموين وخدمات الطعام. ويغطي المائدة الإيرانية اليومية — المعجون والمخللات، والبازلاء والخضار المشكّلة، والعسل والمربّى، والبسكويت والكمبوت.',
        'ولأن هذه المنتجات عادية التخزين، فإنها تُجمَّع بكفاءة مع المنتجات المجمّدة والمجفّفة في شحنة مختلطة. وأشكال العبوات ولغة الملصق والعلامة الخاصة هي الأسئلة المعتادة عند الاستفسار؛ اطرحوها معكم.',
      ],
      highlights: [
        { t: 'عشرون منتجاً ثابتاً على الرف', d: 'من معجون الطماطم والرمان إلى المخللات والعسل والمربّى والبسكويت والكمبوت.' },
        { t: 'تجزئة وتموين', d: 'مدرجة لرفوف السوبرماركت ولمطابخ خدمات الطعام على حد سواء.' },
        { t: 'جاهزة للعلامة الخاصة', d: 'نصوص الملصق والتصميم وأشكال العبوات يُتفق عليها مع المصنع.' },
      ],
    },
  },
  'juices-nectars': {
    en: {
      kicker: 'Orchard and vine',
      lead: 'Fifteen juices and nectars — mango, orange, apple, grape, cherry, lemon and more — for retail chillers, hotels and distributors.',
      buyer: [
        'The juices and nectars division serves beverage distributors, hotels and restaurants, and retail chains looking for a compact, well-organised range of fruit drinks with familiar flavours and consistent supply.',
        'The list runs from classic juices such as orange, apple and grape to nectars in peach, cherry, lemon and mango, and specialities such as mojito and watermelon juice. Tell us the flavour and the pack you sell and we will confirm the line.',
      ],
      highlights: [
        { t: 'Fifteen lines', d: 'Juices, nectars and specialities — mango, orange, apple, grape, cherry, lemon, strawberry and more.' },
        { t: 'One consolidated offer', d: 'Mixed-flavour orders shipped together with the rest of the Mahoor basket.' },
        { t: 'Buyer’s label', d: 'Private-label juices with your artwork and label language.' },
      ],
    },
    ar: {
      kicker: 'البستان والكروم',
      lead: 'خمسة عشر عصيراً ورحيقاً — المانجو، والبرتقال، والتفاح، والعنب، والكرز، والليمون وغيرها — لبرّادات التجزئة والفنادق والموزّعين.',
      buyer: [
        'يخدم قسم العصائر والرحيق موزّعي المشروبات، والفنادق والمطاعم، وسلاسل التجزئة التي تبحث عن تشكيلة مدمجة ومنظّمة من مشروبات الفاكهة بنكهات مألوفة وتوريد ثابت.',
        'تمتد القائمة من العصائر الكلاسيكية كالبرتقال والتفاح والعنب إلى رحيق الخوخ والكرز والليمون والمانجو، ومنتجات خاصة كعصير الموهيتو والبطيخ. أخبرونا بالنكهة والعبوة التي تبيعونها وسنؤكد المنتج.',
      ],
      highlights: [
        { t: 'خمسة عشر منتجاً', d: 'عصائر ورحيق ومنتجات خاصة — مانجو، برتقال، تفاح، عنب، كرز، ليمون، فراولة وغيرها.' },
        { t: 'عرض واحد مجمّع', d: 'طلبات النكهات المختلطة تُشحن مع بقية سلة ماهور.' },
        { t: 'علامة المشتري', d: 'عصائر بعلامة خاصة بتصميمكم ولغة ملصقكم.' },
      ],
    },
  },
};
