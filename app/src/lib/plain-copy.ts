// Plain-language copy for the client-first v2 flow.
// Question order matches engine dimensions: project = D1..D5 + O1..O5 (live),
// product = G1..G5 + P1..P5 (discovery). Option index = engine level 0..3.
export type Lang = 'en' | 'fa';
export interface PlainQ { topic: string; q: string; options: { t: string; s: string }[]; exposure: string; action: string }
const o = (t: string, s: string) => ({ t, s });

export const QUESTIONS: Record<'project' | 'product', Record<Lang, PlainQ[]>> = {
  project: {
    en: [
      { topic: 'Decision-making', q: 'When a hard decision lands, who actually decides?', exposure: 'No single decision owner', action: 'Name one accountable sponsor with authority to de-scope within 48 hours, and put the escalation clock in writing.',
        options: [o('One accountable sponsor','Has budget and scope authority, decides fast.'),o('A clear sponsor, slow escalations','Cross-team dependencies take over 2 weeks to resolve.'),o('A steering committee','Consensus needed; nobody alone can kill or de-scope.'),o('Nobody, really','Sponsor absent, changed repeatedly or disengaged; blockers sit over 30 days.')] },
      { topic: 'Commitment', q: 'How committed are the people delivering this?', exposure: 'Delivery commitment is soft', action: 'Get the commitment in writing: named people, capacity and dates — or renegotiate what was promised.',
        options: [o('Committed, with consequences','Binding outcome or dedicated team capacity.'),o('Mostly committed','Planned sprints, capped time-and-materials.'),o('Best effort','Uncapped billing or “when we have time” support.'),o('Not really committed','Vendor incentives or internal teams pull the other way.')] },
      { topic: 'Scope', q: 'How well is the scope held?', exposure: 'Scope baseline is soft', action: 'Freeze today’s baseline in writing; every later change needs a named approver and a stated cost.',
        options: [o('Held firmly','Written baseline, formal change control.'),o('Mostly held','Managed backlog, minor creep.'),o('Creeping','Unpriced additions via side channels; baseline outdated.'),o('Out of control','Everything is priority 1; requirements change weekly.')] },
      { topic: 'Budget buffer', q: 'If something goes wrong, is there money set aside?', exposure: 'No protected contingency', action: 'Ring-fence a reserve now and agree who may spend it, before it gets spent for you.',
        options: [o('Yes, protected','Reserve of 15–20% with explicit release rules.'),o('Some','A modest reserve, around 10–14%.'),o('Almost gone','Under 5%, consumed early; any new risk overruns budget.'),o('None','Budget assumed everything goes right.')] },
      { topic: 'Technical ground', q: 'How solid is the technical ground under this?', exposure: 'Legacy drag is unmapped', action: 'List the unknown dependencies this week and price the riskiest one before committing to dates.',
        options: [o('Solid and modern','Decoupled interfaces, isolated test environments from day 1.'),o('Known and manageable','Older system, but understood and documented.'),o('Partly unknown','Undocumented dependencies surface as surprises.'),o('A tangle','Core system customised; one deployment breaks downstream apps.')] },
      { topic: 'Schedule', q: 'How is the schedule holding up?', exposure: 'Schedule is drifting', action: 'Re-plan from today with the critical path named, and cut scope to fit the date — not the other way round.',
        options: [o('On schedule','Milestones land; SPI 0.95 or better.'),o('Small slips','Under about 10% late, recoverable.'),o('Slipping badly','Critical path 10–25% behind; SPI 0.75–0.89.'),o('Runaway','Over 25% behind; SPI under 0.75, repeated re-planning.')] },
      { topic: 'Spend', q: 'How is the money holding up?', exposure: 'Spend is outrunning progress', action: 'Put earned value next to spend in one weekly page; stop work that cannot show progress for its cost.',
        options: [o('In line with progress','Spend matches verified delivery; CPI 0.95 or better.'),o('Slightly ahead','Under ~10% over; CPI 0.85–0.94, covered by reserve.'),o('Burning fast','CPI 0.75–0.84; most budget spent, under 55% verified.'),o('Out of control','CPI under 0.75; money runs out before cutover.')] },
      { topic: 'Quality', q: 'How is quality holding up?', exposure: 'Defects are eating delivery', action: 'Freeze new features for one cycle and clear the blocking defects; measure reopen rate weekly.',
        options: [o('Clean','Few defects, no blockers.'),o('Manageable','A defect backlog the team controls.'),o('Painful','Over 25% of closed defects reopen; testing blocked.'),o('Broken','Showstoppers pile up; data/security flaws make cutover impossible.')] },
      { topic: 'Team load', q: 'How is the team coping?', exposure: 'Team load is unsustainable', action: 'Cut work in progress this week and protect the two people everything depends on.',
        options: [o('Sustainable pace','Balanced load, overtime under 5%, no single point of failure.'),o('Busy but coping','Crunch periods, then recovery.'),o('Chronic firefighting','Sustained overtime; everything depends on 1–2 heroes.'),o('Burnout risk','Key people are leaving or about to.')] },
      { topic: 'Stakeholders', q: 'Do stakeholders share the same picture?', exposure: 'Stakeholders see different realities', action: 'One honest weekly status, same numbers for everyone, problems named in the room — not after it.',
        options: [o('Yes, one picture','Transparent reporting, high trust.'),o('Mostly','Occasional priority friction.'),o('Not really','Green reports, red reality.'),o('Open conflict','Blame warfare; stakeholders refuse sign-off.')] },
    ],
    fa: [
      { topic: 'تصمیم‌گیری', q: 'وقتی تصمیم سختی پیش می‌آید، واقعاً چه کسی تصمیم می‌گیرد؟', exposure: 'مسئول واحدی برای تصمیم نیست', action: 'یک اسپانسر پاسخگو با اختیار کم‌کردن محدوده ظرف ۴۸ ساعت مشخص کنید و مهلت ارجاع تصمیم‌ها را مکتوب کنید.',
        options: [o('یک اسپانسر پاسخگو','اختیار بودجه و محدوده دارد و سریع تصمیم می‌گیرد.'),o('اسپانسر مشخص، ارجاع کند','وابستگی‌های بین‌تیمی بیش از ۲ هفته طول می‌کشد.'),o('کمیتهٔ راهبری','اختیار پخش است و تصمیم‌ها معطل می‌مانند.'),o('عملاً هیچ‌کس','حرف آخر را کسی نمی‌زند؛ بن‌بست عادی است.')] },
      { topic: 'تعهد تحویل', q: 'کسانی که باید تحویل بدهند چقدر متعهدند؟', exposure: 'تعهد تحویل سست است', action: 'تعهد را مکتوب کنید: افراد مشخص، ظرفیت و تاریخ — یا قول داده‌شده را دوباره مذاکره کنید.',
        options: [o('متعهد، با پیامد','تعهد نتیجهٔ الزام‌آور یا تیم اختصاصی.'),o('عمدتاً متعهد','اسپرینت‌های برنامه‌ریزی‌شده و سقف مشخص.'),o('در حد توان','بدون سقف، یا پشتیبانی «هر وقت وقت شد».'),o('واقعاً متعهد نیستند','انگیزهٔ پیمانکار یا تیم داخلی جهت دیگری است.')] },
      { topic: 'محدوده', q: 'محدودهٔ کار چقدر خوب نگه داشته می‌شود؟', exposure: 'خط مبنای محدوده سست است', action: 'محدودهٔ امروز را مکتوب قفل کنید؛ هر تغییر بعدی تأییدکنندهٔ مشخص و هزینهٔ روشن بخواهد.',
        options: [o('محکم نگه داشته می‌شود','خط مبنای مکتوب و کنترل تغییر رسمی.'),o('عمدتاً نگه داشته می‌شود','بک‌لاگ مدیریت‌شده، خزش جزئی.'),o('در حال خزش','تغییرها غیررسمی وارد می‌شوند.'),o('از کنترل خارج','قابلیت اضافه می‌شود و هیچ‌چیز رد نمی‌شود.')] },
      { topic: 'ذخیرهٔ بودجه', q: 'اگر مشکلی پیش بیاید، پولی کنار گذاشته شده؟', exposure: 'ذخیرهٔ محافظت‌شده‌ای نیست', action: 'همین حالا ذخیره‌ای را جدا و محافظت کنید و مشخص کنید چه کسی حق خرج‌کردنش را دارد.',
        options: [o('بله، محافظت‌شده','ذخیرهٔ واقعی حدود ۱۵ تا ۲۰ درصد.'),o('کمی هست','ذخیرهٔ متوسط، حدود ۱۰ تا ۱۴ درصد.'),o('تقریباً تمام شده','کمتر از ۵ درصد مانده یا خرج شده.'),o('هیچ','بودجه فرض کرده همه‌چیز درست پیش می‌رود.')] },
      { topic: 'زمین فنی', q: 'زمین فنی زیر این کار چقدر محکم است؟', exposure: 'وابستگی‌های قدیمی نقشه ندارند', action: 'این هفته وابستگی‌های ناشناخته را فهرست کنید و پرریسک‌ترین را قبل از قول تاریخ قیمت‌گذاری کنید.',
        options: [o('محکم و مدرن','سیستم‌های جدا با رابط‌های روشن.'),o('شناخته‌شده و قابل مدیریت','سیستم قدیمی‌تر، ولی مستند و فهمیده‌شده.'),o('بخشی ناشناخته','وابستگی‌های مستندنشده غافلگیر می‌کنند.'),o('یک کلاف سردرگم','کسی نمی‌داند دست‌زدن به آن چه چیزی را خراب می‌کند.')] },
      { topic: 'زمان‌بندی', q: 'زمان‌بندی چطور پیش می‌رود؟', exposure: 'زمان‌بندی در حال لغزش است', action: 'از امروز با مسیر بحرانی مشخص دوباره برنامه بریزید و محدوده را با تاریخ هماهنگ کنید، نه برعکس.',
        options: [o('طبق برنامه','نقطه‌های عطف سر وقت می‌رسند.'),o('لغزش‌های کوچک','کمتر از حدود ۱۰ درصد عقب، قابل جبران.'),o('لغزش جدی','مسیر بحرانی ۱۰ تا ۲۵ درصد عقب است.'),o('از کنترل خارج','بیش از ۲۵ درصد عقب و هنوز در حرکت.')] },
      { topic: 'هزینه', q: 'پول چطور پیش می‌رود؟', exposure: 'هزینه از پیشرفت جلو زده', action: 'ارزش کسب‌شده و هزینه را در یک صفحهٔ هفتگی کنار هم بگذارید؛ کاری که پیشرفت متناسب با هزینه‌اش نشان نمی‌دهد متوقف شود.',
        options: [o('هماهنگ با پیشرفت','هزینه با تحویل‌شده‌ها می‌خواند.'),o('کمی جلوتر','انحراف کوچک و فهمیده‌شده.'),o('سریع می‌سوزد','هزینه آشکارا از تحویل جلو زده.'),o('از کنترل خارج','اضافه‌هزینه ماه‌به‌ماه انباشته می‌شود.')] },
      { topic: 'کیفیت', q: 'کیفیت چطور است؟', exposure: 'نقص‌ها تحویل را می‌خورند', action: 'یک چرخه قابلیت جدید را متوقف و نقص‌های مسدودکننده را رفع کنید؛ نرخ بازگشایی را هفتگی بسنجید.',
        options: [o('تمیز','نقص کم، بدون مسدودکننده.'),o('قابل مدیریت','بک‌لاگ نقصی که تیم کنترلش می‌کند.'),o('دردناک','رگرسیون و باگ بازگشایی مکرر.'),o('خراب','بیلدها شکست می‌خورند و رفع‌ها چیزهای دیگر را خراب می‌کنند.')] },
      { topic: 'بار تیم', q: 'تیم چطور دوام می‌آورد؟', exposure: 'بار تیم پایدار نیست', action: 'این هفته کار در جریان را کم کنید و از دو نفری که همه‌چیز به آن‌ها وابسته است محافظت کنید.',
        options: [o('ریتم پایدار','آدم‌ها می‌توانند نه بگویند؛ بار منطقی است.'),o('شلوغ ولی دوام می‌آورد','دوره‌های فشار، بعد بازیابی.'),o('آتش‌نشانی مزمن','همیشه فوری، تیم‌ها در سیلو.'),o('خطر فرسودگی','افراد کلیدی در حال رفتن‌اند یا نزدیکش.')] },
      { topic: 'ذی‌نفعان', q: 'ذی‌نفعان تصویر یکسانی دارند؟', exposure: 'ذی‌نفعان واقعیت‌های متفاوت می‌بینند', action: 'یک گزارش هفتگی صادقانه، اعداد یکسان برای همه، مشکلات داخل جلسه نام برده شوند نه بعدش.',
        options: [o('بله، یک تصویر','گزارش شفاف و اعتماد بالا.'),o('عمدتاً','گاهی اصطکاک اولویت.'),o('نه واقعاً','گزارش سبز، واقعیت قرمز.'),o('تعارض آشکار','ارجاع و سرزنش به‌جای تصمیم.')] },
    ],
  },
  product: {
    en: [
      { topic: 'Direction', q: 'Does everyone agree what this product is for?', exposure: 'Direction is contested', action: 'Write the one outcome this quarter on one page and get every executive to sign it — or surface the disagreement now.',
        options: [o('Yes, one outcome','Shared outcome goals; executives back discovery pivots.'),o('Mostly','Clear strategy, minor friction.'),o('Not really','Roadmap is a list of sales promises; discovery deprioritised.'),o('No','Highest-paid opinion wins.')] },
      { topic: 'Funding', q: 'How is money released to this product?', exposure: 'Funding ignores evidence', action: 'Tie the next tranche of money to one evidence milestone instead of the calendar.',
        options: [o('Against evidence','More funding when results show.'),o('Reviewed regularly','Adjusted a couple of times a year.'),o('Fixed annual budget','Money flows regardless of results.'),o('Because we already spent','Stopping feels impossible.')] },
      { topic: 'Team authority', q: 'Can the product team decide how to solve problems?', exposure: 'Team has no real authority', action: 'Give the trio one problem and real decision rights for a quarter; judge outcomes, not tickets.',
        options: [o('Yes, empowered','PM, design and tech decide together.'),o('Within guardrails','Guided autonomy.'),o('Barely','Team takes feature tickets.'),o('No','Command-and-control, micromanaged.')] },
      { topic: 'Technical health', q: 'Is technical health protected, or eaten by features?', exposure: 'Technical debt is crowding out the future', action: 'Protect a fixed slice of capacity for architecture every sprint, starting this one.',
        options: [o('Protected','About 20% of capacity reserved for architecture and refactoring.'),o('Scheduled sometimes','Quarterly health sprints.'),o('Crowded out','Feature pressure wins every time.'),o('Bankrupt','Everything is slow and fragile.')] },
      { topic: 'Compliance', q: 'When do legal, privacy and security get involved?', exposure: 'Compliance arrives too late', action: 'Bring legal/security into the next design review, not the release checklist.',
        options: [o('From the start','Privacy/security checks built into the delivery pipeline.'),o('Before release','Standard review, rarely blocking.'),o('Late','Legal/security bottlenecks at the end.'),o('Already exposed','Active privacy/platform violations; customer data at risk.')] },
      { topic: 'Customer contact', q: 'How often do you talk to real customers?', exposure: 'Too little customer contact', action: 'Book five customer conversations this week; no roadmap decision until they happen.',
        options: [o('Every week','Over 5 user sessions a week, insights shared.'),o('Every couple of weeks','Structured interviews.'),o('Occasionally','Feedback after building.'),o('Never','Echo chamber.')] },
      { topic: 'Experiments', q: 'How fast can you test an idea and change course?', exposure: 'Learning cycle is too slow', action: 'Shrink the next test until it fits in one week, even if it feels embarrassingly small.',
        options: [o('Under a week','Rapid experiments.'),o('About two weeks','Validation sprints.'),o('Many weeks','4–6 weeks to test a simple idea.'),o('Months, locked','Big build, no changing course.')] },
      { topic: 'Demand signal', q: 'How strong is the pull from customers?', exposure: 'Demand signal is weak', action: 'Find ten people with the problem and ask what they do today; polite interest is not demand.',
        options: [o('Strong pull','Customers ask for it urgently.'),o('Real pain','Confirmed problem, moderate pull.'),o('Polite interest','“Nice to have.”'),o('Apathy','Nobody seems to care.')] },
      { topic: 'Building before proof', q: 'How much do you build before an idea is proven?', exposure: 'Building ahead of proof', action: 'Replace the next build with a landing page, prototype or concierge test first.',
        options: [o('Almost nothing','Cheap smoke tests first.'),o('Light prototypes','Throwaway by design.'),o('A lot','Over-built, unvalidated.'),o('Full infrastructure','Enterprise build before evidence.')] },
      { topic: 'Team alignment', q: 'Does the team agree on the problem being solved?', exposure: 'Team disagrees on the problem', action: 'One session, one written hypothesis everyone signs; revisit it with evidence in two weeks.',
        options: [o('Yes, one hypothesis','Shared clarity.'),o('Mostly','Small debates, resolved fast.'),o('Not really','Functions disagree on the problem.'),o('No','Siloed hand-offs.')] },
    ],
    fa: [
      { topic: 'جهت‌گیری', q: 'همه توافق دارند این محصول برای چیست؟', exposure: 'جهت‌گیری مورد اختلاف است', action: 'نتیجهٔ واحد این فصل را در یک صفحه بنویسید و از همهٔ مدیران امضا بگیرید — یا اختلاف را همین حالا آشکار کنید.',
        options: [o('بله، یک نتیجه','هدف مشترک که همه می‌توانند تکرارش کنند.'),o('عمدتاً','استراتژی روشن، اصطکاک جزئی.'),o('نه واقعاً','نقشهٔ راه از درخواست قابلیت فروش می‌آید.'),o('نه','نظر پردرآمدترین فرد برنده است.')] },
      { topic: 'تأمین مالی', q: 'پول چطور به این محصول می‌رسد؟', exposure: 'تأمین مالی شواهد را نادیده می‌گیرد', action: 'قسط بعدی پول را به یک نقطهٔ عطف شواهد گره بزنید، نه به تقویم.',
        options: [o('در برابر شواهد','نتیجه نشان داده شود، پول بیشتر می‌آید.'),o('منظم بازبینی می‌شود','سالی چند بار تنظیم می‌شود.'),o('بودجهٔ سالانهٔ ثابت','پول بدون توجه به نتیجه جاری است.'),o('چون قبلاً خرج کرده‌ایم','توقف ناممکن به نظر می‌رسد.')] },
      { topic: 'اختیار تیم', q: 'تیم محصول می‌تواند تصمیم بگیرد مسئله چطور حل شود؟', exposure: 'تیم اختیار واقعی ندارد', action: 'یک مسئله و حق تصمیم واقعی برای یک فصل به تیم بدهید؛ نتیجه را بسنجید نه تیکت را.',
        options: [o('بله، توانمند','مدیر محصول، طراحی و فنی با هم تصمیم می‌گیرند.'),o('در چارچوب مشخص','خودمختاری هدایت‌شده.'),o('به‌سختی','تیم تیکت قابلیت می‌گیرد.'),o('نه','دستوری و ریزمدیریت‌شده.')] },
      { topic: 'سلامت فنی', q: 'سلامت فنی محافظت می‌شود یا قابلیت‌ها می‌خورندش؟', exposure: 'بدهی فنی آینده را می‌خورد', action: 'سهم ثابتی از ظرفیت هر اسپرینت را برای معماری کنار بگذارید، از همین اسپرینت.',
        options: [o('محافظت‌شده','حدود ۲۰ درصد ظرفیت برای معماری و بازآرایی رزرو است.'),o('گاهی برنامه‌ریزی‌شده','اسپرینت‌های سلامت فصلی.'),o('کنار زده‌شده','فشار قابلیت همیشه برنده است.'),o('ورشکسته','همه‌چیز کند و شکننده است.')] },
      { topic: 'انطباق', q: 'حقوقی، حریم خصوصی و امنیت کی وارد می‌شوند؟', exposure: 'انطباق دیر می‌رسد', action: 'حقوقی و امنیت را به بازبینی طراحی بعدی بیاورید، نه چک‌لیست انتشار.',
        options: [o('از ابتدا','در طراحی ساخته شده.'),o('قبل از انتشار','بازبینی استاندارد، به‌ندرت مسدودکننده.'),o('دیر','گلوگاه حقوقی/امنیتی در انتها.'),o('همین حالا در معرض خطر','نقض فعال حریم خصوصی/پلتفرم؛ دادهٔ مشتری در خطر است.')] },
      { topic: 'تماس با مشتری', q: 'چقدر با مشتری واقعی صحبت می‌کنید؟', exposure: 'تماس با مشتری کم است', action: 'این هفته پنج گفت‌وگوی مشتری رزرو کنید؛ تا انجام نشوند تصمیم نقشهٔ راه نگیرید.',
        options: [o('هر هفته','بیش از ۵ جلسهٔ کاربر در هفته، بینش‌ها به اشتراک گذاشته می‌شود.'),o('هر دو هفته','مصاحبه‌های ساخت‌یافته.'),o('گاهی','بازخورد بعد از ساختن.'),o('هرگز','اتاق پژواک.')] },
      { topic: 'آزمایش', q: 'چقدر سریع می‌توانید ایده‌ای را تست و مسیر را عوض کنید؟', exposure: 'چرخهٔ یادگیری کند است', action: 'تست بعدی را آن‌قدر کوچک کنید که در یک هفته جا شود، حتی اگر خجالت‌آور کوچک به نظر برسد.',
        options: [o('کمتر از یک هفته','آزمایش سریع.'),o('حدود دو هفته','اسپرینت اعتبارسنجی.'),o('هفته‌های زیاد','اعتبارسنجی و چرخش کند.'),o('ماه‌ها، قفل‌شده','ساخت بزرگ، بدون تغییر مسیر.')] },
      { topic: 'سیگنال تقاضا', q: 'کشش مشتری چقدر قوی است؟', exposure: 'سیگنال تقاضا ضعیف است', action: 'ده نفر با این مسئله پیدا کنید و بپرسید امروز چه می‌کنند؛ علاقهٔ مؤدبانه تقاضا نیست.',
        options: [o('کشش قوی','مشتری‌ها فوری می‌خواهندش.'),o('درد واقعی','مسئله تأییدشده، کشش متوسط.'),o('علاقهٔ مؤدبانه','«خوب است باشد.»'),o('بی‌تفاوتی','به نظر کسی اهمیت نمی‌دهد.')] },
      { topic: 'ساختن قبل از اثبات', q: 'قبل از اثبات ایده چقدر می‌سازید؟', exposure: 'ساختن جلوتر از اثبات', action: 'ساخت بعدی را اول با صفحهٔ فرود، نمونهٔ اولیه یا تست دستی جایگزین کنید.',
        options: [o('تقریباً هیچ','اول تست ارزان.'),o('نمونهٔ سبک','از ابتدا دورانداختنی.'),o('زیاد','بیش‌ساخته و اعتبارسنجی‌نشده.'),o('زیرساخت کامل','ساخت سازمانی قبل از شواهد.')] },
      { topic: 'هم‌جهتی تیم', q: 'تیم روی مسئله‌ای که حل می‌شود توافق دارد؟', exposure: 'تیم روی مسئله اختلاف دارد', action: 'یک جلسه، یک فرضیهٔ مکتوب با امضای همه؛ دو هفته بعد با شواهد بازبینی‌اش کنید.',
        options: [o('بله، یک فرضیه','وضوح مشترک.'),o('عمدتاً','بحث‌های کوچک، حل سریع.'),o('نه واقعاً','واحدها روی مسئله اختلاف دارند.'),o('نه','تحویل‌های سیلویی.')] },
    ],
  },
};

export const VERDICTS: Record<Lang, Record<string, { name: string; line: string }>> = {
  en: {
    Q1: { name: 'In trouble on both fronts', line: 'Governance and delivery are reinforcing each other’s problems. Stabilise decisions first, then delivery.' },
    Q2: { name: 'Fragile governance', line: 'Delivery is carrying risks that governance should be absorbing. The team may cope — until it cannot.' },
    Q3: { name: 'In good shape', line: 'Decisions and delivery are both under control. Protect what is working and watch the weakest points below.' },
    Q4: { name: 'Delivery under strain', line: 'The structure above the work looks sound; the work itself is where risk is building.' },
  },
  fa: {
    Q1: { name: 'در هر دو جبهه در دردسر', line: 'حاکمیت و تحویل مشکلات هم را تقویت می‌کنند. اول تصمیم‌گیری را پایدار کنید، بعد تحویل را.' },
    Q2: { name: 'حاکمیت شکننده', line: 'تحویل ریسک‌هایی را حمل می‌کند که حاکمیت باید جذب می‌کرد. تیم شاید دوام بیاورد — تا وقتی نیاورد.' },
    Q3: { name: 'در وضعیت خوب', line: 'تصمیم‌گیری و تحویل هر دو تحت کنترل‌اند. از آنچه کار می‌کند محافظت کنید و ضعیف‌ترین نقاط زیر را بپایید.' },
    Q4: { name: 'تحویل تحت فشار', line: 'ساختار بالای کار سالم به نظر می‌رسد؛ ریسک داخل خود کار در حال انباشته‌شدن است.' },
  },
};

export const UI: Record<Lang, Record<string, string>> = {
  en: {
    eyebrow: 'Free project health check', h1: 'Where is your project really stuck?',
    lede: 'Answer 10 plain questions about how your project is governed and delivered. You get a risk map, your three biggest exposure points, and the first moves to make this week.',
    f1: 'questions', f2: 'no sign-up', f3: 'result, no email gate', instant: 'Instant',
    start: 'Start the check →', who: 'For project sponsors, programme managers and delivery leads. Your answers stay in your browser.',
    author: 'Built by Ali Maleki, data project manager in Brno — based on his DGRF framework, published in',
    question: 'Question', of: 'of', about: 'About your initiative', whatWorking: 'What are you working on?',
    wording: 'This only changes the wording of the questions.', aProject: 'A project',
    aProjectS: 'Fixed scope, a deadline, vendors or internal teams delivering it.', aProduct: 'A product',
    aProductS: 'An ongoing product looking for fit, growth or scale.', back: '← Back',
    closest: 'Pick the closest match to today — not to the org chart.', yourResult: 'Your result',
    govRisk: 'Governance risk / 100', delRisk: 'Delivery risk / 100', lowerBetter: 'Lower is better. Under 35 is healthy, 35–50 needs watching, over 50 needs action.',
    top3: 'Your three biggest exposures', download: 'Download this result (.md)', copy: 'Copy summary',
    copied: 'Copied.', aiBtn: 'Generate a deeper brief (AI)', aiLoading: 'Generating…',
    aiNote: 'Generated from your scores and answers only. Treat it as a second opinion, not a verdict.',
    aiFail: 'The brief could not be generated. Your result above stands on its own.',
    leadH: 'Want a second pair of eyes on this?',
    leadP: 'Send me your result and I will reply personally with what I would do first — no pitch deck, no obligation.',
    name: 'Your name', email: 'Work email', company: 'Company', send: 'Send my result to Ali', sending: 'Sending…',
    leadOk: 'Received. Ali will reply personally to your email.', leadFail: 'That did not go through. Please email ali.maleki100@gmail.com directly.',
    privacyLine: 'Used only to reply to you. No newsletter, no sharing.', privacy: 'Privacy',
    again: '← Start again', footer: 'DeliveryPulse · Ali Maleki, Brno · Framework: DGRF, published in PM World Journal, Dec 2026',
  },
  fa: {
    eyebrow: 'بررسی رایگان سلامت پروژه', h1: 'پروژه‌تان واقعاً کجا گیر کرده؟',
    lede: 'به ۱۰ سؤال ساده دربارهٔ نحوهٔ حاکمیت و تحویل پروژه‌تان جواب بدهید. نقشهٔ ریسک، سه نقطهٔ آسیب اصلی و اولین قدم‌های این هفته را می‌گیرید.',
    f1: 'سؤال', f2: 'بدون ثبت‌نام', f3: 'نتیجه، بدون گیت ایمیل', instant: 'فوری',
    start: 'شروع بررسی ←', who: 'برای اسپانسرها، مدیران برنامه و سرپرستان تحویل. جواب‌هایتان در مرورگرتان می‌ماند.',
    author: 'ساختهٔ علی ملکی، مدیر پروژهٔ داده در برنو — بر پایهٔ چارچوب DGRF او، منتشرشده در',
    question: 'سؤال', of: 'از', about: 'دربارهٔ کارتان', whatWorking: 'روی چه کار می‌کنید؟',
    wording: 'این فقط لحن سؤال‌ها را عوض می‌کند.', aProject: 'یک پروژه',
    aProjectS: 'محدودهٔ ثابت، مهلت مشخص، پیمانکار یا تیم داخلی در حال تحویل.', aProduct: 'یک محصول',
    aProductS: 'محصولی در جریان، دنبال تناسب، رشد یا مقیاس.', back: 'بازگشت →',
    closest: 'نزدیک‌ترین گزینه به امروز را انتخاب کنید — نه به چارت سازمانی.', yourResult: 'نتیجهٔ شما',
    govRisk: 'ریسک حاکمیت / ۱۰۰', delRisk: 'ریسک تحویل / ۱۰۰', lowerBetter: 'کمتر بهتر است. زیر ۳۵ سالم، ۳۵ تا ۵۰ نیازمند مراقبت، بالای ۵۰ نیازمند اقدام.',
    top3: 'سه نقطهٔ آسیب اصلی شما', download: 'دانلود نتیجه (.md)', copy: 'کپی خلاصه',
    copied: 'کپی شد.', aiBtn: 'تولید بریف عمیق‌تر (هوش مصنوعی)', aiLoading: 'در حال تولید…',
    aiNote: 'فقط از امتیازها و جواب‌های شما تولید شده. نظر دوم بدانیدش، نه حکم نهایی.',
    aiFail: 'بریف تولید نشد. نتیجهٔ بالا به‌تنهایی معتبر است.',
    leadH: 'می‌خواهید یک جفت چشم دوم هم ببیندش؟',
    leadP: 'نتیجه‌تان را برایم بفرستید؛ شخصاً جواب می‌دهم که اول چه می‌کردم — بدون ارائهٔ فروش، بدون تعهد.',
    name: 'نام شما', email: 'ایمیل کاری', company: 'شرکت', send: 'ارسال نتیجه به علی', sending: 'در حال ارسال…',
    leadOk: 'رسید. علی شخصاً به ایمیلتان جواب می‌دهد.', leadFail: 'ارسال نشد. لطفاً مستقیم به ali.maleki100@gmail.com ایمیل بزنید.',
    privacyLine: 'فقط برای جواب‌دادن به شما استفاده می‌شود. بدون خبرنامه، بدون اشتراک‌گذاری.', privacy: 'حریم خصوصی',
    again: 'شروع دوباره →', footer: 'DeliveryPulse · علی ملکی، برنو · چارچوب DGRF، منتشرشده در PM World Journal، دسامبر ۲۰۲۶',
  },
};

// ---- Phase question + phase-specific delivery questions (added v2.1) ----
// Governance questions (first 5) are shared across phases in the engine;
// delivery questions (last 5) swap by phase. Keys are exact engine phase ids:
// project: 'preflight' | 'live'; product: 'discovery' | 'pmf' | 'scale'.
export const PHASE_COPY: Record<'project' | 'product', Record<Lang, { q: string; options: { key: string; t: string; s: string }[] }>> = {
  project: {
    en: { q: 'Where are you in the project?', options: [
      { key: 'preflight', t: 'Just starting', s: 'Business case, estimates, choosing vendors — delivery has not begun.' },
      { key: 'live', t: 'Already running', s: 'Delivery is under way; schedule, spend and quality are live questions.' } ] },
    fa: { q: 'در چه مرحله‌ای از پروژه‌اید؟', options: [
      { key: 'preflight', t: 'تازه شروع می‌کنیم', s: 'کیس کسب‌وکار، برآورد و انتخاب پیمانکار — تحویل هنوز شروع نشده.' },
      { key: 'live', t: 'وسط پروژه‌ایم', s: 'تحویل در جریان است؛ زمان، هزینه و کیفیت مسائل زنده‌اند.' } ] },
  },
  product: {
    en: { q: 'Where is the product?', options: [
      { key: 'discovery', t: 'Still finding fit', s: 'Discovery: is this a real problem worth solving?' },
      { key: 'pmf', t: 'Validating product-market fit', s: 'Users exist; retention and habit decide.' },
      { key: 'scale', t: 'Scaling / growth', s: 'Fit is proven; economics and capacity decide.' } ] },
    fa: { q: 'محصول در چه مرحله‌ای است؟', options: [
      { key: 'discovery', t: 'هنوز دنبال تناسب', s: 'کشف: آیا این مسئلهٔ واقعی و ارزشمند است؟' },
      { key: 'pmf', t: 'اعتبارسنجی تناسب محصول-بازار', s: 'کاربر هست؛ ماندگاری و عادت تعیین‌کننده است.' },
      { key: 'scale', t: 'مقیاس و رشد', s: 'تناسب ثابت شده؛ اقتصاد و ظرفیت تعیین‌کننده است.' } ] },
  },
};

export const CHART_COPY: Record<Lang, Record<string, string>> = {
  en: { matrix: 'Where you sit', radar: 'Risk by area', govAxis: 'Governance risk →', delAxis: 'Delivery risk →', you: 'You' },
  fa: { matrix: 'جای شما کجاست', radar: 'ریسک به تفکیک حوزه', govAxis: 'ریسک حاکمیت ←', delAxis: 'ریسک تحویل ←', you: 'شما' },
};

const PREFLIGHT_DEL: Record<Lang, PlainQ[]> = {
  en: [
    { topic: 'Schedule realism', q: 'How realistic is the planned schedule?', exposure: 'Schedule was set top-down', action: 'Re-estimate bottom-up with the people who will do the work, and name the critical path before locking the date.',
      options: [o('Built bottom-up','Estimates from delivery leads, dependencies checked.'),o('Slightly compressed','Tight, under ~10% optimism.'),o('Date imposed from above','Deadline set before anyone sized the work.'),o('Fantasy date','Approvals alone take longer than the whole plan.')] },
    { topic: 'Cost estimate', q: 'How solid is the cost estimate?', exposure: 'Estimate has hidden gaps', action: 'Cost the integration, data migration and licences explicitly this week; list what is not in the number.',
      options: [o('Fully costed','Build, licences and running costs included.'),o('Mostly costed','Core build priced, minor gaps.'),o('Gaps underneath','Integration or migration under-scoped.'),o('A guess','Order-of-magnitude number treated as a budget.')] },
    { topic: 'Test readiness', q: 'Will you be able to test properly?', exposure: 'No proper test environment', action: 'Reserve a dedicated staging environment and test data now, before build pressure eats the calendar.',
      options: [o('Ready','Dedicated staging and test data exist.'),o('Scheduled','Environment provisioning is planned.'),o('Shared and contested','Teams queue for the same environment.'),o('None','No non-production environment at all.')] },
    { topic: 'Team readiness', q: 'Is the team actually in place?', exposure: 'Core team is not staffed', action: 'Name the core leads and their real allocation in writing; a fractional team needs a fractional promise.',
      options: [o('Dedicated team','Cross-functional squad assigned.'),o('Leads in place','Core leads onboard, minor hiring left.'),o('Borrowed people','Fractional, matrixed allocation.'),o('Not staffed','Key expertise missing entirely.')] },
    { topic: 'Stakeholder alignment', q: 'Do business and IT agree on this?', exposure: 'Business and IT are not aligned', action: 'Get business and IT sign-off on the same one page — scope, date, cost — before contracts are signed.',
      options: [o('Signed off together','Business and IT aligned in writing.'),o('Leaders aligned','End users not yet involved.'),o('Friction','Business and IT pull different ways.'),o('Resistance','The business actively does not want this.')] },
  ],
  fa: [
    { topic: 'واقع‌بینی زمان‌بندی', q: 'زمان‌بندی برنامه‌ریزی‌شده چقدر واقع‌بینانه است؟', exposure: 'زمان‌بندی از بالا تحمیل شده', action: 'با کسانی که کار را انجام می‌دهند از پایین برآورد کنید و قبل از قفل‌کردن تاریخ، مسیر بحرانی را مشخص کنید.',
      options: [o('از پایین ساخته شده','برآورد سرپرستان تحویل، وابستگی‌ها بررسی‌شده.'),o('کمی فشرده','تنگ، با کمتر از حدود ۱۰ درصد خوش‌بینی.'),o('تاریخ از بالا تحمیل شده','مهلت قبل از اندازه‌گیری کار تعیین شده.'),o('تاریخ خیالی','فقط تأییدیه‌ها از کل برنامه طولانی‌ترند.')] },
    { topic: 'برآورد هزینه', q: 'برآورد هزینه چقدر محکم است؟', exposure: 'برآورد شکاف پنهان دارد', action: 'این هفته یکپارچه‌سازی، مهاجرت داده و لایسنس‌ها را صریح قیمت‌گذاری کنید؛ بنویسید چه چیزهایی در عدد نیست.',
      options: [o('کامل قیمت‌گذاری‌شده','ساخت، لایسنس و هزینهٔ اجرا داخلش است.'),o('عمدتاً قیمت‌گذاری‌شده','ساخت اصلی قیمت دارد، شکاف جزئی.'),o('شکاف زیرین','یکپارچه‌سازی یا مهاجرت کم‌برآورد شده.'),o('یک حدس','عدد سرانگشتی که بودجه حساب شده.')] },
    { topic: 'آمادگی تست', q: 'می‌توانید درست تست کنید؟', exposure: 'محیط تست درست نیست', action: 'همین حالا محیط استیجینگ اختصاصی و دادهٔ تست رزرو کنید، قبل از اینکه فشار ساخت تقویم را بخورد.',
      options: [o('آماده','استیجینگ اختصاصی و دادهٔ تست هست.'),o('برنامه‌ریزی‌شده','آماده‌سازی محیط در برنامه است.'),o('مشترک و پررقابت','تیم‌ها برای یک محیط صف می‌کشند.'),o('هیچ','اصلاً محیط غیرتولیدی نیست.')] },
    { topic: 'آمادگی تیم', q: 'تیم واقعاً سر جایش است؟', exposure: 'تیم اصلی چیده نشده', action: 'سرپرستان اصلی و تخصیص واقعی‌شان را مکتوب کنید؛ تیم نصفه، قول نصفه می‌خواهد.',
      options: [o('تیم اختصاصی','تیم بین‌وظیفه‌ای تخصیص یافته.'),o('سرپرستان سر جا','سرپرستان اصلی آمده‌اند، استخدام جزئی مانده.'),o('آدم‌های قرضی','تخصیص نصفه و ماتریسی.'),o('چیده نشده','تخصص کلیدی اصلاً نیست.')] },
    { topic: 'هم‌جهتی ذی‌نفعان', q: 'کسب‌وکار و IT روی این توافق دارند؟', exposure: 'کسب‌وکار و IT هم‌جهت نیستند', action: 'قبل از امضای قرارداد، تأیید کسب‌وکار و IT را روی یک صفحهٔ واحد بگیرید — محدوده، تاریخ، هزینه.',
      options: [o('با هم تأیید کرده‌اند','کسب‌وکار و IT مکتوب هم‌جهت‌اند.'),o('رهبران هم‌جهت','کاربران نهایی هنوز درگیر نشده‌اند.'),o('اصطکاک','کسب‌وکار و IT جهت‌های متفاوت می‌کشند.'),o('مقاومت','کسب‌وکار فعالانه این را نمی‌خواهد.')] },
  ],
};

const PMF_DEL: Record<Lang, PlainQ[]> = {
  en: [
    { topic: 'Retention', q: 'Do users come back?', exposure: 'Users do not stay', action: 'Plot the retention curve by cohort this week; fix the week where it falls off a cliff before buying more users.',
      options: [o('Yes, curve flattens','A loyal core keeps returning.'),o('Stable','Retention around benchmark.'),o('Leaky bucket','Each cohort fades steadily.'),o('Cliff','Almost nobody returns.')] },
    { topic: 'Activation', q: 'Do new users reach value quickly?', exposure: 'Activation funnel leaks', action: 'Watch five new users onboard; remove the first step where they stall.',
      options: [o('Fast','Over 60% activate and reach value quickly.'),o('Healthy','Self-serve onboarding works.'),o('Steep drop-offs','Many quit during onboarding.'),o('Broken','Under ~15% ever activate.')] },
    { topic: 'Habit', q: 'Is this becoming a habit for users?', exposure: 'No habit forming', action: 'Find the users who return weekly and learn what job brings them back; build for that job only.',
      options: [o('Indispensable','Daily or weekly habit.'),o('Regular utility','Consistent recurring use.'),o('Shelfware tendency','Bought, rarely opened.'),o('Ghost product','Almost no real use.')] },
    { topic: 'Feature focus', q: 'Do users use the core, or is it feature sprawl?', exposure: 'Feature sprawl', action: 'List features by actual usage; freeze the bottom half and deepen the core path.',
      options: [o('Focused core','Adoption centred on core value.'),o('Balanced','Healthy spread of use.'),o('Cluttered','One-off customisations pile up.'),o('Sprawl','Most features unused.')] },
    { topic: 'Advocacy', q: 'Would users recommend this?', exposure: 'Users would not advocate', action: 'Interview five unhappy users before adding anything new; fix the top complaint first.',
      options: [o('They already do','Organic word of mouth.'),o('Satisfied','Good CSAT, low support load.'),o('Frustrated','Chronic usability and bug tickets.'),o('Hostile','Users actively warn others off.')] },
  ],
  fa: [
    { topic: 'ماندگاری', q: 'کاربران برمی‌گردند؟', exposure: 'کاربران نمی‌مانند', action: 'این هفته منحنی ماندگاری را به تفکیک گروه رسم کنید؛ هفته‌ای که سقوط می‌کند را قبل از خرید کاربر بیشتر اصلاح کنید.',
      options: [o('بله، منحنی صاف می‌شود','هستهٔ وفاداری مدام برمی‌گردد.'),o('پایدار','ماندگاری در حد معیار.'),o('سطل سوراخ','هر گروه پیوسته محو می‌شود.'),o('پرتگاه','تقریباً کسی برنمی‌گردد.')] },
    { topic: 'فعال‌سازی', q: 'کاربر جدید سریع به ارزش می‌رسد؟', exposure: 'قیف فعال‌سازی نشتی دارد', action: 'پنج کاربر جدید را هنگام شروع تماشا کنید؛ اولین گامی که گیر می‌کنند را حذف کنید.',
      options: [o('سریع','بیشترشان فعال می‌شوند و به ارزش می‌رسند.'),o('سالم','شروع خودخدمت کار می‌کند.'),o('ریزش تند','خیلی‌ها وسط شروع رها می‌کنند.'),o('خراب','کمتر از حدود ۱۵ درصد فعال می‌شوند.')] },
    { topic: 'عادت', q: 'این دارد برای کاربران عادت می‌شود؟', exposure: 'عادتی شکل نمی‌گیرد', action: 'کاربرانی که هفتگی برمی‌گردند را پیدا کنید و بفهمید چه کاری برشان می‌گرداند؛ فقط برای همان بسازید.',
      options: [o('حذف‌نشدنی','عادت روزانه یا هفتگی.'),o('کاربرد منظم','استفادهٔ تکرارشوندهٔ پایدار.'),o('گرایش به قفسه','خریده شده، به‌ندرت باز می‌شود.'),o('محصول شبح','تقریباً هیچ استفادهٔ واقعی نیست.')] },
    { topic: 'تمرکز قابلیت', q: 'کاربران هسته را استفاده می‌کنند یا قابلیت‌ها پخش شده‌اند؟', exposure: 'پخش‌شدگی قابلیت', action: 'قابلیت‌ها را بر اساس استفادهٔ واقعی فهرست کنید؛ نیمهٔ پایین را متوقف و مسیر هسته را عمیق کنید.',
      options: [o('هستهٔ متمرکز','پذیرش حول ارزش اصلی است.'),o('متعادل','پخش سالم استفاده.'),o('شلوغ','سفارشی‌سازی‌های موردی انباشته می‌شود.'),o('پخش‌شده','بیشتر قابلیت‌ها بی‌استفاده‌اند.')] },
    { topic: 'هواداری', q: 'کاربران این را توصیه می‌کنند؟', exposure: 'کاربران هوادار نیستند', action: 'قبل از افزودن هر چیز جدید با پنج کاربر ناراضی مصاحبه کنید؛ اول شکایت اصلی را رفع کنید.',
      options: [o('همین حالا می‌کنند','تبلیغ دهان‌به‌دهان ارگانیک.'),o('راضی','رضایت خوب، بار پشتیبانی کم.'),o('ناامید','تیکت مزمن کاربردپذیری و باگ.'),o('خصمانه','کاربران فعالانه دیگران را منصرف می‌کنند.')] },
  ],
};

const SCALE_DEL: Record<Lang, PlainQ[]> = {
  en: [
    { topic: 'Unit economics', q: 'Does each customer make money?', exposure: 'Unit economics do not work', action: 'Put LTV and CAC on one page by segment; stop acquiring the segment that loses money.',
      options: [o('Strongly profitable','Lifetime value over 3.5× acquisition cost.'),o('Sustainable','Lifetime value 2.5–3× acquisition cost.'),o('Margin squeezed','Lifetime value under 1.5× acquisition cost.'),o('Losing money','Each customer costs more than they return.')] },
    { topic: 'Release cycle', q: 'How fast do changes reach users?', exposure: 'Release cycle is a bottleneck', action: 'Find the longest queue between “done” and “live” and cut it in half this quarter.',
      options: [o('Continuous','Changes ship in days.'),o('Predictable','Regular two-week releases.'),o('Slow','Months between releases.'),o('Stuck','Over six months; feature factory stalemate.')] },
    { topic: 'Visibility', q: 'Can you see what users and revenue are doing?', exposure: 'Flying blind on data', action: 'Instrument the revenue funnel end to end before the next growth push.',
      options: [o('Full visibility','Revenue and funnel telemetry end to end.'),o('Standard','Funnel and operational logs in place.'),o('Blind spots','Key steps unmeasured.'),o('Blind','Nobody can say what is happening.')] },
    { topic: 'Scalability', q: 'Does the platform hold under growth?', exposure: 'Platform will not scale', action: 'Load-test the next 3× growth step and fix the first thing that breaks.',
      options: [o('Elastic','Auto-scales, very high uptime.'),o('Manageable','Capacity planned, occasional strain.'),o('Frequent outages','Firefighting under load.'),o('Collapsing','Architecture fails as usage grows.')] },
    { topic: 'Team flow', q: 'Do teams move without blocking each other?', exposure: 'Teams block each other', action: 'Map the top three cross-team dependencies and give one team end-to-end ownership of each.',
      options: [o('Autonomous squads','Stream-aligned, few hand-offs.'),o('Coordinated','Dependencies managed, some waiting.'),o('Fragmented','Focus split across accounts and projects.'),o('Paralysed','Attrition and organisational gridlock.')] },
  ],
  fa: [
    { topic: 'اقتصاد واحد', q: 'هر مشتری سود می‌سازد؟', exposure: 'اقتصاد واحد کار نمی‌کند', action: 'ارزش عمر مشتری و هزینهٔ جذب را به تفکیک بخش در یک صفحه بگذارید؛ جذب بخشی که ضرر می‌دهد را متوقف کنید.',
      options: [o('به‌شدت سودده','ارزش عمر خیلی بالاتر از هزینهٔ جذب.'),o('پایدار','حاشیهٔ سالم به ازای هر مشتری.'),o('حاشیه فشرده','هزینهٔ جذب ارزش را می‌خورد.'),o('ضررده','هر مشتری بیشتر از برگشتی‌اش هزینه دارد.')] },
    { topic: 'چرخهٔ انتشار', q: 'تغییرها چقدر سریع به کاربر می‌رسند؟', exposure: 'چرخهٔ انتشار گلوگاه است', action: 'طولانی‌ترین صف بین «تمام شد» و «زنده شد» را پیدا کنید و این فصل نصفش کنید.',
      options: [o('مداوم','تغییرها در چند روز منتشر می‌شوند.'),o('قابل پیش‌بینی','انتشار منظم دوهفته‌ای.'),o('کند','ماه‌ها بین انتشارها.'),o('گیرکرده','بیش از شش ماه؛ بن‌بست کارخانهٔ قابلیت.')] },
    { topic: 'دیدپذیری', q: 'می‌بینید کاربران و درآمد چه می‌کنند؟', exposure: 'پرواز کور در داده', action: 'قبل از فشار رشد بعدی، قیف درآمد را سرتاسر ابزارگذاری کنید.',
      options: [o('دید کامل','سنجش درآمد و قیف سرتاسری.'),o('استاندارد','لاگ قیف و عملیات سر جاست.'),o('نقاط کور','گام‌های کلیدی سنجیده نمی‌شوند.'),o('کور','کسی نمی‌تواند بگوید چه خبر است.')] },
    { topic: 'مقیاس‌پذیری', q: 'پلتفرم زیر رشد دوام می‌آورد؟', exposure: 'پلتفرم مقیاس نمی‌گیرد', action: 'گام رشد ۳ برابری بعدی را تست بار کنید و اولین چیزی که می‌شکند را اصلاح کنید.',
      options: [o('کشسان','مقیاس خودکار، آپتایم خیلی بالا.'),o('قابل مدیریت','ظرفیت برنامه‌ریزی‌شده، فشار گاه‌به‌گاه.'),o('قطعی مکرر','آتش‌نشانی زیر بار.'),o('در حال فروپاشی','معماری با رشد استفاده شکست می‌خورد.')] },
    { topic: 'جریان تیم', q: 'تیم‌ها بدون مسدودکردن هم حرکت می‌کنند؟', exposure: 'تیم‌ها هم را مسدود می‌کنند', action: 'سه وابستگی اصلی بین‌تیمی را نقشه کنید و مالکیت سرتاسری هر کدام را به یک تیم بدهید.',
      options: [o('تیم‌های خودمختار','هم‌جهت با جریان، تحویل کم.'),o('هماهنگ','وابستگی مدیریت‌شده، کمی انتظار.'),o('تکه‌تکه','تمرکز بین حساب‌ها و پروژه‌ها پخش است.'),o('فلج','ریزش نیرو و بن‌بست سازمانی.')] },
  ],
};

const govOf = (mode: 'project' | 'product', lang: Lang) => QUESTIONS[mode][lang].slice(0, 5);
export const QUESTIONS_BY_PHASE: Record<'project' | 'product', Record<string, Record<Lang, PlainQ[]>>> = {
  project: {
    preflight: { en: [...govOf('project', 'en'), ...PREFLIGHT_DEL.en], fa: [...govOf('project', 'fa'), ...PREFLIGHT_DEL.fa] },
    live: QUESTIONS.project,
  },
  product: {
    discovery: QUESTIONS.product,
    pmf: { en: [...govOf('product', 'en'), ...PMF_DEL.en], fa: [...govOf('product', 'fa'), ...PMF_DEL.fa] },
    scale: { en: [...govOf('product', 'en'), ...SCALE_DEL.en], fa: [...govOf('product', 'fa'), ...SCALE_DEL.fa] },
  },
};
