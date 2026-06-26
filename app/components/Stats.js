"use client";

import { DURUMLAR } from "@/lib/store";

// Seçili güne ait analiz / istatistikler.
export default function Stats({ appts, tarihEtiket }) {
  const toplam = appts.length;
  const onaylandi = appts.filter((a) => a.durum === "onaylandi").length;
  const iptal = appts.filter((a) => a.durum === "iptal").length;
  const bekliyor = appts.filter((a) => a.durum === "bekliyor").length;

  const yuzde = (n) => (toplam === 0 ? 0 : Math.round((n / toplam) * 100));

  const satirlar = [
    { key: "onaylandi", n: onaylandi },
    { key: "bekliyor", n: bekliyor },
    { key: "iptal", n: iptal },
  ];

  return (
    <div>
      <div className="section-title">{tarihEtiket} — Özet</div>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="stat-num">{toplam}</div>
          <div className="stat-label">Toplam Randevu</div>
        </div>
        <div className="stat-box">
          <div className="stat-num t-yesil">{onaylandi}</div>
          <div className="stat-label">Yapıldı</div>
        </div>
        <div className="stat-box">
          <div className="stat-num t-turuncu">{bekliyor}</div>
          <div className="stat-label">Bekliyor</div>
        </div>
        <div className="stat-box">
          <div className="stat-num t-kirmizi">{iptal}</div>
          <div className="stat-label">İptal Edildi</div>
        </div>
      </div>

      <div className="card">
        <div className="section-title">Dağılım</div>
        {toplam === 0 ? (
          <div style={{ color: "var(--gri-yazi)", fontSize: 14 }}>
            Bu güne ait randevu yok.
          </div>
        ) : (
          satirlar.map((s) => (
            <div className="bar-row" key={s.key}>
              <div className="bar-label">{DURUMLAR[s.key].etiket}</div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${DURUMLAR[s.key].className}`}
                  style={{ width: `${yuzde(s.n)}%` }}
                />
              </div>
              <div className="bar-val">{s.n}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
