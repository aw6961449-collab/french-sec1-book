/* نماذج امتحانات على مواصفات الورقة الامتحانية الرسمية (لغة ثانية، أولى ثانوي، الترم الأول). */
window.frenchBookExams = [
  {
    id: "modele-1",
    title: "النموذج الأول",
    time: "ساعتين · ٣٠ درجة",
    hint: "قراءة ٨ + مواقف ٨ + قواعد ١٠ + تعبير ٤. الاختيارات بتتصحح لوحدها، والتعبير بتشوف له إجابة نموذجية.",
    note: "المواصفات الرسمية للورقة (وزارة التربية والتعليم، مواصفات الورقة الامتحانية للغة الفرنسية لغة ثانية، الصف الأول الثانوي، الترم الأول ٢٠٢٦/٢٠٢٧): الزمن ساعتين، الدرجة ٣٠، وفيها أربع أجزاء: فهم المقروء بقطعتين و٤ أسئلة اختيار على كل قطعة (٨ درجات)، و٨ مواقف اختيار (٨ درجات)، و٥ أسئلة قواعد (١٠ درجات)، وتعبير كتابي (٤ درجات).",
    sections: [
      {
        key: "ce",
        title: "1. Compréhension écrite · فهم المقروء",
        marks: 4,
        instruction: "اقرا القطعتين، وبعدين جاوب أربع أسئلة على كل واحدة. السؤال والاختيارات بالفرنساوي زي ورقة الامتحان.",
        kind: "mcq",
        textLabel: "Document A",
        text: "Je m’appelle Lila. J’ai quinze ans et je suis en première année au lycée de Tanta. J’aime le français et le dessin. Mon anniversaire est le 5 mai. J’ai un chat qui s’appelle Minou.",
        items: [
          { q: "Quel âge a Lila ?", o: ["Quinze ans", "Seize ans", "Quatorze ans"], c: 0, ar: "القطعة بتقول: J’ai quinze ans." },
          { q: "Où est son lycée ?", o: ["À Tanta", "Au Caire", "À Alexandrie"], c: 0, ar: "au lycée de Tanta = مدرسة في طنطا." },
          { q: "Qu’est-ce qu’elle aime ?", o: ["Le français et le dessin", "Le sport et la musique", "Les maths et l’anglais"], c: 0, ar: "J’aime le français et le dessin." },
          { q: "Quand est son anniversaire ?", o: ["Le 5 mai", "Le 5 mars", "Le 15 mai"], c: 0, ar: "Mon anniversaire est le 5 mai." }
        ]
      },
      {
        key: "ce2",
        title: "Document B · القطعة التانية",
        marks: 4,
        instruction: "نفس الحكاية: أربع أسئلة على القطعة التانية.",
        kind: "mcq",
        textLabel: "Document B",
        text: "Le club de lecture de notre classe ouvre le mardi après-midi à la bibliothèque. Les élèves lisent des BD et des romans. Le club commence à deux heures et finit à quatre heures. Pour s’inscrire, on écrit son prénom sur une liste.",
        items: [
          { q: "Quand le club ouvre ?", o: ["Le mardi", "Le lundi", "Le jeudi"], c: 0, ar: "ouvre le mardi après-midi." },
          { q: "Où est le club ?", o: ["À la bibliothèque", "Au gymnase", "À la cantine"], c: 0, ar: "à la bibliothèque." },
          { q: "À quelle heure le club commence ?", o: ["À deux heures", "À quatre heures", "À trois heures"], c: 0, ar: "commence à deux heures." },
          { q: "Qu’est-ce que les élèves lisent ?", o: ["Des BD et des romans", "Des magazines et des journaux", "Des dictionnaires"], c: 0, ar: "lisent des BD et des romans." }
        ]
      },
      {
        key: "sit",
        title: "2. Situations · المواقف",
        marks: 8,
        instruction: "اختار الرد المناسب لكل موقف من الحياة اليومية. كل موقف بدرجة.",
        kind: "mcq",
        items: [
          { q: "Tu rencontres ton ami le matin. Tu dis :", o: ["Bonjour, ça va ?", "Bonsoir, ça va ?", "Au revoir, ça va ?"], c: 0, ar: "الصبح بنقول Bonjour." },
          { q: "Un ami te demande « Comment tu t’appelles ? » Tu réponds :", o: ["Je m’appelle Karim.", "J’ai quinze ans.", "Je suis au lycée."], c: 0, ar: "السؤال عن الاسم، فالرد بالاسم." },
          { q: "Quelqu’un te demande « Quel âge tu as ? » Tu réponds :", o: ["J’ai seize ans.", "Je m’appelle Omar.", "Je suis égyptien."], c: 0, ar: "السؤال عن السن، والرد بفعل avoir." },
          { q: "Tu veux savoir l’heure. Tu demandes :", o: ["Quelle heure il est ?", "Quel jour il est ?", "Qu’est-ce que c’est ?"], c: 0, ar: "السؤال عن الساعة." },
          { q: "Ton ami te remercie. Tu réponds :", o: ["Je t’en prie.", "Ça va ?", "Bonne nuit."], c: 0, ar: "Je t’en prie = العفو." },
          { q: "Tu marches sur le pied d’une personne. Tu dis :", o: ["Excusez-moi.", "Bienvenue.", "À plus."], c: 0, ar: "الاعتذار: Excusez-moi." },
          { q: "Tu quittes la classe à la fin de la journée. Tu dis à ton ami :", o: ["Au revoir, à demain !", "Bonjour, ça va ?", "Bienvenue !"], c: 0, ar: "آخر اليوم: Au revoir، وبعدين à demain." },
          { q: "Tu veux demander l’âge de ton ami en classe. Tu dis :", o: ["Quel âge tu as ?", "Quelle heure il est ?", "Combien de livres ?"], c: 0, ar: "السن بـ Quel âge." }
        ]
      },
      {
        key: "gram",
        title: "3. Grammaire · القواعد",
        marks: 10,
        instruction: "خمس جمل، كل واحدة بدرجتين. اختار الإجابة الصح.",
        kind: "mcq",
        items: [
          { q: "Je ____ égyptien.", o: ["suis", "est", "sommes"], c: 0, ar: "je + suis." },
          { q: "Ma sœur ____ quinze ans.", o: ["a", "as", "ont"], c: 0, ar: "ma sœur = elle، فالفعل a." },
          { q: "Je n’aime ____ le sport.", o: ["pas", "de", "ne"], c: 0, ar: "النفي ne … pas." },
          { q: "____ trousse est dans le sac.", o: ["Ma", "Mon", "Mes"], c: 0, ar: "trousse مؤنث ← ma." },
          { q: "Je vais ____ lycée.", o: ["au", "à la", "aux"], c: 0, ar: "à + le = au." }
        ]
      },
      {
        key: "prod-a",
        title: "4.A. Production écrite · الرد على إيميل",
        marks: 2,
        instruction: "رد على الإيميل بجملتين كاملتين، كل جملة بدرجة. خد بالك من الإملاء والقواعد.",
        kind: "writing",
        topic: "Un ami t’écrit : « Salut ! Comment tu t’appelles ? Quel âge tu as ? »",
        points: ["اكتب جملتين كاملتين (مش «أيوه» ولا «لأ»).", "استخدم Je m’appelle… و J’ai … ans."],
        model: "Salut ! Je m’appelle Adam et j’ai seize ans. Je suis en première année au lycée.",
        note: "المواصفات بتدّي درجة للمحتوى (نص درجة لكل جملة كاملة) ودرجة للأخطاء اللغوية، وأكتر من ٣ أخطاء بتشيل الدرجة."
      },
      {
        key: "prod-b",
        title: "4.B. Production écrite · موضوع",
        marks: 2,
        instruction: "اكتب من ١٥ لـ ٢٠ كلمة عن الموضوع ده، مستخدمًا العنصرين اللي تحت.",
        kind: "writing",
        topic: "Écris un petit texte (15 à 20 mots).",
        points: ["mon copain / ma copine", "aimer le foot"],
        model: "Mon copain s’appelle Karim. Il a quinze ans. Il aime le foot et il joue au club de notre classe.",
        note: "أقل من ١٥ كلمة بتشيل نص درجة، والعنصر اللي مش مستخدم بيشيل نص درجة، وأكتر من ٣ أخطاء بتشيل نص درجة."
      }
    ]
  },
  {
    id: "modele-2",
    title: "النموذج الثاني",
    time: "ساعتين · ٣٠ درجة",
    hint: "نفس توزيع الدرجات الرسمي: قراءة ٨ + مواقف ٨ + قواعد ١٠ + تعبير ٤، بس بقطع ومواقف مختلفة.",
    note: "نفس المواصفات الرسمية (٣٠ درجة، ساعتين، أربع أجزاء). القطع هنا عن المدرسة والوقت، والجرامر على الوحدتين التالتة والرابعة.",
    sections: [
      {
        key: "ce",
        title: "1. Compréhension écrite · فهم المقروء",
        marks: 4,
        instruction: "اقرا القطعة وجاوب أربع أسئلة عليها.",
        kind: "mcq",
        textLabel: "Document A",
        text: "Voici mon emploi du temps. Le lundi, j’ai français à huit heures et maths à dix heures. Le mardi, j’ai anglais et sport. La récréation est à dix heures et demie. Je déjeune à la cantine avec mes amis.",
        items: [
          { q: "Quand est le cours de français ?", o: ["Le lundi à huit heures", "Le mardi à dix heures", "Le lundi à dix heures"], c: 0, ar: "Le lundi, j’ai français à huit heures." },
          { q: "Quelles matières a-t-il le mardi ?", o: ["Anglais et sport", "Français et maths", "Maths et arabe"], c: 0, ar: "Le mardi, j’ai anglais et sport." },
          { q: "À quelle heure est la récréation ?", o: ["À dix heures et demie", "À huit heures", "À midi"], c: 0, ar: "La récréation est à dix heures et demie." },
          { q: "Où déjeune-t-il ?", o: ["À la cantine", "À la bibliothèque", "Au gymnase"], c: 0, ar: "Je déjeune à la cantine." }
        ]
      },
      {
        key: "ce2",
        title: "Document B · القطعة التانية",
        marks: 4,
        instruction: "أربع أسئلة على القطعة التانية.",
        kind: "mcq",
        textLabel: "Document B",
        text: "Samedi, c’est l’anniversaire de ma sœur Salma. Elle a quatorze ans. La fête commence à cinq heures au club. Ma mère prépare un gâteau au chocolat. Mes cousins vont venir avec des cadeaux.",
        items: [
          { q: "Quel jour est l’anniversaire ?", o: ["Samedi", "Dimanche", "Vendredi"], c: 0, ar: "Samedi, c’est l’anniversaire." },
          { q: "Quel âge a Salma ?", o: ["Quatorze ans", "Quinze ans", "Quatre ans"], c: 0, ar: "Elle a quatorze ans." },
          { q: "Où est la fête ?", o: ["Au club", "À la maison", "Au lycée"], c: 0, ar: "La fête commence au club." },
          { q: "Qu’est-ce que la mère prépare ?", o: ["Un gâteau au chocolat", "Un gâteau aux fruits", "Une pizza"], c: 0, ar: "prépare un gâteau au chocolat." }
        ]
      },
      {
        key: "sit",
        title: "2. Situations · المواقف",
        marks: 8,
        instruction: "اختار الرد المناسب. كل موقف بدرجة.",
        kind: "mcq",
        items: [
          { q: "Tu veux savoir le nom de ton voisin de classe. Tu demandes :", o: ["Comment tu t’appelles ?", "Quelle heure il est ?", "Quel âge tu as ?"], c: 0, ar: "السؤال عن الاسم." },
          { q: "Un ami te demande « Où habites-tu ? » Tu réponds :", o: ["J’habite à Zefta.", "Je suis égyptien.", "J’ai quinze ans."], c: 0, ar: "السؤال عن المكان ← J’habite à…" },
          { q: "Le prof te demande ton emploi du temps. Tu dis :", o: ["J’ai maths le lundi.", "Je m’appelle Omar.", "J’aime le français."], c: 0, ar: "الإجابة عن الحصة واليوم." },
          { q: "Tu ne comprends pas un mot. Tu dis :", o: ["Comment dit-on ce mot en français ?", "Merci beaucoup.", "Bonne nuit."], c: 0, ar: "السؤال عن معنى كلمة." },
          { q: "Tu invites un ami à ta fête. Tu dis :", o: ["Tu veux venir à ma fête ?", "Quelle heure il est ?", "Je m’appelle Adam."], c: 0, ar: "الدعوة: Tu veux venir… ?" },
          { q: "Tu demandes l’heure du cours de maths. Tu dis :", o: ["À quelle heure est le cours de maths ?", "Quel âge tu as ?", "Qu’est-ce que c’est ?"], c: 0, ar: "السؤال عن ميعاد." },
          { q: "Ton ami t’aide. Tu dis :", o: ["Merci beaucoup !", "Excusez-moi.", "Bienvenue."], c: 0, ar: "الشكر: Merci." },
          { q: "Tu veux acheter un stylo. Tu dis :", o: ["Je voudrais un stylo, s’il vous plaît.", "J’ai un stylo.", "Voici un stylo."], c: 0, ar: "الطلب المهذب: Je voudrais…" }
        ]
      },
      {
        key: "gram",
        title: "3. Grammaire · القواعد",
        marks: 10,
        instruction: "خمس جمل، كل واحدة بدرجتين.",
        kind: "mcq",
        items: [
          { q: "Nous ____ au lycée le samedi.", o: ["allons", "allez", "vont"], c: 0, ar: "nous + allons." },
          { q: "____ cahiers sont dans le sac.", o: ["Mes", "Mon", "Ma"], c: 0, ar: "cahiers جمع ← mes." },
          { q: "Il ____ un roman et une BD.", o: ["a", "as", "avons"], c: 0, ar: "il + a." },
          { q: "Ma sœur est ____.", o: ["grande", "grand", "grands"], c: 0, ar: "sœur مؤنث ← grande." },
          { q: "On ____ à la plage le week-end.", o: ["nage", "nageons", "nagent"], c: 0, ar: "on + nage (زي il)." }
        ]
      },
      {
        key: "prod-a",
        title: "4.A. Production écrite · الرد على إيميل",
        marks: 2,
        instruction: "رد بجملتين كاملتين.",
        kind: "writing",
        topic: "Ta cousine t’écrit : « Salut ! Quel âge tu as ? Qu’est-ce que tu aimes comme sport ? »",
        points: ["جملتين كاملتين، كل واحدة معناها مستقل.", "استخدم J’ai … ans و J’aime …"],
        model: "Salut ! J’ai seize ans. J’aime le foot et je joue au club de mon quartier.",
        note: "درجة للمحتوى (نص درجة لكل جملة كاملة) ودرجة للأخطاء."
      },
      {
        key: "prod-b",
        title: "4.B. Production écrite · موضوع",
        marks: 2,
        instruction: "اكتب من ١٥ لـ ٢٠ كلمة.",
        kind: "writing",
        topic: "Écris un petit texte (15 à 20 mots) sur ton club préféré.",
        points: ["le club de lecture", "le mardi à la bibliothèque"],
        model: "J’aime le club de lecture de mon lycée. Il ouvre le mardi à la bibliothèque et je lis des romans avec mes amis.",
        note: "أقل من ١٥ كلمة بتشيل نص درجة."
      }
    ]
  },
  {
    id: "modele-3",
    title: "النموذج الثالث",
    time: "ساعتين · ٣٠ درجة",
    hint: "آخر نموذج: قراءة عن الرياضة والأجازة، ومواقف، وقواعد من الأربع وحدات، وتعبير.",
    note: "نفس المواصفات الرسمية. النموذج ده بيجمع الأربع وحدات، فاستخدمه كامتحان تجريبي قبل الامتحان.",
    sections: [
      {
        key: "ce",
        title: "1. Compréhension écrite · فهم المقروء",
        marks: 4,
        instruction: "اقرا القطعة وجاوب أربع أسئلة عليها.",
        kind: "mcq",
        textLabel: "Document A",
        text: "Le club de sport de mon lycée propose trois activités : le foot, le basket et la natation. Les élèves vont au gymnase le mercredi après-midi. Le club coûte cinquante livres par an. Pour s’inscrire, on parle au professeur de sport.",
        items: [
          { q: "Combien d’activités propose le club ?", o: ["Trois", "Deux", "Quatre"], c: 0, ar: "trois activités : le foot, le basket et la natation." },
          { q: "Quel jour les élèves vont au gymnase ?", o: ["Le mercredi", "Le mardi", "Le samedi"], c: 0, ar: "le mercredi après-midi." },
          { q: "Combien coûte le club ?", o: ["Cinquante livres par an", "Quinze livres par an", "Cent livres par an"], c: 0, ar: "cinquante livres par an." },
          { q: "À qui parle-t-on pour s’inscrire ?", o: ["Au professeur de sport", "Au directeur", "À la bibliothécaire"], c: 0, ar: "on parle au professeur de sport." }
        ]
      },
      {
        key: "ce2",
        title: "Document B · القطعة التانية",
        marks: 4,
        instruction: "أربع أسئلة على القطعة التانية.",
        kind: "mcq",
        textLabel: "Document B",
        text: "Pendant les vacances, ma famille va à la plage d’Alexandrie. Nous nageons le matin et nous jouons au badminton l’après-midi. Le soir, nous mangeons du poisson au restaurant. Ma petite sœur prend des photos avec son téléphone.",
        items: [
          { q: "Où va la famille ?", o: ["À la plage d’Alexandrie", "À la montagne", "Au Caire"], c: 0, ar: "à la plage d’Alexandrie." },
          { q: "Qu’est-ce qu’ils font le matin ?", o: ["Ils nagent", "Ils jouent au badminton", "Ils prennent des photos"], c: 0, ar: "Nous nageons le matin." },
          { q: "Qu’est-ce qu’ils mangent le soir ?", o: ["Du poisson", "Du poulet", "Une pizza"], c: 0, ar: "nous mangeons du poisson." },
          { q: "Qui prend des photos ?", o: ["La petite sœur", "Le père", "La mère"], c: 0, ar: "Ma petite sœur prend des photos." }
        ]
      },
      {
        key: "sit",
        title: "2. Situations · المواقف",
        marks: 8,
        instruction: "اختار الرد المناسب. كل موقف بدرجة.",
        kind: "mcq",
        items: [
          { q: "Tu veux connaître le prix d’un livre. Tu demandes :", o: ["Combien coûte ce livre ?", "Quel âge tu as ?", "Où est le livre ?"], c: 0, ar: "السؤال عن السعر: Combien coûte…" },
          { q: "Un ami te demande « Tu aimes le sport ? » Tu réponds :", o: ["Oui, j’aime le foot.", "Je m’appelle Ali.", "J’ai quinze ans."], c: 0, ar: "الرد على سؤال الحب." },
          { q: "Tu es en retard. Tu dis au professeur :", o: ["Je suis désolé, je suis en retard.", "Bonne nuit !", "Bienvenue !"], c: 0, ar: "الاعتذار عن التأخير." },
          { q: "Tu veux inviter ton ami au cinéma. Tu dis :", o: ["Tu veux aller au cinéma avec moi ?", "Quelle heure il est ?", "Je suis égyptien."], c: 0, ar: "الدعوة للخروج." },
          { q: "Ton ami te dit « Bonne année ! » Tu réponds :", o: ["Merci, toi aussi !", "Au revoir !", "Excusez-moi !"], c: 0, ar: "الرد على التهنئة." },
          { q: "Tu demandes à ton ami son sport préféré. Tu dis :", o: ["Quel est ton sport préféré ?", "Quel âge tu as ?", "Où habites-tu ?"], c: 0, ar: "السؤال عن الرياضة المفضلة." },
          { q: "Tu veux savoir le jour de la fête. Tu demandes :", o: ["C’est quand, la fête ?", "C’est où, la fête ?", "C’est quoi, la fête ?"], c: 0, ar: "السؤال عن اليوم: C’est quand." },
          { q: "Quelqu’un te dit « Merci pour le cadeau ! » Tu réponds :", o: ["De rien !", "Au revoir !", "Bonne nuit !"], c: 0, ar: "De rien = العفو." }
        ]
      },
      {
        key: "gram",
        title: "3. Grammaire · القواعد",
        marks: 10,
        instruction: "خمس جمل، كل واحدة بدرجتين.",
        kind: "mcq",
        items: [
          { q: "Elles ____ intelligentes.", o: ["sont", "est", "sommes"], c: 0, ar: "elles + sont." },
          { q: "Je n’ai ____ de frère.", o: ["pas", "ne", "deux"], c: 0, ar: "ne … pas." },
          { q: "____ amie est à la bibliothèque.", o: ["Mon", "Ma", "Mes"], c: 0, ar: "amie مؤنث بيبدأ بحرف متحرك ← mon." },
          { q: "Il va ____ gymnase.", o: ["au", "à la", "aux"], c: 0, ar: "à + le = au." },
          { q: "Mes cousins sont ____.", o: ["grands", "grand", "grandes"], c: 0, ar: "cousins مذكر جمع ← grands." }
        ]
      },
      {
        key: "prod-a",
        title: "4.A. Production écrite · الرد على إيميل",
        marks: 2,
        instruction: "رد بجملتين كاملتين.",
        kind: "writing",
        topic: "Ton ami t’écrit : « Salut ! Qu’est-ce que tu fais le week-end ? Tu aimes le cinéma ? »",
        points: ["جملتين كاملتين.", "استخدم on / j’aime…"],
        model: "Salut ! Le week-end, on joue au foot avec mes amis. J’aime aussi le cinéma et je regarde des films le soir.",
        note: "درجة للمحتوى ودرجة للأخطاء."
      },
      {
        key: "prod-b",
        title: "4.B. Production écrite · موضوع",
        marks: 2,
        instruction: "اكتب من ١٥ لـ ٢٠ كلمة.",
        kind: "writing",
        topic: "Écris un petit texte (15 à 20 mots) sur ton anniversaire.",
        points: ["mon anniversaire / le 22 décembre", "inviter mes amis"],
        model: "Mon anniversaire est le 22 décembre. J’invite mes amis et ma mère prépare un gâteau. Nous sommes très contents.",
        note: "أقل من ١٥ كلمة بتشيل نص درجة."
      }
    ]
  }
];
