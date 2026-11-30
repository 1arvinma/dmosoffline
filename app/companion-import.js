/* Local 5e Companion character adapter. Export content is data, never code. */
(function(root){'use strict';
const abilities={str:'strength',dex:'dexterity',con:'constitution',int:'intelligence',wis:'wisdom',cha:'charisma'};
const text=(v,n=200)=>typeof v==='string'?v.slice(0,n):'',title=v=>text(v).replace(/_/g,' ').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
function object(v){if(typeof v==='string'){try{v=JSON.parse(v)}catch{return {}}}return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function list(v,max=500){if(v===undefined||v===null)return [];if(!Array.isArray(v)||v.length>max)throw Error('Companion export contains an invalid or oversized list.');return v}
function integer(v,min,max,label,fallback){if(v===undefined&&fallback!==undefined)return fallback;if(typeof v!=='number'||!Number.isSafeInteger(v)||v<min||v>max)throw Error('Review '+label+': value is missing or outside DMOS limits.');return v}
const isCharacter=v=>!!v&&v.jsonType==='character'&&Array.isArray(v.jobs);
function translate(raw,D){
 if(!isCharacter(raw)||!text(raw.name,100).trim())throw Error('Choose a 5e Companion character export (.cah), not a class, race or spell file.');
 const warnings=['Confirm HP, AC and all six final ability scores below. Companion stores base values and modifiers separately; DMOS does not silently add ancestry bonuses or recalculate equipped armor.'];
 const defs=list(object(raw.allRequiredClasses).jobs,100).map(object),jobs=list(raw.jobs,20);if(!jobs.length)throw Error('Companion character has no class levels.');
 const parts=jobs.map(j=>{j=object(j);const def=defs.find(d=>d.id===j.jobId)||{},sub=list(def.archetypes,200).map(object).find(a=>a.id===j.archetypeId);return {name:text(def.name,80)||title(j.jobId)||'Custom',level:integer(j.level,1,20,'class level'),subclass:text(sub?.name,100)||title(j.archetypeId)}});
 const level=parts.reduce((n,j)=>n+j.level,0);integer(level,1,20,'total level');
 const raceDef=object(raw.requiredRace),race=object(raw.race),subrace=list(raceDef.subraces,200).map(object).find(s=>s.id===race.subraceId)||{};
 warnings.push('Export health: baseHp '+String(raw.baseHp??'not supplied')+', hp '+String(raw.hp??'not supplied')+'. Export armor: baseAc '+String(raw.baseAc??'not supplied')+', extraAC '+String(raw.extraAC??0)+', selected ancestry AC '+String(subrace.ac??raceDef.ac??'not supplied')+'.');
 const scores=Object.fromEntries(Object.entries(abilities).map(([key,long])=>[key,integer(object(raw[long]).score,1,30,long+' score')]));
 const maxHp=integer(raw.maxHp??raw.baseHp,1,9999,'maximum HP',10),sourceHp=integer(raw.hp,0,9999,'HP',maxHp);
 if(sourceHp>maxHp)warnings.push('Export HP exceeds its base maximum. Current HP is capped until you correct the maximum in this preview.');
 const ac=integer(raw.ac??raw.baseAc,0,99,'AC',10);
 const notes=[],add=(label,value)=>{if(value)notes.push(label+'\n'+value)};
 add('5E COMPANION IMPORT','Source values require DM review. Spell/feature names and notes are references, not automatic rules.');
 for(const key of ['player','about','personalityTraits','ideals','bonds','flaws'])add(title(key),text(raw[key],3000));
 add('Ancestry detail',text(subrace.name,100));
 add('Alignment / background',[title(raw.alignmentName),title(object(raw.background).backgroundId)].filter(Boolean).join(' / '));
 add('Character notes',list(raw.notes,500).map(n=>text(n?.text,10000)).join('\n\n'));
 add('Equipment',list(raw.equipment,1000).map(e=>`${text(e?.name,150)} × ${Number.isFinite(e?.amount)?e.amount:1}${e?.isEquipped?' (equipped)':''}${e?.isAttuned?' (attuned)':''}`).join('\n'));
 add('Weapons / armor',[...list(raw.weapons,500),...list(raw.armors,500)].map(e=>text(e?.name,150)).filter(Boolean).join(', '));
 add('Coins',['copper','silver','electrum','gold','platinum'].filter(k=>Number.isFinite(raw[k])).map(k=>k+': '+raw[k]).join(' · '));
 add('Spells',list(raw.spells,1000).map(s=>`${text(s?.name,150)} (level ${Number.isInteger(s?.level)?s.level:'?'})${s?.prepared?' · prepared':''}${s?.notes?' — '+text(s.notes,1500):''}`).join('\n'));
 add('Selected features',[...list(raw.feats,500).map(f=>text(f?.name,150)),...list(raw.selectableFeatures,100).flatMap(g=>list(g?.selectedFeatures,200).map(f=>text(f?.name,150)))].filter(Boolean).join(', '));
 add('Skills / proficiencies',[...list(raw.skills,100).filter(s=>s?.proficiencyName&&s.proficiencyName!=='NONE').map(s=>title(s.typeName)+' — '+title(s.proficiencyName)),...list(raw.proficiencies,500).map(p=>text(p?.name,150))].join('\n'));
 add('Source base values',`baseHp: ${raw.baseHp??'not supplied'}; hp: ${raw.hp??'not supplied'}; baseAc: ${raw.baseAc??'not supplied'}; extraAC: ${raw.extraAC??0}; selected ancestry AC: ${subrace.ac??raceDef.ac??'not supplied'}`);
 add('Source ability modifiers',Object.entries(abilities).map(([k,long])=>`${k.toUpperCase()}: stored ${scores[k]}, score modifier ${object(raw[long]).scoreModifier??0}, ancestry ${object(raceDef.abilityScores)[k==='int'?'intelligence':k]??0}, subrace ${object(subrace.abilityScores)[k==='int'?'intelligence':k]??0}`).join('\n'));
 add('Other tracked values',`Inspiration: ${raw.hasInspiration===true?'yes':'no'}; death save successes: ${raw.successes??0}; failures: ${raw.failures??0}`);
 let noteText=notes.join('\n\n');if(noteText.length>20000){noteText=noteText.slice(0,19750)+'\n\n[Import notes shortened. Keep the original .cah file for the complete record.]';warnings.push('Long notes were shortened to fit DMOS. Keep the original .cah file.');}
 const slotNames=['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth'],resources=slotNames.map((s,i)=>{const n=object(raw.spellSlots)[s];return Number.isSafeInteger(n)&&n>0?'L'+(i+1)+': '+n+' remaining':''}).filter(Boolean);
 resources.push(...list(raw.specialAbilities,200).map(a=>text(a?.name,80)+(Number.isSafeInteger(a?.usesLeft)?': '+a.usesLeft+' remaining':'')));
 const speed=object(subrace.speed).normal??object(raceDef.speed).normal;
 const conditions=Array.isArray(raw.conditions)?raw.conditions.filter(x=>typeof x==='string'):Object.entries(object(raw.conditions)).filter(([,v])=>v===true).map(([k])=>title(k));
 const perceptionSkill=list(raw.skills,100).find(s=>s?.typeName==='PERCEPTION'),training=String(perceptionSkill?.proficiencyName||'NONE').toUpperCase(),statRules=D.cleanStatRules({hpMode:'manual',acMode:'manual',perception:/EXPERT|DOUBLE/.test(training)?'expertise':/HALF/.test(training)?'half':/FULL|PROFICIENT/.test(training)?'proficient':'none',perceptionBonus:Number.isSafeInteger(raw.passivePerceptionModifier)?raw.passivePerceptionModifier:0});
 const c=D.newCampaign('Companion import');c.party=[{statRules,name:text(raw.name,100),race:text(raceDef.name,100)||title(race.raceId),className:parts.map(p=>p.name).join('/'),subclass:parts.length===1?parts[0].subclass:'',classLevels:parts.map(p=>p.name+' '+p.level).join(' / '),subclassSelections:parts.filter(p=>p.subclass).map(p=>p.name+'='+p.subclass).join('; '),level,abilities:scores,maxHp,hp:Math.min(sourceHp,maxHp),tempHp:integer(raw.tempHp,0,9999,'temporary HP',0),ac,xp:integer(raw.exp,0,99999999,'XP',0),speed:Number.isFinite(speed)?String(speed)+' ft. (base; review modifiers)':'',conditions:conditions.slice(0,30),slots:resources.join(' · ').slice(0,500),notes:noteText}];
 if(resources.join(' · ').length>500)warnings.push('Resource summary shortened; review additional resources in the original export.');
 warnings.push('Unused class/race catalogs, artwork, and remote image links are not imported. Spell lists, equipment and selected feature names are kept as character notes.');
 return {pc:D.cleanCampaign(c).party[0],warnings,companion:true};
}
function review(pc,values,index){const next={...pc,abilities:{...pc.abilities}};for(const [k,min,max] of [['maxHp',1,9999],['hp',0,9999],['ac',0,99],...Object.keys(abilities).map(k=>[k,1,30])]){const value=String(values['companion-'+index+'-'+k]??'');if(!/^\d+$/.test(value))throw Error('Enter a whole number for '+k+'.');const n=integer(Number(value),min,max,k);if(k in abilities)next.abilities[k]=n;else next[k]=n}if(next.hp>next.maxHp)throw Error('Current HP cannot exceed maximum HP.');if(!values['companion-'+index+'-confirmed'])throw Error('Confirm the reviewed Companion values before adding this character.');return next}
const api={isCharacter,translate,review};root.DMOS_COMPANION=api;if(typeof module==='object')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
