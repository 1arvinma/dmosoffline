/* SRD-based derived values. Defense and HP methods are explicit character choices. */
(function(root){'use strict';
const dice={Barbarian:12,Bard:8,Cleric:8,Druid:8,Fighter:10,Monk:8,Paladin:10,Ranger:10,Rogue:8,Sorcerer:6,Warlock:8,Wizard:6,Artificer:8};
const armor={unarmored:[10,'all'],padded:[11,'all'],leather:[11,'all'],studded:[12,'all'],hide:[12,'two'],chainshirt:[13,'two'],scale:[14,'two'],breastplate:[14,'two'],halfplate:[15,'two'],ring:[14,'none'],chain:[16,'none'],splint:[17,'none'],plate:[18,'none'],mage:[13,'all']};
const armorLabels={manual:'Recorded / custom AC',unarmored:'Unarmored',padded:'Padded',leather:'Leather',studded:'Studded leather',hide:'Hide',chainshirt:'Chain shirt',scale:'Scale mail',breastplate:'Breastplate',halfplate:'Half plate',ring:'Ring mail',chain:'Chain mail',splint:'Splint',plate:'Plate',mage:'Mage Armor (active)',barbarian:'Barbarian Unarmored Defense',monk:'Monk Unarmored Defense',natural:'Natural armor (set base)'};
const mod=n=>Math.floor((Number(n)-10)/2),signed=n=>(n>=0?'+':'')+n;
function calculate(pc,traits=root.DMOS_TRAITS){
 const r=root.DMOS.cleanStatRules(pc.statRules),level=Math.max(1,Math.min(20,Number(pc.level)||1)),pb=2+Math.floor((level-1)/4),dex=mod(pc.abilities?.dex??10),con=mod(pc.abilities?.con??10),wis=mod(pc.abilities?.wis??10),warnings=[];
 let maxHp=Number(pc.maxHp)||1,hpExplanation='Recorded maximum HP: '+maxHp+'.';
 if(r.hpMode==='average'){
  const build=traits?.build(pc);if(!build?.valid||build.parts.some(p=>!dice[p.name]))warnings.push('Choose valid class levels, or keep recorded HP.');
  else {const first=build.parts.find(p=>p.name===r.firstClass)||build.parts[0];maxHp=0;const terms=[];
   for(const part of build.parts){const die=dice[part.name],n=part.level,average=die/2+1,isFirst=part===first;
    const subtotal=(isFirst?(Math.max(1,die+con)+r.hpPerLevel):0)+(n-(isFirst?1:0))*(Math.max(1,average+con)+r.hpPerLevel);maxHp+=subtotal;terms.push(part.name+' '+n+': '+subtotal+' HP');}
   maxHp=Math.max(1,maxHp+r.hpBonus);hpExplanation=terms.join('; ')+'. Full hit die at first character level; fixed class average thereafter. Constitution '+signed(con)+' per level'+(r.hpPerLevel?', other per-level bonus '+signed(r.hpPerLevel):'')+(r.hpBonus?', flat bonus '+signed(r.hpBonus):'')+'.';
  }
 }
 let ac=Number(pc.ac)||0,acExplanation='Recorded AC: '+ac+'.';
 if(armor[r.acMode]){const [base,rule]=armor[r.acMode],dexPart=rule==='all'?dex:rule==='two'?Math.min(2,dex):0;ac=base+dexPart+(r.shield?2:0)+r.acBonus;acExplanation=armorLabels[r.acMode]+': '+base+(rule==='none'?' (no Dexterity)':' + Dexterity '+signed(dexPart)+(rule==='two'?' (maximum +2)':''))+(r.shield?' + shield 2':'')+(r.acBonus?' + other bonus '+signed(r.acBonus):'')+'.';}
 if(r.acMode==='barbarian'||r.acMode==='monk'){const second=r.acMode==='monk'?wis:con;ac=10+dex+second+(r.acMode==='barbarian'&&r.shield?2:0)+r.acBonus;acExplanation='10 + Dexterity '+signed(dex)+' + '+(r.acMode==='monk'?'Wisdom ':'Constitution ')+signed(second)+(r.acMode==='barbarian'&&r.shield?' + shield 2':'')+(r.acBonus?' + other bonus '+signed(r.acBonus):'')+'.';if(r.acMode==='monk'&&r.shield)warnings.push('Monk Unarmored Defense requires no shield. Choose another defense or remove the shield.');const name=r.acMode==='monk'?'Monk':'Barbarian';if(!traits?.build(pc).parts.some(p=>p.name===name))warnings.push('This defense requires the '+name+' feature. Confirm the character has it.');}
 if(r.acMode==='natural'){ac=r.naturalBase+(r.naturalDex?dex:0)+(r.shield?2:0)+r.acBonus;acExplanation='Natural armor '+r.naturalBase+(r.naturalDex?' + Dexterity '+signed(dex):' (no Dexterity)')+(r.shield?' + shield 2':'')+(r.acBonus?' + other bonus '+signed(r.acBonus):'')+'. Confirm the ancestry’s formula.';}
 const multiplier={none:0,proficient:1,expertise:2,half:.5}[r.perception],training=multiplier===.5?Math.floor(pb/2):pb*multiplier,situation=r.perceptionSituation==='advantage'?5:r.perceptionSituation==='disadvantage'?-5:0;
 const passive=r.ppMode==='manual'?r.passiveOverride:10+wis+training+r.perceptionBonus+situation;
 const passiveExplanation=r.ppMode==='manual'?'Recorded passive Perception: '+passive+'.':'10 + Wisdom '+signed(wis)+(training?' + '+(r.perception==='expertise'?'expertise':r.perception==='half'?'half proficiency':'proficiency')+' '+training:'')+(r.perceptionBonus?' + other bonus '+signed(r.perceptionBonus):'')+(situation?' + '+r.perceptionSituation+' '+signed(situation):'')+'.';
 if(maxHp>9999||ac<0||ac>99||passive<0||passive>99)warnings.push('A calculated value is outside the supported range. Check bonuses or use a custom value.');
 return {maxHp,ac,passivePerception:passive,proficiencyBonus:pb,hpExplanation,acExplanation,passiveExplanation,warnings,rules:r};
}
function apply(pc,traits){const result=calculate(pc,traits);if(result.warnings.length&&result.rules.hpMode==='average'&&result.warnings.some(w=>w.startsWith('Choose valid')))throw Error(result.warnings[0]);if(result.warnings.some(w=>w.includes('outside the supported')||w.startsWith('Monk Unarmored')))throw Error(result.warnings.join(' '));if(result.rules.hpMode==='average')pc.maxHp=result.maxHp;if(result.rules.acMode!=='manual')pc.ac=result.ac;pc.passivePerception=result.passivePerception;pc.hp=Math.max(0,Math.min(pc.maxHp,pc.hp));return result}
root.DMOS_STATS={calculate,apply,armorLabels,dice};if(typeof module==='object')module.exports=root.DMOS_STATS;
})(typeof window!=='undefined'?window:globalThis);
