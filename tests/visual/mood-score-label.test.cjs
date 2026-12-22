const test=require('node:test'),assert=require('node:assert/strict'),{surface}=require('./mood-display.test.cjs');
for(const [loc,face,heat] of [
 ['zh-CN','日期下的表情表示当天评分。','颜色越深，当天评分越高；数字表示当天评分。'],
 ['zh-TW','日期下顯示當天評分對應的表情。','數字為當日評分。'],
 ['en','A face under the date shows the day’s score.','The number is the day’s score.'],
 ['ja','日付の下の表情でその日のスコアを示します。','数字は当日のスコアを示します。']])test(loc+' face and heat use effective day score',()=>{const s=surface(loc);s.toggle('options');const h=s.sheet.inside.innerHTML;assert.ok(h.includes(face));assert.ok(h.includes(heat));});
