"use client";

import { useMemo, useState } from "react";
import { saatSecenekleri } from "@/lib/store";

// Yeni randevu ekleme formu.
// Hizmetler ayarlardan gelir (varsa açılır liste); saatler çalışma saatlerinden üretilir.
export default function AppointmentForm({
  defaultDate,
  hizmetler = [],
  acilis,
  kapanis,
  onAdd,
}) {
  const [ad, setAd] = useState("");
  const [tarih, setTarih] = useState(defaultDate);
  const [saat, setSaat] = useState("");
  const [hizmet, setHizmet] = useState("");

  const saatler = useMemo(
    () => saatSecenekleri(acilis, kapanis),
    [acilis, kapanis]
  );

  function gonder(e) {
    e.preventDefault();
    if (!ad.trim() || !tarih || !saat) return;
    onAdd({
      ad: ad.trim(),
      tarih,
      saat,
      hizmet: hizmet.trim(),
    });
    setAd("");
    setSaat("");
    setHizmet("");
  }

  return (
    <form className="card" onSubmit={gonder}>
      <div className="section-title">Yeni Randevu</div>

      <div className="form-row">
        <div className="field">
          <label>Müşteri Adı</label>
          <input
            value={ad}
            onChange={(e) => setAd(e.target.value)}
            placeholder="Örn. Ahmet Yılmaz"
          />
        </div>
        <div className="field">
          <label>Hizmet</label>
          {hizmetler.length > 0 ? (
            <select value={hizmet} onChange={(e) => setHizmet(e.target.value)}>
              <option value="">Seçiniz</option>
              {hizmetler.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          ) : (
            <input
              value={hizmet}
              onChange={(e) => setHizmet(e.target.value)}
              placeholder="Saç + Sakal"
            />
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label>Tarih</label>
          <input
            type="date"
            value={tarih}
            onChange={(e) => setTarih(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Saat</label>
          <select value={saat} onChange={(e) => setSaat(e.target.value)}>
            <option value="">Seçiniz</option>
            {saatler.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn-primary">
        Randevu Ekle
      </button>
    </form>
  );
}
