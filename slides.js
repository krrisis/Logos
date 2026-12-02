
(()=>{
 const root=document.getElementById("prifi-review");
 const all=s=>Array.from(root.querySelectorAll(s));
 const pageButtons=all("[data-page]");
 const selectors=all("[data-group]");
 for (const button of selectors) {
   const {group,index}=button.dataset;
   const prefix=group==="stage" ? (Number(index)+1)+" · " : "";
   button.textContent=prefix+content[group][index][0];
 }
 const state={page:0,block:0,stage:0,node:0,role:0};
 function render(){
   all("section").forEach((panel,index)=>panel.hidden=index!==state.page);
   all("nav button").forEach((button,index)=>button.setAttribute("aria-pressed",String(index===state.page)));
   for(const [key,items] of Object.entries(content)){
     const item=items[state[key]];
     const output=root.querySelector("#detail-"+key);
     output.querySelector("strong").textContent=item[1];
     output.querySelector("p").textContent=item[2];
   }
   selectors.forEach(button=>button.setAttribute("aria-pressed",String(state[button.dataset.group]===Number(button.dataset.index))));
 }
 selectors.forEach(button=>button.onclick=()=>{
   const key=button.dataset.group;
   state[key]=Number(button.dataset.index);
   if(key==="node")state.block=[2,3,4][state.node];
   render();
 });
 pageButtons.forEach(button=>button.onclick=()=>{state.page=Number(button.dataset.page);render();if(!button.closest("nav"))all("nav button")[state.page].focus();});
 render();
})();
