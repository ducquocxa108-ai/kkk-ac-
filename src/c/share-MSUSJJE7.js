import{supabase}from"chunk-RCTK5BCQ.js";async function claimShareGift(url,loai){let{data,error}=await supabase.functions.invoke("chia-se-clip",{body:{url,loai}});if(error){try{let j=await error.context?.json?.();if(j?.error)return{error:j.error}}catch{}return{error:"loi"}}return data||{error:"loi"}}export{claimShareGift};
//# sourceMappingURL=share-MSUSJJE7.js.map
