const topics = [
  ["Dengue","डेंगू","dengue डेंगू डेंगु","dengue-and-severe-dengue"],
  ["Diabetes","मधुमेह","diabetes diabetic मधुमेह शुगर","diabetes"],
  ["Tuberculosis","तपेदिक","tuberculosis tb तपेदिक टीबी","tuberculosis"],
  ["Hypertension","उच्च रक्तचाप","hypertension hypertensive रक्तचाप","hypertension"],
  ["Malaria","मलेरिया","malaria malarial मलेरिया","malaria"]
];

// Rank closely spelled names by character-trigram Dice similarity.
function grams(word) {
  const s = "^" + word + "$";
  return new Set(Array.from({length:s.length-2}, (_,i)=>s.slice(i,i+3)));
}
function score(a,b) {
  if (a===b) return 1;
  if (Math.min(a.length,b.length)<5) return 0;
  const x=grams(a), y=grams(b);
  return 2*[...x].filter(g=>y.has(g)).length/(x.size+y.size);
}
function search(text) {
  const q=text.slice(0,160).toLowerCase().normalize().replace(/high blood pressure/g,"hypertension");
  const words=q.match(/[\p{L}\p{M}]+/gu)||[];
  return topics.map(([name,hindi,aliases,slug])=>{
    const rank=Math.max(0,...aliases.split(" ").flatMap(a=>words.map(w=>score(a,w))));
    return {name,hindi,rank,url:"https://www.who.int/news-room/fact-sheets/detail/"+slug};
  }).filter(t=>t.rank>=.6).sort((a,b)=>b.rank-a.rank);
}
if(typeof module!=="undefined") module.exports=search;
