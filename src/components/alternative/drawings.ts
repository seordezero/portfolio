// Line drawings for each catalogue reference: what goes in (left) and what
// comes out (right). viewBox 0 0 600 200. Paths carry pathLength="1" so the
// index rows can draw them on hover. Fills use the .g class (spot green).
const arrow = `<path pathLength="1" d="M262 100h76M326 90l12 10-12 10"/>`;

export const drawings: Record<string, string> = {
  pongo: `
    <path pathLength="1" d="M20 100 L34 70 L46 128 L58 52 L70 146 L82 80 L94 118 L106 62 L118 138 L130 88 L142 110 L154 74 L166 126 L178 92 L190 106 L202 98 L214 102 L240 100"/>
    ${arrow}
    <path pathLength="1" d="M360 150 C400 60 440 60 480 150 S560 60 580 110"/>
    <path pathLength="1" d="M360 130 C400 50 440 50 480 130 S560 40 580 90"/>
    <path pathLength="1" d="M360 110 C400 40 440 40 480 110 S560 20 580 70"/>
    <path pathLength="1" d="M360 150V110M420 92V70M480 150V110M540 92V60"/>`,
  mapea: `
    <path pathLength="1" d="M20 40h70l10 50h-80zM90 40h60l-6 60h-44zM20 90h80l6 70H20zM100 100h44l10 60h-48zM150 40h80v55h-86zM144 95h86v65h-76z"/>
    <path class="g" d="M100 100h44l10 60h-48z"/>
    ${arrow}
    <path pathLength="1" d="M380 160l60 24 70-30-60-24zM380 160V80l60 24v80M440 104l70-30v80M380 80l70-30 60 24"/>
    <path pathLength="1" d="M540 160V120M556 160V70M572 160V100M532 160h52"/>`,
  telar: `
    <path pathLength="1" d="M20 100l40-60 40 60-40 60zM60 40l40 60 40-60M60 160l40-60 40 60M140 40l40 60 40-60M140 160l40-60 40 60M100 100h120"/>
    ${arrow}
    <path pathLength="1" d="M360 100l40-60 40 60-40 60zM400 40l40 60 40-60M400 160l40-60 40 60M480 40l40 60 40-60M480 160l40-60 40 60M440 100h140"/>
    <path class="g" d="M400 40l40 60-40 60-40-60zM480 40l40 60-40 60-40-60z"/>`,
  interiores: `
    <path pathLength="1" d="M20 30h220v140H20zM110 30v80M110 130v40M20 100h60M170 100h70M170 100v70"/>
    <path pathLength="1" d="M36 120h40v34H36zM186 46h40v40h-40zM126 46h30v20h-30z"/>
    ${arrow}
    <path pathLength="1" d="M360 40h220M360 70h220M360 100h220M360 130h220M360 166h220"/>
    <path pathLength="1" d="M540 40v126"/>
    <path class="g" d="M360 158h220v16H360z"/>`,
  cursos: `
    <path pathLength="1" d="M20 170h70v-40h70v-40h70v-40h60"/>
    <path pathLength="1" d="M40 150h20M110 110h20M180 70h20"/>
    ${arrow}
    <path pathLength="1" d="M370 40h90v130h-90zM470 40h90v130h-90zM460 40v130"/>
    <path pathLength="1" d="M384 70h60M384 90h60M384 110h40M484 70h60M484 90h60M484 110h40"/>`,
  sesiones: `
    <path pathLength="1" d="M60 70h140v60H60z"/>
    <path pathLength="1" d="M90 50a14 14 0 1 1 0 .1M170 150a14 14 0 1 1 0 .1"/>
    <path pathLength="1" d="M110 82h40v26h-40z"/>
    ${arrow}
    <path pathLength="1" d="M370 40h200v120H370zM370 80h200M450 40v120"/>
    <path class="g" d="M450 80h120v80H450z"/>`,
  implantacion: `
    <path pathLength="1" d="M20 40h220v120H20zM100 40v120M20 100h80"/>
    <path pathLength="1" d="M0 130h60M48 120l12 10-12 10"/>
    ${arrow}
    <path pathLength="1" d="M360 100h220"/>
    <path class="g" d="M360 88h60v24h-60zM430 88h60v24h-60z"/>
    <path pathLength="1" d="M500 88h60v24h-60z"/>
    <path pathLength="1" d="M360 60v80M570 60v80M570 130h30M588 120l12 10-12 10"/>`,
  cabida: `
    <path pathLength="1" d="M20 120l90 40 120-50-90-40z"/>
    <path pathLength="1" d="M40 122l70 30 96-40-70-30z" stroke-dasharray="0.02 0.02"/>
    ${arrow}
    <path pathLength="1" d="M370 140l70 30 110-46-70-30zM370 140V60l70 30v80M440 90l110-46v80M370 60l110-46 70 30"/>
    <path pathLength="1" d="M370 100l70 30 110-46M370 120l70 30 110-46M370 80l70 30 110-46"/>`,
  reformas: `
    <path pathLength="1" d="M20 30h220v140H20zM90 30v140M160 30v140M20 100h70M160 90h80"/>
    ${arrow}
    <path pathLength="1" d="M360 30h220v140H360zM360 120h120M520 30v80"/>
    <path class="g" d="M360 30h160v90H360z" opacity=".18"/>`,
  concursos: `
    <path pathLength="1" d="M20 40h66v120H20zM96 40h66v120H96zM172 40h66v120h-66z"/>
    <path pathLength="1" d="M30 120l20-30 26 44M106 130c20-50 40-50 46-10M182 140l20-60 26 60"/>
    ${arrow}
    <path pathLength="1" d="M360 160c40-40 60-90 110-120s90 10 110 40"/>
    <path pathLength="1" d="M400 150l20-14M440 112l20-14M488 70l20-10"/>
    <path class="g" d="M386 156h200v8H386z"/>`,
  visualizacion: `
    <path pathLength="1" d="M60 150l70 30 90-40-70-30zM60 150V70l70 30v80M130 100l90-40v80M60 70l90-40 70 30"/>
    ${arrow}
    <path pathLength="1" d="M400 150l70 30 90-40-70-30zM400 150V70l70 30v80M470 100l90-40v80M400 70l90-40 70 30"/>
    <path class="g" d="M470 100l90-40v80l-90 40z"/>`,
};
