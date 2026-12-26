import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  FileText,
  Link2,
  Mail,
  Menu,
  Network,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";

const certificateUrl = "/manus-storage/public/Yessenia_Certificado_Ciberseguridad_TheBridge_2026_6992218b.pdf";
const cvUrl = "/manus-storage/public/CV_Yessenia_Valdivia(1)_39220c06.pdf";
const profilePhoto = "/yessenia-profile.jfif";

const navItems = [
  ["00", "Inicio", "inicio"],
  ["01", "Perfil profesional", "perfil"],
  ["02", "Experiencia", "experiencia"],
  ["03", "Proyectos", "proyecto"],
  ["04", "Stack & certs", "stack"],
  ["05", "Ruta académica", "ruta"],
  ["06", "Notas de campo", "notas"],
  ["07", "Contacto", "contacto"],
] as const;

const experiences = [
  {
    number: "01",
    title: "Técnica de Soporte IT",
    company: "Clínica SERMEDI / International SOS",
    period: "MAR 2022 — DIC 2023",
    text: "Operación de soporte para un entorno corporativo crítico con más de 100 usuarios.",
    bullets: [
      "Implementé Nagios desde cero para supervisar más de 20 equipos y servidores críticos.",
      "Resolví entre 15 y 30 incidencias diarias bajo un SLA de 1 hora.",
      "Administré Active Directory, GPOs, Fortinet, VLANs, VPN y continuidad operativa.",
    ],
  },
  {
    number: "02",
    title: "Analista de Redes e Infraestructura IT",
    company: "CYMTEL S.A.C.",
    period: "FEB 2021 — NOV 2021",
    text: "Diseño y despliegue de conectividad de banda ancha para la Región Arequipa.",
    bullets: [
      "Configuré y mantuve switches, routers y estaciones de trabajo corporativas.",
      "Resolví incidencias de conectividad y hardware con trazabilidad técnica.",
      "Colaboré en Active Directory y monitorización preventiva de infraestructura.",
    ],
  },
];

const capabilities = [
  { number: "01", title: "Cloud & virtualización", icon: Network, items: "Azure · AWS · VMware · Hyper-V · Proxmox" },
  { number: "02", title: "Redes", icon: Network, items: "TCP/IP · VLANs · VPN IPsec · Routing · Switching · Fibra" },
  { number: "03", title: "Servidores", icon: Terminal, items: "Windows Server · Active Directory · GPOs · Linux Ubuntu · SQL" },
  { number: "04", title: "Observabilidad", icon: ShieldCheck, items: "Nagios · Zabbix · Grafana · Terraform · PowerShell" },
  { number: "05", title: "Ciberseguridad", icon: ShieldCheck, items: "Pentesting web · OSINT · Nessus · OpenVAS · Wireshark" },
];

const academicPath = [
  "Linux & administración de sistemas",
  "Routing & redes WAN",
  "Ethical hacking & análisis forense",
  "Servidores & Data Center",
  "Virtualización & alta disponibilidad",
  "Cloud Computing: Azure & AWS",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProjectTab, setActiveProjectTab] = useState("arquitectura");
  const [activePath, setActivePath] = useState(0);

  const closeMenu = () => setMenuOpen(false);
  const goTo = (id: string) => {
    closeMenu();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <button className="brand" onClick={() => goTo("inicio")} aria-label="Volver al inicio">
          <img src={profilePhoto} alt="" />
          <span>YESSENIA / <b>INFRA</b></span>
        </button>
        <button className="mobile-close" onClick={closeMenu} aria-label="Cerrar menú"><X size={18} /></button>
        <div className="sidebar-status"><span className="status-dot" /> Disponible para conversar</div>
        <div className="sidebar-index">ÍNDICE / 2026 <span>—</span></div>
        <nav aria-label="Índice del portafolio">
          {navItems.map(([number, label, id]) => (
            <button key={id} onClick={() => goTo(id)}><span>{number}</span>{label}</button>
          ))}
        </nav>
        <a className="sidebar-mail" href="mailto:luciavw.30@gmail.com"><span>ARQ / 001</span><Mail size={14} /></a>
      </aside>

      <main id="contenido" className="content">
        <header className="mobile-header">
          <button className="mobile-brand" onClick={() => goTo("inicio")}>YESSENIA / <b>INFRA</b></button>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X /> : <Menu />}</button>
        </header>

        <section className="hero-page" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow">YESSENIA VALDIVIA · PORTAFOLIO</div>
            <h1>Estoy construyendo<br />mi camino en <em>infraestructura IT.</em></h1>
            <p className="hero-intro">Técnica en Redes, Virtualización y Seguridad, y estudiante de Sistemas de Información. Me interesa entrar a un equipo donde pueda resolver, documentar y aprender en producción.</p>
            <div className="hero-actions"><button className="solid-button" onClick={() => goTo("contacto")}>Conversemos <ArrowUpRight size={15} /></button><a className="outline-button" href={cvUrl} target="_blank" rel="noreferrer">Ver CV <FileText size={15} /></a></div>
            <div className="hero-facts"><div><span>ROL OBJETIVO</span><b>Infraestructura · Cloud · Soporte IT</b></div><div><span>EXPERIENCIA</span><b>Soporte corporativo y redes</b></div><div><span>UBICACIÓN</span><b>CABA · Buenos Aires · Argentina</b></div></div>
            <div className="scroll-cue"><ArrowDownRight size={16} /> Desplaza para recorrer la arquitectura</div>
          </div>
          <div className="hero-visual">
            <div className="visual-label">FIG. 01 — OPERACIÓN / CONTINUIDAD</div>
            <div className="visual-frame"><div className="server-room" /><div className="visual-grid" /><div className="visual-photo-shade" /><div className="visual-stamp">YV<br /><small>IT / 26</small></div><div className="visual-card"><span>PERFIL / 01 <em>CABA</em></span><div className="profile-card-row"><img src={profilePhoto} alt="Yessenia Lucía Valdivia Williams" /><div><strong>Yessenia Valdivia</strong><small>Infraestructura IT · Cloud</small></div></div><b><i /> Disponible <em>SLA / 1h</em></b></div></div>
          </div>
        </section>

        <section className="metrics-strip"><div><strong>1h</strong><span>SLA de soporte sostenido</span></div><div><strong>100<sup>+</sup></strong><span>usuarios atendidos / clínica</span></div><div><strong>20<sup>+</sup></strong><span>equipos y servidores monitorizados</span></div><div><strong>2</strong><span>experiencias profesionales en IT</span></div></section>

        <section className="editorial-section" id="perfil"><div className="section-marker">01 / <span>Perfil profesional</span></div><div className="section-heading"><h2>Un perfil que conecta <em>operación y arquitectura.</em></h2><p>Mi experiencia combina soporte IT en entornos corporativos críticos con el diseño de arquitecturas de servidores, virtualización y cloud computing.</p></div><div className="profile-layout"><div className="profile-body"><p>Me interesa crecer hacia roles de infraestructura cloud y administración de data centers, con foco en observabilidad, alta disponibilidad y automatización mediante infraestructura como código. El objetivo: que el sistema sea comprensible antes de que se convierta en un incidente.</p><strong>Yessenia Valdivia Williams</strong></div><div className="fact-sheet"><span>FICHA TÉCNICA</span><p>Formación actual <b>Lic. en Sistemas — UBA</b></p><p>Formación técnica <b>Redes y Telecom. — TECSUP</b></p><p>Mención <b>Virtualización y Seguridad</b></p><p>Idioma <b>Inglés técnico</b></p><p>Ubicación <b>CABA, Buenos Aires, Argentina</b></p></div></div></section>

        <section className="editorial-section experience-section" id="experiencia"><div className="section-marker">02 / <span>Experiencia laboral</span></div><div className="section-heading"><h2>Resolver rápido.<br /><em>Documentar mejor.</em></h2><p>Dos experiencias donde la continuidad del servicio, el orden operativo y la capacidad de aprender en campo fueron parte del trabajo cotidiano.</p></div><div className="experience-topline"><strong>15—30</strong><span>incidencias resueltas<br />por día en operación</span></div><div className="experience-list">{experiences.map((experience) => <article className="experience-item" key={experience.number}><div className="experience-number">{experience.number}</div><div><h3>{experience.title}</h3><h4>{experience.company} <span>{experience.period}</span></h4><p>{experience.text}</p><ul>{experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div><ChevronDown className="experience-icon" size={18} /></article>)}</div></section>

        <section className="project-section" id="proyecto"><div className="section-marker">03 / <span>Proyecto destacado</span></div><div className="section-heading"><h2>Una arquitectura que convierte<br /><em>señales en decisiones.</em></h2><p>Proyecto de titulación · TECSUP</p></div><div className="project-card"><div className="project-main"><div className="project-tabs">{["arquitectura", "métricas", "stack"].map((tab) => <button className={activeProjectTab === tab ? "active" : ""} key={tab} onClick={() => setActiveProjectTab(tab)}>{tab}</button>)}</div><h3>Plataforma de Observabilidad y Gestión DCIM sobre arquitectura Multi-Cloud</h3><p>La plataforma correlaciona la telemetría lógica de servidores con variables físicas del centro de datos —temperatura y consumo de UPS— en una sola vista.</p><p>Toda la red híbrida entre Azure y AWS se aprovisiona con Terraform, se interconecta mediante un túnel VPN Site-to-Site cifrado y se observa con un motor distribuido.</p><a className="text-link" href="https://github.com/yvaldivia-creator/proyecto-dcim-multicloud" target="_blank" rel="noreferrer">Ver repositorio en GitHub <ArrowUpRight size={14} /></a></div><div className="project-diagram"><div className="diagram-node node-top">{activeProjectTab === "arquitectura" ? "Zabbix + Grafana" : activeProjectTab === "métricas" ? "20+ activos" : "Terraform IaC"}<small>nodo seleccionado</small></div><div className="diagram-line line-a" /><div className="diagram-line line-b" /><div className="diagram-node node-left">AZURE<small>vnet-corp · 10.0.0.0/16</small></div><div className="diagram-node node-right">AWS<small>vpc-edge · 10.1.0.0/16</small></div><div className="diagram-core">IPSEC / AES256</div></div></div></section>

        <section className="editorial-section stack-section" id="stack"><div className="section-marker">04 / <span>Stack & certificaciones</span></div><div className="section-heading"><h2>Herramientas para<br /><em>sostener el sistema.</em></h2><p>Competencias adquiridas en TECSUP y en el Bootcamp de Ciberseguridad de The Bridge.</p></div><div className="capabilities-grid">{capabilities.map(({ number, title, icon: Icon, items }) => <article key={title}><span>MODULE / {number}</span><Icon size={20} /><h3>{title}</h3><p>{items}</p><small>{items.split(" · ").length} / capabilities</small></article>)}</div><div className="certification-row"><div><span className="section-marker">CERTIFICACIONES / 04</span><h3>Base técnica de redes, sistemas, cloud, observabilidad y seguridad ofensiva y defensiva.</h3></div><div className="certification-list"><p><b>TB</b><strong>Bootcamp Ciberseguridad</strong><span>Red Team: web, infraestructura, explotación y post-explotación · Blue Team: protección de activos, DFIR, malware y SIEM · Fundamentos: redes, sistemas, criptografía y programación.</span><a href={certificateUrl} target="_blank" rel="noreferrer">Ver certificado <ExternalLink size={13} /></a></p><p><b>T</b><strong>TECSUP · Redes, virtualización y seguridad</strong><span>Administración de redes TCP/IP, routing, switching, VLANs, Linux, Windows Server, virtualización, cloud y fundamentos de seguridad informática.</span></p><p><b>C</b><strong>CCNA: Switching, Routing & Wireless Essentials</strong><span>Cisco · 2023</span></p><p><b>M</b><strong>AZ-900 · Azure Fundamentals / DP-900 · Azure Data Fundamentals</strong><span>Microsoft</span></p></div></div></section>

        <section className="academic-section" id="ruta"><div className="section-marker">05 / <span>Ruta académica</span></div><div className="section-heading"><h2>Seis capas de formación<br /><em>para entender la infraestructura.</em></h2><p>El plan técnico reúne fundamentos de sistemas operativos, conectividad, seguridad, data centers, virtualización y nube.</p></div><div className="academic-layout"><div className="path-list">{academicPath.map((item, index) => <button className={activePath === index ? "active" : ""} onClick={() => setActivePath(index)} key={item}><span>0{index + 1}</span>{item}<ArrowUpRight size={14} /></button>)}</div><div className="path-detail"><span>ÁREA / 0{activePath + 1} · MAPA ACTIVO</span><h3>{academicPath[activePath]}</h3><p>Fundamentos prácticos para operar sistemas con criterio de seguridad, automatización y diagnóstico.</p><div className="topic-tags"><b>Linux</b><b>Networking</b><b>Seguridad</b><b>Cloud</b></div><small>PROGRESO DE RUTA {String(activePath + 1).padStart(2, "0")} / 06</small></div></div></section>

        <section className="editorial-section notes-section" id="notas"><div className="section-marker">06 / <span>Notas de campo</span></div><div className="section-heading"><h2>Aprender también es<br /><em>dejar un mapa.</em></h2><p>Ideas y prácticas que conectan la teoría con la operación real.</p></div><div className="notes-grid"><article><span>FIELD NOTE / 01</span><h3>Un sistema empieza por sus capas</h3><p>Linux, usuarios, procesos, redes y troubleshooting como base para operar con seguridad.</p><b>evidence / lab</b></article><article><span>FIELD NOTE / 02</span><h3>La topología también cuenta una historia</h3><p>VLANs, routing, ACLs y NAT para entender cómo viaja el servicio.</p><b>evidence / topology</b></article><article><span>FIELD NOTE / 03</span><h3>Observar es tomar mejores decisiones</h3><p>Virtualización, monitorización y capacidad de anticiparse al incidente.</p><b>evidence / monitoring</b></article></div></section>

        <section className="contact-section" id="contacto"><div className="section-marker">CONTACTO / 07</div><div className="contact-heading"><h2>Hablemos de la<br /><em>próxima capa.</em></h2><p>Busco oportunidades en infraestructura IT, redes o cloud. Si el desafío necesita orden, observabilidad y ganas de aprender, conversemos.</p></div><div className="contact-links"><a href="mailto:luciavw.30@gmail.com"><Mail size={16} /> luciavw.30@gmail.com</a><a href="https://linkedin.com/in/yessenia-valdivia" target="_blank" rel="noreferrer"><Link2 size={16} /> LinkedIn</a><a href="https://github.com/yvaldivia-creator" target="_blank" rel="noreferrer"><Link2 size={16} /> GitHub</a><a href={cvUrl} target="_blank" rel="noreferrer"><FileText size={16} /> CV profesional</a></div><div className="contact-bottom">CABA, Buenos Aires, Argentina · Disponible para conversar <Check size={15} /></div></section>
      </main>
      <footer className="site-footer"><span>YESSENIA VALDIVIA · PORTAFOLIO</span><span>INFRAESTRUCTURA IT <i /> CIBERSEGURIDAD</span></footer>
    </div>
  );
}

export default App;
