import "./PrizePool.css";

const awards = [
    {
        number: "01",
        title: "Best Delegate",
        description: "For outstanding diplomacy and leadership.",
        prize: "₹10,000",
        label: "THE HIGHEST HONOUR",
        icon: "palace",
        featured: true,
    },
    {
        number: "02",
        title: "High Commendation",
        description: "For exceptional performance and research.",
        prize: "₹5,000",
        label: "DISTINCTION",
        icon: "observatory",
    },
    {
        number: "03",
        title: "Special Mention",
        description: "For impactful participation and debate.",
        prize: "₹3,000",
        label: "RECOGNITION",
        icon: "camel",
    },
];

/* ---------- DECORATIVE SVGs ---------- */

/* Scalloped (multifoil) jharokha arch that frames the heading */
function ScallopArch({ className = "", cusps = 17 }) {
    const cx = 500, base = 406, rx = 480, ry = 380;
    const pts = [];
    for (let i = 0; i <= cusps; i++) {
        const t = Math.PI - (Math.PI * i) / cusps;
        pts.push([cx + rx * Math.cos(t), base - ry * Math.sin(t)]);
    }
    let d = `M${pts[0][0]} ${base + 4} L${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        const r = Math.hypot(x1 - x0, y1 - y0) * 0.58;
        d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    d += ` L${pts[cusps][0]} ${base + 4}`;

    return (
        <svg className={className} viewBox="0 0 1000 410" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <path d={d} className="arch-outer" />
            <path d={d} className="arch-inner" transform="translate(500 410) scale(.95 .95) translate(-500 -410)" />
        </svg>
    );
}

/* Floral rosette used in the corners, like the border in the hero */
function Rosette({ className = "" }) {
    const petals = Array.from({ length: 16 });
    return (
        <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
            {petals.map((_, i) => (
                <g key={i} transform={`rotate(${(360 / 16) * i})`}>
                    <path d="M0 -30 C 12 -52 12 -72 0 -92 C -12 -72 -12 -52 0 -30Z" className="rose-petal" />
                </g>
            ))}
            {petals.map((_, i) => (
                <circle key={`d${i}`} cx="0" cy="-98" r="2.2" className="rose-dot"
                    transform={`rotate(${(360 / 16) * i + 11.25})`} />
            ))}
            <circle r="26" className="rose-ring" />
            <circle r="16" className="rose-ring" />
            <circle r="6" className="rose-core" />
        </svg>
    );
}

/* Lotus + lines divider */
function Divider({ className = "" }) {
    return (
        <svg className={className} viewBox="0 0 320 28" aria-hidden="true">
            <path d="M0 14H118" className="div-line" />
            <path d="M202 14H320" className="div-line" />
            <path d="M160 3C168 10 168 18 160 25C152 18 152 10 160 3Z" className="div-fill" />
            <path d="M160 25C150 22 142 17 140 9C148 10 155 15 160 25Z" className="div-stroke" />
            <path d="M160 25C170 22 178 17 180 9C172 10 165 15 160 25Z" className="div-stroke" />
            <rect x="124" y="11" width="6" height="6" transform="rotate(45 127 14)" className="div-fill" />
            <rect x="190" y="11" width="6" height="6" transform="rotate(45 193 14)" className="div-fill" />
        </svg>
    );
}

function HawaMahal() {
    const tiers = [
        { y: 150, n: 5, w: 130 },
        { y: 118, n: 4, w: 106 },
        { y: 88, n: 3, w: 82 },
        { y: 60, n: 2, w: 58 },
    ];
    return (
        <svg className="monument-art" viewBox="0 0 180 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hawa Mahal illustration">
            <path d="M10 176H170" />
            <path d="M25 176V150H155V176" />
            {tiers.map((t, ti) => {
                const x0 = 90 - t.w / 2;
                const slot = t.w / t.n;
                return (
                    <g key={ti}>
                        <path d={`M${x0} ${t.y}V${t.y - 28}H${x0 + t.w}V${t.y}`} />
                        {Array.from({ length: t.n }).map((_, i) => {
                            const cx = x0 + slot * i + slot / 2;
                            return (
                                <path key={i} d={`M${cx - 5} ${t.y}V${t.y - 15}C${cx - 5} ${t.y - 24} ${cx + 5} ${t.y - 24} ${cx + 5} ${t.y - 15}V${t.y}`} />
                            );
                        })}
                        <path d={`M${x0 - 3} ${t.y - 28}H${x0 + t.w + 3}`} />
                    </g>
                );
            })}
            {/* top chhatri */}
            <path d="M78 32C78 18 102 18 102 32" />
            <path d="M90 18V8" />
            <circle cx="90" cy="6" r="2" />
            {/* corner finials */}
            <path d="M25 150V140M155 150V140M28 140H22M158 140H152" />
            {/* door */}
            <path d="M82 176V164C82 156 98 156 98 164V176" />
        </svg>
    );
}

function Chhatri() {
    return (
        <svg className="monument-art" viewBox="0 0 180 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Chhatri illustration">
            <path d="M10 176H170" />
            <path d="M30 176V160H150V176" />
            <path d="M38 160V92M70 160V92M110 160V92M142 160V92" />
            <path d="M34 92H146" />
            <path d="M34 92C34 70 56 62 90 62C124 62 146 70 146 92" />
            <path d="M70 62C70 40 110 40 110 62" />
            <path d="M90 40V22" />
            <path d="M86 22H94" />
            <circle cx="90" cy="18" r="3" />
            {/* arches between pillars */}
            <path d="M38 118C38 100 70 100 70 118" />
            <path d="M70 118C70 100 110 100 110 118" />
            <path d="M110 118C110 100 142 100 142 118" />
            {/* side domes */}
            <path d="M20 160V120C20 108 34 108 34 120V160" />
            <path d="M146 160V120C146 108 160 108 160 120V160" />
            <path d="M27 108V98M153 108V98" />
        </svg>
    );
}


/* Little icons that sit in each card's medallion */
function AwardIcon({ type }) {
    if (type === "palace") return <HawaMahal />;
    return (
        <svg className="award-icon" viewBox="0 0 48 40" aria-hidden="true">
            {type === "observatory" ? (
                <g>
                    <path d="M3 34L31 5V34ZM26 34V22L15 34M31 28Q40 27 44 17V34H31" />
                    <path d="M8 33L29 11M10 29L13 30M14 25L17 26M18 21L21 22M22 17L25 18M2 36H46" />
                </g>
            ) : (
                <path d="M3 24Q4 16 9 16Q13 17 16 9Q19 4 23 12Q25 17 30 17Q33 17 35 10L37 4L40 5L44 6L46 9L41 10Q40 23 32 25L34 35H31L27 26L17 25L12 35H9L13 24L9 23L6 32H4L6 21Z" />
            )}
        </svg>
    );
}
/* Small flourish under each award title */
function Flourish() {
    return (
        <svg className="award-flourish" viewBox="0 0 120 12" aria-hidden="true">
            <path d="M0 6H46M74 6H120" />
            <path d="M60 1L65 6L60 11L55 6Z" className="flourish-fill" />
            <circle cx="49" cy="6" r="1.6" className="flourish-fill" />
            <circle cx="71" cy="6" r="1.6" className="flourish-fill" />
        </svg>
    );
}

/* Dunes along the bottom edge */
function Dunes() {
    return (
        <svg className="prize-dunes" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70C140 30 280 40 420 66C560 92 700 44 860 40C1020 36 1180 84 1300 64C1360 54 1410 44 1440 40V120H0Z" className="dune-back" />
            <path d="M0 92C160 62 300 80 460 90C620 100 760 66 920 70C1080 74 1260 104 1440 78V120H0Z" className="dune-front" />
        </svg>
    );
}

/* ---------- PAGE ---------- */

export default function PrizePool() {
    return (
        <section id="prize-pool" className="prize-section">
            

            <Rosette className="corner corner-tl" />
            <Rosette className="corner corner-tr" />

            <div className="prize-inner">
    

                {/* PRIZE POOL HERO */}
                <div className="prize-hero">
                    <ScallopArch className="hero-arch" />

                    <div className="monument-wrap monument-left">
                        <HawaMahal />
                    </div>

                    <div className="prize-heading">
                        <h2 className="prize-title">
                            Prize <em>Pool</em>
                        </h2>

                        <Divider className="prize-divider" />

                        <p>PRIZES WORTH</p>
                        <h2>INR 18,000</h2>
                    </div>

                    <div className="monument-wrap monument-right">
                        <Chhatri />
                    </div>
                </div>

                {/* AWARDS */}
                <div className="awards-intro">
                    <span>THE AWARDS</span>
                </div>

                <div className="award-layout">
                    {awards.map((award) => (
                        <article
                            className={`award-card ${award.featured ? "featured-award" : ""}`}
                            key={award.number}
                        >
                            {award.featured ? (
                                <div className="award-content award-details award-simple">
                                    <div className="award-medallion"><AwardIcon type={award.icon} /></div>
                                    <h3>{award.title}</h3>
                                    <strong>{award.prize}</strong>
                                    <p>{award.description}</p>
                                </div>
                            ) : (<>
                            <div className="traditional-frame" />

                            <div className="award-content">
                                <span className="award-no"><b>{award.number}</b></span>

                                <div className="award-medallion">
                                    <AwardIcon type={award.icon} />
                                </div>

                                <div className="award-label">
                                    <i /> {award.label} <i />
                                </div>

                                <div className="award-details">
                                    <h3>{award.title}</h3>
                                    <Flourish />
                                    <p>{award.description}</p>
                                </div>

                                <div className="award-prize">
                                    <small>CASH PRIZE</small>
                                    <strong>{award.prize}</strong>
                                </div>
                            </div>
                            </>)}
                        </article>
                    ))}
                </div>


            </div>

            <Dunes />
        </section>
    );
}
