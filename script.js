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
];

const TOAFL_QUESTIONS = [
  // ===== MUFRADAT (Vocabulary) =====
  { cat:'vocab', lvl:'easy', rtl:true, q:'كِتَابٌ', opts:['Meja','Buku','Pintu','Rumah'], a:1, exp:'"كِتَابٌ" (kitābun) artinya buku.' },
  { cat:'vocab', lvl:'easy', rtl:true, q:'مَدْرَسَةٌ', opts:['Sekolah','Pasar','Masjid','Kantor'], a:0, exp:'"مَدْرَسَةٌ" (madrasatun) artinya sekolah.' },
  { cat:'vocab', lvl:'easy', rtl:true, q:'طَبِيبٌ', opts:['Petani','Dokter','Guru','Pedagang'], a:1, exp:'"طَبِيبٌ" (thabībun) artinya dokter.' },
  { cat:'vocab', lvl:'medium', rtl:true, q:'سَرِيعٌ', opts:['Lambat','Cepat','Besar','Kecil'], a:1, exp:'"سَرِيعٌ" (sarī\'un) artinya cepat.' },
  { cat:'vocab', lvl:'medium', rtl:true, q:'جَمِيلٌ', opts:['Jelek','Indah / cantik','Tinggi','Rendah'], a:1, exp:'"جَمِيلٌ" (jamīlun) artinya indah atau cantik.' },
  { cat:'vocab', lvl:'medium', rtl:true, q:'بَعِيدٌ', opts:['Dekat','Jauh','Tinggi','Luas'], a:1, exp:'"بَعِيدٌ" (ba\'īdun) artinya jauh.' },
  { cat:'vocab', lvl:'easy', rtl:true, q:'كَبِيرٌ', opts:['Kecil','Besar','Baru','Lama'], a:1, exp:'"كَبِيرٌ" (kabīrun) artinya besar.' },
  { cat:'vocab', lvl:'easy', rtl:true, q:'صَدِيقٌ', opts:['Musuh','Teman','Tetangga','Tamu'], a:1, exp:'"صَدِيقٌ" (shadīqun) artinya teman.' },
  { cat:'vocab', lvl:'hard', rtl:true, q:'مُهِمٌّ', opts:['Tidak penting','Penting','Mudah','Sulit'], a:1, exp:'"مُهِمٌّ" (muhimmun) artinya penting.' },
  { cat:'vocab', lvl:'medium', rtl:true, q:'جَدِيدٌ', opts:['Lama','Baru','Rusak','Bersih'], a:1, exp:'"جَدِيدٌ" (jadīdun) artinya baru.' },
  { cat:'vocab', lvl:'hard', rtl:true, q:'مَشْغُولٌ', opts:['Santai','Sibuk','Tidur','Lapar'], a:1, exp:'"مَشْغُولٌ" (masyghūlun) artinya sibuk.' },
  { cat:'vocab', lvl:'hard', rtl:true, q:'هَادِئٌ', opts:['Ribut','Tenang','Marah','Cepat'], a:1, exp:'"هَادِئٌ" (hādi\'un) artinya tenang.' },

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

  // ===== QIRA'AH (Reading) =====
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

const CATEGORY_LABEL = {
  grammar: 'Struktur & Tata Bahasa',
  error: 'Error Identification (Cari Kesalahan)',
  vocab: 'Kosakata',
  reading: 'Pemahaman Bacaan',
  listening: 'Menyimak',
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
  const pool = selectedGate === 'toefl' ? TOEFL_QUESTIONS : TOAFL_QUESTIONS;

  state.questions = pickQuestionsForDifficulty(pool, selectedDiff, diff.count);
  state.idx = 0;
  state.score = 0;
  state.lives = diff.lives;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctCount = 0;
  state.wrongList = [];
  state.categoryStats = {};

  $('#gameGateLabel').textContent = selectedGate === 'toefl' ? 'GATE A · TOEFL' : 'GATE B · TOAFL';
  showScreen('screen-game');
  renderQuestion();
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
  qTextEl.textContent = q.q;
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

function speakText(text, lang){
  try{
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }catch(e){ /* TTS unavailable in this browser */ }
}

function startTimer(seconds){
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
      if(!state.answered) selectAnswer(-1, null);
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

  const total = state.questions.length;
  const pct = total ? Math.round((state.correctCount/total)*100) : 0;
  const grade = GRADES.find(g=>pct>=g.min);

  $('#resultGate').textContent = state.testType==='toefl' ? 'GATE A · TOEFL' : 'GATE B · TOAFL';
  $('#resultName').textContent = state.playerName ? `Selamat, ${state.playerName}!` : 'Perjalanan selesai!';

  const stamp = $('#stamp');
  stamp.classList.remove('stamped');
  stamp.innerHTML = `${grade.emoji}<br>${grade.title}`;
  void stamp.offsetWidth;
  stamp.classList.add('stamped');

  animateScoreDigits(state.score);
  $('#scoreLabelText').textContent = `${pct}% jawaban benar · ${total} soal`;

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
updateClock();
refreshBestStrip();
