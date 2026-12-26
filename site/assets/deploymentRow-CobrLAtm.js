function h(t){return!!t.enabled&&e(t)!=="unhealthy"}function e(t){return t.health_status==="healthy"||t.health_status==="ok"?"healthy":t.health_status?"unhealthy":"unknown"}export{e as h,h as i};
