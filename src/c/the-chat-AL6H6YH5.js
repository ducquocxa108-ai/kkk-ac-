import{supabase}from"chunk-RCTK5BCQ.js";async function quayTheChat(){let{data,error}=await supabase.rpc("p2d_quay_the_chat");if(error)throw new Error((error.message||"").match(/[a-z_]+/)?.[0]||"net");return data}export{quayTheChat};
//# sourceMappingURL=the-chat-AL6H6YH5.js.map
