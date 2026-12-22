(function (root) {
  "use strict";
  function fail(message, code) { var e=new Error(message); e.errCode=code; return e; }
  function withTimeout(job, ms, msg) {
    return new Promise(function(resolve,reject) {
      var timer=setTimeout(function(){reject(fail(msg,"timeout"));},ms);
      Promise.resolve(job).then(function(v){clearTimeout(timer);resolve(v);},function(e){clearTimeout(timer);reject(e);});
    });
  }
  function dataUrl(blob) {
    return new Promise(function(resolve,reject) {
      var fr=new FileReader();
      fr.onload=function(){resolve(fr.result);};
      fr.onerror=fr.onabort=function(){reject(fail("无法读取导出图片，请重新生成。","read"));};
      fr.readAsDataURL(blob);
    });
  }
  function fromCanvas(c) {
    return new Promise(function(resolve,reject) {
      if(typeof c.toBlob!=="function") return reject(fail("当前客户端不支持 PNG 导出，请升级小红书。","canvas"));
      try {
        c.toBlob(function(blob) {
          if(!blob || !blob.size || blob.type!=="image/png") return reject(fail("画布没有生成有效的 PNG，请稍后重试。","png"));
          resolve(blob);
        },"image/png");
      } catch(e) {reject(e);}
    });
  }
  function getVersion(api,xhs) {
    function get(o){var v=Number(o&&o.miniToolEnv&&o.miniToolEnv.buildVersion)||0;return Math.floor(v/1000);}
    var n=get(xhs&&xhs.launchOptions);
    if(n || !api || typeof api.getLaunchOptions!=="function")return Promise.resolve(n);
    return Promise.resolve().then(function(){return withTimeout(api.getLaunchOptions(),1300,"读取客户端版本超时。");}).then(get,function(){return 0;});
  }
  async function save(blob,ext,xhs) {
    var api=xhs&&xhs.miniTool;
    if(!api)throw fail("图片已生成。请在小红书 App 内打开，再保存到系统相册。","no_client");
    var kind=ext==="gif"?"image/gif":ext==="png"?"image/png":"";
    if(!blob || !blob.size || !kind || blob.type!==kind)throw fail("图片文件不完整，没有保存。","mime");
    var v=await getVersion(api,xhs);
    if(v && v<9420)throw fail("当前小红书版本过旧，请升级后保存到相册。","old_client");
    var modern=ext==="gif"&&v>=9560&&typeof api.saveMediaToPhotosAlbum==="function";
    if(!modern&&typeof api.saveImageToPhotosAlbum!=="function")throw fail("当前客户端没有开放相册保存，请更新小红书后重试。","unsupported");
    var payload=await dataUrl(blob);
    if(typeof payload!=="string"||payload.indexOf("data:"+kind+";base64,")!==0)throw fail("图片格式不正确，没有保存。","mime");
    var filePath=payload;
    // GIF goes through unmodified; large PNG uses the platform's temporary file route.
    if(ext==="png"&&blob.size>400*1024&&typeof api.writeTempFile==="function") {
      var temp=await withTimeout(api.writeTempFile({data:payload}),23000,"写入临时图片超时，请点击重新保存。");
      if(!temp||typeof temp.filePath!=="string"||!temp.filePath.trim())throw fail("平台没有返回可保存的文件。","path");
      filePath=temp.filePath;
    }
    if(modern) {
      try {
        var ans=await withTimeout(api.saveMediaToPhotosAlbum({items:[{type:"image",filePath:filePath}]}),30000,"相册保存没有返回结果，请先查看相册再重试。");
        var item=ans&&Array.isArray(ans.results)&&ans.results[0];
        if(!item||Number(item.errCode)!==0)throw fail(item&&item.errMsg||"平台没有确认保存成功。",item?item.errCode:"unconfirmed");
        return;
      } catch(e) {
        if(String(e&&e.errCode)!=="10002"||typeof api.saveImageToPhotosAlbum!=="function")throw e;
      }
    }
    var reply=await withTimeout(api.saveImageToPhotosAlbum({filePath:filePath}),30000,"相册保存没有返回结果，请先查看相册再重试。");
    if(reply && reply.errCode!=null && Number(reply.errCode)!==0)throw fail(reply.errMsg||"相册保存失败。",reply.errCode);
    if(reply && typeof reply.errMsg==="string" && /:fail/i.test(reply.errMsg))throw fail(reply.errMsg,reply.errCode);
  }
  function message(e) {
    if(e&&String(e.errCode)==="20001")return "没有相册权限。请允许小红书访问相册，再点「重新保存到相册」。";
    return e&&(e.errMsg||e.message)||"保存未完成，请重试。";
  }
  root.OddExport={save:save,fromCanvas:fromCanvas,message:message};
}(window));
