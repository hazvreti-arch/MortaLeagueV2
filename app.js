const systems=[
{title:"Yayın Geliri Sistemi",icon:"◉",short:"Lig sıralaması, maç sonuçları ve kupa başarılarından elde edilen gelirler.",intro:"Takımlar sezon performanslarına göre gelir elde eder. Gelirler sezon ortasında veya sezon sonunda eklenebilir.",purpose:"MortaLeague sıralama gelirlerini, maç sonuçlarını ve yerel kupa ödüllerini aynı sistemde açıkça gösterir.",items:[
"MortaLeague sıralama geliri — tüm lig kategorilerinde geçerli: 1. sıra 100.000.000€; 2. sıra 75.000.000€.",
"Sıralama geliri: 3–5. sıralar 50.000.000€; 6–10. sıralar 30.000.000€; 11–15. sıralar 25.000.000€; 16–20. sıralar 10.000.000€.",
"MortaLeague A maç geliri: galibiyet 4.000.000€, beraberlik 2.000.000€.",
"Tüm yerel kupa maçlarında: galibiyet 2.000.000€, beraberlik 1.000.000€.",
"ZMK: şampiyon 70.000.000€, finalist 35.000.000€.",
"FA Cup: şampiyon 50.000.000€, finalist 25.000.000€.",
"GOAT Cup: şampiyon 40.000.000€, finalist 20.000.000€.",
"Süper Kupa: şampiyon 20.000.000€, finalist 10.000.000€.",
"Gelirler sezon ortasında veya sezon sonunda eklenebilir."
]},
{title:"Oyuncu Katkı Değerleri",icon:"↗",short:"MIA, ZMK, FA Cup, GOAT Cup ve Süper Kupa katkı değerleri.",intro:"Oyuncuların yerel lig ve kupa performansları belirlenen gol, asist/GolxGym ve kupa katkı değerlerine göre hesaplanır.",purpose:"Yerel organizasyonlardaki oyuncu katkı tutarlarını ve kupa katılım koşullarını açıkça belirtir.",items:[
"MIA: GolxGym 40K€, asist 30K€, kupa 2.000.000€.",
"ZMK (ligdeki tüm takımlar katılır): GolxGym 30K€, asist 20K€, kupa 1.500.000€.",
"FA Cup (MIA ve ZMK kazananları katılamaz): GolxGym 20K€, asist 10K€, kupa 1.000.000€.",
"GOAT Cup (MIA, ZMK ve FA Cup kazananları katılamaz): GolxGym 10K€, asist 5K€, kupa 500.000€.",
"Süper Kupa (MIA, ZMK, FA Cup ve GOAT Cup kazananları kendi aralarında oynar): GolxGym 10K€, asist 5K€, kupa 250.000€."
]},
{title:"Telefon Satın Alma Sistemi",icon:"▣",short:"Oyuncular maaşlarıyla telefon satın alabilir; telefonlar oyuncu değerine katkı sağlar.",intro:"Oyuncular aldıkları maaşı kullanarak telefon satın alabilir. Telefonun seviyesi yükseldikçe oyuncu değerine eklenen katkı artar.",purpose:"Telefon türü, satın alma maliyeti ve oyuncu değerine sağladığı katkıyı gösterir.",items:[
"Oppo Telefon: fiyat 3.000.000€; oyuncu değerine +250.000€.",
"Mi Telefon: fiyat 5.000.000€; oyuncu değerine +500.000€.",
"Samsung Telefon: fiyat 15.000.000€; oyuncu değerine +750.000€.",
"iPhone Telefon: fiyat 20.000.000€; oyuncu değerine +1.000.000€."
]},
{title:"Ev Satın Alma Sistemi",icon:"⌂",short:"Oyuncular maaşlarıyla ev satın alabilir; evler oyuncu değerine katkı sağlar.",intro:"Oyuncular maaşlarıyla farklı seviyelerde ev satın alabilir. Ev seçenekleri oyuncu değerine farklı miktarlarda katkı sağlar.",purpose:"Ev seçeneklerini, fiyatlarını ve oyuncu değerine eklenen katkıyı listeler.",items:[
"Apartman Dairesi: fiyat 10.000.000€; oyuncu değerine +500.000€.",
"Dubleks Ev: fiyat 25.000.000€; oyuncu değerine +1.500.000€.",
"Villa: fiyat 50.000.000€; oyuncu değerine +2.000.000€.",
"Malikane: fiyat 100.000.000€; oyuncu değerine +3.000.000€.",
"Lüks Malikane: fiyat 150.000.000€; oyuncu değerine +3.500.000€."
]},
{title:"Taşıt Alma Sistemi",icon:"➤",short:"Oyuncular maaşlarıyla taşıt satın alabilir; taşıtlar oyuncu değerine katkı sağlar.",intro:"Oyuncular aldıkları maaşla taşıt satın alabilir. Daha lüks taşıtlar oyuncu değerine daha yüksek katkı sağlar.",purpose:"Taşıtların satın alma maliyetini ve oyuncu değerine katkısını gösterir.",items:[
"Motosiklet: fiyat 5.000.000€; oyuncu değerine +250.000€.",
"SUV: fiyat 10.000.000€; oyuncu değerine +500.000€.",
"Spor Araba: fiyat 20.000.000€; oyuncu değerine +1.000.000€.",
"Yat: fiyat 40.000.000€; oyuncu değerine +2.000.000€.",
"Özel Jet: fiyat 100.000.000€; oyuncu değerine +3.000.000€."
]},
{title:"Ödül Sistemi",icon:"✦",short:"Ödüller ve karşılık gelen para ödülleri.",intro:"Belirlenen bireysel ve sezonluk başarılar, aşağıdaki ödül tutarlarıyla karşılık bulur.",purpose:"Ödül adlarını ve her ödül için belirtilen para miktarını tek yerde toplar.",items:[
"Ballon D’or: 2.500.000€.",
"Golden Boy: 1.500.000€.",
"Golden Boot: 1.000.000€.",
"Asist Kralı: 1.000.000€.",
"Best Teknik Direktör: 1.000.000€.",
"Best Mevki: 1.000.000€.",
"Best 11: 500.000€."
]},
{title:"UCL / UEL / UECL Oyuncu Katkıları",icon:"♜",short:"Güncel Avrupa kupası ve uluslararası turnuva katkı değerleri.",intro:"Şampiyonlar Ligi, Avrupa Ligi ve Konferans Ligi katkı değerleri önceki değerlerin yerine güncellenmiştir. Diğer gönderilmiş turnuva değerleri de aşağıda listelenmiştir.",purpose:"Avrupa kupaları ve diğer uluslararası turnuvalardaki gol, asist, Gym ve kupa katkılarını birbirinden ayırır.",items:[
"Şampiyonlar Ligi (güncel): gol 70K€, asist 60K€, Gym 70K€, kupa 5.000.000€.",
"UEFA Avrupa Ligi (güncel): gol 60K€, asist 50K€, Gym 60K€, kupa 4.000.000€.",
"UEFA Konferans Ligi (güncel): gol 50K€, asist 40K€, Gym 50K€, kupa 3.000.000€.",
"UEFA Süper Kupa: GolxGym 50K€, asist 40K€, kupa 3.000.000€.",
"Dünya Kupası: GolxGym 70K€, asist 60K€, kupa 5.000.000€.",
"Avrupa Şampiyonası (Euro): GolxGym 60K€, asist 50K€, kupa 4.000.000€.",
"Uluslar Ligi: GolxGym 40K€, asist 30K€, kupa 2.500.000€."
]},
{title:"Sponsorluk Sistemi",icon:"◇",short:"Sponsor hesabı, takım sınırları, sözleşme süresi ve başarı bonusları.",intro:"Herkes sponsor hesabı açabilir. Hesap açarken Sırt Sponsoru, Göğüs Sponsoru veya Stadyum Sponsoru kategorilerinden biri seçilir.",purpose:"Sponsor bütçelerini, imzalanabilecek takım sayılarını, bonusları ve sözleşme şartlarını listeler.",items:[
"Sponsor hesabı açmak çar sınırına dahil değildir. Her kategori bütçesi 500.000.000€ ile başlar ve her sezon sonunda 100.000.000€ artar.",
"Sırt Sponsoru en fazla 8 takımla; Göğüs Sponsoru en fazla 6 takımla; Stadyum Sponsoru en fazla 4 takımla anlaşabilir. Bir takımın en fazla 3 sponsoru olabilir: göğüs, sırt ve stadyum.",
"Takımlar sponsorlardan yalnızca imza bonusu ve kupa bonusu alır.",
"Göğüs Sponsoru — azami imza bonusu 20.000.000€; MLA şampiyonu 25.000.000€; ZMK şampiyonu 20.000.000€; FA Cup şampiyonu 15.000.000€; GOAT Cup şampiyonu 10.000.000€; Süper Kupa şampiyonu 5.000.000€.",
"Sırt Sponsoru — azami imza bonusu 15.000.000€; MLA şampiyonu 15.000.000€; ZMK şampiyonu 10.000.000€; FA Cup şampiyonu 7.000.000€; GOAT Cup şampiyonu 5.000.000€; Süper Kupa şampiyonu 3.000.000€.",
"Stadyum Sponsoru — azami imza bonusu 30.000.000€; MLA şampiyonu 30.000.000€; ZMK şampiyonu 25.000.000€; FA Cup şampiyonu 20.000.000€; GOAT Cup şampiyonu 15.000.000€; Süper Kupa şampiyonu 10.000.000€.",
"Sözleşmeler en az 2 yıllık olmalıdır ve sözleşme süresinde feshedilemez.",
"Sponsorluk kapanırsa yeni bir sponsorluk başlatmadan önce en az 1 sezon beklenmelidir."
]},
{title:"Teknik Direktör Olma Sistemi",icon:"♟",short:"Gerçek hayattaki teknik direktör adına hesap açma ve kayıt başvurusu.",intro:"MortaLeague'de teknik direktör olmak için önce gerçek hayattaki bir teknik direktör adına hesap açılmalıdır.",purpose:"Teknik direktörlük başvurusunun hangi adımlarla yapılacağını açıklar.",items:[
"Gerçek hayattaki teknik direktör adına bir hesap açın.",
"Kayıt hesabına “Kayıt Olmak İstiyorum” mesajını gönderin.",
"Teknik direktörlerin başlangıç değeri 1.000.000€ olur.",
"Teknik direktör değeri alınan sonuçlara ve kazanılan kupalara göre artar.",
"Galibiyet, beraberlik, mağlubiyet ve kupa sayıları biyografiye eklenmeli ve düzenli olarak güncellenmelidir."
]},
{title:"Teknik Direktör Değerleri",icon:"◈",short:"Teknik direktörlerin maç ve kupa başarılarına göre değer katkıları.",intro:"Teknik direktörler maç sonuçlarına, kupalara ve finallerdeki başarılarına göre değer kazanır. Başlangıç değeri 1.000.000€'dur.",purpose:"Yerel lig ve kupalar ile Avrupa ve millî turnuvalar için belirtilmiş teknik direktör değerlerini gösterir.",items:[
"ML A: galibiyet 40K€; beraberlik 20K€; kupa 2.000.000€; finalist 1.000.000€.",
"ZMK: galibiyet 30K€; beraberlik 20K€; kupa 1.500.000€; finalist 750.000€.",
"FA Cup: galibiyet 20K€; beraberlik 10K€; kupa 1.000.000€; finalist 500.000€.",
"GOAT Cup: galibiyet 10K€; beraberlik 5K€; kupa 500.000€; finalist 250.000€.",
"ML Süper Kupa: galibiyet 10K€; beraberlik 5K€; kupa 250.000€; finalist 100.000€.",
"UCL: galibiyet 70K€; beraberlik 35K€; kupa 5.000.000€; final 2.500.000€.",
"UEL: galibiyet 60K€; beraberlik 30K€; kupa 4.000.000€; final 2.000.000€.",
"UECL: galibiyet 50K€; beraberlik 25K€; kupa 3.000.000€; final 1.500.000€.",
"UEFA Süper Kupa: G 40K€; B 20K€; kupa 3.000.000€; finalist 1.500.000€.",
"Dünya Kupası: G 50K€; B 30K€; kupa 5.000.000€; finalist 2.500.000€.",
"Euro: G 40K€; B 20K€; kupa 4.000.000€; finalist 2.000.000€.",
"Uluslar Ligi: G 30K€; B 10K€; kupa 2.500.000€; finalist 1.000.000€."
]},
{title:"Maaş ve Sözleşme Sistemi",icon:"₺",short:"Oyuncu maaş teklifleri ve sözleşmelerde bonus yasağı.",intro:"Oyuncu maaşları, oyuncunun güncel değerine göre sınırlandırılır. Transfer ve sözleşme işlemlerinde ek bonus ödemesi yapılamaz.",purpose:"Maaş tekliflerinin üst sınırını ve sözleşmelerde uygulanacak bonus yasağını açıklar.",items:[
"Oyuncuya verilecek maaş, güncel oyuncu değerinden düşük olamaz ve bu değerin en fazla 5 katı olabilir.",
"Transfer ve sözleşme işlemlerinde bonus ödemeleri tamamen kaldırılmıştır.",
"İmza bonusu, performans bonusu veya farklı bir ad altında ek bonus ödemesi yapılamaz.",
"Her oyuncu, bir sezon içerisinde ilgili işlemler kapsamında toplamda en fazla 50.000.000€ harcama yapabilir."
]},
{title:"Transfer ve Kiralama Sistemi",icon:"⇄",short:"Bonservis, oyuncunun takımda kalma süresi, sözleşme ve kiralama kuralları.",intro:"Oyuncu transferleri ve kiralama işlemleri belirlenen bedel sınırları, sözleşme şartları ve kadro limitleri çerçevesinde yapılır.",purpose:"Bonservis ve kiralama bedellerini, oyuncunun takımda kalma süresini, sözleşme süresini ve kiralık oyuncu sayısını düzenler.",items:[
"Oyuncu, mevcut kulübünün izni olmadan başka bir kulübe transfer olamaz.",
"Bir futbolcu bonservisli veya kiralık olarak gönderilmeden önce mevcut kulübünde en az yarım dönem forma giymelidir.",
"Bonservis bedeli, oyuncunun mevcut bonservis değerinin en fazla 4 katı olabilir.",
"Bir oyuncu, takımınızda en az yarım devre oynamadan satılamaz veya kiralanamaz.",
"Bonservis bedelinde anlaşmaya vardığınız bir futbolcuyla en az 1 yıllık sözleşme imzalamanız gerekir.",
"Takımınızın kadrosunda aynı anda en fazla 2 kiralık oyuncu bulunabilir.",
"Kiralama bedeli, oyuncunun mevcut kira değerinin en fazla 3 katı olabilir.",
"Kiralık oyuncunun maaşını hangi kulübün karşılayacağı, kiralayan kulüp ile oyuncunun ana kulübü arasında karşılıklı anlaşmayla belirlenir."
]},
{title:"UCL / UEL / UECL Gelir Sistemi",icon:"⌁",short:"Avrupa kupalarında maç, lig aşaması, tur ve şampiyonluk primleri.",intro:"Avrupa kupalarında elde edilen sonuçlar ve turnuva aşamaları aşağıdaki primlerle ödüllendirilir.",purpose:"Şampiyonlar Ligi, UEFA Avrupa Ligi ve UEFA Konferans Ligi gelir primlerini ayrı ayrı listeler.",items:[
"Şampiyonlar Ligi: galibiyet 10M€; beraberlik 5M€; lig etabına giriş 50M€; ilk 24'e kalma 30M€; son 16 40M€; çeyrek final 50M€; yarı final 60M€; final 70M€; şampiyonluk 200M€.",
"UEFA Avrupa Ligi: galibiyet 8M€; beraberlik 4M€; lig etabına giriş 40M€; ilk 24'e kalma 20M€; son 16 30M€; çeyrek final 40M€; yarı final 50M€; final 60M€; şampiyonluk 150M€.",
"UEFA Konferans Ligi: galibiyet 6M€; beraberlik 3M€; lig etabına giriş 30M€; ilk 24'e kalma 10M€; son 16 20M€; çeyrek final 30M€; yarı final 40M€; final 50M€; şampiyonluk 120M€."
]},
{title:"Stadyum Sistemi",icon:"▤",short:"Zorunlu stadyum sahipliği ve seviyeye göre takım gücü katkısı.",intro:"Stadyum sahibi olmak takım değerine güç katkısı sağlar. Her takımın stadyumunun olması zorunludur.",purpose:"Beş stadyum seviyesinin satın alma maliyetini ve takım gücüne eklediği miktarı listeler.",items:[
"1. Seviye: 100.000.000€; +2 güç.",
"2. Seviye: 250.000.000€; +4 güç.",
"3. Seviye: 500.000.000€; +6 güç.",
"4. Seviye: 750.000.000€; +8 güç.",
"5. Seviye: 1.000.000.000€; +10 güç.",
"Her takımın stadyum sahibi olması zorunludur."
]},
{title:"Katkı Sınırı Sistemi",icon:"⊙",short:"Mevkilere göre maç başına gol/asist sınırları.",intro:"MortaLeague katkı sistemi, mevkiye ve maç sayısına göre gol/asist (G/A) sınırları uygular.",purpose:"Forvet, orta saha, defans ve kaleci katkı limitlerini aynı yerde gösterir.",items:[
"Forvet: maç başına en fazla 3 G/A; 15 maçta bir en fazla 4 G/A.",
"Orta saha: maç başına en fazla 2 G/A; 15 maçta bir en fazla 3 G/A.",
"Defans: maç başına en fazla 1 G/A; 15 maçta bir en fazla 2 G/A.",
"Kaleci: 10 maçta en fazla 1 asist alabilir; 50 maçta bir 1 gol alabilir."
]},
{title:"Yaş Sistemi",icon:"◷",short:"Oyuncu yaş kategorileri ve sezon sonundaki değer artış/azalışları.",intro:"Oyuncular yaşlarına, gol, asist ve Gym performanslarına göre değer kazanır veya kaybeder. Yaş kaynaklı değer değişiklikleri sezon sonunda uygulanır.",purpose:"Yaş kategorilerini ve her yaş için belirtilen değer değişimini listeler.",items:[
"Yaş kategorileri: 16–19 Genç Yetenek; 20–23 Gelişen Yetenek; 24–27 Zirve Dönemi; 28–32 Deneyimli Oyuncu; 33–40 Veteran Oyuncu.",
"Genç Yetenek: 17 yaş +500K€; 18 yaş +450K€; 19 yaş +400K€.",
"Gelişen Yetenek: 20 yaş +350K€; 21 yaş +300K€; 22 yaş +250K€; 23 yaş +200K€.",
"Zirve Dönemi: 24 yaş +150K€; 25 yaş +100K€; 26 yaş +50K€; 27 yaş nötr.",
"Deneyimli Oyuncu: 29 yaş nötr; 30 yaş nötr; 31 yaş −250K€; 32 yaş −500K€.",
"Veteran Oyuncu: 33 yaş −2.5M€; 34 yaş −3M€; 35 yaş −3.5M€; 36 yaş −4M€; 37 yaş −5M€; 38 yaş −6M€; 39 yaş −8M€; 40 yaş −10M€.",
"Yaş değişimleri sezon sonunda oyuncu değerine eklenir veya düşülür."
]},
{title:"Kulüp Antrenman Paylaşımı",icon:"▧",short:"Kulüp antrenman gönderisinde adı bulunan oyuncuya +100.000€ değer katkısı.",intro:"Antrenman paylaşımını kulüp yönetimi yapar. Oyuncunun adı kulübün paylaştığı antrenman gönderisinde yer alıyorsa oyuncu değerine 100.000€ eklenir.",purpose:"Kulüp tarafından yapılan antrenman paylaşımında adı geçen futbolcuların alacağı oyuncu değeri katkısını açıklar.",items:[
"Antrenman paylaşımını oyuncu değil, kulüp yönetimi yapar.",
"Antrenman gönderisinde adı bulunan her oyuncunun değerine +100.000€ eklenir.",
"Antrenman sahası satın alma veya saha seviyesi sistemi bulunmaz.",
"Paylaşımda adının yer aldığını kontrol et; katkı kulüp gönderisine göre işlenir."
]},
{title:"Oyuncu Olma Kuralları",icon:"♙",short:"Oyuncu hakları, sözleşme, maaş, transfer, profil ve sezon sonu yükümlülükleri.",intro:"MortaLeague'e katılan her futbolcu aşağıdaki oyunculuk kurallarına uymalıdır. Ekonomik limitler ve sadakat sistemi de bu kuralların parçasıdır.",purpose:"Yeni katılan oyuncunun kulübe girişten sezon sonuna kadar bilmesi gereken hakları, sınırları ve sorumlulukları tek yerde toplar.",items:[
"Sözleşme ve oyuncu hakları: Kulüple sözleşme imzalarken gol, asist ve antrenman gibi konularda anlaşma sağlanır. Kulüp sözleşmedeki yükümlülüklerini yerine getirmezse oyuncu şikâyet hakkını kullanabilir.",
"Gol ve asist değerleri: Katkıların değeri mücadele edilen kulvara göre değişir. Her kulvarın güncel değerleri internet sitesindeki ilgili sistemde yer alır.",
"Yaş ve oyuncu değeri: Her sezon sonunda oyuncu yaşı 1 artırılır; yaş sistemindeki artış veya azalış oyuncu değerine uygulanır.",
"Maaş ve eşya sistemi: Ev, taşıt, telefon ve diğer eşya alımları yalnızca sezon sonunda veya sezon devre arasında yapılabilir. Bu dönemler dışında alışveriş yapılamaz. Toplam paran yeterliyse satın alım yaparsın; ürünün tam bedeli paranızdan düşülür ve satın alım postu paylaşılır.",
"Sezonluk harcama sınırı: Oyuncu, ilgili işlemler kapsamında bir sezonda toplam en fazla 50.000.000€ harcayabilir.",
"Transfer ve kiralama: Kulübünün izni olmadan başka kulübe transfer olamazsın. Bonservisli veya kiralık olarak gönderilmeden önce mevcut kulübünde en az yarım dönem forma giymelisin.",
"Minimum maaş: Alacağın maaş güncel oyuncu değerinden düşük olamaz. Maaş üst sınırı da güncel oyuncu değerinin 5 katıdır; sözleşme ve transfer bonusu ödenmez.",
"Kariyer biyografisi: Profilinde sabitlenmiş tek bir kariyer biyografi postu bulunmalıdır. Güncel yaş, değer, maaş, para, takım, gol, asist, Gym, Ant, eşyalar, ödüller ve kupalar bu postta tutulur. Yaşanan değer değişimleri ve yeni kariyer gelişmeleri yeni post açılarak değil, sabit biyografi postunun altında güncellenir. Her paylaşımda #MortaLeague etiketi bulunmalıdır.",
"Sezon sonu ödülleri: İlgili kanalda duyurulan ödül kategorilerine adaylık isteğe bağlıdır.",
"Sadakat bonusları: Sistem listesinde 2. sezon için 150.000€, 3. sezon için 200.000€ ve 4. sezon için 400.000€ bonus bulunur. Kiralanma, transfer veya sözleşme feshi sadakat serisini bitirir; 4. sezon bonusu son bonus olarak belirtilmiştir.\n\nKariyer biyografisi şablonu:\nKariyerim 🐅\n\nGoller;  | Asistler; | Gym;  | Ant;\n\nDeğerim; 1.000.000€\nYaşım; 16\nMaaşım; €\nParam; €\nTakımım;\n\nEşyalarım;\n\nÖdüllerim ve Kupa:\n\n#MortaLeague"
]},
{title:"Sadakat Bonusu Sistemi",icon:"✦",short:"Aynı kulüpte kesintisiz sezonlar için sadakat bonusları.",intro:"Bir oyuncu, herhangi bir kiralanma, transfer veya sözleşme feshi gerçekleşmeden aynı kulüpte aralıksız 4 sezon forma giyerse 2, 3 ve 4. sezonda sadakat bonusu kazanır.",purpose:"Aynı kulüpte istikrarlı şekilde forma giyen oyuncuların sezonlara göre kazanacağı sadakat bonuslarını ve bonus serisinin yenilenme şartını açıklar.",items:[
"2. sezon sadakat bonusu: 150.000€.",
"3. sezon sadakat bonusu: 200.000€.",
"4. sezon sadakat bonusu: 400.000€.",
"4. sezon bonusu son sadakat bonusudur; aynı kulüpte sonraki sezonlar için yeni sadakat bonusu kazanılmaz.",
"Bir oyuncunun kiralanması, transfer olması veya sözleşmesini feshetmesi mevcut sadakat serisini sona erdirir.",
"4. sezondan sonra yeniden sadakat bonusu kazanmak isteyen oyuncu, başka bir takımda yeni bir sadakat serisine başlamalıdır."
]}
];
const systemGrid = document.getElementById("systems-grid");
const systemSearch = document.getElementById("system-search");
const systemsCounter = document.getElementById("systems-results");
const systemsTotal = document.getElementById("systems-total");
const getFocusable = root => [...root.querySelectorAll(
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
)].filter(node => !node.hidden && node.getAttribute("aria-hidden") !== "true");

function renderSystems(query = "") {
  const q = String(query || "").trim().toLocaleLowerCase("tr-TR");
  const visible = systems.map((system, index) => ({ ...system, index }))
    .filter(system => !q || `${system.title} ${system.short} ${system.items.join(" ")}`
      .toLocaleLowerCase("tr-TR").includes(q));
  const fragment = document.createDocumentFragment();

  visible.forEach(system => {
    const card = document.createElement("article");
    card.className = "system-card stadium-system-card";
    card.style.setProperty("--stadium-index", String(system.index));
    const top = document.createElement("div");
    top.className = "system-card-top";
    const number = document.createElement("span");
    number.className = "system-number";
    number.append(document.createTextNode(String(system.index + 1).padStart(2, "0") + " "));
    const type = document.createElement("i");
    type.textContent = "/ SYSTEM";
    number.append(type);
    const glyph = document.createElement("span");
    glyph.className = "system-glyph";
    glyph.setAttribute("aria-hidden", "true");
    glyph.textContent = system.icon;
    top.append(number, glyph);

    const copy = document.createElement("div");
    copy.className = "system-card-copy";
    const title = document.createElement("h3");
    title.textContent = system.title;
    const summary = document.createElement("p");
    summary.textContent = system.short;
    copy.append(title, summary);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "system-detail-button";
    button.dataset.systemDetail = String(system.index);
    button.setAttribute("aria-label", system.title + " detaylarını görüntüle");
    const buttonText = document.createElement("span");
    buttonText.textContent = "TRİBÜNÜ AÇ";
    const arrow = document.createElement("b");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    button.append(buttonText, arrow);
    card.append(top, copy, button);
    fragment.append(card);
  });

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const message = document.createElement("p");
    message.textContent = "Bu aramayla eşleşen bir sistem bulunamadı.";
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "empty-state-clear";
    clear.dataset.systemClear = "true";
    clear.textContent = "Aramayı temizle";
    empty.append(message, clear);
    fragment.append(empty);
  }

  systemGrid.replaceChildren(fragment);
  if (systemsTotal) systemsTotal.textContent = String(systems.length).padStart(2, "0");
  if (systemsCounter) systemsCounter.textContent = `${visible.length} / ${systems.length} sistem`;
}
renderSystems();

const quickSystemFilters = [...document.querySelectorAll("[data-system-query]")];
const syncQuickFilters = value => {
  quickSystemFilters.forEach(button => {
    const active = button.dataset.systemQuery === value;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("active", active);
  });
};

systemSearch?.addEventListener("input", event => {
  renderSystems(event.currentTarget.value);
  syncQuickFilters(event.currentTarget.value);
});

quickSystemFilters.forEach(button => {
  button.addEventListener("click", () => {
    if (!systemSearch) return;
    const query = button.dataset.systemQuery || "";
    systemSearch.value = query;
    renderSystems(query);
    syncQuickFilters(query);
    systemSearch.focus({ preventScroll: true });
  });
});

systemSearch?.addEventListener("keydown", event => {
  if (event.key === "Escape" && systemSearch.value) {
    event.preventDefault();
    systemSearch.value = "";
    renderSystems("");
    syncQuickFilters("");
  }
});

const systemBackdrop = document.getElementById("system-detail-backdrop");
const systemClose = document.getElementById("system-detail-close");
const systemDialog = systemBackdrop?.querySelector(".system-detail-dialog");
let systemPreviousFocus = null;


function openSystemDetail(index) {
  const system = systems[index];
  if (!system || !systemBackdrop || !systemDialog) return;
  systemPreviousFocus = document.activeElement;
  document.getElementById("system-detail-number").textContent = String(index + 1).padStart(2, "0");
  document.getElementById("system-detail-title").textContent = system.title;
  document.getElementById("system-detail-intro").textContent = system.intro;
  document.getElementById("system-detail-purpose").textContent = system.purpose;
  const list = document.getElementById("system-detail-list");
  const items = system.items.map(item => {
    const li = document.createElement("li");
    li.textContent = item;
    return li;
  });
  list.replaceChildren(...items);
  systemDialog.scrollTop = 0;
  systemBackdrop.scrollTop = 0;
  
  systemBackdrop.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => {
    systemDialog.scrollTop = 0;
    systemClose?.focus({ preventScroll: true });
  });
}

function closeSystemDetail() {
  if (!systemBackdrop || systemBackdrop.hidden) return;
  systemBackdrop.hidden = true;
  document.body.classList.remove("modal-open");
  if (systemPreviousFocus instanceof HTMLElement) systemPreviousFocus.focus({ preventScroll: true });
}

systemGrid.addEventListener("click", event => {
  const clearButton = event.target.closest("[data-system-clear]");
  if (clearButton) {
    if (systemSearch) {
      systemSearch.value = "";
      renderSystems("");
      systemSearch.focus();
    }
    return;
  }
  const detailButton = event.target.closest("[data-system-detail]");
  if (detailButton) openSystemDetail(Number(detailButton.dataset.systemDetail));
});
systemClose?.addEventListener("click", closeSystemDetail);
systemBackdrop?.addEventListener("click", event => {
  if (event.target === systemBackdrop) closeSystemDetail();
});
document.addEventListener("keydown", event => {
  if (!systemBackdrop || systemBackdrop.hidden) return;
  if (event.key === "Escape") {
    closeSystemDetail();
    return;
  }
  if (event.key !== "Tab" || !systemDialog) return;
  const focusable = getFocusable(systemDialog);
  if (!focusable.length) {
    event.preventDefault();
    systemDialog.focus();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});


/* Minimal navigation with real browser history support. */
(() => {
  const allowedPages = new Set(["home", "systems"]);
  const pageButtons = [...document.querySelectorAll("[data-page]")];
  const pages = [...document.querySelectorAll(".page[id^='page-']")];
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("main-navigation");
  const navToggle = document.getElementById("nav-toggle");

  function closeNav(restoreFocus = false) {
    header?.classList.remove("menu-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Menüyü aç");
    if (restoreFocus) navToggle?.focus({ preventScroll: true });
  }

  navToggle?.addEventListener("click", () => {
    const isOpen = header?.classList.toggle("menu-open") ?? false;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
  });

  nav?.addEventListener("click", event => {
    if (event.target.closest("[data-page]")) closeNav();
  });

  document.addEventListener("pointerdown", event => {
    if (header && !header.contains(event.target)) closeNav();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && header?.classList.contains("menu-open")) {
      closeNav(true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeNav();
  }, { passive: true });

  function showPage(name, updateHistory = true) {
    closeNav();
    if (!allowedPages.has(name)) name = "home";
    pages.forEach(page => {
      const active = page.id === "page-" + name;
      page.classList.toggle("active", active);
      page.setAttribute("aria-hidden", String(!active));
    });
    pageButtons.forEach(button => {
      const active = button.dataset.page === name;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    if (updateHistory && window.location.hash !== "#" + name) {
      history.pushState({ page: name }, "", "#" + name);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    event.preventDefault();
    showPage(button.dataset.page);
  });

  const syncFromLocation = () => showPage(window.location.hash.slice(1) || "home", false);
  window.addEventListener("popstate", syncFromLocation);
  window.addEventListener("hashchange", syncFromLocation);
  showPage(window.location.hash.slice(1) || "home", false);

  document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k" &&
        !document.querySelector(".tour-backdrop:not([hidden]), .system-detail-backdrop:not([hidden])")) {
      event.preventDefault();
      systemSearch?.focus();
    }
  });
})();


/* Animated introduction to the Instagram-based MortaLeague roleplay format. */
(() => {
  const backdrop = document.getElementById("league-tour-backdrop");
  const openButton = document.getElementById("league-tour-open");
  const closeButton = document.getElementById("league-tour-close");
  const previousButton = document.getElementById("tour-prev");
  const nextButton = document.getElementById("tour-next");
  if (!backdrop || !openButton || !closeButton || !previousButton || !nextButton) return;

  const contentPanel = backdrop.querySelector(".tour-content");

  const steps = [{"kicker":"01 · İLK GÜNÜN","title":"Önce kendi futbolcu kimliğini oluştur.","description":"Lige bir futbolcu olarak katılıyorsun. Temsil edeceğin oyuncu için Instagram hesabını hazırla; kullanıcı adını, profil fotoğrafını ve bio bölümünü düzenle. Bu hesap artık MortaLeague içindeki oyuncu kimliğin. Duyurularını, kariyer paylaşımlarını ve hikâyeni buradan yürütürsün.","highlight":"İlk görevin: oyuncu hesabını hazırla ve kendini ligde tanıt. Bütün kariyer hikâyen bu profilde birikecek.","visual":"<div class=\"tour-scene\"><div class=\"journey-phone\"><div class=\"journey-phone-top\"><b>Instagram</b><span>♡　＋　☰</span></div><div class=\"journey-profile\"><div class=\"journey-avatar\">9</div><div><b>@senin.oyuncun</b><div class=\"journey-profile-stats\"><span><strong>01</strong> gönderi</span><span><strong>00</strong> takipçi</span><span><strong>00</strong> takip</span></div></div></div><div class=\"journey-bio\"><b>Ad Soyad · Santrafor</b><span>⚽ Yeni kulüp, yeni hedefler</span><span>🏟️ MortaLeague oyuncusu</span></div><div class=\"journey-post\"><div class=\"journey-post-art\"><small>NEW CHAPTER</small><strong>MY CAREER</strong><i>SEASON 01</i></div><div class=\"journey-post-caption\"><b>@senin.oyuncun</b> Yeni bir yolculuk başlıyor.</div></div><div class=\"journey-status\"><i></i> OYUNCU PROFİLİ HAZIRLANIYOR</div></div></div>"},{"kicker":"02 · KULÜP ARAYIŞI","title":"Sana uygun kulüple iletişime geç.","description":"Artık kulüp arayışına geçiyorsun. Kulüplerin duyurularını ve kadro ihtiyaçlarını takip et, yönetim hesaplarına Instagram DM üzerinden ulaş. Kendini tanıt, şartları konuş ve gelen teklifi değerlendir. İki taraf anlaşmadan transfer tamamlanmış sayılmaz.","highlight":"Bu aşamada acele karar verme: kulübü, teklif edilen rolü, maaşı ve transfer şartlarını birlikte değerlendir.","visual":"<div class=\"tour-scene\"><div class=\"journey-inbox\"><div class=\"journey-inbox-head\"><span class=\"journey-club-crest\">FC</span><div><b>Kulüp Yönetimi</b><small>@ornek kulübü · DM</small></div><i>●</i></div><div class=\"journey-inbox-note\">YENİ MESAJ · 1 okunmamış</div><div class=\"journey-message left\"><small>KULÜP YÖNETİMİ</small>Merhaba! Oyuncu profilini inceledik. Takımımızda seni görmek istiyoruz. Görüşebilir miyiz?</div><div class=\"journey-message right\"><small>SEN</small>Merhaba, teklifiniz için teşekkürler. Takımdaki rolümü ve sözleşme şartlarını öğrenmek isterim.</div><div class=\"journey-message left message-last\"><small>KULÜP YÖNETİMİ</small>Teklif detaylarını iletiyoruz. Şartları birlikte netleştirelim.</div><div class=\"journey-chat-compose\"><span>Mesaj yaz...</span><b>➤</b></div></div></div>"},{"kicker":"03 · SÖZLEŞME","title":"Anlaşmayı tamamla ve kulübüne katıl.","description":"Teklifte bonservis, maaş ve oyuncu yükümlülükleri netleşir. Gol, asist ve antrenman gibi konuları sözleşmede kararlaştırırsın. Kulüp sözleşmedeki yükümlülüklerini yerine getirmezse şikâyet hakkın vardır. Maaşın güncel oyuncu değerinden düşük olamaz ve 5 katını aşamaz. Bonservisli transferde en az 1 yıllık sözleşme gerekir.","highlight":"Maaş aralığı: güncel oyuncu değerin ile bu değerin 5 katı. İmza veya performans bonusu yok. Sözleşme şartlarının yerine getirilmemesi durumunda şikâyet hakkın var.","visual":"<div class=\"tour-scene\"><div class=\"journey-contract\"><div class=\"journey-contract-top\"><span>ML</span><div><b>OYUNCU SÖZLEŞMESİ</b><small>MORTALLEAGUE · DEMO</small></div><i>✓</i></div><div class=\"journey-contract-title\">PROFESYONEL FUTBOLCU SÖZLEŞMESİ</div><div class=\"journey-contract-fields\"><div><small>OYUNCU</small><b>@senin.oyuncun</b></div><div><small>KULÜP</small><b>ÖRNEK FC</b></div><div><small>TRANSFER</small><b>BONSERVİSLİ</b></div><div><small>SÖZLEŞME</small><b>EN AZ 1 YIL</b></div></div><div class=\"journey-contract-rule\"><span>MAAŞ SINIRI</span><b>Güncel değerin en fazla 5 katı</b></div><div class=\"journey-sign-row\"><span>OYUNCU ONAYI</span><b>✓ İMZALANDI</b></div><div class=\"journey-stamp\">SÖZLEŞME<br>ONAYLANDI</div></div></div>"},{"kicker":"04 · KULÜP ANTRENMAN PAYLAŞIMI","title":"Kulübün paylaşımında adın varsa değer kazanırsın.","description":"Antrenman sahası sistemi yok. Antrenman paylaşımını kulüp yönetimi yapar. Kulübün paylaştığı gönderide senin adın da yer alıyorsa oyuncu değerine 100.000 € eklersin. Paylaşımı takip et ve adının listede bulunduğunu kontrol et.","highlight":"Kulüp gönderisinde adın varsa: +100.000 € oyuncu değeri. Bu katkı, kulübün yaptığı paylaşıma göre işlenir.","visual":"<div class=\"tour-scene\"><div class=\"journey-club-training\"><div class=\"club-post-head\"><span class=\"club-post-crest\">FC</span><div><b>ÖRNEK FC</b><small>KULÜP RESMÎ HESABI · GÖNDERİ</small></div><i>•••</i></div><div class=\"club-training-art\"><div class=\"club-art-label\">TRAINING DAY <span>SEASON 01</span></div><div class=\"club-art-players\"><i>09</i><i>07</i><i>06</i><i>11</i></div><b>TAKIM ANTRENMANI</b><small>BUGÜNÜN KADROSU</small></div><div class=\"club-post-caption\"><b>ÖRNEK FC</b> Bugünkü antrenman kadromuz hazır. Çalışmaya devam! <span>#MortaLeague</span></div><div class=\"club-post-roster\"><small>PAYLAŞIMDA ADI GEÇEN OYUNCULAR</small><div><span class=\"roster-check\">✓</span><b>Ahmet</b><strong>+100.000 €</strong></div><div><span class=\"roster-check\">✓</span><b>Mehmet</b><strong>+100.000 €</strong></div><div class=\"roster-check\">✓</span><b>Senin oyuncun</b><strong>+100.000 €</strong></div></div><div class=\"club-post-value\"><span>ADIN PAYLAŞIMDA YER ALIYOR</span><b>+100.000 €</b><small>OYUNCU DEĞERİNE EKLENİR</small></div></div></div>"},{"kicker":"05 · MAÇ SİMÜLASYONU","title":"Takımının maçını yöneticiler simüle eder.","description":"MortaLeague karşılaşmaları futbolcular tarafından sahada oynanmaz. Takımların maçları Winner uygulamasında lig yöneticileri tarafından simüle edilir. Simülasyon tamamlanınca takımın maç sonucu ve toplam gol sayısı ilgili lig kanalında paylaşılır. Sen de kulübünün sonucunu ve duyurularını buradan takip edersin.","highlight":"Örnek: Bokspor simülasyonda 40 gol attı. Bu, her oyuncunun 40 gol attığı anlamına gelmez; takımın toplamı sonraki aşamada oyunculara dağıtılır.","visual":"<div class=\"tour-scene\"><div class=\"journey-match\"><div class=\"journey-match-top\"><span>WINNER · ADMIN SIMULATION</span><b>● MATCH COMPLETED</b></div><div class=\"journey-match-score\"><div><span class=\"journey-team-mark\">BK</span><small>BOKSPOR</small></div><strong>40 <i>GOL</i></strong><div><span class=\"journey-team-mark rival\">RF</span><small>RAKİP FC</small></div></div><div class=\"journey-sim-console\"><div class=\"journey-sim-console-head\"><span>WINNER MATCH ENGINE</span><b>ADMIN PANEL</b></div><div class=\"journey-sim-track\"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class=\"journey-sim-status\"><span>SIMÜLASYON TAMAMLANDI</span><b>✓ SONUÇ ONAYLANDI</b></div></div><div class=\"journey-channel-post\"><div class=\"journey-channel-head\"><span>▤</span><div><b>LİG SONUÇLARI</b><small>RESMİ KANAL · YÖNETİCİ PAYLAŞIMI</small></div><i>●</i></div><div class=\"journey-channel-message\"><small>MAÇ SONUCU</small><b>BOKSPOR</b><strong>40 GOL</strong><span>Simülasyon sonucu tamamlandı ve kanala aktarıldı.</span></div></div></div></div>"},{"kicker":"06 · OYUNCU KATKILARI","title":"Takımın gollerinden sana düşen pay belirlenir.","description":"Takımın toplam gol ve asist sayısı oyuncular arasında paylaştırılır. Kulüp yönetimi her futbolcunun kaç gol ve asist katkısı yaptığını belirler ve sonuçları açıklar. Örneğin Bokspor 40 gol attıysa Ahmet 7 gol 7 asist, başka bir oyuncu farklı sayıda katkı alabilir. Takımın 40 golü her oyuncuya ayrı ayrı yazılmaz.","highlight":"Örnek dağılım: Bokspor 40 takım golü → Ahmet 7 gol / 7 asist. Diğer oyuncuların katkıları da ayrı ayrı kaydedilir. Katkıların organizasyon kurallarına göre değerine yansır.","visual":"<div class=\"tour-scene\"><div class=\"journey-performance\"><div class=\"journey-performance-head\"><div class=\"journey-player-badge\">BK</div><div><b>BOKSPOR · OYUNCU KATKILARI</b><small>40 TAKIM GOLÜNÜN DAĞILIMI</small></div><span>CONFIRMED</span></div><div class=\"journey-distribution-total\"><small>TAKIMIN TOPLAM GOLÜ</small><strong>40</strong><span>OYUNCULARA DAĞITILAN KATKI</span></div><div class=\"journey-contribution-list\"><div class=\"journey-contribution-row featured\"><span class=\"contribution-avatar\">A</span><b>Ahmet</b><span><strong>7</strong><small>GOL</small></span><span><strong>7</strong><small>ASİST</small></span><i>✓</i></div><div class=\"journey-contribution-row\"><span class=\"contribution-avatar\">M</span><b>Mehmet</b><span><strong>5</strong><small>GOL</small></span><span><strong>4</strong><small>ASİST</small></span><i>✓</i></div><div class=\"journey-contribution-row\"><span class=\"contribution-avatar\">K</span><b>Kerem</b><span><strong>4</strong><small>GOL</small></span><span><strong>6</strong><small>ASİST</small></span><i>✓</i></div><div class=\"journey-contribution-row\"><span class=\"contribution-avatar\">+</span><b>Diğer oyuncular</b><span><strong>24</strong><small>GOL</small></span><span><strong>23</strong><small>ASİST</small></span><i>✓</i></div></div><div class=\"journey-result-note\">KATKILAR ONAYLANIR → OYUNCU KAYDINA İŞLENİR → DEĞER HESAPLANIR</div></div></div>"},{"kicker":"07 · KARİYERİNİ YÖNET","title":"Maaşını, değerini ve kulüp hayatını yönet.","description":"Ev, taşıt, telefon ve diğer eşya alımlarını yalnızca sezon sonunda veya sezon devre arasında yapabilirsin. Bu dönemlerin dışında alışveriş kapalıdır. Satın alma için toplam paran yeterli olmalı; ürünün tam bedeli paranızdan düşülür ve satın alım postu paylaşılır. Bir sezondaki toplam harcama sınırı 50.000.000€’dur. Her paylaşımında #MortaLeague kullan.","highlight":"Alışveriş dönemi: sezon sonu veya devre arası. Her postta #MortaLeague.","visual":"<div class=\"tour-scene\"><div class=\"journey-wallet\"><div class=\"journey-wallet-top\"><div><small>OYUNCU HESABI</small><b>@senin.oyuncun</b></div><span>€</span></div><div class=\"journey-wallet-balance\"><small>SEZONLUK KAZANCIN</small><strong>MAAŞ</strong><i>Örnek oyuncu hesabı</i></div><div class=\"journey-wallet-items\"><div><span class=\"wallet-item-icon\">▣</span><span><b>Telefon</b><small>Satın alım · değer katkısı</small></span><i>↗</i></div><div><span class=\"wallet-item-icon\">⌂</span><span><b>Ev</b><small>Satın alım · değer katkısı</small></span><i>↗</i></div><div><span class=\"wallet-item-icon\">➤</span><span><b>Taşıt</b><small>Satın alım · değer katkısı</small></span><i>↗</i></div></div><div class=\"journey-wallet-note\"><b>KARİYER EKONOMİSİ</b><span>Kazancını yönet · kurallara uygun harca · değerini geliştir</span></div></div></div>"},{"kicker":"08 · SEZON SONU","title":"Bir sezon biter, futbolcu hikâyen devam eder.","description":"Kariyer biyografi postunu profilinde sabitle. Bu tek postta gollerini, asistlerini, Gym ve Ant sayılarını, güncel değerini, yaşını, maaşını, paranı, takımını, eşyalarını, ödüllerini ve kupalarını tut. Değer değişimleri ve yeni gelişmeler olduğunda yeni post açmak yerine sabit postun altında biyografini güncelle. Her postta #MortaLeague etiketi kullan.","highlight":"Sabit kariyer postu: güncel istatistikler + değer + yaş + maaş + para + takım + eşyalar + ödüller/kupalar. Her postta #MortaLeague.","visual":"<div class=\"tour-scene\"><div class=\"journey-finale\"><div class=\"journey-finale-top\"><span>SEASON 01</span><b>CAREER RECAP</b></div><div class=\"journey-finale-card\"><div class=\"finale-medal\">✦</div><small>SEZON TAMAMLANDI</small><h3>İLK BÖLÜM<br><em>TAMAMLANDI.</em></h3><p>@senin.oyuncun · Örnek FC</p><div class=\"finale-summary\"><span>MAÇLAR</span><span>PERFORMANS</span><span>HİKÂYE</span></div></div><div class=\"journey-season-line\"><div class=\"season-node done\"><i>✓</i><span>SEZON 01</span></div><div class=\"season-connector\"></div><div class=\"season-node next\"><i>02</i><span>SEZON 02</span></div><div class=\"season-connector\"></div><div class=\"season-node next\"><i>03</i><span>HEDEFİN</span></div></div><div class=\"journey-loyalty\"><b>LOYALTY SYSTEM</b><span>Aynı kulüpte istikrar göster, sadakat serini koru.</span><i>✦</i></div></div></div>"},{"kicker":"09 · OYUNCU KURALLARI","title":"Lige başlamadan haklarını ve sınırlarını öğren.","description":"MortaLeague'de oyuncu olmak yalnızca katkı toplamak değildir. Sözleşme şartların, transfer iznin, maaş sınırın, sezonluk harcaman, profil paylaşımların ve sadakat serin belirli kurallara bağlıdır. Bu kuralları takip etmek kariyerini sorunsuz sürdürmeni sağlar. Alışveriş yalnızca sezon sonunda veya devre arasında yapılabilir. Kariyer biyografindeki değer değişimleri ve gelişmeler sabit postun altında güncellenir. Her paylaşımında #MortaLeague bulunmalıdır.","highlight":"Kariyer biyografi postunu sabitle. Güncel değerini ve istatistiklerini doğru tut. Kulüp sözleşmene uymazsa şikâyet hakkın olduğunu unutma.","visual":"<div class=\"tour-scene\"><div class=\"journey-rules\"><div class=\"journey-rules-head\"><span>ML</span><div><b>OYUNCU EL KİTABI</b><small>YENİ KATILANLAR İÇİN KONTROL LİSTESİ</small></div><i>09</i></div><div class=\"journey-rule-grid\"><div><b>01</b><span>Sözleşme hakları</span><small>Şartları baştan netleştir; ihlalde şikâyet hakkın var.</small></div><div><b>02</b><span>Kulvar katkıları</span><small>Gol ve asist değerleri organizasyona göre değişir.</small></div><div><b>03</b><span>Yaş ve değer</span><small>Her sezon +1 yaş; yaş sistemine göre değer güncellemesi.</small></div><div><b>04</b><span>Maaş ve alışveriş</span><small>Sezon sonunda alışveriş; 50M€ yıllık harcama sınırı.</small></div><div><b>06</b><span>Transfer izni</span><small>Kulüp izni ve en az yarım dönem şartı.</small></div><div><b>07</b><span>Maaş aralığı</span><small>Oyuncu değerinin 1–5 katı; bonus yok.</small></div><div><b>08</b><span>Kariyer biyografisi</span><small>Değer, gol ve asistleri yaz; postu sabitle.</small></div><div><b>09</b><span>Sezon ödülleri</span><small>Adaylık isteğe bağlı.</small></div></div><div class=\"journey-rules-loyalty\"><b>✦ SADAKAT</b><span>150.000€ · 200.000€ · 400.000€</span><small>Sadakat serisi kiralama, transfer veya sözleşme feshiyle biter.</small></div></div></div>"},{"kicker":"10 · KARİYER BİYOGRAFİN","title":"Kariyerini tek bir sabit postta güncel tut.","description":"Bu şablonu Instagram'da tek bir gönderi olarak paylaş ve profilinde sabitle. Goller, asistler, Gym, Ant, değer, yaş, maaş, para, takım, eşyalar, ödüller ve kupalar burada tutulur. Yeni bir değer değişikliği veya kariyer gelişmesi olduğunda yeni biyografi postu açma; sabit gönderinin altında güncelleme paylaş. Her paylaşımında #MortaLeague etiketi bulunmalı. Aşağıdaki metni kopyalayıp kendi bilgilerinle doldur.","highlight":"Önemli: Biyografi tek sabit posttur. Değişiklikleri bu postun altında duyur; her postta #MortaLeague kullan.","visual":"<div class=\"tour-scene\"><div class=\"journey-bio-copy\"><div class=\"journey-bio-top\"><div><b>OYUNCU KARİYER BİYOGRAFİSİ</b><small>INSTAGRAM SABİT GÖNDERİ ŞABLONU</small></div><span>10 / 10</span></div><p class=\"journey-bio-explain\">Metni kopyala, kendi bilgilerinle doldur ve profilinde sabitle. Değer değişikliklerini bu gönderinin altında paylaş.</p><textarea class=\"journey-bio-template\" readonly aria-label=\"Kopyalanabilir kariyer biyografisi şablonu\">Kariyerim 🐅\n\nGoller;  | Asistler; | Gym;  | Ant;\n\nDeğerim; 1.000.000 €\nYaşım; 16\nMaaşım; €\nParam; €\nTakımım;\n\nEşyalarım;\n\nÖdüllerim ve Kupa:\n\n#MortaLeague</textarea><button type=\"button\" class=\"journey-bio-copy-button\" data-copy-career-bio>Kariyer biyografisini kopyala <span>▣</span></button><small class=\"journey-bio-foot\">HER PAYLAŞIMDA #MORTALEAGUE</small></div></div>"}];

  let current = 0;
  let previousFocus = null;


  const render = () => {
    const step = steps[current];
    document.getElementById("tour-kicker").textContent = step.kicker;
    document.getElementById("tour-title").textContent = step.title;
    document.getElementById("tour-description").textContent = step.description;
    document.getElementById("tour-highlight").textContent = step.highlight;
    document.getElementById("tour-visual").innerHTML = step.visual;
    if (contentPanel) contentPanel.scrollTop = 0;
    document.getElementById("tour-step-count").textContent = `${String(current+1).padStart(2,"0")} / ${String(steps.length).padStart(2,"0")}`;
    document.getElementById("tour-progress-fill").dataset.progress = String(current + 1);
    document.getElementById("tour-dots").innerHTML = steps.map((item,index) => `<button type="button" class="tour-dot${index===current?" active":""}" data-tour-go="${index}" aria-label="${index+1}. adıma git" ${index===current?'aria-current="step"':""}></button>`).join("");
    previousButton.disabled = current === 0;
    nextButton.innerHTML = current === steps.length-1 ? "Rehberi bitir <span>✓</span>" : "Sonraki adım <span>→</span>";
  };

  const open = () => {
    previousFocus = document.activeElement;

    current = 0;
    render();
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    closeButton.focus({preventScroll:true});
  };

  const close = () => {
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus({preventScroll:true});
  };

  const move = (delta) => {
    const next = current + delta;
    if (next < 0) return;
    if (next >= steps.length) { close(); return; }
    current = next;
    render();
  };


  backdrop.addEventListener("click", async (event) => {
    const copyButton = event.target.closest("[data-copy-career-bio]");
    if (!copyButton) return;
    const template = backdrop.querySelector(".journey-bio-template");
    if (!template) return;
    try {
      await navigator.clipboard.writeText(template.value);
      copyButton.innerHTML = "Kopyalandı <span>✓</span>";
    } catch {
      template.focus();
      template.select();
      copyButton.innerHTML = "Metin seçildi, kopyalayabilirsin <span>✓</span>";
    }
  });
  openButton.addEventListener("click", open);
  closeButton.addEventListener("click", close);
  previousButton.addEventListener("click", () => move(-1));
  nextButton.addEventListener("click", () => move(1));
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) close();
    const dot = event.target.closest("[data-tour-go]");
    if (dot) { current = Number(dot.dataset.tourGo); render(); }
  });
  document.addEventListener("keydown", event => {
    if (backdrop.hidden) return;
    if (event.key === "Escape") {
      close();
      return;
    }
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "Tab") {
      const focusable = getFocusable(backdrop);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
