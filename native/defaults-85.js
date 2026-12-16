// Called before first render. Never spread a settings import into this allowlist.
// The remaining V84 defaults and the legacy reader live in web-final.html.
const recommended85 = Object.freeze({
 glass41:true,glassRenderB9:'prism',glassOpacity41:68,glassBlur41:12,glassHighlight54:22,glassShadow54:12,
 motion62:true,animationSpeed:180,
 cardView:'normal',homeDensity56:'standard',cardPad54:14,cardGap54:10,cardRadius54:16,
 compactCalendar58:true,calendarMark54:'dot',scrollTopEnabled37:true,
 defaultEditorMode:'rich',defaultRows:3,stampStyle:'inline',toolbarPosition:'sticky-smart',
 formatMode44:'float',formatFold47:'collapsed',editorLocateA2:'smart',rowLineA4:160,
 settingsMode56:'hybrid',rememberSettings42:true
});
function defaults85(){
 const n=legacyDefaults85();
 Object.assign(n.settings,recommended85,{rememberTools49:false});
 n.templates=n.templates.filter(t=>t.id==='blank'); // Legacy format only; no template selection.
 return n;
}
function readJournal85(parsed){
 const n=sanitize(parsed);
 // Only local disk loads may restore the one-level undo. Exclude backup/import payloads.
 const u=parsed.recommendUndo85;
 if(u&&typeof u==='object'&&!Array.isArray(u)){
  const safe={};
  for(const k of Object.keys(recommended85)){
   const old=u[k];
   if(Object.hasOwn(u,k)&&typeof old===typeof recommended85[k]&&old!==recommended85[k]&&
      (typeof old!=='string'||old.length<=48))safe[k]=old;
  }
  if(Object.keys(safe).length)n.recommendUndo85=safe;
 }
 return n;
}
const catalog85={
 "zh-CN": [
  {
   "id": "blank",
   "name": "自由记录",
   "body": ""
  },
  {
   "id": "mj85.experience",
   "name": "体验记录",
   "body": "## 开始前\n\n## 过程中的变化\n\n## 结束后\n"
  },
  {
   "id": "mj85.daily",
   "name": "每日回顾",
   "body": "## 今天想记下的事\n\n## 此刻的感受\n"
  },
  {
   "id": "mj85.sleep",
   "name": "睡眠随记",
   "body": "## 昨晚睡得怎么样\n\n## 醒来后\n"
  },
  {
   "id": "mj85.measure",
   "name": "测量随记",
   "body": "## 测量时的情况\n\n## 之后的变化\n"
  }
 ],
 "zh-TW": [
  {
   "id": "blank",
   "name": "自由記錄",
   "body": ""
  },
  {
   "id": "mj85.experience",
   "name": "體驗記錄",
   "body": "## 開始前\n\n## 過程中的變化\n\n## 結束後\n"
  },
  {
   "id": "mj85.daily",
   "name": "每日回顧",
   "body": "## 今天想記下的事\n\n## 此刻的感受\n"
  },
  {
   "id": "mj85.sleep",
   "name": "睡眠隨記",
   "body": "## 昨晚睡得怎麼樣\n\n## 醒來後\n"
  },
  {
   "id": "mj85.measure",
   "name": "測量隨記",
   "body": "## 測量時的情況\n\n## 之後的變化\n"
  }
 ],
 "en": [
  {
   "id": "blank",
   "name": "Blank entry",
   "body": ""
  },
  {
   "id": "mj85.experience",
   "name": "Experience log",
   "body": "## Before\n\n## What changed\n\n## Afterward\n"
  },
  {
   "id": "mj85.daily",
   "name": "Daily reflection",
   "body": "## What stood out today\n\n## How I feel now\n"
  },
  {
   "id": "mj85.sleep",
   "name": "Sleep notes",
   "body": "## How I slept\n\n## After waking up\n"
  },
  {
   "id": "mj85.measure",
   "name": "Measurement notes",
   "body": "## When I took the reading\n\n## What changed afterward\n"
  }
 ],
 "ja": [
  {
   "id": "blank",
   "name": "自由記録",
   "body": ""
  },
  {
   "id": "mj85.experience",
   "name": "体験の記録",
   "body": "## 始める前\n\n## 途中の変化\n\n## 終わったあと\n"
  },
  {
   "id": "mj85.daily",
   "name": "一日の振り返り",
   "body": "## 今日書き残したいこと\n\n## 今の気持ち\n"
  },
  {
   "id": "mj85.sleep",
   "name": "睡眠メモ",
   "body": "## 昨夜の眠り\n\n## 目覚めたあと\n"
  },
  {
   "id": "mj85.measure",
   "name": "測定メモ",
   "body": "## 測ったときの様子\n\n## その後の変化\n"
  }
 ]
};
