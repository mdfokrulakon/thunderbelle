// ---- EDIT ME ----
const CONFIG={hero:"Thunderbelle",tagline:"The storm chose her. She chose to protect.",
 ending:"Ten battles, and not one person left behind. The village sleeps safe because of you. Never stop being this brave, this brilliant, this bright.",mark:true};
function heroSVG(a){const eye=a?'#ffd24a':'#4a2a1a';
return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 520'><defs>
<linearGradient id='sk' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#f6d0b0'/><stop offset='1' stop-color='#dca07c'/></linearGradient>
<linearGradient id='hr' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#3a1a14'/><stop offset='.55' stop-color='#7a3d24'/><stop offset='1' stop-color='#b8693a'/></linearGradient>
<linearGradient id='ct' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#2b2f7a'/><stop offset='1' stop-color='#0d1235'/></linearGradient>
<linearGradient id='gd' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fff1a8'/><stop offset='1' stop-color='#e0a21f'/></linearGradient>
<radialGradient id='au'><stop offset='0' stop-color='${a?"#ffd24a":"#8f7bff"}' stop-opacity='.55'/><stop offset='1' stop-color='#8f7bff' stop-opacity='0'/></radialGradient>
<filter id='gl'><feGaussianBlur stdDeviation='5'/></filter></defs>
<ellipse cx='150' cy='270' rx='150' ry='250' fill='url(#au)'/>
<path d='M96 110C52 210 62 340 96 410L214 410C246 330 244 205 204 110Z' fill='url(#hr)'/>
<path d='M96 215C20 320 26 450 66 505L126 470ZM204 215C280 320 274 450 234 505L174 470Z' fill='#5b3bd6' opacity='.9'/>
<path d='M116 385L108 498H146L152 400ZM184 385L192 498H154L148 400Z' fill='#0d1235'/><path d='M102 488h46v24H98zM152 488h46v24h-50z' fill='url(#gd)'/>
<path d='M95 215Q150 195 205 215L216 398H84Z' fill='url(#ct)'/><path d='M150 205L128 300L150 360L172 300Z' fill='#4a3fb0' opacity='.55'/><rect x='86' y='360' width='128' height='11' rx='4' fill='url(#gd)'/>
<path d='M155 262l-20 36h14l-6 32 26-44h-15z' fill='url(#gd)'/>
<path d='M96 220Q56 290 76 372L98 366Q90 300 114 248Z' fill='url(#ct)'/><circle cx='88' cy='380' r='12' fill='url(#sk)'/>
<path d='M204 220Q256 236 284 204L274 184Q248 208 198 198Z' fill='url(#ct)'/><circle cx='286' cy='190' r='13' fill='url(#sk)'/>
<circle cx='292' cy='184' r='16' fill='#ffe36b' filter='url(#gl)'/>
<path d='M134 188V228Q150 240 166 228V188Z' fill='#d79a76'/>
<path d='M104 120Q104 192 150 202Q196 192 196 120Q196 66 150 66Q104 66 104 120Z' fill='url(#sk)'/>
<path d='M100 130Q94 56 150 50Q208 56 200 130Q190 84 150 82Q114 84 100 130Z' fill='url(#hr)'/>
<path d='M101 124Q74 230 96 335L112 322Q104 232 117 140ZM199 124Q226 230 204 335L188 322Q196 232 183 140Z' fill='url(#hr)'/>
<path d='M120 70Q88 150 104 300M180 70Q212 150 196 300' stroke='#e29a62' stroke-width='2' fill='none' opacity='.5'/>
<g fill='#fff'><ellipse cx='128' cy='123' rx='12' ry='7.5'/><ellipse cx='172' cy='123' rx='12' ry='7.5'/></g>
<circle cx='128' cy='123' r='6.5' fill='${eye}'/><circle cx='172' cy='123' r='6.5' fill='${eye}'/><circle cx='128' cy='123' r='3' fill='#1a0d08'/><circle cx='172' cy='123' r='3' fill='#1a0d08'/><circle cx='130' cy='121' r='1.6' fill='#fff'/><circle cx='174' cy='121' r='1.6' fill='#fff'/>
<path d='M115 119Q128 112 141 119M159 119Q172 112 185 119' stroke='#1a0d08' stroke-width='2.4' fill='none'/>
${a?"<path d='M112 104L142 112M188 104L158 112' stroke='#2a140e' stroke-width='5' stroke-linecap='round'/>":"<path d='M113 108Q128 99 142 106M158 106Q172 99 187 108' stroke='#2a140e' stroke-width='4' fill='none' stroke-linecap='round'/>"}
<path d='M150 128Q146 150 141 154Q150 158 159 154' stroke='#b9805c' stroke-width='2' fill='none' opacity='.7'/>
${a?"<path d='M132 184Q150 174 168 184' stroke='#8e1b3a' stroke-width='6' fill='none' stroke-linecap='round'/>":"<path d='M130 176Q150 178 170 176Q150 198 130 176Z' fill='#9b1c3c'/><path d='M134 177Q150 180 166 177' stroke='#fff' stroke-width='2' opacity='.8'/>"}
<circle cx='120' cy='158' r='9' fill='${a?"#ff4a4a":"#ff7a96"}' opacity='.28'/><circle cx='180' cy='158' r='9' fill='${a?"#ff4a4a":"#ff7a96"}' opacity='.28'/>
<g fill='#ffffff18' stroke='#8a2f24' stroke-width='3.6'><circle cx='128' cy='123' r='19'/><circle cx='172' cy='123' r='19'/></g><path d='M147 121h6M109 119L102 112M191 119L198 112' stroke='#8a2f24' stroke-width='3.4'/>
<path d='M118 112Q124 106 132 108' stroke='#fff' stroke-width='2' opacity='.7' fill='none'/>
<circle cx='104' cy='150' r='4' fill='url(#gd)'/><circle cx='196' cy='150' r='4' fill='url(#gd)'/>
${CONFIG.mark?"<path d='M184 140l-6 10 7 2-6 11' stroke='#ffd24a' stroke-width='2.4' fill='none' stroke-linecap='round'/>":""}</svg>`}
const heroURL=a=>'data:image/svg+xml;utf8,'+encodeURIComponent(heroSVG(a));
