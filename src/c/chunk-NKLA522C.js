import{supabase}from"chunk-RCTK5BCQ.js";async function sendError(tin,chong,ban){let{data}=await supabase.auth.getSession();if(!data.session)return!1;let{error}=await supabase.rpc("p2d_ghi_loi",{p_tin:tin,p_chong:chong,p_ban:ban,p_may:navigator.userAgent.slice(0,200)});return!error}export{sendError};
//# sourceMappingURL=chunk-NKLA522C.js.map
