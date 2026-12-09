(function () {
  const translations = {
    en: {
      "better_days": "Better Days", "find_your_light": "Find your light",
      "explore": "Explore", "our_mission": "Our mission", "pricing": "Pricing", "get_started": "Get started", "home": "Home",
      "daily_journal": "Daily journal", "stress_calm": "Stress & calm", "positive_habits": "Positive habits", "mood_checkin": "Mood check-in", "harder_plan": "A plan for harder days", "journal": "Journal", "calm": "Calm tools", "mood": "Mood check-in", "back_to_top": "Back to top", "copyright": "© 2026 Better Days. Be gentle with yourself.",
      "404_title": "We can’t find that page.", "404_description": "The link may be out of date, or the page may have moved. You can head back to a quieter place.", "404_home": "Go to Better Days",
      "language_title": "Choose your language", "language_description": "Select the language you would like to use.", "language_english": "English", "language_mongolian": "Монгол", "language_continue": "Continue",
      "title_404": "Page not found | Better Days", "title_features": "Explore | Better Days", "title_about": "Our mission | Better Days", "title_pricing": "Pricing | Better Days", "title_journal": "Your journal | Better Days", "title_calm": "Calm tools | Better Days", "title_mood": "Mood check-in | Better Days", "title_habits": "Gentle habits | Better Days", "title_plan": "My personal plan | Better Days"
    },
    mn: {
      "better_days": "Сайн Өдрүүд", "find_your_light": "Өөрийн гэрлийг ол",
      "explore": "Санал", "our_mission": "Бидний зорилго", "pricing": "Үнийн санал", "get_started": "Эхлэх", "home": "Нүүр",
      "daily_journal": "Өдөр тутмын тэмдэглэл", "stress_calm": "Стресс & тайван байдал", "positive_habits": "Эерэг зуршил", "mood_checkin": "Сэтгэлийн байдал", "harder_plan": "Хэцүү өдрүүдийн төлөвлөгөө", "journal": "Тэмдэглэл", "calm": "Тайванжуулах хэрэгсэл", "mood": "Сэтгэлийн байдал", "back_to_top": "Дээш буцах", "copyright": "© 2026 Сайн Өдрүүд. Өөртөө эелдэг байгаарай.",
      "404_title": "Бид энэ хуудас олж чадсангүй.", "404_description": "Холбоос хуучирсан эсвэл хуудас өөр газар шилжсэн байж магадгүй. Илүү тайван нэг хуудас руу буцаж болно.", "404_home": "Сайн Өдрүүд рүү очих",
      "language_title": "Хэлийг сонгоно уу", "language_description": "Ашиглах хэлийг сонгоно уу.", "language_english": "English", "language_mongolian": "Монгол", "language_continue": "Үргэлжлүүлэх",
      "title_404": "Хуудас олдсонгүй | Сайн Өдрүүд", "title_features": "Санал | Сайн Өдрүүд", "title_about": "Бидний зорилго | Сайн Өдрүүд", "title_pricing": "Үнийн санал | Сайн Өдрүүд", "title_journal": "Таны тэмдэглэл | Сайн Өдрүүд", "title_calm": "Тайванжуулах хэрэгсэл | Сайн Өдрүүд", "title_mood": "Сэтгэлийн байдал | Сайн Өдрүүд", "title_habits": "Эелдэг зуршил | Сайн Өдрүүд", "title_plan": "Миний хувийн төлөвлөгөө | Сайн Өдрүүд", "title_index": "Сайн Өдрүүд — Өөрийн гэрлийг ол"
    }
  };

  const mongolianText = {
    "A toolkit for your everyday": "Өдөр тутмын хэрэгслүүд",
    "Find what feels good for you.": "Танд тохирохыг олж сонгоно уу.",
    "Choose a small practice for the moment you’re in. You can come back, change your mind, or simply take a breath.": "Одоо байгаа агшинд тохирох жижиг дадлыг сонгоно уу. Буцаад ирж, өөрчлөх эсвэл зүгээр амьсгаа авч болно.",
    "Daily journal": "Өдөр тутмын тэмдэглэл",
    "Use a gentle prompt to put your thoughts somewhere outside your head. Entries stay in this browser.": "Бодлоо толгойноос гадагшаа гаргах эелдэг асуулт хэрэглэнэ. Бичлэгүүд энэ хөтөч дээр хадгалагдана.",
    "Open your journal →": "Тэмдэглэлээ нээх →",
    "Stress & calm": "Стресс & тайван байдал",
    "Try paced breathing, a grounding exercise, or a few practical ways to pause when things feel full.": "Хэмнэлтэй амьсгал, газар дээр төвлөрөх дасгал эсвэл юмуу түр зогсоох практик аргуудыг туршина уу.",
    "Find a little calm →": "Жижигхэн тайвшрал олж авах →",
    "Positive habits": "Эерэг зуршил",
    "Pick small, kind-to-yourself routines and mark the ones you tried today—no streaks or pressure.": "Өөртөө эелдэг жижиг дадал сонгоод өнөөдөр туршсан зүйлээ тэмдэглэнэ—цацраа хадгалж, шахалтгүй.",
    "Build a gentle rhythm →": "Эелдэг хэмээ байгуулж эхлэх →",
    "Mood check-in": "Сэтгэлийн байдал",
    "Name what’s here, notice what might help, and see your recent check-in on this device.": "Одоо юу байгааг нэрлээд, юу тус болмоор байгааг ажиглаад сүүлийн шалгалтуудыг энэ төхөөрөмж дээр харна уу.",
    "Name what’s here, notice what might help, and see your recent check-ins on this device.": "Одоо юу байгааг нэрлээд, юу тус болмоор байгааг ажиглаад сүүлийн шалгалтуудыг энэ төхөөрөмж дээр харна уу.",
    "Check in with yourself →": "Өөртэйгээ холбоо барих →",
    "A plan for harder days": "Хэцүү өдрүүдийн төлөвлөгөө",
    "Gather a few things that help, people you can reach, and one next step in a personal plan.": "Тус болох зүйлс, холбогдох хүмүүстэйгээ болон дараагийн нэг алхмыг хувийн төлөвлөгөөнд цуглуулна.",
    "Make your plan →": "Өөрийн төлөвлөгөөгөө гаргах →",
    "Our approach": "Бидний арга",
    "Learn why Better Days is built around compassion, small steps, and meeting yourself where you are.": "Сайн Өдрүүд яагаад энэрэл, жижиг алхмууд болон өөрийгөө өнөөгийн байрлалаар нь хүлээн авахыг гол болгон бүтээгдсэнийг мэдэж авна.",
    "Read our mission →": "Бидний зорилгыг унших →",
    "Free to begin": "Эхлэхэд үнэ төлбөргүй",
    "Explore what’s included and start using the everyday tools without signing up.": "Агуулсан хэрэгслүүдийг судалж, бүртгэлгүйгээр өдөр тутмын хэрэгслүүдийг эхлүүлнэ.",
    "See what’s included →": "Юу багтсаныг харах →",

    "A kinder kind of care": "Илүү эелдэг анхаарал",
    "You don’t have to have it all figured out.": "Бүх зүйлээ бүгдэн шийдэж байх албагүй.",
    "Better Days is a gentle companion for everyday wellbeing—not another thing to get right.": "Сайн Өдрүүд бол өдөр тутмын сайн сайхан байдалд эелдэг хамтрагч—дахин нэг зөв хийх зүйл биш.",
    "Why we’re here": "Бид яагаад энд байгаа вэ",
    "Make space for the human stuff.": "Хүний зан чанарыг хүртэх орон зай гаргаарай.",
    "Life can feel like a lot. Better Days offers a calm place to pause, reflect, and try one small thing that might help. There’s no perfect routine, no streak to protect, and no expectation to feel a certain way.": "Амьдрал их мэт санагдаж болно. Сайн Өдрүүд түр зогсож, эргэн харах, болон тус болоход болох нэг жижиг зүйлийг туршина. Төгс өдөр тутмын горим, хамгаалах цуврал, эсвэл тодорхой мэдрэмж төрүүлэх шаардлагагүй.",
    "We believe everyday wellbeing can include journaling, gentle movement, a kind word, a quiet breath, or reaching out to someone you trust.": "Өдөр тутмын сайхан байдалд тэмдэглэл, эелдэг хөдөлгөөн, энэрэнгийн үг, намхан амьсгал эсвэл итгэдэг хүнтэй холбогдохыг багтааж болно.",
    "What matters to us": "Бидэнд чухал зүйл",
    "A few things we’ll keep coming back to.": "Бид үргэлж буцаж эргэн санах хэдэн зүйл.",
    "Start small.": "Жижигээс эхэл.",
    "A moment counts.": "Нэг агшны ч утга учиртай.",
    "Make room.": "Орон зай гарга.",
    "Every feeling is welcome.": "Бүх мэдрэмжийг хүлээн авна.",
    "Stay curious.": "Сониуч бай.",
    "Notice without judgment.": "Шүүмжлэлгүй ажигла.",
    "Be flexible.": "Уян хатан бай.",
    "Your needs can change.": "Таны хэрэгцээ өөрчлөгдөж болно.",
    "Choose connection.": "Холболтыг сонго.",
    "Support from people matters.": "Хүмүүсийн тусламж чухал.",
    "Better Days is for general wellbeing and reflection. It is not therapy, medical advice, or a crisis service. If you need support, consider reaching out to a qualified mental health professional or a trusted person in your community.": "Сайн Өдрүүд нь ерөнхий сайхан байдал болон эргэцүүлэлд зориулагдсан. Энэ нь эмчилгээ, эмнэлгийн зөвлөгөө, эсвэл хямралын үйлчилгээ биш. Тусламж хэрэгтэй бол мэргэшсэн сэтгэцийн эрүүл мэндийн мэргэжилтэн эсвэл итгэмжтэй хүнийхээ талаар холбогдоно.",
    "Explore the tools": "Хэрэгслүүдийг судлах",
    "Take a moment to write": "Бичихэд нэг мөч авна",

    "A little care, no cost": "Жижиг анхаарал, үнэ төлбөргүй",
    "Wellbeing should feel within reach.": "Сайхан байдал хүртэхэд ойрхон санагдах ёстой.",
    "Make yourself at home. The tools are free to use, with no account or subscription needed.": "Өөрийгөө эвтэйхэн мэдрээрэй. Бүртгэл, захиалга шаардахгүйгээр хэрэгслүүдийг үнэ төлбөргүй ашиглана.",
    "Everything you need to begin": "Эхлэхэд танд хэрэгтэй бүх зүйл",
    "Your Better Days space": "Таны Сайн Өдрүүдийн орон зай",
    "Free": "Үнэгүй",
    "always": "үргэлж",
    "A set of small, everyday practices to return to whenever you need a pause.": "Түр зогсоох шаардлагатай үед буцаж эргэх өдөр тутмын жижиг дадлууд.",
    "Guided journal prompts and local saved reflections": "Удирдлагатай тэмдэглэлийн асуултууд болон локал хадгалсан эргэцүүлэл",
    "Daily mood check-ins and recent history": "Өдөр тутмын сэтгэлийн байдал болон сүүлийн түүх",
    "Gentle paced-breathing and grounding exercises": "Эелдэг хэмнэлтэй амьсгал болон газар дээр төвлөрөх дасгал",
    "Positive habit checklist with no streak pressure": "Цувралын шахалтгүй эерэг зуршлын жагсаалт",
    "A personal plan you can save or print": "Хадгалж, хэвлэх боломжтой хувийн төлөвлөгөө",
    "Responsive, welcoming pages to explore at your pace": "Өөрийн хурдаар судлах хариуцлагатай, эвтэйхэн хуудаснууд",
    "Start with a journal prompt →": "Тэмдэглэлийн асуултаар эхлэх →",
    "A note about privacy": "Нууцлалын тухай тэмдэглэл",
    "Journal entries, mood check-ins, the habit checklist, and your personal plan save to your browser’s local storage on this device. They are not sent to an account or synced elsewhere. Anyone who can use this browser profile may be able to access them, so avoid saving details you need to keep confidential. The journal page lets you download or delete saved reflections; the mood page lets you delete check-in history. Clearing browser data may also remove saved information.": "Тэмдэглэлийн бичлэг, сэтгэлийн байдал, зуршлын жагсаалт, хувийн төлөвлөгөө энэ төхөөрөмжийн хөтөчинд локал хадгалагдана. Бүртгэлд илгээгдэх эсвэл өөр газар синк хийгдэхгүй. Хөтөчинд нэвтрэх хэн бүхэнд харагдах тул нууцлахыг хүссэн мэдээллийг хадгалахгүй. Тэмдэглэлийн хуудас хадгалсан эргэцүүллийг татах эсвэл устгах боломжтой; сэтгэлийн хуудас шалгалтын түүхийг устгах боломжтой. Хөтөчийн өгөгдлийг устгах нь хадгалсан мэдээллийг ч устгана.",
    "Better Days is a wellbeing companion, not a substitute for professional mental health care.": "Сайн Өдрүүд нь мэргэжлийн сэтгэцийн эрүүл мэндийн тусламжийн орлуулагчаас илүү сайн сайхан байдлын хамтрагч юм.",

    "No judgment, just noticing": "Шүүмжлэлгүй, зүгээр ажиглах",
    "How are you, really?": "Та жинхэнэдээ яаж байна вэ?",
    "There’s no good or bad answer. A check-in is simply a way to pause and notice what’s true for you in this moment.": "Сайн эсвэл муу хариулт байхгүй. Энэ нь түр зогсоож одоо танд үнэн юу байгааг ажиглах арга л юм.",
    "Choose the feeling closest to yours": "Өөрийн мэдрэмжтэй хамгийн ойр мэдрэмжийг сонго",
    "Calm": "Тайван",
    "Okay": "Зүгээр",
    "Low": "Гунигтай",
    "Anxious": "Санаа зовсон",
    "Bright": "Эрч хүчтэй",
    "Anything you’d like to remember?": "Санаад байх зүйл байна уу?",
    "(optional)": "(сонголт)",
    "A small note to yourself": "Өөртөө зориулсан жижиг тэмдэглэл",
    "Save check-in": "Байдал шалгалтыг хадгалах",
    "Try a calming exercise": "Тайвшруулах дасгал туршина",
    "All feelings are welcome here.": "Бүх мэдрэмж энэ газарт тавтай морилно.",
    "A gentle reminder": "Эелдэг сануулга",
    "Feelings can just be feelings.": "Мэдрэмж зүгээр л мэдрэмж байж болно.",
    "You don’t need to explain or fix what you notice. If it helps, ask yourself:": "Ажигласан зүйлээ тайлбарлах эсвэл засах шаардлагагүй. Хэрэв тус болмоор бол өөрөөсөө асуугаарай:",
    "What might this feeling be asking for?": "Энэ мэдрэмж юуг хүсэж байж магадгүй вэ?",
    "Is there one small thing that could support me?": "Надруу дэмжлэг болно нэг жижиг зүйл байна уу?",
    "Would I offer myself the same kindness I’d offer someone I love?": "Би хайртай хүндээ өгдөг энэрэлдэж өөртөө мөн адил өгч болох уу?",
    "Your check-ins are stored in this browser on this device. They aren’t a diagnosis or a measure of how you’re doing.": "Таны шалгалтууд энэ төхөөрөмжийн хөтөчид хадгалагдана. Эдгээр нь оношлогоо эсвэл таны байдлын хэмжүүр биш.",
    "Your recent check-ins": "Таны сүүлийн шалгалтууд",
    "Your recent check-ins will appear here.": "Таны сүүлийн шалгалтууд энд харагдана.",
    "Delete check-in history": "Сэтгэлийн түүхийг устгах",

    "Come back to now": "Одоо руу буцаж ир",
    "A breath of space.": "Амьсгалын жаахан зай.",
    "Choose a practice that feels comfortable. You can stop or skip anything at any time—there’s no perfect way to do this.": "Тохиромжтой дасгал сонгоно уу. Хэзээ ч зогсоож эсвэл алгасаж болно—тийм төгс арга байхгүй.",
    "Paced breathing": "Хэмнэлтэй амьсгал",
    "Follow a gentle rhythm.": "Эелдэг хэмийг дагана.",
    "Breathe in and out at a comfortable pace. The circle is a guide, not a rule. If focusing on breath feels uncomfortable, stop and try the grounding practice below instead.": "Тохиромжтой хэмнэлээр амьсгаа авж, гадагшлуулна. Тойрог нь удирдамж, дүрэм биш. Амьсгалд төвлөрөх нь тааламжгүй бол зогсоод доорх газар төвлөрөх дасгалыг туршина.",
    "Ready": "Бэлэн",
    "Begin breathing": "Амьсгаа авахыг эхлэх",
    "Take this at your own pace.": "Өөрийн хурдаар авна.",
    "A grounding pause": "Газар дээр төвлөрөх завсарлага",
    "Notice what’s around you.": "Өндөр талд байгаа юмыг ажигла.",
    "You don’t need to make anything feel different. Just gently bring your attention to the present.": "Ямар нэгэн зүйл өөрчлөгдөх шаардлагагүй. Зүгээр л анхаарлаа одоо руу эелдэгээр авчирна.",
    "A few other gentle resets": "Өөр хэдэн эелдэг дахин эхлэл",
    "Change your scene": "Орчингаа өөрчил",
    "Step outside or move to another room for a minute. Notice the light, temperature, or sounds.": "Нэг минут гадагш гар эсвэл өөр өрөөнд шилжинэ. Гэрэл, температур, дуу чимээг ажигла.",
    "Meet a basic need": "Энгийн хэрэгцээгээ ханга",
    "Try water, a snack, a comfortable layer, or a moment away from the screen.": "Ус, хөнгөн хоол, дулаан хөшиг эсвэл дэлгэцээс түр холдахыг туршина.",
    "Reach out": "Холбогдох",
    "Send a simple message to someone you trust. You don’t have to explain everything at once.": "Итгэдэг хүнд энгийн мессеж илгээнэ. Бүх зүйлийг нэг дор тайлбарлах албагүй.",

    "Small is still meaningful": "Жижиг нь ч гэсэн утга учиртай",
    "Build a rhythm that’s yours.": "Өөрийн гэсэн хэмээ бүтээ.",
    "Habits don’t have to be impressive to matter. Pick a few tiny ways to care for yourself, and give yourself credit for trying.": "Зуршил гайхалтай байх шаардлагагүй. Өөртөө анхаарах хэндэн жижиг аргуудыг сонгоод туршсандаа өөрийгөө үнэл.",
    "A gentle check-in": "Эелдэг байдал шалгалт",
    "What would support you?": "Юу тань дэмжих вэ?",
    "Check off anything you tried today. Add your own ideas too—there are no streaks to keep.": "Өнөөдөр туршсан зүйлээ тэмдэглэнэ. Өөрийн санаагаа ч нэмж болно—хадгалах цуврал байхгүй.",
    "Add a personal habit": "Хувийн зуршил нэмэх",
    "Add a small thing that helps…": "Тус болох жижиг зүйлийг нэмэх…",
    "Add habit": "Зуршил нэмэх",
    "Today’s small steps": "Өнөөдрийн жижиг алхмууд",
    "Every small step counts.": "Жижиг алхам бүр үнэ цэнэтэй.",
    "Reset today’s checkmarks": "Өнөөдрийн тэмдэглэгээг цэвэрлэх",

    "Your page, your pace": "Таны хуудас, таны хурд",
    "Your journal": "Таны тэмдэглэл",
    "Your entries are saved in local storage on this browser. They aren’t uploaded to an account or synced to other devices. Avoid including details you wouldn’t want stored on this device.": "Таны бичлэгүүд энэ хөтөчийн локал хадгалалт дээр хадгалагдана. Бүртгэлд илгээгдэх эсвэл бусад төхөөрөмжид синк хийгдэхгүй. Энэ төхөөрөмжид хадгалахыг хүсэхгүй мэдээллийг оруулахгүй.",
    "Your draft saves on this device as you write.": "Бичих явцад таны ноорог энэ төхөөрөмжид хадгалагдана.",
    "Let it out, let it land.": "Гаргаарай, буулгаарай.",
    "A few honest words can be enough. Take what you need from today’s prompt, or write about whatever is on your mind.": "Хэдэн үнэнч үг хангалттай байж болно. Өнөөдрийн асуултаас хэрэгтэйг аваад эсвэл бодолдоо байгаа зүйлээ бичнэ.",
    "A prompt to get you started": "Эхлэхэд зориулагдсан асуулт",
    "Use this question as a starting point, or write about whatever is on your mind. There’s no right answer.": "Энэ асуултыг эхлэх цэг болгон ашиглаж эсвэл бодолдоо байгаа зүйлээ бичээрэй. Зөв хариулт байхгүй.",
    "Choose another prompt ↻": "Өөр асуулт сонгох ↻",
    "A note to yourself": "Өөртөө зориулсан тэмдэглэл",
    "Take a breath, and write whatever comes to mind…": "Амьсгаа аваад бодолдоо ирсэн зүйлийг бичээрэй…",
    "Save today’s reflection": "Өнөөдрийн эргэцүүллийг хадгалах",
    "Clear text": "Бичвэрийг цэвэрлэх",
    "A sentence is enough. You can always add more later.": "Нэг өгүүлбэр хангалттай. Хожим дахин нэмж болно.",
    "Recent reflections": "Сүүлийн эргэцүүлэл",
    "Your saved reflections will appear here.": "Таны хадгалсан эргэцүүлэл энд харагдана.",
    "Download my reflections": "Миний эргэцүүллийг татаж авах",
    "Delete saved reflections": "Хадгалсан эргэцүүллийг устгах",

    "A little support, in your own words": "Өөрийн үгээр эхэлсэн жижиг дэмжлэг",
    "Make a plan for harder days.": "Хэцүү өдрүүдийн төлөвлөгөө гарга.",
    "Save my plan": "Миний төлөвлөгөөг хадгалах",
    "Print a copy": "Хуулбарыг хэвлэх",
    "Clear saved plan": "Хадгалсан төлөвлөгөөг цэвэрлэх",

    "© 2026 Better Days. Be gentle with yourself.": "© 2026 Сайн Өдрүүд. Өөртөө эелдэг байгаарай.",
    "A little space for you": "Өөрт зориулсан жаахан орон зай",
    "Your space for clarity and calm.": "Тодорхойлолт, тайван байдалд зориулсан таны орон зай.",
    "A guided digital journal to help you process emotions, find your balance, and build a little more resilience—one gentle moment at a time.": "Сэтгэл хөдлөлийг боловсруулах, тэнцвэрээ олох, сэргэлтийг өсгөхөд туслах удирдлагатай дижитал тэмдэглэл—ээлдэг нэг мөчөөр.",
    "Begin your journey": "Таны аяллыг эхлүүлэх",
    "A softer start, whenever you need one.": "Хэзээ шаардлагатай бол эелдэг эхлэл.",
    "What you can find here": "Энд юу олж болох вэ",
    "Daily prompts": "Өдөр тутмын асуултууд",
    "Mindful growth": "Анхааралтай өсөлт",
    "Guided breathing": "Удирдлагатай амьсгал",
    "Mood insights": "Сэтгэлийн дүн шинжилгээ",
    "Made for real life": "Бодит амьдралд зориулав",
    "Small practices. Softer days.": "Жижиг дадал. Эелдэг өдрүүд.",
    "There’s no perfect way to feel. Find a simple practice that meets you right where you are.": "Мэдрэхөд төгс арга байхгүй. Таны одоогийн байрлалд тохирох энгийн дадлыг олно.",
    "Daily journaling": "Өдөр тутмын тэмдэглэл",
    "Thoughtful prompts make it easier to pause, reflect, and make sense of what’s on your mind.": "Санаатай асуултууд зогсоож, эргэцүүлэх, бодлоо ойлгоход хялбар болгодог.",
    "Find your words": "Өөрийн үгээ ол",
    "Gentle guidance": "Эелдэг удирдамж",
    "Grounding ideas and stress-management tools for the moments that feel a little too full.": "Олон юмаар дүүрсэн мөчүүдэд зориулсан төвлөрөх санаа болон стресс удирдах хэрэгсэл.",
    "Explore practices": "Дадлуудыг судлах",
    "Celebrate small, sustainable routines that help you show up for yourself with kindness.": "Өөртөө эелдэг байдлаар гарч ирэхэд тус болох жижиг, тогтвортой заншлуудыг баярлаарай.",
    "Grow at your pace": "Өөрийн хурдаар өс",
    "Check in with how you feel and notice your own patterns, without judgment or pressure.": "Өөрийн мэдрэмжээ шалгаад шүүмжлэл, шахалтгүйгээр заншлаа ажиглаарай.",
    "Check in today": "Өнөөдөр шалга",
    "For the harder days": "Хэцүү өдрүүдэд",
    "Make a small plan for what might help.": "Тус болохад нь жижиг төлөвлөгөө гарга.",
    "Write down a few grounding ideas, people you can reach, and one next step. Save it on this device or print a copy for later.": "Хэдэн төвлөрөх санаа, холбогдох хүмүүс болон дараагийн нэг алхмыг бич. Энэ төхөөрөмжид хадгалж эсвэл хожимдоо ашиглахын тулд хэвлээрэй.",
    "Make your personal plan": "Өөрийн хувийн төлөвлөгөө гарга",

    "Had a glass of water": "Нэг аяга ус уусан",
    "Stepped outside or opened a window": "Гадагш гарсан эсвэл цонх нээсэн",
    "Took one intentional pause": "Нэг удаа зориуд завсарласан",
    "Connected with someone I care about": "Анхааралтай хүнтэй холбогдсон",
    "Made a little room for rest": "Амрахад жаахан орон зай гаргасан",
    "Remove": "Устгах",
    "One kind thing for yourself—well done.": "Өөртөө зориулсан нэг эелдэг зүйл—сайн ажил.",
    "A kinder perspective": "Илүү эелдэг хэтийн төлөв",
    "A routine is here to support you, not measure your worth. Missing a day doesn’t erase what you’ve learned or the care you’ve already shown yourself.": "Өдөр тутмын заншил таны үнэ цэнийг хэмжих биш, танд дэмжлэг болох ёстой. Нэг өдрийг орхисон нь сурсан зүйл эсвэл өөртөө харуулсан анхааралтайг устгахгүй.",
    "Try making a habit small enough for an ordinary day. “Step outside for two minutes” can be easier to return to than “change my whole routine.”": "Жижигхэн, энгийн өдрөөр хийх зуршил болгоорой. “Хоёр минут гадагш гарах” нь “бүх заншлаа өөрчлөх” гэхээс буцаж ирэхэд хялбар.",
    "Consistency can be flexible.": "Тогтвортой байдал уян хатан байж болно.",
    "Try this": "Энэ аргыг турша",
    "Choose one action that takes less than five minutes.": "Таван минутаас бага хугацаа шаардсан нэг үйлдэл сонго.",
    "Link it to something you already do.": "Аль хэдийн хийдэг зүйлдээ холбо.",
    "Notice how it felt, without grading yourself.": "Өөрийгөө үнэлэхгүйгээр мэдрэмжээ ажигла.",
    "Adjust the plan whenever life changes.": "Амьдрал өөрчлөгдөхөд төлөвлөгөөгөө тохируул.",
    "Mood check-in": "Сэтгэлийн байдал",

    "What’s one thing you need a little more of today?": "Өнөөдөр юундаа илүү их хэрэгтэй байна вэ?",
    "When did you feel most like yourself recently?": "Сүүлийн үед хэзээ өөрийнхөөрөө хамгийн сайн мэдэрсэн бэ?",
    "What is something small you can let be “good enough” today?": "Өнөөдөр “хангалттай сайн” гэж үзэх жижиг зүйл юу вэ?",
    "What would you say to a friend who felt the way you do right now?": "Одоо чиний адил мэдэрсэн найздаа юу гэж хэлэх вэ?",
    "What is one thing your body might be asking for?": "Таны бие юу хүсэж байж магадгүй вэ?",
    "What moment today would you like to remember?": "Өнөөдрийн аль мөчийг санахыг хүсэж байна вэ?",
    "What can you give yourself permission not to do today?": "Өнөөдөр юу хийхгүй байхад өөртөө зөвшөөрөл өгөх вэ?",
    "What is one small thing that helped you get through a hard moment?": "Хэцүү агшныг даван туулж авахад тусласан нэг жижиг зүйл юу вэ?",

    "Your browser couldn’t save today’s checkmarks, but you can still use this checklist.": "Хөтөч өнөөдрийн тэмдэглэгээг хадгалж чадсангүй, гэхдээ жагсаалтыг ашиглаж болно.",
    "Your personal habit was removed.": "Таны хувийн зуршил устгагдлаа.",
    "Your browser couldn’t update your saved habits. Please try again.": "Хөтөч хадгалсан зуршлыг шинэчилж чадсангүй. Дахин оролдоно уу.",
    "Write a small habit idea before adding it.": "Нэмэхээсээ өмнө жижиг зуршлын санаагаа бичнэ үү.",
    "That habit is already on your list.": "Энэ зуршил аль хэдийн тань жагсаалтад байна.",
    "Your personal habit was added.": "Таны хувийн зуршил нэмэгдлээ.",
    "Your browser couldn’t save that habit. Please try again.": "Хөтөч энэ зуршлыг хадгалж чадсангүй. Дахин оролдоно уу.",
    "Today’s checkmarks are reset. Your habit list is unchanged.": "Өнөөдрийн тэмдэглэгээ цэвэрлэгдлээ. Зуршлын жагсаалт өөрчлөгдөөгүй.",

    "Your browser couldn’t read saved entries. You can still write on this page.": "Хөтөч хадгалсан бичлэгийг уншиж чадсангүй. Энэ хуудаснаа бичиж болно.",
    "Draft saving is unavailable in this browser.": "Энэ хөтөч дээр ноорог хадгалах боломжгүй.",
    "The text box is clear. Your saved reflection is unchanged.": "Бичих талбар цэвэрлэгдлээ. Хадгалсан эргэцүүлэл өөрчлөгдөөгүй.",
    "There are no saved reflections to download yet.": "Татаж авах хадгалсан эргэцүүлэл хараахан алга.",
    "Your reflections were downloaded as a text file.": "Таны эргэцүүлэл текст файл хэлбэрээр татагдлаа.",
    "Your reflections couldn’t be exported. They remain saved in this browser.": "Таны эргэцүүллийг гаргаж чадсангүй. Хөтөч дээр хадгалагдсан хэвээр байна.",
    "All saved journal reflections have been deleted from this browser.": "Хадгалсан бүх тэмдэглэлийн эргэцүүлэл энэ хөтөчөөс устгагдлаа.",
    "Your saved reflections are cleared.": "Хадгалсан эргэцүүлэлүүд цэвэрлэгдлээ.",
    "Your draft is cleared.": "Таны ноорог цэвэрлэгдлээ.",
    "Add a few words first—anything at all is okay.": "Эхлээд хэдэн үг нэмнэ үү—ямар ч үг сайн.",
    "Your reflection is saved in this browser.": "Таны эргэцүүлэл энэ хөтөч дээр хадгалагдлаа.",
    "Saved for today.": "Өнөөдөрт хадгалагдлаа.",

    "Name five things you can see, slowly and without searching for the “right” things.": "Аль ч “зөв” зүйлийг хайхгүйгээр, удаангаар харахад чинь таван зүйл нэрлэ.",
    "Notice four things you can feel: your feet on the floor, fabric, or the chair beneath you.": "Биеэр мэдэрч болох дөрвөн зүйлийг ажигла: шалд байгаа хөл, даавуу эсвэл доороо суугаа сандал.",
    "Listen for three sounds, near or far.": "Ойролцоо эсвэл хол байгаа гураван дууг сонс.",
    "Notice two scents, or two sensations in your body.": "Хоёр үнэр эсвэл бие дээрх хоёр мэдрэмжийг ажигла.",
    "Name one small thing you need next—a sip of water, a stretch, or a pause.": "Дараа хэрэгтэй нэг жижиг зүйлийг нэрлэ—ус уух, сунгах эсвэл завсарлах.",
    "These exercises are general wellbeing ideas, not medical care. If distress feels intense or you’re worried about your safety, contact a trusted person or a qualified local support service.": "Эдгээр дасгалууд нь ерөнхий сайхан байдлын санаа, эмнэлгийн тусламж биш. Сэтгэлийн зовнил хүчтэй эсвэл аюултай байж болзошгүй бол итгэмжтэй хүн эсвэл орон нутгийн мэргэшсэн тусламжийн үйлчилгээтэй холбогдоно.",
    "Finish breathing": "Амьсгалыг дуусгах",
    "Breathe in": "Амьсгаа ав",
    "Breathe out": "Амьсгаа гарга",
    "In, gently and comfortably…": "Эелдэг, тав тухтайгаар амьсгаа ав…",
    "Out, without forcing it…": "Албадангүй, амьсгаа гарга…",
    "Well done for taking that moment for yourself.": "Өөртөө зориулж энэ мөчийг авсандаа сайн.",
    "Take this at your own pace.": "Өөрийн хурдаар авна.",

    "This plan is saved only in this browser on this device. It is not monitored, sent to anyone, or a crisis service. Anyone with access to this browser profile may be able to read it. Leave out details you would rather not store here.": "Энэ төлөвлөгөө зөвхөн энэ төхөөрөмжийн хөтөч дээр хадгалагдана. Хэнийг ч хянадаггүй, илгээдэггүй бөгөөд хямралын үйлчилгээ биш. Хөтөчинд нэвтрэх хэн бүхэнд харагдах тул хадгалахыг хүсэхгүй мэдээллийг оруулахгүй.",
    "How I might notice I’m having a harder day": "Хэцүү өдрийг хэрхэн мэдрэх вэ",
    "For example: feeling tense, wanting to withdraw, or having trouble focusing. It’s okay to leave this blank.": "Жишээ нь: түгшсэн, өнгөрөөхийг хүссэн эсвэл анхаарлаа төвлөрүүлэхэд бэрхшээлтэй байдал. Хоосон үлдээж болно.",
    "I might notice…": "Би дараахыг анзаарж болно…",
    "Small things that may help me feel steadier": "Тэврэлтэй байхад тус болох жижиг зүйлс",
    "Think of simple, accessible options that usually feel okay for you.": "Танд ерөнхийдөө зохимжтой энгийн, хүртээмжтэй сонголтуудыг бодно.",
    "A change of scene, a snack, a familiar song…": "Орчин солих, хөнгөн хоол, танил дуулал…",
    "People or places I can reach out to": "Холбогдох хүмүүс эсвэл газрууд",
    "You can write a name, a trusted person, a community space, or a local support service.": "Нэр, итгэмжтэй хүн, олон нийтийн орон зай эсвэл орон нутгийн тусламжийн үйлчилгээ бичиж болно.",
    "Someone I trust is…": "Би итгэдэг хүн…",
    "One small next step": "Дараагийн нэг жижиг алхам",
    "Something manageable for today—not a whole list.": "Өнөөдөр хийх боломжтой зүйл—бүх жагсаалт биш.",
    "The next small thing I can try is…": "Дараа туршиж болох жижиг зүйл…",
    "Something kind I want to remember": "Санахад хүслийг төрүүлэх эелдэг зүйл",
    "A reminder you’d want to hear from someone who cares about you.": "Анхааралтай хүнээс сонсохыг хүсэх сануулга.",
    "I can take this one moment at a time…": "Би энэ агшныг нэг нэгээр нь авч болно…",
    "You can fill in as much or as little as you like.": "Хүссэн хэмжээгээр бөглөнө.",

    "Choose the feeling closest to yours first.": "Эхлээд өөрт хамгийн ойр мэдрэмжийг сонгоно уу.",
    "Your browser couldn’t save this check-in. You can still take a moment for yourself.": "Хөтөч энэ шалгалтыг хадгалж чадсангүй. Өөртөө нэг мөч үлдээж болно.",
    "Delete all saved mood check-ins from this browser? This cannot be undone.": "Энэ хөтөч дээр хадгалсан бүх сэтгэлийн шалгалтыг устгах уу? Буцааж болохгүй.",
    "Your saved mood check-ins have been deleted from this browser.": "Хадгалсан сэтгэлийн шалгалтууд энэ хөтөчөөс устгагдлаа.",
    "Your mood history is cleared.": "Сэтгэлийн түүх цэвэрлэгдлээ.",

    "Explore gentle tools for journaling, stress relief, positive habits, and emotional check-ins.": "Тэмдэглэл, стрессийн тайвшрал, эерэг зуршил, сэтгэлийн хяналт хийх эелдэг хэрэгслүүдийг судлаарай.",
    "Learn about the Better Days approach to small, compassionate daily wellbeing practices.": "Жижиг, энэрэнгүй өдөр тутмын сайн сайхан байдлын дадлуудын Сайн Өдрүүдийн аргыг мэдэж авна.",
    "Explore the free Better Days tools for journaling, mood check-ins, breathing, and gentle habits.": "Тэмдэглэл, сэтгэлийн байдал, амьсгал, эелдэг зуршилын үнэгүй Сайн Өдрүүдийн хэрэгслүүдийг судлаарай.",
    "A quiet place to write a few honest words and reflect at your own pace.": "Өөрийн хурдаар хэдэн үнэнч үг бичээд эргэцүүлэх намхан орон зай.",
    "Try a gentle breathing practice and simple grounding ideas for stressful moments.": "Стрессийн мөчүүдэд эелдэг амьсгалын дадал, энгийн төвлөрөх санааг туршина.",
    "Make a gentle mood check-in and look back at recent feelings without judgment.": "Эелдэг сэтгэлийн шалгалт хийж, сүүлийн мэдрэмжээ шүүмжлэлгүй эргэн харна.",
    "Choose small, kind-to-yourself routines and keep track of the habits you tried today.": "Өөртөө эелдэг жижиг заншил сонгож, өнөөдөр туршсан зуршлыг хянаарай.",
    "Make a personal plan with small things that may help on a harder day.": "Хэцүү өдөрт тус болох жижиг зүйлүүдээр хувийн төлөвлөгөө гаргаарай.",
    "Illustration of a person meditating in a peaceful blue space": "Тайван хөх орчинд бясалгал хийж буй хүний зураг",
    "Better Days home": "Сайн Өдрүүдийн нүүр",
    "A person finding calm with breathing, journaling, and reflection": "Амьсгал, тэмдэглэл, эргэцүүллээр тайван байдлыг олж буй хүн",
    "Main navigation": "Үндсэн навигаци",
    "Language": "Хэл"
  };

  const key = "better-days-language";
  const startupKey = "better-days-language-selected";
  const savedLanguage = (() => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  })();
  let current = translations[savedLanguage]
    ? savedLanguage
    : (navigator.language?.toLowerCase().startsWith("mn") ? "mn" : "en");
  document.documentElement.lang = current;

  function translateText(text) {
    if (current !== "mn") return text;
    const trimmed = text.trim();
    if (mongolianText[trimmed]) {
      const leading = text.match(/^\s*/)?.[0] || "";
      const trailing = text.match(/\s*$/)?.[0] || "";
      return leading + mongolianText[trimmed] + trailing;
    }

    const wordsMatch = text.match(/^([0-9]+) (word|words) · ([0-9,]+) \/ 4,000 characters$/);
    if (wordsMatch) return `${wordsMatch[1]} үг · ${wordsMatch[3]} / 4,000 тэмдэгт`;
    const ofMatch = text.match(/^([0-9]+) of ([0-9]+)$/);
    if (ofMatch) return `${ofMatch[1]} / ${ofMatch[2]}`;
    const breatheMatch = text.match(/^Breathe (in|out)$/);
    if (breatheMatch) return breatheMatch[1] === "in" ? "Амьсгаа ав" : "Амьсгаа гарга";
    const moodMatch = text.match(/^Your (calm|okay|low|anxious|bright) check-in is saved\. Thanks for taking a moment\.$/);
    if (moodMatch) {
      const moodNames = { calm: "тайван", okay: "зүгээр", low: "гунигтай", anxious: "санаа зовсон", bright: "эрч хүчтэй" };
      return `Таны ${moodNames[moodMatch[1]]} байдлын шалгалт хадгалагдлаа. Мөч авасандаа баярлалаа.`;
    }
    return text;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const text = translations[current][node.dataset.i18n];
      if (text) node.textContent = text;
    });

    if (current === "mn") {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const translated = translateText(node.nodeValue);
        if (translated !== node.nodeValue) node.nodeValue = translated;
      }
      document.querySelectorAll("[placeholder], [title], [aria-label], meta[name=description]").forEach((element) => {
        ["placeholder", "title", "aria-label", "content"].forEach((attribute) => {
          if (element.hasAttribute(attribute)) {
            const value = element.getAttribute(attribute);
            const translated = translateText(value);
            if (translated !== value) element.setAttribute(attribute, translated);
          }
        });
      });

      const pageTitle = document.title;
      const titleKey = pageTitle.includes("Page not found") ? "title_404"
        : pageTitle.includes("Explore") ? "title_features"
        : pageTitle.includes("Better Days — Find your light") ? "title_index"
        : pageTitle.includes("Our mission") ? "title_about"
        : pageTitle.includes("Pricing") ? "title_pricing"
        : pageTitle.includes("journal") || pageTitle.includes("Journal") ? "title_journal"
        : pageTitle.includes("Calm") ? "title_calm"
        : pageTitle.includes("Mood") ? "title_mood"
        : pageTitle.includes("habits") || pageTitle.includes("Habits") ? "title_habits"
        : pageTitle.includes("plan") || pageTitle.includes("Plan") ? "title_plan"
        : null;
      if (titleKey) document.title = translations.mn[titleKey];
    }
  }

  window.setBetterDaysLanguage = function (language, closeDialog = true) {
    if (!translations[language]) return;
    let persisted = false;
    try {
      localStorage.setItem(key, language);
      persisted = true;
    } catch (_) {}
    try { sessionStorage.setItem(startupKey, "true"); } catch (_) {}

    if (closeDialog && persisted) {
      window.location.reload();
      return;
    }

    current = language;
    window.BetterDaysLanguage.current = language;
    document.documentElement.lang = language;
    applyTranslations();

    if (closeDialog) {
      document.querySelector(".language-dialog-backdrop")?.remove();
      document.body.classList.remove("language-dialog-open");
      document.querySelectorAll("[data-language]").forEach((button) => {
        const active = button.dataset.language === language;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
  };

  window.BetterDaysLanguage = {
    current,
    t: (name) => translations[current][name] || translations.en[name] || name
  };

  applyTranslations();

  if (current === "mn" && typeof MutationObserver !== "undefined") {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) {
            const translated = translateText(node.nodeValue);
            if (translated !== node.nodeValue) node.nodeValue = translated;
          } else if (node.nodeType === Node.ELEMENT_NODE) {
            const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
            let textNode;
            while ((textNode = walker.nextNode())) {
              const translated = translateText(textNode.nodeValue);
              if (translated !== textNode.nodeValue) textNode.nodeValue = translated;
            }
          }
        });
        if (mutation.type === "characterData") {
          const translated = translateText(mutation.target.nodeValue);
          if (translated !== mutation.target.nodeValue) mutation.target.nodeValue = translated;
        }
      });
    });
    observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.querySelector(".language-switcher")) {
      const switcher = document.createElement("div");
      switcher.className = "language-switcher";
      switcher.setAttribute("aria-label", "Language");
      switcher.innerHTML = '<button type="button" data-language="en" aria-label="English">EN</button><button type="button" data-language="mn" aria-label="Монгол">MN</button>';
      switcher.addEventListener("click", (event) => {
        const button = event.target.closest("[data-language]");
        if (button) window.setBetterDaysLanguage(button.dataset.language);
      });
      document.body.append(switcher);
    }

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.classList.toggle("active", button.dataset.language === current);
      button.setAttribute("aria-pressed", String(button.dataset.language === current));
    });

    let languageSelected = false;
    try { languageSelected = Boolean(sessionStorage.getItem(startupKey)); } catch (_) {}

    if (!languageSelected) {
      const dialog = document.createElement("div");
      dialog.className = "language-dialog-backdrop";
      dialog.innerHTML = `
        <section class="language-dialog" role="dialog" aria-modal="true" aria-labelledby="language-dialog-title" aria-describedby="language-dialog-description">
          <span class="language-dialog-mark" aria-hidden="true">☼</span>
          <h2 id="language-dialog-title">${translations[current].language_title}</h2>
          <p id="language-dialog-description">${translations[current].language_description}</p>
          <div class="language-options" role="group" aria-label="${translations[current].language_title}">
            <button type="button" data-startup-language="en" aria-label="English">English</button>
            <button type="button" data-startup-language="mn" aria-label="Монгол">Монгол</button>
          </div>
        </section>`;

      dialog.addEventListener("click", (event) => {
        const button = event.target.closest("[data-startup-language]");
        if (!button) return;
        window.setBetterDaysLanguage(button.dataset.startupLanguage);
      });

      document.body.append(dialog);
      document.body.classList.add("language-dialog-open");
      dialog.querySelector("[data-startup-language]").focus();
    }
  });
})();
