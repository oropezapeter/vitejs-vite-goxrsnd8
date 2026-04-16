import { useState, useEffect } from "react";

const TABS = [
  { id: "resumen", label: "Resumen Ejecutivo" },
  { id: "estrategia", label: "Estrategia de Contenido" },
  { id: "calendario", label: "Calendario Mayo-Junio" },
  { id: "audiovisual", label: "Pauta Audiovisual" },
  { id: "kpis", label: "KPIs & Métricas" },
];

// ── BRAND COLORS (Ultratechos Brandbook 2023) ────────────
const BRAND = {
  orange: "#EA7600",       // PANTONE 716C
  orangeSoft: "#F59340",
  orangeGlow: "rgba(234,118,0,0.12)",
  orangeBorder: "rgba(234,118,0,0.25)",
  navy: "#00263A",         // PANTONE 539C
  navyLight: "#003851",
  navyDeep: "#001825",
  white: "#FFFFFF",
  gray100: "#F5F6F8",
  gray200: "#E4E7EC",
  gray300: "#C9CFD8",
  gray500: "#7B8794",
  gray700: "#3E4C5A",
};

const T = {
  bg: BRAND.gray100,
  surface: BRAND.white,
  surfaceAlt: "#FAFBFC",
  ink: BRAND.navy,
  inkSoft: BRAND.navyLight,
  inkMuted: BRAND.gray500,
  inkDim: BRAND.gray300,
  border: BRAND.gray200,
  borderStrong: BRAND.gray300,
  accent: BRAND.orange,
  accentSoft: BRAND.orangeSoft,
  accentGlow: BRAND.orangeGlow,
};

function BrandTriangle({ size = 24, color = BRAND.orange, color2 = BRAND.navy, strokeWidth = 2.5 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <path d="M50 12 L88 78 Q92 88 82 88 L18 88 Q8 88 12 78 Z" stroke={color} strokeWidth={strokeWidth * 2.5} fill="none" strokeLinejoin="round" />
      <path d="M50 32 L72 70 Q75 76 69 76 L31 76 Q25 76 28 70 Z" stroke={color2} strokeWidth={strokeWidth * 2.5} fill="none" strokeLinejoin="round" />
      <rect x="38" y="56" width="24" height="5" rx="1" fill={color} />
    </svg>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
      <div style={{ width: 24, height: 2, background: BRAND.orange }} />
      <h3 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: BRAND.navy, margin: 0, fontWeight: 700 }}>{children}</h3>
    </div>
  );
}

function ContextCard({ title, children }) {
  return (
    <div style={{ padding: 28, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}` }}>
      <h3 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: BRAND.navy, marginBottom: 16, fontWeight: 700, paddingBottom: 12, borderBottom: `2px solid ${BRAND.orange}`, display: "inline-block" }}>{title}</h3>
      {children}
    </div>
  );
}

function SeasonBox({ label, icon, desc, phase, tint }) {
  return (
    <div style={{ flex: 1, padding: 16, borderRadius: 4, background: tint === "warm" ? "rgba(234,118,0,0.05)" : "rgba(0,38,58,0.04)", border: `1px solid ${tint === "warm" ? BRAND.orangeBorder : "rgba(0,38,58,0.12)"}` }}>
      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, fontWeight: 700, color: tint === "warm" ? BRAND.orange : BRAND.navy, marginBottom: 6 }}>{label}</div>
      <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, lineHeight: 1.6, marginBottom: 8, fontWeight: 400 }}>{desc}</div>
      <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.navy, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{phase}</div>
    </div>
  );
}

function FieldLabel({ children, color }) {
  return <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: color, marginBottom: 8, fontWeight: 700 }}>{children}</div>;
}

function Tag({ children, color, bg, small }) {
  return (
    <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: small ? 9 : 10, color: color, background: bg, padding: small ? "2px 8px" : "3px 10px", borderRadius: 2, fontWeight: 700, letterSpacing: 0.4, textTransform: "uppercase" }}>{children}</span>
  );
}

function DeliverableList({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((d, i) => (
        <div key={i} style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, display: "flex", alignItems: "flex-start", gap: 8, fontWeight: 400, lineHeight: 1.5 }}>
          <span style={{ color: BRAND.orange, fontSize: 14, fontWeight: 700, lineHeight: 1, marginTop: 2 }}>▸</span>
          <span>{d}</span>
        </div>
      ))}
    </div>
  );
}

// ── RESUMEN EJECUTIVO ──────────────────────────────────
function ResumenTab() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const marketData = [
    { label: "Intención de Construcción", value: "10.3M", unit: "m²", trend: "Nacional 2026" },
    { label: "Obra Privada", value: "85-90", unit: "%", trend: "Del total registrado" },
    { label: "Crecimiento Industrial", value: "+6", unit: "% anual", trend: "Oportunidad Ultra 35" },
    { label: "Corrección Real Estate GTE", value: "-10/-15", unit: "%", trend: "Mayor asequibilidad" },
  ];

  const segments = [
    { title: "Desarrolladores de Lujo", zones: "Tamarindo · Flamingo · Las Catalinas", need: "Resistencia al salitre + eficiencia energética", product: "Ultra Colonial · UltraTherm" },
    { title: "Alquileres Vacacionales", zones: "Nosara · Sámara · Papagayo", need: "Confort acústico para mejorar reseñas de huéspedes", product: "UltraTherm · Ultra 35" },
    { title: "Sector Industrial", zones: "Zona Aeropuerto Liberia", need: "Cubiertas ligeras + alta resistencia térmica", product: "Ultra 35" },
  ];

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transition: "all 0.55s cubic-bezier(0.16,1,0.3,1)" }}>
      <div style={{ position: "relative", padding: "56px 48px", marginBottom: 32, borderRadius: 4, overflow: "hidden", background: `linear-gradient(135deg, ${BRAND.navy} 0%, ${BRAND.navyLight} 100%)`, border: `1px solid ${BRAND.navy}` }}>
        <div style={{ position: "absolute", right: -60, top: -40, opacity: 0.08, transform: "rotate(-8deg)" }}>
          <BrandTriangle size={420} color={BRAND.orange} color2={BRAND.white} strokeWidth={1.5} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 5, height: "100%", background: BRAND.orange }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, letterSpacing: 4, textTransform: "uppercase", color: BRAND.orange, marginBottom: 14, fontWeight: 700 }}>Propuesta Estratégica · Mayo–Junio 2026</div>
          <h1 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 38, fontWeight: 800, color: BRAND.white, margin: 0, lineHeight: 1.15, letterSpacing: -0.5 }}>
            Impulso de Ventas<br />
            <span style={{ fontWeight: 300 }}>& Consolidación </span>
            <span style={{ color: BRAND.orange, fontWeight: 700 }}>Guanacaste</span>
          </h1>
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.75)", maxWidth: 620, marginTop: 18, lineHeight: 1.7, fontWeight: 400 }}>
            Estrategia integral para capitalizar la transición estacional, posicionar al polímero como solución definitiva frente al zinc, y consolidar la sede de Guanacaste como epicentro de ventas costeras.
          </p>
        </div>
      </div>

      <SectionLabel>Indicadores del Mercado 2026</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 36 }}>
        {marketData.map((d, i) => (
          <div key={i} style={{ padding: "22px 22px", borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, position: "relative", overflow: "hidden", transition: "all 0.3s" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: BRAND.orange }} />
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, marginBottom: 10, fontWeight: 500, letterSpacing: 0.3, textTransform: "uppercase" }}>{d.label}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 30, fontWeight: 800, color: BRAND.navy, letterSpacing: -1 }}>{d.value}</span>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 600, color: BRAND.orange }}>{d.unit}</span>
            </div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, marginTop: 4, fontWeight: 400 }}>{d.trend}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 36 }}>
        <ContextCard title="Contexto Estacional">
          <div style={{ display: "flex", gap: 14 }}>
            <SeasonBox label="Mayo" icon="☀" desc="Máxima radiación solar. Calor insoportable. Dilatación térmica rompe sellos." phase="Fase de Prevención" tint="warm" />
            <SeasonBox label="Junio" icon="☂" desc="22-26 días lluviosos. Filtraciones expuestas. Ruido insoportable en zinc." phase="Fase de Protección" tint="cool" />
          </div>
        </ContextCard>
        <ContextCard title="Fenómeno El Niño 2026">
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, lineHeight: 1.7, marginBottom: 14, fontWeight: 400 }}>
            Pronósticos indican temperaturas <strong style={{ color: BRAND.orange, fontWeight: 700 }}>1.5-2°C por encima</strong> de lo normal en el Pacífico Norte. Selladores de asfalto y silicona se vuelven quebradizos.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { threat: "Calor Extremo", msg: "Efecto horno → UltraTherm" },
              { threat: "Primeras Lluvias", msg: "Goteras → Ultra 35" },
              { threat: "Humedad 85%+", msg: "Moho → Polímero resistente" },
              { threat: "Brisa Salina", msg: "Corrosión → Sin vencimiento" },
            ].map((item, i) => (
              <div key={i} style={{ padding: "10px 12px", borderRadius: 3, background: T.accentGlow, borderLeft: `3px solid ${BRAND.orange}` }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.navy, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{item.threat}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkSoft, marginTop: 3, fontWeight: 500 }}>{item.msg}</div>
              </div>
            ))}
          </div>
        </ContextCard>
      </div>

      <SectionLabel>Segmentación Estratégica — Guanacaste</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {segments.map((s, i) => (
          <div key={i} style={{ padding: 24, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, position: "relative", overflow: "hidden", transition: "all 0.3s" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: BRAND.orange }} />
            <div style={{ marginBottom: 14 }}>
              <BrandTriangle size={32} color={BRAND.orange} color2={BRAND.navy} />
            </div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 16, fontWeight: 700, color: BRAND.navy, marginBottom: 6 }}>{s.title}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.orange, marginBottom: 12, fontWeight: 600, letterSpacing: 0.3 }}>{s.zones}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, lineHeight: 1.6, marginBottom: 14, fontWeight: 400 }}>{s.need}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.white, padding: "5px 12px", background: BRAND.navy, borderRadius: 3, display: "inline-block", fontWeight: 600, letterSpacing: 0.3 }}>{s.product}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ESTRATEGIA DE CONTENIDO ─────────────────────────────
function EstrategiaTab() {
  const [visible, setVisible] = useState(false);
  const [expandedScript, setExpandedScript] = useState(null);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const funnel = [
    { stage: "Atracción", channel: "Instagram Reels", content: "Pruebas de resistencia · Moto Test", kpi: "Alcance +50K", width: "100%" },
    { stage: "Nutrición", channel: "Facebook · YouTube", content: "Series educativas y testimonios de obra", kpi: "Engagement +5%", width: "82%" },
    { stage: "Conversión", channel: "Google Search", content: "'Cotiza ahora' · 'Techos que no se oxidan'", kpi: "CTR +4%", width: "60%" },
    { stage: "Fidelización", channel: "WhatsApp · Meta Ads", content: "Retargeting proyectos Guanacaste", kpi: "Cierre +15%", width: "40%" },
  ];

  const scripts = [
    { id: 1, title: "Compra Barato vs. Compra Inteligente", month: "Mayo", format: "Post / Reel",
      hook: "Un techo no es un gasto, es la protección de su activo más importante.",
      body: "Si compra barato, terminará pagando el doble en reparaciones, pintura y daños a su mobiliario por goteras invisibles. Con Ultratechos, la inversión se realiza una vez y se olvida por 20 años.",
      cta: "Cotice gratis → ultratechos.com",
      visual: "Split screen: techo oxidado vs. techo Ultratechos brillante" },
    { id: 2, title: "El Zinc en la Costa tiene Fecha de Vencimiento", month: "Mayo-Junio", format: "Reel / Video",
      hook: "Usted no construiría un barco de cartón...",
      body: "¿Por qué pondría un techo de metal frente al mar? El polímero es la armadura definitiva para el clima de Guanacaste. Primeros planos de láminas oxidadas vs. polímero intacto.",
      cta: "Visítenos en Liberia, Guardia frente a PriceSmart",
      visual: "Drone shot de costa + close-up de corrosión vs. polímero" },
    { id: 3, title: "Los 3 Enemigos de su Techo", month: "Junio", format: "Carrusel",
      hook: "Su techo enfrenta 3 batallas cada día...",
      body: "1) El Calor: dilata y debilita los sellos. 2) El Salitre: devora la estructura desde adentro. 3) El Ruido: le quita la paz durante la noche. Solución: tecnología UltraTherm.",
      cta: "Diagnóstico gratuito por WhatsApp",
      visual: "3 slides con iconografía + slide final con producto" },
    { id: 4, title: "El Placer del Silencio", month: "Junio", format: "Reel ASMR",
      hook: "Escuche la diferencia...",
      body: "Video comparativo de audio real: lluvia cayendo sobre zinc (estruendo) vs. lluvia sobre panel Ultratechos (silencio). El confort acústico que su familia merece.",
      cta: "Su techo debería darle paz, no dolor de cabeza",
      visual: "Audio real bajo aguacero + medidor de decibeles en pantalla" },
    { id: 5, title: "Protegiendo el Futuro — Donación Comunal", month: "Junio", format: "Mini Doc 60-90s",
      hook: "Ultratechos no solo protege casas, protege comunidades.",
      body: "Cobertura de la donación del techado a una escuela rural o parada de bus en Guanacaste. Contenido de impacto social y RSE.",
      cta: "Porque proteger también es construir futuro",
      visual: "Estilo documental: proceso de instalación + reacciones de la comunidad" },
  ];

  const tactics = [
    { label: "Checklist antes de las lluvias", type: "Educativo", channel: "IG + FB" },
    { label: "Demostración con cámara infrarroja", type: "Comparativa", channel: "Reels + YT" },
    { label: "Testimonios de arquitectos locales", type: "Prueba Social", channel: "FB + Google" },
    { label: "Diagnóstico por WhatsApp", type: "Conversión", channel: "Meta Ads" },
    { label: "Proceso de fábrica y calidad", type: "Autoridad", channel: "Reels + YT" },
    { label: "Antes/Después con Ultra Colonial", type: "Caso de Éxito", channel: "IG Carrusel" },
  ];

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transition: "all 0.55s cubic-bezier(0.16,1,0.3,1)" }}>
      <SectionLabel>Embudo de Conversión</SectionLabel>
      <div style={{ padding: 28, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, marginBottom: 36 }}>
        {funnel.map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: i < funnel.length - 1 ? 14 : 0 }}>
            <div style={{ width: 110, fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: 700, color: BRAND.navy, textAlign: "right", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.stage}</div>
            <div style={{ flex: 1, position: "relative" }}>
              <div style={{ width: f.width, height: 46, borderRadius: 3, background: `linear-gradient(90deg, ${BRAND.orange} 0%, ${BRAND.orangeSoft} 100%)`, display: "flex", alignItems: "center", padding: "0 18px", justifyContent: "space-between", transition: "all 0.3s" }}>
                <div>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: BRAND.white, fontWeight: 700 }}>{f.channel}</span>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.85)", marginLeft: 12, fontWeight: 400 }}>{f.content}</span>
                </div>
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.navy, background: BRAND.white, padding: "3px 10px", borderRadius: 2, fontWeight: 700, letterSpacing: 0.3 }}>{f.kpi}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel>Scripts Estratégicos de Contenido</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 36 }}>
        {scripts.map((s) => (
          <div key={s.id} style={{ borderRadius: 4, background: T.surface, border: `1px solid ${expandedScript === s.id ? BRAND.orange : T.border}`, overflow: "hidden", transition: "all 0.3s", cursor: "pointer", borderLeft: `4px solid ${BRAND.orange}` }} onClick={() => setExpandedScript(expandedScript === s.id ? null : s.id)}>
            <div style={{ display: "flex", alignItems: "center", padding: "16px 20px", gap: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 3, background: BRAND.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.orange, fontWeight: 800, flexShrink: 0 }}>#{s.id}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.navy }}>{s.title}</div>
              </div>
              <Tag color={BRAND.orange} bg={T.accentGlow}>{s.month}</Tag>
              <Tag color={BRAND.navy} bg={T.gray100}>{s.format}</Tag>
              <div style={{ color: T.inkMuted, fontSize: 12, transition: "transform 0.3s", transform: expandedScript === s.id ? "rotate(180deg)" : "none" }}>▼</div>
            </div>
            {expandedScript === s.id && (
              <div style={{ padding: "0 20px 22px 72px", animation: "fadeIn 0.3s ease" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                  <div>
                    <FieldLabel color={BRAND.orange}>Hook</FieldLabel>
                    <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, lineHeight: 1.6, fontStyle: "italic", fontWeight: 500 }}>"{s.hook}"</div>
                  </div>
                  <div>
                    <FieldLabel color={BRAND.navy}>Visual</FieldLabel>
                    <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, lineHeight: 1.6, fontWeight: 400 }}>{s.visual}</div>
                  </div>
                </div>
                <div style={{ marginTop: 14 }}>
                  <FieldLabel color={BRAND.orange}>Mensaje Principal</FieldLabel>
                  <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, lineHeight: 1.7, fontWeight: 400 }}>{s.body}</div>
                </div>
                <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 3, background: BRAND.navy, display: "inline-block" }}>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.orange, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>CTA · </span>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: BRAND.white, fontWeight: 500 }}>{s.cta}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <SectionLabel>Tácticas de Contenido Complementarias</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {tactics.map((t, i) => (
          <div key={i} style={{ padding: "16px 18px", borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, borderLeft: `3px solid ${BRAND.orange}` }}>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, fontWeight: 600, marginBottom: 8 }}>{t.label}</div>
            <div style={{ display: "flex", gap: 6 }}>
              <Tag small color={BRAND.orange} bg={T.accentGlow}>{t.type}</Tag>
              <Tag small color={T.inkMuted} bg={T.gray100}>{t.channel}</Tag>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CALENDARIO ──────────────────────────────────────────
function CalendarioTab() {
  const [visible, setVisible] = useState(false);
  const [activeMonth, setActiveMonth] = useState("mayo");
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  // 11 publicaciones por mes — distribución 3-3-3-2
  const mayoWeeks = [
    { week: "Semana 1 · 4-10 Mayo", theme: "Checklist Pre-Lluvias", phase: "Prevención", count: 3,
      items: [
        { day: "Lun 5", type: "Post", title: "¿Su techo está listo para las lluvias?", channel: "IG + FB" },
        { day: "Mié 7", type: "Reel", title: "Checklist: 5 señales de que su techo necesita atención", channel: "IG Reels" },
        { day: "Vie 9", type: "Story", title: "Encuesta: ¿Cuándo revisó su techo por última vez?", channel: "IG Stories" },
      ]},
    { week: "Semana 2 · 11-17 Mayo", theme: "Demostración UltraTherm", phase: "Confort Térmico", count: 3,
      items: [
        { day: "Lun 12", type: "Reel", title: "Cámara infrarroja: zinc vs Ultratechos en Liberia", channel: "IG + YT" },
        { day: "Mié 14", type: "Post", title: "Comparativa técnica de conductividad térmica", channel: "FB + IG" },
        { day: "Vie 16", type: "Carrusel", title: "Script #1: Compra Barato vs. Compra Inteligente", channel: "IG" },
      ]},
    { week: "Semana 3 · 18-24 Mayo", theme: "Salitre Free — Guanacaste", phase: "Hiper-Localización", count: 3,
      items: [
        { day: "Lun 19", type: "Video", title: "Testimonios arquitectos locales de Guanacaste", channel: "FB + YT" },
        { day: "Mié 21", type: "Reel", title: "Script #2: El zinc en la costa tiene fecha de vencimiento", channel: "IG Reels" },
        { day: "Vie 23", type: "Post", title: "Caso de éxito: Antes/Después con Ultra Colonial", channel: "IG + FB" },
      ]},
    { week: "Semana 4 · 25-31 Mayo", theme: "Día de Grabación — Fábrica", phase: "Autoridad", count: 2,
      items: [
        { day: "Mar 27", type: "BTS", title: "Behind the scenes: proceso de fabricación Ultra 35", channel: "IG + YT" },
        { day: "Vie 30", type: "Reel", title: "Control de calidad: techos que duran 20 años", channel: "IG Reels" },
      ]},
  ];

  const junioWeeks = [
    { week: "Semana 1 · 1-7 Junio", theme: "El Placer del Silencio", phase: "Confort Acústico", count: 3,
      items: [
        { day: "Lun 2", type: "Reel ASMR", title: "Script #4: Comparativa acústica bajo aguacero", channel: "IG Reels" },
        { day: "Mié 4", type: "Post", title: "El ruido de la lluvia en zinc supera los 70dB", channel: "IG + FB" },
        { day: "Vie 6", type: "Carrusel", title: "Script #3: Los 3 Enemigos de su Techo", channel: "IG" },
      ]},
    { week: "Semana 2 · 8-14 Junio", theme: "Diagnóstico por WhatsApp", phase: "Conversión Directa", count: 3,
      items: [
        { day: "Lun 9", type: "Reel", title: "Lanzamiento: Diagnóstico gratuito por WhatsApp", channel: "IG + FB" },
        { day: "Mié 11", type: "Story", title: "Tutorial: cómo enviar fotos de su techo", channel: "IG Stories" },
        { day: "Vie 13", type: "Post", title: "Caso real: diagnóstico → instalación en 48h", channel: "FB" },
      ]},
    { week: "Semana 3 · 15-21 Junio", theme: "Protegiendo el Futuro — RSE", phase: "Impacto Social", count: 3,
      items: [
        { day: "Mar 17", type: "Mini Doc", title: "Script #5: Donación comunal en Guanacaste", channel: "YT + IG + FB" },
        { day: "Jue 19", type: "Post", title: "Detrás de cámaras de la donación + agradecimiento", channel: "IG + FB" },
        { day: "Vie 20", type: "Reel", title: "Resumen emotivo 30s de la acción social", channel: "IG Reels" },
      ]},
    { week: "Semana 4 · 22-28 Junio", theme: "Cierre del Bimestre", phase: "Cierre Agresivo", count: 2,
      items: [
        { day: "Mié 25", type: "Post", title: "Oferta: Paquete Instalación Garantizada para el invierno", channel: "IG + FB" },
        { day: "Vie 27", type: "Reel", title: "Recopilación: mejores momentos del bimestre", channel: "IG Reels" },
      ]},
  ];

  const weeks = activeMonth === "mayo" ? mayoWeeks : junioWeeks;
  const totalPosts = weeks.reduce((acc, w) => acc + w.count, 0);

  // Pauta paga always-on (no cuenta como publicaciones)
  const paidCampaigns = activeMonth === "mayo" ? [
    { name: "Google Search — 'Revisión de techo'", period: "Toda Semana 1", channel: "Google Ads" },
    { name: "Meta Ads — UltraTherm Guanacaste", period: "Toda Semana 2", channel: "Meta" },
    { name: "Google Search — 'Techos para costa'", period: "Toda Semana 3", channel: "Google Ads" },
    { name: "Retargeting leads no cerrados", period: "Toda Semana 4", channel: "Meta" },
  ] : [
    { name: "Google Search — 'Eliminar goteras'", period: "Toda Semana 1", channel: "Google Ads" },
    { name: "Meta Ads — Diagnóstico WhatsApp", period: "Toda Semana 2", channel: "Meta" },
    { name: "PR Local — Cobertura RSE", period: "Semana 3", channel: "Medios" },
    { name: "Retargeting masivo bimestre", period: "Toda Semana 4", channel: "Meta" },
  ];

  const typeColors = {
    "Post": BRAND.navy, "Reel": BRAND.orange, "Reel ASMR": BRAND.orange, "Story": BRAND.orangeSoft,
    "Carrusel": BRAND.navy, "Video": BRAND.navy, "BTS": BRAND.navyLight, "Mini Doc": BRAND.orange,
  };

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transition: "all 0.55s cubic-bezier(0.16,1,0.3,1)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <h2 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 26, fontWeight: 800, color: BRAND.navy, margin: 0, letterSpacing: -0.5 }}>Calendario de Contenido</h2>
        <div style={{ marginLeft: "auto", display: "flex", borderRadius: 3, overflow: "hidden", border: `1px solid ${T.border}` }}>
          {[{ id: "mayo", label: "Mayo" }, { id: "junio", label: "Junio" }].map(m => (
            <button key={m.id} onClick={() => setActiveMonth(m.id)} style={{
              padding: "11px 32px", border: "none", cursor: "pointer", fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5,
              background: activeMonth === m.id ? BRAND.orange : T.surface, color: activeMonth === m.id ? BRAND.white : T.inkMuted, transition: "all 0.25s"
            }}>
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Plan Summary */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
        <div style={{ padding: "12px 18px", borderRadius: 3, background: BRAND.navy, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 22, fontWeight: 800, color: BRAND.orange }}>{totalPosts}</span>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.white, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Publicaciones<br />orgánicas</span>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 3, background: T.surface, border: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 22, fontWeight: 800, color: BRAND.navy }}>3-3-3-2</span>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Distribución<br />semanal</span>
        </div>
        <div style={{ padding: "12px 18px", borderRadius: 3, background: T.accentGlow, border: `1px solid ${BRAND.orangeBorder}`, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.navy, fontWeight: 600, lineHeight: 1.5 }}>+ Pauta paga always-on<br /><span style={{ color: BRAND.orange, fontWeight: 700 }}>Meta Ads · Google Ads · Retargeting</span></span>
        </div>
      </div>

      {weeks.map((w, wi) => (
        <div key={wi} style={{ marginBottom: 22, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", padding: "16px 24px", borderBottom: `1px solid ${T.border}`, gap: 16, background: T.surfaceAlt }}>
            <div style={{ width: 4, height: 22, background: BRAND.orange }} />
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, fontWeight: 700, color: BRAND.navy, letterSpacing: 0.3 }}>{w.week}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkDim }}>—</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, fontWeight: 500 }}>{w.theme}</div>
            <div style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.orange, background: T.accentGlow, padding: "5px 12px", borderRadius: 2, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", border: `1px solid ${BRAND.orangeBorder}` }}>{w.count} {w.count === 1 ? 'post' : 'posts'}</div>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.white, background: BRAND.navy, padding: "5px 12px", borderRadius: 2, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{w.phase}</div>
            </div>
          </div>
          <div style={{ padding: "8px 24px 16px" }}>
            {w.items.map((item, ii) => (
              <div key={ii} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 0", borderBottom: ii < w.items.length - 1 ? `1px solid ${T.border}` : "none" }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, width: 50, flexShrink: 0, fontWeight: 600 }}>{item.day}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.white, background: typeColors[item.type] || T.inkMuted, padding: "4px 10px", borderRadius: 2, fontWeight: 700, flexShrink: 0, minWidth: 80, textAlign: "center", letterSpacing: 0.4, textTransform: "uppercase" }}>{item.type}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, flex: 1, fontWeight: 500 }}>{item.title}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, flexShrink: 0, fontWeight: 500 }}>{item.channel}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Paid Campaigns Section */}
      <div style={{ marginTop: 32 }}>
        <SectionLabel>Pauta Paga & Activaciones — {activeMonth === "mayo" ? "Mayo" : "Junio"}</SectionLabel>
        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkMuted, marginBottom: 16, fontWeight: 400, lineHeight: 1.6 }}>
          Estas campañas corren de forma paralela y continua, complementando las {totalPosts} publicaciones orgánicas. No se contabilizan dentro del paquete de contenido mensual.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {paidCampaigns.map((c, i) => (
            <div key={i} style={{ padding: "14px 18px", borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, borderLeft: `3px solid ${BRAND.navy}`, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 9, color: BRAND.white, background: BRAND.navy, padding: "3px 8px", borderRadius: 2, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase", flexShrink: 0 }}>{c.channel}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, fontWeight: 600 }}>{c.name}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, marginTop: 2, fontWeight: 500 }}>{c.period}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── PAUTA AUDIOVISUAL ──────────────────────────────────
function ProductionCard({ number, month, location, title, objective, locations, deliverables, shotList }) {
  return (
    <div style={{ borderRadius: 4, overflow: "hidden", border: `1px solid ${T.border}`, marginBottom: 28, background: T.surface }}>
      <div style={{ padding: "22px 28px", background: BRAND.navy, display: "flex", alignItems: "center", gap: 18, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 5, height: "100%", background: BRAND.orange }} />
        <div style={{ position: "absolute", right: -30, top: -20, opacity: 0.1 }}>
          <BrandTriangle size={140} color={BRAND.orange} color2={BRAND.white} strokeWidth={2} />
        </div>
        <div style={{ width: 52, height: 52, borderRadius: 3, background: BRAND.orange, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Raleway', sans-serif", fontSize: 20, fontWeight: 800, color: BRAND.white }}>{number}</div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: BRAND.orange, fontWeight: 700, marginBottom: 4 }}>Producción · {month}</div>
          <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 19, fontWeight: 700, color: BRAND.white }}>{title}</div>
        </div>
        {location && <div style={{ marginLeft: "auto", fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.navy, background: BRAND.white, padding: "7px 14px", borderRadius: 2, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", position: "relative", zIndex: 1 }}>📍 {location}</div>}
      </div>
      <div style={{ padding: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 28 }}>
          <div>
            <FieldLabel color={BRAND.orange}>Objetivo</FieldLabel>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, lineHeight: 1.7, fontWeight: 400 }}>{objective}</div>
          </div>
          <div>
            <FieldLabel color={BRAND.orange}>Locaciones Propuestas</FieldLabel>
            <DeliverableList items={locations} />
          </div>
          <div>
            <FieldLabel color={BRAND.orange}>Entregables</FieldLabel>
            <DeliverableList items={deliverables} />
          </div>
        </div>
        <FieldLabel color={BRAND.navy}>Shot List Propuesto</FieldLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 8 }}>
          {shotList.map((s, i) => (
            <div key={i} style={{ padding: "12px 14px", borderRadius: 3, background: T.surfaceAlt, border: `1px solid ${T.border}`, borderLeft: `3px solid ${BRAND.orange}` }}>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: BRAND.navy, fontWeight: 600, marginBottom: 6 }}>{s.shot}</div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 9, color: BRAND.orange, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>{s.type}</span>
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 9, color: T.inkMuted, fontWeight: 500 }}>{s.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AudiovisualTab() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transition: "all 0.55s cubic-bezier(0.16,1,0.3,1)" }}>
      <h2 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 26, fontWeight: 800, color: BRAND.navy, marginBottom: 8, letterSpacing: -0.5 }}>Pauta Audiovisual</h2>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkMuted, marginBottom: 32, fontWeight: 400 }}>2 producciones audiovisuales programadas — una por mes. La producción de mayo se propone realizar en Guanacaste.</p>

      <ProductionCard
        number="01"
        month="Mayo"
        location="Guanacaste"
        title="Shooting en Guanacaste — Spots Publicitarios"
        objective="Capturar contenido de alto impacto que muestre el contraste entre los techos de zinc deteriorados por el salitre costero y las soluciones Ultratechos instaladas en proyectos reales de la zona."
        locations={[
          "Sede Liberia (Guardia, frente a PriceSmart)",
          "Proyecto residencial en Tamarindo / Flamingo",
          "Zona costera con corrosión visible",
          "Proyecto industrial cerca del Aeropuerto"
        ]}
        deliverables={[
          "3-4 Reels verticales (30-60s)",
          "1 Video largo para YouTube (2-3 min)",
          "Banco de fotos de producto en contexto",
          "Testimonial con arquitecto local",
          "Material para Google Ads y Meta Ads"
        ]}
        shotList={[
          { shot: "Drone aéreo costa + techos", type: "Establishing", time: "Sunrise" },
          { shot: "Close-up corrosión en zinc real", type: "Detalle", time: "Mañana" },
          { shot: "Instalación Ultra 35 en obra", type: "Proceso", time: "Mediodía" },
          { shot: "Cámara térmica comparativa", type: "Demo", time: "13:00-15:00" },
          { shot: "Entrevista arquitecto local", type: "Testimonial", time: "Tarde" },
          { shot: "Producto terminado + paisaje", type: "Hero Shot", time: "Golden Hour" },
          { shot: "Before/After split screen", type: "Comparativa", time: "Post-prod" },
          { shot: "Pack de B-Roll del litoral", type: "Contextual", time: "Todo el día" },
        ]}
      />

      <div style={{ borderRadius: 4, overflow: "hidden", border: `1px solid ${T.border}`, marginBottom: 28, background: T.surface }}>
        <div style={{ padding: "22px 28px", background: BRAND.navy, display: "flex", alignItems: "center", gap: 18, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 5, height: "100%", background: BRAND.orange }} />
          <div style={{ position: "absolute", right: -30, top: -20, opacity: 0.1 }}>
            <BrandTriangle size={140} color={BRAND.orange} color2={BRAND.white} strokeWidth={2} />
          </div>
          <div style={{ width: 52, height: 52, borderRadius: 3, background: BRAND.orange, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Raleway', sans-serif", fontSize: 20, fontWeight: 800, color: BRAND.white }}>02</div>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: BRAND.orange, fontWeight: 700, marginBottom: 4 }}>Producción · Junio</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 19, fontWeight: 700, color: BRAND.white }}>Donación Comunal + ASMR Lluvia</div>
          </div>
          <div style={{ marginLeft: "auto", fontFamily: "'Raleway', sans-serif", fontSize: 10, color: BRAND.navy, background: BRAND.white, padding: "7px 14px", borderRadius: 2, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", position: "relative", zIndex: 1 }}>RSE + Contenido</div>
        </div>
        <div style={{ padding: 28 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div>
              <FieldLabel color={BRAND.orange}>Campaña "Protegiendo el Futuro"</FieldLabel>
              <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, lineHeight: 1.7, marginBottom: 14, fontWeight: 400 }}>
                Documentar la donación del techado a una escuela rural o parada de bus en una zona vulnerable de Guanacaste. Mini documental de 60-90 segundos con alta carga emotiva. Posiciona a Ultratechos como actor social comprometido.
              </p>
              <DeliverableList items={["Mini Documental RSE (60-90s)", "Contenido para PR y medios locales", "Reels resumen emotivo (30s)", "Banco de fotos del evento"]} />
            </div>
            <div>
              <FieldLabel color={BRAND.orange}>Contenido ASMR "El Placer del Silencio"</FieldLabel>
              <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkSoft, lineHeight: 1.7, marginBottom: 14, fontWeight: 400 }}>
                Aprovechar la temporada de lluvias para grabar comparativas acústicas reales. Zinc vs. Ultratechos bajo aguacero intenso con medidor de decibeles en pantalla. Formato viral optimizado para Reels.
              </p>
              <DeliverableList items={["Reel comparativa acústica (30-60s)", "Audio real de lluvia sobre ambos materiales", "Medidor de dB en pantalla", "Versión larga para YouTube"]} />
            </div>
          </div>
        </div>
      </div>

      <SectionLabel>Timeline de Producción</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
        {[
          { label: "Pre-producción 1", dates: "1-15 Mayo", phase: "prep" },
          { label: "Shooting Guanacaste", dates: "19-20 Mayo", phase: "shoot" },
          { label: "Post-producción 1", dates: "21-31 Mayo", phase: "post" },
          { label: "Pre-producción 2", dates: "1-14 Junio", phase: "prep" },
          { label: "Shooting RSE+ASMR", dates: "16-17 Junio", phase: "shoot" },
          { label: "Post-producción 2", dates: "18-28 Junio", phase: "post" },
        ].map((t, i) => (
          <div key={i} style={{ padding: "16px 14px", borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ width: "100%", height: 3, background: t.phase === "shoot" ? BRAND.orange : BRAND.navy, marginBottom: 12 }} />
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.navy, fontWeight: 700, marginBottom: 6, letterSpacing: 0.3 }}>{t.label}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: T.inkMuted, fontWeight: 500 }}>{t.dates}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── KPIs & MÉTRICAS ────────────────────────────────────
function KpisTab() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 80); }, []);

  const kpiCards = [
    { label: "Publicaciones / Mes", current: "11", target: "10-12" },
    { label: "Costo por Lead", current: "$3-5", target: "≤ $4" },
    { label: "Conversaciones / Mes", current: "700+", target: "800+" },
    { label: "Tasa de Cierre", current: "~15%", target: "≥18%" },
  ];

  const channelKpis = [
    { channel: "Instagram Reels", metric: "Alcance", target: "+50K personas/mes", kpi2: "Engagement", target2: "+5%" },
    { channel: "Facebook · YouTube", metric: "Reproducciones", target: "+20K/mes", kpi2: "Retención", target2: "+40% al 50%" },
    { channel: "Google Search Ads", metric: "CTR", target: "+4%", kpi2: "Conversión", target2: "+8% form fills" },
    { channel: "Meta Ads (Retargeting)", metric: "ROAS", target: "≥ 4x", kpi2: "Frecuencia", target2: "3-5 impactos" },
    { channel: "WhatsApp Business", metric: "Respuesta <5 min", target: "90% leads", kpi2: "Paso a cotización", target2: "+30%" },
    { channel: "Sede Guanacaste", metric: "Ventas m² costa", target: "+25% vs Q1", kpi2: "Stock rotación", target2: "<15 días" },
  ];

  const salesKpis = [
    { channel: "Instagram DM", resp: "Community Manager", tool: "Scripts 'Compra Inteligente'", kpi: "Paso a WhatsApp +40%" },
    { channel: "WhatsApp Business", resp: "Asesores Técnicos", tool: "Catálogo digital + videos", kpi: "Respuesta <5 min" },
    { channel: "Google Ads (Web Form)", resp: "Sales Senior", tool: "CRM seguimiento", kpi: "Cierre ≥15%" },
    { channel: "Sede Guanacaste", resp: "Gerente Regional", tool: "Muestrario resistencia", kpi: "Ventas m² +25%" },
  ];

  return (
    <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(16px)", transition: "all 0.55s cubic-bezier(0.16,1,0.3,1)" }}>
      <h2 style={{ fontFamily: "'Raleway', sans-serif", fontSize: 26, fontWeight: 800, color: BRAND.navy, marginBottom: 8, letterSpacing: -0.5 }}>KPIs & Indicadores de Éxito</h2>
      <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: T.inkMuted, marginBottom: 32, fontWeight: 400 }}>Métricas clave para el seguimiento del periodo mayo-junio 2026.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 36 }}>
        {kpiCards.map((k, i) => (
          <div key={i} style={{ padding: 24, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: BRAND.orange }} />
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, marginBottom: 14, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>{k.label}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 32, fontWeight: 800, color: BRAND.navy, marginBottom: 6, letterSpacing: -1 }}>{k.current}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, paddingTop: 10, borderTop: `1px solid ${T.border}` }}>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: T.inkMuted, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>Meta</span>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.orange, fontWeight: 700 }}>{k.target}</span>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel>KPIs por Canal</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 36 }}>
        {channelKpis.map((c, i) => (
          <div key={i} style={{ padding: 22, borderRadius: 4, background: T.surface, border: `1px solid ${T.border}`, borderLeft: `3px solid ${BRAND.orange}` }}>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 14, fontWeight: 700, color: BRAND.navy, marginBottom: 16 }}>{c.channel}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div style={{ padding: "10px 12px", borderRadius: 3, background: T.surfaceAlt, border: `1px solid ${T.border}` }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: T.inkMuted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600 }}>{c.metric}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.orange, fontWeight: 700 }}>{c.target}</div>
              </div>
              <div style={{ padding: "10px 12px", borderRadius: 3, background: T.surfaceAlt, border: `1px solid ${T.border}` }}>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, color: T.inkMuted, marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 600 }}>{c.kpi2}</div>
                <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, fontWeight: 700 }}>{c.target2}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <SectionLabel>Estructura de Ventas & CRM</SectionLabel>
      <div style={{ borderRadius: 4, overflow: "hidden", border: `1px solid ${T.border}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.2fr 1fr", padding: "14px 22px", background: BRAND.navy, gap: 16 }}>
          {["Canal de Entrada", "Responsable", "Herramienta", "KPI"].map(h => (
            <div key={h} style={{ fontFamily: "'Raleway', sans-serif", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: BRAND.orange, fontWeight: 700 }}>{h}</div>
          ))}
        </div>
        {salesKpis.map((s, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1.2fr 1fr", padding: "16px 22px", background: i % 2 === 0 ? T.surface : T.surfaceAlt, borderBottom: i < salesKpis.length - 1 ? `1px solid ${T.border}` : "none", gap: 16, alignItems: "center" }}>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 13, color: BRAND.navy, fontWeight: 700 }}>{s.channel}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, fontWeight: 500 }}>{s.resp}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 12, color: T.inkSoft, fontWeight: 400 }}>{s.tool}</div>
            <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: BRAND.orange, fontWeight: 700 }}>{s.kpi}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN DASHBOARD ─────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("resumen");
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  const tabComponents = {
    resumen: <ResumenTab />,
    estrategia: <EstrategiaTab />,
    calendario: <CalendarioTab />,
    audiovisual: <AudiovisualTab />,
    kpis: <KpisTab />,
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: ${T.gray100}; }
        ::-webkit-scrollbar-thumb { background: ${BRAND.gray300}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${BRAND.navy}; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        button { font-family: 'Raleway', sans-serif !important; }
      `}</style>
      <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "'Raleway', sans-serif", color: BRAND.navy }}>
        <div style={{ padding: "16px 32px", borderBottom: `1px solid ${T.border}`, display: "flex", alignItems: "center", gap: 16, background: T.surface, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 0 rgba(0,38,58,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BrandTriangle size={38} color={BRAND.orange} color2={BRAND.navy} />
            <div>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 16, fontWeight: 800, color: BRAND.navy, letterSpacing: 0.5, lineHeight: 1 }}>
                <span style={{ color: BRAND.orange }}>ULTRA</span>TECHOS
              </div>
              <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: 9, color: T.inkMuted, letterSpacing: 2, textTransform: "uppercase", marginTop: 3, fontWeight: 600 }}>Marketing · Mayo–Junio 2026</div>
            </div>
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                padding: "10px 16px", borderRadius: 3, border: "none", cursor: "pointer",
                fontFamily: "'Raleway', sans-serif", fontSize: 12, fontWeight: activeTab === tab.id ? 700 : 600,
                background: activeTab === tab.id ? BRAND.navy : "transparent",
                color: activeTab === tab.id ? BRAND.orange : T.inkSoft,
                transition: "all 0.2s", letterSpacing: 0.3,
              }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: "36px 40px", maxWidth: 1240, margin: "0 auto", opacity: loaded ? 1 : 0, transition: "opacity 0.5s" }}>
          {tabComponents[activeTab]}
        </div>

        <div style={{ padding: "20px 40px", borderTop: `1px solid ${T.border}`, background: T.surface, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <BrandTriangle size={20} color={BRAND.orange} color2={BRAND.navy} />
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, fontWeight: 500 }}>Propuesta confidencial preparada por la agencia · Abril 2026</span>
          </div>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: 11, color: T.inkMuted, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>ultratechos.com</span>
        </div>
      </div>
    </>
  );
}