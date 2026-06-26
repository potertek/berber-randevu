"use client";

import { useEffect, useRef, useState } from "react";
import { DURUMLAR, DURUM_SIRASI } from "@/lib/store";

// Randevunun yanındaki, durumu değiştirebilen renkli buton.
// Tıklayınca açılır menüden yeni durum seçilir.
// onaylandığında yeşil, iptal/bekliyor kırmızı-turuncu olur.
export default function StatusControl({ durum, onChange }) {
  const [acik, setAcik] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function disariTik(e) {
      if (ref.current && !ref.current.contains(e.target)) setAcik(false);
    }
    document.addEventListener("mousedown", disariTik);
    return () => document.removeEventListener("mousedown", disariTik);
  }, []);

  const aktif = DURUMLAR[durum] || DURUMLAR.bekliyor;

  return (
    <div className="status-wrap" ref={ref}>
      <button
        className={`status-btn ${aktif.className}`}
        onClick={() => setAcik((v) => !v)}
      >
        {aktif.etiket} ▾
      </button>

      {acik && (
        <div className="status-menu">
          {DURUM_SIRASI.map((key) => (
            <button
              key={key}
              onClick={() => {
                onChange(key);
                setAcik(false);
              }}
            >
              <span className={`dot ${DURUMLAR[key].className}`} />
              {DURUMLAR[key].etiket}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
