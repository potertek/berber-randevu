"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAppointments,
  addAppointment,
  updateAppointment,
  deleteAppointment,
  getSettings,
  bugun,
  DURUMLAR,
} from "@/lib/store";
import StatusControl from "./components/StatusControl";
import AppointmentForm from "./components/AppointmentForm";
import Stats from "./components/Stats";

export default function Home() {
  const router = useRouter();
  const [yuklendi, setYuklendi] = useState(false);
  const [appts, setAppts] = useState([]);
  const [ayar, setAyar] = useState(null);
  const [tab, setTab] = useState("randevular"); // randevular | analiz
  const [seciliTarih, setSeciliTarih] = useState("");

  // İlk yükleme — localStorage'tan oku
  useEffect(() => {
    setAppts(getAppointments());
    setAyar(getSettings());
    setSeciliTarih(bugun());
    setYuklendi(true);
  }, []);

  // Seçili güne ait randevular, saate göre sıralı
  const gununRandevulari = useMemo(() => {
    return appts
      .filter((a) => a.tarih === seciliTarih)
      .sort((a, b) => a.saat.localeCompare(b.saat));
  }, [appts, seciliTarih]);

  function handleAdd(data) {
    setAppts(addAppointment(data));
    // Eklenen randevunun tarihine geç ki kullanıcı görsün
    setSeciliTarih(data.tarih);
  }

  function handleStatus(id, durum) {
    setAppts(updateAppointment(id, { durum }));
  }

  function handleDelete(id) {
    if (confirm("Bu randevu silinsin mi?")) {
      setAppts(deleteAppointment(id));
    }
  }

  const tarihEtiket = useMemo(() => {
    if (!seciliTarih) return "";
    if (seciliTarih === bugun()) return "Bugün";
    try {
      return new Date(seciliTarih + "T00:00:00").toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        weekday: "long",
      });
    } catch {
      return seciliTarih;
    }
  }, [seciliTarih]);

  if (!yuklendi || !ayar) {
    return null; // hydration uyumsuzluğunu önlemek için ilk render boş
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-logo">✂️</div>
            <div style={{ minWidth: 0 }}>
              <div className="brand-name">{ayar.berberAdi}</div>
              <div className="brand-sub">
                {ayar.slogan || ayar.baslikAltYazi || "Randevu Sistemi"}
              </div>
            </div>
          </div>
          <button className="icon-btn" onClick={() => router.push("/ayarlar")}>
            ⚙ Ayarlar
          </button>
        </div>
      </header>

      <main className="app">
        <div className="tabs">
          <button
            className={`tab ${tab === "randevular" ? "active" : ""}`}
            onClick={() => setTab("randevular")}
          >
            Randevular
          </button>
          <button
            className={`tab ${tab === "analiz" ? "active" : ""}`}
            onClick={() => setTab("analiz")}
          >
            Analiz
          </button>
        </div>

        {/* Tarih seçici hem randevu hem analiz sekmesinde geçerli */}
        <div className="date-bar">
          <input
            type="date"
            value={seciliTarih}
            onChange={(e) => setSeciliTarih(e.target.value)}
          />
          <button className="chip" onClick={() => setSeciliTarih(bugun())}>
            Bugün
          </button>
        </div>

        {tab === "randevular" && (
          <>
            <AppointmentForm
              defaultDate={seciliTarih}
              hizmetler={ayar.hizmetler}
              acilis={ayar.acilis}
              kapanis={ayar.kapanis}
              onAdd={handleAdd}
            />

            <div className="section-title" style={{ marginTop: 6 }}>
              {tarihEtiket} ({gununRandevulari.length} randevu)
            </div>

            {gununRandevulari.length === 0 ? (
              <div className="empty">
                Bu güne ait randevu yok. Yukarıdaki formdan ekleyebilirsiniz.
              </div>
            ) : (
              gununRandevulari.map((a) => (
                <div
                  key={a.id}
                  className={`appt ${(DURUMLAR[a.durum] || DURUMLAR.bekliyor)
                    .className}`}
                >
                  <div className="appt-time">{a.saat}</div>
                  <div className="appt-body">
                    <div className="appt-name">{a.ad}</div>
                    <div className="appt-meta">
                      {a.hizmet ? a.hizmet : "Hizmet belirtilmedi"}
                    </div>
                  </div>
                  <div className="appt-actions">
                    <StatusControl
                      durum={a.durum}
                      onChange={(d) => handleStatus(a.id, d)}
                    />
                    <button
                      className="link-btn"
                      onClick={() => handleDelete(a.id)}
                    >
                      Sil
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {tab === "analiz" && (
          <Stats appts={gununRandevulari} tarihEtiket={tarihEtiket} />
        )}
      </main>
    </>
  );
}
