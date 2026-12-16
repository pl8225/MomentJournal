// Trial06 B3: only coalesce derived decorations within the same synchronous settings mount.
// Never delay saving, security controls, initial control construction or search-dependent filtering.
let decoratingTrial06=false,dirtyTrial06=false,filterTrial06=false;
const markBeforeTrial06=markPrefs49;
markPrefs49=function(only=null){if(decoratingTrial06&&!only){dirtyTrial06=true;return}return markBeforeTrial06(only)};
const filterBeforeTrial06=filterModified58;
filterModified58=function(){if(decoratingTrial06){filterTrial06=true;return}return filterBeforeTrial06()};
const settingsBeforeTrial06=renderSettings;
renderSettings=function(){
 if(decoratingTrial06||modified58||String(settingsQuery38||'').trim())return settingsBeforeTrial06();
 decoratingTrial06=true;dirtyTrial06=false;filterTrial06=false;
 try{return settingsBeforeTrial06()}finally{
  decoratingTrial06=false;
  if(filterTrial06)filterModified58();else if(dirtyTrial06)markPrefs49();
  dirtyTrial06=false;filterTrial06=false;
 }
};
