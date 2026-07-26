/* =========================================================
   GERBANG BAHASA — TOEFL & TOAFL practice game
   ========================================================= */

/* ---------------- Question banks ---------------- */
/* lvl: 'easy' | 'medium' | 'hard' — used to bias question selection
   per difficulty tier without requiring huge question pools. */

const TOEFL_QUESTIONS = [
  // ===== STRUCTURE: Sentence Completion =====
  { cat:'grammar', lvl:'medium', q:'The manager, along with his assistants, ___ present at the meeting yesterday.', opts:['was','were','are','has been'], a:0, exp:'Frasa "along with..." tidak mengubah subjek utama (the manager), jadi kata kerjanya tetap tunggal: "was".' },
  { cat:'grammar', lvl:'medium', q:'By the time the plane landed, the passengers ___ already for two hours.', opts:['had waited','waited','have waited','were waiting'], a:0, exp:'Past perfect ("had waited") dipakai untuk kejadian yang selesai sebelum kejadian lampau lain (pesawat mendarat).' },
  { cat:'grammar', lvl:'hard', q:'Not only ___ the exam difficult, but the time given was also too short.', opts:['was','were','did','is'], a:0, exp:'Struktur inversi setelah "Not only" di awal kalimat: "Not only was the exam..."' },
  { cat:'grammar', lvl:'easy', q:'She is looking forward to ___ her scholarship results next week.', opts:['receive','receiving','received','receives'], a:1, exp:'"Look forward to" selalu diikuti gerund (V-ing): "receiving".' },
  { cat:'grammar', lvl:'medium', q:'If I ___ known about the deadline earlier, I would have submitted the form on time.', opts:['had','have','has','would have'], a:0, exp:'Conditional type 3 (pengandaian masa lalu): "If I had known... I would have submitted..."' },
  { cat:'grammar', lvl:'easy', q:'The committee ___ its decision after a long discussion.', opts:['reach','reaches','reached','reaching'], a:2, exp:'Kalimat menceritakan kejadian yang sudah selesai, jadi memakai simple past: "reached".' },
  { cat:'grammar', lvl:'hard', q:'Hardly ___ the results announced when students started celebrating.', opts:['had','have','did','were'], a:0, exp:'Pola inversi "Hardly had... when..." menandakan satu kejadian langsung disusul kejadian lain.' },
  { cat:'grammar', lvl:'easy', q:'Each of the applicants ___ required to submit two recommendation letters.', opts:['is','are','were','have'], a:0, exp:'"Each of" diikuti kata kerja tunggal: "is".' },
  { cat:'grammar', lvl:'medium', q:'The book, as well as the notebooks, ___ on the table.', opts:['is','are','were','have been'], a:0, exp:'Frasa "as well as" tidak menjamakkan subjek; subjek utamanya "the book" (tunggal), jadi "is".' },
  { cat:'grammar', lvl:'easy', q:'___ the heavy rain, the ceremony proceeded as planned.', opts:['Despite','Although','Because','Unless'], a:0, exp:'"Despite" diikuti frasa benda (noun phrase), bukan klausa lengkap, cocok untuk "the heavy rain".' },
  { cat:'grammar', lvl:'hard', q:'It is essential that every student ___ the regulations before the exam.', opts:['reads','read','reading','to read'], a:1, exp:'Setelah "It is essential that..." digunakan bentuk subjunctive (bare infinitive): "read".' },
  { cat:'grammar', lvl:'hard', q:'The professor suggested that the report ___ revised before submission.', opts:['is','be','was','will be'], a:1, exp:'Setelah "suggested that..." digunakan subjunctive: "be revised".' },
  { cat:'grammar', lvl:'hard', q:'No sooner ___ the bell rung than the students rushed out.', opts:['had','has','did','was'], a:0, exp:'Pola "No sooner had... than..." untuk dua kejadian yang beruntun cepat.' },
  { cat:'grammar', lvl:'medium', q:'The number of international students ___ increased significantly this year.', opts:['has','have','are','were'], a:0, exp:'"The number of" dianggap subjek tunggal, jadi memakai "has".' },
  { cat:'grammar', lvl:'hard', q:'The evidence presented by the prosecution, despite being circumstantial, ___ enough to convince the jury.', opts:['was','were','have been','are'], a:0, exp:'Subjek utama "the evidence" tunggal (uncountable), jadi "was", meski ada frasa sisipan "despite being circumstantial" di tengah.' },
  { cat:'grammar', lvl:'hard', q:'Not until the results were finalized ___ the committee announce the winner.', opts:['did','had','has','was'], a:0, exp:'Pola "Not until... did + subjek + V1" — inversi setelah frasa negatif waktu di awal kalimat.' },
  { cat:'grammar', lvl:'hard', q:'Were the funding available, the research team ___ able to expand the study.', opts:['would be','will be','would have been','is'], a:0, exp:'Ini conditional type 2 dengan inversi tanpa "if": "Were the funding available" = "If the funding were available", jadi klausa utama memakai "would be".' },
  { cat:'grammar', lvl:'medium', q:'The report, having been reviewed by three separate committees, ___ finally approved.', opts:['was','were','have been','are'], a:0, exp:'Subjek utama "the report" tunggal, jadi "was", terlepas dari frasa partisipial sisipan di tengah kalimat.' },
  { cat:'grammar', lvl:'hard', q:'Rarely ___ such a comprehensive study been conducted on this topic.', opts:['has','have','did','was'], a:0, exp:'Pola inversi "Rarely has/have + subjek + V3"; subjek "such a comprehensive study" tunggal, jadi "has".' },
  { cat:'grammar', lvl:'hard', q:'Scarcely had the plane taken off ___ the turbulence began.', opts:['when','than','then','than when'], a:0, exp:'Pola "Scarcely had... when..." (bukan "than") untuk menyatakan kejadian yang menyusul segera.' },

  // ===== STRUCTURE: Written Expression (Error Identification) =====
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The committee has decided','to postpone the meeting','until next Monday','because of a scheduling conflicts'], a:3,
    exp:'Setelah artikel "a", kata benda harus tunggal. Seharusnya "a scheduling conflict", bukan "conflicts".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Despite of the heavy rain,','the students','arrived at school','on time'], a:0,
    exp:'"Despite" tidak diikuti kata "of". Yang benar "Despite the heavy rain" atau "In spite of the heavy rain".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Neither the manager nor the employees','was aware','of the new policy','changes'], a:1,
    exp:'Pada pola "neither...nor", kata kerja mengikuti subjek terdekat ("the employees" = jamak), jadi seharusnya "were aware".' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['She has been living','in Jakarta','since','five years'], a:2,
    exp:'"Since" dipakai untuk titik waktu tertentu, sedangkan durasi seperti "five years" memakai "for".' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The information','that we received','yesterday','were incorrect'], a:3,
    exp:'"Information" adalah uncountable noun (dianggap tunggal), jadi kata kerjanya "was", bukan "were".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Although he was tired,','but','he continued working','until midnight'], a:1,
    exp:'"Although" dan "but" tidak boleh dipakai bersamaan dalam satu kalimat; cukup salah satu saja.' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Each of the students','have submitted','their assignment','before the deadline'], a:1,
    exp:'"Each of" selalu diikuti kata kerja tunggal, jadi seharusnya "has submitted".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The number of accidents','on this road','have decreased','significantly last year'], a:2,
    exp:'"The number of" dianggap subjek tunggal, sehingga kata kerjanya "has decreased".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The professor,','whom everyone agreed was brilliant,','rarely gave praise','to his own students.'], a:1,
    exp:'"whom" adalah bentuk objek, tapi di sini dibutuhkan subjek untuk klausa "___ was brilliant", jadi seharusnya "who everyone agreed was brilliant".' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The two companies,','which had been competitors for a decade,','was finally acquired','by a larger corporation.'], a:2,
    exp:'Subjek "the two companies" jamak, jadi seharusnya "were finally acquired", bukan "was".' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['One of the most important','factor','in choosing a university','is the quality of its faculty.'], a:1,
    exp:'Setelah "the most important" dalam frasa "one of the most important ___", kata bendanya harus jamak: "factors".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Scientists have discovered','a new species of frog','that they believe it is','closely related to a group thought to be extinct.'], a:2,
    exp:'Klausa relatif tidak boleh mengulang subjek dengan kata ganti tambahan; seharusnya "that they believe is closely related", tanpa "it".' },
  { cat:'error', lvl:'hard', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['Despite her lack of experience,','she was hired','because of her enthusiasm','and because she works very hard.'], a:3,
    exp:'Struktur harus paralel dengan "because of her enthusiasm"; seharusnya "and because of her hard work" (frasa benda, bukan klausa).' },
  { cat:'error', lvl:'medium', q:"Manakah bagian bergaris bawah yang salah secara gramatikal?",
    opts:['The committee members,','along with the chairperson,','is expected','to arrive before noon.'], a:2,
    exp:'Subjek utama "the committee members" jamak; frasa "along with..." tidak mengubahnya, jadi seharusnya "are expected".' },

  // ===== VOCABULARY =====
  { cat:'vocab', lvl:'hard', q:'Choose the word closest in meaning to "meticulous".', opts:['careless','careful and precise','fast','generous'], a:1, exp:'"Meticulous" berarti sangat teliti dan hati-hati terhadap detail.' },
  { cat:'vocab', lvl:'medium', q:'Choose the word closest in meaning to "ambiguous".', opts:['clear','unclear or having multiple meanings','loud','short'], a:1, exp:'"Ambiguous" berarti tidak jelas atau bisa ditafsirkan lebih dari satu cara.' },
  { cat:'vocab', lvl:'easy', q:'Choose the word closest in meaning to "reluctant".', opts:['unwilling','eager','angry','confident'], a:0, exp:'"Reluctant" berarti enggan atau tidak mau melakukan sesuatu.' },
  { cat:'vocab', lvl:'medium', q:'Choose the word closest in meaning to "abundant".', opts:['scarce','plentiful','fragile','hidden'], a:1, exp:'"Abundant" berarti berlimpah atau sangat banyak.' },
  { cat:'vocab', lvl:'medium', q:'Choose the word closest in meaning to "inevitable".', opts:['avoidable','unavoidable','uncertain','optional'], a:1, exp:'"Inevitable" berarti pasti terjadi, tidak bisa dihindari.' },
  { cat:'vocab', lvl:'easy', q:'Choose the word closest in meaning to "diminish".', opts:['increase','decrease','remain','explode'], a:1, exp:'"Diminish" berarti berkurang atau mengurangi.' },
  { cat:'vocab', lvl:'hard', q:'Choose the word closest in meaning to "candid".', opts:['dishonest','frank and honest','shy','confused'], a:1, exp:'"Candid" berarti berterus terang dan jujur.' },
  { cat:'vocab', lvl:'hard', q:'Choose the word closest in meaning to "profound".', opts:['shallow','deep or intense','simple','brief'], a:1, exp:'"Profound" berarti mendalam atau sangat berpengaruh.' },
  { cat:'vocab', lvl:'easy', q:'Choose the word closest in meaning to "tedious".', opts:['exciting','boring and tiresome','short','urgent'], a:1, exp:'"Tedious" berarti membosankan dan melelahkan karena terlalu lama/monoton.' },
  { cat:'vocab', lvl:'medium', q:'Choose the word closest in meaning to "resilient".', opts:['fragile','able to recover quickly','weak','slow'], a:1, exp:'"Resilient" berarti tangguh, mampu pulih dengan cepat dari kesulitan.' },

  // ===== READING =====
  { cat:'reading', lvl:'easy', passage:'Many universities around the world now offer online courses that allow students to study without leaving their home countries. While this flexibility helps working adults continue their education, some critics argue that online learning lacks the personal interaction found in traditional classrooms. Despite the debate, enrollment in online programs continues to grow every year.',
    q:'According to the passage, what is one advantage of online courses?', opts:['They are always cheaper','They allow students to study without relocating','They require less effort','They guarantee better grades'], a:1, exp:'Paragraf menyebutkan fleksibilitas belajar tanpa harus meninggalkan negara asal.' },
  { cat:'reading', lvl:'easy', passage:'Many universities around the world now offer online courses that allow students to study without leaving their home countries. While this flexibility helps working adults continue their education, some critics argue that online learning lacks the personal interaction found in traditional classrooms. Despite the debate, enrollment in online programs continues to grow every year.',
    q:'What is one criticism mentioned about online learning?', opts:['It is too expensive','It lacks personal interaction','It has no assignments','It is not accredited'], a:1, exp:'Kritik yang disebutkan adalah kurangnya interaksi personal dibanding kelas tradisional.' },
  { cat:'reading', lvl:'medium', passage:'Coral reefs are often called the rainforests of the sea because they support an extraordinary variety of marine life. However, rising ocean temperatures have caused widespread coral bleaching, a process in which corals lose the colorful algae living in their tissues. Without these algae, corals turn white and become more vulnerable to disease.',
    q:'Why are coral reefs compared to rainforests?', opts:['They are both green','They both support great biodiversity','They both grow on land','They are both endangered by fire'], a:1, exp:'Keduanya disebut karena mendukung keragaman hayati yang luar biasa.' },
  { cat:'reading', lvl:'medium', passage:'Coral reefs are often called the rainforests of the sea because they support an extraordinary variety of marine life. However, rising ocean temperatures have caused widespread coral bleaching, a process in which corals lose the colorful algae living in their tissues. Without these algae, corals turn white and become more vulnerable to disease.',
    q:'What happens to corals during bleaching?', opts:['They grow faster','They lose algae and turn white','They become more colorful','They multiply rapidly'], a:1, exp:'Saat bleaching, karang kehilangan alga berwarna dan berubah menjadi putih.' },
  { cat:'reading', lvl:'medium', passage:'The invention of the printing press in the fifteenth century transformed the way information spread across Europe. Before this innovation, books were copied by hand, making them expensive and rare. Once printed books became widely available, literacy rates began to rise, and ideas could travel faster than ever before.',
    q:'What was the effect of the printing press on literacy?', opts:['It decreased literacy','It had no effect','It caused literacy rates to rise','It made books more expensive'], a:2, exp:'Setelah buku cetak tersedia luas, tingkat literasi mulai meningkat.' },
  { cat:'reading', lvl:'medium', passage:'The invention of the printing press in the fifteenth century transformed the way information spread across Europe. Before this innovation, books were copied by hand, making them expensive and rare. Once printed books became widely available, literacy rates began to rise, and ideas could travel faster than ever before.',
    q:'Before the printing press, how were books produced?', opts:['Printed by machines','Copied by hand','Not produced at all','Recorded on audio'], a:1, exp:'Sebelum ada mesin cetak, buku disalin dengan tangan.' },
  { cat:'reading', lvl:'easy', passage:'Remote work became increasingly common after many companies discovered that employees could remain productive outside a traditional office. Proponents point to reduced commuting time and greater flexibility, while opponents worry about weaker team collaboration and blurred boundaries between work and personal life.',
    q:'What do opponents of remote work worry about?', opts:['Higher salaries','Weaker collaboration and blurred work-life boundaries','Too much commuting','Increased office costs'], a:1, exp:'Pihak yang tidak setuju khawatir soal kolaborasi tim yang melemah dan batas kerja-kehidupan pribadi yang kabur.' },
  { cat:'reading', lvl:'easy', passage:'Remote work became increasingly common after many companies discovered that employees could remain productive outside a traditional office. Proponents point to reduced commuting time and greater flexibility, while opponents worry about weaker team collaboration and blurred boundaries between work and personal life.',
    q:'What is one benefit of remote work mentioned in the passage?', opts:['Reduced commuting time','Higher taxes','More meetings','Less flexibility'], a:0, exp:'Salah satu manfaat yang disebut adalah berkurangnya waktu perjalanan (commuting).' },
  { cat:'reading', lvl:'hard', passage:'Economists have long debated whether technological automation ultimately destroys more jobs than it creates. Historical evidence suggests that while automation eliminates specific tasks, it also generates demand for new kinds of work that did not previously exist. Nevertheless, the transition period can cause significant hardship for workers whose skills become obsolete before new opportunities emerge.',
    q:'What does the historical evidence suggest about automation, according to the passage?', opts:['It only destroys jobs permanently','It eliminates tasks but also creates new kinds of work','It has no measurable effect on employment','It always benefits workers immediately'], a:1, exp:'Bukti historis menunjukkan otomatisasi menghilangkan tugas tertentu namun juga menciptakan jenis pekerjaan baru.' },
  { cat:'reading', lvl:'hard', passage:'Economists have long debated whether technological automation ultimately destroys more jobs than it creates. Historical evidence suggests that while automation eliminates specific tasks, it also generates demand for new kinds of work that did not previously exist. Nevertheless, the transition period can cause significant hardship for workers whose skills become obsolete before new opportunities emerge.',
    q:'What can be inferred about the "transition period" mentioned in the passage?', opts:['It is always short and painless','It can be difficult for workers with outdated skills','It only affects economists','It happens before automation begins'], a:1, exp:'Paragraf menyebutkan masa transisi bisa menyulitkan pekerja yang keahliannya menjadi usang sebelum peluang baru muncul — ini soal inferensi, khas bacaan TOEFL tingkat lanjut.' },

  // --- Longer academic passages (iBT-style length & question variety: main idea, detail, inference, vocabulary-in-context, purpose) ---
  { cat:'reading', lvl:'hard', passageId:'finches', passage:"When a small population of finches arrived on the Galápagos Islands millions of years ago, they encountered an environment strikingly different from anything their ancestors had known on the South American mainland. Free from many of the predators and competitors that had constrained their diet, the finches began to diversify rapidly, a process biologists now call adaptive radiation. Over successive generations, natural selection favored individuals whose beak shapes were best suited to the particular food sources available on each island. On islands where hard seeds were abundant, birds with thick, powerful beaks capable of cracking tough shells thrived, while their thinner-beaked relatives struggled to find enough to eat. On islands where insects or soft fruit predominated, slender, pointed beaks proved more advantageous.\n\nWhat makes this case particularly instructive is not merely that the finches changed, but how quickly the change occurred relative to the vast timescales typically associated with evolution. Researchers who have studied the finches for decades have documented measurable shifts in average beak size within a single generation following a severe drought, when only the toughest seeds remained available. This finding challenged an earlier assumption among some biologists that natural selection operates so gradually that its effects are essentially invisible within a human lifetime.\n\nCritics have occasionally argued that the finches represent a special case, unlikely to generalize to other species facing less dramatic environmental pressures. Yet subsequent studies of other organisms, from guppies in Trinidadian streams to lizards on Caribbean islands, have revealed similarly rapid adaptive shifts, suggesting that the finches are not an anomaly but rather a particularly well-documented example of a broader evolutionary principle.\n\nNone of this diminishes the importance of gradual change over geological time, which remains central to understanding how entirely new species arise. Rather, it suggests that evolution operates on multiple timescales simultaneously.",
    q:'What is the main point of the passage?', opts:['Galápagos finches are the only species known to evolve quickly.','Evolution can occur more rapidly than previously assumed, as shown by studies of Galápagos finches.','Natural selection no longer applies to modern bird populations.','Beak shape has no real effect on a finch\'s ability to survive.'], a:1, exp:'Gagasan utama: evolusi bisa terjadi lebih cepat dari dugaan sebelumnya, dibuktikan lewat studi burung finch Galápagos.' },
  { cat:'reading', lvl:'hard', passageId:'finches', passage:"When a small population of finches arrived on the Galápagos Islands millions of years ago, they encountered an environment strikingly different from anything their ancestors had known on the South American mainland. Free from many of the predators and competitors that had constrained their diet, the finches began to diversify rapidly, a process biologists now call adaptive radiation. Over successive generations, natural selection favored individuals whose beak shapes were best suited to the particular food sources available on each island. On islands where hard seeds were abundant, birds with thick, powerful beaks capable of cracking tough shells thrived, while their thinner-beaked relatives struggled to find enough to eat. On islands where insects or soft fruit predominated, slender, pointed beaks proved more advantageous.\n\nWhat makes this case particularly instructive is not merely that the finches changed, but how quickly the change occurred relative to the vast timescales typically associated with evolution. Researchers who have studied the finches for decades have documented measurable shifts in average beak size within a single generation following a severe drought, when only the toughest seeds remained available. This finding challenged an earlier assumption among some biologists that natural selection operates so gradually that its effects are essentially invisible within a human lifetime.\n\nCritics have occasionally argued that the finches represent a special case, unlikely to generalize to other species facing less dramatic environmental pressures. Yet subsequent studies of other organisms, from guppies in Trinidadian streams to lizards on Caribbean islands, have revealed similarly rapid adaptive shifts, suggesting that the finches are not an anomaly but rather a particularly well-documented example of a broader evolutionary principle.\n\nNone of this diminishes the importance of gradual change over geological time, which remains central to understanding how entirely new species arise. Rather, it suggests that evolution operates on multiple timescales simultaneously.",
    q:'According to the passage, what happened to thin-beaked finches on islands where hard seeds were abundant?', opts:['They developed thicker beaks within one generation.','They struggled to find enough food.','They migrated to islands with softer food.','They were unaffected by the change in food supply.'], a:1, exp:'Teks menyebutkan burung berparuh tipis kesulitan mendapat cukup makanan di pulau dengan biji-bijian keras.' },
  { cat:'reading', lvl:'hard', passageId:'finches', passage:"When a small population of finches arrived on the Galápagos Islands millions of years ago, they encountered an environment strikingly different from anything their ancestors had known on the South American mainland. Free from many of the predators and competitors that had constrained their diet, the finches began to diversify rapidly, a process biologists now call adaptive radiation. Over successive generations, natural selection favored individuals whose beak shapes were best suited to the particular food sources available on each island. On islands where hard seeds were abundant, birds with thick, powerful beaks capable of cracking tough shells thrived, while their thinner-beaked relatives struggled to find enough to eat. On islands where insects or soft fruit predominated, slender, pointed beaks proved more advantageous.\n\nWhat makes this case particularly instructive is not merely that the finches changed, but how quickly the change occurred relative to the vast timescales typically associated with evolution. Researchers who have studied the finches for decades have documented measurable shifts in average beak size within a single generation following a severe drought, when only the toughest seeds remained available. This finding challenged an earlier assumption among some biologists that natural selection operates so gradually that its effects are essentially invisible within a human lifetime.\n\nCritics have occasionally argued that the finches represent a special case, unlikely to generalize to other species facing less dramatic environmental pressures. Yet subsequent studies of other organisms, from guppies in Trinidadian streams to lizards on Caribbean islands, have revealed similarly rapid adaptive shifts, suggesting that the finches are not an anomaly but rather a particularly well-documented example of a broader evolutionary principle.\n\nNone of this diminishes the importance of gradual change over geological time, which remains central to understanding how entirely new species arise. Rather, it suggests that evolution operates on multiple timescales simultaneously.",
    q:'It can be inferred from the passage that the earlier assumption among some biologists was that:', opts:['natural selection could produce visible change within a single generation.','evolutionary change happens too slowly to observe within a human lifetime.','beak shape is unrelated to diet.','droughts have no impact on bird populations.'], a:1, exp:'Kalimat "operates so gradually that its effects are essentially invisible within a human lifetime" menyiratkan asumsi lama bahwa evolusi terlalu lambat untuk diamati.' },
  { cat:'reading', lvl:'hard', passageId:'finches', passage:"When a small population of finches arrived on the Galápagos Islands millions of years ago, they encountered an environment strikingly different from anything their ancestors had known on the South American mainland. Free from many of the predators and competitors that had constrained their diet, the finches began to diversify rapidly, a process biologists now call adaptive radiation. Over successive generations, natural selection favored individuals whose beak shapes were best suited to the particular food sources available on each island. On islands where hard seeds were abundant, birds with thick, powerful beaks capable of cracking tough shells thrived, while their thinner-beaked relatives struggled to find enough to eat. On islands where insects or soft fruit predominated, slender, pointed beaks proved more advantageous.\n\nWhat makes this case particularly instructive is not merely that the finches changed, but how quickly the change occurred relative to the vast timescales typically associated with evolution. Researchers who have studied the finches for decades have documented measurable shifts in average beak size within a single generation following a severe drought, when only the toughest seeds remained available. This finding challenged an earlier assumption among some biologists that natural selection operates so gradually that its effects are essentially invisible within a human lifetime.\n\nCritics have occasionally argued that the finches represent a special case, unlikely to generalize to other species facing less dramatic environmental pressures. Yet subsequent studies of other organisms, from guppies in Trinidadian streams to lizards on Caribbean islands, have revealed similarly rapid adaptive shifts, suggesting that the finches are not an anomaly but rather a particularly well-documented example of a broader evolutionary principle.\n\nNone of this diminishes the importance of gradual change over geological time, which remains central to understanding how entirely new species arise. Rather, it suggests that evolution operates on multiple timescales simultaneously.",
    q:'The word "anomaly" in the passage is closest in meaning to:', opts:['a common pattern','an unusual exception','a controlled experiment','a gradual process'], a:1, exp:'"Anomaly" berarti sesuatu yang menyimpang dari kebiasaan/kelaziman — sinonimnya "an unusual exception".' },
  { cat:'reading', lvl:'hard', passageId:'finches', passage:"When a small population of finches arrived on the Galápagos Islands millions of years ago, they encountered an environment strikingly different from anything their ancestors had known on the South American mainland. Free from many of the predators and competitors that had constrained their diet, the finches began to diversify rapidly, a process biologists now call adaptive radiation. Over successive generations, natural selection favored individuals whose beak shapes were best suited to the particular food sources available on each island. On islands where hard seeds were abundant, birds with thick, powerful beaks capable of cracking tough shells thrived, while their thinner-beaked relatives struggled to find enough to eat. On islands where insects or soft fruit predominated, slender, pointed beaks proved more advantageous.\n\nWhat makes this case particularly instructive is not merely that the finches changed, but how quickly the change occurred relative to the vast timescales typically associated with evolution. Researchers who have studied the finches for decades have documented measurable shifts in average beak size within a single generation following a severe drought, when only the toughest seeds remained available. This finding challenged an earlier assumption among some biologists that natural selection operates so gradually that its effects are essentially invisible within a human lifetime.\n\nCritics have occasionally argued that the finches represent a special case, unlikely to generalize to other species facing less dramatic environmental pressures. Yet subsequent studies of other organisms, from guppies in Trinidadian streams to lizards on Caribbean islands, have revealed similarly rapid adaptive shifts, suggesting that the finches are not an anomaly but rather a particularly well-documented example of a broader evolutionary principle.\n\nNone of this diminishes the importance of gradual change over geological time, which remains central to understanding how entirely new species arise. Rather, it suggests that evolution operates on multiple timescales simultaneously.",
    q:'What is the primary purpose of the final paragraph?', opts:['To argue that gradual evolution theory is incorrect.','To clarify that rapid adaptation and gradual species formation both play roles in evolution.','To introduce a new species of finch.','To criticize researchers who study finches.'], a:1, exp:'Paragraf terakhir menegaskan bahwa perubahan cepat dan perubahan bertahap sama-sama berperan dalam evolusi, bukan saling meniadakan.' },

  { cat:'reading', lvl:'hard', passageId:'industrial', passage:"The rapid growth of cities during the nineteenth century was one of the most visible consequences of industrialization, yet the process was far messier and more contested than textbook summaries sometimes suggest. As factories multiplied in urban centers, they created enormous demand for labor, drawing large numbers of rural workers away from agricultural life. For many of these migrants, the move promised higher wages than farming could offer, but it also meant adapting to unfamiliar and often harsh conditions: overcrowded housing, unsanitary water supplies, and workdays that could stretch to fourteen hours or more.\n\nCity governments, most of which had been designed to manage populations a fraction of their new size, initially struggled to respond. Basic infrastructure such as sewage systems, clean water delivery, and organized waste removal lagged years behind population growth in many industrial cities, contributing to repeated outbreaks of disease. It was not until these public health crises became impossible to ignore that municipal authorities began investing seriously in infrastructure, often prompted more by fear of epidemics spreading to wealthier neighborhoods than by concern for the poor alone.\n\nLabor conditions within factories generated their own set of tensions. Workers, lacking legal protections that are taken for granted today, began organizing collectively to demand shorter hours, safer conditions, and fairer pay. Over time, sustained pressure from labor movements, combined with growing public sympathy following well-publicized workplace disasters, gradually pushed governments toward regulating working conditions.\n\nIt would be a mistake to view industrial urbanization as a simple story of progress steadily improving life for everyone involved. For a significant stretch of the nineteenth century, conditions for many urban workers arguably worsened before the reforms that we now associate with industrial-era progress finally took hold.",
    q:'What is the main point of the passage?', opts:['Industrialization immediately improved city life for all residents.','The growth of industrial cities brought both economic opportunity and serious hardship before conditions eventually improved.','City governments successfully prevented disease outbreaks from the start.','Factory workers had no interest in organizing for better conditions.'], a:1, exp:'Gagasan utama: pertumbuhan kota industri membawa peluang sekaligus kesulitan besar, sebelum akhirnya kondisi membaik.' },
  { cat:'reading', lvl:'hard', passageId:'industrial', passage:"The rapid growth of cities during the nineteenth century was one of the most visible consequences of industrialization, yet the process was far messier and more contested than textbook summaries sometimes suggest. As factories multiplied in urban centers, they created enormous demand for labor, drawing large numbers of rural workers away from agricultural life. For many of these migrants, the move promised higher wages than farming could offer, but it also meant adapting to unfamiliar and often harsh conditions: overcrowded housing, unsanitary water supplies, and workdays that could stretch to fourteen hours or more.\n\nCity governments, most of which had been designed to manage populations a fraction of their new size, initially struggled to respond. Basic infrastructure such as sewage systems, clean water delivery, and organized waste removal lagged years behind population growth in many industrial cities, contributing to repeated outbreaks of disease. It was not until these public health crises became impossible to ignore that municipal authorities began investing seriously in infrastructure, often prompted more by fear of epidemics spreading to wealthier neighborhoods than by concern for the poor alone.\n\nLabor conditions within factories generated their own set of tensions. Workers, lacking legal protections that are taken for granted today, began organizing collectively to demand shorter hours, safer conditions, and fairer pay. Over time, sustained pressure from labor movements, combined with growing public sympathy following well-publicized workplace disasters, gradually pushed governments toward regulating working conditions.\n\nIt would be a mistake to view industrial urbanization as a simple story of progress steadily improving life for everyone involved. For a significant stretch of the nineteenth century, conditions for many urban workers arguably worsened before the reforms that we now associate with industrial-era progress finally took hold.",
    q:'According to the passage, what initially motivated city governments to invest in infrastructure?', opts:['Requests from factory owners','Fear of disease spreading to wealthier areas','A sudden increase in tax revenue','Pressure from rural landowners'], a:1, exp:'Teks menyebutkan pemerintah kota terdorong lebih karena takut wabah menyebar ke lingkungan kaya, bukan semata kepedulian pada kaum miskin.' },
  { cat:'reading', lvl:'hard', passageId:'industrial', passage:"The rapid growth of cities during the nineteenth century was one of the most visible consequences of industrialization, yet the process was far messier and more contested than textbook summaries sometimes suggest. As factories multiplied in urban centers, they created enormous demand for labor, drawing large numbers of rural workers away from agricultural life. For many of these migrants, the move promised higher wages than farming could offer, but it also meant adapting to unfamiliar and often harsh conditions: overcrowded housing, unsanitary water supplies, and workdays that could stretch to fourteen hours or more.\n\nCity governments, most of which had been designed to manage populations a fraction of their new size, initially struggled to respond. Basic infrastructure such as sewage systems, clean water delivery, and organized waste removal lagged years behind population growth in many industrial cities, contributing to repeated outbreaks of disease. It was not until these public health crises became impossible to ignore that municipal authorities began investing seriously in infrastructure, often prompted more by fear of epidemics spreading to wealthier neighborhoods than by concern for the poor alone.\n\nLabor conditions within factories generated their own set of tensions. Workers, lacking legal protections that are taken for granted today, began organizing collectively to demand shorter hours, safer conditions, and fairer pay. Over time, sustained pressure from labor movements, combined with growing public sympathy following well-publicized workplace disasters, gradually pushed governments toward regulating working conditions.\n\nIt would be a mistake to view industrial urbanization as a simple story of progress steadily improving life for everyone involved. For a significant stretch of the nineteenth century, conditions for many urban workers arguably worsened before the reforms that we now associate with industrial-era progress finally took hold.",
    q:'What can be inferred about legal protections for workers during this period?', opts:['They were comprehensive and well enforced.','They were largely absent, prompting workers to organize collectively.','They existed only for factory owners.','They had been in place since the start of industrialization.'], a:1, exp:'Teks menyebutkan pekerja "lacking legal protections", sehingga mereka berorganisasi sendiri — menyiratkan perlindungan hukum saat itu masih minim.' },
  { cat:'reading', lvl:'hard', passageId:'industrial', passage:"The rapid growth of cities during the nineteenth century was one of the most visible consequences of industrialization, yet the process was far messier and more contested than textbook summaries sometimes suggest. As factories multiplied in urban centers, they created enormous demand for labor, drawing large numbers of rural workers away from agricultural life. For many of these migrants, the move promised higher wages than farming could offer, but it also meant adapting to unfamiliar and often harsh conditions: overcrowded housing, unsanitary water supplies, and workdays that could stretch to fourteen hours or more.\n\nCity governments, most of which had been designed to manage populations a fraction of their new size, initially struggled to respond. Basic infrastructure such as sewage systems, clean water delivery, and organized waste removal lagged years behind population growth in many industrial cities, contributing to repeated outbreaks of disease. It was not until these public health crises became impossible to ignore that municipal authorities began investing seriously in infrastructure, often prompted more by fear of epidemics spreading to wealthier neighborhoods than by concern for the poor alone.\n\nLabor conditions within factories generated their own set of tensions. Workers, lacking legal protections that are taken for granted today, began organizing collectively to demand shorter hours, safer conditions, and fairer pay. Over time, sustained pressure from labor movements, combined with growing public sympathy following well-publicized workplace disasters, gradually pushed governments toward regulating working conditions.\n\nIt would be a mistake to view industrial urbanization as a simple story of progress steadily improving life for everyone involved. For a significant stretch of the nineteenth century, conditions for many urban workers arguably worsened before the reforms that we now associate with industrial-era progress finally took hold.",
    q:'The word "lagged" in the passage is closest in meaning to:', opts:['advanced ahead of','fell behind','were destroyed by','increased rapidly with'], a:1, exp:'"Lagged" berarti tertinggal / gagal mengejar — sinonimnya "fell behind".' },
  { cat:'reading', lvl:'hard', passageId:'industrial', passage:"The rapid growth of cities during the nineteenth century was one of the most visible consequences of industrialization, yet the process was far messier and more contested than textbook summaries sometimes suggest. As factories multiplied in urban centers, they created enormous demand for labor, drawing large numbers of rural workers away from agricultural life. For many of these migrants, the move promised higher wages than farming could offer, but it also meant adapting to unfamiliar and often harsh conditions: overcrowded housing, unsanitary water supplies, and workdays that could stretch to fourteen hours or more.\n\nCity governments, most of which had been designed to manage populations a fraction of their new size, initially struggled to respond. Basic infrastructure such as sewage systems, clean water delivery, and organized waste removal lagged years behind population growth in many industrial cities, contributing to repeated outbreaks of disease. It was not until these public health crises became impossible to ignore that municipal authorities began investing seriously in infrastructure, often prompted more by fear of epidemics spreading to wealthier neighborhoods than by concern for the poor alone.\n\nLabor conditions within factories generated their own set of tensions. Workers, lacking legal protections that are taken for granted today, began organizing collectively to demand shorter hours, safer conditions, and fairer pay. Over time, sustained pressure from labor movements, combined with growing public sympathy following well-publicized workplace disasters, gradually pushed governments toward regulating working conditions.\n\nIt would be a mistake to view industrial urbanization as a simple story of progress steadily improving life for everyone involved. For a significant stretch of the nineteenth century, conditions for many urban workers arguably worsened before the reforms that we now associate with industrial-era progress finally took hold.",
    q:'Why does the author include the final paragraph?', opts:['To summarize statistics about city populations.','To caution against viewing industrial urbanization as a straightforward story of progress.','To argue that industrialization should never have happened.','To describe a specific strike in detail.'], a:1, exp:'Paragraf terakhir memperingatkan pembaca agar tidak melihat urbanisasi industri sebagai kisah kemajuan yang sederhana dan lurus.' },

  { cat:'reading', lvl:'hard', passageId:'memory', passage:"Long before neuroscientists could observe the brain directly, psychologists had already begun questioning a common intuition: that memory functions something like a video recorder, faithfully storing experiences for later playback. Decades of research have instead revealed memory to be a reconstructive process, one in which the brain assembles a plausible account of the past using fragments of stored information combined with expectations, assumptions, and even suggestions encountered after the original event.\n\nOne of the most striking demonstrations of this reconstructive quality comes from studies in which researchers exposed participants to a simulated event and later asked them a series of questions, some of which subtly introduced false details. A significant proportion of participants later recalled the false details as though they had witnessed them directly, expressing genuine confidence in memories that had never actually occurred. This phenomenon has significant implications for fields such as criminal justice, where eyewitness testimony has historically carried substantial weight despite being, according to this research, more malleable than most people assume.\n\nIt would be misleading, however, to conclude that memory is simply unreliable in every respect. Certain types of memories, particularly those tied to strong emotional significance, tend to be recalled with greater consistency over time, even if some peripheral details remain vulnerable to distortion.\n\nUnderstanding memory as reconstructive rather than reproductive does not diminish its importance; if anything, it highlights how remarkable the process is. Rather than storing every experience in exhaustive detail, the brain appears to prioritize efficiency, retaining the gist of experiences while filling in gaps as needed. This efficiency, however, comes at the cost of occasional inaccuracy.",
    q:'What is the main point of the passage?', opts:['Memory works exactly like a video recording device.','Memory is a reconstructive process that balances efficiency with occasional inaccuracy.','Emotional memories are always completely inaccurate.','Neuroscience has proven that memory cannot be studied scientifically.'], a:1, exp:'Gagasan utama: memori adalah proses rekonstruktif yang menyeimbangkan efisiensi dengan potensi ketidakakuratan.' },
  { cat:'reading', lvl:'hard', passageId:'memory', passage:"Long before neuroscientists could observe the brain directly, psychologists had already begun questioning a common intuition: that memory functions something like a video recorder, faithfully storing experiences for later playback. Decades of research have instead revealed memory to be a reconstructive process, one in which the brain assembles a plausible account of the past using fragments of stored information combined with expectations, assumptions, and even suggestions encountered after the original event.\n\nOne of the most striking demonstrations of this reconstructive quality comes from studies in which researchers exposed participants to a simulated event and later asked them a series of questions, some of which subtly introduced false details. A significant proportion of participants later recalled the false details as though they had witnessed them directly, expressing genuine confidence in memories that had never actually occurred. This phenomenon has significant implications for fields such as criminal justice, where eyewitness testimony has historically carried substantial weight despite being, according to this research, more malleable than most people assume.\n\nIt would be misleading, however, to conclude that memory is simply unreliable in every respect. Certain types of memories, particularly those tied to strong emotional significance, tend to be recalled with greater consistency over time, even if some peripheral details remain vulnerable to distortion.\n\nUnderstanding memory as reconstructive rather than reproductive does not diminish its importance; if anything, it highlights how remarkable the process is. Rather than storing every experience in exhaustive detail, the brain appears to prioritize efficiency, retaining the gist of experiences while filling in gaps as needed. This efficiency, however, comes at the cost of occasional inaccuracy.",
    q:'In the study described, what happened when researchers introduced false details through questions?', opts:['Participants immediately recognized the details as false.','Many participants later recalled the false details as real, with genuine confidence.','Participants refused to answer further questions.','The false details had no effect on participants\' memories.'], a:1, exp:'Teks menyebutkan banyak partisipan kemudian mengingat detail palsu itu seolah nyata, dengan keyakinan penuh.' },
  { cat:'reading', lvl:'hard', passageId:'memory', passage:"Long before neuroscientists could observe the brain directly, psychologists had already begun questioning a common intuition: that memory functions something like a video recorder, faithfully storing experiences for later playback. Decades of research have instead revealed memory to be a reconstructive process, one in which the brain assembles a plausible account of the past using fragments of stored information combined with expectations, assumptions, and even suggestions encountered after the original event.\n\nOne of the most striking demonstrations of this reconstructive quality comes from studies in which researchers exposed participants to a simulated event and later asked them a series of questions, some of which subtly introduced false details. A significant proportion of participants later recalled the false details as though they had witnessed them directly, expressing genuine confidence in memories that had never actually occurred. This phenomenon has significant implications for fields such as criminal justice, where eyewitness testimony has historically carried substantial weight despite being, according to this research, more malleable than most people assume.\n\nIt would be misleading, however, to conclude that memory is simply unreliable in every respect. Certain types of memories, particularly those tied to strong emotional significance, tend to be recalled with greater consistency over time, even if some peripheral details remain vulnerable to distortion.\n\nUnderstanding memory as reconstructive rather than reproductive does not diminish its importance; if anything, it highlights how remarkable the process is. Rather than storing every experience in exhaustive detail, the brain appears to prioritize efficiency, retaining the gist of experiences while filling in gaps as needed. This efficiency, however, comes at the cost of occasional inaccuracy.",
    q:'What does the passage suggest about eyewitness testimony in criminal justice?', opts:['It is completely unreliable and should never be used.','It may carry more certainty in courtrooms than the malleability of memory actually warrants.','It is unaffected by how questions are phrased.','It has never been studied by researchers.'], a:1, exp:'Ini soal inferensi: testimoni saksi mata sering dianggap sangat meyakinkan di pengadilan, padahal riset menunjukkan memori lebih mudah berubah dari yang diasumsikan.' },
  { cat:'reading', lvl:'hard', passageId:'memory', passage:"Long before neuroscientists could observe the brain directly, psychologists had already begun questioning a common intuition: that memory functions something like a video recorder, faithfully storing experiences for later playback. Decades of research have instead revealed memory to be a reconstructive process, one in which the brain assembles a plausible account of the past using fragments of stored information combined with expectations, assumptions, and even suggestions encountered after the original event.\n\nOne of the most striking demonstrations of this reconstructive quality comes from studies in which researchers exposed participants to a simulated event and later asked them a series of questions, some of which subtly introduced false details. A significant proportion of participants later recalled the false details as though they had witnessed them directly, expressing genuine confidence in memories that had never actually occurred. This phenomenon has significant implications for fields such as criminal justice, where eyewitness testimony has historically carried substantial weight despite being, according to this research, more malleable than most people assume.\n\nIt would be misleading, however, to conclude that memory is simply unreliable in every respect. Certain types of memories, particularly those tied to strong emotional significance, tend to be recalled with greater consistency over time, even if some peripheral details remain vulnerable to distortion.\n\nUnderstanding memory as reconstructive rather than reproductive does not diminish its importance; if anything, it highlights how remarkable the process is. Rather than storing every experience in exhaustive detail, the brain appears to prioritize efficiency, retaining the gist of experiences while filling in gaps as needed. This efficiency, however, comes at the cost of occasional inaccuracy.",
    q:'The word "malleable" in the passage is closest in meaning to:', opts:['permanent and fixed','easily shaped or altered','completely accurate','impossible to study'], a:1, exp:'"Malleable" berarti mudah dibentuk/diubah — sinonimnya "easily shaped or altered".' },
  { cat:'reading', lvl:'hard', passageId:'memory', passage:"Long before neuroscientists could observe the brain directly, psychologists had already begun questioning a common intuition: that memory functions something like a video recorder, faithfully storing experiences for later playback. Decades of research have instead revealed memory to be a reconstructive process, one in which the brain assembles a plausible account of the past using fragments of stored information combined with expectations, assumptions, and even suggestions encountered after the original event.\n\nOne of the most striking demonstrations of this reconstructive quality comes from studies in which researchers exposed participants to a simulated event and later asked them a series of questions, some of which subtly introduced false details. A significant proportion of participants later recalled the false details as though they had witnessed them directly, expressing genuine confidence in memories that had never actually occurred. This phenomenon has significant implications for fields such as criminal justice, where eyewitness testimony has historically carried substantial weight despite being, according to this research, more malleable than most people assume.\n\nIt would be misleading, however, to conclude that memory is simply unreliable in every respect. Certain types of memories, particularly those tied to strong emotional significance, tend to be recalled with greater consistency over time, even if some peripheral details remain vulnerable to distortion.\n\nUnderstanding memory as reconstructive rather than reproductive does not diminish its importance; if anything, it highlights how remarkable the process is. Rather than storing every experience in exhaustive detail, the brain appears to prioritize efficiency, retaining the gist of experiences while filling in gaps as needed. This efficiency, however, comes at the cost of occasional inaccuracy.",
    q:'What is the purpose of the paragraph beginning "It would be misleading"?', opts:['To argue that memory research is flawed.','To qualify the earlier claim by noting that not all memories are equally unreliable.','To introduce a new study on false memories.','To conclude that emotional memories are always distorted.'], a:1, exp:'Paragraf ini membatasi klaim sebelumnya dengan menjelaskan bahwa tidak semua jenis memori sama-sama rentan terhadap distorsi.' },

  // ===== LISTENING (simulated with browser text-to-speech) =====
  { cat:'listening', lvl:'easy', audio:'The seminar on climate change will begin at nine thirty in the morning in the main auditorium.',
    q:'What time does the seminar begin?', opts:['9:00','9:30','10:30','9:15'], a:1, exp:'Audio menyebutkan "nine thirty in the morning" (9:30 pagi).' },
  { cat:'listening', lvl:'medium', audio:'Maria decided to major in biology after volunteering at a local hospital during her summer vacation.',
    q:'What did Maria decide to study?', opts:['Chemistry','Biology','Medicine','Nursing'], a:1, exp:'Audio menyebutkan Maria memilih jurusan biologi.' },
  { cat:'listening', lvl:'easy', audio:'Due to heavy traffic, the shuttle bus to the campus will be delayed by twenty minutes.',
    q:'Why is the shuttle bus delayed?', opts:['Mechanical problem','Heavy traffic','Driver absence','Bad weather'], a:1, exp:'Audio menyebutkan penyebab keterlambatan adalah kemacetan lalu lintas.' },
  { cat:'listening', lvl:'easy', audio:'Students who wish to apply for the scholarship must submit their application before the end of March.',
    q:'What is the deadline mentioned?', opts:['End of January','End of February','End of March','End of April'], a:2, exp:'Audio menyebutkan batas waktu adalah akhir bulan Maret.' },
  { cat:'listening', lvl:'medium', audio:'The library will be closed on Sunday for annual maintenance and will reopen on Monday morning.',
    q:'When will the library reopen?', opts:['Sunday afternoon','Monday morning','Tuesday','It will not reopen'], a:1, exp:'Audio menyebutkan perpustakaan akan buka kembali Senin pagi.' },

  // --- Longer mini-lecture / conversation (iBT-style listening, 3 questions per clip) ---
  { cat:'listening', lvl:'hard', passageId:'procrastination', audio:"Today I want to talk briefly about why some students struggle with procrastination even when they clearly understand the consequences of delaying their work. Research suggests that procrastination isn't primarily about poor time management, as many people assume. Instead, it's often driven by emotional regulation: people delay tasks that trigger uncomfortable feelings such as anxiety or self-doubt. Interestingly, studies have found that people who are more skilled at managing their emotions in other areas of life tend to procrastinate less, even if their actual time-management skills are no better than everyone else's.",
    q:'According to the lecture, what is procrastination primarily driven by?', opts:['Poor time-management skills','Emotional regulation and avoiding uncomfortable feelings','Lack of intelligence','Having too much free time'], a:1, exp:'Audio menyebutkan penundaan lebih banyak didorong oleh regulasi emosi, bukan sekadar manajemen waktu yang buruk.' },
  { cat:'listening', lvl:'hard', passageId:'procrastination', audio:"Today I want to talk briefly about why some students struggle with procrastination even when they clearly understand the consequences of delaying their work. Research suggests that procrastination isn't primarily about poor time management, as many people assume. Instead, it's often driven by emotional regulation: people delay tasks that trigger uncomfortable feelings such as anxiety or self-doubt. Interestingly, studies have found that people who are more skilled at managing their emotions in other areas of life tend to procrastinate less, even if their actual time-management skills are no better than everyone else's.",
    q:'What did the studies mentioned in the lecture find about people skilled at managing emotions?', opts:['They have better time-management skills than others.','They tend to procrastinate less, even without better time-management skills.','They never feel anxiety.','They procrastinate more than average.'], a:1, exp:'Audio menyebutkan mereka cenderung lebih sedikit menunda, meski keterampilan manajemen waktunya tidak lebih baik.' },
  { cat:'listening', lvl:'hard', passageId:'procrastination', audio:"Today I want to talk briefly about why some students struggle with procrastination even when they clearly understand the consequences of delaying their work. Research suggests that procrastination isn't primarily about poor time management, as many people assume. Instead, it's often driven by emotional regulation: people delay tasks that trigger uncomfortable feelings such as anxiety or self-doubt. Interestingly, studies have found that people who are more skilled at managing their emotions in other areas of life tend to procrastinate less, even if their actual time-management skills are no better than everyone else's.",
    q:'What can be inferred about the common assumption regarding procrastination mentioned in the lecture?', opts:['It is confirmed by the research described.','It is challenged by the research, which points to emotional causes instead.','It has never been studied before.','It applies only to students, not adults.'], a:1, exp:'Ini soal inferensi: asumsi umum (soal manajemen waktu) dibantah oleh riset yang justru menunjuk penyebab emosional.' },
  { cat:'listening', lvl:'hard', passageId:'advisor', audio:"A student is talking to her academic advisor. Student: I'm thinking about switching my major from economics to environmental science, but I'm worried it will delay my graduation. Advisor: That's a fair concern, but if you take two summer courses next year, you could still graduate on time, since several of your economics credits will count toward the environmental science requirements. Student: That's a relief. I was worried I'd have to start almost from scratch.",
    q:'Why is the student considering talking to her advisor?', opts:['She wants to drop out of school.','She is considering switching her major and is worried about graduating on time.','She failed a course.','She wants to change her summer job.'], a:1, exp:'Audio menyebutkan mahasiswi mempertimbangkan pindah jurusan dan khawatir soal kelulusan tepat waktu.' },
  { cat:'listening', lvl:'hard', passageId:'advisor', audio:"A student is talking to her academic advisor. Student: I'm thinking about switching my major from economics to environmental science, but I'm worried it will delay my graduation. Advisor: That's a fair concern, but if you take two summer courses next year, you could still graduate on time, since several of your economics credits will count toward the environmental science requirements. Student: That's a relief. I was worried I'd have to start almost from scratch.",
    q:'According to the advisor, how can the student stay on track to graduate on time?', opts:['By taking two summer courses next year.','By switching back to economics.','By taking a full extra year.','By dropping all her current credits.'], a:0, exp:'Penasihat menyarankan mengambil dua mata kuliah musim panas tahun depan agar tetap lulus tepat waktu.' },
  { cat:'listening', lvl:'hard', passageId:'advisor', audio:"A student is talking to her academic advisor. Student: I'm thinking about switching my major from economics to environmental science, but I'm worried it will delay my graduation. Advisor: That's a fair concern, but if you take two summer courses next year, you could still graduate on time, since several of your economics credits will count toward the environmental science requirements. Student: That's a relief. I was worried I'd have to start almost from scratch.",
    q:'What can be inferred about the student\'s reaction at the end of the conversation?', opts:['She is more anxious than before.','She feels relieved because switching majors won\'t be as difficult as she feared.','She decided not to switch her major.','She is confused by the advisor\'s answer.'], a:1, exp:'Kalimat "That\'s a relief" menunjukkan ia merasa lega karena pindah jurusan ternyata tidak sesulit yang ia khawatirkan.' },
];

const TOAFL_QUESTIONS = [
  // Catatan struktur: TOAFL asli terdiri dari 3 bagian resmi — Istima', Qawaid/Tarkib,
  // dan Qira'ah. Kosakata (Mufradat) di sini TIDAK lagi jadi section terpisah,
  // melainkan diuji dalam konteks kalimat di bagian Qira'ah (lihat "vocabulary in
  // context" di bawah), sesuai format tes aslinya. Untuk hafalan kosakata murni,
  // pakai menu Belajar → Flashcard.

  // ===== TARAKIB / QAWA'ID (Grammar) =====
  { cat:'grammar', lvl:'medium', q:'Kata "كِتَابٌ" dalam kalimat "هَذَا كِتَابٌ جَدِيدٌ" berkedudukan sebagai apa?', opts:['Mubtada','Khabar','Fa\'il','Maf\'ul bih'], a:1, exp:'"هَذَا" adalah mubtada (subjek), sedangkan "كِتَابٌ جَدِيدٌ" adalah khabar (predikat/keterangan).' },
  { cat:'grammar', lvl:'easy', q:'Tanda i\'rab rafa\' untuk isim mufrad (kata tunggal) adalah:', opts:['Fathah','Dhammah','Kasrah','Sukun'], a:1, exp:'Tanda asli i\'rab rafa\' pada isim mufrad adalah dhammah (ـُ).' },
  { cat:'grammar', lvl:'hard', q:'Bentuk jamak salim (untuk laki-laki) dari kata "مُسْلِمٌ" adalah:', opts:['مُسْلِمَاتٌ','مُسْلِمُونَ','مُسْلِمَتَانِ','مُسْلِمٌ'], a:1, exp:'Jamak mudzakkar salim dari "مُسْلِمٌ" adalah "مُسْلِمُونَ" (menambahkan وْنَ).' },
  { cat:'grammar', lvl:'medium', q:'Kalimat "كَتَبَ الطَّالِبُ الدَّرْسَ" (dimulai dengan kata kerja) tergolong jumlah:', opts:['Ismiyyah','Fi\'liyyah','Syarthiyyah','Istifhamiyyah'], a:1, exp:'Jumlah fi\'liyyah adalah kalimat yang diawali dengan fi\'il (kata kerja), seperti "كَتَبَ" di sini.' },
  { cat:'grammar', lvl:'easy', q:'Dhamir (kata ganti) untuk "kami / kita" dalam bahasa Arab adalah:', opts:['أَنَا','نَحْنُ','أَنْتَ','هُمْ'], a:1, exp:'"نَحْنُ" artinya kami/kita, dhamir untuk orang pertama jamak.' },
  { cat:'grammar', lvl:'easy', q:'Fi\'il "ذَهَبَ" artinya adalah:', opts:['Menulis','Pergi','Makan','Minum'], a:1, exp:'"ذَهَبَ" (dzahaba) artinya pergi.' },
  { cat:'grammar', lvl:'medium', q:'Huruf jar yang berarti "di dalam" adalah:', opts:['عَلَى','فِي','إِلَى','مِنْ'], a:1, exp:'"فِي" berarti "di dalam / di".' },
  { cat:'grammar', lvl:'hard', q:'Bentuk jamak taksir dari "بَيْتٌ" (rumah) adalah:', opts:['بُيُوتٌ','بَيْتَانِ','بَيْتُونَ','أَبْيَاتٌ'], a:0, exp:'Jamak taksir dari "بَيْتٌ" adalah "بُيُوتٌ" (rumah-rumah).' },
  { cat:'grammar', lvl:'easy', q:'Kata tanya "مَنْ" digunakan untuk menanyakan:', opts:['Waktu','Orang (siapa)','Tempat','Benda'], a:1, exp:'"مَنْ" berarti "siapa", dipakai untuk menanyakan orang.' },
  { cat:'grammar', lvl:'easy', q:'Kata tanya "مَتَى" digunakan untuk menanyakan:', opts:['Tempat','Waktu (kapan)','Orang','Sebab'], a:1, exp:'"مَتَى" berarti "kapan", dipakai untuk menanyakan waktu.' },
  { cat:'grammar', lvl:'medium', q:'Fi\'il mudhari\' (bentuk sedang/akan) dari "كَتَبَ" adalah:', opts:['يَكْتُبُ','كَاتِبٌ','مَكْتُوبٌ','اُكْتُبْ'], a:0, exp:'Fi\'il mudhari\' dari "كَتَبَ" adalah "يَكْتُبُ" (sedang/akan menulis).' },
  { cat:'grammar', lvl:'hard', q:'Isim yang menunjukkan tempat terjadinya suatu perbuatan disebut:', opts:['Isim fa\'il','Isim maf\'ul','Isim makan','Isim alat'], a:2, exp:'Isim makan adalah isim yang menunjukkan tempat terjadinya suatu perbuatan.' },
  { cat:'grammar', lvl:'medium', q:'Fi\'il amr (kata perintah) dari "كَتَبَ" adalah:', opts:['يَكْتُبُ','اُكْتُبْ','كَاتِبٌ','مَكْتُوبٌ'], a:1, exp:'Fi\'il amr dari "كَتَبَ" adalah "اُكْتُبْ" (tulislah).' },
  { cat:'grammar', lvl:'medium', rtl:true, q:'أَيْنَ الْمَكْتَبَةُ؟ — kalimat ini berarti:', opts:['Kapan perpustakaan?','Di mana perpustakaan?','Apa itu perpustakaan?','Siapa di perpustakaan?'], a:1, exp:'"أَيْنَ" berarti "di mana", jadi kalimat ini bertanya lokasi perpustakaan.' },
  { cat:'grammar', lvl:'easy', q:'Huruf athaf (penghubung) yang berarti "dan" adalah:', opts:['أَوْ','وَ','لَكِنْ','ثُمَّ'], a:1, exp:'"وَ" adalah huruf athaf yang berarti "dan".' },
  { cat:'grammar', lvl:'hard', q:'Kata sifat (na\'at) yang tepat untuk melengkapi "طَالِبٌ ___" (mahasiswa yang rajin) adalah:', opts:['مُجْتَهِدٌ','مُجْتَهِدَةٌ','مُجْتَهِدُونَ','مُجْتَهِدَتَانِ'], a:0, exp:'Na\'at harus sesuai man\'ut dalam jenis dan jumlah. "طَالِبٌ" tunggal mudzakkar, jadi na\'at-nya "مُجْتَهِدٌ".' },
  { cat:'grammar', lvl:'hard', q:'Bentuk fi\'il majhul (pasif) jamak yang tepat untuk melengkapi: "الطُّلَّابُ الَّذِينَ نَجَحُوا ___ بِجَائِزَةٍ" (para mahasiswa yang lulus ___ hadiah)?', opts:['أَعْطَوْا','أُعْطُوا','يُعْطِي','أَعْطَى'], a:1, exp:'Fi\'il majhul (pasif) untuk subjek jamak "diberi" adalah "أُعْطُوا" (mereka diberi).' },
  { cat:'grammar', lvl:'hard', q:'Lengkapi kalimat pengandaian: "لَوْ ذَاكَرْتُ جَيِّدًا ___ فِي الِامْتِحَانِ" (andaikan aku belajar dengan baik, niscaya aku ___ dalam ujian).', opts:['نَجَحْتُ','لَنَجَحْتُ','سَأَنْجَحُ','أَنْجَحُ'], a:1, exp:'Setelah "لَوْ" (andaikan), jawab syarat memakai "لَـ" + fi\'il madhi: "لَنَجَحْتُ" (niscaya aku akan lulus).' },
  { cat:'grammar', lvl:'medium', q:'Isim tafdhil (bentuk perbandingan "lebih") dari "كَبِيرٌ" (besar) adalah:', opts:['أَكْبَرُ','كَبِيرَةٌ','كِبَارٌ','مُكَبَّرٌ'], a:0, exp:'Isim tafdhil dari "كَبِيرٌ" adalah "أَكْبَرُ" (lebih besar), mengikuti pola أَفْعَلُ.' },
  { cat:'grammar', lvl:'medium', q:'Manakah susunan idhafah (frasa kepemilikan) yang benar untuk arti "buku milik guru"?', opts:['كِتَابُ الْمُدَرِّسِ','الْكِتَابُ مُدَرِّسٌ','كِتَابٌ الْمُدَرِّسُ','الْمُدَرِّسُ كِتَابٌ'], a:0, exp:'Susunan idhafah: mudhaf ("كِتَابُ", tanpa alif-lam) diikuti mudhaf ilaih ("الْمُدَرِّسِ", majrur/kasrah).' },
  { cat:'grammar', lvl:'medium', q:'Fi\'il "شَرِبَ" (minum) dalam bentuk mudhari\' untuk dhamir "أَنَا" (saya) menjadi:', opts:['أَشْرَبُ','يَشْرَبُ','تَشْرَبُ','نَشْرَبُ'], a:0, exp:'Untuk dhamir "أَنَا", fi\'il mudhari\' memakai awalan hamzah: "أَشْرَبُ" (saya minum).' },

  // ===== QIRA'AH (Reading) =====
  // Kosakata (Mufradat) sekarang diuji dalam konteks kalimat di sini, bukan section terpisah,
  // sesuai format TOAFL asli.
  { cat:'reading', lvl:'easy', rtl:true, q:'ذَهَبَ الطَّالِبُ إِلَى الْمَكْتَبَةِ لِقِرَاءَةِ الْكُتُبِ الْجَدِيدَةِ.<br>Apa arti kata yang digarisbawahi "جَدِيدَةِ" pada kalimat di atas?', opts:['Lama','Baru','Rusak','Mahal'], a:1, exp:'"جَدِيدَةِ" (jadīdah) artinya baru.' },
  { cat:'reading', lvl:'easy', rtl:true, q:'اِشْتَرَتْ سَلْمَى فُسْتَانًا جَمِيلًا مِنَ السُّوقِ.<br>Apa arti kata "جَمِيلًا" pada kalimat di atas?', opts:['Jelek','Mahal','Indah / cantik','Besar'], a:2, exp:'"جَمِيلًا" (jamīlan) artinya indah/cantik.' },
  { cat:'reading', lvl:'medium', rtl:true, q:'الطَّرِيقُ إِلَى الْمَطَارِ بَعِيدٌ جِدًّا مِنْ هُنَا.<br>Apa arti kata "بَعِيدٌ" pada kalimat di atas?', opts:['Dekat','Jauh','Sempit','Lurus'], a:1, exp:'"بَعِيدٌ" (ba\'īd) artinya jauh.' },
  { cat:'reading', lvl:'medium', rtl:true, q:'هَذَا الرَّجُلُ مَشْغُولٌ دَائِمًا بِعَمَلِهِ.<br>Apa arti kata "مَشْغُولٌ" pada kalimat di atas?', opts:['Santai','Sibuk','Sakit','Lapar'], a:1, exp:'"مَشْغُولٌ" (masyghūl) artinya sibuk.' },
  { cat:'reading', lvl:'medium', rtl:true, q:'تَعِيشُ هَذِهِ الْقَرْيَةُ فِي جَوٍّ هَادِئٍ بَعِيدٍ عَنِ الضَّجِيجِ.<br>Apa arti kata "هَادِئٍ" pada kalimat di atas?', opts:['Ribut','Tenang','Panas','Gelap'], a:1, exp:'"هَادِئٍ" (hādi\') artinya tenang.' },
  { cat:'reading', lvl:'hard', rtl:true, q:'أَصْبَحَ التَّاجِرُ غَنِيًّا بَعْدَ سَنَوَاتٍ مِنَ الْعَمَلِ الشَّاقِّ.<br>Apa arti kata "غَنِيًّا" pada kalimat di atas?', opts:['Miskin','Kaya','Terkenal','Sakit'], a:1, exp:'"غَنِيًّا" (ghaniyyan) artinya kaya.' },
  { cat:'reading', lvl:'hard', rtl:true, q:'كَانَ الِامْتِحَانُ صَعْبًا جِدًّا حَتَّى بَكَى بَعْضُ الطُّلَّابِ.<br>Apa arti kata "صَعْبًا" pada kalimat di atas?', opts:['Mudah','Sulit','Singkat','Panjang'], a:1, exp:'"صَعْبًا" (sha\'ban) artinya sulit.' },
  { cat:'reading', lvl:'hard', rtl:true, q:'شَرِبَ الْمَرِيضُ الدَّوَاءَ لِأَنَّهُ كَانَ ضَعِيفًا.<br>Apa arti kata "ضَعِيفًا" pada kalimat di atas?', opts:['Kuat','Lemah','Sehat','Bahagia'], a:1, exp:'"ضَعِيفًا" (dha\'īfan) artinya lemah.' },

  { cat:'reading', lvl:'hard', rtl:true, passageId:'jalur-sutra', passage:'فِي الْعُصُورِ الْقَدِيمَةِ، كَانَ التُّجَّارُ يَنْتَقِلُونَ مِنْ بَلَدٍ إِلَى بَلَدٍ عَبْرَ طُرُقٍ طَوِيلَةٍ تُعْرَفُ بِطَرِيقِ الْحَرِيرِ، حَامِلِينَ مَعَهُمُ الْبَضَائِعَ وَالْأَفْكَارَ وَالْعَادَاتِ الْجَدِيدَةَ. لَمْ يَكُنْ هَذَا الطَّرِيقُ مُخَصَّصًا لِنَقْلِ الْحَرِيرِ فَقَطْ، بَلْ كَانَ أَيْضًا وَسِيلَةً لِانْتِقَالِ الْعِلْمِ وَالثَّقَافَةِ بَيْنَ الشُّعُوبِ الْمُخْتَلِفَةِ. وَبِفَضْلِ هَذَا التَّبَادُلِ، تَعَلَّمَتْ شُعُوبٌ كَثِيرَةٌ صِنَاعَاتٍ جَدِيدَةً لَمْ تَكُنْ تَعْرِفُهَا مِنْ قَبْلُ.',
    translit:'Terjemahan: Pada zaman dahulu, para pedagang berpindah dari satu negeri ke negeri lain melalui jalur panjang yang dikenal dengan Jalur Sutra, membawa bersama mereka barang dagangan, ide-ide, dan kebiasaan baru. Jalur ini tidak dikhususkan hanya untuk mengangkut sutra, tetapi juga menjadi sarana perpindahan ilmu dan budaya antar bangsa yang berbeda. Berkat pertukaran ini, banyak bangsa mempelajari industri baru yang sebelumnya tidak mereka kenal.',
    q:'Menurut teks, apa yang dibawa para pedagang selain barang dagangan?', opts:['Senjata dan tentara','Ide-ide dan kebiasaan baru','Hewan peliharaan','Uang logam kuno'], a:1, exp:'Teks menyebutkan mereka membawa "الْبَضَائِعَ وَالْأَفْكَارَ وَالْعَادَاتِ الْجَدِيدَةَ" — barang, ide-ide, dan kebiasaan baru.' },
  { cat:'reading', lvl:'hard', rtl:true, passageId:'jalur-sutra', passage:'فِي الْعُصُورِ الْقَدِيمَةِ، كَانَ التُّجَّارُ يَنْتَقِلُونَ مِنْ بَلَدٍ إِلَى بَلَدٍ عَبْرَ طُرُقٍ طَوِيلَةٍ تُعْرَفُ بِطَرِيقِ الْحَرِيرِ، حَامِلِينَ مَعَهُمُ الْبَضَائِعَ وَالْأَفْكَارَ وَالْعَادَاتِ الْجَدِيدَةَ. لَمْ يَكُنْ هَذَا الطَّرِيقُ مُخَصَّصًا لِنَقْلِ الْحَرِيرِ فَقَطْ، بَلْ كَانَ أَيْضًا وَسِيلَةً لِانْتِقَالِ الْعِلْمِ وَالثَّقَافَةِ بَيْنَ الشُّعُوبِ الْمُخْتَلِفَةِ. وَبِفَضْلِ هَذَا التَّبَادُلِ، تَعَلَّمَتْ شُعُوبٌ كَثِيرَةٌ صِنَاعَاتٍ جَدِيدَةً لَمْ تَكُنْ تَعْرِفُهَا مِنْ قَبْلُ.',
    translit:'Terjemahan: Pada zaman dahulu, para pedagang berpindah dari satu negeri ke negeri lain melalui jalur panjang yang dikenal dengan Jalur Sutra, membawa bersama mereka barang dagangan, ide-ide, dan kebiasaan baru. Jalur ini tidak dikhususkan hanya untuk mengangkut sutra, tetapi juga menjadi sarana perpindahan ilmu dan budaya antar bangsa yang berbeda. Berkat pertukaran ini, banyak bangsa mempelajari industri baru yang sebelumnya tidak mereka kenal.',
    q:'Apa fungsi utama Jalur Sutra menurut teks?', opts:['Hanya untuk mengangkut sutra','Sarana pertukaran barang, ilmu, dan budaya','Jalur militer semata','Tempat tinggal para pedagang'], a:1, exp:'Teks menyebutkan jalur ini juga menjadi "وَسِيلَةً لِانْتِقَالِ الْعِلْمِ وَالثَّقَافَةِ" — sarana perpindahan ilmu dan budaya.' },
  { cat:'reading', lvl:'hard', rtl:true, passageId:'jalur-sutra', passage:'فِي الْعُصُورِ الْقَدِيمَةِ، كَانَ التُّجَّارُ يَنْتَقِلُونَ مِنْ بَلَدٍ إِلَى بَلَدٍ عَبْرَ طُرُقٍ طَوِيلَةٍ تُعْرَفُ بِطَرِيقِ الْحَرِيرِ، حَامِلِينَ مَعَهُمُ الْبَضَائِعَ وَالْأَفْكَارَ وَالْعَادَاتِ الْجَدِيدَةَ. لَمْ يَكُنْ هَذَا الطَّرِيقُ مُخَصَّصًا لِنَقْلِ الْحَرِيرِ فَقَطْ، بَلْ كَانَ أَيْضًا وَسِيلَةً لِانْتِقَالِ الْعِلْمِ وَالثَّقَافَةِ بَيْنَ الشُّعُوبِ الْمُخْتَلِفَةِ. وَبِفَضْلِ هَذَا التَّبَادُلِ، تَعَلَّمَتْ شُعُوبٌ كَثِيرَةٌ صِنَاعَاتٍ جَدِيدَةً لَمْ تَكُنْ تَعْرِفُهَا مِنْ قَبْلُ.',
    translit:'Terjemahan: Pada zaman dahulu, para pedagang berpindah dari satu negeri ke negeri lain melalui jalur panjang yang dikenal dengan Jalur Sutra, membawa bersama mereka barang dagangan, ide-ide, dan kebiasaan baru. Jalur ini tidak dikhususkan hanya untuk mengangkut sutra, tetapi juga menjadi sarana perpindahan ilmu dan budaya antar bangsa yang berbeda. Berkat pertukaran ini, banyak bangsa mempelajari industri baru yang sebelumnya tidak mereka kenal.',
    q:'Apa yang bisa disimpulkan (inferensi) dari kalimat terakhir teks tersebut?', opts:['Pertukaran budaya tidak membawa manfaat apa pun','Bangsa-bangsa berkembang berkat pertukaran ilmu dan industri baru','Semua bangsa menolak budaya asing','Jalur Sutra hanya digunakan satu kali'], a:1, exp:'Kalimat terakhir menyiratkan banyak bangsa berkembang karena mempelajari industri baru lewat pertukaran ini — ini soal inferensi, bukan detail langsung.' },

  { cat:'reading', lvl:'easy', rtl:true, passage:'اِسْمِي أَحْمَدُ. أَنَا طَالِبٌ فِي الْجَامِعَةِ. أَذْهَبُ إِلَى الْجَامِعَةِ كُلَّ يَوْمٍ صَبَاحًا. أُحِبُّ قِرَاءَةَ الْكُتُبِ فِي الْمَكْتَبَةِ.',
    translit:'Terjemahan: Namaku Ahmad. Aku mahasiswa di universitas. Aku pergi ke universitas setiap hari pagi. Aku suka membaca buku di perpustakaan.',
    q:'Apa status Ahmad menurut teks?', opts:['Guru','Mahasiswa','Dokter','Petani'], a:1, exp:'Teks menyebutkan "أَنَا طَالِبٌ فِي الْجَامِعَةِ" — Aku mahasiswa di universitas.' },
  { cat:'reading', lvl:'easy', rtl:true, passage:'اِسْمِي أَحْمَدُ. أَنَا طَالِبٌ فِي الْجَامِعَةِ. أَذْهَبُ إِلَى الْجَامِعَةِ كُلَّ يَوْمٍ صَبَاحًا. أُحِبُّ قِرَاءَةَ الْكُتُبِ فِي الْمَكْتَبَةِ.',
    translit:'Terjemahan: Namaku Ahmad. Aku mahasiswa di universitas. Aku pergi ke universitas setiap hari pagi. Aku suka membaca buku di perpustakaan.',
    q:'Kapan Ahmad pergi ke universitas?', opts:['Malam hari','Sore hari','Pagi hari','Siang hari'], a:2, exp:'Teks menyebutkan "كُلَّ يَوْمٍ صَبَاحًا" — setiap hari pagi.' },
  { cat:'reading', lvl:'medium', rtl:true, passage:'هَذِهِ مَدِينَةٌ كَبِيرَةٌ وَجَمِيلَةٌ. فِيهَا أَسْوَاقٌ كَثِيرَةٌ وَمَسَاجِدُ قَدِيمَةٌ. يَأْتِي إِلَيْهَا السُّيَّاحُ مِنْ كُلِّ مَكَانٍ.',
    translit:'Terjemahan: Ini adalah kota yang besar dan indah. Di dalamnya ada banyak pasar dan masjid-masjid tua. Para wisatawan datang ke sana dari setiap tempat.',
    q:'Bagaimana kondisi kota yang digambarkan?', opts:['Kecil dan sepi','Besar dan indah','Rusak dan kotor','Baru dibangun'], a:1, exp:'Teks menyebutkan "مَدِينَةٌ كَبِيرَةٌ وَجَمِيلَةٌ" — kota yang besar dan indah.' },
  { cat:'reading', lvl:'medium', rtl:true, passage:'هَذِهِ مَدِينَةٌ كَبِيرَةٌ وَجَمِيلَةٌ. فِيهَا أَسْوَاقٌ كَثِيرَةٌ وَمَسَاجِدُ قَدِيمَةٌ. يَأْتِي إِلَيْهَا السُّيَّاحُ مِنْ كُلِّ مَكَانٍ.',
    translit:'Terjemahan: Ini adalah kota yang besar dan indah. Di dalamnya ada banyak pasar dan masjid-masjid tua. Para wisatawan datang ke sana dari setiap tempat.',
    q:'Siapa yang datang ke kota tersebut menurut teks?', opts:['Pedagang saja','Wisatawan','Tentara','Petani'], a:1, exp:'Teks menyebutkan "يَأْتِي إِلَيْهَا السُّيَّاحُ" — para wisatawan datang ke sana.' },
  { cat:'reading', lvl:'medium', rtl:true, passage:'الْأُسْرَةُ مُهِمَّةٌ جِدًّا فِي حَيَاةِ الْإِنْسَانِ. الْأَبُ وَالْأُمُّ يُرَبِّيَانِ أَوْلَادَهُمَا بِالْحُبِّ وَالصَّبْرِ. الْأَوْلَادُ يَحْتَرِمُونَ وَالِدَيْهِمْ.',
    translit:'Terjemahan: Keluarga sangat penting dalam kehidupan manusia. Ayah dan ibu mendidik anak-anak mereka dengan cinta dan kesabaran. Anak-anak menghormati kedua orang tua mereka.',
    q:'Siapa yang mendidik anak-anak menurut teks?', opts:['Guru','Ayah dan ibu','Tetangga','Teman'], a:1, exp:'Teks menyebutkan "الْأَبُ وَالْأُمُّ يُرَبِّيَانِ أَوْلَادَهُمَا" — ayah dan ibu mendidik anak-anak mereka.' },
  { cat:'reading', lvl:'hard', rtl:true, passage:'الْأُسْرَةُ مُهِمَّةٌ جِدًّا فِي حَيَاةِ الْإِنْسَانِ. الْأَبُ وَالْأُمُّ يُرَبِّيَانِ أَوْلَادَهُمَا بِالْحُبِّ وَالصَّبْرِ. الْأَوْلَادُ يَحْتَرِمُونَ وَالِدَيْهِمْ.',
    translit:'Terjemahan: Keluarga sangat penting dalam kehidupan manusia. Ayah dan ibu mendidik anak-anak mereka dengan cinta dan kesabaran. Anak-anak menghormati kedua orang tua mereka.',
    q:'Bagaimana sikap anak-anak terhadap orang tua mereka?', opts:['Mengabaikan','Menghormati','Menjauhi','Melawan'], a:1, exp:'Teks menyebutkan "الْأَوْلَادُ يَحْتَرِمُونَ وَالِدَيْهِمْ" — anak-anak menghormati kedua orang tua mereka.' },
  { cat:'reading', lvl:'hard', rtl:true, passage:'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ لَا يَرَاهُ إِلَّا الْمَرْضَى. لِذَلِكَ يَجِبُ عَلَيْنَا أَنْ نَحْفَظَ صِحَّتَنَا بِالرِّيَاضَةِ وَالْأَكْلِ الصِّحِّيِّ.',
    translit:'Terjemahan: Kesehatan adalah mahkota di atas kepala orang-orang sehat yang hanya bisa dilihat oleh orang-orang sakit. Oleh karena itu kita wajib menjaga kesehatan kita dengan olahraga dan makanan sehat.',
    q:'Menurut teks, bagaimana cara menjaga kesehatan?', opts:['Tidur saja','Olahraga dan makan sehat','Minum obat','Tidak bekerja'], a:1, exp:'Teks menyebutkan menjaga kesehatan dengan "الرِّيَاضَةِ وَالْأَكْلِ الصِّحِّيِّ" — olahraga dan makanan sehat.' },
  { cat:'reading', lvl:'hard', rtl:true, passage:'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ لَا يَرَاهُ إِلَّا الْمَرْضَى. لِذَلِكَ يَجِبُ عَلَيْنَا أَنْ نَحْفَظَ صِحَّتَنَا بِالرِّيَاضَةِ وَالْأَكْلِ الصِّحِّيِّ.',
    translit:'Terjemahan: Kesehatan adalah mahkota di atas kepala orang-orang sehat yang hanya bisa dilihat oleh orang-orang sakit. Oleh karena itu kita wajib menjaga kesehatan kita dengan olahraga dan makanan sehat.',
    q:'Apa maksud ungkapan "kesehatan adalah mahkota" pada teks?', opts:['Kesehatan tidak berharga','Kesehatan sangat berharga','Kesehatan mudah didapat','Kesehatan tidak penting'], a:1, exp:'Ungkapan ini adalah kiasan bahwa kesehatan itu sangat berharga, seperti mahkota.' },

  // ===== ISTIMA' (Listening — simulated with browser text-to-speech, Arabic) =====
  { cat:'listening', lvl:'easy', rtl:true, audio:'يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ صَبَاحًا.', audioLang:'ar-SA',
    translit:'Terjemahan audio: Pelajaran dimulai pukul delapan pagi.',
    q:'Pukul berapa pelajaran dimulai menurut audio?', opts:['7 pagi','8 pagi','9 pagi','10 pagi'], a:1, exp:'Audio menyebutkan "السَّاعَةِ الثَّامِنَةِ صَبَاحًا" — pukul delapan pagi.' },
  { cat:'listening', lvl:'medium', rtl:true, audio:'ذَهَبَتْ فَاطِمَةُ إِلَى السُّوقِ لِشِرَاءِ الْفَوَاكِهِ.', audioLang:'ar-SA',
    translit:'Terjemahan audio: Fatimah pergi ke pasar untuk membeli buah-buahan.',
    q:'Fatimah pergi ke pasar untuk apa?', opts:['Membeli buku','Membeli buah-buahan','Membeli baju','Membeli obat'], a:1, exp:'Audio menyebutkan "لِشِرَاءِ الْفَوَاكِهِ" — untuk membeli buah-buahan.' },
  { cat:'listening', lvl:'easy', rtl:true, audio:'الطَّقْسُ الْيَوْمَ بَارِدٌ جِدًّا فَلَا تَنْسَ مِعْطَفَكَ.', audioLang:'ar-SA',
    translit:'Terjemahan audio: Cuaca hari ini sangat dingin, jangan lupa mantelmu.',
    q:'Bagaimana cuaca hari ini menurut audio?', opts:['Panas','Dingin','Hujan','Berangin'], a:1, exp:'Audio menyebutkan "بَارِدٌ جِدًّا" — sangat dingin.' },
  { cat:'listening', lvl:'medium', rtl:true, audio:'سَتُقَامُ الِامْتِحَانَاتُ النِّهَائِيَّةُ فِي شَهْرِ يُونِيُو.', audioLang:'ar-SA',
    translit:'Terjemahan audio: Ujian akhir akan diadakan pada bulan Juni.',
    q:'Kapan ujian akhir akan diadakan menurut audio?', opts:['Mei','Juni','Juli','Agustus'], a:1, exp:'Audio menyebutkan "شَهْرِ يُونِيُو" — bulan Juni.' },
  { cat:'listening', lvl:'easy', rtl:true, audio:'أَغْلَقَتِ الْمَكْتَبَةُ أَبْوَابَهَا بِسَبَبِ الْعُطْلَةِ الرَّسْمِيَّةِ.', audioLang:'ar-SA',
    translit:'Terjemahan audio: Perpustakaan menutup pintunya karena hari libur resmi.',
    q:'Mengapa perpustakaan tutup menurut audio?', opts:['Renovasi','Libur resmi','Kehabisan buku','Kebakaran'], a:1, exp:'Audio menyebutkan "بِسَبَبِ الْعُطْلَةِ الرَّسْمِيَّةِ" — karena hari libur resmi.' },
];

/* ---------------- TOEFL iBT: Speaking & Writing practice prompts -----------------
   Tidak ada penilaian AI otomatis di website statis seperti ini, jadi bagian ini
   dibuat sebagai LATIHAN MANDIRI: ada prompt, waktu persiapan/menulis, kotak teks
   untuk mencatat/menulis, dan checklist evaluasi diri di akhir — bukan soal pilihan
   ganda yang dinilai benar/salah. */

const TOEFL_IBT_SPEAKING = [
  { cat:'speaking', lvl:'hard', prompt:'Some people prefer to study alone, while others prefer to study in groups. Which do you prefer and why? Give specific reasons and details in your response.', prepSeconds:15, respSeconds:45,
    checklist:['Menjawab pertanyaan secara langsung di kalimat pertama','Memberi minimal 2 alasan konkret','Menggunakan contoh pribadi atau spesifik','Berbicara/menulis dengan lancar tanpa jeda panjang','Kalimat penutup yang merangkum pendapat'] },
  { cat:'speaking', lvl:'hard', prompt:'Describe a teacher who has had a positive influence on your life. Explain what made this teacher memorable.', prepSeconds:15, respSeconds:45,
    checklist:['Menyebutkan siapa orangnya dengan jelas','Memberi contoh spesifik, bukan pernyataan umum','Menjelaskan dampak/pengaruhnya secara jelas','Struktur: pembuka - isi - penutup','Kosakata bervariasi, tidak mengulang kata yang sama'] },
  { cat:'speaking', lvl:'hard', prompt:'The university is considering whether to extend library hours during exam periods. State your opinion and explain your reasoning.', prepSeconds:20, respSeconds:60,
    checklist:['Menyatakan posisi (setuju/tidak) dengan jelas di awal','Memberi minimal 2 alasan yang saling berkaitan','Mengantisipasi argumen sebaliknya (opsional tapi bagus)','Kalimat penutup yang menegaskan posisi','Durasi bicara/tulisan mengisi hampir seluruh waktu yang ada'] },
  { cat:'speaking', lvl:'hard', prompt:'Summarize how coral bleaching occurs and why rising ocean temperatures are the main cause, using points and examples you know.', prepSeconds:20, respSeconds:60,
    checklist:['Menjelaskan proses bleaching secara berurutan','Menyebutkan penyebab utama (suhu laut meningkat)','Menggunakan istilah yang tepat (algae, coral, dsb.)','Penjelasan runtut dari sebab ke akibat','Tidak mengulang informasi yang sama dua kali'] },
];

const TOEFL_IBT_WRITING = [
  { cat:'writing', lvl:'hard', mode:'independent', prompt:'Do you agree or disagree with the following statement? "Technology has made learning easier than it was in the past." Use specific reasons and examples to support your answer.', minutes:20, minWords:250,
    checklist:['Ada thesis statement yang jelas di paragraf pembuka','Setiap paragraf isi punya satu ide utama (topic sentence)','Ada contoh atau bukti konkret untuk tiap argumen','Ada paragraf penutup yang merangkum pendapat','Jumlah kata mendekati atau melebihi target minimum','Sudah dicek ulang untuk typo dan tata bahasa dasar'] },
  { cat:'writing', lvl:'hard', mode:'independent', prompt:'Some people believe that success comes mainly from hard work, while others believe it comes mainly from opportunity. Which viewpoint do you support? Explain with reasons and examples.', minutes:20, minWords:250,
    checklist:['Ada thesis statement yang jelas di paragraf pembuka','Setiap paragraf isi punya satu ide utama (topic sentence)','Ada contoh atau bukti konkret untuk tiap argumen','Ada paragraf penutup yang merangkum pendapat','Jumlah kata mendekati atau melebihi target minimum','Sudah dicek ulang untuk typo dan tata bahasa dasar'] },
  { cat:'writing', lvl:'hard', mode:'independent', prompt:'Do you agree or disagree with the following statement? "Living in a big city is better than living in a small town." Use specific reasons and examples to support your position.', minutes:20, minWords:250,
    checklist:['Ada thesis statement yang jelas di paragraf pembuka','Setiap paragraf isi punya satu ide utama (topic sentence)','Ada contoh atau bukti konkret untuk tiap argumen','Ada paragraf penutup yang merangkum pendapat','Jumlah kata mendekati atau melebihi target minimum','Sudah dicek ulang untuk typo dan tata bahasa dasar'] },
];

const CATEGORY_LABEL = {
  grammar: 'Struktur & Tata Bahasa',
  error: 'Error Identification (Cari Kesalahan)',
  vocab: 'Kosakata',
  reading: 'Pemahaman Bacaan',
  listening: 'Menyimak',
  speaking: 'Speaking (Latihan Mandiri)',
  writing: 'Writing (Latihan Mandiri)',
};

const DIFFICULTY = {
  easy:     { label:'Santai',  count:15, time:30, lives:3 },
  standard: { label:'Standar', count:20, time:20, lives:3 },
  hard:     { label:'Master',  count:25, time:15, lives:2 },
};

const GRADES = [
  { min:90, title:'DUTA BAHASA', emoji:'🌟' },
  { min:75, title:'TRAVELER ULUNG', emoji:'✈️' },
  { min:60, title:'PENJELAJAH PEMULA', emoji:'🧭' },
  { min:40, title:'BARU LEPAS LANDAS', emoji:'🛫' },
  { min:0,  title:'PERLU LATIHAN LAGI', emoji:'📚' },
];

/* ---------------- Flashcard vocab decks ---------------- */

const VOCAB_DECK = {
  toefl: [
    {w:'meticulous', m:'sangat teliti dan hati-hati terhadap detail'},
    {w:'ambiguous', m:'tidak jelas / bisa ditafsirkan lebih dari satu makna'},
    {w:'reluctant', m:'enggan, tidak mau melakukan sesuatu'},
    {w:'abundant', m:'berlimpah, sangat banyak'},
    {w:'inevitable', m:'pasti terjadi, tidak dapat dihindari'},
    {w:'diminish', m:'berkurang, mengurangi'},
    {w:'candid', m:'berterus terang, jujur'},
    {w:'profound', m:'mendalam, sangat berpengaruh'},
    {w:'tedious', m:'membosankan dan melelahkan'},
    {w:'resilient', m:'tangguh, cepat pulih dari kesulitan'},
    {w:'ubiquitous', m:'ada di mana-mana'},
    {w:'concise', m:'ringkas dan padat'},
    {w:'plausible', m:'masuk akal, dapat dipercaya'},
    {w:'skeptical', m:'ragu-ragu, tidak mudah percaya'},
    {w:'versatile', m:'serbaguna, mudah menyesuaikan diri'},
    {w:'meager', m:'sangat sedikit, tidak memadai'},
    {w:'ambivalent', m:'memiliki perasaan yang bertentangan'},
    {w:'thorough', m:'menyeluruh, teliti'},
    {w:'redundant', m:'berlebihan, tidak perlu'},
    {w:'compelling', m:'meyakinkan, menarik perhatian kuat'},
    {w:'arbitrary', m:'sewenang-wenang, tidak berdasar aturan yang jelas'},
    {w:'coherent', m:'runtut dan masuk akal secara logis'},
    {w:'controversial', m:'menimbulkan perdebatan/kontroversial'},
    {w:'deteriorate', m:'memburuk, menurun kualitasnya'},
    {w:'diverse', m:'beragam'},
    {w:'elaborate', m:'rinci dan terperinci; atau menguraikan sesuatu'},
    {w:'eloquent', m:'fasih berbicara, pandai bertutur kata'},
    {w:'enhance', m:'meningkatkan, memperkuat'},
    {w:'explicit', m:'dinyatakan secara jelas dan tegas'},
    {w:'feasible', m:'dapat dilaksanakan, memungkinkan'},
    {w:'formidable', m:'tangguh dan mengesankan'},
    {w:'hypothesis', m:'hipotesis, dugaan sementara'},
    {w:'impartial', m:'tidak memihak, netral'},
    {w:'inherent', m:'melekat secara alami, bawaan'},
    {w:'innovative', m:'inovatif, penuh terobosan baru'},
    {w:'integral', m:'penting dan tak terpisahkan dari sesuatu'},
    {w:'intricate', m:'rumit, penuh detail'},
    {w:'legitimate', m:'sah, resmi'},
    {w:'mitigate', m:'meredakan, mengurangi dampak buruk'},
    {w:'notable', m:'patut diperhatikan, terkenal'},
    {w:'objective', m:'objektif, tidak bias'},
    {w:'obsolete', m:'usang, tidak terpakai lagi'},
    {w:'optimal', m:'paling baik atau ideal'},
    {w:'peculiar', m:'aneh, khas atau khusus'},
    {w:'perpetual', m:'abadi, berlangsung terus-menerus'},
    {w:'precede', m:'mendahului, terjadi lebih dulu'},
    {w:'prevalent', m:'umum terjadi, lazim'},
    {w:'prominent', m:'menonjol, terkemuka'},
    {w:'rigorous', m:'ketat dan teliti'},
    {w:'sequential', m:'berurutan'},
    {w:'significant', m:'signifikan, penting'},
    {w:'sophisticated', m:'canggih, kompleks'},
    {w:'subsequent', m:'berikutnya, terjadi setelahnya'},
    {w:'substantial', m:'besar atau banyak secara signifikan'},
    {w:'sufficient', m:'cukup, memadai'},
    {w:'tentative', m:'bersifat sementara, belum pasti'},
    {w:'trivial', m:'sepele, tidak penting'},
    {w:'unprecedented', m:'belum pernah terjadi sebelumnya'},
    {w:'viable', m:'dapat berjalan/bertahan, layak dilakukan'},
    {w:'vivid', m:'hidup dan jelas tergambar (deskripsi)'},
  ],
  toafl: [
    {w:'كِتَابٌ', m:'buku'},
    {w:'مَدْرَسَةٌ', m:'sekolah'},
    {w:'طَبِيبٌ', m:'dokter'},
    {w:'سَرِيعٌ', m:'cepat'},
    {w:'جَمِيلٌ', m:'indah / cantik'},
    {w:'بَعِيدٌ', m:'jauh'},
    {w:'كَبِيرٌ', m:'besar'},
    {w:'صَدِيقٌ', m:'teman'},
    {w:'مُهِمٌّ', m:'penting'},
    {w:'جَدِيدٌ', m:'baru'},
    {w:'قَرِيبٌ', m:'dekat'},
    {w:'صَعْبٌ', m:'sulit'},
    {w:'سَهْلٌ', m:'mudah'},
    {w:'نَظِيفٌ', m:'bersih'},
    {w:'قَوِيٌّ', m:'kuat'},
    {w:'ضَعِيفٌ', m:'lemah'},
    {w:'غَنِيٌّ', m:'kaya'},
    {w:'فَقِيرٌ', m:'miskin'},
    {w:'مَشْغُولٌ', m:'sibuk'},
    {w:'هَادِئٌ', m:'tenang'},
    {w:'بَيْتٌ', m:'rumah'},
    {w:'جَامِعَةٌ', m:'universitas'},
    {w:'مُسْتَشْفَى', m:'rumah sakit'},
    {w:'مَسْجِدٌ', m:'masjid'},
    {w:'سُوقٌ', m:'pasar'},
    {w:'مَطَارٌ', m:'bandara'},
    {w:'مَكْتَبَةٌ', m:'perpustakaan'},
    {w:'مَطْعَمٌ', m:'restoran'},
    {w:'حَدِيقَةٌ', m:'taman'},
    {w:'شَارِعٌ', m:'jalan'},
    {w:'سَيَّارَةٌ', m:'mobil'},
    {w:'طَائِرَةٌ', m:'pesawat'},
    {w:'قِطَارٌ', m:'kereta'},
    {w:'مُدَرِّسٌ', m:'guru (laki-laki)'},
    {w:'طَالِبٌ', m:'mahasiswa / murid (laki-laki)'},
    {w:'عَامِلٌ', m:'pekerja'},
    {w:'مُهَنْدِسٌ', m:'insinyur'},
    {w:'مُوَظَّفٌ', m:'pegawai'},
    {w:'فَلَّاحٌ', m:'petani'},
    {w:'تَاجِرٌ', m:'pedagang'},
    {w:'قَلَمٌ', m:'pena'},
    {w:'وَرَقَةٌ', m:'kertas'},
    {w:'حَقِيبَةٌ', m:'tas'},
    {w:'سَاعَةٌ', m:'jam'},
    {w:'مِفْتَاحٌ', m:'kunci'},
    {w:'بَابٌ', m:'pintu'},
    {w:'نَافِذَةٌ', m:'jendela'},
    {w:'طَاوِلَةٌ', m:'meja'},
    {w:'كُرْسِيٌّ', m:'kursi'},
    {w:'مَاءٌ', m:'air'},
    {w:'طَعَامٌ', m:'makanan'},
    {w:'خُبْزٌ', m:'roti'},
    {w:'حَارٌّ', m:'panas'},
    {w:'بَارِدٌ', m:'dingin'},
    {w:'طَوِيلٌ', m:'panjang / tinggi'},
    {w:'قَصِيرٌ', m:'pendek'},
    {w:'ثَقِيلٌ', m:'berat'},
    {w:'خَفِيفٌ', m:'ringan'},
    {w:'مُبَكِّرٌ', m:'awal / pagi-pagi'},
    {w:'مُتَأَخِّرٌ', m:'terlambat'},
  ],
};

/* ---------------- Grammar reference notes ---------------- */

const NOTES = {
  toefl: [
    { title:'Subject-Verb Agreement', body:'"Each / Every / Each of" selalu diikuti kata kerja tunggal. "The number of" dianggap tunggal, sedangkan "A number of" dianggap jamak.', ex:'Each of the students has a book. / The number of visitors has increased.' },
    { title:'Gerund vs Infinitive', body:'Setelah kata kerja tertentu (enjoy, look forward to, avoid, finish) gunakan gerund (V-ing). Setelah kata kerja lain (decide, want, plan) gunakan to-infinitive.', ex:'She enjoys reading. / He decided to leave.' },
    { title:'Conditional Sentences', body:'Type 1 (if + present, will + V1) untuk kemungkinan nyata. Type 2 (if + past, would + V1) untuk pengandaian sekarang. Type 3 (if + past perfect, would have + V3) untuk pengandaian masa lalu.', ex:'If I had studied harder, I would have passed.' },
    { title:'Inversion', body:'Setelah frasa negatif di awal kalimat (Not only, Hardly, No sooner, Never) susunan subjek-kata kerja dibalik seperti kalimat tanya.', ex:'Not only was she late, but she also forgot her notes.' },
    { title:'Subjunctive Mood', body:'Setelah kata kerja/frasa tertentu (suggest, recommend, insist, it is essential/important that) gunakan bentuk dasar kata kerja, tanpa -s/-ed.', ex:'It is essential that she arrive on time.' },
    { title:'Parallel Structure', body:'Unsur yang disejajarkan dalam daftar atau perbandingan harus memiliki bentuk gramatikal yang sama.', ex:'Benar: She likes reading, writing, and painting. (bukan "to write")' },
    { title:'Countable vs Uncountable Nouns', body:'Kata seperti "information", "advice", "furniture" bersifat uncountable — tidak dijamakkan dan memakai kata kerja tunggal.', ex:'The information was helpful. (bukan "were")' },
    { title:'Comparatives & Superlatives', body:'Gunakan "-er/-est" untuk kata sifat pendek, "more/most" untuk kata sifat panjang. Jangan gabungkan keduanya.', ex:'Benar: easier. Salah: more easier.' },
    { title:'Passive Voice', body:'Dipakai ketika fokus pada objek/tindakan, bukan pelakunya. Bentuk: to be + kata kerja bentuk ketiga (V3).', ex:'The report was submitted yesterday.' },
    { title:'Relative Clauses', body:'"who/whom/which/that/whose" menghubungkan klausa untuk menjelaskan kata benda. "Who" sebagai subjek, "whom" sebagai objek.', ex:'The scientist who discovered this was awarded a prize.' },
    { title:'Modal Verbs untuk Tingkat Keyakinan', body:'"must" untuk yakin sekali, "might/may" untuk kemungkinan, "can\'t" untuk yakin bahwa sesuatu tidak mungkin.', ex:'She must be tired after the long flight.' },
    { title:'Articles (a/an/the)', body:'"a/an" untuk benda yang belum tentu/baru pertama disebut, "the" untuk benda yang sudah spesifik/diketahui bersama.', ex:'I saw a dog. The dog was barking.' },
    { title:'Reported Speech', body:'Saat kalimat langsung diubah menjadi tidak langsung, tense pada umumnya mundur satu tingkat ke bentuk lampau.', ex:'"I am tired," she said. → She said she was tired.' },
    { title:'Preposition of Time & Place', body:'"in" untuk bulan/tahun/tempat luas, "on" untuk hari/tanggal, "at" untuk jam/titik spesifik.', ex:'at 9 a.m., on Monday, in July.' },
    { title:'Causative Verbs', body:'"have/get/make" + objek + V3 (atau to-V) dipakai untuk menyatakan menyuruh orang lain melakukan sesuatu.', ex:'She had her car repaired.' },
  ],
  toafl: [
    { title:'Mubtada & Khabar', body:'Kalimat ismiyyah (nominal) terdiri dari mubtada (subjek, biasanya makrifat) dan khabar (predikat).', ex:'الْكِتَابُ جَدِيدٌ (Buku itu baru)', rtl:true },
    { title:'Jumlah Fi\'liyyah', body:'Kalimat yang diawali fi\'il (kata kerja), diikuti fa\'il (pelaku).', ex:'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ (Ahmad pergi ke pasar)', rtl:true },
    { title:'Dhamir (Kata Ganti)', body:'Dhamir muttasil (melekat pada kata) dan munfasil (berdiri sendiri) menunjukkan pelaku atau kepemilikan.', ex:'كِتَابِي (bukuku) — هُوَ طَالِبٌ (dia seorang mahasiswa)', rtl:true },
    { title:'I\'rab (Perubahan Akhir Kata)', body:'Rafa\' (dhammah) untuk subjek/fa\'il, nashab (fathah) untuk objek/maf\'ul bih, jar (kasrah) setelah huruf jar.', ex:'قَرَأَ الطَّالِبُ الْكِتَابَ', rtl:true },
    { title:'Bentuk Jamak', body:'Jamak mudzakkar salim (ونَ/ينَ), jamak muannats salim (اتٌ), dan jamak taksir (pola tidak beraturan, harus dihafal satu per satu).', ex:'مُسْلِمُونَ — مُسْلِمَاتٌ — كُتُبٌ (jamak dari كِتَابٌ)', rtl:true },
    { title:'Fi\'il Madhi, Mudhari\', Amr', body:'Madhi = bentuk lampau, Mudhari\' = bentuk sedang/akan, Amr = bentuk perintah.', ex:'كَتَبَ (menulis-lampau) — يَكْتُبُ (sedang menulis) — اُكْتُبْ (tulislah!)', rtl:true },
    { title:'Huruf Jar', body:'Kata depan seperti فِي (di dalam), عَلَى (di atas), إِلَى (ke), مِنْ (dari) selalu diikuti isim majrur (berharakat kasrah).', ex:'ذَهَبَ إِلَى الْمَدْرَسَةِ (pergi ke sekolah)', rtl:true },
    { title:'Na\'at & Man\'ut', body:'Kata sifat (na\'at) harus sesuai dengan kata yang disifati (man\'ut) dalam hal jenis, jumlah, dan status makrifat/nakirah.', ex:'طَالِبٌ مُجْتَهِدٌ (mahasiswa yang rajin)', rtl:true },
    { title:'Kaana wa Akhwatuha', body:'كَانَ dan saudara-saudaranya mengubah khabar mubtada menjadi manshub (berharakat fathah).', ex:'كَانَ الطَّقْسُ بَارِدًا (cuacanya dingin)', rtl:true },
    { title:'Inna wa Akhwatuha', body:'إِنَّ dan saudaranya mengubah mubtada menjadi manshub (disebut isim inna), sedangkan khabar tetap marfu\'.', ex:'إِنَّ الْعِلْمَ نُورٌ (sesungguhnya ilmu adalah cahaya)', rtl:true },
    { title:'Fi\'il Mudhari\' Manshub', body:'Setelah huruf nashab (أَنْ، لَنْ، كَيْ), fi\'il mudhari\' menjadi manshub (berharakat fathah).', ex:'لَنْ أَذْهَبَ (aku tidak akan pergi)', rtl:true },
    { title:'Fi\'il Mudhari\' Majzum', body:'Setelah huruf jazm (لَمْ، لَا النَّاهِيَة), fi\'il mudhari\' menjadi majzum (berharakat sukun).', ex:'لَمْ يَذْهَبْ (dia tidak pergi — untuk masa lampau)', rtl:true },
    { title:'Dhamir Muttasil pada Fi\'il', body:'Dhamir yang melekat di akhir fi\'il menunjukkan objek dari perbuatan tersebut.', ex:'قَرَأْتُهُ (aku membacanya) — هُ menunjukkan objek "-nya"', rtl:true },
    { title:'Kalimat Istifham (Tanya)', body:'Memakai huruf/kata tanya seperti هَلْ، أَ، مَا، مَنْ، أَيْنَ، كَيْفَ untuk membentuk kalimat tanya.', ex:'هَلْ أَنْتَ طَالِبٌ؟ (apakah kamu mahasiswa?)', rtl:true },
    { title:'Adawat Syarat (Kata Pengandaian)', body:'إِنْ dan لَوْ dipakai untuk kalimat pengandaian, diikuti fi\'il madhi atau fi\'il mudhari\' majzum.', ex:'إِنْ تَجْتَهِدْ تَنْجَحْ (jika kamu bersungguh-sungguh, kamu akan berhasil)', rtl:true },
  ],
};

/* ---------------- State ---------------- */

const state = {
  testType: null, difficulty: null, playerName: '',
  questions: [], idx: 0, score: 0, lives: 3, streak: 0, bestStreak: 0,
  correctCount: 0, timeLeft: 0, timerId: null, answered: false,
  wrongList: [], categoryStats: {},
};

const learnState = { gate: 'toefl', tab: 'flash', deckOrder: [], fcIndex: 0, spellCorrect:0, spellWrong:0, spellCurrent:null };

/* ---------------- Helpers ---------------- */

const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/* Weighted difficulty pick: prefers questions whose lvl is close to the
   requested tier, but always fills the requested count even if the pool
   for that exact tier is small. */
function pickQuestionsForDifficulty(pool, difficulty, count){
  const levelRank = {easy:0, medium:1, hard:2};
  const target = {easy:0, standard:1, hard:2}[difficulty];
  const scored = pool.map(q=>{
    const lvl = levelRank[q.lvl] ?? 1;
    const dist = Math.abs(lvl - target);
    return { q, key: dist*10 + Math.random() };
  });
  scored.sort((a,b)=>a.key-b.key);
  return shuffle(scored.slice(0, Math.min(count, pool.length)).map(s=>s.q));
}

function showScreen(id){
  $$('.screen').forEach(s=>s.classList.remove('active'));
  $('#'+id).classList.add('active');
  $$('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.nav===id));
  window.scrollTo({top:0, behavior:'smooth'});
}

function updateClock(){
  const now = new Date();
  const days = ['MINGGU','SENIN','SELASA','RABU','KAMIS','JUMAT','SABTU'];
  $('#headerClock').textContent = now.toLocaleTimeString('id-ID', {hour:'2-digit',minute:'2-digit'});
  $('#headerDay').textContent = days[now.getDay()];
}
setInterval(updateClock, 1000*30);

function leaveGame(){
  clearInterval(state.timerId);
  try{ window.speechSynthesis && window.speechSynthesis.cancel(); }catch(e){}
}

/* ---------------- Sound (WebAudio, no assets needed) ---------------- */

let audioCtx = null;
function beep(freqs, dur=0.12, type='sine'){
  try{
    audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
    let t = audioCtx.currentTime;
    freqs.forEach((f)=>{
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t+0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t+dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t+dur);
      t += dur*0.7;
    });
  }catch(e){ /* audio not available, ignore silently */ }
}
const sfx = {
  correct: ()=>beep([660,880,1100],0.1,'triangle'),
  wrong: ()=>beep([300,180],0.16,'sawtooth'),
  start: ()=>beep([440,554,660],0.1,'triangle'),
  finish: ()=>beep([523,659,784,1046],0.14,'triangle'),
  flip: ()=>beep([500],0.05,'square'),
};

/* ---------------- Nav bar ---------------- */

$$('.nav-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    leaveGame();
    const target = btn.dataset.nav;
    showScreen(target);
    if(target === 'screen-learn') initLearnScreen();
    if(target === 'screen-stats') renderStats();
  });
});

/* ---------------- Home screen: selections ---------------- */

let selectedGate = null;
let selectedDiff = 'standard';

$$('.gate-card[data-gate]').forEach(card=>{
  card.addEventListener('click', ()=>{
    $$('.gate-card[data-gate]').forEach(c=>c.classList.remove('selected'));
    card.classList.add('selected');
    selectedGate = card.dataset.gate;
    validateStart();
  });
});

$$('.diff-card[data-diff]').forEach(card=>{
  card.addEventListener('click', ()=>{
    $$('.diff-card[data-diff]').forEach(c=>c.classList.remove('selected'));
    card.classList.add('selected');
    selectedDiff = card.dataset.diff;
    validateStart();
  });
});
document.querySelector('.diff-card[data-diff="standard"]')?.classList.add('selected');

function validateStart(){
  $('#startBtn').disabled = !selectedGate;
  refreshBestStrip();
}

function refreshBestStrip(){
  const strip = $('#bestStrip');
  if(!selectedGate){ strip.textContent=''; return; }
  const best = localStorage.getItem('best_'+selectedGate);
  strip.innerHTML = best ? `Rekor pribadimu di gerbang ini: <b>${best} poin</b>` : 'Belum ada rekor di gerbang ini — jadilah yang pertama!';
}

$('#playerNameInput').addEventListener('input', e=>{ state.playerName = e.target.value.trim(); });
$('#startBtn').addEventListener('click', startGame);

/* ---------------- Game flow ---------------- */

function startGame(){
  if(!selectedGate) return;
  sfx.start();
  state.testType = selectedGate;
  state.difficulty = selectedDiff;
  const diff = DIFFICULTY[selectedDiff];

  if(selectedGate === 'toefl_ibt'){
    state.questions = buildIbtQuestions();
  } else {
    const pool = selectedGate === 'toefl' ? TOEFL_QUESTIONS : TOAFL_QUESTIONS;
    state.questions = pickQuestionsForDifficulty(pool, selectedDiff, diff.count);
  }
  state.idx = 0;
  state.score = 0;
  state.lives = diff.lives;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctCount = 0;
  state.wrongList = [];
  state.categoryStats = {};
  state.openTasksDone = 0;

  const gateLabels = { toefl:'GATE A · TOEFL', toafl:'GATE B · TOAFL', toefl_ibt:'GATE C · TOEFL iBT' };
  $('#gameGateLabel').textContent = gateLabels[selectedGate] || '';
  showScreen('screen-game');
  renderQuestion();
}

/* Build a mixed-skill TOEFL iBT practice session: 2 full long reading passages,
   2 full long listening clips, 1 speaking task, 1 writing task. */
function buildIbtQuestions(){
  const longReading = TOEFL_QUESTIONS.filter(q=>q.cat==='reading' && q.passageId);
  const readingIds = [...new Set(longReading.map(q=>q.passageId))];
  const chosenReadingIds = shuffle(readingIds).slice(0,2);
  const readingQs = chosenReadingIds.flatMap(id=>longReading.filter(q=>q.passageId===id));

  const longListening = TOEFL_QUESTIONS.filter(q=>q.cat==='listening' && q.passageId);
  const listenIds = [...new Set(longListening.map(q=>q.passageId))];
  const chosenListenIds = shuffle(listenIds).slice(0,2);
  const listenQs = chosenListenIds.flatMap(id=>longListening.filter(q=>q.passageId===id));

  const speaking = shuffle(TOEFL_IBT_SPEAKING).slice(0,1);
  const writing = shuffle(TOEFL_IBT_WRITING).slice(0,1);

  return [...readingQs, ...listenQs, ...speaking, ...writing];
}

function renderQuestion(){
  state.answered = false;
  const diff = DIFFICULTY[state.difficulty];
  const q = state.questions[state.idx];
  const total = state.questions.length;

  $('#qIndex').textContent = `Soal ${state.idx+1}/${total}`;
  $('#qScore').innerHTML = `Skor <b>${state.score}</b>`;
  $('#qHearts').textContent = '♥'.repeat(Math.max(0,state.lives)) + '♡'.repeat(Math.max(0, diff.lives-state.lives));
  $('#qStreak').textContent = state.streak>1 ? `🔥 Combo x${state.streak}` : '';

  const progressPct = (state.idx/total)*100;
  $('#planeIcon').style.left = progressPct + '%';

  $('#qTag').textContent = CATEGORY_LABEL[q.cat] || 'Soal';

  if(q.cat === 'speaking' || q.cat === 'writing'){
    $('#qPassage').style.display = 'none';
    $('#qErrorSentence').style.display = 'none';
    $('#listenBtn').style.display = 'none';
    $('#transcriptToggle').style.display = 'none';
    $('#transcriptBox').classList.remove('show');
    $('#qText').style.display = 'none';
    $('#optsWrap').style.display = 'none';
    $('#feedback').className = 'feedback';
    $('#feedback').innerHTML = '';
    if(q.cat === 'speaking') renderSpeakingTask(q); else renderWritingTask(q);
    return;
  }
  $('#qText').style.display = 'block';
  $('#optsWrap').style.display = 'grid';
  $('#openTask').style.display = 'none';

  const passageBox = $('#qPassage');
  if(q.passage){
    passageBox.style.display = 'block';
    passageBox.classList.toggle('rtl', !!q.rtl);
    passageBox.innerHTML = q.rtl
      ? `${q.passage}<span class="translit">${q.translit||''}</span>`
      : q.passage;
  } else {
    passageBox.style.display = 'none';
    passageBox.innerHTML = '';
  }

  const errBox = $('#qErrorSentence');
  if(q.cat === 'error'){
    errBox.style.display = 'block';
    const letters = ['A','B','C','D'];
    errBox.innerHTML = q.opts.map((seg,i)=>`<u><span class="seg-letter">${letters[i]}</span> ${seg}</u>`).join(' ') + '.';
  } else {
    errBox.style.display = 'none';
    errBox.innerHTML = '';
  }

  const listenBtn = $('#listenBtn');
  const transcriptToggle = $('#transcriptToggle');
  const transcriptBox = $('#transcriptBox');
  if(q.audio){
    listenBtn.style.display = 'inline-flex';
    listenBtn.onclick = ()=>speakText(q.audio, q.audioLang || 'en-US');
    transcriptToggle.style.display = 'block';
    transcriptToggle.textContent = 'Tampilkan teks (jika audio tidak terdengar)';
    transcriptBox.classList.remove('show');
    transcriptBox.classList.toggle('rtl', !!q.rtl);
    transcriptBox.innerHTML = q.rtl ? `${q.audio}<br><span style="font-family:'Work Sans',sans-serif;font-size:12px;color:var(--slate-dim);">${q.translit||''}</span>` : q.audio;
    transcriptToggle.onclick = ()=>{
      transcriptBox.classList.toggle('show');
      transcriptToggle.textContent = transcriptBox.classList.contains('show') ? 'Sembunyikan teks' : 'Tampilkan teks (jika audio tidak terdengar)';
    };
  } else {
    listenBtn.style.display = 'none';
    transcriptToggle.style.display = 'none';
    transcriptBox.classList.remove('show');
  }

  const qTextEl = $('#qText');
  qTextEl.innerHTML = q.q;
  qTextEl.classList.toggle('rtl', !!(q.rtl && !q.passage && q.cat!=='error'));

  const optsWrap = $('#optsWrap');
  optsWrap.innerHTML = '';
  const letters = ['A','B','C','D'];
  q.opts.forEach((opt, i)=>{
    const btn = document.createElement('button');
    btn.className = 'opt' + ((q.rtl && !q.passage && q.cat!=='error') ? ' rtl' : '');
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', ()=>selectAnswer(i, btn));
    optsWrap.appendChild(btn);
  });

  $('#feedback').className = 'feedback';
  $('#feedback').innerHTML = '';
  $('#nextBtn').style.display = 'none';

  startTimer(diff.time);
}

/* ---------------- Open-ended Speaking / Writing tasks (ungraded practice) ---------------- */

function renderSpeakingTask(q){
  const box = $('#openTask');
  box.style.display = 'block';
  $('#openPrompt').textContent = q.prompt;
  $('#openTextarea').value = '';
  $('#openTextarea').placeholder = 'Catat poin-poin yang ingin kamu sampaikan (opsional)...';
  $('#openWordCount').textContent = '';
  $('#openChecklist').style.display = 'none';
  $('#openChecklist').innerHTML = '';
  $('#nextBtn').style.display = 'none';

  const actionBtn = $('#openActionBtn');
  actionBtn.style.display = 'inline-block';
  actionBtn.textContent = `Mulai Persiapan (${q.prepSeconds} detik)`;
  $('#openTimerLabel').textContent = 'Bersiap membaca soal. Klik tombol untuk mulai timer persiapan.';

  actionBtn.onclick = ()=>{
    actionBtn.style.display = 'none';
    $('#openTimerLabel').textContent = `Waktu persiapan — susun poin-poin jawabanmu.`;
    startTimer(q.prepSeconds, ()=>{
      $('#openTimerLabel').textContent = `Waktu menjawab — bicarakan/tuliskan jawabanmu sekarang.`;
      startTimer(q.respSeconds, ()=>finishOpenTask(q));
    });
  };
}

function renderWritingTask(q){
  const box = $('#openTask');
  box.style.display = 'block';
  $('#openPrompt').textContent = q.prompt;
  $('#openTextarea').value = '';
  $('#openTextarea').placeholder = 'Tulis esaimu di sini...';
  $('#openChecklist').style.display = 'none';
  $('#openChecklist').innerHTML = '';
  $('#nextBtn').style.display = 'none';

  const updateCount = ()=>{
    const words = $('#openTextarea').value.trim().split(/\s+/).filter(Boolean).length;
    $('#openWordCount').textContent = `${words} kata (target minimal ${q.minWords} kata)`;
  };
  $('#openTextarea').oninput = updateCount;
  updateCount();

  const actionBtn = $('#openActionBtn');
  actionBtn.style.display = 'inline-block';
  actionBtn.textContent = `Mulai Menulis (${q.minutes} menit)`;
  $('#openTimerLabel').textContent = 'Baca dulu soalnya, lalu klik untuk mulai menghitung waktu.';

  actionBtn.onclick = ()=>{
    actionBtn.style.display = 'none';
    $('#openTimerLabel').textContent = 'Waktu menulis berjalan...';
    startTimer(q.minutes*60, ()=>finishOpenTask(q));
  };
}

function finishOpenTask(q){
  state.openTasksDone = (state.openTasksDone||0) + 1;
  $('#openTimerLabel').textContent = 'Waktu selesai. Periksa hasilmu dengan checklist berikut:';
  const cl = $('#openChecklist');
  cl.style.display = 'block';
  cl.innerHTML = (q.checklist||[]).map(item=>`
    <label class="checklist-item">
      <input type="checkbox">
      <span>${item}</span>
    </label>
  `).join('');
  $('#nextBtn').style.display = 'inline-block';
  $('#nextBtn').textContent = (state.idx===state.questions.length-1) ? 'Lihat Hasil' : 'Lanjut ✈️';
  state.answered = true;
}

function speakText(text, lang){
  try{
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }catch(e){ /* TTS unavailable in this browser */ }
}

function startTimer(seconds, onComplete){
  clearInterval(state.timerId);
  state.timeLeft = seconds;
  const fill = $('#timerFill');
  fill.style.transition = 'none';
  fill.style.width = '100%';
  fill.classList.remove('low');
  requestAnimationFrame(()=>{ fill.style.transition='width 1s linear, background .3s ease'; });

  state.timerId = setInterval(()=>{
    state.timeLeft -= 1;
    const pct = Math.max(0,(state.timeLeft/seconds)*100);
    fill.style.width = pct + '%';
    if(state.timeLeft <= Math.ceil(seconds*0.3)) fill.classList.add('low');
    if(state.timeLeft <= 0){
      clearInterval(state.timerId);
      if(onComplete) onComplete();
      else if(!state.answered) selectAnswer(-1, null);
    }
  }, 1000);
}

function selectAnswer(i, btnEl){
  if(state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const q = state.questions[state.idx];
  const correct = i === q.a;
  const allBtns = $$('#optsWrap .opt');
  allBtns.forEach((b,idx)=>{
    b.classList.add('locked');
    if(idx === q.a) b.classList.add('correct');
    if(idx === i && !correct) b.classList.add('wrong');
  });

  const cat = q.cat;
  state.categoryStats[cat] = state.categoryStats[cat] || {correct:0,total:0};
  state.categoryStats[cat].total += 1;

  const fb = $('#feedback');
  if(correct){
    sfx.correct();
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correctCount += 1;
    state.categoryStats[cat].correct += 1;
    const speedBonus = Math.max(0, state.timeLeft) * 2;
    const streakBonus = (state.streak-1) * 5;
    const gained = 100 + speedBonus + streakBonus;
    state.score += gained;
    fb.className = 'feedback show ok';
    fb.innerHTML = `<b>Benar! +${gained} poin</b>${q.exp || ''}`;
  } else {
    sfx.wrong();
    state.streak = 0;
    state.lives -= 1;
    state.wrongList.push(q);
    fb.className = 'feedback show no';
    const label = i===-1 ? 'Waktu habis' : 'Kurang tepat';
    fb.innerHTML = `<b>${label}</b>${q.exp || ''}`;
  }

  $('#qHearts').textContent = '♥'.repeat(Math.max(0,state.lives)) + '♡'.repeat(Math.max(0, DIFFICULTY[state.difficulty].lives-state.lives));
  $('#qScore').innerHTML = `Skor <b>${state.score}</b>`;

  $('#nextBtn').style.display = 'inline-block';
  $('#nextBtn').textContent = (state.lives<=0) ? 'Lihat Hasil' : (state.idx===state.questions.length-1 ? 'Lihat Hasil' : 'Lanjut ✈️');
}

$('#nextBtn').addEventListener('click', ()=>{
  if(state.lives<=0 || state.idx===state.questions.length-1){
    finishGame();
  } else {
    state.idx += 1;
    renderQuestion();
  }
});

$('#quitBtn').addEventListener('click', ()=>{
  leaveGame();
  showScreen('screen-home');
});

/* ---------------- Result screen ---------------- */

function finishGame(){
  leaveGame();
  sfx.finish();
  showScreen('screen-result');

  const gradedQuestions = state.questions.filter(q=>q.cat!=='speaking' && q.cat!=='writing');
  const total = gradedQuestions.length;
  const pct = total ? Math.round((state.correctCount/total)*100) : 0;
  const grade = GRADES.find(g=>pct>=g.min);

  const gateLabels = { toefl:'GATE A · TOEFL', toafl:'GATE B · TOAFL', toefl_ibt:'GATE C · TOEFL iBT' };
  $('#resultGate').textContent = gateLabels[state.testType] || '';
  $('#resultName').textContent = state.playerName ? `Selamat, ${state.playerName}!` : 'Perjalanan selesai!';

  const stamp = $('#stamp');
  stamp.classList.remove('stamped');
  stamp.innerHTML = `${grade.emoji}<br>${grade.title}`;
  void stamp.offsetWidth;
  stamp.classList.add('stamped');

  animateScoreDigits(state.score);
  const openNote = state.openTasksDone ? ` · ${state.openTasksDone} tugas Speaking/Writing diselesaikan (tidak dinilai otomatis)` : '';
  $('#scoreLabelText').textContent = `${pct}% jawaban benar · ${total} soal pilihan ganda${openNote}`;

  $('#statCorrect').textContent = `${state.correctCount}/${total}`;
  $('#statStreak').textContent = state.bestStreak;
  $('#statLives').textContent = Math.max(0,state.lives);

  const bestKey = 'best_'+state.testType;
  const prevBest = parseInt(localStorage.getItem(bestKey) || '0', 10);
  const recordWrap = $('#recordWrap');
  if(state.score > prevBest){
    localStorage.setItem(bestKey, state.score);
    recordWrap.innerHTML = `<span class="new-record">🏆 Rekor pribadi baru!</span>`;
  } else {
    recordWrap.innerHTML = `<span class="best-strip">Rekor pribadimu: <b>${prevBest} poin</b></span>`;
  }

  $('#reviewBtn').style.display = state.wrongList.length ? 'inline-block' : 'none';

  recordAttempt({
    ts: Date.now(), gate: state.testType, difficulty: state.difficulty,
    score: state.score, pct, correct: state.correctCount, total,
    categoryStats: state.categoryStats,
  });
}

function animateScoreDigits(target){
  const digitsWrap = $('#splitScore');
  const str = String(target).padStart(4,'0').split('');
  digitsWrap.innerHTML = str.map(()=>`<div class="digit">0</div>`).join('');
  const els = $$('#splitScore .digit');

  els.forEach((el, i)=>{
    let ticks = 0;
    const maxTicks = 8 + i*3;
    const iv = setInterval(()=>{
      ticks++;
      if(ticks >= maxTicks){
        el.textContent = str[i];
        clearInterval(iv);
      } else {
        el.textContent = Math.floor(Math.random()*10);
      }
    }, 40);
  });
}

$('#playAgainBtn').addEventListener('click', startGame);
$('#changeGateBtn').addEventListener('click', ()=>showScreen('screen-home'));
$('#reviewBtn').addEventListener('click', renderReview);
$('#backFromReviewBtn').addEventListener('click', ()=>showScreen('screen-result'));

/* ---------------- Review screen ---------------- */

function renderReview(){
  showScreen('screen-review');
  const wrap = $('#reviewList');
  wrap.innerHTML = '';
  state.wrongList.forEach(q=>{
    const div = document.createElement('div');
    div.className = 'review-item';
    const qDisplay = q.cat === 'error'
      ? q.opts.map((seg,i)=>`<u>${['A','B','C','D'][i]} ${seg}</u>`).join(' ') + '.'
      : q.q;
    div.innerHTML = `
      <div class="rq ${(q.rtl && !q.passage && q.cat!=='error') ? 'rtl' : ''}">${qDisplay}</div>
      <div class="ra"><b>Jawaban benar:</b> ${q.opts[q.a]}</div>
      <div class="ra">${q.exp || ''}</div>
    `;
    wrap.appendChild(div);
  });
}

/* =========================================================
   BELAJAR (Learn) screen
   ========================================================= */

$$('.diff-card[data-learn-gate]').forEach(card=>{
  card.addEventListener('click', ()=>{
    $$('.diff-card[data-learn-gate]').forEach(c=>c.classList.remove('selected'));
    card.classList.add('selected');
    learnState.gate = card.dataset.learnGate;
    initLearnScreen();
  });
});

$$('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    $$('.tab-btn').forEach(b=>b.classList.remove('active'));
    $$('.tab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    learnState.tab = btn.dataset.tab;
    $('#panel-'+btn.dataset.tab).classList.add('active');
    if(btn.dataset.tab === 'spell') nextSpellQuestion();
  });
});

function initLearnScreen(){
  loadDeck();
  renderNotes();
  if(learnState.tab === 'spell') nextSpellQuestion();
}

/* --- Flashcards --- */

function knownKey(){ return 'known_'+learnState.gate; }
function getKnownSet(){ return new Set(JSON.parse(localStorage.getItem(knownKey())||'[]')); }
function saveKnownSet(set){ localStorage.setItem(knownKey(), JSON.stringify([...set])); }

function loadDeck(){
  const deck = VOCAB_DECK[learnState.gate];
  const known = getKnownSet();
  // unknown words first, known words after — helps focus on what's left to learn
  const unknown = deck.filter(v=>!known.has(v.w));
  const knownArr = deck.filter(v=>known.has(v.w));
  learnState.deckOrder = [...shuffle(unknown), ...shuffle(knownArr)];
  learnState.fcIndex = 0;
  renderFlashcard();
}

function renderFlashcard(){
  const deck = learnState.deckOrder;
  const known = getKnownSet();
  $('#flashProgress').textContent = `${known.size}/${VOCAB_DECK[learnState.gate].length} dihafal`;

  if(deck.length === 0){
    $('#fcWord').textContent = '🎉';
    $('#fcMeaning').textContent = 'Semua kosakata sudah dihafal!';
    return;
  }
  if(learnState.fcIndex >= deck.length) learnState.fcIndex = 0;
  const card = deck[learnState.fcIndex];
  const wordEl = $('#fcWord');
  wordEl.textContent = card.w;
  wordEl.classList.toggle('rtl', learnState.gate==='toafl');
  $('#fcMeaning').textContent = card.m;
  $('#flashcard').classList.remove('flipped');
}

$('#flashcard').addEventListener('click', ()=>{
  sfx.flip();
  $('#flashcard').classList.toggle('flipped');
});

function fcAdvance(){
  learnState.fcIndex += 1;
  if(learnState.fcIndex >= learnState.deckOrder.length) learnState.fcIndex = 0;
  renderFlashcard();
}

$('#fcKnownBtn').addEventListener('click', ()=>{
  const deck = learnState.deckOrder;
  if(!deck.length) return;
  const card = deck[learnState.fcIndex];
  const known = getKnownSet();
  known.add(card.w);
  saveKnownSet(known);
  loadDeck();
});
$('#fcUnknownBtn').addEventListener('click', ()=>{
  const deck = learnState.deckOrder;
  if(!deck.length) return;
  const card = deck[learnState.fcIndex];
  const known = getKnownSet();
  known.delete(card.w);
  saveKnownSet(known);
  fcAdvance();
});
$('#fcResetBtn').addEventListener('click', ()=>{
  saveKnownSet(new Set());
  loadDeck();
});

/* --- Grammar notes --- */

function renderNotes(){
  const wrap = $('#notesList');
  wrap.innerHTML = '';
  NOTES[learnState.gate].forEach(n=>{
    const div = document.createElement('div');
    div.className = 'note-card';
    div.innerHTML = `
      <h4>${n.title}</h4>
      <p>${n.body}</p>
      <span class="ex ${n.rtl?'rtl':''}">${n.ex}</span>
    `;
    wrap.appendChild(div);
  });
}

/* --- Spelling practice --- */

function stripDiacritics(str){
  return str.normalize('NFKC').replace(/[\u064B-\u0652\u0670]/g,'').trim();
}
function normalizeForCompare(str, gate){
  const s = str.trim().toLowerCase();
  return gate === 'toafl' ? stripDiacritics(s) : s;
}

function nextSpellQuestion(){
  const deck = VOCAB_DECK[learnState.gate];
  const card = deck[Math.floor(Math.random()*deck.length)];
  learnState.spellCurrent = card;
  $('#spellMeaning').textContent = card.m;
  const input = $('#spellInput');
  input.value = '';
  input.classList.toggle('rtl', learnState.gate==='toafl');
  input.disabled = false;
  $('#spellFeedback').textContent = '';
  $('#spellFeedback').className = 'spell-feedback';
  $('#spellCheckBtn').style.display = 'inline-block';
  $('#spellNextBtn').style.display = 'none';
  $('#spellProgress').textContent = learnState.gate==='toafl' ? 'Ketik kata bahasa Arab yang sesuai (harakat boleh diabaikan)' : 'Ketik kata bahasa Inggris yang sesuai';
  input.focus();
}

function checkSpelling(){
  const card = learnState.spellCurrent;
  if(!card) return;
  const input = $('#spellInput');
  const userVal = normalizeForCompare(input.value, learnState.gate);
  const answerVal = normalizeForCompare(card.w, learnState.gate);
  const fb = $('#spellFeedback');
  input.disabled = true;
  if(userVal === answerVal){
    sfx.correct();
    learnState.spellCorrect += 1;
    fb.className = 'spell-feedback ok';
    fb.textContent = `✅ Benar! "${card.w}"`;
  } else {
    sfx.wrong();
    learnState.spellWrong += 1;
    fb.className = 'spell-feedback no';
    fb.textContent = `❌ Kurang tepat. Jawaban yang benar: "${card.w}"`;
  }
  $('#spellStats').textContent = `Benar: ${learnState.spellCorrect} · Salah: ${learnState.spellWrong}`;
  $('#spellCheckBtn').style.display = 'none';
  $('#spellNextBtn').style.display = 'inline-block';
}

$('#spellCheckBtn').addEventListener('click', checkSpelling);
$('#spellNextBtn').addEventListener('click', nextSpellQuestion);
$('#spellInput').addEventListener('keydown', e=>{
  if(e.key === 'Enter'){
    if($('#spellCheckBtn').style.display !== 'none') checkSpelling();
    else nextSpellQuestion();
  }
});

/* =========================================================
   STATISTIK (Stats) screen
   ========================================================= */

const HISTORY_KEY = 'history_v1';
const HISTORY_MAX = 50;

function recordAttempt(record){
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  history.push(record);
  while(history.length > HISTORY_MAX) history.shift();
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

function renderStats(){
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  const empty = $('#statsEmpty');
  const content = $('#statsContent');

  if(history.length === 0){
    empty.style.display = 'block';
    content.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  content.style.display = 'block';

  const totalGames = history.length;
  const avgScore = Math.round(history.reduce((s,h)=>s+h.score,0)/totalGames);
  const bestScore = Math.max(...history.map(h=>h.score));
  let sumCorrect=0, sumTotal=0;
  const catAgg = {};
  history.forEach(h=>{
    sumCorrect += h.correct; sumTotal += h.total;
    Object.entries(h.categoryStats||{}).forEach(([cat,v])=>{
      catAgg[cat] = catAgg[cat] || {correct:0,total:0};
      catAgg[cat].correct += v.correct;
      catAgg[cat].total += v.total;
    });
  });
  const overallAcc = sumTotal ? Math.round((sumCorrect/sumTotal)*100) : 0;

  $('#statTotalGames').textContent = totalGames;
  $('#statAvgScore').textContent = avgScore;
  $('#statBestScore').textContent = bestScore;
  $('#statAccuracy').textContent = overallAcc + '%';

  // Weakest category callout
  const catEntries = Object.entries(catAgg).filter(([,v])=>v.total>=2)
    .map(([cat,v])=>({cat, pct: Math.round((v.correct/v.total)*100)}))
    .sort((a,b)=>a.pct-b.pct);
  const weakBox = $('#weakCallout');
  if(catEntries.length){
    const weakest = catEntries[0];
    weakBox.innerHTML = `
      <span>📌 Kategori yang perlu diperkuat: <b>${CATEGORY_LABEL[weakest.cat]||weakest.cat}</b> (${weakest.pct}% benar).</span>
      <button class="btn btn-primary" id="goLearnBtn" style="padding:9px 16px;">Latihan di Belajar</button>
    `;
    $('#goLearnBtn').addEventListener('click', ()=>{
      showScreen('screen-learn');
      initLearnScreen();
    });
  } else {
    weakBox.innerHTML = '';
  }

  renderTrendChart(history);
  renderCategoryBars(catAgg);
  renderHistoryList(history);
}

function renderTrendChart(history){
  const recent = history.slice(-12);
  const svg = $('#trendChart');
  const W = 600, H = 140, pad = 24;
  const n = recent.length;
  const barW = n ? (W - pad*2) / n * 0.6 : 0;
  const gap = n ? (W - pad*2) / n : 0;

  let bars = '';
  recent.forEach((h,i)=>{
    const x = pad + i*gap + (gap-barW)/2;
    const barH = (h.pct/100) * (H - pad*2);
    const y = H - pad - barH;
    bars += `<rect class="bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="2"></rect>`;
    bars += `<text x="${(x+barW/2).toFixed(1)}" y="${H-pad+12}" text-anchor="middle">${h.pct}%</text>`;
  });
  const axisY = H - pad;
  svg.innerHTML = `<line class="axis" x1="${pad}" y1="${axisY}" x2="${W-pad}" y2="${axisY}"></line>${bars}`;
}

function renderCategoryBars(catAgg){
  const wrap = $('#categoryBars');
  wrap.innerHTML = '';
  const entries = Object.entries(catAgg);
  if(!entries.length){ wrap.innerHTML = '<p class="sub">Belum ada data kategori.</p>'; return; }
  entries.sort((a,b)=> (CATEGORY_LABEL[a[0]]||a[0]).localeCompare(CATEGORY_LABEL[b[0]]||b[0]));
  entries.forEach(([cat,v])=>{
    const pct = v.total ? Math.round((v.correct/v.total)*100) : 0;
    const cls = pct < 50 ? 'low' : (pct < 75 ? 'mid' : '');
    const row = document.createElement('div');
    row.className = 'bar-row';
    row.innerHTML = `
      <span class="b-label">${CATEGORY_LABEL[cat]||cat}</span>
      <span class="b-track"><span class="b-fill ${cls}" style="width:${pct}%"></span></span>
      <span class="b-val">${pct}%</span>
    `;
    wrap.appendChild(row);
  });
}

function renderHistoryList(history){
  const wrap = $('#historyList');
  wrap.innerHTML = '';
  history.slice().reverse().forEach(h=>{
    const d = new Date(h.ts);
    const dateStr = d.toLocaleDateString('id-ID', {day:'2-digit',month:'short',year:'numeric'}) + ' ' + d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
    const row = document.createElement('div');
    row.className = 'history-row';
    row.innerHTML = `
      <span class="h-date">${dateStr}</span>
      <span>${h.gate==='toefl'?'Gate A · TOEFL':'Gate B · TOAFL'} · ${DIFFICULTY[h.difficulty]?.label||h.difficulty}</span>
      <span>${h.correct}/${h.total} benar (${h.pct}%)</span>
      <span class="h-score">${h.score} poin</span>
    `;
    wrap.appendChild(row);
  });
}

$('#clearStatsBtn').addEventListener('click', ()=>{
  if(confirm('Hapus semua riwayat statistik? Tindakan ini tidak bisa dibatalkan.')){
    localStorage.removeItem(HISTORY_KEY);
    renderStats();
  }
});

/* ---------------- init ---------------- */
/* ---------------- Theme toggle (dark / light) ---------------- */

function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  $('#themeIcon').textContent = theme === 'light' ? '☀️' : '🌙';
  localStorage.setItem('theme', theme);
}

function initTheme(){
  const saved = localStorage.getItem('theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(saved || (prefersLight ? 'light' : 'dark'));
}

$('#themeToggle').addEventListener('click', ()=>{
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'light' ? 'dark' : 'light');
});

initTheme();
updateClock();
refreshBestStrip();
