// TazaFasal translations: English, Urdu, Punjabi (Shahmukhi).
// Mark text in the HTML with data-i18n="key" (text), data-i18n-html="key" (allows <em>, <b>, <br>),
// data-i18n-ph="key" (placeholder) or data-i18n-aria="key" (aria-label).
(function () {
  'use strict';
  var S = {
    title: ['TazaFasal · Keep your crop fresh, sell at a better price', 'تازہ فصل · فصل تازہ رکھیں، بہتر قیمت پر بیچیں', 'تازہ فصل · فصل تازہ رکھو، چنگے مُل تے ویچو'],

    // Navigation
    navHome: ['Home', 'ہوم', 'ہوم'],
    navAbout: ['About Us', 'ہمارے بارے میں', 'ساڈے بارے'],
    navHow: ['How It Works', 'طریقہ کار', 'طریقہ'],
    navPricing: ['Pricing', 'کرایہ', 'کرایہ'],
    navStores: ['Cold Stores', 'کولڈ اسٹور', 'کولڈ سٹور'],
    navContact: ['Book Now', 'ابھی بک کریں', 'ہُنے بک کرو'],
    openMenu: ['Open menu', 'مینو کھولیں', 'مینو کھولو'],
    langLabel: ['Language', 'زبان', 'بولی'],

    // Hero
    slogan: ['فصل بچائیں، پیسہ بنائیں', 'فصل بچائیں، پیسہ بنائیں', 'فصل بچاؤ، پیسہ بناؤ'],
    h1: ['Keep Your Crop Fresh,<br>Sell at a <em>Better Price</em>', 'اپنی فصل تازہ رکھیں،<br><em>بہتر قیمت</em> پر بیچیں', 'اپنی فصل تازہ رکھو،<br><em>چنگے مُل</em> تے ویچو'],
    lead: ['Store your vegetables and fruit in a cold room near your mandi. Pay only for your crates and days. Book by speaking in Punjabi or Urdu.',
      'اپنی سبزیاں اور پھل منڈی کے قریب ٹھنڈے کمرے میں رکھیں۔ صرف اپنے کریٹوں اور دنوں کا کرایہ دیں۔ پنجابی یا اردو میں بول کر بکنگ کریں۔',
      'اپنیاں سبزیاں تے پھل منڈی دے نیڑے ٹھنڈے کمرے وچ رکھو۔ صرف اپنے کریٹاں تے دناں دا کرایہ دیو۔ پنجابی یا اردو وچ بول کے بکنگ کرو۔'],
    ctaBook: ['Book Cold Storage', 'ٹھنڈی جگہ بک کریں', 'ٹھنڈی تھاں بک کرو'],
    ctaHow: ['See How It Works', 'طریقہ دیکھیں', 'طریقہ ویکھو'],
    scroll: ['SCROLL', 'نیچے دیکھیں', 'تھلے ویکھو'],
    pilot: ['Pilot 2026', 'پائلٹ 2026', 'پائلٹ 2026'],
    builtFor: ['Built for Farmers', 'کسانوں کے لیے', 'کساناں لئی'],
    stripAria: ['Where we are starting', 'ہم کہاں سے شروع کر رہے ہیں', 'اسیں کتھوں شروع کر رہے آں'],
    stripLead: ['Starting with <b>farmers</b><br>across central Punjab', 'وسطی پنجاب کے <b>کسانوں</b><br>کے ساتھ آغاز', 'وچکارلے پنجاب دے <b>کساناں</b><br>نال شروعات'],
    dMbd: ['MANDI B.DIN', 'منڈی بہاؤالدین', 'منڈی بہاؤالدین'],
    dDaska: ['Daska', 'ڈسکہ', 'ڈسکہ'],
    dJhelum: ['JHELUM', 'جہلم', 'جہلم'],
    dSialkot: ['Sialkot', 'سیالکوٹ', 'سیالکوٹ'],
    dGujrat: ['GUJRAT', 'گجرات', 'گجرات'],
    dGrw: ['Gujranwala', 'گوجرانوالہ', 'گوجرانوالہ'],

    // About
    tagAbout: ['About Us', 'ہمارے بارے میں', 'ساڈے بارے'],
    aboutH: ['Farmers lose a big part of their harvest because they <em>can\'t store it.</em>', 'کسان اپنی فصل کا بڑا حصہ کھو دیتے ہیں کیونکہ وہ <em>اسے محفوظ نہیں کر پاتے۔</em>', 'کسان اپنی فصل دا وڈا حصہ گوا دیندے نیں کیوں جے اوہ <em>اینوں سانبھ نہیں سکدے۔</em>'],
    aboutP: ['Without cold storage nearby, fruit and vegetables start to spoil in days. So everyone sells on harvest day, the mandi floods, and prices crash. TazaFasal gives farmers a cold place to keep their crop, so they can wait for a fair price.',
      'قریب ٹھنڈا گودام نہ ہو تو پھل اور سبزیاں چند دنوں میں خراب ہونے لگتی ہیں۔ اس لیے سب کسان فصل والے دن ہی بیچتے ہیں، منڈی بھر جاتی ہے اور قیمت گر جاتی ہے۔ تازہ فصل کسانوں کو فصل رکھنے کے لیے ٹھنڈی جگہ دیتا ہے، تاکہ وہ اچھی قیمت کا انتظار کر سکیں۔',
      'نیڑے ٹھنڈا گودام نہ ہووے تے پھل تے سبزیاں کجھ دناں وچ خراب ہون لگ پیندیاں نیں۔ ایس لئی سارے کسان فصل والے دن ای ویچدے نیں، منڈی بھر جاندی اے تے مُل ڈِگ پیندا اے۔ تازہ فصل کساناں نوں فصل رکھن لئی ٹھنڈی تھاں دیندا اے، تاں جے اوہ چنگے مُل دی اڈیک کر سکن۔'],
    p1b: ['No cold store nearby', 'قریب کوئی ٹھنڈا گودام نہیں', 'نیڑے کوئی ٹھنڈا گودام نہیں'],
    p1p: ['Crop spoils within days.', 'فصل چند دنوں میں خراب ہو جاتی ہے۔', 'فصل کجھ دناں وچ خراب ہو جاندی اے۔'],
    p2b: ['Everyone sells together', 'سب ایک ساتھ بیچتے ہیں', 'سارے اکٹھے ویچدے نیں'],
    p2p: ['Prices crash on harvest day.', 'فصل والے دن قیمت گر جاتی ہے۔', 'فصل والے دن مُل ڈِگ پیندا اے۔'],
    p3b: ['Cash needed now', 'فوراً پیسوں کی ضرورت', 'فوراً پیسیاں دی لوڑ'],
    p3p: ['Loans from the arhti must be repaid.', 'آڑھتی کا قرض واپس کرنا ہوتا ہے۔', 'آڑھتی دا قرضہ موڑنا ہوندا اے۔'],
    capUr: ['ٹھنڈا گودام، منڈی کے پاس', '', ''],
    capB: ['Cold storage next to your mandi', 'آپ کی منڈی کے پاس ٹھنڈا گودام', 'تہاڈی منڈی دے کول ٹھنڈا گودام'],
    capP: ['Pay only for the crates and days you use.', 'صرف اتنے کریٹوں اور دنوں کا کرایہ جتنے آپ استعمال کریں۔', 'صرف اونے کریٹاں تے دناں دا کرایہ جنے تسیں ورتو۔'],

    // How it works
    tagHow: ['How It Works', 'طریقہ کار', 'طریقہ'],
    howH: ['From field to fair price in <em>four simple steps</em>', 'کھیت سے اچھی قیمت تک، <em>چار آسان مرحلے</em>', 'کھیت توں چنگے مُل تیک، <em>چار سوکھے قدم</em>'],
    s1h: ['Book by voice', 'بول کر بکنگ', 'بول کے بکنگ'],
    s1p: ['Speak in Punjabi or Urdu: your name, crop, crates and days.', 'پنجابی یا اردو میں بولیں: اپنا نام، فصل، کریٹ اور دن۔', 'پنجابی یا اردو وچ بولو: اپنا ناں، فصل، کریٹ تے دن۔'],
    s2h: ['Drop off crates', 'کریٹ پہنچائیں', 'کریٹ پہنچاؤ'],
    s2p: ['Crates are counted and tagged with your name at a cold store near your mandi.', 'منڈی کے پاس ٹھنڈے گودام میں کریٹ گنے جاتے ہیں اور ان پر آپ کا نام لگتا ہے۔', 'منڈی دے کول ٹھنڈے گودام وچ کریٹ گِنے جاندے نیں تے اوہناں تے تہاڈا ناں لگدا اے۔'],
    s3h: ['Stay fresh', 'فصل تازہ رہے', 'فصل تازہ رہوے'],
    s3p: ['Your crop stays cool for the days you booked. Pay only for what you use.', 'جتنے دن بک کیے، فصل ٹھنڈی رہتی ہے۔ صرف استعمال کا کرایہ دیں۔', 'جنے دن بک کیتے، فصل ٹھنڈی رہندی اے۔ صرف ورتن دا کرایہ دیو۔'],
    s4h: ['Sell or wait', 'بیچیں یا انتظار کریں', 'ویچو یا اڈیک کرو'],
    s4p: ['Every morning we send today\'s mandi price and tell you: sell now, or wait.', 'ہر صبح ہم آج کا منڈی ریٹ بھیجتے ہیں اور بتاتے ہیں: ابھی بیچیں یا انتظار کریں۔', 'ہر سویر اسیں اج دا منڈی ریٹ بھیجدے آں تے دسدے آں: ہُنے ویچو یا اڈیک کرو۔'],

    // Pricing
    tagPricing: ['Pricing', 'کرایہ', 'کرایہ'],
    priceH: ['Pay per crate, per day. <em>See if waiting pays.</em>', 'فی کریٹ، فی دن کرایہ۔ <em>دیکھیں انتظار فائدہ مند ہے یا نہیں۔</em>', 'فی کریٹ، فی دن کرایہ۔ <em>ویکھو اڈیک فیدے والی اے یا نہیں۔</em>'],
    lCrates: ['Crates', 'کریٹ', 'کریٹ'],
    lDays: ['Days', 'دن', 'دن'],
    lRent: ['Rent (Rs / crate / day)', 'کرایہ (روپے فی کریٹ فی دن)', 'کرایہ (روپے فی کریٹ فی دن)'],
    lNow: ['Price today (Rs / crate)', 'آج کی قیمت (روپے فی کریٹ)', 'اج دا مُل (روپے فی کریٹ)'],
    lLater: ['Price you expect later (Rs / crate)', 'بعد میں متوقع قیمت (روپے فی کریٹ)', 'بعد وچ امید والا مُل (روپے فی کریٹ)'],
    phAsk: ['Ask us', 'ہم سے پوچھیں', 'ساڈے توں پچھو'],
    yourResult: ['Your result', 'آپ کا نتیجہ', 'تہاڈا نتیجہ'],
    calcEmpty: ['Fill in the numbers to see the result.', 'نتیجہ دیکھنے کے لیے نمبر لکھیں۔', 'نتیجہ ویکھن لئی نمبر لکھو۔'],
    calcNote: ['Use your own numbers. We never guess prices for you.', 'اپنے نمبر لکھیں۔ ہم آپ کے لیے قیمت کا اندازہ نہیں لگاتے۔', 'اپنے نمبر لکھو۔ اسیں تہاڈے لئی مُل دا اندازہ نہیں لاندے۔'],
    calcNeed: ['Fill in crates, days and storage rent to see the cost.', 'خرچ دیکھنے کے لیے کریٹ، دن اور کرایہ لکھیں۔', 'خرچہ ویکھن لئی کریٹ، دن تے کرایہ لکھو۔'],
    calcCost: ['Storage cost: <strong>{cost}</strong> for {crates} crates × {days} days.', 'ٹھنڈے گودام کا خرچ: <strong>{cost}</strong> ({crates} کریٹ × {days} دن)۔', 'ٹھنڈے گودام دا خرچہ: <strong>{cost}</strong> ({crates} کریٹ × {days} دن)۔'],
    calcExtra: ['Extra from the higher price: {extra}.', 'زیادہ قیمت سے اضافی آمدن: {extra}۔', 'ودھ مُل توں وادھو کمائی: {extra}۔'],
    calcGain: ['You keep <strong>{net} more</strong> by waiting.', 'انتظار کرنے سے آپ کو <strong>{net} زیادہ</strong> ملیں گے۔', 'اڈیک کرن نال تہانوں <strong>{net} ودھ</strong> ملن گے۔'],
    calcLoss: ['Waiting does not pay at these prices: you would be {loss} worse off. Sell now.', 'ان قیمتوں پر انتظار فائدہ مند نہیں: آپ کو {loss} کا نقصان ہوگا۔ ابھی بیچیں۔', 'ایہناں مُلاں تے اڈیک فیدے والی نہیں: تہانوں {loss} دا گھاٹا ہووے گا۔ ہُنے ویچو۔'],

    // Farmer feedback (Daska)
    tagFb: ['Farmer Feedback', 'کسانوں کی رائے', 'کساناں دی رائے'],
    fbH: ['What farmers in Daska <em>say about us</em>', 'ڈسکہ کے کسان <em>ہمارے بارے میں کیا کہتے ہیں</em>', 'ڈسکہ دے کسان <em>ساڈے بارے کی آکھدے نیں</em>'],
    fbSub: ['Real words from farmers we spoke to in Daska.', 'ڈسکہ کے کسانوں کی اپنی زبان میں رائے۔', 'ڈسکہ دے کساناں دی اپنی بولی وچ رائے۔'],
    fbWhere: ['Farmer, Daska', 'کسان، ڈسکہ', 'کسان، ڈسکہ'],
    fb1n: ['Allah Ditta', 'اللہ دتہ', 'اللہ دتہ'],
    fb1: ['We needed an app like this, one that makes our hard work easier.', 'ہمیں ایسی ہی ایپ چاہیے تھی جو ہماری مشکل آسان کرے۔', 'ایس طرح دی ایپ سانوں چاہیدی سی جو ساڈی مشکل نوں آسان کرے۔'],
    fb2n: ['Shakil', 'شکیل', 'شکیل'],
    fb2: ['A really good app. The people who made it have done great work. This app has been a big help to us farmers.', 'بہت اچھی ایپ ہے۔ جنہوں نے یہ ایپ بنائی انہوں نے بہت اچھا کام کیا ہے۔ اس ایپ سے ہم کسانوں کی بڑی مدد ہوئی ہے۔', 'بڑی چنگی ایپ اے۔ جنہاں نے ایہہ ایپ بنائی اوہناں نے بڑا چنگا کم کیتا اے۔ ایپ بنا کے اسیں کساناں دی بڑی مدد ہوئی اے۔'],
    fb3n: ['Adil', 'عادل', 'عادل'],
    fb3: ['The app is very good. We need students and people like this, who bring new ideas to farming with software like this, and we don\'t have to spend much money.', 'یہ ایپ بہت اچھی ہے۔ ہمیں ایسے طلبہ اور لوگوں کی ضرورت ہے جو اس طرح کے سافٹ ویئر سے زراعت میں نئی سوچ لائیں، اور ہمیں زیادہ پیسے بھی خرچ نہیں کرنے پڑتے۔', 'ایہہ ایپ بہت چنگی اے۔ سانوں اجیہے طالب علماں تے لوکاں دی لوڑ اے جو ایہو جہے سافٹ ویئر نال زراعت وچ نویں سوچ لیاون، تے سانوں بہتے پیسے وی نہیں لانے پیندے۔'],
    fb4n: ['Ali', 'علی', 'علی'],
    fb4: ['Through this app we have made a good profit.', 'اس ایپ کے ذریعے ہمیں بہت منافع ہوا ہے۔', 'ایس ایپ دے ذریعے سانوں بڑا منافع ہویا اے۔'],
    fBm: ['Business model', 'بزنس ماڈل', 'بزنس ماڈل'],
    fFb: ['Feedback', 'رائے', 'رائے'],

    // Booking
    tagBook: ['Book Storage', 'بکنگ', 'بکنگ'],
    bookH: ['Reserve your space in <em>one minute</em>', '<em>ایک منٹ</em> میں اپنی جگہ بک کریں', '<em>اک منٹ</em> وچ اپنی تھاں بک کرو'],
    bookUr: ['مائیک دبائیں اور بولیں', 'مائیک دبائیں اور بولیں', 'مائیک دباؤ تے بولو'],
    bookSub: ['Tap the microphone and speak, or fill in the form. You get a booking number straight away, and we call you to confirm.',
      'مائیک دبا کر بولیں یا فارم بھریں۔ آپ کو فوراً بکنگ نمبر ملے گا اور ہم تصدیق کے لیے آپ کو کال کریں گے۔',
      'مائیک دبا کے بولو یا فارم بھرو۔ تہانوں فوراً بکنگ نمبر ملے گا تے اسیں تصدیق لئی تہانوں فون کراں گے۔'],
    micAria: ['Speak your booking', 'بول کر بکنگ کریں', 'بول کے بکنگ کرو'],
    micLabel: ['Speak your booking', 'بول کر بکنگ کریں', 'بول کے بکنگ کرو'],
    micHint: ['Works in Chrome or Edge. What you say goes into the notes.', 'کروم یا ایج میں چلتا ہے۔ جو آپ بولیں گے وہ نوٹس میں لکھا جائے گا۔', 'کروم یا ایج وچ چلدا اے۔ جو تسیں بولو گے اوہ نوٹس وچ لکھیا جاوے گا۔'],
    fName: ['Your name *', 'آپ کا نام *', 'تہاڈا ناں *'],
    fPhone: ['Phone (WhatsApp) *', 'فون (واٹس ایپ) *', 'فون (واٹس ایپ) *'],
    fVillage: ['Village', 'گاؤں', 'پنڈ'],
    fDistrict: ['District', 'ضلع', 'ضلع'],
    fCrop: ['Crop *', 'فصل *', 'فصل *'],
    fCrates: ['Crates *', 'کریٹ *', 'کریٹ *'],
    fDays: ['Days *', 'دن *', 'دن *'],
    fMandi: ['Nearest mandi', 'قریبی منڈی', 'نیڑے دی منڈی'],
    fNotes: ['Notes', 'نوٹس', 'نوٹس'],
    choose: ['Choose', 'چنیں', 'چنو'],
    cPotato: ['Potato', 'آلو', 'آلو'],
    cTomato: ['Tomato', 'ٹماٹر', 'ٹماٹر'],
    cOnion: ['Onion', 'پیاز', 'گنڈا'],
    cMango: ['Mango', 'آم', 'انب'],
    cCitrus: ['Citrus (kinnow)', 'کنو', 'کنو'],
    cMixed: ['Mixed vegetables', 'ملی جلی سبزیاں', 'رلیاں ملیاں سبزیاں'],
    cOther: ['Other', 'دیگر', 'ہور'],
    d13: ['1–3 days', '1 سے 3 دن', '1 توں 3 دن'],
    d47: ['4–7 days', '4 سے 7 دن', '4 توں 7 دن'],
    d814: ['8–14 days', '8 سے 14 دن', '8 توں 14 دن'],
    d15: ['15+ days', '15 سے زیادہ دن', '15 توں ودھ دن'],
    consent: ['I agree that TazaFasal may contact me about this booking.', 'میں راضی ہوں کہ تازہ فصل اس بکنگ کے بارے میں مجھ سے رابطہ کرے۔', 'میں راضی آں کہ تازہ فصل ایس بکنگ بارے میرے نال رابطہ کرے۔'],
    bookBtn: ['Book My Storage', 'میری بکنگ کریں', 'میری بکنگ کرو'],
    booking: ['Booking…', 'بکنگ ہو رہی ہے…', 'بکنگ ہو رہی اے…'],

    // Cold stores
    tagStores: ['Cold Stores', 'کولڈ اسٹور', 'کولڈ سٹور'],
    storesH: ['Own a cold store? <em>Fill your empty space.</em>', 'کولڈ اسٹور کے مالک ہیں؟ <em>اپنی خالی جگہ بھریں۔</em>', 'کولڈ سٹور دے مالک او؟ <em>اپنی خالی تھاں بھرو۔</em>'],
    storesP: ['We bring farmers\' crates to your unused space and pay you for every crate, every day. No marketing or booking work for you.',
      'ہم کسانوں کے کریٹ آپ کی خالی جگہ میں لاتے ہیں اور ہر کریٹ کا ہر دن کا کرایہ دیتے ہیں۔ آپ کو کوئی مارکیٹنگ یا بکنگ کا کام نہیں کرنا۔',
      'اسیں کساناں دے کریٹ تہاڈی خالی تھاں وچ لیاندے آں تے ہر کریٹ دا ہر دن دا کرایہ دیندے آں۔ تہانوں کوئی مارکیٹنگ یا بکنگ دا کم نہیں کرنا۔'],
    t1: ['Paid per crate, per day', 'فی کریٹ، فی دن ادائیگی', 'فی کریٹ، فی دن ادائیگی'],
    t2: ['We count and tag every crate', 'ہم ہر کریٹ گنتے اور ٹیگ کرتے ہیں', 'اسیں ہر کریٹ گِندے تے ٹیگ کردے آں'],
    t3: ['You choose how much space to list', 'کتنی جگہ دینی ہے، یہ آپ طے کریں', 'کِنی تھاں دینی اے، ایہہ تسیں طے کرو'],
    gfTitle: ['List your spare space', 'اپنی خالی جگہ درج کریں', 'اپنی خالی تھاں درج کرو'],
    gStore: ['Cold store name *', 'کولڈ اسٹور کا نام *', 'کولڈ سٹور دا ناں *'],
    gPhone: ['Phone *', 'فون *', 'فون *'],
    gLoc: ['Location *', 'جگہ *', 'تھاں *'],
    phCity: ['City or mandi', 'شہر یا منڈی', 'شہر یا منڈی'],
    gFree: ['Free space (crates)', 'خالی جگہ (کریٹ)', 'خالی تھاں (کریٹ)'],
    gRate: ['Your rate (Rs / crate / day)', 'آپ کا ریٹ (روپے فی کریٹ فی دن)', 'تہاڈا ریٹ (روپے فی کریٹ فی دن)'],
    gBtn: ['Send My Details', 'میری تفصیل بھیجیں', 'میری تفصیل بھیجو'],

    // Footer
    footH: ['Keep your crop fresh. <em>Sell at a better price.</em>', 'اپنی فصل تازہ رکھیں۔ <em>بہتر قیمت پر بیچیں۔</em>', 'اپنی فصل تازہ رکھو۔ <em>چنگے مُل تے ویچو۔</em>'],
    fAbout: ['About', 'ہمارے بارے میں', 'ساڈے بارے'],
    fHow: ['How it works', 'طریقہ کار', 'طریقہ'],
    fPricing: ['Pricing', 'کرایہ', 'کرایہ'],
    fBook: ['Book', 'بکنگ', 'بکنگ'],
    fStores: ['Cold stores', 'کولڈ اسٹور', 'کولڈ سٹور'],
    footSmall: ['A student project for Aspire Pakistan National Idea Bank 2026 · Photos: Unsplash and Pexels', 'ایسپائر پاکستان نیشنل آئیڈیا بینک 2026 کے لیے طلبہ کا پراجیکٹ · تصاویر: Unsplash اور Pexels', 'ایسپائر پاکستان نیشنل آئیڈیا بینک 2026 لئی طالب علماں دا پراجیکٹ · تصویراں: Unsplash تے Pexels'],

    // Messages from the forms
    missing: ['Please fill in: {list}.', 'براہ کرم یہ بھریں: {list}۔', 'مہربانی کر کے ایہہ بھرو: {list}۔'],
    mName: ['your name', 'نام', 'ناں'],
    mPhone: ['phone number', 'فون نمبر', 'فون نمبر'],
    mCrop: ['crop', 'فصل', 'فصل'],
    mCrates: ['number of crates', 'کریٹوں کی تعداد', 'کریٹاں دی گنتی'],
    mDays: ['days', 'دن', 'دن'],
    mConsent: ['agreement to be contacted', 'رابطے کی اجازت', 'رابطے دی اجازت'],
    mStore: ['cold store name', 'کولڈ اسٹور کا نام', 'کولڈ سٹور دا ناں'],
    mLoc: ['location', 'جگہ', 'تھاں'],
    thanks: ['Thank you.', 'شکریہ۔', 'شکریہ۔'],
    waInstead: ['You can send your booking on WhatsApp instead:', 'آپ اپنی بکنگ واٹس ایپ پر بھی بھیج سکتے ہیں:', 'تسیں اپنی بکنگ واٹس ایپ تے وی بھیج سکدے او:'],
    copyText: ['Copy this and send it to the TazaFasal team:', 'یہ کاپی کر کے تازہ فصل ٹیم کو بھیجیں:', 'ایہہ کاپی کر کے تازہ فصل ٹیم نوں بھیجو:'],
    sendWa: ['Send on WhatsApp', 'واٹس ایپ پر بھیجیں', 'واٹس ایپ تے بھیجو'],
    rBooked: ['Space booked at {room}.', '{room} میں جگہ بک ہو گئی۔', '{room} وچ تھاں بک ہو گئی اے۔'],
    rRent: ['Rent: {rate} per crate per day (about {cost} for {days} days).', 'کرایہ: {rate} فی کریٹ فی دن ({days} دن کا تقریباً {cost})۔', 'کرایہ: {rate} فی کریٹ فی دن ({days} دناں دا لگ بھگ {cost})۔'],
    rCall: ['We will call you to confirm the drop-off time. Keep your booking number.', 'ہم کریٹ لانے کا وقت طے کرنے کے لیے آپ کو کال کریں گے۔ اپنا بکنگ نمبر سنبھال کر رکھیں۔', 'اسیں کریٹ لیاون دا ویلا طے کرن لئی تہانوں فون کراں گے۔ اپنا بکنگ نمبر سانبھ کے رکھو۔'],
    rSaved: ['Your booking is saved.', 'آپ کی بکنگ محفوظ ہو گئی ہے۔', 'تہاڈی بکنگ محفوظ ہو گئی اے۔'],
    rDetails: ['{name} · {crop} · {crates} crates · {days}', '{name} · {crop} · {crates} کریٹ · {days}', '{name} · {crop} · {crates} کریٹ · {days}'],
    rSoon: ['We will call you soon to confirm the cold store and drop-off time. Keep your booking number.', 'ہم جلد آپ کو کال کر کے کولڈ اسٹور اور کریٹ لانے کا وقت بتائیں گے۔ اپنا بکنگ نمبر سنبھال کر رکھیں۔', 'اسیں چھیتی تہانوں فون کر کے کولڈ سٹور تے کریٹ لیاون دا ویلا دساں گے۔ اپنا بکنگ نمبر سانبھ کے رکھو۔'],
    msgUs: ['Message us on WhatsApp', 'واٹس ایپ پر ہمیں پیغام بھیجیں', 'واٹس ایپ تے سانوں سنیہا بھیجو'],
    saveFail: ['Could not save your booking.', 'آپ کی بکنگ محفوظ نہیں ہو سکی۔', 'تہاڈی بکنگ محفوظ نہیں ہو سکی۔'],
    leadOk: ['Thank you! We have your details and will call you within 2 days.', 'شکریہ! ہمیں آپ کی تفصیل مل گئی ہے، ہم 2 دن میں آپ کو کال کریں گے۔', 'شکریہ! سانوں تہاڈی تفصیل مل گئی اے، اسیں 2 دناں وچ تہانوں فون کراں گے۔'],
    leadWa: ['Opening WhatsApp so you can send your details.', 'واٹس ایپ کھل رہا ہے تاکہ آپ اپنی تفصیل بھیج سکیں۔', 'واٹس ایپ کھل رہیا اے تاں جے تسیں اپنی تفصیل بھیج سکو۔'],
    leadSoon: ['Our contact number is coming soon. Please try again later.', 'ہمارا رابطہ نمبر جلد آ رہا ہے۔ براہ کرم بعد میں کوشش کریں۔', 'ساڈا رابطہ نمبر چھیتی آ رہیا اے۔ مہربانی کر کے بعد وچ کوشش کرو۔'],
    noVoice: ['Voice input works in Chrome or Edge. You can still type below.', 'آواز سے بکنگ کروم یا ایج میں چلتی ہے۔ آپ نیچے لکھ بھی سکتے ہیں۔', 'آواز نال بکنگ کروم یا ایج وچ چلدی اے۔ تسیں تھلے لکھ وی سکدے او۔'],
    listening: ['Listening… tap to stop', 'سن رہے ہیں… روکنے کے لیے دبائیں', 'سن رہے آں… روکن لئی دباؤ'],
    gotIt: ['Got it. Check the notes, then fill in the starred fields.', 'ٹھیک ہے۔ نوٹس دیکھیں، پھر ستارے والے خانے بھریں۔', 'ٹھیک اے۔ نوٹس ویکھو، فیر تارے والے خانے بھرو۔'],
    micBlocked: ['Microphone permission was blocked. Allow it in the browser, or type below.', 'مائیک کی اجازت بند ہے۔ براؤزر میں اجازت دیں یا نیچے لکھیں۔', 'مائیک دی اجازت بند اے۔ براؤزر وچ اجازت دیو یا تھلے لکھو۔'],
    micFail: ['Could not hear that. Try again or type below.', 'آواز سنائی نہیں دی۔ دوبارہ کوشش کریں یا نیچے لکھیں۔', 'آواز سنائی نہیں دتی۔ فیر کوشش کرو یا تھلے لکھو۔']
  };

  // Plain-language messages the server sends (supabase/schema.sql), and the network errors from api.js.
  var SERVER = {
    'Please enter your name.': ['براہ کرم اپنا نام لکھیں۔', 'مہربانی کر کے اپنا ناں لکھو۔'],
    'Please enter a valid Pakistani mobile number, like 03001234567.': ['براہ کرم درست پاکستانی موبائل نمبر لکھیں، جیسے 03001234567۔', 'مہربانی کر کے ٹھیک پاکستانی موبائل نمبر لکھو، جیویں 03001234567۔'],
    'Please choose your crop.': ['براہ کرم اپنی فصل چنیں۔', 'مہربانی کر کے اپنی فصل چنو۔'],
    'Number of crates must be between 1 and 5000.': ['کریٹوں کی تعداد 1 سے 5000 کے درمیان ہونی چاہیے۔', 'کریٹاں دی گنتی 1 توں 5000 دے وچکار ہونی چاہیدی اے۔'],
    'Please choose how many days.': ['براہ کرم دن چنیں۔', 'مہربانی کر کے دن چنو۔'],
    'This number already has 3 bookings today. Please call or WhatsApp us to add more.': ['اس نمبر سے آج 3 بکنگز ہو چکی ہیں۔ مزید کے لیے ہمیں کال یا واٹس ایپ کریں۔', 'ایس نمبر توں اج 3 بکنگاں ہو چکیاں نیں۔ ہور لئی سانوں فون یا واٹس ایپ کرو۔'],
    'Too many bookings right now. Please try again in a minute.': ['ابھی بہت زیادہ بکنگز آ رہی ہیں۔ ایک منٹ بعد کوشش کریں۔', 'ہُنے بہت ساریاں بکنگاں آ رہیاں نیں۔ اک منٹ بعد کوشش کرو۔'],
    'Please fill in the cold store name, your name and the location.': ['براہ کرم کولڈ اسٹور کا نام، اپنا نام اور جگہ لکھیں۔', 'مہربانی کر کے کولڈ سٹور دا ناں، اپنا ناں تے تھاں لکھو۔'],
    'Please enter a valid Pakistani mobile number.': ['براہ کرم درست پاکستانی موبائل نمبر لکھیں۔', 'مہربانی کر کے ٹھیک پاکستانی موبائل نمبر لکھو۔'],
    'We already have your details. We will call you soon.': ['ہمارے پاس آپ کی تفصیل پہلے سے موجود ہے۔ ہم جلد کال کریں گے۔', 'ساڈے کول تہاڈی تفصیل پہلاں ای موجود اے۔ اسیں چھیتی فون کراں گے۔'],
    'No internet connection. Please try again.': ['انٹرنیٹ نہیں ہے۔ دوبارہ کوشش کریں۔', 'انٹرنیٹ نہیں اے۔ فیر کوشش کرو۔'],
    'Our server had a problem. Please try again in a minute.': ['ہمارے سرور میں مسئلہ آیا۔ ایک منٹ بعد کوشش کریں۔', 'ساڈے سرور وچ مسئلہ آیا۔ اک منٹ بعد کوشش کرو۔'],
    'Something went wrong. Please check your details and try again.': ['کچھ غلط ہو گیا۔ اپنی تفصیل دیکھ کر دوبارہ کوشش کریں۔', 'کجھ غلط ہو گیا۔ اپنی تفصیل ویکھ کے فیر کوشش کرو۔'],
    'The server took too long to answer. Please try again.': ['سرور نے جواب دینے میں بہت دیر لگائی۔ دوبارہ کوشش کریں۔', 'سرور نے جواب دین وچ بہت دیر لائی۔ فیر کوشش کرو۔']
  };

  var LANGS = ['en', 'ur', 'pa'];
  var current = 'en';
  try { var saved = localStorage.getItem('tf-lang'); if (LANGS.indexOf(saved) >= 0) current = saved; } catch (e) {}
  var fromUrl = (location.search.match(/[?&]lang=(en|ur|pa)(?![a-z])/) || [])[1];
  if (fromUrl) current = fromUrl;

  function idx() { return LANGS.indexOf(current); }
  function t(key, vars) {
    var row = S[key]; var s = row ? (row[idx()] != null ? row[idx()] : row[0]) : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] != null ? vars[k] : ''; });
    return s;
  }
  function tServer(msg) {
    if (current === 'en' || !msg) return msg;
    var row = SERVER[msg]; return row ? row[idx() - 1] : msg;
  }
  function rs(n) {
    var v = Math.round(n).toLocaleString('en-PK');
    return current === 'en' ? 'Rs ' + v : v + ' روپے';
  }
  function list(items) { return items.join(current === 'en' ? ', ' : '، '); }

  function apply(lang) {
    if (LANGS.indexOf(lang) >= 0) current = lang;
    try { localStorage.setItem('tf-lang', current); } catch (e) {}
    var root = document.documentElement;
    root.lang = current === 'pa' ? 'pnb' : current;
    root.dir = current === 'en' ? 'ltr' : 'rtl';
    root.classList.toggle('rtl', current !== 'en');
    document.title = t('title');
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'), function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-ph]'), function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      var on = b.getAttribute('data-lang') === current;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.fb-card'), function (c) {
      var n = c.querySelector('figcaption b'), av = c.querySelector('.av');
      if (n && av) av.textContent = n.textContent.trim().charAt(0);
    });
    document.dispatchEvent(new CustomEvent('tf:lang', { detail: current }));
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b) apply(b.getAttribute('data-lang'));
  });

  window.TF = { t: t, tServer: tServer, rs: rs, list: list, apply: apply, lang: function () { return current; } };
  apply(current);
})();
