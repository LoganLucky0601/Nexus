/* Laboratório isolado do DOM. A cada execução o worker é recriado pelo aplicativo. */
self.onmessage = async ({data}) => {
  let output=[], errors=[], cursor=0;
  const inputs=data.inputs ? data.inputs.split(/\r?\n/) : [];
  const format=v=>typeof v==="string"?v:typeof v==="undefined"?"undefined":typeof v==="bigint"?v.toString()+"n":typeof v==="symbol"?String(v):typeof v==="function"?String(v):v instanceof Error?String(v):v&&typeof v==="object"?JSON.stringify(v,(k,x)=>typeof x==="bigint"?String(x):x):String(v);
  const append=(list,values)=>{if(list.length>=2000) return;let s=values.map(v=>{try{return format(v)}catch{return String(v)}}).join(" ");list.push(s.slice(0,10000))};
  const log={log:(...v)=>append(output,v),info:(...v)=>append(output,v),warn:(...v)=>append(output,v),error:(...v)=>append(errors,v),assert:(condition,...msg)=>{if(!condition)append(errors,["Assertion failed",...msg])},clear:()=>{output=[];errors=[]}};
  const prompt=()=>cursor<inputs.length?inputs[cursor++]:null;
  const confirm=()=>["true","sim","yes","1","ok"].includes(String(prompt()).trim().toLowerCase());
  const alert=msg=>log.log(msg);
  try {
    const fn=new Function("console","prompt","alert","confirm",'"use strict";\n'+data.code);
    const result=fn(log,prompt,alert,confirm);
    if(result instanceof Promise)await result;
    self.postMessage({type:"done",output:output.join("\n"),error:errors.join("\n")});
  } catch(e) { self.postMessage({type:"done",output:output.join("\n"),error:String(e)}); }
};
