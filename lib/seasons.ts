/**
 * Seasonal touches: the year's calendar.
 *
 * The site picks a season from today's date in Miami (America/New_York) and
 * sets `<html data-season="…">` before first paint. `app/seasons.css` draws the
 * small decorations for that season (a band under the header and a mark on
 * the logo chip). When no range matches, the attribute is absent and the site
 * looks as it always does. No redeploy is needed for a season to start or end.
 *
 * Decoration only: no copy, price or layout changes, nothing announced to
 * screen readers, no images, no new libraries.
 *
 * Ranges are inclusive. The FIRST matching entry wins, so order matters where
 * two can touch (Thanksgiving week can reach Dec 1, which stays Christmas).
 *
 * Preview any season on any page with `?season=<id>` (kept for the tab, so
 * the EN/ES switch keeps it), `?season=off` to see the plain site, and
 * `?season=auto` to go back to the date.
 */

export type SeasonRule =
  /** Same dates every year. `from` later than `to` wraps over New Year. */
  | { type: "fixed"; from: [month: number, day: number]; to: [month: number, day: number] }
  /** Days relative to Easter Sunday (Western computus). */
  | { type: "easter"; from: number; to: number }
  /** Days relative to the nth weekday of a month (weekday 0 = Sunday). */
  | { type: "nth-weekday"; month: number; weekday: number; n: number; from: number; to: number };

export type Season = {
  id: string;
  en: string;
  es: string;
  /** Plain-language range, for the PR and for humans reading this file. */
  when: string;
  rule: SeasonRule;
};

export const SEASONS: readonly Season[] = [
  {
    id: "christmas",
    en: "Christmas",
    es: "Navidad",
    when: "Dec 1 - Dec 25",
    rule: { type: "fixed", from: [12, 1], to: [12, 25] },
  },
  {
    id: "new-year",
    en: "New Year and Three Kings",
    es: "Año Nuevo y Reyes",
    when: "Dec 26 - Jan 6",
    rule: { type: "fixed", from: [12, 26], to: [1, 6] },
  },
  {
    id: "valentines",
    en: "Valentine's Day",
    es: "San Valentín / Amor y Amistad",
    when: "Feb 7 - Feb 14",
    rule: { type: "fixed", from: [2, 7], to: [2, 14] },
  },
  {
    id: "easter",
    en: "Holy Week and Easter",
    es: "Semana Santa y Pascua",
    when: "Palm Sunday - Easter Sunday",
    rule: { type: "easter", from: -7, to: 0 },
  },
  {
    id: "mothers-day",
    en: "Mother's Day",
    es: "Día de las Madres",
    when: "the 9 days up to the 2nd Sunday of May",
    rule: { type: "nth-weekday", month: 5, weekday: 0, n: 2, from: -9, to: 0 },
  },
  {
    id: "fathers-day",
    en: "Father's Day",
    es: "Día del Padre",
    when: "the 7 days up to the 3rd Sunday of June",
    rule: { type: "nth-weekday", month: 6, weekday: 0, n: 3, from: -6, to: 0 },
  },
  {
    id: "independence-day",
    en: "Fourth of July",
    es: "4 de Julio",
    when: "Jun 28 - Jul 4",
    rule: { type: "fixed", from: [6, 28], to: [7, 4] },
  },
  {
    id: "hispanic-heritage",
    en: "Hispanic Heritage Month",
    es: "Mes de la Herencia Hispana",
    when: "Sep 15 - Oct 15",
    rule: { type: "fixed", from: [9, 15], to: [10, 15] },
  },
  {
    id: "halloween",
    en: "Halloween",
    es: "Halloween",
    when: "Oct 16 - Oct 31",
    rule: { type: "fixed", from: [10, 16], to: [10, 31] },
  },
  {
    id: "thanksgiving",
    en: "Thanksgiving",
    es: "Acción de Gracias",
    when: "Friday before - Sunday after the 4th Thursday of November",
    rule: { type: "nth-weekday", month: 11, weekday: 4, n: 4, from: -6, to: 3 },
  },
];

export const SEASON_IDS: readonly string[] = SEASONS.map((s) => s.id);

/**
 * The resolver, as plain ES5 so it can run inline before first paint.
 * `emSeason(year, month, day)` returns a season id or "".
 * It is the only implementation: tests evaluate this same string.
 */
export const SEASON_RESOLVER_JS = `function emSeason(y,m,d){
var T=${JSON.stringify(SEASONS.map((s) => [s.id, s.rule]))};
var DAY=86400000;
function n(Y,M,D){return Math.round(Date.UTC(Y,M-1,D)/DAY);}
function easter(Y){var a=Y%19,b=Math.floor(Y/100),c=Y%100,e=Math.floor(b/4),f=b%4,g=Math.floor((b+8)/25),h=Math.floor((b-g+1)/3),i=(19*a+b-e-h+15)%30,k=Math.floor(c/4),l=c%4,L=(32+2*f+2*k-i-l)%7,q=Math.floor((a+11*i+22*L)/451),M=Math.floor((i+L-7*q+114)/31),D=((i+L-7*q+114)%31)+1;return n(Y,M,D);}
function nth(Y,M,W,N){var first=n(Y,M,1);var wd=(first+4)%7;return first+((W-wd+7)%7)+7*(N-1);}
var today=n(y,m,d),md=m*100+d;
for(var j=0;j<T.length;j++){var r=T[j][1],hit=false;
if(r.type==="fixed"){var a=r.from[0]*100+r.from[1],b=r.to[0]*100+r.to[1];hit=a<=b?(md>=a&&md<=b):(md>=a||md<=b);}
else{var base=r.type==="easter"?easter(y):nth(y,r.month,r.weekday,r.n);hit=today>=base+r.from&&today<=base+r.to;}
if(hit)return T[j][0];}
return "";}`;

/**
 * Inline boot: today's date in Miami, an optional `?season=` preview, then the
 * attribute. Any failure leaves the site plain.
 */
export const SEASON_BOOT_SCRIPT = `(function(){try{
${SEASON_RESOLVER_JS}
var ids=${JSON.stringify(SEASON_IDS)},K="em-season-preview",s="";
var q=null;try{q=new URLSearchParams(location.search).get("season");}catch(e){}
if(q==="auto"){try{sessionStorage.removeItem(K);}catch(e){}q=null;}
if(q&&(q==="off"||ids.indexOf(q)>-1)){try{sessionStorage.setItem(K,q);}catch(e){}}
var p=q;if(!p){try{p=sessionStorage.getItem(K);}catch(e){}}
if(p&&(p==="off"||ids.indexOf(p)>-1)){s=p==="off"?"":p;}
else{var y,m,d;try{var parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date());for(var i=0;i<parts.length;i++){if(parts[i].type==="year")y=+parts[i].value;if(parts[i].type==="month")m=+parts[i].value;if(parts[i].type==="day")d=+parts[i].value;}}catch(e){}
if(!y){var t=new Date();y=t.getFullYear();m=t.getMonth()+1;d=t.getDate();}
s=emSeason(y,m,d);}
if(s){document.documentElement.setAttribute("data-season",s);}
}catch(e){}})();`;
