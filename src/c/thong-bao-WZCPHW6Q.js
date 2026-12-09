import{supabase}from"chunk-RCTK5BCQ.js";async function docThongBao(){let{data,error}=await supabase.rpc("p2d_thong_bao_ds");if(error)throw error;return Array.isArray(data)?data:[]}export{docThongBao};
//# sourceMappingURL=thong-bao-WZCPHW6Q.js.map
