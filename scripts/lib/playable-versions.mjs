const models = {
  "rheinmetall-panther-kf51-main-battle-tank-2202081": ["kf51-panther", "KF51 Panther"],
  "tank-t-14-armata-1023677": ["t-14-armata", "T-14 Armata"],
  "amx-56-leclerc-french-main-battle-tank-1135506": ["amx-56-leclerc", "AMX-56 Leclerc"],
  "us-combat-tank-m60a3-patton-1158196": ["m60a3-patton", "M60A3 Patton"],
  "m1-abrams-3d-model-1031832": ["m1-abrams", "M1 Abrams"],
  "t-72b3-soviet-main-battle-tank-1123019": ["t-72b3", "T-72B3"],
  "tank-abrams-x-grey-2083656": [
    "abrams-x",
    "Abrams X"
  ],
  "combat-m4-sherman-tank-2264773": [
    "m4-sherman",
    "M4 Sherman"
  ]
};
export function playableVersion(slug){
 const pair=Object.hasOwn(models,slug)&&models[slug];
 if(!pair)return '';
 const [route,name]=pair;
 return '<div class="mp-industries" data-playable-version><div class="mp-field-label">Game asset</div><p>A playable version of this model is available separately for Unreal Engine 5.7.</p><a class="btn-ghost mp-btn-browse" href="/game-assets/'+route+'/">Explore '+name+' for Unreal Engine</a></div>';
}
