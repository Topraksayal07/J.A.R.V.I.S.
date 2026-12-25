# J.A.R.V.I.S.

Tarayıcıda çalışan sesli kişisel asistan arayüzü (`index.html`).

- Konuşarak ya da yazarak soru sorulur; cevabı seçilen yapay zeka verir ve seçilen sesle okunur.
- Beyin seçimi (Ayarlar → Yapay zeka): Claude hesabı (claude.ai içinde, anahtarsız), ya da kendi API anahtarınla Claude API, ChatGPT (OpenAI) veya Gemini.
- Google Takvim ve Gmail'e bakabilir, istenirse web'de arar.
- Takvime etkinlik ekleyebilir; her etkinlik önce ekranda onay kartıyla gösterilir, "Ekle"ye basılmadan hiçbir şey eklenmez.
- Dönen parçacık küresi, saat, bağlantı göstergeleri ve altyazılı holografik HUD görünümü.
- Ses ayarları: Claude sesleri, ChatGPT sesleri (OpenAI anahtarıyla, ör. Fable, Onyx) veya cihaz sesleri; hız ve ton.

## PC uygulaması

claude.ai sürümü bilgisayara uygulama olarak kurulabilir: sayfayı Claude masaüstü uygulamasında (Windows veya Mac) aç ve sağ üstteki "PC uygulaması olarak kur" düğmesine bas. Kurulan uygulamanın kendi penceresi ve simgesi olur. Ayarlar → PC uygulaması bölümünden izin verilirse:

- `Alt+Shift+J` ile her yerden çağrılır ve dinlemeye başlar,
- sistem tepsisinde simgesi olur (Göster, Dinle),
- pencere gizliyken cevaplar bildirim olarak gelir.

Uygulama dosyalara erişmez ve komut çalıştırmaz.

## İki çalışma şekli

**claude.ai içinde (artifact):** Claude hesabınla çalışır; takvim, Gmail, Claude sesleri ve mikrofon buradan gelir. Güvenlik kuralı dış sitelere bağlanmayı engellediği için API anahtarları burada çalışmaz.

**Bağımsız (bu dosyayı tarayıcıda açarak):** `index.html`'i Chrome veya Edge'de aç, Ayarlar'dan Claude, ChatGPT ya da Gemini anahtarını gir, "Bağlantıyı test et"e bas. Mikrofon tarayıcının konuşma tanımasıyla çalışır. Takvim ve Gmail bu modda yok.

API anahtarı yalnızca o tarayıcının yerel deposunda tutulur ve doğrudan seçilen servise gönderilir; bu depoya hiçbir anahtar eklenmez. Ortak bir bilgisayarda işin bitince "Anahtarı sil"e bas.
