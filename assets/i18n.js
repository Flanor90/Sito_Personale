/* ============================================================
   i18n.js — internazionalizzazione del sito (IT / EN / ES)
   ------------------------------------------------------------
   L'italiano è la lingua di default: vive direttamente nell'HTML
   ed è il fallback. Le traduzioni EN/ES stanno nel dizionario
   qui sotto, indicizzate dalla chiave `data-i18n` degli elementi.
   Se una chiave manca, l'elemento resta in italiano: il sito
   non si rompe mai, nemmeno con traduzioni parziali.

   Contenuti dinamici (stepper, articoli, test) NON usano questo
   dizionario: espongono i propri testi tradotti e leggono la
   lingua attiva da window.SiteI18N.lang.
   ============================================================ */
(function () {
  'use strict';

  var LANGS = ['it', 'en', 'es'];

  /* ----------------------------------------------------------
     DIZIONARIO
     Chiavi organizzate per sezione. I valori possono contenere
     HTML inline (es. <strong>). L'italiano non è qui: è nell'HTML.
     ---------------------------------------------------------- */
  var DICT = {
    en: {
      /* --- Meta / html lang --- */
      'html.lang': 'en',

      /* --- Navbar --- */
      'nav.chisono': 'About',
      'nav.servizi': 'Services',
      'nav.test': 'Free tests',
      'nav.portfolio': 'Portfolio',
      'nav.articoli': 'Articles',
      'nav.primocolloquio': 'First session',
      'nav.lang.aria': 'Site language',

      /* Dropdown servizi */
      'svc.terapia.t': 'Individual & couples therapy',
      'svc.terapia.d': 'Approach and Demand Analysis',
      'svc.expat.t': 'Italians abroad',
      'svc.expat.d': 'Online therapy in Italian',
      'svc.superv.t': 'Clinical supervision',
      'svc.superv.d': 'For psychologists, therapists & teams',
      'svc.psicovoice.t': 'PsicoVoice',
      'svc.psicovoice.d': 'The web app for psychologists',

      /* Menu mobile */
      'm.group.percorsi': 'Therapy paths',
      'm.group.colleghi': 'For colleagues',
      'm.group.approfondisci': 'Explore more',
      'm.chisono': 'About',
      'm.approccio': 'Approach & therapy',
      'm.expat': 'Italians abroad',
      'm.test': 'Self-reflection tests',
      'foot.nav.articoli': 'Articles (in Italian)',
      'ris.archivio': 'All articles, including the latest (in Italian)',
      'm.superv': 'Clinical supervision',
      'm.psicovoice': 'PsicoVoice',
      'm.percorso': 'Experience & CV',
      'm.portfolio': 'Portfolio & case studies',
      'm.articoli': 'Articles (in Italian)',
      'm.compendi': 'Free guides & compendia',
      'nav.letture': 'Articles & guides',
      'm.email': 'Email',
      'm.whatsapp': 'WhatsApp',
      'm.cta': 'Book a first session',
      'm.lang.label': 'Language',

      /* --- Hero --- */
      'hero.badge': 'Online therapy across Italy and for Italians abroad · Office in Itri (LT)',
      'hero.tagline': 'Every request for help already contains a direction. Together we can decode it.',
      'hero.title': 'Psychotherapy for times of transition, even far from home.<br><span class="text-mirtillo-600">Online across Italy and abroad, and in person in Itri (LT).</span>',
      'hero.free': 'We begin with a 45-minute exploratory session, online or in person, which is free if you book it through this site.',
      'hero.p1': 'I\'m <strong>Alberto Del Bove</strong>, a psychologist and <strong>psychoanalytic psychotherapist</strong> registered with the Lazio Board, and I work with adults and couples.',
      'hero.p2': 'I work with people going through anxiety and panic attacks, depression, burnout, difficulties in their relationship or with others, or a transition they can\'t yet put a name to.',
      'hero.cta1': 'Book the first session',
      'hero.cta2': 'Couples path',
      'hero.testlink': 'Not sure where to start? Take a free 2-minute test',
      'hero.badge1': 'Lazio Psychologists\' Board no. 23754',
      'hero.badge2': 'Specialisation SPS Rome, 2022',
      'hero.badge3': 'IT · EN · ES',
      'hero.figcaption': 'A first exploratory session: a space to understand together what you need.',

      /* --- Teaser test --- */
      'teaser.kicker': 'Free · anonymous · 2-3 minutes · with PDF report',
      'teaser.title': 'Four tests to start understanding yourself better.',
      'teaser.chip.personalita': 'Personality',
      'teaser.chip.carico': 'Workload',
      'teaser.chip.adhd': 'Attention & impulsivity',
      'teaser.chip.domanda': 'Your demand',
      'teaser.cta': 'Take a free test',

      /* --- Chi sono --- */
      'chi.kicker': 'About',
      'chi.title': 'Who you\'ll find on the other side',
      'chi.p1': 'My path begins at <strong>Sapienza University of Rome</strong>, where I graduated in Clinical Psychology after a bachelor\'s in Psychological Sciences. Since <strong>2018</strong> I\'ve been a licensed psychologist and immediately started working on two fronts: private clinical practice and coordinating projects in social-health organisations, where I learned that people\'s distress never lives in a vacuum, but within precise relationships, contexts and organisational cultures.',
      'chi.p2': 'In <strong>2022</strong> I completed the four-year specialisation school in <strong>Psychoanalytic Psychotherapy at SPS in Rome</strong>, training in <strong>Demand Analysis</strong>: an approach that isn\'t satisfied with the symptom, but explores the meaning of the request for help within the history and contexts of the person who brings it.',
      'chi.p3': 'I know online therapy from the inside: at <strong>Unobravo</strong> I was a psychotherapist, <strong>Clinical Team Lead</strong> and CME trainer, then at <strong>BetterHelp</strong> <strong>Clinical Operations Manager</strong> for the European markets. Years spent looking after the quality of other therapists\' work taught me what makes a session work, even through a screen.',
      'chi.p4': 'From this dual experience came <strong>PsicoVoice</strong>, the practice-management and billing software for psychologists that I founded: the point where my clinical soul meets my digital and managerial one.',
      'chi.quote': 'Why does all this matter to you? Because when you talk to me about burnout, a difficult boss, a job that drains you or a career abroad, I don\'t have to imagine that world: I\'ve worked inside it, every day.',
      'chi.link': 'If you recognise yourself in these words, let\'s talk: book a first session',
      'chi.percorso': 'My full background, training and how I work',
      'chi.stat1': 'years of clinical practice',
      'chi.stat2': 'working languages',
      'chi.stat3': 'settings: online and in person',

      /* --- Approccio --- */
      'app.kicker': 'Therapeutic approach',
      'app.title': 'Demand Analysis: <br>starting from what you ask, not only from what you feel',
      'app.intro': 'When someone asks for help, they bring much more than a symptom: they bring a story, relationships, a context. The psychoanalytic approach based on <strong>Demand Analysis</strong> works exactly there — on the meaning that anxiety, blocks or fatigue take on <em>in your life</em>, to turn suffering into understanding and understanding into the possibility of growth.',
      'app.c1.t': 'Listening to the demand',
      'app.c1.d': 'The first task isn\'t to give answers, but to understand together what you\'re really asking: of yourself, of others, of your life contexts. Often this is where change begins.',
      'app.c2.t': 'The person in their contexts',
      'app.c2.d': 'Family, couple, work: symptoms speak the language of the relationships we live in. We work on the relationship between you and your systems of belonging, not on a diagnostic label.',
      'app.c3.t': 'From understanding to growth',
      'app.c3.d': 'The goal isn\'t just to feel better, but to gain tools to read situations, manage relationships and build growth paths that stay yours even after therapy.',
      'app.online.badge': 'My main setting',
      'app.online.t': 'Online therapy',
      'app.online.d': 'I\'ve worked online for years, with hundreds of paths followed through the main digital therapy platforms. The online setting, if done with method, has the same depth as the analyst\'s room — with a few extra advantages:',
      'app.online.li1': 'Continuity: therapy follows you even if you move, travel or live abroad',
      'app.online.li2': 'Flexible scheduling, designed also for those with intense work rhythms',
      'app.online.li3': 'The comfort of a space of your own, which often makes it easier to open up',
      'app.online.li4': 'No time lost commuting: more energy for the therapeutic work',
      'app.online.cta': 'Book an online session',
      'app.studio.badge': 'In person',
      'app.studio.t': 'The Itri (LT) office',
      'app.studio.d': 'For those who prefer meeting in person, I see clients at my office at <strong>Via Luigi Pirandello 8, Itri</strong>, a point of reference also for Formia, Gaeta, Fondi and the southern Pontine area.',
      'app.studio.li1': 'Individual paths for adults and young adults',
      'app.studio.li2': 'Counselling and support for couples and families',
      'app.studio.li3': 'Possibility of mixed formats: office + online',
      'app.studio.cta': 'Book an in-person session',

      /* --- Primo colloquio --- */
      'pc.kicker': 'No leap in the dark',
      'pc.title': 'How the first session works',
      'pc.intro': 'Four steps, no commitment: knowing what to expect is already part of taking care of yourself.',
      'pc.tab0': 'You write to me',
      'pc.tab1': 'I reply',
      'pc.tab2': 'We get to know each other',
      'pc.tab3': 'We decide together',
      'pc.cta': 'Take the first step',
      'pc.note': 'The first session is free if you book it through this site, lasts 45 minutes and doesn\'t commit you to continuing.',

      /* --- Expat --- */
      'expat.kicker': 'Italians abroad',
      'expat.title': 'Online psychotherapy for Italians living abroad',
      'expat.p1': 'Living in another country is an experience that transforms you — and one that sometimes tests you more than you\'d imagine: homesickness, a sense of uprooting, relationships to rebuild, a professional identity to redefine. And when the time comes to ask for help, doing it <strong>in a language that isn\'t yours</strong> can make everything harder.',
      'expat.p2': 'Psychotherapy works with nuance: with the exact words of your story, with the sayings of home, with what stays unspoken. That\'s why, for many Italians abroad, being able to do therapy <strong>in your mother tongue</strong> isn\'t a detail: it\'s the condition for the therapeutic work to go deep.',
      'expat.p3': 'I\'ve lived and worked between <strong>Italy and Spain</strong> and for years I operated in international, remote-first organisations: I know first-hand the struggles and resources of expat life. Online sessions adapt to your time zone and follow you wherever your path takes you.',
      'expat.tag1': 'Sessions in Italian, wherever you are',
      'expat.tag2': 'Flexible hours in your time zone',
      'expat.tag3': 'First-hand experience of expat life',
      'expat.cta': 'Write to me from where you are',

      /* --- Test section --- */
      'test.kicker': 'Free interactive tools',
      'test.title': 'Four tests to start understanding yourself better',
      'test.intro': 'Four short self-observation tools, built with clinical criteria: personality, the real weight of work, attention and impulsivity, and what you\'re truly looking for. <strong>Free, anonymous, no sign-up</strong> — your answers never leave your device.',
      'test.card1.badge': 'Most loved',
      'test.card1.t': 'What psychological type are you?',
      'test.card1.d': '9 questions inspired by C.G. Jung to discover where you find energy, how you read the world and how you decide. 8 profiles, with strengths and room to grow — no labels.',
      'test.card1.time': '3 minutes',
      'test.card1.q': '9 questions',
      'test.card2.badge': 'For those who overwork',
      'test.card2.t': 'How much is work costing you?',
      'test.card2.d': '8 concrete situations to measure your level of wear: energy, detachment, recovery. A clear score out of 24, four reading bands and the signals not to ignore.',
      'test.card2.time': '2 minutes',
      'test.card2.q': '8 questions',
      'test.card3.badge': 'The deepest',
      'test.card3.t': 'What are you really asking for?',
      'test.card3.d': '5 questions inspired by Demand Analysis to bring into focus the area of your life asking for attention: relationships, work, identity or direction.',
      'test.card3.time': '2 minutes',
      'test.card3.q': '5 questions',
      'test.card4.badge': 'New',
      'test.card4.t': 'Attention and impulsivity: how much do they weigh?',
      'test.card4.d': '10 everyday situations inspired by adult ADHD screening questionnaires. It\'s not a diagnosis: it\'s a lead to understand whether it\'s worth exploring with a professional.',
      'test.card4.time': '3 minutes',
      'test.card4.q': '10 questions',
      'test.start': 'Start the test',
      'test.alltests': 'All tests',
      'test.back': 'Previous question',
      'test.result.disclaimer': 'This tool offers food for self-observation: it\'s not a diagnostic test and doesn\'t replace a professional assessment.',
      'test.download': 'Download the PDF report',
      'test.result.share.q': 'Want to put words to this result? Book a session and share it with me: it\'ll be a great starting point.',
      'test.result.share.cta': 'Book and share the result',
      'test.restart': 'Retake this test',
      'test.other': 'Try another test',
      'test.faq.title': 'Frequently asked questions about the tests',
      'test.faq1.q': 'Are these tests a psychological diagnosis?',
      'test.faq1.a': 'No. They\'re self-observation tools built with clinical criteria, meant to spark reflection — not to classify you. A real assessment can only come from meeting a professional: if a result strikes you, the first session is the right place to explore it.',
      'test.faq2.q': 'Where do my answers end up?',
      'test.faq2.a': 'Nowhere: the tests run entirely in your browser. Answers are not saved, tracked or sent — only you see the result, and you decide whether to share it with me in the contact form. If at the end you choose to leave your email, only that address and the name of the test you have just taken are sent — never your answers, never your result — so that the emails you receive are about the right theme. You can unsubscribe whenever you like.',
      'test.faq3.q': 'How long do they take and how much do they cost?',
      'test.faq3.a': 'Two to three minutes each, and they\'re completely free. You can retake them as often as you like: even watching how your answers change over time is interesting information.',
      'test.faq4.q': 'What do I do with the result?',
      'test.faq4.a': 'You can keep it for yourself as food for thought, or share it with me in one click: the button under each result pre-fills the contact form. In the first session we\'ll start from there — from what the test stirred, more than from the score itself.',

      /* --- Percorso / CV --- */
      'perc.kicker': 'Experience & CV',
      'perc.title': 'The stages of a dual path',
      'perc.intro': 'From the present to the roots: on one side clinical and organisational work, on the other a training that never stopped.',
      'perc.lavoro.h': 'Professional experience',
      'perc.form.h': 'Education',
      'perc.today': 'Today',
      'perc.inprogress': 'In progress',
      'perc.l1.h': 'Founder',
      'perc.l1.d': 'PsicoVoice is the practice-management and billing software for psychologists that I founded: the meeting point between my clinical soul and my digital, managerial one.',
      'perc.l2.h': 'Clinical Operations Manager (EU)',
      'perc.l2.d': 'At the world\'s largest online therapy platform I contributed to clinical quality and operations across the European markets: professional selection, service standards and regulatory compliance.',
      'perc.l3.h': 'Clinical Team Lead, psychotherapist and CME trainer',
      'perc.l3.d': 'At the leading Italian online-psychology platform I contributed to clinical quality, retention and engagement of the therapist team, overseeing their selection, development and accredited CME training.',
      'perc.l4.date': 'Since 2018 · Private practice',
      'perc.l4.h': 'Psychologist and Psychotherapist',
      'perc.l4.d': 'Psychotherapy paths online and in person, between Italy and Spain, with adults, couples and families.',
      'perc.l5.date': '2018 – 2021 · Social-health organisations',
      'perc.l5.h': 'Psychologist & Project Manager',
      'perc.l5.d': 'Coordinating inclusion and employability programmes, skills assessment and management of multidisciplinary teams in residential and community settings.',
      'perc.f1.date': 'Since January 2026 · Arden University (UK)',
      'perc.f1.h': 'MSc in Strategic Human Resource Management (CIPD Level 7)',
      'perc.f1.d': 'CIPD-, CMI-, SHRM- and HRCI-accredited master\'s: talent and reward, people analytics, employment relations and labour law, wellbeing and performance, organisational development and change. Affiliate Member of the Chartered Management Institute (CMI).',
      'perc.f1.link': 'See three case studies from the Master\'s',
      'perc.f2.h': 'Specialisation in Psychoanalytic Psychotherapy',
      'perc.f2.d': 'Four-year school oriented to Demand Analysis: the approach that guides all my clinical work.',
      'perc.f3.h': 'Licence and registration with the Board (no. 23754)',
      'perc.f3.d': 'Psychologist licensed to practise since 26 March 2018.',
      'perc.f4.h': 'Master\'s degree in Clinical Psychology',
      'perc.f5.h': 'Bachelor\'s degree in Psychological Sciences',
      'perc.skills.clin': 'Clinical skills',
      'perc.skills.mgr': 'Managerial skills',
      'perc.story': 'This is my story. <span class="text-mirtillo-700">The first session is for you to tell me yours.</span>',
      'perc.story.cta': 'Book a first session',

      /* --- Supervisione --- */
      'sup.kicker': 'For psychologists, therapists & teams',
      'sup.title': 'Clinical supervision: a third space to think about your work',
      'sup.p1': 'Supervision isn\'t a check on your work, nor a place to receive the "right answer". It\'s a <strong>third space</strong> in which to stop and think together about a case, a therapeutic relationship, an impasse — and rediscover the freedom to move when clinical work becomes dense, confusing or too heavy.',
      'sup.p2': 'Often what we call "difficulty with a patient" is really a <strong>question the case addresses to us</strong>: to our way of listening, to our blind spots, to the contexts we work in. Supervision exists precisely to put words to that question.',
      'sup.model.label': 'How I run them: Demand Analysis applied to supervision',
      'sup.c1.t': 'The case and its demand',
      'sup.c1.d': 'We start from the clinical material you bring — sessions, dreams, moments of stalemate — to focus on what the patient is really asking, of themselves and of you, beyond the stated symptom.',
      'sup.c2.t': 'The relationship and countertransference',
      'sup.c2.d': 'What you feel in session — boredom, irritation, protectiveness, urgency — isn\'t a disturbance to correct but a tool of knowledge. We learn to read it as information about the case.',
      'sup.c3.t': 'The context and the institution',
      'sup.c3.d': 'No case lives in a vacuum: service, platform, budget, mandate. Having led clinical teams in digital mental-health companies, I bring a view on the organisational dynamics you work in too.',
      'sup.online.t': 'Online',
      'sup.online.d': 'By video call, wherever you practise. I\'ve supervised and trained therapists remotely for years: the online setting, held with method, has the same density as in person.',
      'sup.studio.t': 'In person',
      'sup.studio.d': 'At the Itri (LT) office, for those who prefer meeting in person or for periodic supervision cycles, also in a mixed format with online sessions.',
      'sup.formats.t': 'Available formats',
      'sup.formats.li1.b': 'Individual',
      'sup.formats.li1.d': '— a path on your cases and your clinical style, for newly registered or experienced colleagues.',
      'sup.formats.li2.b': 'Group',
      'sup.formats.li2.d': '— small peer intervision groups, where one person\'s case becomes everyone\'s thinking.',
      'sup.formats.li3.b': 'For teams and services',
      'sup.formats.li3.d': '— institutional supervision for clinical teams, cooperatives and platforms.',
      'sup.cta': 'Request a supervision',

      /* --- Risorse / Articoli --- */
      'ris.kicker': 'Resources & Articles',
      'ris.title': 'Starting points for reflection',
      'ris.intro': 'Short reads on themes I meet every day, in therapy and in organisations.',
      'ris.readmore': 'Read the article',
      'ris.a1.cat': 'Work & wellbeing',
      'ris.a1.t': 'Burnout: when it\'s the context asking too much of you',
      'ris.a1.d': 'Burnout isn\'t a personal weakness: it\'s a sick relationship between person and organisation. Recognising the early signs — cynicism, exhaustion, detachment — is the first step to not normalising them.',
      'ris.a2.cat': 'Anxiety',
      'ris.a2.t': 'Anxiety isn\'t an enemy: it\'s a message to translate',
      'ris.a2.d': 'Panic attacks and generalised anxiety are frightening, but they rarely come "out of nowhere". They often signal a conflict between what we live and what we desire: listening to them is more useful than fighting them.',
      'ris.a3.cat': 'Demand Analysis',
      'ris.a3.t': '"What am I really asking for?" The power of understanding your own demand',
      'ris.a3.d': 'Behind "I want to stop feeling bad" there\'s always a more precise request: to be seen, to change a relationship, to find a direction again. Therapy begins when that demand finds its words.',
      'ris.a4.cat': 'Attention & trauma',
      'ris.a4.t': 'Adult ADHD: what if distraction were also a protection?',
      'ris.a4.d': 'Not all inattention has the same story. In psychoanalytic terms, being distracted and never stopping can also be a way not to feel: understanding what one is distracted from changes the course of care.',
      'ris.a5.cat': 'Living abroad',
      'ris.a5.t': 'Therapy in your mother tongue: why the words of home reach deeper',
      'ris.a5.d': 'You can live perfectly well in a second language — and realise that, when it comes to saying pain, foreign words don\'t weigh. The unconscious has an accent: in therapy it makes the difference.',
      'ris.a6.cat': 'Living abroad',
      'ris.a6.t': 'Living elsewhere: the invisible fatigue of those who leave',
      'ris.a6.d': 'Expatriation is told as an adventure, but it\'s also a silent grief: language, rituals, belonging. Naming this fatigue is the first step to truly inhabiting the place you chose to live.',
      'ris.a7.cat': 'About me',
      'ris.a7.t': 'Why I do this job (and why in two worlds)',
      'ris.a7.d': 'Psychotherapist and People Manager: two words that seem distant and that, in my story, have always spoken to each other. A personal account of how I got here.',
      'ris.a8.cat': 'Psychology & technology',
      'ris.a8.t': 'Can an artificial intelligence be your therapist?',
      'ris.a8.d': 'The Italian Psychologists\' Association has gone to court against a platform offering sessions run by AI-generated therapists. This isn\'t professional-guild news: it concerns anyone who has opened an app at two in the morning.',
      'ris.a9.cat': 'Psychology & technology',
      'ris.a9.t': 'Why it\'s easier to tell a machine',
      'ris.a9.d': 'The sequel to the piece on the Psychologists\' Association case. If confiding in an AI is easier, it\'s because talking to a person costs something — and it\'s worth asking what, exactly.',

      /* --- Portfolio --- */
      'pf.kicker': 'Portfolio · MSc Strategic HRM',
      'pf.title': 'Three case studies across people, organisations and data',
      'pf.intro': 'Since January 2026 I\'ve been studying <strong>Strategic Human Resource Management</strong> (MSc, CIPD Level 7) at Arden University. These three academic projects show the other half of how I see things: I read organisations — platforms, teams, data — with the same critical attention I bring to listening to people in therapy.',
      'pf.c1.kicker': 'Strategic Planning & Ethics',
      'pf.c1.t': 'One mission, two workforces',
      'pf.c1.d': 'An Italian digital mental-health platform: 300 employees and 7,000 self-employed professionals. The model holds on paper — but a restructuring run at two speeds and a decision that was never explained show where strategy and ethics part ways.',
      'pf.c1.chip3': 'Carroll\'s CSR',
      'pf.c1.chip4': 'Ethical lenses',
      'pf.c1.meta1': 'Academic report',
      'pf.c1.meta2': '6 min read',
      'pf.c2.kicker': 'People Analytics',
      'pf.c2.t': 'The data a company watches — and the data it never collects',
      'pf.c2.d': 'A global SaaS company, 370 people across twelve countries: performance is measured every month, but no one collects engagement, reasons for leaving, or training ROI. An analysis of how people data becomes value — or stays mere control.',
      'pf.c2.chip2': 'Ulrich\'s model',
      'pf.c2.chip4': 'Stakeholder theory',
      'pf.c2.meta1': 'Presentation + podcast',
      'pf.c2.meta2': '5 min read',
      'pf.c3.kicker': 'Employment Relations & Law',
      'pf.c3.t': 'The therapist and the algorithm',
      'pf.c3.d': 'A global online-therapy platform, 30,000 contractor therapists: no one negotiates the rules of work, because they\'re written into the software. Industrial relations, voice and the psychological contract where management is an algorithm — and what Italian and EU law have to say.',
      'pf.c3.chip1': 'Dunlop\'s system',
      'pf.c3.chip3': 'Psychological contract',
      'pf.c3.meta1': 'Academic report',
      'pf.c3.meta2': '6 min read',
      'pf.readcs': 'Read the case study',
      'pf.disclaimer': 'The three pieces were written as Master\'s assessments and are summarised here in accessible form. The organisations analysed are anonymised, as in the originals; data and episodes cited come from the assessments themselves and from public sources.',

      /* --- Compendi & Guide (pubblicazioni a pagamento) --- */
      'nav.compendi': 'Compendia',
      'nav.compendi.badge': 'new',
      'comp.badge': 'New releases every week',
      'comp.kicker': 'Compendia & tools',
      'comp.title': 'In-depth clinical writing, meant to be read in full',
      'comp.intro': 'Every week I publish new compendia and guides: long, carefully written texts for those who want to go deep. Here you\'ll find a free excerpt of each; the full text is available on Gumroad.',
      'comp.new': 'New',
      'comp.c4.badge': 'For therapists',
      'comp.c4.t': 'ADHD and relational trauma',
      'comp.c4.d': 'A compendium for clinicians that reads attentional dysregulation also as the outcome of a relational history, without replacing one label with another: neither only genetics nor only trauma.',
      'comp.c5.badge': 'For those living with ADHD',
      'comp.c5.t': 'More than the diagnosis: ADHD, your history and who you are',
      'comp.c5.d': 'The second volume in the series "Understanding your own mind". You are not broken, you are not lazy and you are not your diagnosis: your attention has a history, and it took shape inside relationships.',
      'comp.c6.badge': 'For clinicians',
      'comp.c6.t': 'ADHD and Relational Trauma',
      'comp.c6.d': 'A standalone English volume, not a translation: it reads attentional dysregulation also as the outcome of a relational history, written for colleagues who work in English.',
      'comp.c1.badge': 'For therapists',
      'comp.c1.t': 'Adult ADHD: a psychodynamic reading',
      'comp.c1.d': 'A compendium for psychodynamically oriented psychotherapists who meet adult patients with ADHD, without reducing the person to their executive functioning.',
      'comp.c2.badge': 'For those living with ADHD',
      'comp.c2.t': 'Adult ADHD: a guide to understanding yourself',
      'comp.c2.d': 'A guide for adults with ADHD (or who suspect they have it): clear words to understand yourself, stories to recognise yourself in, strategies on your side.',
      'comp.c3.badge': 'For clinicians',
      'comp.c3.t': 'Adult ADHD: a psychodynamic compendium',
      'comp.c3.d': 'The English edition of the compendium for clinicians: the same psychodynamic reading of adult ADHD, written for colleagues who work in English.',
      'comp.readexcerpt': 'Read the excerpt',
      'comp.buy': 'Buy on Gumroad',
      'comp.note': 'The excerpts published here are a small preview: the full text, with every chapter, is reserved for those who buy the publication on Gumroad.',

      /* --- PsicoVoice --- */
      'pv.kicker': 'A project I founded · for fellow psychologists',
      'pv.title': 'The web app that simplifies invoices and patient management',
      'pv.p': 'I created <strong class="text-white">PsicoVoice</strong> to free psychologists and psychotherapists from bureaucracy: invoicing, cash-basis VAT, patient and appointment management in a single tool, designed by someone who knows the profession from the inside.',
      'pv.cta': 'Discover PsicoVoice · www.psicovoice.it',
      'pv.li1': 'Invoicing and cash-basis VAT without the headache',
      'pv.li2': 'Tidy patient records and files',
      'pv.li3': 'Appointments and reminders at a glance',
      'pv.li4': 'Tailored to the psychology profession',

      /* --- Contatti --- */
      'con.kicker': 'Contact & Location',
      'con.title': 'The first step is a question',
      'con.intro': 'This isn\'t a diagnostic questionnaire: it\'s the first space where your demand is heard. Tell me what you like, however it comes. <strong>I\'ll get back to you myself, usually within a few hours,</strong> to arrange a first exploratory session, online or in person: if you book it here, it\'s free and lasts 45 minutes.',
      'con.f.nome': 'Full name',
      'con.f.nome.ph': 'Your name',
      'con.f.email': 'Email',
      'con.f.email.ph': 'name@example.com',
      'con.f.tel': 'Phone',
      'con.f.tel.opt': '(optional)',
      'con.f.setting': 'Setting preference',
      'con.f.setting.online': 'Online',
      'con.f.setting.studio': 'In person in Itri (LT)',
      'con.f.setting.nonso': 'Not sure yet',
      'con.f.temi.legend': 'What would you like to talk about?',
      'con.f.temi.help': 'Select one or more themes, only if you like: it helps me welcome you better, it\'s not required.',
      'con.f.tema.ansia': 'Anxiety / Panic attacks',
      'con.f.tema.burnout': 'Work stress / Burnout',
      'con.f.tema.rel': 'Relationship difficulties',
      'con.f.tema.crescita': 'Personal growth',
      'con.f.tema.orient': 'Career guidance',
      'con.f.tema.estero': 'I live abroad',
      'con.f.tema.coppia': 'Couples path',
      'con.f.tema.superv': 'Clinical supervision (for colleagues)',
      'con.f.temi.feedback': 'Thank you: we\'ll start from here.',
      'con.f.msg': 'Your message',
      'con.f.msg.ph': 'Write freely: what brings you here, for how long, what you\'d like to change…',
      'con.f.send.email': 'Send request',
      'con.f.send.wa': 'Message me on WhatsApp',
      'con.f.copy': 'Or copy the message',
      'con.f.copy.and': 'and send it however you prefer',
      'con.f.privacy': 'Your data is used only to get back to you and is treated confidentially, respecting professional secrecy and the GDPR.',
      'con.info.t': 'Direct contacts',
      'con.info.email': 'Email',
      'con.info.tel': 'Phone / WhatsApp',
      'con.info.studio': 'Office',
      'con.map.note': 'The office is in Itri, in the province of Latina, easily reached from Formia, Gaeta, Fondi, Sperlonga and the whole southern Pontine area.',
      'con.online.t': 'Online mode',
      'con.online.d': 'Online sessions take place by video call on secure platforms, with the same confidentiality as the office. Availability in extended time slots, also for those in a different time zone.',
      'con.faq.title': 'Frequently asked questions about the path',
      'con.faq1.q': 'How much does a session cost?',
      'con.faq1.a': 'The first session is free if you book it through this site, and lasts 45 minutes. It\'s for understanding together what you need; I\'ll tell you the fee for later sessions, the frequency and the cancellation rules there, before any commitment. Sessions are tax-deductible in Italy as medical expenses.',
      'con.faq2.q': 'How long is a session and how often do we meet?',
      'con.faq2.a': 'A session usually lasts about 50 minutes. The frequency — usually weekly — isn\'t an imposed rule: we define it together based on what you bring and the phase of the path.',
      'con.faq3.q': 'How does an online session work, in practice?',
      'con.faq3.a': 'We connect by video call on a secure platform, at the agreed time. You only need a stable connection and a private space to speak freely. Confidentiality is the same as in the office, guaranteed by professional secrecy.',
      'con.faq4.q': 'What\'s the difference between a psychologist and a psychotherapist?',
      'con.faq4.a': 'A psychologist holds a psychology degree and is licensed by the Board; a psychotherapist additionally holds a four-year specialisation that qualifies them to treat with psychotherapy. I\'ve been a psychologist since 2018 and a psychoanalytic psychotherapist, specialised at SPS in Rome in 2022.',
      'con.faq5.q': 'Does what I say stay between us?',
      'con.faq5.a': 'Yes. Everything that emerges in session is protected by professional secrecy, to which I\'m bound by law and ethics. Your contact data too is treated in compliance with the GDPR, only to get back to you.',
      'con.faq6.q': 'Are the sessions tax-deductible?',
      'con.faq6.a': 'Yes: psychotherapy sessions are healthcare services and the invoice is deductible as a medical expense in your tax return, under current rules. You\'ll receive a proper invoice for every session.',

      /* --- Footer --- */
      'foot.role': 'Psychologist Psychotherapist · Specialist in Demand Analysis',
      'foot.board': 'Registered with the Lazio Psychologists\' Board no. 23754 (since 2018)',
      'foot.nav.chisono': 'About',
      'foot.nav.approccio': 'Approach',
      'foot.nav.expat': 'Italians abroad',
      'foot.nav.portfolio': 'Portfolio',
      'foot.nav.psicovoice': 'PsicoVoice',
      'foot.nav.newsletter': 'Newsletter',
      'foot.nav.contatti': 'Contact',
      'foot.rights': 'All rights reserved',
      'foot.close.t': 'Tell me whatever you like, however it comes.',
      'nav.approccio': 'Approach',
      'temi.estero.d': 'Uprooting, homesickness, a life to rebuild in another language.',
      'temi.estero.t': 'Living far from Italy',
      'temi.coppia.d': 'When the two of you no longer understand each other, or no longer talk.',
      'temi.coppia.t': 'Couples therapy',
      'temi.burn.d': 'When the context has been asking too much of you, for too long.',
      'temi.burn.t': 'Burnout and work stress',
      'temi.dep.d': 'When everything switches off, even sadness.',
      'temi.dep.t': 'Depression',
      'temi.ansia.d': 'When the body sounds the alarm and you can\'t tell why.',
      'temi.ansia.t': 'Anxiety and panic attacks',

      /* --- Pagina /ansia-e-attacchi-di-panico/: risposta diretta --- */
      'ansia.risposta': 'If you are looking for someone to turn to for anxiety or panic attacks, the right professional is a psychotherapist, who can help you understand where they come from and ease the weight they put on everyday life. I work psychoanalytically with adults and couples, online from anywhere in Italy and abroad, or in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, in which we work out together what is happening to you and whether a course of therapy could help.',
      'ansia.risposta.modalita': 'I see people online, by video call, wherever they live in Italy or abroad; in person, at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'ansia.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20suffer%20from%20anxiety%2Fpanic%20attacks%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
            /* --- Pagina depressione: risposta diretta --- */
      'depressione.risposta': 'If everything has felt switched off for a while and you don\'t know who to turn to, the right professional is a psychotherapist.',
      'depressione.risposta.modalita': 'I see people online from anywhere in Italy and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'depressione.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20have%20been%20feeling%20low%20for%20a%20while%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',

      /* --- Pagina coppia: risposta diretta --- */
      'coppia.risposta': 'If things between you have got stuck and you don\'t know who to turn to, the right professional is a psychotherapist.',
      'coppia.risposta.modalita': 'I see couples online from anywhere in Italy and in person at my practice in Itri (LT), and to get started just one of you can write to me.',
      'coppia.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20we%20would%20like%20to%20understand%20whether%20we%20can%20begin%20couples%20therapy.%20We%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',

      /* --- Pagina itri: risposta diretta --- */
      'itri.risposta': 'My practice is at Via Pirandello 8 in Itri, a few minutes from Formia, Gaeta and Fondi.',
      'itri.risposta.modalita': 'If you prefer, the same course of therapy can be done online.',
      'itri.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20would%20like%20to%20book%20a%20first%20session%20at%20the%20practice%20in%20Itri.',

      /* --- Pagina estero: risposta diretta --- */
      'estero.risposta': 'Do you live outside Italy and want therapy in your own language?',
      'estero.risposta.modalita': 'I work online with Italians all over the world, and also in English and Spanish.',
      'estero.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20live%20abroad%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy%20online.',

      /* --- Blocchi di risposta diretta: articoli, online, supervisione --- */
      'art.adhd.risposta': 'If you recognise yourself in this distraction and want to understand where it comes from, you can talk it over with a psychotherapist.',
      'art.adhd.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'art.adhd.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20read%20the%20article%20on%20adult%20ADHD%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.ansia.risposta': 'If anxiety is taking up more and more of your life and you don\'t know who to turn to, the right professional is a psychotherapist.',
      'art.ansia.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'art.ansia.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20suffer%20from%20anxiety%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.burnout.risposta': 'If work is wearing you down and rest is no longer enough, you can talk it over with a psychotherapist.',
      'art.burnout.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'art.burnout.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20work%20is%20wearing%20me%20down%20and%20I%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.psicoterapia.risposta': 'If you are thinking about starting psychotherapy and want to understand whether it is right for you, the first step is a conversation.',
      'art.psicoterapia.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'art.psicoterapia.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20psychotherapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.relazioni.risposta': 'If the same scene keeps coming back in your relationships, it can be worked on in individual or couples therapy.',
      'art.relazioni.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'art.relazioni.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20the%20same%20script%20keeps%20repeating%20in%20my%20relationships%20and%20I%20would%20like%20to%20understand%20whether%20we%20can%20work%20on%20it.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.estero.risposta': 'Do you live outside Italy and want therapy in your own language?',
      'art.estero.risposta.modalita': 'I work online with Italians all over the world, and also in English and Spanish.',
      'art.estero.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20live%20abroad%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy%20online.',
      'art.rientro.risposta': 'Is moving back to Italy proving harder than you expected?',
      'art.rientro.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20after%20years%20abroad%20I%20live%20in%20Italy%20again%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'art.coppiamista.risposta': 'Does one of you come from another country, and would you like to talk it through with someone?',
      'art.coppiamista.risposta.modalita': 'I see couples online from Italy and abroad, in Italian, English or Spanish, and in person at my practice in Itri (LT). To get started, just one of you can write to me.',
      'art.coppiamista.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20we%20are%20a%20couple%20and%20one%20of%20us%20comes%20from%20another%20country.%20We%20would%20like%20to%20understand%20whether%20we%20can%20begin%20couples%20therapy.%20We%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'online.risposta': 'If you are looking for a psychotherapist online, you can start from wherever you are, in Italy or abroad.',
      'online.risposta.modalita': 'Sessions take place by video call, with the same method as in the practice. We begin with a 45-minute exploratory session, free if you book it through this site.',
      'online.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20would%20like%20to%20begin%20a%20course%20of%20psychotherapy%20online.',
      'supervisione.risposta': 'If you are looking for supervision on a case or for your team, write to me and we can talk it through.',
      'supervisione.risposta.modalita': 'Supervision takes place online or in person in Itri (LT), individually or in groups.',
      'supervisione.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20am%20a%20colleague%20and%20would%20like%20some%20information%20about%20clinical%20supervision.',
      'supervisione.risposta.modulo': 'Write to me through the form',

      /* --- Blocchi di risposta diretta: test, compendi, guide, scuola --- */
      'test.risposta': 'If a test has got you thinking and you want to understand better what is happening to you, you can talk it over with a psychotherapist.',
      'test.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'test.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20took%20one%20of%20the%20tests%20on%20the%20website%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'compendi.risposta': 'If, as you read, you recognise yourself in these themes and want to talk to someone, you can write to me.',
      'compendi.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'compendi.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20saw%20the%20compendia%20on%20the%20website%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'guida.ia.risposta': 'If you notice it is easier to confide in a machine than in a person, we can start right there.',
      'guida.ia.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'guida.ia.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20read%20the%20guide%20on%20artificial%20intelligence%20and%20would%20like%20to%20understand%20whether%20we%20can%20begin%20a%20course%20of%20therapy.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',
      'scuola.risposta': 'I work with adults and couples. If you are a parent, a teacher or an adult student and feel the need to talk it over, you can write to me.',
      'scuola.risposta.modalita': 'I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT). We begin with a 45-minute exploratory session, free if you book it through this site.',
      'scuola.risposta.wa.href': 'https://wa.me/393455032318?text=Good%20morning%20Dr.%20Del%20Bove%2C%20I%20read%20the%20page%20on%20school%20psychologists%20and%20would%20like%20to%20understand%20whether%20we%20can%20talk%20about%20it.%20I%20would%20prefer%3A%20online%20%2F%20in%20person%20in%20Itri',

      /* --- Pagine di atterraggio per gli annunci (/psicoterapia-ansia/, /psicoterapia-depressione/) --- */
      'lp.ansia.h1': 'Psychotherapy for anxiety and panic attacks',
      'lp.depressione.h1': 'Psychotherapy for depression',
      'lp.presentazione': 'I am Alberto Del Bove, a psychoanalytically oriented psychotherapist (Order of Psychologists of Lazio no. 23754). I see people online from anywhere in Italy and abroad, and in person at my practice in Itri (LT).',
      'lp.colloquio.t': 'How the first session works',
      'lp.colloquio.p': 'It lasts 45 minutes, online or in person in Itri, and is free if you book it through this site. It is a chance to get to know each other and understand together whether and how to begin. At the end you decide, with no commitment.',
      'lp.lavoro.t': 'How I work',
      'lp.lavoro.p': 'I specialised in Psychoanalytic Psychotherapy at SPS in Rome, training in the Analysis of the Demand, an approach that does not stop at the symptom and looks for the meaning of the request for help within the story and contexts of the person who brings it. For you this means that our first piece of work together is understanding what you are really asking, which does not always coincide with the problem you started from. I know online therapy from the inside: at Unobravo I was a psychotherapist, Clinical Team Lead and trainer, and then Clinical Operations Manager for the European markets at BetterHelp.',
      'lp.dove.t': 'Online or in Itri',
      'lp.dove.p': 'Online, by video call, from any city in Italy or abroad. In person at my practice in Itri (LT), Via Luigi Pirandello 8, a few minutes from Formia, Gaeta and Fondi. You can also alternate the two.',
      'lp.approfondisci': 'If you would like to know more, read the full article',

'temi.leggi': 'Read the page',
      'temi.p': 'With adults and couples, online or in person. And then difficulties in relationships, transitions, questions that don\'t have a name yet: we always start from the first session.',
      'temi.title': 'The difficulties I meet most often',
      'temi.kicker': 'What I work on',
      'modi.coppia': 'The same goes for couples, online or in person: <a href="/terapia-di-coppia/" class="font-semibold text-mirtillo-700 underline underline-offset-4 decoration-mirtillo-200 hover:text-notte">how couples therapy works</a>.',
      'modi.e.a': 'Therapy for those living abroad',
      'modi.e.i3': 'The same path as someone living in Italy',
      'modi.e.i2': 'I know expat life from the inside',
      'modi.e.i1': 'The words of home, to say difficult things',
      'modi.e.d': 'Online psychotherapy in your mother tongue, with times agreed around your time zone.',
      'modi.e.t': 'From abroad',
      'modi.e.l': 'Outside Italy',
      'modi.s.a': 'The office and how to get there',
      'modi.s.i3': 'If useful, a mix of in person and online',
      'modi.s.i2': 'Couples and families',
      'modi.s.i1': 'Adults and young adults',
      'modi.s.d': 'Via Luigi Pirandello 8, a few minutes from Formia, Gaeta, Fondi and Sperlonga, with easy parking nearby.',
      'modi.s.t': 'In person',
      'modi.s.l': 'Itri (LT)',
      'modi.o.a': 'How online therapy works',
      'modi.o.i3': 'A space of your own, which often helps you open up',
      'modi.o.i2': 'Therapy follows you if you move or travel',
      'modi.o.i1': 'Flexible hours, even if you work a lot',
      'modi.o.d': 'Sessions over a secure video call, from home or wherever you are. The same work as in the room, without travelling.',
      'modi.o.t': 'Online',
      'modi.o.l': 'Across Italy',
      'modi.p': 'Same method, same care, and the same free 45-minute first session.',
      'modi.title': 'Online or in person: choose the way that suits you',
      'modi.kicker': 'How we work',
      'nav.online': 'Online',
      'nav.studio': 'Office in Itri',
      'nav.estero': 'From abroad',
      'nav.online.m': 'Online therapy, across Italy',
      'nav.studio.m': 'In person in Itri (LT)',
      'nav.estero.m': 'From abroad, in Italian',
      'cta.band.t': 'The first step is an exploratory session.',
      'cta.band.p': '45 minutes, online or in person in Itri, free if you book it through this site. I usually reply within a few hours.',
      'cta.band.btn': 'Book the first session',
      'cta.band.wa': 'Message me on WhatsApp',
      'ris.tutti': 'See all articles',
      'app.studio.link': 'Where the office is, and how to get there from Formia, Gaeta, Fondi and Terracina',
      'nav.expat': 'Italians abroad',
      'col.kicker': 'For colleagues',
      'col.title': 'Are you a psychologist or psychotherapist?',
      'col.p': 'Clinical supervision, the compendia I write for those who work in the room, PsicoVoice, my CV and the case studies from my Master: it is all on a separate page, so it doesn\'t get mixed up with those looking for therapy.',
      'col.cta': 'Go to the page for colleagues',
      'col.s1.t': 'Clinical supervision',
      'col.s1.d': 'Individual and team, online or in person',
      'col.s2.t': 'Compendia and guides',
      'col.s2.d': 'Clinical texts on ADHD, trauma and AI',
      'col.s3.d': 'The practice management web app for psychologists',
      'col.menu.d': 'Supervision, compendia, PsicoVoice',
      'col.page.h1': 'For psychologists and psychotherapists',
      'col.page.p': 'The rest of the site speaks to those looking for therapy. This page speaks to those who provide it: a supervision space to think through cases, the texts I write for those who work in the room, the tool I built for the administrative side of the job, and the path they come from.',
      'foot.close.cta': 'Write to me',
      'foot.founder': 'Founder of',
      'foot.founder.tail': '— practice management and billing for psychologists',

      /* --- Newsletter & email capture --- */
      'nl.kicker': 'The newsletter',
      'nl.title': 'One prompt a month, to look inward with more clarity',
      'nl.p': 'Every month I write you a reflection on inner life, a new self-observation tool and news about the compendia. Careful writing, never spam. Unsubscribe with one click, whenever you like.',
      'nl.b1': 'A clinical reflection, written with care',
      'nl.b2': 'New tests and tools before any other channel',
      'nl.b3': 'Excerpts and releases of the compendia',
      'nl.f.email': 'Your email',
      'nl.f.email.ph': 'name@example.com',
      'nl.f.consent': 'I agree to receive the newsletter and to the processing of my email under the <a href="#privacy-newsletter" class="underline underline-offset-2 hover:text-notte">GDPR</a>. Never shared with third parties.',
      'nl.f.cta': 'Subscribe',
      'nl.f.privacy': 'You\'ll get a confirmation email (double opt-in): your subscription is complete only after you click the link inside it. Data is processed in compliance with the GDPR.',
      'test.nl.q': 'The real question now is what to do with it. Leave your email: I\'ll write to you five times on this theme.',
      'test.nl.p': 'How a result like yours is read and how it is <em>not</em> read, how a course of therapy actually works, and a piece of clinical work from the consulting room. After that, one email a month, if you want to stay. Your test answers remain in your browser: here you only leave your address.',
      'test.nl.label': 'Your email',
      'test.nl.ph': 'name@example.com',
      'test.nl.cta': 'Subscribe',
      'test.nl.consent': 'I agree to receive the newsletter and to the processing of my email (GDPR). Unsubscribe with one click, anytime.',
      'comp.nl.title': 'Tell me when a new compendium is out',
      'comp.nl.p': 'Leave your email: I\'ll write to you at every new release, with a preview excerpt. No spam.',
      'comp.nl.label': 'Your email',
      'comp.nl.ph': 'name@example.com',
      'comp.nl.cta': 'Notify me',
      'comp.nl.consent': 'I agree to the processing of my email to receive the alerts (GDPR). Unsubscribe with one click.',
      'foot.nl.title': 'Get the newsletter',
      'foot.nl.p': 'One prompt a month. No spam.',
      'foot.nl.label': 'Your email',
      'foot.nl.ph': 'name@example.com',
      'foot.nl.cta': 'Subscribe',
      'foot.nl.consent': 'I agree to the processing of my email under the GDPR. Double opt-in: confirm by email.',
      'con.f.newsletter': 'Subscribe me to the newsletter too: one prompt a month on inner life and new releases. No spam, unsubscribe with one click.',
      'nl.ok': 'Almost there! I\'ve sent you a confirmation email: click the link inside it to complete your subscription.',
      'nl.ok.mailto': 'Your email app is opening with the request ready: send it to complete.',
      'nl.err.email': 'Please check the email address: it looks incomplete.',
      'nl.err.consent': 'To subscribe, your consent to data processing is required.',
      'nl.err.generic': 'Something went wrong. Please try again, or write to me directly.',

      /* --- Contact bars / dock --- */
      'bar.email': 'Email',
      'bar.chiama': 'Call',
      'bar.whatsapp': 'WhatsApp',
      'dock.whatsapp': 'Message me on WhatsApp',

      /* --- Article modal --- */
      'art.cta.default': 'Book a first session',
      'art.cta.text.default': 'Did you recognise yourself in these lines? We can start from here.'
    },

    es: {
      /* --- Meta / html lang --- */
      'html.lang': 'es',

      /* --- Navbar --- */
      'nav.chisono': 'Sobre mí',
      'nav.servizi': 'Servicios',
      'nav.test': 'Tests gratuitos',
      'nav.portfolio': 'Portfolio',
      'nav.articoli': 'Artículos',
      'nav.primocolloquio': 'Primera sesión',
      'nav.lang.aria': 'Idioma del sitio',

      'svc.terapia.t': 'Terapia individual y de pareja',
      'svc.terapia.d': 'Enfoque y Análisis de la Demanda',
      'svc.expat.t': 'Italianos en el extranjero',
      'svc.expat.d': 'Terapia online en italiano',
      'svc.superv.t': 'Supervisión clínica',
      'svc.superv.d': 'Para psicólogos, terapeutas y equipos',
      'svc.psicovoice.t': 'PsicoVoice',
      'svc.psicovoice.d': 'La web app para psicólogos',

      'm.group.percorsi': 'Vías de terapia',
      'm.group.colleghi': 'Para colegas',
      'm.group.approfondisci': 'Explora más',
      'm.chisono': 'Sobre mí',
      'm.approccio': 'Enfoque y terapia',
      'm.expat': 'Italianos en el extranjero',
      'm.test': 'Tests de autoobservación',
      'foot.nav.articoli': 'Artículos (en italiano)',
      'ris.archivio': 'Todos los artículos, también los más recientes (en italiano)',
      'm.superv': 'Supervisión clínica',
      'm.psicovoice': 'PsicoVoice',
      'm.percorso': 'Experiencia y CV',
      'm.portfolio': 'Portfolio y casos de estudio',
      'm.articoli': 'Artículos (en italiano)',
      'm.compendi': 'Guías gratuitas y compendios',
      'nav.letture': 'Artículos y guías',
      'm.email': 'Email',
      'm.whatsapp': 'WhatsApp',
      'm.cta': 'Reserva una primera sesión',
      'm.lang.label': 'Idioma',

      /* --- Hero --- */
      'hero.badge': 'Terapia online en toda Italia y para italianos en el extranjero · Consulta en Itri (LT)',
      'hero.tagline': 'Toda petición de ayuda contiene ya una dirección. Juntos podemos descifrarla.',
      'hero.title': 'Psicoterapia para los momentos de cambio, también lejos de casa.<br><span class="text-mirtillo-600">Online en toda Italia y desde el extranjero, y presencial en Itri (LT).</span>',
      'hero.free': 'Empezamos con una sesión de conocimiento de 45 minutos, online o presencial, que es gratuita si la reservas desde esta web.',
      'hero.p1': 'Soy <strong>Alberto Del Bove</strong>, psicólogo y <strong>psicoterapeuta psicoanalítico</strong> colegiado en el Lazio, y acompaño a adultos y parejas.',
      'hero.p2': 'Trabajo con quien atraviesa ansiedad y ataques de pánico, depresión, burnout, dificultades de pareja o en las relaciones, o un momento de cambio que aún no sabe nombrar.',
      'hero.cta1': 'Reserva la primera sesión',
      'hero.cta2': 'Terapia de pareja',
      'hero.testlink': '¿No sabes por dónde empezar? Haz un test gratuito de 2 minutos',
      'hero.badge1': 'Colegio de Psicólogos del Lazio n.º 23754',
      'hero.badge2': 'Especialización SPS Roma, 2022',
      'hero.badge3': 'IT · EN · ES',
      'hero.figcaption': 'Una primera sesión de conocimiento: un espacio para entender juntos qué necesitas.',

      /* --- Teaser test --- */
      'teaser.kicker': 'Gratuitos · anónimos · 2-3 minutos · con informe PDF',
      'teaser.title': 'Cuatro tests para empezar a entenderte mejor.',
      'teaser.chip.personalita': 'Personalidad',
      'teaser.chip.carico': 'Carga de trabajo',
      'teaser.chip.adhd': 'Atención e impulsividad',
      'teaser.chip.domanda': 'Tu demanda',
      'teaser.cta': 'Haz un test gratuito',

      /* --- Chi sono --- */
      'chi.kicker': 'Sobre mí',
      'chi.title': 'A quién encontrarás al otro lado',
      'chi.p1': 'Mi camino nace en la <strong>Universidad Sapienza de Roma</strong>, donde me licencié en Psicología Clínica tras el grado en Ciencias Psicológicas. Desde <strong>2018</strong> soy psicólogo colegiado y enseguida empecé a trabajar en dos frentes: la práctica clínica privada y la coordinación de proyectos en organizaciones sociosanitarias, donde aprendí que el malestar de las personas nunca vive en el vacío, sino dentro de relaciones, contextos y culturas organizativas concretas.',
      'chi.p2': 'En <strong>2022</strong> concluí la escuela de especialización de cuatro años en <strong>Psicoterapia Psicoanalítica en la SPS de Roma</strong>, formándome en el <strong>Análisis de la Demanda</strong>: un enfoque que no se conforma con el síntoma, sino que explora el significado de la petición de ayuda dentro de la historia y los contextos de quien la trae.',
      'chi.p3': 'La terapia online la conozco desde dentro: en <strong>Unobravo</strong> fui psicoterapeuta, <strong>Clinical Team Lead</strong> y formador ECM, y después en <strong>BetterHelp</strong> <strong>Clinical Operations Manager</strong> para los mercados europeos. Años cuidando la calidad del trabajo de otros terapeutas me enseñaron qué hace funcionar una sesión, también a través de una pantalla.',
      'chi.p4': 'De esta doble experiencia nació <strong>PsicoVoice</strong>, el software de gestión y facturación para psicólogos que fundé: el punto donde mi alma clínica se encuentra con la digital y directiva.',
      'chi.quote': '¿Por qué te importa todo esto? Porque cuando me hablas de burnout, de un jefe difícil, de un trabajo que te vacía o de una carrera en el extranjero, no tengo que imaginar ese mundo: he trabajado dentro de él, cada día.',
      'chi.link': 'Si te reconoces en estas palabras, hablemos: reserva una primera sesión',
      'chi.percorso': 'Mi recorrido completo, la formación y cómo trabajo',
      'chi.stat1': 'años de práctica clínica',
      'chi.stat2': 'idiomas de trabajo',
      'chi.stat3': 'modalidades: online y presencial',

      /* --- Approccio --- */
      'app.kicker': 'Enfoque terapéutico',
      'app.title': 'El Análisis de la Demanda: <br>partir de lo que pides, no solo de lo que sientes',
      'app.intro': 'Cuando alguien pide ayuda, trae mucho más que un síntoma: trae una historia, relaciones, un contexto. El enfoque psicoanalítico basado en el <strong>Análisis de la Demanda</strong> trabaja justo ahí — sobre el significado que la ansiedad, los bloqueos o el cansancio adquieren <em>en tu vida</em>, para transformar el sufrimiento en comprensión y la comprensión en posibilidad de desarrollo.',
      'app.c1.t': 'Escucha de la demanda',
      'app.c1.d': 'El primer trabajo no es dar respuestas, sino entender juntos qué estás pidiendo realmente: a ti mismo, a los demás, a tus contextos de vida. A menudo es aquí donde empieza el cambio.',
      'app.c2.t': 'La persona en sus contextos',
      'app.c2.d': 'Familia, pareja, trabajo: los síntomas hablan el idioma de las relaciones en las que vivimos. Trabajamos sobre la relación entre tú y tus sistemas de pertenencia, no sobre una etiqueta diagnóstica.',
      'app.c3.t': 'De la comprensión al desarrollo',
      'app.c3.d': 'El objetivo no es solo estar mejor, sino adquirir herramientas para leer situaciones, gestionar relaciones y construir procesos de crecimiento que sigan siendo tuyos incluso después de la terapia.',
      'app.online.badge': 'Mi modalidad principal',
      'app.online.t': 'Terapia online',
      'app.online.d': 'Trabajo online desde hace años, con cientos de procesos acompañados a través de las principales plataformas de terapia digital. La modalidad online, si se conduce con método, tiene la misma profundidad que la sala de análisis — con algunas ventajas más:',
      'app.online.li1': 'Continuidad: la terapia te sigue aunque te mudes, viajes o vivas en el extranjero',
      'app.online.li2': 'Flexibilidad horaria, pensada también para quien tiene ritmos de trabajo intensos',
      'app.online.li3': 'La comodidad de un espacio propio, que a menudo facilita abrirse',
      'app.online.li4': 'Sin tiempo perdido en desplazamientos: más energía para el trabajo terapéutico',
      'app.online.cta': 'Reserva una sesión online',
      'app.studio.badge': 'Presencial',
      'app.studio.t': 'La consulta de Itri (LT)',
      'app.studio.d': 'Para quien prefiere el encuentro presencial, atiendo en mi consulta en <strong>Via Luigi Pirandello 8, Itri</strong>, punto de referencia también para Formia, Gaeta, Fondi y el sur pontino.',
      'app.studio.li1': 'Procesos individuales para adultos y jóvenes adultos',
      'app.studio.li2': 'Asesoramiento y apoyo para parejas y familias',
      'app.studio.li3': 'Posibilidad de fórmulas mixtas: consulta + online',
      'app.studio.cta': 'Reserva una sesión presencial',

      /* --- Primo colloquio --- */
      'pc.kicker': 'Ningún salto al vacío',
      'pc.title': 'Cómo funciona la primera sesión',
      'pc.intro': 'Cuatro pasos, sin compromiso: saber qué esperar ya es parte de cuidarse.',
      'pc.tab0': 'Me escribes',
      'pc.tab1': 'Te respondo',
      'pc.tab2': 'Nos conocemos',
      'pc.tab3': 'Decidimos juntos',
      'pc.cta': 'Da el primer paso',
      'pc.note': 'La primera sesión es gratuita si la reservas desde esta web, dura 45 minutos y no te compromete a continuar.',

      /* --- Expat --- */
      'expat.kicker': 'Italianos en el extranjero',
      'expat.title': 'Psicoterapia online para italianos que viven en el extranjero',
      'expat.p1': 'Vivir en otro país es una experiencia que transforma — y que a veces pone a prueba más de lo que se imagina: nostalgia, sensación de desarraigo, relaciones por reconstruir, una identidad profesional por redefinir. Y cuando llega el momento de pedir ayuda, hacerlo <strong>en un idioma que no es el tuyo</strong> puede volverlo todo más difícil.',
      'expat.p2': 'La psicoterapia trabaja con los matices: con las palabras exactas de tu historia, con los dichos de casa, con lo que queda implícito. Por eso, para muchos italianos en el extranjero, poder hacer terapia <strong>en la lengua materna</strong> no es un detalle: es la condición para que el trabajo terapéutico llegue a lo profundo.',
      'expat.p3': 'He vivido y trabajado entre <strong>Italia y España</strong> y durante años operé en organizaciones internacionales y remote-first: conozco en primera persona las dificultades y los recursos de la vida expat. Las sesiones online se adaptan a tu franja horaria y te acompañan allá donde te lleve tu proceso.',
      'expat.tag1': 'Sesiones en italiano, estés donde estés',
      'expat.tag2': 'Horarios flexibles según tu huso horario',
      'expat.tag3': 'Experiencia directa de vida expat',
      'expat.cta': 'Escríbeme desde donde estés',

      /* --- Test section --- */
      'test.kicker': 'Herramientas interactivas gratuitas',
      'test.title': 'Cuatro tests para empezar a entenderte mejor',
      'test.intro': 'Cuatro breves herramientas de autoobservación, construidas con criterios clínicos: personalidad, el peso real del trabajo, atención e impulsividad, y lo que estás buscando de verdad. <strong>Gratuitos, anónimos, sin registro</strong> — tus respuestas nunca salen de tu dispositivo.',
      'test.card1.badge': 'El más querido',
      'test.card1.t': '¿Qué tipo psicológico eres?',
      'test.card1.d': '9 preguntas inspiradas en C.G. Jung para descubrir dónde encuentras energía, cómo lees el mundo y cómo decides. 8 perfiles, con puntos fuertes y márgenes de crecimiento — sin etiquetas.',
      'test.card1.time': '3 minutos',
      'test.card1.q': '9 preguntas',
      'test.card2.badge': 'Para quien trabaja demasiado',
      'test.card2.t': '¿Cuánto te está costando el trabajo?',
      'test.card2.d': '8 situaciones concretas para medir tu nivel de desgaste: energías, distancia, recuperación. Una puntuación clara sobre 24, cuatro franjas de lectura y las señales que no hay que ignorar.',
      'test.card2.time': '2 minutos',
      'test.card2.q': '8 preguntas',
      'test.card3.badge': 'El más profundo',
      'test.card3.t': '¿Qué estás pidiendo, de verdad?',
      'test.card3.d': '5 preguntas inspiradas en el Análisis de la Demanda para enfocar el área de tu vida que pide atención: relaciones, trabajo, identidad o dirección.',
      'test.card3.time': '2 minutos',
      'test.card3.q': '5 preguntas',
      'test.card4.badge': 'Novedad',
      'test.card4.t': 'Atención e impulsividad: ¿cuánto pesan?',
      'test.card4.d': '10 situaciones cotidianas inspiradas en los cuestionarios de cribado del TDAH adulto. No es un diagnóstico: es una pista para entender si vale la pena profundizar con un profesional.',
      'test.card4.time': '3 minutos',
      'test.card4.q': '10 preguntas',
      'test.start': 'Empezar el test',
      'test.alltests': 'Todos los tests',
      'test.back': 'Pregunta anterior',
      'test.result.disclaimer': 'Esta herramienta ofrece elementos de autoobservación: no es un test diagnóstico y no sustituye una valoración profesional.',
      'test.download': 'Descargar el informe en PDF',
      'test.result.share.q': '¿Quieres dar palabras a este resultado? Reserva una sesión y compártelo conmigo: será un buen punto de partida.',
      'test.result.share.cta': 'Reserva y comparte el resultado',
      'test.restart': 'Repetir este test',
      'test.other': 'Prueba otro test',
      'test.faq.title': 'Preguntas frecuentes sobre los tests',
      'test.faq1.q': '¿Estos tests son un diagnóstico psicológico?',
      'test.faq1.a': 'No. Son herramientas de autoobservación construidas con criterios clínicos, pensadas para encender una reflexión — no para clasificarte. Una valoración real solo nace del encuentro con un profesional: si un resultado te impacta, la primera sesión es el lugar adecuado para profundizarlo.',
      'test.faq2.q': '¿Dónde acaban mis respuestas?',
      'test.faq2.a': 'En ninguna parte: los tests funcionan enteramente en tu navegador. Las respuestas no se guardan, ni se rastrean ni se envían — el resultado lo ves solo tú, y tú decides si compartirlo conmigo en el formulario de contacto. Si al final decides dejar tu email, se envían solo esa dirección y el nombre del test que acabas de hacer — nunca tus respuestas, nunca tu resultado — para que los emails que recibas hablen del tema adecuado. Puedes darte de baja cuando quieras.',
      'test.faq3.q': '¿Cuánto duran y cuánto cuestan?',
      'test.faq3.a': 'De 2 a 3 minutos cada uno, y son completamente gratuitos. Puedes repetirlos cuantas veces quieras: incluso observar cómo cambian tus respuestas con el tiempo es una información interesante.',
      'test.faq4.q': '¿Qué hago con el resultado?',
      'test.faq4.a': 'Puedes guardarlo para ti como reflexión, o compartirlo conmigo con un clic: el botón bajo cada resultado rellena el formulario de contacto. En la primera sesión partiremos de ahí — de lo que el test movió, más que de la puntuación en sí.',

      /* --- Percorso / CV --- */
      'perc.kicker': 'Experiencia y CV',
      'perc.title': 'Las etapas de un camino doble',
      'perc.intro': 'Del presente a las raíces: por un lado el trabajo clínico y organizativo, por otro una formación que nunca se ha detenido.',
      'perc.lavoro.h': 'Experiencia profesional',
      'perc.form.h': 'Formación',
      'perc.today': 'Hoy',
      'perc.inprogress': 'En curso',
      'perc.l1.h': 'Fundador',
      'perc.l1.d': 'PsicoVoice es el software de gestión y facturación para psicólogos que fundé: el punto de encuentro entre mi alma clínica y la digital y directiva.',
      'perc.l2.h': 'Clinical Operations Manager (EU)',
      'perc.l2.d': 'En la mayor plataforma de terapia online del mundo contribuí a la calidad clínica y a las operaciones en los mercados europeos: selección de profesionales, estándares de servicio y cumplimiento normativo.',
      'perc.l3.h': 'Clinical Team Lead, psicoterapeuta y formador ECM',
      'perc.l3.d': 'En la principal plataforma italiana de psicología online contribuí a la calidad clínica, la retención y el compromiso del equipo de terapeutas, cuidando su selección, desarrollo y formación acreditada ECM.',
      'perc.l4.date': 'Desde 2018 · Práctica privada',
      'perc.l4.h': 'Psicólogo y Psicoterapeuta',
      'perc.l4.d': 'Procesos de psicoterapia online y presenciales, entre Italia y España, con adultos, parejas y familias.',
      'perc.l5.date': '2018 – 2021 · Organizaciones sociosanitarias',
      'perc.l5.h': 'Psicólogo y Project Manager',
      'perc.l5.d': 'Coordinación de programas de inclusión y empleabilidad, evaluación de competencias y gestión de equipos multidisciplinares en contextos residenciales y territoriales.',
      'perc.f1.date': 'Desde enero de 2026 · Arden University (UK)',
      'perc.f1.h': 'MSc en Strategic Human Resource Management (CIPD Level 7)',
      'perc.f1.d': 'Máster acreditado por CIPD, CMI, SHRM y HRCI: talento y compensación, people analytics, relaciones laborales y derecho del trabajo, bienestar y desempeño, desarrollo organizativo y cambio. Affiliate Member del Chartered Management Institute (CMI).',
      'perc.f1.link': 'Mira tres casos de estudio del Máster',
      'perc.f2.h': 'Especialización en Psicoterapia Psicoanalítica',
      'perc.f2.d': 'Escuela de cuatro años orientada al Análisis de la Demanda: el enfoque que guía todo mi trabajo clínico.',
      'perc.f3.h': 'Habilitación y colegiación (n.º 23754)',
      'perc.f3.d': 'Psicólogo habilitado para el ejercicio de la profesión desde el 26 de marzo de 2018.',
      'perc.f4.h': 'Máster en Psicología Clínica',
      'perc.f5.h': 'Grado en Ciencias Psicológicas',
      'perc.skills.clin': 'Competencias clínicas',
      'perc.skills.mgr': 'Competencias directivas',
      'perc.story': 'Esta es mi historia. <span class="text-mirtillo-700">La primera sesión sirve para que me cuentes la tuya.</span>',
      'perc.story.cta': 'Reserva una primera sesión',

      /* --- Supervisione --- */
      'sup.kicker': 'Para psicólogos, terapeutas y equipos',
      'sup.title': 'Supervisión clínica: un tercer espacio para pensar tu trabajo',
      'sup.p1': 'La supervisión no es un control sobre tu labor, ni un lugar donde recibir la "respuesta correcta". Es un <strong>tercer espacio</strong> en el que detenerse a pensar juntos un caso, una relación terapéutica, un impasse — y recuperar la libertad de moverse cuando el trabajo clínico se vuelve denso, confuso o demasiado cargado.',
      'sup.p2': 'A menudo lo que llamamos "dificultad con un paciente" es en realidad una <strong>pregunta que el caso nos dirige</strong>: a nuestra forma de escuchar, a nuestros puntos ciegos, a los contextos en que trabajamos. La supervisión sirve precisamente para dar palabras a esa pregunta.',
      'sup.model.label': 'Cómo las conduzco: el Análisis de la Demanda aplicado a la supervisión',
      'sup.c1.t': 'El caso y su demanda',
      'sup.c1.d': 'Partimos del material clínico que traes — sesiones, sueños, momentos de bloqueo — para enfocar qué está pidiendo realmente el paciente, a sí mismo y a ti, más allá del síntoma declarado.',
      'sup.c2.t': 'La relación y la contratransferencia',
      'sup.c2.d': 'Lo que sientes en sesión — aburrimiento, fastidio, protección, urgencia — no es un trastorno que corregir sino una herramienta de conocimiento. Aprendemos a leerlo como información sobre el caso.',
      'sup.c3.t': 'El contexto y la institución',
      'sup.c3.d': 'Ningún caso vive en el vacío: servicio, plataforma, presupuesto, mandato. Habiendo dirigido equipos clínicos en empresas de salud mental digital, aporto también una mirada sobre las dinámicas organizativas en las que trabajas.',
      'sup.online.t': 'Online',
      'sup.online.d': 'Por videollamada, dondequiera que ejerzas. He supervisado y formado a terapeutas en remoto durante años: la modalidad online, sostenida con método, tiene la misma densidad que la presencial.',
      'sup.studio.t': 'Presencial',
      'sup.studio.d': 'En la consulta de Itri (LT), para quien prefiere el encuentro en persona o para ciclos de supervisión periódicos, también en fórmula mixta con las sesiones online.',
      'sup.formats.t': 'Formatos disponibles',
      'sup.formats.li1.b': 'Individual',
      'sup.formats.li1.d': '— un proceso sobre tus casos y tu estilo clínico, para recién colegiados o colegas con experiencia.',
      'sup.formats.li2.b': 'De grupo',
      'sup.formats.li2.d': '— pequeños grupos de intervisión entre pares, donde el caso de uno se vuelve pensamiento de todos.',
      'sup.formats.li3.b': 'Para equipos y servicios',
      'sup.formats.li3.d': '— supervisión de institución para equipos clínicos, cooperativas y plataformas.',
      'sup.cta': 'Solicita una supervisión',

      /* --- Risorse / Articoli --- */
      'ris.kicker': 'Recursos y Artículos',
      'ris.title': 'Puntos de partida para reflexionar',
      'ris.intro': 'Lecturas breves sobre temas que encuentro cada día, en terapia y en las organizaciones.',
      'ris.readmore': 'Leer el artículo',
      'ris.a1.cat': 'Trabajo y bienestar',
      'ris.a1.t': 'Burnout: cuando es el contexto el que te pide demasiado',
      'ris.a1.d': 'El burnout no es una debilidad personal: es una relación enferma entre persona y organización. Reconocer las señales tempranas — cinismo, agotamiento, distancia — es el primer paso para no normalizarlas.',
      'ris.a2.cat': 'Ansiedad',
      'ris.a2.t': 'La ansiedad no es un enemigo: es un mensaje por traducir',
      'ris.a2.d': 'Los ataques de pánico y la ansiedad generalizada asustan, pero rara vez llegan "de la nada". A menudo señalan un conflicto entre lo que vivimos y lo que deseamos: escucharlos es más útil que combatirlos.',
      'ris.a3.cat': 'Análisis de la Demanda',
      'ris.a3.t': '"¿Qué estoy pidiendo de verdad?" El poder de entender la propia demanda',
      'ris.a3.d': 'Detrás de "quiero dejar de estar mal" hay siempre una petición más precisa: ser visto, cambiar una relación, reencontrar una dirección. La terapia empieza cuando esa demanda encuentra sus palabras.',
      'ris.a4.cat': 'Atención y trauma',
      'ris.a4.t': 'TDAH adulto: ¿y si la distracción fuera también una protección?',
      'ris.a4.d': 'No toda la desatención tiene la misma historia. En clave psicoanalítica, distraerse y no parar nunca pueden ser también una forma de no sentir: entender de qué uno se distrae cambia el proceso de cuidado.',
      'ris.a5.cat': 'Vivir en el extranjero',
      'ris.a5.t': 'Hacer terapia en la lengua materna: por qué las palabras de casa llegan más hondo',
      'ris.a5.d': 'Se puede vivir perfectamente en una segunda lengua — y darse cuenta de que, cuando se trata de decir el dolor, las palabras extranjeras no pesan. El inconsciente tiene un acento: en terapia marca la diferencia.',
      'ris.a6.cat': 'Vivir en el extranjero',
      'ris.a6.t': 'Vivir en otra parte: la fatiga invisible de quien se va',
      'ris.a6.d': 'La emigración se cuenta como una aventura, pero es también un duelo silencioso: idioma, ritos, pertenencias. Dar nombre a esta fatiga es el primer paso para habitar de verdad el lugar que se eligió para vivir.',
      'ris.a7.cat': 'Sobre mí',
      'ris.a7.t': 'Por qué hago este oficio (y por qué en dos mundos)',
      'ris.a7.d': 'Psicoterapeuta y People Manager: dos palabras que parecen lejanas y que, en mi historia, siempre se han hablado. Un relato personal de cómo llegué hasta aquí.',
      'ris.a8.cat': 'Psicología y tecnología',
      'ris.a8.t': '¿Puede una inteligencia artificial hacerte de terapeuta?',
      'ris.a8.d': 'El Colegio de Psicólogos italiano ha llevado a los tribunales a una plataforma que ofrece sesiones conducidas por terapeutas generados con IA. No es una noticia gremial: concierne a cualquiera que haya abierto una app a las dos de la madrugada.',
      'ris.a9.cat': 'Psicología y tecnología',
      'ris.a9.t': 'Por qué es más fácil contárselo a una máquina',
      'ris.a9.d': 'La continuación del texto sobre el recurso del Colegio de Psicólogos. Si confiarse a una IA es más fácil, es porque hablar con una persona cuesta — y vale la pena preguntarse qué, exactamente.',

      /* --- Portfolio --- */
      'pf.kicker': 'Portfolio · MSc Strategic HRM',
      'pf.title': 'Tres casos de estudio entre personas, organizaciones y datos',
      'pf.intro': 'Desde enero de 2026 estudio <strong>Strategic Human Resource Management</strong> (MSc, CIPD Level 7) en Arden University. Estos tres trabajos académicos muestran la otra mitad de mi mirada: leo las organizaciones — plataformas, equipos, datos — con la misma atención crítica con la que en terapia escucho a las personas.',
      'pf.c1.kicker': 'Strategic Planning & Ethics',
      'pf.c1.t': 'Una sola misión, dos plantillas',
      'pf.c1.d': 'Una plataforma italiana de salud mental digital: 300 empleados y 7.000 profesionales autónomos. El modelo se sostiene sobre el papel — pero una reestructuración gestionada a dos velocidades y una decisión nunca motivada muestran dónde estrategia y ética se separan.',
      'pf.c1.chip3': 'RSC de Carroll',
      'pf.c1.chip4': 'Lentes éticas',
      'pf.c1.meta1': 'Informe académico',
      'pf.c1.meta2': '6 min de lectura',
      'pf.c2.kicker': 'People Analytics',
      'pf.c2.t': 'Los datos que una empresa mira — y los que no recoge',
      'pf.c2.d': 'Una empresa SaaS global, 370 personas en doce países: el desempeño se mide cada mes, pero nadie recoge compromiso, motivos de salida, retorno de la formación. Un análisis de cómo los datos de personas se vuelven valor — o quedan como mero control.',
      'pf.c2.chip2': 'Modelo de Ulrich',
      'pf.c2.chip4': 'Teoría de stakeholders',
      'pf.c2.meta1': 'Presentación + pódcast',
      'pf.c2.meta2': '5 min de lectura',
      'pf.c3.kicker': 'Employment Relations & Law',
      'pf.c3.t': 'El terapeuta y el algoritmo',
      'pf.c3.d': 'Una plataforma global de terapia online, 30.000 terapeutas autónomos: nadie negocia las reglas del trabajo, porque están escritas en el software. Relaciones laborales, voz y contrato psicológico donde la dirección es un algoritmo — y qué dice el derecho italiano y europeo.',
      'pf.c3.chip1': 'Sistema de Dunlop',
      'pf.c3.chip3': 'Contrato psicológico',
      'pf.c3.meta1': 'Informe académico',
      'pf.c3.meta2': '6 min de lectura',
      'pf.readcs': 'Leer el caso de estudio',
      'pf.disclaimer': 'Los tres trabajos nacen como evaluaciones del Máster y aquí se resumen en forma divulgativa. Las organizaciones analizadas están anonimizadas, como en los originales; los datos y episodios citados provienen de los propios trabajos y de fuentes públicas.',

      /* --- Compendios y Guías (publicaciones de pago) --- */
      'nav.compendi': 'Compendios',
      'nav.compendi.badge': 'nuevo',
      'comp.badge': 'Novedades cada semana',
      'comp.kicker': 'Compendios y herramientas',
      'comp.title': 'Textos clínicos en profundidad, para leer por completo',
      'comp.intro': 'Cada semana publico nuevos compendios y guías: textos largos y cuidados, para quien quiere ir a fondo. Aquí encuentras un extracto gratuito de cada uno; el texto completo está disponible en Gumroad.',
      'comp.new': 'Nuevo',
      'comp.c4.badge': 'Para terapeutas',
      'comp.c4.t': 'TDAH y trauma relacional',
      'comp.c4.d': 'Un compendio para clínicos que lee la desregulación atencional también como resultado de una historia relacional, sin sustituir una etiqueta por otra: ni solo genética ni solo trauma.',
      'comp.c5.badge': 'Para quien convive con el TDAH',
      'comp.c5.t': 'Más que el diagnóstico: TDAH, tu historia y quién eres',
      'comp.c5.d': 'Segundo volumen de la serie «Entender la propia mente». No estás roto, no eres perezoso y no eres tu diagnóstico: tu atención tiene una historia, y se formó dentro de relaciones.',
      'comp.c6.badge': 'Para clínicos',
      'comp.c6.t': 'ADHD and Relational Trauma',
      'comp.c6.d': 'Volumen autónomo en inglés, no una traducción: lee la desregulación atencional también como resultado de una historia relacional, pensado para colegas que trabajan en inglés.',
      'comp.c1.badge': 'Para terapeutas',
      'comp.c1.t': 'TDAH adulto: una mirada psicodinámica',
      'comp.c1.d': 'Un compendio para psicoterapeutas de orientación psicodinámica que atienden a pacientes adultos con TDAH, sin reducir a la persona a su funcionamiento ejecutivo.',
      'comp.c2.badge': 'Para quien convive con el TDAH',
      'comp.c2.t': 'TDAH en la adultez: una guía para entenderte',
      'comp.c2.d': 'Una guía para adultos con TDAH (o que sospechan tenerlo): palabras claras para entenderte, historias en las que reconocerte, estrategias de tu lado.',
      'comp.c3.badge': 'Para clínicos',
      'comp.c3.t': 'TDAH adulto: un compendio psicodinámico',
      'comp.c3.d': 'La edición inglesa del compendio para clínicos: la misma mirada psicodinámica sobre el TDAH adulto, pensada para colegas que trabajan en inglés.',
      'comp.readexcerpt': 'Leer el extracto',
      'comp.buy': 'Comprar en Gumroad',
      'comp.note': 'Los extractos publicados aquí son una pequeña vista previa: el texto íntegro, con todos los capítulos, está reservado a quien compra la publicación en Gumroad.',

      /* --- PsicoVoice --- */
      'pv.kicker': 'Un proyecto que fundé · para colegas psicólogos',
      'pv.title': 'La web app que simplifica facturas y gestión de pacientes',
      'pv.p': 'Creé <strong class="text-white">PsicoVoice</strong> para liberar a psicólogos y psicoterapeutas de la burocracia: facturación, exigibilidad, gestión de pacientes y citas en una única herramienta, pensada por quien conoce el oficio desde dentro.',
      'pv.cta': 'Descubre PsicoVoice · www.psicovoice.it',
      'pv.li1': 'Facturación y exigibilidad sin quebraderos de cabeza',
      'pv.li2': 'Fichas y expedientes de pacientes ordenados',
      'pv.li3': 'Citas y recordatorios de un vistazo',
      'pv.li4': 'Pensada a medida para la profesión psicológica',

      /* --- Contatti --- */
      'con.kicker': 'Contacto y Sede',
      'con.title': 'El primer paso es una pregunta',
      'con.intro': 'Esto no es un cuestionario diagnóstico: es el primer espacio en el que tu demanda es escuchada. Cuéntame lo que quieras, como te salga. <strong>Te contacto yo, normalmente en pocas horas,</strong> para concertar una primera sesión de conocimiento, online o presencial: si la reservas desde aquí, es gratuita y dura 45 minutos.',
      'con.f.nome': 'Nombre y apellidos',
      'con.f.nome.ph': 'Tu nombre',
      'con.f.email': 'Email',
      'con.f.email.ph': 'nombre@ejemplo.com',
      'con.f.tel': 'Teléfono',
      'con.f.tel.opt': '(opcional)',
      'con.f.setting': 'Preferencia de modalidad',
      'con.f.setting.online': 'Online',
      'con.f.setting.studio': 'Presencial en Itri (LT)',
      'con.f.setting.nonso': 'Aún no lo sé',
      'con.f.temi.legend': '¿De qué te gustaría hablar?',
      'con.f.temi.help': 'Selecciona uno o más temas, solo si quieres: me ayuda a acogerte mejor, no es obligatorio.',
      'con.f.tema.ansia': 'Ansiedad / Ataques de pánico',
      'con.f.tema.burnout': 'Estrés laboral / Burnout',
      'con.f.tema.rel': 'Dificultades relacionales',
      'con.f.tema.crescita': 'Crecimiento personal',
      'con.f.tema.orient': 'Orientación profesional',
      'con.f.tema.estero': 'Vivo en el extranjero',
      'con.f.tema.coppia': 'Terapia de pareja',
      'con.f.tema.superv': 'Supervisión clínica (para colegas)',
      'con.f.temi.feedback': 'Gracias: partiremos de aquí.',
      'con.f.msg': 'Tu mensaje',
      'con.f.msg.ph': 'Escríbeme con libertad: qué te trae aquí, desde cuándo, qué te gustaría cambiar…',
      'con.f.send.email': 'Enviar la solicitud',
      'con.f.send.wa': 'Escríbeme por WhatsApp',
      'con.f.copy': 'O copia el mensaje',
      'con.f.copy.and': 'y envíalo como prefieras',
      'con.f.privacy': 'Tus datos se usan exclusivamente para contactarte y se tratan con confidencialidad, respetando el secreto profesional y el RGPD.',
      'con.info.t': 'Contactos directos',
      'con.info.email': 'Email',
      'con.info.tel': 'Teléfono / WhatsApp',
      'con.info.studio': 'Consulta',
      'con.map.note': 'La consulta está en Itri, en la provincia de Latina, fácilmente accesible desde Formia, Gaeta, Fondi, Sperlonga y todo el sur pontino.',
      'con.online.t': 'Modalidad online',
      'con.online.d': 'Las sesiones online se realizan por videollamada en plataformas seguras, con la misma confidencialidad que la consulta. Disponibilidad en franjas horarias amplias, también para quien vive en otro huso horario.',
      'con.faq.title': 'Preguntas frecuentes sobre el proceso',
      'con.faq1.q': '¿Cuánto cuesta una sesión?',
      'con.faq1.a': 'La primera sesión es gratuita si la reservas desde esta web, y dura 45 minutos. Sirve para entender juntos qué necesitas; los honorarios de las sesiones siguientes, la frecuencia y las normas de cancelación te los digo allí, antes de cualquier compromiso. En Italia las sesiones son deducibles como gastos sanitarios.',
      'con.faq2.q': '¿Cuánto dura una sesión y con qué frecuencia nos vemos?',
      'con.faq2.a': 'Una sesión dura normalmente unos 50 minutos. La frecuencia — habitualmente semanal — no es una regla impuesta: la definimos juntos según lo que traes y la fase del proceso.',
      'con.faq3.q': '¿Cómo funciona, en la práctica, una sesión online?',
      'con.faq3.a': 'Nos conectamos por videollamada en una plataforma segura, a la hora acordada. Solo necesitas una conexión estable y un espacio reservado para hablar con libertad. La confidencialidad es la misma que en la consulta, garantizada por el secreto profesional.',
      'con.faq4.q': '¿Qué diferencia hay entre psicólogo y psicoterapeuta?',
      'con.faq4.a': 'El psicólogo está licenciado en psicología y habilitado por el Colegio; el psicoterapeuta tiene además una especialización de cuatro años que lo habilita a tratar con psicoterapia. Soy psicólogo desde 2018 y psicoterapeuta psicoanalítico, especializado en la SPS de Roma en 2022.',
      'con.faq5.q': '¿Lo que digo queda entre nosotros?',
      'con.faq5.a': 'Sí. Todo lo que emerge en sesión está protegido por el secreto profesional, al que estoy obligado por ley y deontología. También tus datos de contacto se tratan conforme al RGPD, solo para contactarte.',
      'con.faq6.q': '¿Las sesiones son deducibles?',
      'con.faq6.a': 'Sí: las sesiones de psicoterapia son prestaciones sanitarias y la factura es deducible como gasto sanitario en la declaración de la renta, según las normas vigentes. Recibirás factura por cada sesión.',

      /* --- Footer --- */
      'foot.role': 'Psicólogo Psicoterapeuta · Especialista en Análisis de la Demanda',
      'foot.board': 'Colegiado en el Colegio de Psicólogos del Lazio n.º 23754 (desde 2018)',
      'foot.nav.chisono': 'Sobre mí',
      'foot.nav.approccio': 'Enfoque',
      'foot.nav.expat': 'Italianos en el extranjero',
      'foot.nav.portfolio': 'Portfolio',
      'foot.nav.psicovoice': 'PsicoVoice',
      'foot.nav.newsletter': 'Newsletter',
      'foot.nav.contatti': 'Contacto',
      'foot.rights': 'Todos los derechos reservados',
      'foot.close.t': 'Cuéntame lo que quieras, como te salga.',
      'nav.approccio': 'Enfoque',
      'temi.estero.d': 'Desarraigo, nostalgia, una vida que reconstruir en otro idioma.',
      'temi.estero.t': 'Vivir lejos de Italia',
      'temi.coppia.d': 'Cuando en pareja ya no os entendéis, o ya no os habláis.',
      'temi.coppia.t': 'Terapia de pareja',
      'temi.burn.d': 'Cuando es el contexto el que te pide demasiado, desde hace demasiado tiempo.',
      'temi.burn.t': 'Burnout y estrés laboral',
      'temi.dep.d': 'Cuando todo se apaga, incluso la tristeza.',
      'temi.dep.t': 'Depresión',
      'temi.ansia.d': 'Cuando el cuerpo da la alarma y no se entiende por qué.',
      'temi.ansia.t': 'Ansiedad y ataques de pánico',

      /* --- Pagina /ansia-e-attacchi-di-panico/: risposta diretta --- */
      'ansia.risposta': 'Si buscas a quién acudir por la ansiedad o los ataques de pánico, la figura indicada es el psicoterapeuta, que puede ayudarte a entender de dónde nacen y a reducir su peso en la vida diaria. Trabajo con orientación psicoanalítica con adultos y parejas, online desde toda Italia y desde el extranjero o en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, en la que entendemos juntos qué te está pasando y si un proceso terapéutico puede serte útil.',
      'ansia.risposta.modalita': 'Atiendo online, por videollamada, a quien vive en cualquier parte de Italia o en el extranjero; en persona, en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'ansia.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20sufro%20de%20ansiedad%2Fataques%20de%20p%C3%A1nico%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
            /* --- Pagina depressione: risposta diretta --- */
      'depressione.risposta': 'Si desde hace tiempo todo parece apagado y no sabes a quién acudir, la figura indicada es el psicoterapeuta.',
      'depressione.risposta.modalita': 'Atiendo online desde toda Italia y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'depressione.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20desde%20hace%20un%20tiempo%20me%20siento%20deca%C3%ADdo%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',

      /* --- Pagina coppia: risposta diretta --- */
      'coppia.risposta': 'Si entre vosotros las cosas se han atascado y no sabéis a quién acudir, la figura indicada es el psicoterapeuta.',
      'coppia.risposta.modalita': 'Atiendo a parejas online desde toda Italia y en mi consulta de Itri (LT), y para empezar puede escribirme uno solo de los dos.',
      'coppia.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20nos%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20una%20terapia%20de%20pareja.%20Preferir%C3%ADamos%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',

      /* --- Pagina itri: risposta diretta --- */
      'itri.risposta': 'La consulta está en via Pirandello 8, en Itri, a pocos minutos de Formia, Gaeta y Fondi.',
      'itri.risposta.modalita': 'Si lo prefieres, el mismo proceso se puede hacer online.',
      'itri.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20me%20gustar%C3%ADa%20concertar%20una%20primera%20sesi%C3%B3n%20en%20la%20consulta%20de%20Itri.',

      /* --- Pagina estero: risposta diretta --- */
      'estero.risposta': '¿Vives fuera de Italia y quieres hacer terapia en tu idioma?',
      'estero.risposta.modalita': 'Trabajo online con italianos de todo el mundo, también en inglés y español.',
      'estero.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20vivo%20en%20el%20extranjero%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico%20online.',

      /* --- Blocchi di risposta diretta: articoli, online, supervisione --- */
      'art.adhd.risposta': 'Si te reconoces en esta distracción y quieres entender de dónde viene, puedes hablarlo con un psicoterapeuta.',
      'art.adhd.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'art.adhd.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20he%20le%C3%ADdo%20el%20art%C3%ADculo%20sobre%20el%20TDAH%20en%20adultos%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.ansia.risposta': 'Si la ansiedad te está quitando espacio y no sabes a quién acudir, la figura indicada es el psicoterapeuta.',
      'art.ansia.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'art.ansia.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20sufro%20de%20ansiedad%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.burnout.risposta': 'Si el trabajo te está consumiendo y el descanso ya no basta, puedes hablarlo con un psicoterapeuta.',
      'art.burnout.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'art.burnout.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20el%20trabajo%20me%20est%C3%A1%20consumiendo%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.psicoterapia.risposta': 'Si estás pensando en empezar una psicoterapia y quieres saber si es para ti, el primer paso es una conversación.',
      'art.psicoterapia.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'art.psicoterapia.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20de%20psicoterapia.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.relazioni.risposta': 'Si en tus relaciones vuelve siempre la misma escena, se puede trabajar en una terapia individual o de pareja.',
      'art.relazioni.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'art.relazioni.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20en%20mis%20relaciones%20se%20repite%20siempre%20el%20mismo%20guion%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20trabajarlo.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.estero.risposta': '¿Vives fuera de Italia y quieres hacer terapia en tu idioma?',
      'art.estero.risposta.modalita': 'Trabajo online con italianos de todo el mundo, también en inglés y español.',
      'art.estero.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20vivo%20en%20el%20extranjero%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico%20online.',
      'art.rientro.risposta': '¿Volver a Italia te está costando más de lo que esperabas?',
      'art.rientro.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20despu%C3%A9s%20de%20a%C3%B1os%20en%20el%20extranjero%20vuelvo%20a%20vivir%20en%20Italia%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'art.coppiamista.risposta': '¿Uno de los dos viene de otro país y os gustaría hablarlo con alguien?',
      'art.coppiamista.risposta.modalita': 'Atiendo a parejas online desde Italia y desde el extranjero, en italiano, inglés o español, y en mi consulta de Itri (LT). Para empezar puede escribirme uno solo de los dos.',
      'art.coppiamista.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20somos%20una%20pareja%20y%20uno%20de%20los%20dos%20viene%20de%20otro%20pa%C3%ADs.%20Nos%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20una%20terapia%20de%20pareja.%20Preferir%C3%ADamos%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'online.risposta': 'Si buscas un psicoterapeuta online, puedes empezar desde donde estés, en Italia o en el extranjero.',
      'online.risposta.modalita': 'Las sesiones son por videollamada, con el mismo método que en la consulta. Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'online.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20me%20gustar%C3%ADa%20empezar%20un%20proceso%20de%20psicoterapia%20online.',
      'supervisione.risposta': 'Si buscas un espacio de supervisión sobre un caso o para tu equipo, escríbeme y lo hablamos.',
      'supervisione.risposta.modalita': 'La supervisión se hace online o en persona en Itri (LT), individual o en grupo.',
      'supervisione.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20soy%20un%20colega%20y%20me%20gustar%C3%ADa%20informaci%C3%B3n%20sobre%20la%20supervisi%C3%B3n%20cl%C3%ADnica.',
      'supervisione.risposta.modulo': 'Escríbeme desde el formulario',

      /* --- Blocchi di risposta diretta: test, compendi, guide, scuola --- */
      'test.risposta': 'Si un test te ha hecho pensar y quieres entender mejor qué te está pasando, puedes hablarlo con un psicoterapeuta.',
      'test.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'test.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20he%20hecho%20uno%20de%20los%20tests%20de%20la%20web%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'compendi.risposta': 'Si al leer te reconoces en estos temas y quieres hablarlo con alguien, puedes escribirme.',
      'compendi.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'compendi.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20he%20visto%20los%20compendios%20en%20la%20web%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'guida.ia.risposta': 'Si te das cuenta de que es más fácil confiarte a una máquina que a una persona, podemos empezar justo por ahí.',
      'guida.ia.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'guida.ia.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20he%20le%C3%ADdo%20la%20gu%C3%ADa%20sobre%20la%20inteligencia%20artificial%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20empezar%20un%20proceso%20terap%C3%A9utico.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',
      'scuola.risposta': 'Trabajo con adultos y parejas. Si eres madre o padre, docente o estudiante mayor de edad y sientes la necesidad de hablarlo, puedes escribirme.',
      'scuola.risposta.modalita': 'Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT). Se empieza con una sesión de conocimiento de 45 minutos, gratuita si la reservas desde esta web.',
      'scuola.risposta.wa.href': 'https://wa.me/393455032318?text=Buenos%20d%C3%ADas%2C%20Dr.%20Del%20Bove%3A%20he%20le%C3%ADdo%20la%20p%C3%A1gina%20sobre%20el%20psic%C3%B3logo%20en%20la%20escuela%20y%20me%20gustar%C3%ADa%20saber%20si%20podemos%20hablarlo.%20Preferir%C3%ADa%3A%20online%20%2F%20en%20la%20consulta%20de%20Itri',

      /* --- Pagine di atterraggio per gli annunci (/psicoterapia-ansia/, /psicoterapia-depressione/) --- */
      'lp.ansia.h1': 'Psicoterapia para la ansiedad y los ataques de pánico',
      'lp.depressione.h1': 'Psicoterapia para la depresión',
      'lp.presentazione': 'Soy Alberto Del Bove, psicoterapeuta de orientación psicoanalítica (Colegio de Psicólogos del Lacio n.º 23754). Atiendo online desde toda Italia y desde el extranjero, y en mi consulta de Itri (LT).',
      'lp.colloquio.t': 'Cómo funciona la primera sesión',
      'lp.colloquio.p': 'Dura 45 minutos, online o en la consulta de Itri, y es gratuita si la reservas desde esta web. Sirve para conocernos y entender juntos si empezar un proceso y cómo. Al final decides tú, sin compromiso.',
      'lp.lavoro.t': 'Cómo trabajo',
      'lp.lavoro.p': 'Me especialicé en Psicoterapia Psicoanalítica en la SPS de Roma, formándome en el Análisis de la Demanda, un enfoque que no se detiene en el síntoma y busca el significado de la petición de ayuda dentro de la historia y los contextos de quien la trae. Para ti significa que el primer trabajo, juntos, es entender qué estás pidiendo de verdad, que no siempre coincide con el problema del que partiste. La terapia online la conozco desde dentro: en Unobravo fui psicoterapeuta, Clinical Team Lead y formador, y después Clinical Operations Manager para los mercados europeos en BetterHelp.',
      'lp.dove.t': 'Online o en Itri',
      'lp.dove.p': 'Online, por videollamada, desde cualquier ciudad de Italia o desde el extranjero. En persona en mi consulta de Itri (LT), via Luigi Pirandello 8, a pocos minutos de Formia, Gaeta y Fondi. También se pueden alternar las dos modalidades.',
      'lp.approfondisci': 'Si quieres saber más, lee el artículo completo',

'temi.leggi': 'Leer la página',
      'temi.p': 'Con adultos y parejas, online o presencial. Y además las dificultades en las relaciones, los momentos de cambio, las preguntas que aún no tienen nombre: siempre se empieza por la primera sesión.',
      'temi.title': 'Las dificultades que encuentro más a menudo',
      'temi.kicker': 'En qué trabajo',
      'modi.coppia': 'Para las parejas vale lo mismo, online o presencial: <a href="/terapia-di-coppia/" class="font-semibold text-mirtillo-700 underline underline-offset-4 decoration-mirtillo-200 hover:text-notte">cómo funciona la terapia de pareja</a>.',
      'modi.e.a': 'La terapia para quien vive en el extranjero',
      'modi.e.i3': 'El mismo proceso que quien vive en Italia',
      'modi.e.i2': 'Conozco la vida expat desde dentro',
      'modi.e.i1': 'Las palabras de casa, para decir lo difícil',
      'modi.e.d': 'Psicoterapia online en tu lengua materna, con horarios acordados según tu huso horario.',
      'modi.e.t': 'Desde el extranjero',
      'modi.e.l': 'Fuera de Italia',
      'modi.s.a': 'La consulta y cómo llegar',
      'modi.s.i3': 'Si hace falta, fórmulas mixtas: presencial y online',
      'modi.s.i2': 'Parejas y familias',
      'modi.s.i1': 'Adultos y jóvenes adultos',
      'modi.s.d': 'Via Luigi Pirandello 8, a pocos minutos de Formia, Gaeta, Fondi y Sperlonga, con aparcamiento fácil en la zona.',
      'modi.s.t': 'Presencial',
      'modi.s.l': 'Itri (LT)',
      'modi.o.a': 'Cómo funciona la terapia online',
      'modi.o.i3': 'Un espacio tuyo, que a menudo ayuda a abrirse',
      'modi.o.i2': 'La terapia te sigue si te mudas o viajas',
      'modi.o.i1': 'Horarios flexibles, también si trabajas mucho',
      'modi.o.d': 'Sesiones por videollamada segura, desde casa o desde donde estés. El mismo trabajo que en consulta, sin desplazamientos.',
      'modi.o.t': 'Online',
      'modi.o.l': 'En toda Italia',
      'modi.p': 'El mismo método, el mismo cuidado y la misma primera sesión gratuita de 45 minutos.',
      'modi.title': 'Online o presencial: elige el modo que va contigo',
      'modi.kicker': 'Cómo trabajamos',
      'nav.online': 'Online',
      'nav.studio': 'Consulta en Itri',
      'nav.estero': 'Desde el extranjero',
      'nav.online.m': 'Terapia online, en toda Italia',
      'nav.studio.m': 'Presencial en Itri (LT)',
      'nav.estero.m': 'Desde el extranjero, en italiano',
      'cta.band.t': 'El primer paso es una sesión de conocimiento.',
      'cta.band.p': '45 minutos, online o presencial en Itri, gratuita si la reservas desde esta web. Suelo responder en pocas horas.',
      'cta.band.btn': 'Reserva la primera sesión',
      'cta.band.wa': 'Escríbeme por WhatsApp',
      'ris.tutti': 'Ver todos los artículos',
      'app.studio.link': 'Dónde está la consulta y cómo llegar desde Formia, Gaeta, Fondi y Terracina',
      'nav.expat': 'Italianos en el extranjero',
      'col.kicker': 'Para colegas',
      'col.title': '¿Eres psicólogo o psicoterapeuta?',
      'col.p': 'Supervisión clínica, los compendios que escribo para quien trabaja en consulta, PsicoVoice, mi currículum y los casos de estudio del Máster: todo está en una página aparte, para no mezclarlo con quien busca una terapia.',
      'col.cta': 'Ir a la página para colegas',
      'col.s1.t': 'Supervisión clínica',
      'col.s1.d': 'Individual y de equipo, online o presencial',
      'col.s2.t': 'Compendios y guías',
      'col.s2.d': 'Textos clínicos sobre TDAH, trauma e IA',
      'col.s3.d': 'La web app de gestión para psicólogos',
      'col.menu.d': 'Supervisión, compendios, PsicoVoice',
      'col.page.h1': 'Para psicólogos y psicoterapeutas',
      'col.page.p': 'El resto de la web habla a quien busca una terapia. Esta página habla a quien la hace: un espacio de supervisión para pensar los casos, los textos que escribo para quien trabaja en consulta, la herramienta que construí para la parte administrativa del oficio y el recorrido del que vienen.',
      'foot.close.cta': 'Escríbeme',
      'foot.founder': 'Fundador de',
      'foot.founder.tail': '— gestión y facturación para psicólogos',

      /* --- Newsletter y captación de emails --- */
      'nl.kicker': 'La newsletter',
      'nl.title': 'Una reflexión al mes, para mirarte dentro con más claridad',
      'nl.p': 'Cada mes te escribo una reflexión sobre la vida interior, una nueva herramienta de autoobservación y las novedades de los compendios. Textos cuidados, nunca spam. Te das de baja con un clic cuando quieras.',
      'nl.b1': 'Una reflexión clínica, escrita con cuidado',
      'nl.b2': 'Nuevos tests y herramientas antes que en otros canales',
      'nl.b3': 'Los extractos y las novedades de los compendios',
      'nl.f.email': 'Tu email',
      'nl.f.email.ph': 'nombre@ejemplo.com',
      'nl.f.consent': 'Acepto recibir la newsletter y el tratamiento de mi email según el <a href="#privacy-newsletter" class="underline underline-offset-2 hover:text-notte">RGPD</a>. Nunca se comparte con terceros.',
      'nl.f.cta': 'Suscribirme',
      'nl.f.privacy': 'Recibirás un email de confirmación (doble opt-in): la suscripción se completa solo al hacer clic en el enlace que contiene. Los datos se tratan conforme al RGPD.',
      'test.nl.q': 'Ahora la pregunta de verdad es qué hacer con esto. Deja tu email: te escribo cinco veces sobre este tema.',
      'test.nl.p': 'Cómo se lee un resultado como el tuyo y cómo <em>no</em> se lee, cómo funciona de verdad un proceso terapéutico, y un fragmento de clínica desde la consulta. Después, un solo email al mes, si quieres quedarte. Tus respuestas al test se quedan en tu navegador: aquí solo dejas la dirección.',
      'test.nl.label': 'Tu email',
      'test.nl.ph': 'nombre@ejemplo.com',
      'test.nl.cta': 'Suscribirme',
      'test.nl.consent': 'Acepto recibir la newsletter y el tratamiento del email (RGPD). Baja con un clic, cuando quieras.',
      'comp.nl.title': 'Avísame cuando salga un nuevo compendio',
      'comp.nl.p': 'Deja tu email: te escribo en cada nueva publicación, con un extracto en avance. Sin spam.',
      'comp.nl.label': 'Tu email',
      'comp.nl.ph': 'nombre@ejemplo.com',
      'comp.nl.cta': 'Avísame',
      'comp.nl.consent': 'Acepto el tratamiento del email para recibir los avisos (RGPD). Baja con un clic.',
      'foot.nl.title': 'Recibe la newsletter',
      'foot.nl.p': 'Una reflexión al mes. Sin spam.',
      'foot.nl.label': 'Tu email',
      'foot.nl.ph': 'nombre@ejemplo.com',
      'foot.nl.cta': 'Suscribirme',
      'foot.nl.consent': 'Acepto el tratamiento de mi email según el RGPD. Doble opt-in: confirmación por email.',
      'con.f.newsletter': 'Suscríbeme también a la newsletter: una reflexión al mes sobre la vida interior y las novedades. Sin spam, baja con un clic.',
      'nl.ok': '¡Casi listo! Te he enviado un email de confirmación: haz clic en el enlace que contiene para completar la suscripción.',
      'nl.ok.mailto': 'Se está abriendo tu programa de correo con la solicitud lista: envíala para completar.',
      'nl.err.email': 'Revisa la dirección de email: parece incompleta.',
      'nl.err.consent': 'Para suscribirte se necesita tu consentimiento al tratamiento de los datos.',
      'nl.err.generic': 'Algo no ha funcionado. Inténtalo de nuevo o escríbeme directamente.',

      /* --- Contact bars / dock --- */
      'bar.email': 'Email',
      'bar.chiama': 'Llamar',
      'bar.whatsapp': 'WhatsApp',
      'dock.whatsapp': 'Escríbeme por WhatsApp',

      /* --- Article modal --- */
      'art.cta.default': 'Reserva una primera sesión',
      'art.cta.text.default': '¿Te has reconocido en estas líneas? Podemos partir de aquí.'
    }
  };

  /* ----------------------------------------------------------
     MOTORE
     ---------------------------------------------------------- */
  var STORAGE_KEY = 'siteLang';
  var state = { lang: 'it' };

  function translateNode(el, lang) {
    var key = el.getAttribute('data-i18n');
    if (key == null) { return; }
    if (el.__i18nSrc === undefined) { el.__i18nSrc = el.innerHTML; }
    var dict = DICT[lang];
    el.innerHTML = (dict && dict[key] != null) ? dict[key] : el.__i18nSrc;
  }

  function translateAttr(el, attr, dataKey, lang) {
    var key = el.getAttribute(dataKey);
    if (key == null) { return; }
    var store = '__i18nAttr_' + attr;
    if (el[store] === undefined) { el[store] = el.getAttribute(attr) || ''; }
    var dict = DICT[lang];
    el.setAttribute(attr, (dict && dict[key] != null) ? dict[key] : el[store]);
  }

  /**
   * Applica una lingua alla pagina.
   *
   * `ricorda` di default è true, perché il caso normale è il visitatore
   * che clicca IT/EN/ES e si aspetta di ritrovare la sua scelta domani.
   * Va messo a false quando la lingua non è una scelta dell'utente ma una
   * proprietà della pagina (come su /en/): altrimenti chi apre una pagina
   * inglese si ritroverebbe tutto il sito in inglese per sempre, senza
   * aver chiesto niente.
   */
  function apply(lang, ricorda) {
    if (LANGS.indexOf(lang) === -1) { lang = 'it'; }
    state.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) { translateNode(el, lang); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { translateAttr(el, 'placeholder', 'data-i18n-ph', lang); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { translateAttr(el, 'aria-label', 'data-i18n-aria', lang); });
    // Link con un testo precompilato (WhatsApp): il messaggio segue la lingua
    document.querySelectorAll('[data-i18n-href]').forEach(function (el) { translateAttr(el, 'href', 'data-i18n-href', lang); });

    // <html lang="…"> per accessibilità e SEO on-page
    document.documentElement.setAttribute('lang', lang);

    /* Blocchi riservati a una lingua sola.
       Serve per contenuti che esistono solo in una lingua e sarebbero
       fuorvianti nelle altre: lo shop Etsy, per esempio, vende soltanto
       materiali in inglese, e mostrarlo a un visitatore italiano
       significherebbe mandarlo a comprare qualcosa che non può leggere.
       L'attributo accetta più lingue separate da spazio. */
    document.querySelectorAll('[data-solo-lingua]').forEach(function (el) {
      var ammesse = el.getAttribute('data-solo-lingua').split(/\s+/);
      var fuoriLingua = ammesse.indexOf(lang) === -1;
      el.hidden = fuoriLingua;
      /* Il solo attributo `hidden` non basta: vale come stile del browser
         e qualunque classe dell'autore lo batte, quindi una scheda con
         `class="flex"` resterebbe in pagina nonostante hidden. La classe
         `hidden` di Tailwind invece è dichiarata dopo `flex` e vince. */
      el.classList.toggle('hidden', fuoriLingua);
    });

    // Stato visivo dei bottoni lingua
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });

    if (ricorda !== false) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }

    // Ridisegna le icone (gli innerHTML sostituiti non contengono icone,
    // ma alcune label sì): sicuro chiamarlo comunque.
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    // Notifica i contenuti dinamici (stepper, articoli, test)
    if (typeof state.onChange === 'function') { state.onChange(lang); }
  }

  /**
   * Quale lingua mostrare, in ordine di precedenza.
   *
   * 1. Quella dichiarata dalla pagina stessa (<html lang="en">).
   *    Le pagine scritte direttamente in una lingua — come /en/ — devono
   *    imporla: sarebbe assurdo che una pagina inglese si presentasse con
   *    l'intestazione in italiano solo perché il visitatore aveva scelto
   *    l'italiano la settimana scorsa.
   *
   * 2. Quella nell'indirizzo (?lang=en). Serve a poter CONDIVIDERE una
   *    versione: prima la lingua viveva solo in localStorage, quindi non
   *    esisteva nessun link che aprisse il sito in inglese.
   *
   * 3. Quella salvata dalla volta precedente.
   *
   * 4. Italiano.
   */
  function linguaIniziale() {
    var dichiarata = (document.documentElement.getAttribute('lang') || '').slice(0, 2);
    if (LANGS.indexOf(dichiarata) !== -1 && dichiarata !== 'it') {
      // Non la salvo: vale per questa pagina, non per la scelta dell'utente.
      return { lang: dichiarata, ricorda: false };
    }

    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q && LANGS.indexOf(q) !== -1) {
        // Google rende la pagina in inglese, la vede diversa dall'originale
        // e la indicizza come un URL a sé, ignorando il canonical. Il link
        // resta condivisibile, ma fuori dall'indice.
        if (q !== 'it') {
          var robots = document.querySelector('meta[name="robots"]');
          if (!robots) {
            robots = document.createElement('meta');
            robots.name = 'robots';
            document.head.appendChild(robots);
          }
          robots.content = 'noindex, follow';
        }
        return { lang: q, ricorda: true };
      }
    } catch (e) { /* browser vecchio: si prosegue */ }

    var salvata = 'it';
    try { salvata = localStorage.getItem(STORAGE_KEY) || 'it'; } catch (e) {}
    return { lang: salvata, ricorda: false };
  }

  function init() {
    var scelta = linguaIniziale();

    // Bottoni lingua (desktop + mobile)
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        apply(l, true);
        // La lingua finisce anche nell'indirizzo, così quello che il
        // visitatore vede è anche quello che può copiare e mandare.
        try {
          var url = new URL(location.href);
          if (l === 'it') { url.searchParams.delete('lang'); }
          else { url.searchParams.set('lang', l); }
          history.replaceState(null, '', url);
        } catch (e) { /* niente */ }
      });
    });

    apply(scelta.lang, scelta.ricorda);
    proponiInglese(scelta.lang);
  }

  /* ----------------------------------------------------------
     PROPOSTA DELLA VERSIONE INGLESE
     ------------------------------------------------------------
     Il link in bio di Pinterest e le inserzioni Etsy portano qui
     colleghi che non leggono l'italiano. Arrivano su una pagina
     qualsiasi — non solo /en/ — e il selettore IT/EN/ES in alto è
     due lettere piccole: si può non vederlo.

     Da qui una proposta esplicita, UNA volta sola. Le condizioni
     sono strette apposta, perché il pubblico principale del sito è
     italiano e a lui questo banner non deve capitare mai:

     - chi sta già leggendo in inglese non la vede (non ha senso);
     - chi ha l'italiano fra le lingue del browser non la vede,
       nemmeno se non è la prima: se il browser dichiara l'italiano,
       l'italiano lo si capisce;
     - chi ha già scelto una lingua a mano non la vede: ha deciso lui,
       e riproporglielo sarebbe non dargli ascolto;
     - chi l'ha già chiusa una volta non la rivede più.
     ---------------------------------------------------------- */
  var CHIAVE_PROPOSTA = 'siteLangPropostaEn';

  /** L'italiano compare fra le lingue dichiarate dal browser? */
  function conosceItaliano() {
    var lingue = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || ''];
    for (var i = 0; i < lingue.length; i++) {
      if (String(lingue[i] || '').toLowerCase().indexOf('it') === 0) { return true; }
    }
    return false;
  }

  /** L'ha già chiusa, o ha già scelto una lingua a mano? */
  function propostaDaSaltare() {
    try {
      if (localStorage.getItem(CHIAVE_PROPOSTA)) { return true; }
      var scelta = localStorage.getItem(STORAGE_KEY);
      if (scelta && scelta !== 'it') { return true; }
    } catch (e) { /* niente localStorage: si prosegue e si propone */ }
    return false;
  }

  function chiudiProposta(banner, ricorda) {
    if (ricorda) {
      try { localStorage.setItem(CHIAVE_PROPOSTA, '1'); } catch (e) {}
    }
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(-0.5rem)';
    setTimeout(function () { banner.remove(); }, 200);
  }

  function proponiInglese(langAttiva) {
    if (langAttiva === 'en') { return; }
    if (conosceItaliano()) { return; }
    if (propostaDaSaltare()) { return; }

    var banner = document.createElement('div');
    banner.id = 'proposta-lingua';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Site language');
    banner.className = 'fixed inset-x-0 z-40 px-4 transition-all duration-200';
    banner.style.opacity = '0';
    banner.style.transform = 'translateY(-0.5rem)';

    banner.innerHTML =
      '<div class="max-w-2xl mx-auto bg-notte text-crema rounded-2xl shadow-xl ' +
      'px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4">' +
        '<p class="text-sm leading-relaxed grow">' +
          'This site is also available in <strong>English</strong>.' +
        '</p>' +
        '<div class="flex items-center gap-2 flex-none">' +
          '<button type="button" data-azione="passa" ' +
            'class="text-sm font-semibold bg-mirtillo-600 text-white px-4 py-2 rounded-full ' +
            'hover:bg-mirtillo-500 transition-colors">Read in English</button>' +
          '<button type="button" data-azione="chiudi" aria-label="Dismiss" ' +
            'class="text-sm font-semibold text-crema/70 px-3 py-2 rounded-full ' +
            'hover:text-crema hover:bg-white/10 transition-colors">No thanks</button>' +
        '</div>' +
      '</div>';

    /* Sotto l'intestazione, che è fissa in cima: la misuro invece di
       fidarmi di un numero, così se domani l'header cambia altezza il
       banner resta al suo posto. In fondo alla pagina non poteva stare:
       lì ci sono già la barra contatti su mobile e il dock su desktop. */
    function posiziona() {
      var header = document.getElementById('site-header');
      var alto = header ? header.getBoundingClientRect().height : 0;
      banner.style.top = (alto + 12) + 'px';
    }
    posiziona();
    window.addEventListener('resize', posiziona);
    // L'intestazione si rimpicciolisce quando si scorre: se non
    // ricalcolassi, resterebbe un buco fra le due.
    window.addEventListener('scroll', posiziona, { passive: true });

    banner.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button[data-azione]') : null;
      if (!b) { return; }

      if (b.getAttribute('data-azione') === 'passa') {
        apply('en', true);
        // La lingua finisce anche nell'indirizzo: quello che vede è
        // anche quello che può copiare e mandare a un collega.
        try {
          var url = new URL(location.href);
          url.searchParams.set('lang', 'en');
          history.replaceState(null, '', url);
        } catch (e) { /* niente */ }
      }
      chiudiProposta(banner, true);
    });

    document.body.appendChild(banner);
    /* Un filo di ritardo: senza, il browser applica lo stato finale
       insieme a quello iniziale e la transizione non si vede. Qui serve
       setTimeout e non requestAnimationFrame: in una scheda aperta in
       secondo piano rAF non viene mai chiamato, e il banner resterebbe
       invisibile per sempre. */
    setTimeout(function () {
      banner.style.opacity = '1';
      banner.style.transform = 'translateY(0)';
    }, 30);
  }

  // API pubblica per i contenuti dinamici
  window.SiteI18N = {
    get lang() { return state.lang; },
    apply: apply,
    onChange: function (fn) { state.onChange = fn; },
    t: function (key) {
      var dict = DICT[state.lang];
      return (dict && dict[key] != null) ? dict[key] : null;
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
