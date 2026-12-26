# J.A.R.V.I.S.

Tarayıcıda çalışan sesli kişisel asistan arayüzü (`index.html`).

- Konuşarak ya da yazarak soru sorulur; cevabı seçilen yapay zeka verir ve seçilen sesle okunur.
- Beyin seçimi (Ayarlar → Yapay zeka): Claude hesabı (claude.ai içinde, anahtarsız), ya da kendi API anahtarınla Claude API, ChatGPT (OpenAI) veya Gemini.
- Google Takvim ve Gmail'e bakabilir, istenirse web'de arar.
- Takvime etkinlik ekleyebilir; her etkinlik önce ekranda onay kartıyla gösterilir, "Ekle"ye basılmadan hiçbir şey eklenmez.
- Dönen parçacık küresi, saat, bağlantı göstergeleri ve altyazılı holografik HUD görünümü.
- Ses ayarları: Claude sesleri, ChatGPT sesleri (OpenAI anahtarıyla, ör. Fable, Onyx) veya cihaz sesleri; hız ve ton.

## Windows uygulaması (.exe)

Depodaki [Releases](../../releases) sayfasından indir:

- **Jarvis-Kurulum-x.y.z.exe**: kurar, Başlat menüsüne ve masaüstüne ekler.
- **Jarvis-Tasinabilir-x.y.z.exe**: kurulum istemez, doğrudan açılır.

İlk açılışta sağ alttaki Ayarlar düğmesinden Claude API, ChatGPT veya Gemini'yi seç, API anahtarını yapıştır, "Bağlantıyı test et"e bas. Anahtar bilgisayarda Windows'un şifrelemesiyle (DPAPI) saklanır.

- Mikrofon, sesi kaydedip OpenAI ya da Gemini anahtarıyla yazıya döker; bu ikisinden biri yoksa yazarak kullanılır.
- `Alt+Shift+J` ile her yerden çağrılır; pencere kapatılınca sistem tepsisine iner. Tepsi menüsünde "Windows ile başlat" ve "Çıkış" var.
- Takvim ve Gmail bu sürümde yok (yalnızca claude.ai sürümünde).
- Uygulama imzasız olduğu için Windows ilk açılışta "Windows bilgisayarınızı korudu" diyebilir: "Ek bilgi" → "Yine de çalıştır".

Kaynaktan çalıştırmak için: `npm install` ve `npm start`. .exe dosyaları her `main` güncellemesinde GitHub Actions'ta (`.github/workflows/windows-exe.yml`) Windows üzerinde derlenir.

## Claude masaüstü uygulamasından kurulum

claude.ai sürümü (Claude hesabıyla, takvim ve Gmail dahil) bilgisayara uygulama olarak da kurulabilir: sayfayı Claude masaüstü uygulamasında (Windows veya Mac) aç ve sağ üstteki "PC uygulaması olarak kur" düğmesine bas. Kurulan uygulamanın kendi penceresi ve simgesi olur. Ayarlar → PC uygulaması bölümünden izin verilirse:

- `Alt+Shift+J` ile her yerden çağrılır ve dinlemeye başlar,
- sistem tepsisinde simgesi olur (Göster, Dinle),
- pencere gizliyken cevaplar bildirim olarak gelir.

Uygulama dosyalara erişmez ve komut çalıştırmaz.

## İki çalışma şekli

**claude.ai içinde (artifact):** Claude hesabınla çalışır; takvim, Gmail, Claude sesleri ve mikrofon buradan gelir. Güvenlik kuralı dış sitelere bağlanmayı engellediği için API anahtarları burada çalışmaz.

**Bağımsız (bu dosyayı tarayıcıda açarak):** `index.html`'i Chrome veya Edge'de aç, Ayarlar'dan Claude, ChatGPT ya da Gemini anahtarını gir, "Bağlantıyı test et"e bas. Mikrofon tarayıcının konuşma tanımasıyla çalışır. Takvim ve Gmail bu modda yok.

API anahtarı yalnızca o tarayıcının yerel deposunda tutulur ve doğrudan seçilen servise gönderilir; bu depoya hiçbir anahtar eklenmez. Ortak bir bilgisayarda işin bitince "Anahtarı sil"e bas.
