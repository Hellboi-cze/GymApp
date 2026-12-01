export type Exercise = { id:string; name:string; muscle:string; equipment:string; sets:number; reps:string; rest:number; tip:string; emoji:string }
export const exercises: Exercise[] = [
 {id:'bench',name:'Bench Press',muscle:'Hrudník',equipment:'Velká činka',sets:4,reps:'6–10',rest:120,tip:'Lopatky stáhni k sobě, chodidla pevně na zemi.',emoji:'🏋️'},
 {id:'incline',name:'Incline Dumbbell Press',muscle:'Hrudník',equipment:'Jednoručky',sets:3,reps:'8–12',rest:90,tip:'Kontroluj spodní fázi a drž zápěstí nad lokty.',emoji:'💪'},
 {id:'shoulder',name:'Shoulder Press',muscle:'Ramena',equipment:'Stroj',sets:3,reps:'8–12',rest:90,tip:'Neprohýbej bedra a netlač přes bolest.',emoji:'🏋️'},
 {id:'lateral',name:'Lateral Raise',muscle:'Ramena',equipment:'Jednoručky',sets:3,reps:'12–15',rest:60,tip:'Zvedej lokty do stran, bez švihu.',emoji:'🪽'},
 {id:'triceps',name:'Triceps Pushdown',muscle:'Triceps',equipment:'Kladka',sets:3,reps:'10–15',rest:60,tip:'Lokty drž u těla a kontroluj návrat.',emoji:'🔻'},
 {id:'pulldown',name:'Lat Pulldown',muscle:'Záda',equipment:'Stroj',sets:4,reps:'8–12',rest:90,tip:'Táhni lokty dolů, ne za krk.',emoji:'🧗'},
 {id:'row',name:'Seated Cable Row',muscle:'Záda',equipment:'Kladka',sets:3,reps:'8–12',rest:90,tip:'Nezakláněj trup a dokonči pohyb lopatkami.',emoji:'🚣'},
 {id:'curl',name:'Dumbbell Curl',muscle:'Biceps',equipment:'Jednoručky',sets:3,reps:'10–12',rest:60,tip:'Nehoupej trupem, lokty drž stabilně.',emoji:'💪'},
 {id:'squat',name:'Leg Press',muscle:'Kvadricepsy',equipment:'Stroj',sets:4,reps:'8–12',rest:120,tip:'Kolena sledují směr špiček, nepřetěžuj rozsah.',emoji:'🦵'},
 {id:'rdl',name:'Romanian Deadlift',muscle:'Hamstringy',equipment:'Velká činka',sets:3,reps:'8–10',rest:120,tip:'Kyčle dozadu, záda neutrálně.',emoji:'🏋️'},
 {id:'legcurl',name:'Leg Curl',muscle:'Hamstringy',equipment:'Stroj',sets:3,reps:'10–15',rest:60,tip:'Pohyb prováděj kontrolovaně.',emoji:'🦿'},
 {id:'calf',name:'Calf Raise',muscle:'Lýtka',equipment:'Stroj',sets:3,reps:'12–20',rest:60,tip:'Využij plný rozsah pohybu.',emoji:'🦶'}
]
export const plans = [
 {id:'ppl4',name:'PPL – 4 dny',days:['Push','Pull','Legs','Upper'],level:'Středně pokročilý',description:'Push / Pull / Legs + doplňkový Upper'},
 {id:'ul4',name:'Upper / Lower',days:['Upper','Lower','Volno','Upper','Lower'],level:'Všechny úrovně',description:'Vyvážený program pro čtyři tréninky týdně'},
 {id:'full3',name:'Full Body – 3 dny',days:['Full Body','Volno','Full Body','Volno','Full Body'],level:'Začátečník',description:'Celé tělo třikrát týdně'}
]
export const demoMeals = [
 {name:'Ovesná kaše s jogurtem',kcal:420,protein:27,carbs:55,fat:11},
 {name:'Kuřecí maso s rýží',kcal:610,protein:48,carbs:72,fat:12},
 {name:'Skyr a banán',kcal:220,protein:21,carbs:29,fat:1}
]