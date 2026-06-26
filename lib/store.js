// localStorage tabanlı basit veri katmanı.
// Tüm randevular ve ayarlar tarayıcıda saklanır.

const APPT_KEY = "berber_randevular";
const SETTINGS_KEY = "berber_ayarlar";

export const DURUMLAR = {
  bekliyor: { etiket: "Bekliyor", className: "s-bekliyor" },
  onaylandi: { etiket: "Yapıldı", className: "s-onaylandi" },
  iptal: { etiket: "İptal Edildi", className: "s-iptal" },
};

// Durum değiştirme sırası (butona tıklayınca dönecek sıralama için de kullanılır)
export const DURUM_SIRASI = ["bekliyor", "onaylandi", "iptal"];

// Varsayılan ayarlar. Kod kopyalanıp başka berbere satıldığında
// bunlar Ayarlar sayfasından değiştirilir; hiçbir yere gömülü değildir.
export const VARSAYILAN_AYARLAR = {
  berberAdi: "Berber Salonu",
  slogan: "Erkek Kuaförü",
  baslikAltYazi: "Randevu Sistemi",
  acilis: "09:00",
  kapanis: "20:00",
  hizmetler: ["Saç", "Sakal", "Saç + Sakal", "Çocuk Saç"],
};

function isBrowser() {
  return typeof window !== "undefined";
}

export function getSettings() {
  if (!isBrowser()) return { ...VARSAYILAN_AYARLAR };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...VARSAYILAN_AYARLAR };
    return { ...VARSAYILAN_AYARLAR, ...JSON.parse(raw) };
  } catch {
    return { ...VARSAYILAN_AYARLAR };
  }
}

export function saveSettings(settings) {
  if (!isBrowser()) return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function getAppointments() {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(APPT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveAppointments(list) {
  if (!isBrowser()) return;
  localStorage.setItem(APPT_KEY, JSON.stringify(list));
}

export function addAppointment(appt) {
  const list = getAppointments();
  const yeni = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    durum: "bekliyor",
    ...appt,
  };
  const guncel = [...list, yeni];
  saveAppointments(guncel);
  return guncel;
}

export function updateAppointment(id, patch) {
  const guncel = getAppointments().map((a) =>
    a.id === id ? { ...a, ...patch } : a
  );
  saveAppointments(guncel);
  return guncel;
}

export function deleteAppointment(id) {
  const guncel = getAppointments().filter((a) => a.id !== id);
  saveAppointments(guncel);
  return guncel;
}

// Bugünün tarihini YYYY-MM-DD formatında döndürür (yerel saat)
export function bugun() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

// Açılış-kapanış aralığında 30'ar dakikalık saat seçenekleri üretir.
// Randevu eklerken saat seçimi için kullanılır.
export function saatSecenekleri(acilis, kapanis) {
  const toMin = (s) => {
    const [h, m] = (s || "").split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    return h * 60 + m;
  };
  let bas = toMin(acilis);
  let son = toMin(kapanis);
  if (bas == null || son == null || son <= bas) {
    bas = 9 * 60;
    son = 20 * 60;
  }
  const list = [];
  for (let t = bas; t <= son; t += 30) {
    const h = String(Math.floor(t / 60)).padStart(2, "0");
    const m = String(t % 60).padStart(2, "0");
    list.push(`${h}:${m}`);
  }
  return list;
}

// Tüm verileri (ayarlar + randevular) tek bir nesne olarak verir — yedekleme için.
export function exportData() {
  return {
    surum: 1,
    disaAktarmaTarihi: new Date().toISOString(),
    ayarlar: getSettings(),
    randevular: getAppointments(),
  };
}

// Yedek dosyasından verileri geri yükler. Başarılıysa true döner.
export function importData(obj) {
  if (!obj || typeof obj !== "object") return false;
  if (Array.isArray(obj.randevular)) {
    saveAppointments(obj.randevular);
  }
  if (obj.ayarlar && typeof obj.ayarlar === "object") {
    saveSettings({ ...VARSAYILAN_AYARLAR, ...obj.ayarlar });
  }
  return true;
}
