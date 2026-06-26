"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getSettings,
  saveSettings,
  VARSAYILAN_AYARLAR,
  exportData,
  importData,
} from "@/lib/store";

export default function AyarlarSayfasi() {
  const router = useRouter();
  const [yuklendi, setYuklendi] = useState(false);
  const [ayar, setAyar] = useState(VARSAYILAN_AYARLAR);
  const [hizmetMetni, setHizmetMetni] = useState("");
  const [mesaj, setMesaj] = useState("");
  const dosyaRef = useRef(null);

  useEffect(() => {
    const s = getSettings();
    setAyar(s);
    setHizmetMetni((s.hizmetler || []).join("\n"));
    setYuklendi(true);
  }, []);

  function alanGuncelle(key, value) {
    setAyar((a) => ({ ...a, [key]: value }));
  }

  function kaydet() {
    const hizmetler = hizmetMetni
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    const temiz = {
      ...ayar,
      berberAdi: (ayar.berberAdi || "").trim() || VARSAYILAN_AYARLAR.berberAdi,
      hizmetler,
    };
    saveSettings(temiz);
    setAyar(temiz);
    bilgiVer("Ayarlar kaydedildi.");
  }

  function bilgiVer(t) {
    setMesaj(t);
    setTimeout(() => setMesaj(""), 2500);
  }

  // ---- Yedekleme ----
  function yedekAl() {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const gun = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `berber-yedek-${gun}.json`;
    a.click();
    URL.revokeObjectURL(url);
    bilgiVer("Yedek dosyası indirildi.");
  }

  function geriYukleSec() {
    dosyaRef.current?.click();
  }

  function dosyaSecildi(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        const adet = Array.isArray(obj.randevular) ? obj.randevular.length : 0;
        if (
          !confirm(
            `Yedek geri yüklenecek (${adet} randevu). Mevcut veriler bununla değiştirilecek. Devam edilsin mi?`
          )
        ) {
          e.target.value = "";
          return;
        }
        if (importData(obj)) {
          const s = getSettings();
          setAyar(s);
          setHizmetMetni((s.hizmetler || []).join("\n"));
          bilgiVer("Yedek geri yüklendi.");
        } else {
          bilgiVer("Dosya okunamadı.");
        }
      } catch {
        bilgiVer("Geçersiz yedek dosyası.");
      }
      e.target.value = "";
    };
    reader.readAsText(file);
  }

  if (!yuklendi) return null;

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <button className="icon-btn" onClick={() => router.push("/")}>
              ← Geri
            </button>
            <div className="brand-name" style={{ fontSize: 18 }}>
              Ayarlar
            </div>
          </div>
        </div>
      </header>

      <main className="app">
        {mesaj && <div className="toast">{mesaj}</div>}

        {/* Salon bilgileri */}
        <div className="card">
          <div className="section-title">Salon Bilgileri</div>
          <div className="field" style={{ marginBottom: 12 }}>
            <label>Salon / Berber Adı</label>
            <input
              value={ayar.berberAdi}
              onChange={(e) => alanGuncelle("berberAdi", e.target.value)}
              placeholder="Berber Salonu"
            />
          </div>
          <div className="field" style={{ marginBottom: 12 }}>
            <label>Slogan (logo altında görünür)</label>
            <input
              value={ayar.slogan}
              onChange={(e) => alanGuncelle("slogan", e.target.value)}
              placeholder="Erkek Kuaförü"
            />
          </div>
          <div className="field">
            <label>Başlık Alt Yazısı</label>
            <input
              value={ayar.baslikAltYazi}
              onChange={(e) => alanGuncelle("baslikAltYazi", e.target.value)}
              placeholder="Randevu Sistemi"
            />
          </div>
        </div>

        {/* Çalışma saatleri */}
        <div className="card">
          <div className="section-title">Çalışma Saatleri</div>
          <div className="form-row" style={{ marginBottom: 0 }}>
            <div className="field">
              <label>Açılış</label>
              <input
                type="time"
                value={ayar.acilis}
                onChange={(e) => alanGuncelle("acilis", e.target.value)}
              />
            </div>
            <div className="field">
              <label>Kapanış</label>
              <input
                type="time"
                value={ayar.kapanis}
                onChange={(e) => alanGuncelle("kapanis", e.target.value)}
              />
            </div>
          </div>
          <p className="hint">
            Randevu eklerken saat seçenekleri bu aralığa göre listelenir.
          </p>
        </div>

        {/* Hizmetler */}
        <div className="card">
          <div className="section-title">Hizmet Listesi</div>
          <div className="field">
            <label>Her satıra bir hizmet yazın</label>
            <textarea
              className="textarea"
              rows={5}
              value={hizmetMetni}
              onChange={(e) => setHizmetMetni(e.target.value)}
              placeholder={"Saç\nSakal\nSaç + Sakal"}
            />
          </div>
          <p className="hint">
            Bu hizmetler randevu eklerken açılır listede görünür.
          </p>
        </div>

        <button className="btn-primary" onClick={kaydet}>
          Ayarları Kaydet
        </button>

        {/* Yedekleme */}
        <div className="card" style={{ marginTop: 20 }}>
          <div className="section-title">Veri Yedekleme</div>
          <p className="hint" style={{ marginTop: 0, marginBottom: 12 }}>
            Veriler bu cihazın tarayıcısında saklanır. Kaybetmemek için ara ara
            yedek alın; yeni cihaza taşırken geri yükleyin.
          </p>
          <div className="form-row" style={{ marginBottom: 0 }}>
            <button className="btn-ghost" onClick={yedekAl}>
              ⬇ Yedek Al
            </button>
            <button className="btn-ghost" onClick={geriYukleSec}>
              ⬆ Geri Yükle
            </button>
          </div>
          <input
            ref={dosyaRef}
            type="file"
            accept="application/json,.json"
            style={{ display: "none" }}
            onChange={dosyaSecildi}
          />
        </div>
      </main>
    </>
  );
}
