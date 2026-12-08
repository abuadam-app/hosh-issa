/* خدمات البلد - manifest + renderer + OTA. Rebuilt 2026-12-04 after workspace loss. */
window.SVC_SEED = {"v": 10, "ts": "2026-12-05", "services": [{"id": "jobs", "order": 1, "name": "وظايف البلد", "sub": "مصانع ومحلات بتوظف", "shape": "class", "add": "وظيفة", "addtxt": "عايز أضيف وظيفة", "icon": "<rect x=\"2.5\" y=\"7.5\" width=\"19\" height=\"12\" rx=\"3.2\" fill=\"#F7EFE8\"/><path d=\"M8.6 7.5V6.1A2.1 2.1 0 0 1 10.7 4h2.6a2.1 2.1 0 0 1 2.1 2.1v1.4\" stroke=\"#F7EFE8\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M2.5 12.4h19\" stroke=\"#E8893A\" stroke-width=\"1.7\"/><rect x=\"10.4\" y=\"11.1\" width=\"3.2\" height=\"2.8\" rx=\"1\" fill=\"#E8893A\"/>", "empty": "مفيش وظايف منشورة دلوقتي. أول ما مصنع أو محل يبعت وظيفة هتلاقيها هنا.", "cats": [{"k": "factory", "n": "مصانع"}, {"k": "shop", "n": "محلات"}, {"k": "work", "n": "بيدور على شغل"}], "items": []}, {"id": "market", "order": 2, "name": "سوق البلد", "sub": "بيع وشرا مستعمل", "shape": "class", "add": "إعلان", "addtxt": "عايز أبيع حاجة", "icon": "<path d=\"M4.4 8.2h15.2l-1.3 10.6a2.2 2.2 0 0 1-2.2 1.9H7.9a2.2 2.2 0 0 1-2.2-1.9z\" fill=\"#F7EFE8\"/><path d=\"M8.6 8.2V6.6a3.4 3.4 0 0 1 6.8 0v1.6\" stroke=\"#F7EFE8\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"14.2\" r=\"2.4\" fill=\"#E8893A\"/>", "empty": "السوق فاضي دلوقتي. أول ما حد يعرض حاجة هتلاقيها هنا.", "cats": [{"k": "sell", "n": "للبيع"}, {"k": "buy", "n": "مطلوب"}, {"k": "free", "n": "هدية"}], "items": []}, {"id": "emergency", "order": 3, "name": "أرقام الطوارئ", "sub": "إسعاف · مطافي · شرطة · مرافق", "native": "dir", "tab": "svc", "icon": "<path d=\"M12 3.6 21 19.4H3z\" fill=\"#E0605E\"/><rect x=\"11\" y=\"8.8\" width=\"2\" height=\"5.4\" rx=\"1\" fill=\"#F7EFE8\"/><circle cx=\"12\" cy=\"16.6\" r=\"1.15\" fill=\"#F7EFE8\"/>"}, {"id": "prices", "order": 4, "name": "أسعار النهاردة", "sub": "لحمة · فراخ · خضار", "shape": "prices", "icon": "<path d=\"M12.6 3.4H20v7.2l-8.8 8.8-7.2-7.2z\" fill=\"#F7EFE8\"/><circle cx=\"16.6\" cy=\"6.8\" r=\"1.7\" fill=\"#E8893A\"/><path d=\"M8.4 12.4l3.2 3.2\" stroke=\"#E8893A\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>", "empty": "الأسعار لسه ما وصلتش. بنستنى أول تحديث من البلد.", "items": [], "updated": ""}, {"id": "ledger", "order": 5, "name": "دفتر الحساب", "sub": "فلوسك عند الناس وعليك", "native": "led", "icon": "<path d=\"M5.2 4.6h9.6a3.2 3.2 0 0 1 3.2 3.2v13.2H8.4a3.2 3.2 0 0 1-3.2-3.2z\" fill=\"#F7EFE8\"/><path d=\"M5.2 17.6a3.2 3.2 0 0 1 3.2-3.2h9.6\" stroke=\"#E8893A\" stroke-width=\"1.7\" fill=\"none\"/><path d=\"M9.4 9.2h5.6\" stroke=\"#E8893A\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>"}, {"id": "dir", "order": 6, "name": "دليل البلد", "sub": "أماكن وأرقام وخدمات", "native": "dir", "tab": "places", "icon": "<path d=\"M12 21.2s6.6-6.4 6.6-10.9A6.6 6.6 0 0 0 5.4 10.3c0 4.5 6.6 10.9 6.6 10.9z\" fill=\"#F7EFE8\"/><circle cx=\"12\" cy=\"10.1\" r=\"2.5\" fill=\"#E8893A\"/>"}, {"id": "papers", "order": 7, "name": "الأوراق والمصالح", "sub": "بطاقة · ميلاد · رخصة", "shape": "dated", "icon": "<path d=\"M5.8 3.4h8.4l4 4v13.2H5.8z\" fill=\"#F7EFE8\"/><path d=\"M14.2 3.4v4.2H18\" fill=\"#E8893A\"/><path d=\"M9 11.6h6M9 14.6h6M9 17.4h3.6\" stroke=\"#E8893A\" stroke-width=\"1.4\" stroke-linecap=\"round\"/>", "hint": "الخدمات دي من بوابة مصر الرقمية الرسمية، وبتحتاج تسجيل دخول بكود البطاقة.", "empty": "بنراجع الأوراق من المصادر الرسمية وبننزلها هنا.", "updated": "2026-12-04", "items": [{"t": "شهادة الميلاد", "b": "إصدار شهادة ميلاد مميكنة من مكانك وتوصيلها لعنوانك.", "papers": ["المستندات المطلوبة: لا يوجد", "شرط: تكون الشهادة صدرت مميكنة مطبوعة قبل كده، ومقدم الطلب صاحب الشأن أو قريب من الدرجة الأولى"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/شهادة-الميلاد", "checked": "2026-12-04"}, {"t": "بدل فاقد بطاقة الرقم القومي", "b": "إصدار بدل فاقد لبطاقة الرقم القومي من مكانك وتوصيلها لعنوانك.", "papers": ["المستندات المطلوبة: لا يوجد"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/بدل-فاقد-بطاقة-الرقم-القومي", "checked": "2026-12-04"}, {"t": "شهادة وفاة مميكنة", "b": "إصدار شهادة وفاة مميكنة من مكانك وتوصيلها لعنوانك.", "papers": ["المستندات المطلوبة: لا يوجد", "شروط: الشهادة مطبوعة سابقاً، واسم المتوفى واسم أمه ثلاثي أو رباعي، ومقدم الطلب من أقارب الدرجة الأولى"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/اصدار-شهادة-وفاة-مميكنة-مطبوعة-مسبقا", "checked": "2026-12-04"}, {"t": "قسيمة زواج مميكنة", "b": "إصدار قسيمة زواج مميكنة مطبوعة مسبقاً من مكانك.", "papers": ["المستندات المطلوبة: لا يوجد", "شروط: الشهادة مطبوعة سابقاً، وبيانات الزوج والزوجة ثلاثي أو رباعي، وتاريخ الزواج بعد أبريل 1962، ومقدم الطلب صاحب الشأن"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/إصدار-قسيمة-زواج-مميكنة-مطبوعة-مسبقا", "checked": "2026-12-04"}, {"t": "بدل فاقد رخصة قيادة", "b": "التقديم على بدل فاقد لرخصتك من مكانك.", "papers": ["المستندات المطلوبة: صورة بطاقة الرقم القومي سارية والاطلاع على الأصل", "شهادة براءة الذمة من المخالفات", "شروط: براءة الذمة سارية، والرخصة سارية وتكون رخصة مش تصريح"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/اصدار-بدل-فاقد-رخصة-قيادة", "checked": "2026-12-04"}, {"t": "بدل تالف بطاقة الرقم القومي", "b": "إصدار بدل تالف لبطاقة الرقم القومي من مكانك وتوصيلها لعنوانك.", "papers": ["المستندات المطلوبة: لا يوجد"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/بدل-تالف-بطاقة-الرقم-القومي", "checked": "2026-12-04"}, {"t": "شهادة ميلاد مميكنة لأول مرة", "b": "إصدار شهادة ميلاد مميكنة لأول مرة من مكانك.", "papers": ["المستندات المطلوبة: لا يوجد", "شرط: ما تكونش اتصدرت شهادة مميكنة قبل كده، واسم المستفيد واسم أمه مكتوبين صح، ومقدم الطلب صاحب الشأن أو قريب من الدرجة الأولى"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/اصدار-شهادة-ميلاد-مميكنة-لأول-مرة", "checked": "2026-12-04"}, {"t": "قسيمة طلاق مميكنة", "b": "إصدار قسيمة طلاق مميكنة مطبوعة مسبقاً من مكانك.", "papers": ["المستندات المطلوبة: لا يوجد", "شروط: الشهادة مطبوعة سابقاً، وبيانات المطلق والمطلقة ثلاثي أو رباعي، وتاريخ الطلاق بعد أبريل 1962، ومقدم الطلب صاحب الشأن"], "srcl": "بوابة مصر الرقمية", "src": "https://digital.gov.eg/categories/terms/إصدار-قسيمة-طلاق-مميكنة-مطبوعة-مسبقا", "checked": "2026-12-04"}]}, {"id": "streets", "order": 8, "name": "دليل الشوارع والمناطق", "sub": "٢٧٦ شارع بالبلد", "native": "dir", "tab": "streets", "icon": "<path d=\"M7.4 21 4.6 3h14.8l-2.8 18z\" fill=\"#F7EFE8\"/><path d=\"M12 5.6v2.6M12 10.8v2.6M12 16v2.6\" stroke=\"#E8893A\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"}, {"id": "mosques", "order": 9, "name": "المساجد وطريقها", "sub": "١٨ مسجد بالبلد", "native": "dir", "tab": "places", "filter": "mosque", "icon": "<path d=\"M2.6 21h18.8\" stroke=\"#F7EFE8\" stroke-width=\"1.7\" stroke-linecap=\"round\"/><path d=\"M5.4 21v-6.2h13.2V21z\" fill=\"#E8893A\"/><path d=\"M5.4 14.8a6.6 6.6 0 0 1 13.2 0z\" fill=\"#F7EFE8\"/><path d=\"M12 8.2V6.9\" stroke=\"#F7EFE8\" stroke-width=\"1.3\"/><circle cx=\"12\" cy=\"5.7\" r=\"1.35\" fill=\"#F7EFE8\"/>"}, {"id": "ask", "order": 10, "name": "اسأل البلد", "sub": "اسأل وأهل البلد يجاوبوا", "shape": "qa", "add": "سؤال", "addtxt": "عندي سؤال", "icon": "<path d=\"M3.6 5.2h16.8v10.8H9.4L3.6 20.4z\" fill=\"#F7EFE8\"/><path d=\"M9.8 9.2a2.4 2.4 0 0 1 4.5 1.2c0 1.6-2.1 1.6-2.1 3\" stroke=\"#E8893A\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"12.2\" cy=\"15\" r=\"1\" fill=\"#E8893A\"/>", "empty": "مفيش أسئلة لسه. اكتب أول سؤال وهيوصل لأهل البلد.", "items": []}, {"id": "vax", "order": 11, "name": "تطعيمات الأطفال", "sub": "السن وتطعيماته", "shape": "dated", "icon": "<path d=\"M3.6 20.4l3.6-.8 1-3.4\" stroke=\"#F7EFE8\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/><rect x=\"9.2\" y=\"4.4\" width=\"10\" height=\"6.2\" rx=\"1.6\" transform=\"rotate(45 14.2 7.5)\" fill=\"#F7EFE8\"/><path d=\"M16.2 3.2 20.8 7.8\" stroke=\"#E8893A\" stroke-width=\"1.9\" stroke-linecap=\"round\"/><path d=\"M11.6 12.4l2.6 2.6\" stroke=\"#E8893A\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>", "hint": "الجدول ده من المجلس الصحي المصري، آخر تحديث فبراير 2025. التطعيمات في الوحدة الصحية مجانية، ولو الطفل فاته تطعيم اسأل الوحدة عن جدول المتخلفين.", "empty": "بنراجع جدول التطعيمات من المصادر الرسمية وبننزله هنا بالسن والتاريخ.", "updated": "2026-12-04", "items": [{"t": "عند الميلاد", "from": "أول 24 ساعة", "papers": ["كبدي ب رضع — 0.5 سم بالعضل في الفخذ الأيمن", "سابين (شلل الأطفال) — نقطتان بالفم", "بي سي جي (الدرن) — 0.05 سم داخل الجلد في الكتف الأيسر"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "شهرين", "from": "الجرعة الأولى", "papers": ["سابين — نقطتان بالفم", "الخماسي (دفتيريا وسعال ديكي وتيتانوس وكبدي ب وأنفلونزا مستدمية ب) — 0.5 سم بالعضل في الفخذ الأيمن", "سولك (شلل الأطفال المعطل) — 0.5 سم بالعضل في الفخذ الأيسر"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "4 شهور", "from": "الجرعة الثانية", "papers": ["سابين — نقطتان بالفم", "الخماسي — 0.5 سم بالعضل في الفخذ الأيمن", "سولك — 0.5 سم بالعضل في الفخذ الأيسر"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "6 شهور", "from": "الجرعة الثالثة", "papers": ["سابين — نقطتان بالفم", "الخماسي — 0.5 سم بالعضل في الفخذ الأيمن", "سولك — 0.5 سم بالعضل في الفخذ الأيسر", "فيتامين أ — كبسولة زرقاء 100 ألف وحدة"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "9 شهور", "from": "الجرعة الرابعة", "papers": ["سابين — نقطتان بالفم"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "12 شهر", "from": "الجرعة الخامسة", "papers": ["سابين — نقطتان بالفم", "إم إم آر (حصبة ونكاف وحصبة ألماني) — 0.5 سم تحت الجلد في الذراع اليمين", "فيتامين أ — كبسولة زرقاء 100 ألف وحدة"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}, {"t": "18 شهر", "from": "الجرعة المنشطة", "papers": ["سابين — نقطتان بالفم", "إم إم آر — 0.5 سم تحت الجلد في الذراع اليمين", "الثلاثي البكتيري (دفتيريا وتيتانوس وسعال ديكي) — 0.5 سم بالعضل في الفخذ الأيسر", "فيتامين أ — كبسولة حمراء 200 ألف وحدة، وكل 6 شهور لحد عمر 5 سنين"], "srcl": "المجلس الصحي المصري", "src": "المجلس الصحي المصري — دليل العمل التمريضي للتطعيمات (تحديث 27 فبراير 2025)", "checked": "2026-12-04"}]}, {"id": "schools", "order": 12, "name": "المدارس والحضانات", "sub": "التقديم والأوراق", "shape": "dated", "icon": "<path d=\"M12 3.8 22 8.5 12 13.2 2 8.5z\" fill=\"#F7EFE8\"/><path d=\"M6 11.1v5c0 1.9 2.7 3.2 6 3.2s6-1.3 6-3.2v-5\" stroke=\"#E8893A\" stroke-width=\"1.7\" fill=\"none\" stroke-linejoin=\"round\"/><path d=\"M21 9.4v5\" stroke=\"#F7EFE8\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>", "empty": "بنراجع مواعيد التقديم والأوراق من المصادر الرسمية.", "items": []}, {"id": "clinics", "order": 13, "name": "مواعيد العيادات", "sub": "مين شغال امتى", "shape": "list", "icon": "<path d=\"M6.4 3.4v5.2a3.6 3.6 0 0 0 7.2 0V3.4\" stroke=\"#F7EFE8\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M10 12.2v2.6a4.3 4.3 0 0 0 8.6 0v-1.6\" stroke=\"#F7EFE8\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"18.6\" cy=\"11\" r=\"2.2\" fill=\"#E8893A\"/>", "empty": "المواعيد بتيجي من الدكاترة نفسهم. لحد ما توصل، افتح الدليل واتصل تحدد ميعادك.", "items": []}, {"id": "charity", "order": 14, "name": "الجمعيات والزكاة", "sub": "تبرعات وجمعيات البلد", "shape": "list", "icon": "<path d=\"M12 20.8c-4.6-2.8-7.2-5.5-7.2-8.7a3.7 3.7 0 0 1 7.2-1.5 3.7 3.7 0 0 1 7.2 1.5c0 3.2-2.6 5.9-7.2 8.7z\" fill=\"#E0605E\"/><path d=\"M5.2 16.4c1.5 1.6 3 2.7 4.4 3.5\" stroke=\"#F7EFE8\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/>", "empty": "لسه بنتأكد من جمعيات البلد وأرقامها. التطبيق مش بياخد تبرعات، بيديك الرقم تتصل بنفسك.", "items": []}, {"id": "nightpharm", "order": 15, "name": "صيدليات البلد", "sub": "كل صيدليات البلد وأرقامها", "shape": "list", "source": "dir", "cat": "pharm", "add": "صيدلية", "addtxt": "عايز أضيف صيدلية", "icon": "<rect x=\"9.6\" y=\"3.4\" width=\"4.8\" height=\"17.2\" rx=\"2.4\" fill=\"#F7EFE8\"/><rect x=\"3.4\" y=\"9.6\" width=\"17.2\" height=\"4.8\" rx=\"2.4\" fill=\"#E8893A\"/>", "hint": "نوبتجيات الليل مش منشورة من مصدر رسمي، فبنوريك كل صيدليات البلد وأرقامها. أول ما صيدلي يبعتلنا نوبته، النوبة هتظهر فوق بالأرقام.", "empty": "مفيش صيدليات مسجلة لسه. ابعت اسم الصيدلية ورقمها وهتضاف."}, {"id": "utilities", "order": 16, "name": "مياه النهاردة والكهربا", "sub": "مواعيد القطع والنوبات", "shape": "dated", "add": "موعد", "addtxt": "عايز أضيف موعد", "icon": "<path d=\"M9.4 4.2c3 3.6 5.4 6.3 5.4 9.2a5.4 5.4 0 0 1-10.8 0c0-2.9 2.4-5.6 5.4-9.2z\" fill=\"#F7EFE8\"/><path d=\"M17.6 11.8 14 18h2.9l-1 4.2 4.1-6.6h-2.7z\" fill=\"#E8893A\"/>", "empty": "جدول نوبات المياه والكهربا بيطلع من الوحدة المحلية. أول ما يوصلنا بننزله هنا بالتاريخ والساعة.", "items": []}, {"id": "deaths", "order": 17, "name": "وفيات وعزاء البلد", "sub": "إعلانات العزاء والمواساة", "shape": "class", "add": "إعلان", "addtxt": "عندي إعلان", "icon": "<rect x=\"9.4\" y=\"9.6\" width=\"5.2\" height=\"11\" rx=\"1.6\" fill=\"#F7EFE8\"/><path d=\"M12 3.2c1.8 2 2.6 3.2 2.6 4.4a2.6 2.6 0 0 1-5.2 0c0-1.2.8-2.4 2.6-4.4z\" fill=\"#E8893A\"/><path d=\"M4 20.8h16\" stroke=\"#F7EFE8\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>", "empty": "إعلانات العزاء بتيجي من أهل البلد. ابعت الاسم وموعد العزاء والمكان وهينشر هنا.", "cats": [{"k": "death", "n": "وفيات"}, {"k": "cond", "n": "عزاء"}, {"k": "other", "n": "إعلان"}], "items": []}, {"id": "craft", "order": 18, "name": "حرفيين البلد", "sub": "سباك · كهربائي · نجار · صيانة", "shape": "list", "source": "dir", "cat": "hirfiyin", "add": "صنايعي", "addtxt": "عايز أضيف صنايعي", "icon": "<path d=\"M15.6 3.4a5 5 0 0 0-4.2 7.6L4 18.4 5.6 20l7.4-7.4a5 5 0 0 0 6.4-6.4l-2.9 2.9-2.3-2.3z\" fill=\"#F7EFE8\"/><circle cx=\"7.2\" cy=\"16.8\" r=\"1.3\" fill=\"#E8893A\"/>", "hint": "الأرقام دي من دليل البلد. علامة «متاح دلوقتي» هتشتغل لما الصنايعي يفعّلها بنفسه من التطبيق.", "empty": "مفيش صنايعية مسجلين لسه. ابعت اسم الصنايعي وشغله ورقمه وهيتضاف."}, {"id": "gold", "order": 19, "name": "أسعار الذهب والدولار", "sub": "الجرام والدولار النهاردة", "shape": "prices", "add": "سعر", "addtxt": "عندي سعر النهاردة", "icon": "<ellipse cx=\"12\" cy=\"7.4\" rx=\"7\" ry=\"3\" fill=\"#F7EFE8\"/><path d=\"M5 7.4v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4\" fill=\"#E8893A\"/><path d=\"M5 11.4v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4\" fill=\"#F7EFE8\"/>", "empty": "الأسعار بتتغير كل يوم، ومفيش مصدر رسمي بناخد منه السعر لحظة بلحظة. مش بنكتب رقم من دماغنا، فالسعر بيظهر هنا أول ما حد يبعته.", "items": []}, {"id": "microbus", "order": 20, "name": "خطوط الميكروباص", "sub": "الخط والأجرة وآخر مشوار", "shape": "list", "add": "خط", "addtxt": "عايز أضيف خط", "icon": "<rect x=\"2.8\" y=\"7.4\" width=\"18.4\" height=\"9.6\" rx=\"2.6\" fill=\"#F7EFE8\"/><path d=\"M4.8 7.4h9v4.4h-9z\" fill=\"#E8893A\"/><circle cx=\"7\" cy=\"18.6\" r=\"1.9\" fill=\"#F7EFE8\"/><circle cx=\"17\" cy=\"18.6\" r=\"1.9\" fill=\"#F7EFE8\"/>", "empty": "الخطوط والأجرة بتيجي من السواقين وأهل البلد. ابعت الخط والأجرة وآخر مشوار وهيتضاف.", "items": []}, {"id": "weddings", "order": 21, "name": "قاعات الأفراح والمصورين", "sub": "قاعات وتصوير الأفراح", "shape": "list", "add": "رقم", "addtxt": "عايز أضيف رقم", "icon": "<rect x=\"2.8\" y=\"7\" width=\"18.4\" height=\"12.4\" rx=\"3\" fill=\"#F7EFE8\"/><path d=\"M8.4 7l1.4-2.2h4.4L15.6 7z\" fill=\"#F7EFE8\"/><circle cx=\"12\" cy=\"13.2\" r=\"3.4\" fill=\"#E8893A\"/>", "empty": "بنلم أرقام القاعات والمصورين من أهل البلد. ابعت اسم أو رقم وهيتضاف.", "items": []}, {"id": "drivers", "order": 22, "name": "سواقين وتوكتوك", "sub": "مشوار؟ كلم سواق من البلد", "shape": "list", "source": "dir", "cat": "drivers", "wab": true, "add": "سواق", "addtxt": "عايز أضيف سواق", "icon": "<path d=\"M4.6 15.4h14.8v2.6a1.6 1.6 0 0 1-1.6 1.6H6.2a1.6 1.6 0 0 1-1.6-1.6z\" fill=\"#F7EFE8\"/><path d=\"M6.4 15.4 8 9.2h8l1.6 6.2\" fill=\"#F7EFE8\"/><rect x=\"9\" y=\"10.6\" width=\"6\" height=\"3.6\" rx=\".8\" fill=\"#E8893A\"/><circle cx=\"7.4\" cy=\"19.6\" r=\"1.7\" fill=\"#E8893A\"/><circle cx=\"16.6\" cy=\"19.6\" r=\"1.7\" fill=\"#E8893A\"/>", "empty": "مفيش سواقين مسجلين لسه. ابعت اسم السواق ورقمه وهيتضاف هنا، والناس تكلمه على طول.", "items": []}]};
(function(){
  var SVC_URL='data/services.json';
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  function lsGet(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
  function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

  var SVG_OK={path:1,rect:1,circle:1,ellipse:1,line:1,polyline:1,polygon:1,g:1,defs:1,linearGradient:1,radialGradient:1,stop:1,text:1,tspan:1,title:1};
  var AT_OK={d:1,fill:1,stroke:1,'stroke-width':1,'stroke-linecap':1,'stroke-linejoin':1,'stroke-miterlimit':1,'fill-rule':1,'clip-rule':1,opacity:1,'fill-opacity':1,'stroke-opacity':1,x:1,y:1,width:1,height:1,rx:1,ry:1,cx:1,cy:1,r:1,x1:1,y1:1,x2:1,y2:1,points:1,transform:1,'stop-color':1,offset:1,gradientUnits:1,id:1,class:1,'font-size':1,'text-anchor':1};
  function sanitizeSvg(m){
    m=String(m==null?'':m);if(!m||m.length>4000)return '';
    var doc;try{doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+m+'</svg>','image/svg+xml')}catch(e){return ''}
    if(!doc||doc.getElementsByTagName('parsererror').length)return '';
    var out='';
    function walk(n){for(var i=0;i<n.childNodes.length;i++){var c=n.childNodes[i];if(c.nodeType!==1)continue;var tag=c.nodeName;if(!SVG_OK[tag])continue;out+='<'+tag;
      for(var j=0;j<c.attributes.length;j++){var a=c.attributes[j],an=a.name;if(!AT_OK[an])continue;var av=String(a.value);if(/[<>"']/.test(av))continue;out+=' '+an+'="'+av+'"'}
      out+='>';walk(c);out+='</'+tag+'>'}}
    walk(doc.documentElement);return out
  }
  function svcClean(S){
    if(!S||!Array.isArray(S.services))return null;
    var out=[];
    S.services.slice(0,80).forEach(function(g){
      if(!g||typeof g!=='object')return;
      var id=String(g.id==null?'':g.id);
      if(!/^[A-Za-z0-9][A-Za-z0-9._-]{0,39}$/.test(id))return;
      var o={};
      for(var k in g){if(k==='items'||k==='cats'||k==='icon')continue;var v=g[k];
        if(typeof v==='string')o[k]=v.replace(/[\u0000-\u001f\u007f<>]/g,' ').slice(0,400);
        else if(typeof v==='number')o[k]=v}
      if(g.icon)o.icon=sanitizeSvg(g.icon);
      o.items=(Array.isArray(g.items)?g.items:[]).slice(0,300).map(function(it){
        if(!it||typeof it!=='object')return null;var r={};
        for(var kk in it){var v=it[kk];
          if(typeof v==='string')r[kk]=v.replace(/[\u0000-\u001f\u007f<>]/g,' ').slice(0,600);
          else if(typeof v==='number')r[kk]=v;
          else if(Array.isArray(v))r[kk]=v.slice(0,20).map(function(x){return String(x).replace(/[\u0000-\u001f\u007f<>]/g,' ').slice(0,300)})}
        return r}).filter(Boolean);
      if(Array.isArray(g.cats))o.cats=g.cats.slice(0,20).map(function(c){return {k:String(c&&c.k||'').slice(0,20),n:String(c&&c.n||'').replace(/[<>]/g,'').slice(0,40)}});
      out.push(o)});
    if(!out.length)return null;
    return {v:(typeof S.v==='number'?S.v:0),ts:String(S.ts||'').slice(0,40),services:out}
  }
  var CACHE=lsGet('svc_ota');
  window.SVCM = (CACHE && CACHE.services && CACHE.v >= (window.SVC_SEED.v||0)) ? (svcClean(CACHE)||window.SVC_SEED) : window.SVC_SEED;
  window.SVC_CUR = null;
  var SVC_WAB = false;
  window.svcCat = '';

  window.svcAll=function(){
    var a=(window.SVCM&&window.SVCM.services)||[];
    return a.slice().sort(function(x,y){return (x.order||0)-(y.order||0)});
  };
  window.svcGet=function(id){
    var a=svcAll();for(var i=0;i<a.length;i++){if(a[i].id===id)return a[i]}return null;
  };
  window.svcDate=function(iso){
    if(!iso)return '';
    var p=String(iso).split('-');if(p.length<3)return String(iso);
    var m=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
    return (+p[2])+' '+m[(+p[1])-1];
  };
  var SVC_IMG={};'jobs market emergency prices ledger dir papers streets mosques ask vax schools clinics charity nightpharm utilities deaths craft gold microbus weddings'.split(' ').forEach(function(k){SVC_IMG[k]=1});
  window.svcPhoto=function(s){return SVC_IMG[s.id]?'<img class="ph" src="sv/'+s.id+'.jpg" alt="">':svcIcon(s)};
  window.svcIcon=function(s){
    var ic=s.icon||'<circle cx="12" cy="12" r="7" fill="#F7EFE8"/>';
    return '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">'+ic+'</svg>';
  };
  window.svcItems=function(s){
    if(s.source==='dir'){
      try{
        var A=(typeof dirAll==='function')?dirAll():[];
        var cat=s.cat||'';
        var rows=A.filter(function(e){return !cat||e.cat===cat}).map(function(e){
          var ph='';
          try{var ns=(typeof nums==='function')?nums(e):[];ph=ns[0]||e.phone||''}catch(x){ph=e.phone||''}
          return {t:e.name,s:e.addr||'',ph:ph,b:(e.note||'')};
        });
        if(rows.length)return rows;
      }catch(e){}
    }
    if(s.items&&s.items.length)return s.items;
    return [];
  };
  window.svcRow=function(it){
    var ph=it.ph||'';
    return '<div class="row"><span class="rt"><b>'+esc(it.t||it.n||'')+'</b>'+(it.s?'<small>'+esc(it.s)+'</small>':'')+(it.b?'<small>'+esc(it.b)+'</small>':'')+'</span>'+
      (ph?(SVC_WAB&&typeof wa==='function'&&wa(ph)?'<button class="svcall wab" data-swab="'+esc(ph)+'" aria-label="واتساب"><i class="waic"></i></button>':'')+'<button class="svcall" data-scall="'+esc(ph)+'" aria-label="اتصل">'+ICO_PHONE+'</button>':'')+'</div>';
  };
  var ICO_PHONE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path></svg>';
  window.svcEmpty=function(s){
    var t=String(s.empty||'لسه مفيش حاجة هنا.').split('.')[0]+'.';
    return '<div class="card" style="text-align:center;padding:22px 18px"><p style="color:var(--tx2);font-size:14px;margin:0;line-height:1.9">'+esc(t)+'</p>'+
      (s.add?'<button class="big" style="margin-top:14px" data-svcadd="'+s.id+'">'+esc(s.addtxt||'أضف')+'</button>':'')+'</div>';
  };
  window.svcScreen=function(id){
    var s=svcGet(id);
    if(!s){route='home';return '<div class="pg"></div>'}
    var h='<div class="pg svch"><div class="hdr"><div class="brand"><small>خدمات البلد</small><b>'+esc(s.name)+'</b></div><div class="icons"><button class="ib" data-go="home" aria-label="رجوع">→</button></div></div>';
    var items=svcItems(s),shape=s.shape||'list';
    SVC_WAB=!!s.wab;
    if(shape==='class'&&svcCat)items=items.filter(function(it){return it.c===svcCat||it.cat===svcCat});
    if(s.hint)h+='<div class="card" style="margin-bottom:12px;background:rgba(246,168,92,.10);border-color:rgba(246,168,92,.25)"><p style="margin:0;color:var(--tx2);font-size:12.5px;line-height:1.9">'+esc(s.hint)+'</p></div>';
    if(shape==='class'&&items.length&&s.cats&&s.cats.length){
      h+='<div class="chips">'+s.cats.map(function(c){return '<button class="chip'+(svcCat===c.k?' on':'')+'" data-svccat="'+c.k+'">'+esc(c.n)+'</button>'}).join('')+'</div>';
    }
    if(!items.length){h+=svcEmpty(s)}
    else if(shape==='prices'){
      h+='<div class="card" style="padding:6px 14px">';
      items.forEach(function(it){
        h+='<div class="row"><span class="rt"><b>'+esc(it.n||it.t||'')+'</b><small>'+esc(it.unit||'الكيلو')+'</small></span><span class="am pos">'+(it.lo!=null?('<bdi>'+it.lo+(it.hi!=null&&it.hi!==it.lo?' - '+it.hi:'')+'</bdi>'):'—')+'<small>ج</small></span></div>';
      });
      h+='</div>';
    }
    else if(shape==='qa'){
      items.forEach(function(it){
        h+='<div class="card" style="margin-bottom:10px"><b style="font-size:14.5px">'+esc(it.q||it.t||'')+'</b>'+(it.b?'<p style="color:var(--tx2);font-size:13px;line-height:1.9;margin:8px 0 0">'+esc(it.b)+'</p>':'')+(it.a?'<p style="font-size:13px;line-height:1.9;margin:10px 0 0;color:var(--green)">'+esc(it.a)+'</p>':'<p style="color:var(--tx3);font-size:12px;margin:8px 0 0">لسه محدش رد</p>')+'</div>';
      });
    }
    else if(shape==='dated'){
      items.forEach(function(it){
        h+='<div class="card" style="margin-bottom:10px"><b style="font-size:14.5px">'+esc(it.t||'')+'</b>'+(it.from?'<small style="display:block;color:var(--tx2);font-size:12px;margin-top:4px">'+esc(it.from)+(it.to?' → '+esc(it.to):'')+'</small>':'')+(it.b?'<p style="color:var(--tx2);font-size:13px;line-height:1.9;margin:8px 0 0">'+esc(it.b)+'</p>':'');
        if(it.papers&&it.papers.length)it=Object.assign({},it,{papers:it.papers.filter(function(x){return !/لا يوجد$/.test(x)})});
        if(it.papers&&it.papers.length)h+='<div style="margin-top:8px">'+it.papers.map(function(p){return '<div style="font-size:12.5px;color:var(--tx2);line-height:1.9">• '+esc(p)+'</div>'}).join('')+'</div>';
        if(it.src){var lab='المصدر: '+esc(it.srcl||it.src)+(it.checked?' · اتأكدنا منه '+esc(svcDate(it.checked)):'');
          if(/^https?:/.test(it.src))h+='<button class="srcl" data-ext="'+esc(it.src)+'" style="display:block;width:100%;text-align:start;background:none;border:0;padding:0;font-family:inherit;font-size:11px;color:var(--tx3);line-height:1.7;margin:8px 0 0;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px">'+lab+' ↗</button>';
          else h+='<p style="font-size:11px;color:var(--tx3);line-height:1.7;margin:8px 0 0">'+lab+(it.src!==it.srcl?'<br>'+esc(it.src):'')+'</p>';}
        if(it.ph)h+='<button class="big sec2" style="margin-top:10px" data-scall="'+esc(it.ph)+'">📞 '+esc(it.ph)+'</button>';
        h+='</div>';
      });
    }
    else {
      h+='<div class="card rows">';
      items.forEach(function(it){h+=svcRow(it)});
      h+='</div>';
    }
    if(s.add&&items.length)h+='<button class="big" style="margin-top:14px" data-svcadd="'+s.id+'">'+esc(s.addtxt||'أضف')+'</button>';
    var up=(s.updated||(window.SVCM||{}).ts||'');
    
    return h+'</div>';
  };
  window.svcHas=function(s){
    if(s.native)return true;
    try{return svcItems(s).length>0}catch(e){return false}
  };
  window.svcGrid=function(){
    var a=svcAll();
    var full=a.filter(svcHas);
    var first=full.slice(0,11);
    var h='<div class="sec"><h3>خدمات البلد</h3><small style="color:var(--tx3);font-size:11.5px">'+full.length+' خدمة</small></div><div class="tgrid svgrid">';
    first.forEach(function(s){
      h+='<button class="tile" data-svc="'+s.id+'"><span class="ti">'+svcPhoto(s)+'</span><b>'+esc(s.name)+'</b></button>';
    });
    h+='<button class="tile" data-go="more"><span class="ti"><span class="sgi sm"><svg viewBox="0 0 24 24" width="22" height="22"><circle cx="6" cy="12" r="1.8" fill="#F7EFE8"/><circle cx="12" cy="12" r="1.8" fill="#F7EFE8"/><circle cx="18" cy="12" r="1.8" fill="#F7EFE8"/></svg></span></span><b>المزيد</b></button>';
    h+='</div>';
    return h;
  };
  window.svcMore=function(){
    var a=svcAll().filter(svcHas).concat(svcAll().filter(function(x){return !svcHas(x)}));
    var h='<div class="sec"><h3>كل خدمات البلد</h3><small style="color:var(--tx3);font-size:11.5px">'+a.length+' خدمة</small></div><div class="card" style="padding:0">';
    a.forEach(function(s){
      h+='<button class="svr" data-svc="'+s.id+'"><span class="sgi">'+svcIcon(s)+'</span><span class="rt"><b>'+esc(s.name)+'</b><small>'+esc(s.sub||'')+'</small></span><span style="color:var(--tx3);font-size:18px">‹</span></button>';
    });
    h+='</div>';
    return h;
  };
  window.svcFetch=function(){
    if(!SVC_URL)return;
    try{
      fetch(SVC_URL,{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
        var c=svcClean(d);if(!c||!c.services.length)return;
        var cur=(window.SVCM&&window.SVCM.v)||0;
        if((c.v||0)<=cur)return;
        lsSet('svc_ota',c);
        window.SVCM=c;
        try{if(route==='home'||route==='svc')render(true)}catch(e){}
      }).catch(function(){});
    }catch(e){}
  };
  window.svcClick=function(d){
    if(d.ext){openUrl(d.ext);return true}
    if(d.svccat!=null){svcCat=(svcCat===d.svccat?'':d.svccat);render(true);return true}
    if(d.svcadd){var s=svcGet(d.svcadd);openUrl('https://wa.me/201008427050?text='+encodeURIComponent((s&&s.addtxt?s.addtxt:'عايز أضيف')+': '));return true}
    if(d.svc){var s2=svcGet(d.svc);if(!s2)return true;svcCat='';
      if(s2.native==='led'){route='led'}
      else if(s2.native==='dir'){route='dir';dtab=s2.tab||'places';dfilter=s2.filter||s2.cat||'all';if(s2.id==='mosques')dfilter='mosque';dq=''}
      else route='svc:'+s2.id;
      location.hash=route.replace(':','-');render();return true}
    return false;
  };
  /* ===== تنبيه البلد — banner (OTA من الريلز، من غير ما تنزل نسخة) ===== */
  var BAN_URL='data/banner.json';
  var BAN_SEED={v:0,ts:'',active:false,kind:'info',title:'تنبيه البلد',text:'',until:'',phone:'',link:''};
  (function(){var c=lsGet('ban_ota');window.BAN=(c&&c.text&&(c.v||0)>=(BAN_SEED.v||0))?c:BAN_SEED})();
  window.bannerCard=function(){
    var b=window.BAN;
    if(!b||b.active===false||!b.text)return '';
    var td='';try{td=(typeof today==='function')?today():''}catch(e){}
    if(b.until&&td&&td>b.until)return '';
    var x=lsGet('ban_x');if(x!=null&&(b.v||0)>0&&x>=(b.v||0))return '';
    var k=b.kind||'info';
    var col=k==='urgent'?'#E0605E':(k==='warn'?'#E8893A':'#8B7355');
    var bg=k==='urgent'?'rgba(224,96,94,.10)':(k==='warn'?'rgba(232,137,58,.10)':'rgba(139,115,85,.10)');
    var ic=k==='urgent'?'🚨':(k==='warn'?'⚠️':'📢');
    var btns='';
    if(b.phone)btns+='<button data-scall="'+esc(b.phone)+'" style="border:1px solid '+col+'66;background:none;color:'+col+';font-family:inherit;font-size:12.5px;font-weight:700;padding:7px 13px;border-radius:11px">📞 '+esc(b.phone)+'</button>';
    if(b.link)btns+='<button data-ext="'+esc(b.link)+'" style="border:1px solid '+col+'66;background:none;color:'+col+';font-family:inherit;font-size:12.5px;font-weight:700;padding:7px 13px;border-radius:11px">التفاصيل ↗</button>';
    var h='<div class="card" style="margin:0 0 10px;padding:12px 14px;background:'+bg+';border-color:'+col+'55">';
    h+='<div style="display:flex;gap:10px;align-items:flex-start">';
    h+='<span style="font-size:18px;line-height:1.4">'+ic+'</span>';
    h+='<div style="flex:1;min-width:0">';
    h+='<b style="font-size:13.5px;color:'+col+'">'+esc(b.title||'تنبيه البلد')+'</b>';
    h+='<p style="margin:5px 0 0;font-size:13px;line-height:1.95;color:var(--tx);white-space:pre-line">'+esc(b.text)+'</p>';
    if(btns)h+='<div style="display:flex;gap:8px;margin-top:9px;flex-wrap:wrap">'+btns+'</div>';
    h+='</div><button data-banx="1" aria-label="إخفاء التنبيه" style="border:0;background:none;color:var(--tx3);font-family:inherit;font-size:20px;line-height:1;padding:0 2px;cursor:pointer">×</button>';
    return h+'</div></div>';
  };
  window.bannerFetch=function(){
    try{
      fetch(BAN_URL,{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
        if(!d||typeof d!=='object')return;
        var cur=(window.BAN&&window.BAN.v)||0;
        if((d.v||0)<=cur)return;
        lsSet('ban_ota',d);
        window.BAN=d;
        try{if(route==='home'||route==='svc')render(true)}catch(e){}
      }).catch(function(){});
    }catch(e){}
  };
  setTimeout(function(){try{svcFetch()}catch(e){}try{bannerFetch()}catch(e){}},2500);
})();
