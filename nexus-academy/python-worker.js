let py;
self.onmessage = async ({data}) => {
  try {
    if (!py) {
      self.postMessage({type:"status",text:"Carregando o interpretador Python pela primeira vez..."});
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js");
      py = await loadPyodide({indexURL:"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"});
    }
    let output=[], errors=[];
    py.setStdout({batched:s=>output.push(s)}); py.setStderr({batched:s=>errors.push(s)});
    const globals=py.toPy({});
    try { await py.runPythonAsync(data.code,{globals}); self.postMessage({type:"done",output:output.join("\n"),error:errors.join("\n")}); }
    catch(e){self.postMessage({type:"done",output:output.join("\n"),error:String(e)});}
    finally {globals.destroy();}
  } catch(e) { self.postMessage({type:"failure",error:"Não foi possível carregar o Python. Verifique sua conexão e tente novamente."}); }
};
