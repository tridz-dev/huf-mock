import{j as te}from"./ui-Vmye_C31.js";import{B as To,e as Ot}from"./index-DQtbSKLQ.js";import{a as Io,B as mi}from"./button-group-DEd3dTzu.js";import{c as w}from"./vendor-CINGxWDz.js";/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *
 * Modified version of `@lit/react` for vanilla custom elements with support for SSR.
 */const yo=new Set(["style","children","ref","key","suppressContentEditableWarning","suppressHydrationWarning","dangerouslySetInnerHTML"]),So={className:"class",htmlFor:"for"};function ko(t){return t.toLowerCase()}function As(t){if(typeof t=="boolean")return t?"":void 0;if(typeof t!="function"&&!(typeof t=="object"&&t!==null))return t}function R({react:t,tagName:e,elementClass:i,events:a,displayName:r,defaultProps:s,toAttributeName:o=ko,toAttributeValue:d=As}){const u=Number.parseInt(t.version)>=19,y=t.forwardRef((I,b)=>{const p=t.useRef(null),h=t.useRef(new Map),g={},_={},A={},T={};for(const[S,O]of Object.entries(I)){if(yo.has(S)){A[S]=O;continue}const B=o(So[S]??S);if(i.prototype&&S in i.prototype&&!(S in(globalThis.HTMLElement?.prototype??{}))&&!i.observedAttributes?.some(J=>J===B)){T[S]=O;continue}if(S.startsWith("on")){g[S]=O;continue}const ie=d(O);if(B&&ie!=null&&(_[B]=String(ie),u||(A[B]=ie)),B&&u){const J=As(O);ie!==J?A[B]=ie:A[B]=O}}if(typeof window<"u"){for(const S in g){const O=g[S],B=S.endsWith("Capture"),ie=(a?.[S]??S.slice(2).toLowerCase()).slice(0,B?-7:void 0);t.useLayoutEffect(()=>{const J=p?.current;if(!(!J||typeof O!="function"))return J.addEventListener(ie,O,B),()=>{J.removeEventListener(ie,O,B)}},[p?.current,O])}t.useLayoutEffect(()=>{if(p.current===null)return;const S=new Map;for(const O in T)Ts(p.current,O,T[O]),h.current.delete(O),S.set(O,T[O]);for(const[O,B]of h.current)Ts(p.current,O,void 0);h.current=S})}if(typeof window>"u"&&i?.getTemplateHTML&&i?.shadowRootOptions){const{mode:S,delegatesFocus:O}=i.shadowRootOptions,B=t.createElement("template",{shadowrootmode:S,shadowrootdelegatesfocus:O,dangerouslySetInnerHTML:{__html:i.getTemplateHTML(_,I)},key:"ce-la-react-ssr-template-shadow-root"});A.children=[B,A.children]}return t.createElement(e,{...s,...A,ref:t.useCallback(S=>{p.current=S,typeof b=="function"?b(S):b!==null&&(b.current=S)},[b])},A.children)});return y.displayName=r??i.name,y}function Ts(t,e,i){t[e]=i,i==null&&e in(globalThis.HTMLElement?.prototype??{})&&t.removeAttribute(e)}const m={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},C={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},en={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},tn=Object.entries(en),n=tn.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{}),Mo={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},Dt=tn.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{...Mo});Object.entries(Dt).reduce((t,[e,i])=>{const a=n[e];return a&&(t[i]=a),t},{userinactivechange:"userinactive"});const Lo=Object.entries(n).reduce((t,[e,i])=>{const a=Dt[e];return a&&(t[i]=a),t},{userinactive:"userinactivechange"}),Re={SUBTITLES:"subtitles",CAPTIONS:"captions",CHAPTERS:"chapters",METADATA:"metadata"},wt={DISABLED:"disabled",SHOWING:"showing"},Ba={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},ne={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},Ue={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},wo={FULLSCREEN:"fullscreen"};function Ro(t){return t?.map(Do).join(" ")}function Do(t){if(t){const{id:e,width:i,height:a}=t;return[e,i,a].filter(r=>r!=null).join(":")}}function Co(t){return t?.map(Po).join(" ")}function Po(t){if(t){const{id:e,kind:i,language:a,label:r}=t;return[e,i,a,r].filter(s=>s!=null).join(":")}}function Ir(t){return typeof t=="number"&&!Number.isNaN(t)&&Number.isFinite(t)}const an=t=>new Promise(e=>setTimeout(e,t)),Oo={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."};var Is;const ti={en:Oo};let Rt=((Is=globalThis.navigator)==null?void 0:Is.language)||"en";const Uo=t=>{Rt=t},xo=t=>{var e,i,a;const[r]=Rt.split("-");return((e=ti[Rt])==null?void 0:e[t])||((i=ti[r])==null?void 0:i[t])||((a=ti.en)==null?void 0:a[t])||t},No=()=>{const[t]=Rt.split("-");return ti[Rt]?Rt:ti[t]?t:"en"},E=(t,e={})=>xo(t).replace(/\{(\w+)\}/g,(i,a)=>a in e?String(e[a]):`{${a}}`),ys=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],$o=(t,e)=>{const i=E(t===1?ys[e].singular:ys[e].plural);return`${t} ${i}`},ii=t=>{if(!Ir(t))return"";const e=Math.abs(t),i=e!==t,a=new Date(0,0,0,0,0,e,0),s=[a.getHours(),a.getMinutes(),a.getSeconds()].map((o,d)=>o&&$o(o,d)).filter(o=>o).join(", ");return i?E("{time} remaining",{time:s}):s};function Qe(t,e){let i=!1;t<0&&(i=!0,t=0-t),t=t<0?0:t;let a=Math.floor(t%60),r=Math.floor(t/60%60),s=Math.floor(t/3600);const o=Math.floor(e/60%60),d=Math.floor(e/3600);return(isNaN(t)||t===1/0)&&(s=r=a="0"),s=s>0||d>0?s+":":"",r=((s||o>=10)&&r<10?"0"+r:r)+":",a=a<10?"0"+a:a,(i?"-":"")+s+r+a}class rn{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class sn extends rn{}class Ss extends sn{constructor(){super(...arguments),this.role=null}}class Ho{observe(){}unobserve(){}disconnect(){}}const nn={createElement:function(){return new ni.HTMLElement},createElementNS:function(){return new ni.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(t){return!1}},ni={ResizeObserver:Ho,document:nn,Node:sn,Element:Ss,HTMLElement:class extends Ss{constructor(){super(...arguments),this.innerHTML=""}get content(){return new ni.DocumentFragment}},DocumentFragment:class extends rn{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(t){return null},setItem(t,e){},removeItem(t){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(t){return{matches:!1,media:t}},DOMParser:class{parseFromString(e,i){return{body:{textContent:e}}}}},on="global"in globalThis&&globalThis?.global===globalThis||typeof window>"u"||typeof window.customElements>"u",ln=Object.keys(ni).every(t=>t in globalThis),l=on&&!ln?ni:globalThis,re=on&&!ln?nn:globalThis.document,ks=new WeakMap,yr=t=>{let e=ks.get(t);return e||ks.set(t,e=new Set),e},dn=new l.ResizeObserver(t=>{for(const e of t)for(const i of yr(e.target))i(e)});function un(t,e){yr(t).add(e),dn.observe(t)}function cn(t,e){const i=yr(t);i.delete(e),i.size||dn.unobserve(t)}function ge(t){const e={};for(const i of t)e[i.name]=i.value;return e}function Fo(t){var e;return(e=Wo(t))!=null?e:pi(t,"media-controller")}function Wo(t){var e;const{MEDIA_CONTROLLER:i}=C,a=t.getAttribute(i);if(a)return(e=Vo(t))==null?void 0:e.getElementById(a)}const hn=(t,e,i=".value")=>{const a=t.querySelector(i);a&&(a.textContent=e)},Bo=(t,e)=>{const i=`slot[name="${e}"]`,a=t.shadowRoot.querySelector(i);return a?a.children:[]},mn=(t,e)=>Bo(t,e)[0],Ut=(t,e)=>!t||!e?!1:t?.contains(e)?!0:Ut(t,e.getRootNode().host),pi=(t,e)=>{if(!t)return null;const i=t.closest(e);return i||pi(t.getRootNode().host,e)};function pn(t=document){var e;const i=t?.activeElement;return i?(e=pn(i.shadowRoot))!=null?e:i:null}function Vo(t){var e;const i=(e=t?.getRootNode)==null?void 0:e.call(t);return i instanceof ShadowRoot||i instanceof Document?i:null}function En(t,{depth:e=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(t.checkVisibility)return t.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let r=t;for(;r&&e>0;){const s=getComputedStyle(r);if(i&&s.opacity==="0"||a&&s.visibility==="hidden"||s.display==="none")return!1;r=r.parentElement,e--}return!0}function Go(t,e,i,a){const r=a.x-i.x,s=a.y-i.y,o=r*r+s*s;if(o===0)return 0;const d=((t-i.x)*r+(e-i.y)*s)/o;return Math.max(0,Math.min(1,d))}function q(t,e){const i=Ko(t,a=>a===e);return i||vn(t,e)}function Ko(t,e){var i,a;let r;for(r of(i=t.querySelectorAll("style:not([media])"))!=null?i:[]){let s;try{s=(a=r.sheet)==null?void 0:a.cssRules}catch{continue}for(const o of s??[])if(e(o.selectorText))return o}}function vn(t,e){var i,a;const r=(i=t.querySelectorAll("style:not([media])"))!=null?i:[],s=r?.[r.length-1];if(!s?.sheet)return console.warn("Media Chrome: No style sheet found on style tag of",t),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};const o=s?.sheet.insertRule(`${e}{}`,s.sheet.cssRules.length);return(a=s.sheet.cssRules)==null?void 0:a[o]}function $(t,e,i=Number.NaN){const a=t.getAttribute(e);return a!=null?+a:i}function Z(t,e,i){const a=+i;if(i==null||Number.isNaN(a)){t.hasAttribute(e)&&t.removeAttribute(e);return}$(t,e,void 0)!==a&&t.setAttribute(e,`${a}`)}function M(t,e){return t.hasAttribute(e)}function L(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}M(t,e)!=i&&t.toggleAttribute(e,i)}function W(t,e,i=null){var a;return(a=t.getAttribute(e))!=null?a:i}function H(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}const a=`${i}`;W(t,e,void 0)!==a&&t.setAttribute(e,a)}var _n=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},he=(t,e,i)=>(_n(t,e,"read from private field"),i?i.call(t):e.get(t)),qo=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},_i=(t,e,i,a)=>(_n(t,e,"write to private field"),e.set(t,i),i),ee;function Yo(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}class _a extends l.HTMLElement{constructor(){if(super(),qo(this,ee,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,n.MEDIA_PAUSED]}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===C.MEDIA_CONTROLLER&&(i&&((s=(r=he(this,ee))==null?void 0:r.unassociateElement)==null||s.call(r,this),_i(this,ee,null)),a&&this.isConnected&&(_i(this,ee,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=he(this,ee))==null?void 0:d.associateElement)==null||u.call(d,this)))}connectedCallback(){var e,i;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),_i(this,ee,Qo(this)),this.getAttribute(C.MEDIA_CONTROLLER)&&((i=(e=he(this,ee))==null?void 0:e.associateElement)==null||i.call(e,this)),he(this,ee)&&(he(this,ee).addEventListener("pointerdown",this),he(this,ee).addEventListener("click",this),he(this,ee).hasAttribute("tabindex")||(he(this,ee).tabIndex=0))}disconnectedCallback(){var e,i,a,r;this.getAttribute(C.MEDIA_CONTROLLER)&&((i=(e=he(this,ee))==null?void 0:e.unassociateElement)==null||i.call(e,this)),(a=he(this,ee))==null||a.removeEventListener("pointerdown",this),(r=he(this,ee))==null||r.removeEventListener("click",this),_i(this,ee,null)}handleEvent(e){var i;const a=(i=e.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(a?.localName)){if(e.type==="pointerdown")this._pointerType=e.pointerType;else if(e.type==="click"){const{clientX:s,clientY:o}=e,{left:d,top:u,width:y,height:I}=this.getBoundingClientRect(),b=s-d,p=o-u;if(b<0||p<0||b>y||p>I||y===0&&I===0)return;const h=this._pointerType||"mouse";if(this._pointerType=void 0,h===Ba.TOUCH){this.handleTap(e);return}else if(h===Ba.MOUSE||h===Ba.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return M(this,n.MEDIA_PAUSED)}set mediaPaused(e){L(this,n.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){const i=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(i,{composed:!0,bubbles:!0}))}}ee=new WeakMap;_a.shadowRootOptions={mode:"open"};_a.getTemplateHTML=Yo;function Qo(t){var e;const i=t.getAttribute(C.MEDIA_CONTROLLER);return i?(e=t.getRootNode())==null?void 0:e.getElementById(i):pi(t,"media-controller")}l.customElements.get("media-gesture-receiver")||l.customElements.define("media-gesture-receiver",_a);var qa=_a,Sr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},F=(t,e,i)=>(Sr(t,e,"read from private field"),i?i.call(t):e.get(t)),ae=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},me=(t,e,i,a)=>(Sr(t,e,"write to private field"),e.set(t,i),i),fe=(t,e,i)=>(Sr(t,e,"access private method"),i),Vt,aa,mt,Ct,Mt,Ya,pt,wi,Qa,fn,za,gn,oi,fa,ga,kr,Pt,li,Fe,Ri;const f={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};function zo(t){return`
    <style>
      
      :host([${n.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${f.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${f.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${f.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${f.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${f.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${f.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${f.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${f.USER_INACTIVE}]:not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_AIRPLAYING}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${f.USER_INACTIVE}]:not([${f.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${f.USER_INACTIVE}][${f.AUTOHIDE_OVER_CONTROLS}]:not([${f.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      :host(:not([${f.AUDIO}])[${n.MEDIA_HAS_PLAYED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${qa.shadowRootOptions.mode}">
          ${qa.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}const Zo=Object.values(n),Xo="sm:384 md:576 lg:768 xl:960";function Jo(t){bn(t.target,t.contentRect.width)}function bn(t,e){var i;if(!t.isConnected)return;const a=(i=t.getAttribute(f.BREAKPOINTS))!=null?i:Xo,r=jo(a),s=el(r,e);let o=!1;if(Object.keys(r).forEach(d=>{if(s.includes(d)){t.hasAttribute(`breakpoint${d}`)||(t.setAttribute(`breakpoint${d}`,""),o=!0);return}t.hasAttribute(`breakpoint${d}`)&&(t.removeAttribute(`breakpoint${d}`),o=!0)}),o){const d=new CustomEvent(Dt.BREAKPOINTS_CHANGE,{detail:s});t.dispatchEvent(d)}t.breakpointsComputed||(t.breakpointsComputed=!0,t.dispatchEvent(new CustomEvent(Dt.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function jo(t){const e=t.split(/\s+/);return Object.fromEntries(e.map(i=>i.split(":")))}function el(t,e){return Object.keys(t).filter(i=>e>=parseInt(t[i]))}class Ei extends l.HTMLElement{constructor(){if(super(),ae(this,Qa),ae(this,za),ae(this,oi),ae(this,ga),ae(this,Pt),ae(this,Vt,void 0),ae(this,aa,0),ae(this,mt,null),ae(this,Ct,null),ae(this,Mt,void 0),this.breakpointsComputed=!1,ae(this,Ya,e=>{const i=this.media;for(const a of e){if(a.type!=="childList")continue;const r=a.removedNodes;for(const s of r){if(s.slot!="media"||a.target!=this)continue;let o=a.previousSibling&&a.previousSibling.previousElementSibling;if(!o||!i)this.mediaUnsetCallback(s);else{let d=o.slot!=="media";for(;(o=o.previousSibling)!==null;)o.slot=="media"&&(d=!1);d&&this.mediaUnsetCallback(s)}}if(i)for(const s of a.addedNodes)s===i&&this.handleMediaUpdated(i)}}),ae(this,pt,!1),ae(this,wi,e=>{F(this,pt)||(setTimeout(()=>{Jo(e),me(this,pt,!1)},0),me(this,pt,!0))}),ae(this,Fe,void 0),ae(this,Ri,()=>{if(!F(this,Fe).assignedElements({flatten:!0}).length){F(this,mt)&&this.mediaUnsetCallback(F(this,mt));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}me(this,Vt,new MutationObserver(F(this,Ya)))}static get observedAttributes(){return[f.AUTOHIDE,f.GESTURES_DISABLED].concat(Zo).filter(e=>![n.MEDIA_RENDITION_LIST,n.MEDIA_AUDIO_TRACK_LIST,n.MEDIA_CHAPTERS_CUES,n.MEDIA_WIDTH,n.MEDIA_HEIGHT,n.MEDIA_ERROR,n.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,i,a){e.toLowerCase()==f.AUTOHIDE&&(this.autohide=a)}get media(){let e=this.querySelector(":scope > [slot=media]");return e?.nodeName=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(me(this,mt,e),e.localName.includes("-")&&await l.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;F(this,Vt).observe(this,{childList:!0,subtree:!0}),un(this,F(this,wi));const i=this.getAttribute(f.AUDIO)!=null,a=E(i?"audio player":"video player");this.setAttribute("role","region"),this.setAttribute("aria-label",a),this.handleMediaUpdated(this.media),this.setAttribute(f.USER_INACTIVE,""),bn(this,this.getBoundingClientRect().width);const r=this.querySelector(":scope > slot[slot=media]");r&&(me(this,Fe,r),F(this,Fe).addEventListener("slotchange",F(this,Ri))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(e=l.window)==null||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;cn(this,F(this,wi)),clearTimeout(F(this,Ct)),F(this,Vt).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=l.window)==null||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),F(this,Fe)&&(F(this,Fe).removeEventListener("slotchange",F(this,Ri)),me(this,Fe,null)),me(this,pt,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){me(this,mt,null)}handleEvent(e){switch(e.type){case"pointerdown":me(this,aa,e.timeStamp);break;case"pointermove":fe(this,Qa,fn).call(this,e);break;case"pointerup":fe(this,za,gn).call(this,e);break;case"mouseleave":fe(this,oi,fa).call(this);break;case"mouseup":this.removeAttribute(f.KEYBOARD_CONTROL);break;case"keyup":fe(this,Pt,li).call(this),this.setAttribute(f.KEYBOARD_CONTROL,"");break}}set autohide(e){const i=Number(e);me(this,Mt,isNaN(i)?0:i)}get autohide(){return(F(this,Mt)===void 0?2:F(this,Mt)).toString()}get breakpoints(){return W(this,f.BREAKPOINTS)}set breakpoints(e){H(this,f.BREAKPOINTS,e)}get audio(){return M(this,f.AUDIO)}set audio(e){L(this,f.AUDIO,e)}get gesturesDisabled(){return M(this,f.GESTURES_DISABLED)}set gesturesDisabled(e){L(this,f.GESTURES_DISABLED,e)}get keyboardControl(){return M(this,f.KEYBOARD_CONTROL)}set keyboardControl(e){L(this,f.KEYBOARD_CONTROL,e)}get noAutohide(){return M(this,f.NO_AUTOHIDE)}set noAutohide(e){L(this,f.NO_AUTOHIDE,e)}get autohideOverControls(){return M(this,f.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){L(this,f.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return M(this,f.USER_INACTIVE)}set userInteractive(e){L(this,f.USER_INACTIVE,e)}}Vt=new WeakMap;aa=new WeakMap;mt=new WeakMap;Ct=new WeakMap;Mt=new WeakMap;Ya=new WeakMap;pt=new WeakMap;wi=new WeakMap;Qa=new WeakSet;fn=function(t){if(t.pointerType!=="mouse"&&t.timeStamp-F(this,aa)<250)return;fe(this,ga,kr).call(this),clearTimeout(F(this,Ct));const e=this.hasAttribute(f.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(t.target)||e)&&fe(this,Pt,li).call(this)};za=new WeakSet;gn=function(t){if(t.pointerType==="touch"){const e=!this.hasAttribute(f.USER_INACTIVE);[this,this.media].includes(t.target)&&e?fe(this,oi,fa).call(this):fe(this,Pt,li).call(this)}else t.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(e?.localName))&&fe(this,Pt,li).call(this)};oi=new WeakSet;fa=function(){if(F(this,Mt)<0||this.hasAttribute(f.USER_INACTIVE))return;this.setAttribute(f.USER_INACTIVE,"");const t=new l.CustomEvent(Dt.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(t)};ga=new WeakSet;kr=function(){if(!this.hasAttribute(f.USER_INACTIVE))return;this.removeAttribute(f.USER_INACTIVE);const t=new l.CustomEvent(Dt.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(t)};Pt=new WeakSet;li=function(){fe(this,ga,kr).call(this),clearTimeout(F(this,Ct));const t=parseInt(this.autohide);t<0||me(this,Ct,setTimeout(()=>{fe(this,oi,fa).call(this)},t*1e3))};Fe=new WeakMap;Ri=new WeakMap;Ei.shadowRootOptions={mode:"open"};Ei.getTemplateHTML=zo;l.customElements.get("media-container")||l.customElements.define("media-container",Ei);var tl=Ei,An=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},z=(t,e,i)=>(An(t,e,"read from private field"),i?i.call(t):e.get(t)),$t=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},fi=(t,e,i,a)=>(An(t,e,"write to private field"),e.set(t,i),i),Et,vt,ra,et,Oe,We;class Tn{constructor(e,i,{defaultValue:a}={defaultValue:void 0}){$t(this,Oe),$t(this,Et,void 0),$t(this,vt,void 0),$t(this,ra,void 0),$t(this,et,new Set),fi(this,Et,e),fi(this,vt,i),fi(this,ra,new Set(a))}[Symbol.iterator](){return z(this,Oe,We).values()}get length(){return z(this,Oe,We).size}get value(){var e;return(e=[...z(this,Oe,We)].join(" "))!=null?e:""}set value(e){var i;e!==this.value&&(fi(this,et,new Set),this.add(...(i=e?.split(" "))!=null?i:[]))}toString(){return this.value}item(e){return[...z(this,Oe,We)][e]}values(){return z(this,Oe,We).values()}forEach(e,i){z(this,Oe,We).forEach(e,i)}add(...e){var i,a;e.forEach(r=>z(this,et).add(r)),!(this.value===""&&!((i=z(this,Et))!=null&&i.hasAttribute(`${z(this,vt)}`)))&&((a=z(this,Et))==null||a.setAttribute(`${z(this,vt)}`,`${this.value}`))}remove(...e){var i;e.forEach(a=>z(this,et).delete(a)),(i=z(this,Et))==null||i.setAttribute(`${z(this,vt)}`,`${this.value}`)}contains(e){return z(this,Oe,We).has(e)}toggle(e,i){return typeof i<"u"?i?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,i){return this.remove(e),this.add(i),e===i}}Et=new WeakMap;vt=new WeakMap;ra=new WeakMap;et=new WeakMap;Oe=new WeakSet;We=function(){return z(this,et).size?z(this,et):z(this,ra)};const il=(t="")=>t.split(/\s+/),In=(t="")=>{const[e,i,a]=t.split(":"),r=a?decodeURIComponent(a):void 0;return{kind:e==="cc"?Re.CAPTIONS:Re.SUBTITLES,language:i,label:r}},yn=(t="",e={})=>il(t).map(i=>{const a=In(i);return{...e,...a}}),Sn=t=>t?Array.isArray(t)?t.map(e=>typeof e=="string"?In(e):e):typeof t=="string"?yn(t):[t]:[],al=({kind:t,label:e,language:i}={kind:"subtitles"})=>e?`${t==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(e)}`:i,Za=(t=[])=>Array.prototype.map.call(t,al).join(" "),rl=(t,e)=>i=>i[t]===e,kn=t=>{const e=Object.entries(t).map(([i,a])=>rl(i,a));return i=>e.every(a=>a(i))},ai=(t,e=[],i=[])=>{const a=Sn(i).map(kn),r=s=>a.some(o=>o(s));Array.from(e).filter(r).forEach(s=>{s.mode=t})},ba=(t,e=()=>!0)=>{if(!t?.textTracks)return[];const i=typeof e=="function"?e:kn(e);return Array.from(t.textTracks).filter(i)},sl=t=>{var e;return!!((e=t.mediaSubtitlesShowing)!=null&&e.length)||t.hasAttribute(n.MEDIA_SUBTITLES_SHOWING)},nl=t=>{var e;const{media:i,fullscreenElement:a}=t;try{const r=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(r){const s=(e=a[r])==null?void 0:e.call(a);if(s instanceof Promise)return s.catch(()=>{})}else i?.webkitEnterFullscreen?i.webkitEnterFullscreen():i?.requestFullscreen&&i.requestFullscreen()}catch(r){console.error(r)}},Ms="exitFullscreen"in re?"exitFullscreen":"webkitExitFullscreen"in re?"webkitExitFullscreen":"webkitCancelFullScreen"in re?"webkitCancelFullScreen":void 0,ol=t=>{var e;const{documentElement:i}=t;if(Ms){const a=(e=i?.[Ms])==null?void 0:e.call(i);if(a instanceof Promise)return a.catch(()=>{})}},Gt="fullscreenElement"in re?"fullscreenElement":"webkitFullscreenElement"in re?"webkitFullscreenElement":void 0,ll=t=>{const{documentElement:e,media:i}=t,a=e?.[Gt];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===wo.FULLSCREEN?i:a},dl=t=>{var e;const{media:i,documentElement:a,fullscreenElement:r=i}=t;if(!i||!a)return!1;const s=ll(t);if(!s)return!1;if(s===r||s===i)return!0;if(s.localName.includes("-")){let o=s.shadowRoot;if(!(Gt in o))return Ut(s,r);for(;o?.[Gt];){if(o[Gt]===r)return!0;o=(e=o[Gt])==null?void 0:e.shadowRoot}}return!1},ul="fullscreenEnabled"in re?"fullscreenEnabled":"webkitFullscreenEnabled"in re?"webkitFullscreenEnabled":void 0,cl=t=>{const{documentElement:e,media:i}=t;return!!e?.[ul]||i&&"webkitSupportsFullscreen"in i};let gi;const Mr=()=>{var t,e;return gi||(gi=(e=(t=re)==null?void 0:t.createElement)==null?void 0:e.call(t,"video"),gi)},hl=async(t=Mr())=>{if(!t)return!1;const e=t.volume;t.volume=e/2+.1;const i=new AbortController,a=await Promise.race([ml(t,i.signal),pl(t,e)]);return i.abort(),a},ml=(t,e)=>new Promise(i=>{t.addEventListener("volumechange",()=>i(!0),{signal:e})}),pl=async(t,e)=>{for(let i=0;i<10;i++){if(t.volume===e)return!1;await an(10)}return t.volume!==e},El=/.*Version\/.*Safari\/.*/.test(l.navigator.userAgent),Mn=(t=Mr())=>l.matchMedia("(display-mode: standalone)").matches&&El?!1:typeof t?.requestPictureInPicture=="function",Ln=(t=Mr())=>cl({documentElement:re,media:t}),vl=Ln(),_l=Mn(),fl=!!l.WebKitPlaybackTargetAvailabilityEvent,gl=!!l.chrome,sa=t=>ba(t.media,e=>[Re.SUBTITLES,Re.CAPTIONS].includes(e.kind)).sort((e,i)=>e.kind>=i.kind?1:-1),wn=t=>ba(t.media,e=>e.mode===wt.SHOWING&&[Re.SUBTITLES,Re.CAPTIONS].includes(e.kind)),Rn=(t,e)=>{const i=sa(t),a=wn(t),r=!!a.length;if(i.length){if(e===!1||r&&e!==!0)ai(wt.DISABLED,i,a);else if(e===!0||!r&&e!==!1){let s=i[0];const{options:o}=t;if(!o?.noSubtitlesLangPref){const I=l.localStorage.getItem("media-chrome-pref-subtitles-lang"),b=I?[I,...l.navigator.languages]:l.navigator.languages,p=i.filter(h=>b.some(g=>h.language.toLowerCase().startsWith(g.split("-")[0]))).sort((h,g)=>{const _=b.findIndex(T=>h.language.toLowerCase().startsWith(T.split("-")[0])),A=b.findIndex(T=>g.language.toLowerCase().startsWith(T.split("-")[0]));return _-A});p[0]&&(s=p[0])}const{language:d,label:u,kind:y}=s;ai(wt.DISABLED,i,a),ai(wt.SHOWING,i,[{language:d,label:u,kind:y}])}}},Lr=(t,e)=>t===e?!0:t==null||e==null||typeof t!=typeof e?!1:typeof t=="number"&&Number.isNaN(t)&&Number.isNaN(e)?!0:typeof t!="object"?!1:Array.isArray(t)?bl(t,e):Object.entries(t).every(([i,a])=>i in e&&Lr(a,e[i])),bl=(t,e)=>{const i=Array.isArray(t),a=Array.isArray(e);return i!==a?!1:i||a?t.length!==e.length?!1:t.every((r,s)=>Lr(r,e[s])):!0},Al=Object.values(Ue);let na;const Tl=hl().then(t=>(na=t,na)),Il=async(...t)=>{await Promise.all(t.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof l.HTMLElement))return;const i=e.localName;if(!i.includes("-"))return;const a=l.customElements.get(i);a&&e instanceof a||(await l.customElements.whenDefined(i),l.customElements.upgrade(e))}))},yl=new l.DOMParser,Sl=t=>t&&(yl.parseFromString(t,"text/html").body.textContent||t),Kt={mediaError:{get(t,e){const{media:i}=t;if(e?.type!=="playing")return i?.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(t,e){var i;const{media:a}=t;if(e?.type!=="playing")return(i=a?.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(t,e){var i,a;const{media:r}=t;if(e?.type!=="playing")return(a=(i=r?.error)==null?void 0:i.message)!=null?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(t){var e;const{media:i}=t;return(e=i?.videoWidth)!=null?e:0},mediaEvents:["resize"]},mediaHeight:{get(t){var e;const{media:i}=t;return(e=i?.videoHeight)!=null?e:0},mediaEvents:["resize"]},mediaPaused:{get(t){var e;const{media:i}=t;return(e=i?.paused)!=null?e:!0},set(t,e){var i;const{media:a}=e;a&&(t?a.pause():(i=a.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(t,e){const{media:i}=t;return i?e?e.type==="playing":!i.paused:!1},mediaEvents:["playing","emptied"]},mediaEnded:{get(t){var e;const{media:i}=t;return(e=i?.ended)!=null?e:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(t){var e;const{media:i}=t;return(e=i?.playbackRate)!=null?e:1},set(t,e){const{media:i}=e;i&&Number.isFinite(+t)&&(i.playbackRate=+t)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(t){var e;const{media:i}=t;return(e=i?.muted)!=null?e:!1},set(t,e){const{media:i,options:{noMutedPref:a}={}}=e;if(i){i.muted=t;try{const r=l.localStorage.getItem("media-chrome-pref-muted")!==null,s=i.hasAttribute("muted");if(a){r&&l.localStorage.removeItem("media-chrome-pref-muted");return}if(s&&!r)return;l.localStorage.setItem("media-chrome-pref-muted",t?"true":"false")}catch(r){console.debug("Error setting muted pref",r)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{const{options:{noMutedPref:i}}=e,{media:a}=e;if(!(!a||a.muted||i))try{const r=l.localStorage.getItem("media-chrome-pref-muted")==="true";Kt.mediaMuted.set(r,e),t(r)}catch(r){console.debug("Error getting muted pref",r)}}]},mediaLoop:{get(t){const{media:e}=t;return e?.loop},set(t,e){const{media:i}=e;i&&(i.loop=t)},mediaEvents:["medialooprequest"]},mediaVolume:{get(t){var e;const{media:i}=t;return(e=i?.volume)!=null?e:1},set(t,e){const{media:i,options:{noVolumePref:a}={}}=e;if(i){try{t==null?l.localStorage.removeItem("media-chrome-pref-volume"):!i.hasAttribute("muted")&&!a&&l.localStorage.setItem("media-chrome-pref-volume",t.toString())}catch(r){console.debug("Error setting volume pref",r)}Number.isFinite(+t)&&(i.volume=+t)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{const{options:{noVolumePref:i}}=e;if(!i)try{const{media:a}=e;if(!a)return;const r=l.localStorage.getItem("media-chrome-pref-volume");if(r==null)return;Kt.mediaVolume.set(+r,e),t(+r)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(t){const{media:e}=t;return typeof e?.volume>"u"?"high":e.muted||e.volume===0?"off":e.volume<.5?"low":e.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(t){var e;const{media:i}=t;return(e=i?.currentTime)!=null?e:0},set(t,e){const{media:i}=e;!i||!Ir(t)||(i.currentTime=t)},mediaEvents:["timeupdate","loadedmetadata"]},mediaDuration:{get(t){const{media:e,options:{defaultDuration:i}={}}=t;return i&&(!e||!e.duration||Number.isNaN(e.duration)||!Number.isFinite(e.duration))?i:Number.isFinite(e?.duration)?e.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(t){const{media:e}=t;return e?.readyState<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(t){var e;const{media:i}=t;if(!((e=i?.seekable)!=null&&e.length))return;const a=i.seekable.start(0),r=i.seekable.end(i.seekable.length-1);if(!(!a&&!r))return[Number(a.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(t){var e;const{media:i}=t,a=(e=i?.buffered)!=null?e:[];return Array.from(a).map((r,s)=>[Number(a.start(s).toFixed(3)),Number(a.end(s).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(t){const{media:e,options:{defaultStreamType:i}={}}=t,a=[Ue.LIVE,Ue.ON_DEMAND].includes(i)?i:void 0;if(!e)return a;const{streamType:r}=e;if(Al.includes(r))return r===Ue.UNKNOWN?a:r;const s=e.duration;return s===1/0?Ue.LIVE:Number.isFinite(s)?Ue.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(t){const{media:e}=t;if(!e)return Number.NaN;const{targetLiveWindow:i}=e,a=Kt.mediaStreamType.get(t);return(i==null||Number.isNaN(i))&&a===Ue.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(t){const{media:e,options:{liveEdgeOffset:i=10}={}}=t;if(!e)return!1;if(typeof e.liveEdgeStart=="number")return Number.isNaN(e.liveEdgeStart)?!1:e.currentTime>=e.liveEdgeStart;if(!(Kt.mediaStreamType.get(t)===Ue.LIVE))return!1;const r=e.seekable;if(!r)return!0;if(!r.length)return!1;const s=r.end(r.length-1)-i;return e.currentTime>=s},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(t){return sa(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(t){return wn(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i,a;const{media:r,options:s}=e;if(!r)return;const o=d=>{var u;!s.defaultSubtitles||d&&![Re.CAPTIONS,Re.SUBTITLES].includes((u=d?.track)==null?void 0:u.kind)||Rn(e,!0)};return r.addEventListener("loadstart",o),(i=r.textTracks)==null||i.addEventListener("addtrack",o),(a=r.textTracks)==null||a.addEventListener("removetrack",o),()=>{var d,u;r.removeEventListener("loadstart",o),(d=r.textTracks)==null||d.removeEventListener("addtrack",o),(u=r.textTracks)==null||u.removeEventListener("removetrack",o)}}]},mediaChaptersCues:{get(t){var e;const{media:i}=t;if(!i)return[];const[a]=ba(i,{kind:Re.CHAPTERS});return Array.from((e=a?.cues)!=null?e:[]).map(({text:r,startTime:s,endTime:o})=>({text:Sl(r),startTime:s,endTime:o}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;if(!a)return;const r=a.querySelector('track[kind="chapters"][default][src]'),s=(i=a.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return r?.addEventListener("load",t),s?.addEventListener("load",t),()=>{r?.removeEventListener("load",t),s?.removeEventListener("load",t)}}]},mediaIsPip:{get(t){var e,i;const{media:a,documentElement:r}=t;if(!a||!r||!r.pictureInPictureElement)return!1;if(r.pictureInPictureElement===a)return!0;if(r.pictureInPictureElement instanceof HTMLMediaElement)return(e=a.localName)!=null&&e.includes("-")?Ut(a,r.pictureInPictureElement):!1;if(r.pictureInPictureElement.localName.includes("-")){let s=r.pictureInPictureElement.shadowRoot;for(;s?.pictureInPictureElement;){if(s.pictureInPictureElement===a)return!0;s=(i=s.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(t,e){const{media:i}=e;if(i)if(t){if(!re.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}const a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(r=>{if(r.code===11){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(i.readyState===0&&i.preload==="none"){const s=()=>{i.removeEventListener("loadedmetadata",o),i.preload="none"},o=()=>{i.requestPictureInPicture().catch(a),s()};i.addEventListener("loadedmetadata",o),i.preload="metadata",setTimeout(()=>{i.readyState===0&&a(),s()},1e3)}else throw r}else throw r})}else re.pictureInPictureElement&&re.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(t){var e;const{media:i}=t;return[...(e=i?.videoRenditions)!=null?e:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(t){var e,i,a;const{media:r}=t;return(a=(i=r?.videoRenditions)==null?void 0:i[(e=r.videoRenditions)==null?void 0:e.selectedIndex])==null?void 0:a.id},set(t,e){const{media:i}=e;if(!i?.videoRenditions){console.warn("MediaController: Rendition selection not supported by this media.");return}const a=t,r=Array.prototype.findIndex.call(i.videoRenditions,s=>s.id==a);i.videoRenditions.selectedIndex!=r&&(i.videoRenditions.selectedIndex=r)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(t){var e;const{media:i}=t;return[...(e=i?.audioTracks)!=null?e:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(t){var e,i;const{media:a}=t;return(i=[...(e=a?.audioTracks)!=null?e:[]].find(r=>r.enabled))==null?void 0:i.id},set(t,e){const{media:i}=e;if(!i?.audioTracks){console.warn("MediaChrome: Audio track selection not supported by this media.");return}const a=t;for(const r of i.audioTracks)r.enabled=a==r.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(t){return dl(t)},set(t,e,i){var a,r;t?(nl(e),i.detail&&!((a=e.media)!=null&&a.inert)&&((r=e.media)==null||r.focus())):ol(e)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(t){var e;const{media:i}=t;return!i?.remote||((e=i.remote)==null?void 0:e.state)==="disconnected"?!1:i.remote.state==="connected"},set(t,e){var i,a;const{media:r}=e;if(r&&!(t&&((i=r.remote)==null?void 0:i.state)!=="disconnected")&&!(!t&&((a=r.remote)==null?void 0:a.state)!=="connected")){if(typeof r.remote.prompt!="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}r.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(t,e){const{media:i}=e;if(i){if(!(i.webkitShowPlaybackTargetPicker&&l.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(t){const{media:e}=t;if(!vl||!Ln(e))return ne.UNSUPPORTED}},mediaPipUnavailable:{get(t){const{media:e}=t;if(!_l||!Mn(e))return ne.UNSUPPORTED;if(e?.disablePictureInPicture)return ne.UNAVAILABLE}},mediaVolumeUnavailable:{get(t){const{media:e}=t;if(na===!1||e?.volume==null)return ne.UNSUPPORTED},stateOwnersUpdateHandlers:[t=>{na==null&&Tl.then(e=>t(e?void 0:ne.UNSUPPORTED))}]},mediaCastUnavailable:{get(t,{availability:e="not-available"}={}){var i;const{media:a}=t;if(!gl||!((i=a?.remote)!=null&&i.state))return ne.UNSUPPORTED;if(!(e==null||e==="available"))return ne.UNAVAILABLE},stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(s=>{t({availability:s?"available":"not-available"})}).catch(s=>{s.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var s;(s=a?.remote)==null||s.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaAirplayUnavailable:{get(t,e){if(!fl)return ne.UNSUPPORTED;if(e?.availability==="not-available")return ne.UNAVAILABLE},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(s=>{t({availability:s?"available":"not-available"})}).catch(s=>{s.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var s;(s=a?.remote)==null||s.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaRenditionUnavailable:{get(t){var e;const{media:i}=t;if(!i?.videoRenditions)return ne.UNSUPPORTED;if(!((e=i.videoRenditions)!=null&&e.length))return ne.UNAVAILABLE},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(t){var e,i;const{media:a}=t;if(!a?.audioTracks)return ne.UNSUPPORTED;if(((i=(e=a.audioTracks)==null?void 0:e.length)!=null?i:0)<=1)return ne.UNAVAILABLE},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(t){const{options:{mediaLang:e}={}}=t;return e??"en"}}},kl={[m.MEDIA_PREVIEW_REQUEST](t,e,{detail:i}){var a,r,s;const{media:o}=e,d=i??void 0;let u,y;if(o&&d!=null){const[h]=ba(o,{kind:Re.METADATA,label:"thumbnails"}),g=Array.prototype.find.call((a=h?.cues)!=null?a:[],(_,A,T)=>A===0?_.endTime>d:A===T.length-1?_.startTime<=d:_.startTime<=d&&_.endTime>d);if(g){const _=/'^(?:[a-z]+:)?\/\//i.test(g.text)||(r=o?.querySelector('track[label="thumbnails"]'))==null?void 0:r.src,A=new URL(g.text,_);y=new URLSearchParams(A.hash).get("#xywh").split(",").map(S=>+S),u=A.href}}const I=t.mediaDuration.get(e);let p=(s=t.mediaChaptersCues.get(e).find((h,g,_)=>g===_.length-1&&I===h.endTime?h.startTime<=d&&h.endTime>=d:h.startTime<=d&&h.endTime>d))==null?void 0:s.text;return i!=null&&p==null&&(p=""),{mediaPreviewTime:d,mediaPreviewImage:u,mediaPreviewCoords:y,mediaPreviewChapter:p}},[m.MEDIA_PAUSE_REQUEST](t,e){t["mediaPaused"].set(!0,e)},[m.MEDIA_PLAY_REQUEST](t,e){var i,a,r,s;const o="mediaPaused",u=t.mediaStreamType.get(e)===Ue.LIVE,y=!((i=e.options)!=null&&i.noAutoSeekToLive),I=t.mediaTargetLiveWindow.get(e)>0;if(u&&y&&!I){const b=(a=t.mediaSeekable.get(e))==null?void 0:a[1];if(b){const p=(s=(r=e.options)==null?void 0:r.seekToLiveOffset)!=null?s:0,h=b-p;t.mediaCurrentTime.set(h,e)}}t[o].set(!1,e)},[m.MEDIA_PLAYBACK_RATE_REQUEST](t,e,{detail:i}){const a="mediaPlaybackRate",r=i;t[a].set(r,e)},[m.MEDIA_MUTE_REQUEST](t,e){t["mediaMuted"].set(!0,e)},[m.MEDIA_UNMUTE_REQUEST](t,e){const i="mediaMuted";t.mediaVolume.get(e)||t.mediaVolume.set(.25,e),t[i].set(!1,e)},[m.MEDIA_LOOP_REQUEST](t,e,{detail:i}){const a="mediaLoop",r=!!i;return t[a].set(r,e),{mediaLoop:r}},[m.MEDIA_VOLUME_REQUEST](t,e,{detail:i}){const a="mediaVolume",r=i;r&&t.mediaMuted.get(e)&&t.mediaMuted.set(!1,e),t[a].set(r,e)},[m.MEDIA_SEEK_REQUEST](t,e,{detail:i}){const a="mediaCurrentTime",r=i;t[a].set(r,e)},[m.MEDIA_SEEK_TO_LIVE_REQUEST](t,e){var i,a,r;const s="mediaCurrentTime",o=(i=t.mediaSeekable.get(e))==null?void 0:i[1];if(Number.isNaN(Number(o)))return;const d=(r=(a=e.options)==null?void 0:a.seekToLiveOffset)!=null?r:0,u=o-d;t[s].set(u,e)},[m.MEDIA_SHOW_SUBTITLES_REQUEST](t,e,{detail:i}){var a;const{options:r}=e,s=sa(e),o=Sn(i),d=(a=o[0])==null?void 0:a.language;d&&!r.noSubtitlesLangPref&&l.localStorage.setItem("media-chrome-pref-subtitles-lang",d),ai(wt.SHOWING,s,o)},[m.MEDIA_DISABLE_SUBTITLES_REQUEST](t,e,{detail:i}){const a=sa(e),r=i??[];ai(wt.DISABLED,a,r)},[m.MEDIA_TOGGLE_SUBTITLES_REQUEST](t,e,{detail:i}){Rn(e,i)},[m.MEDIA_RENDITION_REQUEST](t,e,{detail:i}){const a="mediaRenditionSelected",r=i;t[a].set(r,e)},[m.MEDIA_AUDIO_TRACK_REQUEST](t,e,{detail:i}){const a="mediaAudioTrackEnabled",r=i;t[a].set(r,e)},[m.MEDIA_ENTER_PIP_REQUEST](t,e){const i="mediaIsPip";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_PIP_REQUEST](t,e){t["mediaIsPip"].set(!1,e)},[m.MEDIA_ENTER_FULLSCREEN_REQUEST](t,e,i){const a="mediaIsFullscreen";t.mediaIsPip.get(e)&&t.mediaIsPip.set(!1,e),t[a].set(!0,e,i)},[m.MEDIA_EXIT_FULLSCREEN_REQUEST](t,e){t["mediaIsFullscreen"].set(!1,e)},[m.MEDIA_ENTER_CAST_REQUEST](t,e){const i="mediaIsCasting";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_CAST_REQUEST](t,e){t["mediaIsCasting"].set(!1,e)},[m.MEDIA_AIRPLAY_REQUEST](t,e){t["mediaIsAirplaying"].set(!0,e)}},Ml=({media:t,fullscreenElement:e,documentElement:i,stateMediator:a=Kt,requestMap:r=kl,options:s={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{const d=[],u={options:{...s}};let y=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0});const I=_=>{_!=null&&(Lr(_,y)||(y=Object.freeze({...y,..._}),d.forEach(A=>A(y))))},b=()=>{const _=Object.entries(a).reduce((A,[T,{get:S}])=>(A[T]=S(u),A),{});I(_)},p={};let h;const g=async(_,A)=>{var T,S,O,B,ie,J,Ce,xt,ze,zr,Zr,Xr,Jr,jr,es,ts;const po=!!h;if(h={...u,...h??{},..._},po)return;await Il(...Object.values(_));const nt=d.length>0&&A===0&&o,is=u.media!==h.media,as=((T=u.media)==null?void 0:T.textTracks)!==((S=h.media)==null?void 0:S.textTracks),rs=((O=u.media)==null?void 0:O.videoRenditions)!==((B=h.media)==null?void 0:B.videoRenditions),ss=((ie=u.media)==null?void 0:ie.audioTracks)!==((J=h.media)==null?void 0:J.audioTracks),ns=((Ce=u.media)==null?void 0:Ce.remote)!==((xt=h.media)==null?void 0:xt.remote),os=u.documentElement!==h.documentElement,ls=!!u.media&&(is||nt),ds=!!((ze=u.media)!=null&&ze.textTracks)&&(as||nt),us=!!((zr=u.media)!=null&&zr.videoRenditions)&&(rs||nt),cs=!!((Zr=u.media)!=null&&Zr.audioTracks)&&(ss||nt),hs=!!((Xr=u.media)!=null&&Xr.remote)&&(ns||nt),ms=!!u.documentElement&&(os||nt),Wa=ls||ds||us||cs||hs||ms,ot=d.length===0&&A===1&&o,ps=!!h.media&&(is||ot),Es=!!((Jr=h.media)!=null&&Jr.textTracks)&&(as||ot),vs=!!((jr=h.media)!=null&&jr.videoRenditions)&&(rs||ot),_s=!!((es=h.media)!=null&&es.audioTracks)&&(ss||ot),fs=!!((ts=h.media)!=null&&ts.remote)&&(ns||ot),gs=!!h.documentElement&&(os||ot),bs=ps||Es||vs||_s||fs||gs;if(!(Wa||bs)){Object.entries(h).forEach(([P,Nt])=>{u[P]=Nt}),b(),h=void 0;return}Object.entries(a).forEach(([P,{get:Nt,mediaEvents:Eo=[],textTracksEvents:vo=[],videoRenditionsEvents:_o=[],audioTracksEvents:fo=[],remoteEvents:go=[],rootEvents:bo=[],stateOwnersUpdateHandlers:Ao=[]}])=>{p[P]||(p[P]={});const se=x=>{const V=Nt(u,x);I({[P]:V})};let Y;Y=p[P].mediaEvents,Eo.forEach(x=>{Y&&ls&&(u.media.removeEventListener(x,Y),p[P].mediaEvents=void 0),ps&&(h.media.addEventListener(x,se),p[P].mediaEvents=se)}),Y=p[P].textTracksEvents,vo.forEach(x=>{var V,ce;Y&&ds&&((V=u.media.textTracks)==null||V.removeEventListener(x,Y),p[P].textTracksEvents=void 0),Es&&((ce=h.media.textTracks)==null||ce.addEventListener(x,se),p[P].textTracksEvents=se)}),Y=p[P].videoRenditionsEvents,_o.forEach(x=>{var V,ce;Y&&us&&((V=u.media.videoRenditions)==null||V.removeEventListener(x,Y),p[P].videoRenditionsEvents=void 0),vs&&((ce=h.media.videoRenditions)==null||ce.addEventListener(x,se),p[P].videoRenditionsEvents=se)}),Y=p[P].audioTracksEvents,fo.forEach(x=>{var V,ce;Y&&cs&&((V=u.media.audioTracks)==null||V.removeEventListener(x,Y),p[P].audioTracksEvents=void 0),_s&&((ce=h.media.audioTracks)==null||ce.addEventListener(x,se),p[P].audioTracksEvents=se)}),Y=p[P].remoteEvents,go.forEach(x=>{var V,ce;Y&&hs&&((V=u.media.remote)==null||V.removeEventListener(x,Y),p[P].remoteEvents=void 0),fs&&((ce=h.media.remote)==null||ce.addEventListener(x,se),p[P].remoteEvents=se)}),Y=p[P].rootEvents,bo.forEach(x=>{Y&&ms&&(u.documentElement.removeEventListener(x,Y),p[P].rootEvents=void 0),gs&&(h.documentElement.addEventListener(x,se),p[P].rootEvents=se)});const vi=p[P].stateOwnersUpdateHandlers;if(vi&&Wa&&(Array.isArray(vi)?vi:[vi]).forEach(V=>{typeof V=="function"&&V()}),bs){const x=Ao.map(V=>V(se,h)).filter(V=>typeof V=="function");p[P].stateOwnersUpdateHandlers=x.length===1?x[0]:x}else Wa&&(p[P].stateOwnersUpdateHandlers=void 0)}),Object.entries(h).forEach(([P,Nt])=>{u[P]=Nt}),b(),h=void 0};return g({media:t,fullscreenElement:e,documentElement:i,options:s}),{dispatch(_){const{type:A,detail:T}=_;if(r[A]&&y.mediaErrorCode==null){I(r[A](a,u,_));return}A==="mediaelementchangerequest"?g({media:T}):A==="fullscreenelementchangerequest"?g({fullscreenElement:T}):A==="documentelementchangerequest"?g({documentElement:T}):A==="optionschangerequest"&&(Object.entries(T??{}).forEach(([S,O])=>{u.options[S]=O}),b())},getState(){return y},subscribe(_){return g({},d.length+1),d.push(_),_(y),()=>{const A=d.indexOf(_);A>=0&&(g({},d.length-1),d.splice(A,1))}}}};var wr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},v=(t,e,i)=>(wr(t,e,"read from private field"),i?i.call(t):e.get(t)),le=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},pe=(t,e,i,a)=>(wr(t,e,"write to private field"),e.set(t,i),i),Ht=(t,e,i)=>(wr(t,e,"access private method"),i),xe,qt,k,we,Yt,Te,Di,Qt,Ci,Xa,tt,Pi,Ja,ja,Dn;const Cn=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],Ls=10,ws=.025,Rs=.25,Ll=.25,wl=2,c={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"};let Pn=class extends Ei{constructor(){super(),le(this,Ci),le(this,Pi),le(this,ja),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,le(this,xe,new Tn(this,c.HOTKEYS)),le(this,qt,void 0),le(this,k,void 0),le(this,we,null),le(this,Yt,void 0),le(this,Te,void 0),le(this,Di,i=>{var a;(a=v(this,k))==null||a.dispatch(i)}),le(this,Qt,void 0),le(this,tt,i=>{const{key:a,shiftKey:r}=i;if(!(r&&(a==="/"||a==="?")||Cn.includes(a))){this.removeEventListener("keyup",v(this,tt));return}this.keyboardShortcutHandler(i)}),this.associateElement(this);let e={};pe(this,Yt,i=>{Object.entries(i).forEach(([a,r])=>{if(a in e&&e[a]===r)return;this.propagateMediaState(a,r);const s=a.toLowerCase(),o=new l.CustomEvent(Lo[s],{composed:!0,detail:r});this.dispatchEvent(o)}),e=i})}static get observedAttributes(){return super.observedAttributes.concat(c.NO_HOTKEYS,c.HOTKEYS,c.DEFAULT_STREAM_TYPE,c.DEFAULT_SUBTITLES,c.DEFAULT_DURATION,c.NO_MUTED_PREF,c.NO_VOLUME_PREF,c.LANG,c.LOOP,c.LIVE_EDGE_OFFSET,c.SEEK_TO_LIVE_OFFSET,c.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return v(this,k)}set mediaStore(e){var i,a;if(v(this,k)&&((i=v(this,Te))==null||i.call(this),pe(this,Te,void 0)),pe(this,k,e),!v(this,k)&&!this.hasAttribute(c.NO_DEFAULT_STORE)){Ht(this,Ci,Xa).call(this);return}pe(this,Te,(a=v(this,k))==null?void 0:a.subscribe(v(this,Yt)))}get fullscreenElement(){var e;return(e=v(this,qt))!=null?e:this}set fullscreenElement(e){var i;this.hasAttribute(c.FULLSCREEN_ELEMENT)&&this.removeAttribute(c.FULLSCREEN_ELEMENT),pe(this,qt,e),(i=v(this,k))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return M(this,c.DEFAULT_SUBTITLES)}set defaultSubtitles(e){L(this,c.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return W(this,c.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){H(this,c.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return $(this,c.DEFAULT_DURATION)}set defaultDuration(e){Z(this,c.DEFAULT_DURATION,e)}get noHotkeys(){return M(this,c.NO_HOTKEYS)}set noHotkeys(e){L(this,c.NO_HOTKEYS,e)}get keysUsed(){return W(this,c.KEYS_USED)}set keysUsed(e){H(this,c.KEYS_USED,e)}get liveEdgeOffset(){return $(this,c.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){Z(this,c.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return M(this,c.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){L(this,c.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return M(this,c.NO_VOLUME_PREF)}set noVolumePref(e){L(this,c.NO_VOLUME_PREF,e)}get noMutedPref(){return M(this,c.NO_MUTED_PREF)}set noMutedPref(e){L(this,c.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return M(this,c.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){L(this,c.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return M(this,c.NO_DEFAULT_STORE)}set noDefaultStore(e){L(this,c.NO_DEFAULT_STORE,e)}get resolvedLang(){return No()}attributeChangedCallback(e,i,a){var r,s,o,d,u,y,I,b,p,h,g,_;if(super.attributeChangedCallback(e,i,a),e===c.NO_HOTKEYS)a!==i&&a===""?(this.hasAttribute(c.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==i&&a===null&&this.enableHotkeys();else if(e===c.HOTKEYS)v(this,xe).value=a;else if(e===c.DEFAULT_SUBTITLES&&a!==i)(r=v(this,k))==null||r.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(c.DEFAULT_SUBTITLES)}});else if(e===c.DEFAULT_STREAM_TYPE)(o=v(this,k))==null||o.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(s=this.getAttribute(c.DEFAULT_STREAM_TYPE))!=null?s:void 0}});else if(e===c.LIVE_EDGE_OFFSET&&a!==i)(d=v(this,k))==null||d.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(c.LIVE_EDGE_OFFSET)?+this.getAttribute(c.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(c.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(c.SEEK_TO_LIVE_OFFSET):this.hasAttribute(c.LIVE_EDGE_OFFSET)?+this.getAttribute(c.LIVE_EDGE_OFFSET):void 0}});else if(e===c.SEEK_TO_LIVE_OFFSET&&a!==i)(u=v(this,k))==null||u.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(c.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(c.SEEK_TO_LIVE_OFFSET):this.hasAttribute(c.LIVE_EDGE_OFFSET)?+this.getAttribute(c.LIVE_EDGE_OFFSET):void 0}});else if(e===c.NO_AUTO_SEEK_TO_LIVE)(y=v(this,k))==null||y.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(c.NO_AUTO_SEEK_TO_LIVE)}});else if(e===c.FULLSCREEN_ELEMENT){const A=a?(I=this.getRootNode())==null?void 0:I.getElementById(a):void 0;pe(this,qt,A),(b=v(this,k))==null||b.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===c.LANG&&a!==i?(Uo(a),(p=v(this,k))==null||p.dispatch({type:"optionschangerequest",detail:{mediaLang:a}})):e===c.LOOP&&a!==i?(h=v(this,k))==null||h.dispatch({type:m.MEDIA_LOOP_REQUEST,detail:a!=null}):e===c.NO_VOLUME_PREF&&a!==i?(g=v(this,k))==null||g.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(c.NO_VOLUME_PREF)}}):e===c.NO_MUTED_PREF&&a!==i&&((_=v(this,k))==null||_.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(c.NO_MUTED_PREF)}}))}connectedCallback(){var e,i,a;this.associateElement(this),!v(this,k)&&!this.hasAttribute(c.NO_DEFAULT_STORE)&&Ht(this,Ci,Xa).call(this),(e=v(this,k))==null||e.dispatch({type:"documentelementchangerequest",detail:re}),(i=v(this,k))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),v(this,k)&&!v(this,Te)&&pe(this,Te,(a=v(this,k))==null?void 0:a.subscribe(v(this,Yt))),v(this,Qt)!==void 0&&v(this,k)&&this.media&&setTimeout(()=>{var r,s,o;(s=(r=this.media)==null?void 0:r.textTracks)!=null&&s.length&&((o=v(this,k))==null||o.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:v(this,Qt)}))},0),this.hasAttribute(c.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,i,a,r,s,o;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),v(this,k)){const d=v(this,k).getState();pe(this,Qt,!!((i=d.mediaSubtitlesShowing)!=null&&i.length)),(a=v(this,k))==null||a.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),(r=v(this,k))==null||r.dispatch({type:"documentelementchangerequest",detail:void 0}),(s=v(this,k))==null||s.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}v(this,Te)&&((o=v(this,Te))==null||o.call(this),pe(this,Te,void 0)),this.unassociateElement(this),v(this,we)&&(v(this,we).remove(),pe(this,we,null))}mediaSetCallback(e){var i;super.mediaSetCallback(e),(i=v(this,k))==null||i.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var i;super.mediaUnsetCallback(e),(i=v(this,k))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,i){Ps(this.mediaStateReceivers,e,i)}associateElement(e){if(!e)return;const{associatedElementSubscriptions:i}=this;if(i.has(e))return;const a=this.registerMediaStateReceiver.bind(this),r=this.unregisterMediaStateReceiver.bind(this),s=Ul(e,a,r);Object.values(m).forEach(o=>{e.addEventListener(o,v(this,Di))}),i.set(e,s)}unassociateElement(e){if(!e)return;const{associatedElementSubscriptions:i}=this;if(!i.has(e))return;i.get(e)(),i.delete(e),Object.values(m).forEach(r=>{e.removeEventListener(r,v(this,Di))})}registerMediaStateReceiver(e){if(!e)return;const i=this.mediaStateReceivers;i.indexOf(e)>-1||(i.push(e),v(this,k)&&Object.entries(v(this,k).getState()).forEach(([r,s])=>{Ps([e],r,s)}))}unregisterMediaStateReceiver(e){const i=this.mediaStateReceivers,a=i.indexOf(e);a<0||i.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",Ht(this,Pi,Ja))}disableHotkeys(){this.removeEventListener("keydown",Ht(this,Pi,Ja)),this.removeEventListener("keyup",v(this,tt))}get hotkeys(){return v(this,xe)}set hotkeys(e){H(this,c.HOTKEYS,e)}keyboardShortcutHandler(e){var i,a,r,s,o,d,u,y,I;const b=e.target;if(((r=(a=(i=b.getAttribute(c.KEYS_USED))==null?void 0:i.split(" "))!=null?a:b?.keysUsed)!=null?r:[]).map(T=>T==="Space"?" ":T).filter(Boolean).includes(e.key))return;let h,g,_;if(!(v(this,xe).contains(`no${e.key.toLowerCase()}`)||e.key===" "&&v(this,xe).contains("nospace")||e.shiftKey&&(e.key==="/"||e.key==="?")&&v(this,xe).contains("noshift+/")))switch(e.key){case" ":case"k":h=v(this,k).getState().mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"m":h=this.mediaStore.getState().mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"f":h=this.mediaStore.getState().mediaIsFullscreen?m.MEDIA_EXIT_FULLSCREEN_REQUEST:m.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new l.CustomEvent(m.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{const T=this.hasAttribute(c.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(c.KEYBOARD_BACKWARD_SEEK_OFFSET):Ls;g=Math.max(((s=this.mediaStore.getState().mediaCurrentTime)!=null?s:0)-T,0),_=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case"ArrowRight":case"l":{const T=this.hasAttribute(c.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(c.KEYBOARD_FORWARD_SEEK_OFFSET):Ls;g=Math.max(((o=this.mediaStore.getState().mediaCurrentTime)!=null?o:0)+T,0),_=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case"ArrowUp":{const T=this.hasAttribute(c.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(c.KEYBOARD_UP_VOLUME_STEP):ws;g=Math.min(((d=this.mediaStore.getState().mediaVolume)!=null?d:1)+T,1),_=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case"ArrowDown":{const T=this.hasAttribute(c.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(c.KEYBOARD_DOWN_VOLUME_STEP):ws;g=Math.max(((u=this.mediaStore.getState().mediaVolume)!=null?u:1)-T,0),_=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case"<":{const T=(y=this.mediaStore.getState().mediaPlaybackRate)!=null?y:1;g=Math.max(T-Rs,Ll).toFixed(2),_=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case">":{const T=(I=this.mediaStore.getState().mediaPlaybackRate)!=null?I:1;g=Math.min(T+Rs,wl).toFixed(2),_=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(_);break}case"/":case"?":{e.shiftKey&&Ht(this,ja,Dn).call(this);break}case"p":{h=this.mediaStore.getState().mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST,_=new l.CustomEvent(h,{composed:!0,bubbles:!0}),this.dispatchEvent(_);break}}}};xe=new WeakMap;qt=new WeakMap;k=new WeakMap;we=new WeakMap;Yt=new WeakMap;Te=new WeakMap;Di=new WeakMap;Qt=new WeakMap;Ci=new WeakSet;Xa=function(){var t;this.mediaStore=Ml({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(c.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(c.DEFAULT_DURATION)?+this.getAttribute(c.DEFAULT_DURATION):void 0,defaultStreamType:(t=this.getAttribute(c.DEFAULT_STREAM_TYPE))!=null?t:void 0,liveEdgeOffset:this.hasAttribute(c.LIVE_EDGE_OFFSET)?+this.getAttribute(c.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(c.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(c.SEEK_TO_LIVE_OFFSET):this.hasAttribute(c.LIVE_EDGE_OFFSET)?+this.getAttribute(c.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(c.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(c.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(c.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(c.NO_SUBTITLES_LANG_PREF)}})};tt=new WeakMap;Pi=new WeakSet;Ja=function(t){var e;const{metaKey:i,altKey:a,key:r,shiftKey:s}=t,o=s&&(r==="/"||r==="?");if(o&&((e=v(this,we))!=null&&e.open)){this.removeEventListener("keyup",v(this,tt));return}if(i||a||!o&&!Cn.includes(r)){this.removeEventListener("keyup",v(this,tt));return}const d=t.target,u=d instanceof HTMLElement&&(d.tagName.toLowerCase()==="media-volume-range"||d.tagName.toLowerCase()==="media-time-range");[" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r)&&!(v(this,xe).contains(`no${r.toLowerCase()}`)||r===" "&&v(this,xe).contains("nospace"))&&!u&&t.preventDefault(),this.addEventListener("keyup",v(this,tt),{once:!0})};ja=new WeakSet;Dn=function(){v(this,we)||(pe(this,we,re.createElement("media-keyboard-shortcuts-dialog")),this.appendChild(v(this,we))),v(this,we).open=!0};const Rl=Object.values(n),Dl=Object.values(en),On=t=>{var e,i,a,r;let{observedAttributes:s}=t.constructor;!s&&((e=t.nodeName)!=null&&e.includes("-"))&&(l.customElements.upgrade(t),{observedAttributes:s}=t.constructor);const o=(r=(a=(i=t?.getAttribute)==null?void 0:i.call(t,C.MEDIA_CHROME_ATTRIBUTES))==null?void 0:a.split)==null?void 0:r.call(a,/\s+/);return Array.isArray(s||o)?(s||o).filter(d=>Rl.includes(d)):[]},Cl=t=>{var e,i;return(e=t.nodeName)!=null&&e.includes("-")&&l.customElements.get((i=t.nodeName)==null?void 0:i.toLowerCase())&&!(t instanceof l.customElements.get(t.nodeName.toLowerCase()))&&l.customElements.upgrade(t),Dl.some(a=>a in t)},er=t=>Cl(t)||!!On(t).length,Ds=t=>{var e;return(e=t?.join)==null?void 0:e.call(t,":")},Cs={[n.MEDIA_SUBTITLES_LIST]:Za,[n.MEDIA_SUBTITLES_SHOWING]:Za,[n.MEDIA_SEEKABLE]:Ds,[n.MEDIA_BUFFERED]:t=>t?.map(Ds).join(" "),[n.MEDIA_PREVIEW_COORDS]:t=>t?.join(" "),[n.MEDIA_RENDITION_LIST]:Ro,[n.MEDIA_AUDIO_TRACK_LIST]:Co},Pl=async(t,e,i)=>{var a,r;if(t.isConnected||await an(0),typeof i=="boolean"||i==null)return L(t,e,i);if(typeof i=="number")return Z(t,e,i);if(typeof i=="string")return H(t,e,i);if(Array.isArray(i)&&!i.length)return t.removeAttribute(e);const s=(r=(a=Cs[e])==null?void 0:a.call(Cs,i))!=null?r:i;return t.setAttribute(e,s)},Ol=t=>{var e;return!!((e=t.closest)!=null&&e.call(t,'*[slot="media"]'))},Je=(t,e)=>{if(Ol(t))return;const i=(r,s)=>{var o,d;er(r)&&s(r);const{children:u=[]}=r??{},y=(d=(o=r?.shadowRoot)==null?void 0:o.children)!=null?d:[];[...u,...y].forEach(b=>Je(b,s))},a=t?.nodeName.toLowerCase();if(a.includes("-")&&!er(t)){l.customElements.whenDefined(a).then(()=>{i(t,e)});return}i(t,e)},Ps=(t,e,i)=>{t.forEach(a=>{if(e in a){a[e]=i;return}const r=On(a),s=e.toLowerCase();r.includes(s)&&Pl(a,s,i)})},Ul=(t,e,i)=>{Je(t,e);const a=I=>{var b;const p=(b=I?.composedPath()[0])!=null?b:I.target;e(p)},r=I=>{var b;const p=(b=I?.composedPath()[0])!=null?b:I.target;i(p)};t.addEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,a),t.addEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,r);const s=I=>{I.forEach(b=>{const{addedNodes:p=[],removedNodes:h=[],type:g,target:_,attributeName:A}=b;g==="childList"?(Array.prototype.forEach.call(p,T=>Je(T,e)),Array.prototype.forEach.call(h,T=>Je(T,i))):g==="attributes"&&A===C.MEDIA_CHROME_ATTRIBUTES&&(er(_)?e(_):i(_))})};let o=[];const d=I=>{const b=I.target;b.name!=="media"&&(o.forEach(p=>Je(p,i)),o=[...b.assignedElements({flatten:!0})],o.forEach(p=>Je(p,e)))};t.addEventListener("slotchange",d);const u=new MutationObserver(s);return u.observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{Je(t,i),t.removeEventListener("slotchange",d),u.disconnect(),t.removeEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,a),t.removeEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,r)}};l.customElements.get("media-controller")||l.customElements.define("media-controller",Pn);var xl=Pn;const lt={PLACEMENT:"placement",BOUNDS:"bounds"};function Nl(t){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}class Aa extends l.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!En(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;const i=this.placement;if(i==="left"||i==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}const a=getComputedStyle(this),r=(e=pi(this,"#"+this.bounds))!=null?e:Fo(this);if(!r)return;const{x:s,width:o}=r.getBoundingClientRect(),{x:d,width:u}=this.getBoundingClientRect(),y=d+u,I=s+o,b=a.getPropertyValue("--media-tooltip-offset-x"),p=b?parseFloat(b.replace("px","")):0,h=a.getPropertyValue("--media-tooltip-container-margin"),g=h?parseFloat(h.replace("px","")):0,_=d-s+p-g,A=y-I+p+g;if(_<0){this.style.setProperty("--media-tooltip-offset-x",`${_}px`);return}if(A>0){this.style.setProperty("--media-tooltip-offset-x",`${A}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){const e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[lt.PLACEMENT,lt.BOUNDS]}get placement(){return W(this,lt.PLACEMENT)}set placement(e){H(this,lt.PLACEMENT,e)}get bounds(){return W(this,lt.BOUNDS)}set bounds(e){H(this,lt.BOUNDS,e)}}Aa.shadowRootOptions={mode:"open"};Aa.getTemplateHTML=Nl;l.customElements.get("media-tooltip")||l.customElements.define("media-tooltip",Aa);var tr=Aa,Rr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},G=(t,e,i)=>(Rr(t,e,"read from private field"),i?i.call(t):e.get(t)),dt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},bi=(t,e,i,a)=>(Rr(t,e,"write to private field"),e.set(t,i),i),$l=(t,e,i)=>(Rr(t,e,"access private method"),i),Ie,Lt,Ye,_t,Oi,ir,Un;const $e={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};function Hl(t,e={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${tr.shadowRootOptions.mode}">
          ${tr.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(t)}
        </slot>
      </media-tooltip>
    </slot>
  `}function Fl(t,e){return`
    <slot></slot>
  `}function Wl(){return""}class X extends l.HTMLElement{constructor(){if(super(),dt(this,ir),dt(this,Ie,void 0),this.preventClick=!1,this.tooltipEl=null,dt(this,Lt,e=>{this.preventClick||this.handleClick(e),setTimeout(G(this,Ye),0)}),dt(this,Ye,()=>{var e,i;(i=(e=this.tooltipEl)==null?void 0:e.updateXOffset)==null||i.call(e)}),dt(this,_t,e=>{const{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",G(this,_t));return}this.preventClick||this.handleClick(e)}),dt(this,Oi,e=>{const{metaKey:i,altKey:a,key:r}=e;if(i||a||!this.keysUsed.includes(r)){this.removeEventListener("keyup",G(this,_t));return}this.addEventListener("keyup",G(this,_t),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",$e.TOOLTIP_PLACEMENT,C.MEDIA_CONTROLLER,n.MEDIA_LANG]}enable(){this.addEventListener("click",G(this,Lt)),this.addEventListener("keydown",G(this,Oi)),this.tabIndex=0}disable(){this.removeEventListener("click",G(this,Lt)),this.removeEventListener("keydown",G(this,Oi)),this.removeEventListener("keyup",G(this,_t)),this.tabIndex=-1}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===C.MEDIA_CONTROLLER?(i&&((s=(r=G(this,Ie))==null?void 0:r.unassociateElement)==null||s.call(r,this),bi(this,Ie,null)),a&&this.isConnected&&(bi(this,Ie,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=G(this,Ie))==null?void 0:d.associateElement)==null||u.call(d,this))):e==="disabled"&&a!==i?a==null?this.enable():this.disable():e===$e.TOOLTIP_PLACEMENT&&this.tooltipEl&&a!==i?this.tooltipEl.placement=a:e===n.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),G(this,Ye).call(this)}connectedCallback(){var e,i,a;const{style:r}=q(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");const s=this.getAttribute(C.MEDIA_CONTROLLER);s&&(bi(this,Ie,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=G(this,Ie))==null?void 0:i.associateElement)==null||a.call(i,this)),l.customElements.whenDefined("media-tooltip").then(()=>$l(this,ir,Un).call(this))}disconnectedCallback(){var e,i;this.disable(),(i=(e=G(this,Ie))==null?void 0:e.unassociateElement)==null||i.call(e,this),bi(this,Ie,null),this.removeEventListener("mouseenter",G(this,Ye)),this.removeEventListener("focus",G(this,Ye)),this.removeEventListener("click",G(this,Lt))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return W(this,$e.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){H(this,$e.TOOLTIP_PLACEMENT,e)}get mediaController(){return W(this,C.MEDIA_CONTROLLER)}set mediaController(e){H(this,C.MEDIA_CONTROLLER,e)}get disabled(){return M(this,$e.DISABLED)}set disabled(e){L(this,$e.DISABLED,e)}get noTooltip(){return M(this,$e.NO_TOOLTIP)}set noTooltip(e){L(this,$e.NO_TOOLTIP,e)}handleClick(e){}}Ie=new WeakMap;Lt=new WeakMap;Ye=new WeakMap;_t=new WeakMap;Oi=new WeakMap;ir=new WeakSet;Un=function(){this.addEventListener("mouseenter",G(this,Ye)),this.addEventListener("focus",G(this,Ye)),this.addEventListener("click",G(this,Lt));const t=this.tooltipPlacement;t&&this.tooltipEl&&(this.tooltipEl.placement=t)};X.shadowRootOptions={mode:"open"};X.getTemplateHTML=Hl;X.getSlotTemplateHTML=Fl;X.getTooltipContentHTML=Wl;l.customElements.get("media-chrome-button")||l.customElements.define("media-chrome-button",X);var Bl=X;const Os=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`;function Vl(t){return`
    <style>
      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Os}</slot>
      <slot name="exit">${Os}</slot>
    </slot>
  `}function Gl(){return`
    <slot name="tooltip-enter">${E("start airplay")}</slot>
    <slot name="tooltip-exit">${E("stop airplay")}</slot>
  `}const Us=t=>{const e=t.mediaIsAirplaying?E("stop airplay"):E("start airplay");t.setAttribute("aria-label",e)};class Ta extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_AIRPLAYING,n.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Us(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_AIRPLAYING&&Us(this)}get mediaIsAirplaying(){return M(this,n.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){L(this,n.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return W(this,n.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){H(this,n.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){const e=new l.CustomEvent(m.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}}Ta.getSlotTemplateHTML=Vl;Ta.getTooltipContentHTML=Gl;l.customElements.get("media-airplay-button")||l.customElements.define("media-airplay-button",Ta);var Kl=Ta;const ql=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Yl=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;function Ql(t){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${ql}</slot>
      <slot name="off">${Yl}</slot>
    </slot>
  `}function zl(){return`
    <slot name="tooltip-enable">${E("Enable captions")}</slot>
    <slot name="tooltip-disable">${E("Disable captions")}</slot>
  `}const xs=t=>{t.setAttribute("aria-checked",sl(t).toString())};class Ia extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_SUBTITLES_LIST,n.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","button"),this.setAttribute("aria-label",E("closed captions")),xs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_SUBTITLES_SHOWING&&xs(this)}get mediaSubtitlesList(){return Ns(this,n.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){$s(this,n.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Ns(this,n.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){$s(this,n.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new l.CustomEvent(m.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}Ia.getSlotTemplateHTML=Ql;Ia.getTooltipContentHTML=zl;const Ns=(t,e)=>{const i=t.getAttribute(e);return i?yn(i):[]},$s=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}const a=Za(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-button")||l.customElements.define("media-captions-button",Ia);var Zl=Ia;const Xl='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>',Jl='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>';function jl(t){return`
    <style>
      :host([${n.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Xl}</slot>
      <slot name="exit">${Jl}</slot>
    </slot>
  `}function ed(){return`
    <slot name="tooltip-enter">${E("Start casting")}</slot>
    <slot name="tooltip-exit">${E("Stop casting")}</slot>
  `}const Hs=t=>{const e=t.mediaIsCasting?E("stop casting"):E("start casting");t.setAttribute("aria-label",e)};class ya extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_CASTING,n.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Hs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_CASTING&&Hs(this)}get mediaIsCasting(){return M(this,n.MEDIA_IS_CASTING)}set mediaIsCasting(e){L(this,n.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return W(this,n.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){H(this,n.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){const e=this.mediaIsCasting?m.MEDIA_EXIT_CAST_REQUEST:m.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}ya.getSlotTemplateHTML=jl;ya.getTooltipContentHTML=ed;l.customElements.get("media-cast-button")||l.customElements.define("media-cast-button",ya);var td=ya,Dr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},it=(t,e,i)=>(Dr(t,e,"read from private field"),e.get(t)),Pe=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Cr=(t,e,i,a)=>(Dr(t,e,"write to private field"),e.set(t,i),i),Ze=(t,e,i)=>(Dr(t,e,"access private method"),i),oa,di,at,Ui,ar,rr,xn,sr,Nn,nr,$n,or,Hn,lr,Fn;function id(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(t)}
  `}function ad(t){return`
    <slot id="content"></slot>
  `}const Ft={OPEN:"open",ANCHOR:"anchor"};class rt extends l.HTMLElement{constructor(){super(),Pe(this,Ui),Pe(this,rr),Pe(this,sr),Pe(this,nr),Pe(this,or),Pe(this,lr),Pe(this,oa,!1),Pe(this,di,null),Pe(this,at,null)}static get observedAttributes(){return[Ft.OPEN,Ft.ANCHOR]}get open(){return M(this,Ft.OPEN)}set open(e){L(this,Ft.OPEN,e)}handleEvent(e){switch(e.type){case"invoke":Ze(this,nr,$n).call(this,e);break;case"focusout":Ze(this,or,Hn).call(this,e);break;case"keydown":Ze(this,lr,Fn).call(this,e);break}}connectedCallback(){Ze(this,Ui,ar).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,i,a){Ze(this,Ui,ar).call(this),e===Ft.OPEN&&a!==i&&(this.open?Ze(this,rr,xn).call(this):Ze(this,sr,Nn).call(this))}focus(){Cr(this,di,pn());const e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||i)return;const a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');a?.focus()}get keysUsed(){return["Escape","Tab"]}}oa=new WeakMap;di=new WeakMap;at=new WeakMap;Ui=new WeakSet;ar=function(){if(!it(this,oa)&&(Cr(this,oa,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);const t=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(t),queueMicrotask(()=>{const{style:e}=q(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}};rr=new WeakSet;xn=function(){var t;(t=it(this,at))==null||t.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})};sr=new WeakSet;Nn=function(){var t;(t=it(this,at))==null||t.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))};nr=new WeakSet;$n=function(t){Cr(this,at,t.relatedTarget),Ut(this,t.relatedTarget)||(this.open=!this.open)};or=new WeakSet;Hn=function(t){var e;Ut(this,t.relatedTarget)||((e=it(this,di))==null||e.focus(),it(this,at)&&it(this,at)!==t.relatedTarget&&this.open&&(this.open=!1))};lr=new WeakSet;Fn=function(t){var e,i,a,r,s;const{key:o,ctrlKey:d,altKey:u,metaKey:y}=t;d||u||y||this.keysUsed.includes(o)&&(t.preventDefault(),t.stopPropagation(),o==="Tab"?(t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(r=(a=this.nextElementSibling)==null?void 0:a.focus)==null||r.call(a),this.blur()):o==="Escape"&&((s=it(this,di))==null||s.focus(),this.open=!1))};rt.shadowRootOptions={mode:"open"};rt.getTemplateHTML=id;rt.getSlotTemplateHTML=ad;l.customElements.get("media-chrome-dialog")||l.customElements.define("media-chrome-dialog",rt);var rd=rt,Pr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},N=(t,e,i)=>(Pr(t,e,"read from private field"),i?i.call(t):e.get(t)),j=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Be=(t,e,i,a)=>(Pr(t,e,"write to private field"),e.set(t,i),i),Ee=(t,e,i)=>(Pr(t,e,"access private method"),i),ye,Sa,xi,Ni,ve,la,$i,Hi,Fi,Or,Wn,Wi,dr,Bi,ur,da,Ur,cr,Bn,hr,Vn,mr,Gn,pr,Kn;function sd(t){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(t)}
    </div>
    <div id="rightgap"></div>
  `}function nd(t){return""}class st extends l.HTMLElement{constructor(){if(super(),j(this,Or),j(this,Wi),j(this,Bi),j(this,da),j(this,cr),j(this,hr),j(this,mr),j(this,pr),j(this,ye,void 0),j(this,Sa,void 0),j(this,xi,void 0),j(this,Ni,void 0),j(this,ve,{}),j(this,la,[]),j(this,$i,()=>{if(this.range.matches(":focus-visible")){const{style:e}=q(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),j(this,Hi,()=>{const{style:e}=q(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),j(this,Fi,()=>{const e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.container=this.shadowRoot.querySelector("#container"),Be(this,xi,this.shadowRoot.querySelector("#startpoint")),Be(this,Ni,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",C.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===C.MEDIA_CONTROLLER?(i&&((s=(r=N(this,ye))==null?void 0:r.unassociateElement)==null||s.call(r,this),Be(this,ye,null)),a&&this.isConnected&&(Be(this,ye,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=N(this,ye))==null?void 0:d.associateElement)==null||u.call(d,this))):(e==="disabled"||e==="aria-disabled"&&i!==a)&&(a==null?(this.range.removeAttribute(e),Ee(this,Wi,dr).call(this)):(this.range.setAttribute(e,a),Ee(this,Bi,ur).call(this)))}connectedCallback(){var e,i,a;const{style:r}=q(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),N(this,ve).pointer=q(this.shadowRoot,"#pointer"),N(this,ve).progress=q(this.shadowRoot,"#progress"),N(this,ve).thumb=q(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),N(this,ve).activeSegment=q(this.shadowRoot,"#segments-clipping rect:nth-child(0)");const s=this.getAttribute(C.MEDIA_CONTROLLER);s&&(Be(this,ye,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=N(this,ye))==null?void 0:i.associateElement)==null||a.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",N(this,$i)),this.shadowRoot.addEventListener("focusout",N(this,Hi)),Ee(this,Wi,dr).call(this),un(this.container,N(this,Fi))}disconnectedCallback(){var e,i;Ee(this,Bi,ur).call(this),(i=(e=N(this,ye))==null?void 0:e.unassociateElement)==null||i.call(e,this),Be(this,ye,null),this.shadowRoot.removeEventListener("focusin",N(this,$i)),this.shadowRoot.removeEventListener("focusout",N(this,Hi)),cn(this.container,N(this,Fi))}updatePointerBar(e){var i;(i=N(this,ve).pointer)==null||i.style.setProperty("width",`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,i;const a=this.range.valueAsNumber*100;(e=N(this,ve).progress)==null||e.style.setProperty("width",`${a}%`),(i=N(this,ve).thumb)==null||i.style.setProperty("left",`${a}%`)}updateSegments(e){const i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!e?.length),!e?.length)return;const a=[...new Set([+this.range.min,...e.flatMap(s=>[s.start,s.end]),+this.range.max])];Be(this,la,[...a]);const r=a.pop();for(const[s,o]of a.entries()){const[d,u]=[s===0,s===a.length-1],y=d?"calc(var(--segments-gap) / -1)":`${o*100}%`,b=`calc(${((u?r:a[s+1])-o)*100}%${d||u?"":" - var(--segments-gap)"})`,p=re.createElementNS("http://www.w3.org/2000/svg","rect"),h=vn(this.shadowRoot,`#segments-clipping rect:nth-child(${s+1})`);h.style.setProperty("x",y),h.style.setProperty("width",b),i.append(p)}}getPointerRatio(e){return Go(e.clientX,e.clientY,N(this,xi).getBoundingClientRect(),N(this,Ni).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":Ee(this,pr,Kn).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":Ee(this,cr,Bn).call(this,e);break;case"pointerdown":Ee(this,da,Ur).call(this,e);break;case"pointerup":Ee(this,hr,Vn).call(this);break;case"pointerleave":Ee(this,mr,Gn).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}ye=new WeakMap;Sa=new WeakMap;xi=new WeakMap;Ni=new WeakMap;ve=new WeakMap;la=new WeakMap;$i=new WeakMap;Hi=new WeakMap;Fi=new WeakMap;Or=new WeakSet;Wn=function(t){const e=N(this,ve).activeSegment;if(!e)return;const i=this.getPointerRatio(t),r=`#segments-clipping rect:nth-child(${N(this,la).findIndex((s,o,d)=>{const u=d[o+1];return u!=null&&i>=s&&i<=u})+1})`;(e.selectorText!=r||!e.style.transform)&&(e.selectorText=r,e.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))};Wi=new WeakSet;dr=function(){this.hasAttribute("disabled")||!this.isConnected||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))};Bi=new WeakSet;ur=function(){var t,e;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointerup",this),(e=l.window)==null||e.removeEventListener("pointermove",this)};da=new WeakSet;Ur=function(t){var e;Be(this,Sa,t.composedPath().includes(this.range)),(e=l.window)==null||e.addEventListener("pointerup",this,{once:!0})};cr=new WeakSet;Bn=function(t){var e;t.pointerType!=="mouse"&&Ee(this,da,Ur).call(this,t),this.addEventListener("pointerleave",this,{once:!0}),(e=l.window)==null||e.addEventListener("pointermove",this)};hr=new WeakSet;Vn=function(){var t;(t=l.window)==null||t.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")};mr=new WeakSet;Gn=function(){var t,e;this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(e=N(this,ve).activeSegment)==null||e.style.removeProperty("transform")};pr=new WeakSet;Kn=function(t){t.pointerType==="pen"&&t.buttons===0||(this.toggleAttribute("dragging",t.buttons===1||t.pointerType!=="mouse"),this.updatePointerBar(t),Ee(this,Or,Wn).call(this,t),this.dragging&&(t.pointerType!=="mouse"||!N(this,Sa))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(t),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))};st.shadowRootOptions={mode:"open"};st.getTemplateHTML=sd;st.getContainerTemplateHTML=nd;l.customElements.get("media-chrome-range")||l.customElements.define("media-chrome-range",st);var od=st,qn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ai=(t,e,i)=>(qn(t,e,"read from private field"),i?i.call(t):e.get(t)),ld=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ti=(t,e,i,a)=>(qn(t,e,"write to private field"),e.set(t,i),i),Se;function dd(t){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}let ka=class extends l.HTMLElement{constructor(){if(super(),ld(this,Se,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===C.MEDIA_CONTROLLER&&(i&&((s=(r=Ai(this,Se))==null?void 0:r.unassociateElement)==null||s.call(r,this),Ti(this,Se,null)),a&&this.isConnected&&(Ti(this,Se,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=Ai(this,Se))==null?void 0:d.associateElement)==null||u.call(d,this)))}connectedCallback(){var e,i,a;const r=this.getAttribute(C.MEDIA_CONTROLLER);r&&(Ti(this,Se,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Ai(this,Se))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Ai(this,Se))==null?void 0:e.unassociateElement)==null||i.call(e,this),Ti(this,Se,null)}};Se=new WeakMap;ka.shadowRootOptions={mode:"open"};ka.getTemplateHTML=dd;l.customElements.get("media-control-bar")||l.customElements.define("media-control-bar",ka);var ud=ka,Yn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ii=(t,e,i)=>(Yn(t,e,"read from private field"),i?i.call(t):e.get(t)),cd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},yi=(t,e,i,a)=>(Yn(t,e,"write to private field"),e.set(t,i),i),ke;function hd(t,e={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}
  `}function md(t,e){return`
    <slot></slot>
  `}class Ne extends l.HTMLElement{constructor(){if(super(),cd(this,ke,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===C.MEDIA_CONTROLLER&&(i&&((s=(r=Ii(this,ke))==null?void 0:r.unassociateElement)==null||s.call(r,this),yi(this,ke,null)),a&&this.isConnected&&(yi(this,ke,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=Ii(this,ke))==null?void 0:d.associateElement)==null||u.call(d,this)))}connectedCallback(){var e,i,a;const{style:r}=q(this.shadowRoot,":host");r.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);const s=this.getAttribute(C.MEDIA_CONTROLLER);s&&(yi(this,ke,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=Ii(this,ke))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Ii(this,ke))==null?void 0:e.unassociateElement)==null||i.call(e,this),yi(this,ke,null)}}ke=new WeakMap;Ne.shadowRootOptions={mode:"open"};Ne.getTemplateHTML=hd;Ne.getSlotTemplateHTML=md;l.customElements.get("media-text-display")||l.customElements.define("media-text-display",Ne);var pd=Ne,Qn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Fs=(t,e,i)=>(Qn(t,e,"read from private field"),i?i.call(t):e.get(t)),Ed=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},vd=(t,e,i,a)=>(Qn(t,e,"write to private field"),e.set(t,i),i),zt;function _d(t,e){return`
    <slot>${Qe(e.mediaDuration)}</slot>
  `}let xr=class extends Ne{constructor(){var e;super(),Ed(this,zt,void 0),vd(this,zt,this.shadowRoot.querySelector("slot")),Fs(this,zt).textContent=Qe((e=this.mediaDuration)!=null?e:0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_DURATION]}attributeChangedCallback(e,i,a){e===n.MEDIA_DURATION&&(Fs(this,zt).textContent=Qe(+a)),super.attributeChangedCallback(e,i,a)}get mediaDuration(){return $(this,n.MEDIA_DURATION)}set mediaDuration(e){Z(this,n.MEDIA_DURATION,e)}};zt=new WeakMap;xr.getSlotTemplateHTML=_d;l.customElements.get("media-duration-display")||l.customElements.define("media-duration-display",xr);var fd=xr;const gd={2:E("Network Error"),3:E("Decode Error"),4:E("Source Not Supported"),5:E("Encryption Error")},bd={2:E("A network error caused the media download to fail."),3:E("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:E("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:E("The media is encrypted and there are no keys to decrypt it.")},Nr=t=>{var e,i;return t.code===1?null:{title:(e=gd[t.code])!=null?e:`Error ${t.code}`,message:(i=bd[t.code])!=null?i:t.message}};var zn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ad=(t,e,i)=>(zn(t,e,"read from private field"),i?i.call(t):e.get(t)),Td=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Id=(t,e,i,a)=>(zn(t,e,"write to private field"),e.set(t,i),i),Vi;function yd(t){return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${t.mediaerrorcode}" id="content">
      ${Zn({code:+t.mediaerrorcode,message:t.mediaerrormessage})}
    </slot>
  `}function Sd(t){return t.code&&Nr(t)!==null}function Zn(t){var e;const{title:i,message:a}=(e=Nr(t))!=null?e:{};let r="";return i&&(r+=`<slot name="error-${t.code}-title"><h3>${i}</h3></slot>`),a&&(r+=`<slot name="error-${t.code}-message"><p>${a}</p></slot>`),r}const Ws=[n.MEDIA_ERROR_CODE,n.MEDIA_ERROR_MESSAGE];class Ma extends rt{constructor(){super(...arguments),Td(this,Vi,null)}static get observedAttributes(){return[...super.observedAttributes,...Ws]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,i,a){var r;if(super.attributeChangedCallback(e,i,a),!Ws.includes(e))return;const s=(r=this.mediaError)!=null?r:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=Sd(s),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(s),!this.hasAttribute("aria-label"))){const{title:o}=Nr(s);o&&this.setAttribute("aria-label",o)}}get mediaError(){return Ad(this,Vi)}set mediaError(e){Id(this,Vi,e)}get mediaErrorCode(){return $(this,"mediaerrorcode")}set mediaErrorCode(e){Z(this,"mediaerrorcode",e)}get mediaErrorMessage(){return W(this,"mediaerrormessage")}set mediaErrorMessage(e){H(this,"mediaerrormessage",e)}}Vi=new WeakMap;Ma.getSlotTemplateHTML=yd;Ma.formatErrorMessage=Zn;l.customElements.get("media-error-dialog")||l.customElements.define("media-error-dialog",Ma);var kd=Ma,Md=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},He=(t,e,i)=>(Md(t,e,"read from private field"),i?i.call(t):e.get(t)),Bs=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ft,gt;function Ld(t){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${wd()}
    </slot>
  `}function wd(){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${[{keys:["Space","k"],description:"Toggle Playback"},{keys:["m"],description:"Toggle mute"},{keys:["f"],description:"Toggle fullscreen"},{keys:["c"],description:"Toggle captions or subtitles, if available"},{keys:["p"],description:"Toggle Picture in Picture"},{keys:["←","j"],description:"Seek back 10s"},{keys:["→","l"],description:"Seek forward 10s"},{keys:["↑"],description:"Turn volume up"},{keys:["↓"],description:"Turn volume down"},{keys:["< (SHIFT+,)"],description:"Decrease playback rate"},{keys:["> (SHIFT+.)"],description:"Increase playback rate"}].map(({keys:i,description:a})=>`
      <tr>
        <td>
          <div class="key-combo">${i.map((s,o)=>o>0?`<span class="key-separator">or</span><span class="key">${s}</span>`:`<span class="key">${s}</span>`).join("")}</div>
        </td>
        <td class="description">${a}</td>
      </tr>
    `).join("")}</table>
  `}class $r extends rt{constructor(){super(...arguments),Bs(this,ft,e=>{var i;if(!this.open)return;const a=(i=this.shadowRoot)==null?void 0:i.querySelector("#content");if(!a)return;const r=e.composedPath(),s=r[0]===this||r.includes(this),o=r.includes(a);s&&!o&&(this.open=!1)}),Bs(this,gt,e=>{if(!this.open)return;const i=e.shiftKey&&(e.key==="/"||e.key==="?");(e.key==="Escape"||i)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(this.open=!1,e.preventDefault(),e.stopPropagation())})}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",He(this,ft)),document.addEventListener("keydown",He(this,gt)))}disconnectedCallback(){this.removeEventListener("click",He(this,ft)),document.removeEventListener("keydown",He(this,gt))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e==="open"&&(this.open?(this.addEventListener("click",He(this,ft)),document.addEventListener("keydown",He(this,gt))):(this.removeEventListener("click",He(this,ft)),document.removeEventListener("keydown",He(this,gt))))}}ft=new WeakMap;gt=new WeakMap;$r.getSlotTemplateHTML=Ld;l.customElements.get("media-keyboard-shortcuts-dialog")||l.customElements.define("media-keyboard-shortcuts-dialog",$r);var Rd=$r,Xn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Dd=(t,e,i)=>(Xn(t,e,"read from private field"),e.get(t)),Cd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Pd=(t,e,i,a)=>(Xn(t,e,"write to private field"),e.set(t,i),i),Gi;const Od=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,Ud=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;function xd(t){return`
    <style>
      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Od}</slot>
      <slot name="exit">${Ud}</slot>
    </slot>
  `}function Nd(){return`
    <slot name="tooltip-enter">${E("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${E("Exit fullscreen mode")}</slot>
  `}const Vs=t=>{const e=t.mediaIsFullscreen?E("exit fullscreen mode"):E("enter fullscreen mode");t.setAttribute("aria-label",e)};class La extends X{constructor(){super(...arguments),Cd(this,Gi,null)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_FULLSCREEN,n.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Vs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_FULLSCREEN&&Vs(this)}get mediaFullscreenUnavailable(){return W(this,n.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){H(this,n.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return M(this,n.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){L(this,n.MEDIA_IS_FULLSCREEN,e)}handleClick(e){Pd(this,Gi,e);const i=Dd(this,Gi)instanceof PointerEvent,a=this.mediaIsFullscreen?new l.CustomEvent(m.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new l.CustomEvent(m.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(a)}}Gi=new WeakMap;La.getSlotTemplateHTML=xd;La.getTooltipContentHTML=Nd;l.customElements.get("media-fullscreen-button")||l.customElements.define("media-fullscreen-button",La);var $d=La;const{MEDIA_TIME_IS_LIVE:Ki,MEDIA_PAUSED:ri}=n,{MEDIA_SEEK_TO_LIVE_REQUEST:Hd,MEDIA_PLAY_REQUEST:Fd}=m,Wd='<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>';function Bd(t){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${Ki}]:not([${ri}])) slot[name=indicator] > *,
      :host([${Ki}]:not([${ri}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${Ki}]:not([${ri}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${Wd}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${E("live")}</slot>
  `}const Gs=t=>{var e;const i=t.mediaPaused||!t.mediaTimeIsLive,a=E(i?"seek to live":"playing live");t.setAttribute("aria-label",a);const r=(e=t.shadowRoot)==null?void 0:e.querySelector('slot[name="text"]');r&&(r.textContent=E("live")),i?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled","true")};class Hr extends X{static get observedAttributes(){return[...super.observedAttributes,Ki,ri]}connectedCallback(){super.connectedCallback(),Gs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Gs(this)}get mediaPaused(){return M(this,n.MEDIA_PAUSED)}set mediaPaused(e){L(this,n.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return M(this,n.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){L(this,n.MEDIA_TIME_IS_LIVE,e)}handleClick(){!this.mediaPaused&&this.mediaTimeIsLive||(this.dispatchEvent(new l.CustomEvent(Hd,{composed:!0,bubbles:!0})),this.hasAttribute(ri)&&this.dispatchEvent(new l.CustomEvent(Fd,{composed:!0,bubbles:!0})))}}Hr.getSlotTemplateHTML=Bd;l.customElements.get("media-live-button")||l.customElements.define("media-live-button",Hr);var Vd=Hr,Jn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Wt=(t,e,i)=>(Jn(t,e,"read from private field"),i?i.call(t):e.get(t)),Ks=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Bt=(t,e,i,a)=>(Jn(t,e,"write to private field"),e.set(t,i),i),Me,qi;const Si={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},jn=500,Gd=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;function Kd(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${jn}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${Gd}</slot>
    <div id="status" role="status" aria-live="polite">${E("media loading")}</div>
  `}class wa extends l.HTMLElement{constructor(){if(super(),Ks(this,Me,void 0),Ks(this,qi,jn),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,n.MEDIA_PAUSED,n.MEDIA_LOADING,Si.LOADING_DELAY]}attributeChangedCallback(e,i,a){var r,s,o,d,u;e===Si.LOADING_DELAY&&i!==a?this.loadingDelay=Number(a):e===C.MEDIA_CONTROLLER&&(i&&((s=(r=Wt(this,Me))==null?void 0:r.unassociateElement)==null||s.call(r,this),Bt(this,Me,null)),a&&this.isConnected&&(Bt(this,Me,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=Wt(this,Me))==null?void 0:d.associateElement)==null||u.call(d,this)))}connectedCallback(){var e,i,a;const r=this.getAttribute(C.MEDIA_CONTROLLER);r&&(Bt(this,Me,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Wt(this,Me))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Wt(this,Me))==null?void 0:e.unassociateElement)==null||i.call(e,this),Bt(this,Me,null)}get loadingDelay(){return Wt(this,qi)}set loadingDelay(e){Bt(this,qi,e);const{style:i}=q(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return M(this,n.MEDIA_PAUSED)}set mediaPaused(e){L(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return M(this,n.MEDIA_LOADING)}set mediaLoading(e){L(this,n.MEDIA_LOADING,e)}get mediaController(){return W(this,C.MEDIA_CONTROLLER)}set mediaController(e){H(this,C.MEDIA_CONTROLLER,e)}get noAutohide(){return M(this,Si.NO_AUTOHIDE)}set noAutohide(e){L(this,Si.NO_AUTOHIDE,e)}}Me=new WeakMap;qi=new WeakMap;wa.shadowRootOptions={mode:"open"};wa.getTemplateHTML=Kd;l.customElements.get("media-loading-indicator")||l.customElements.define("media-loading-indicator",wa);var qd=wa;const Yd=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,qs=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,Qd=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;function zd(t){return`
    <style>
      :host(:not([${n.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${n.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${Yd}</slot>
      <slot name="low">${qs}</slot>
      <slot name="medium">${qs}</slot>
      <slot name="high">${Qd}</slot>
    </slot>
  `}function Zd(){return`
    <slot name="tooltip-mute">${E("Mute")}</slot>
    <slot name="tooltip-unmute">${E("Unmute")}</slot>
  `}const Ys=t=>{const e=t.mediaVolumeLevel==="off",i=E(e?"unmute":"mute");t.setAttribute("aria-label",i)};let Ra=class extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),Ys(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_VOLUME_LEVEL&&Ys(this)}get mediaVolumeLevel(){return W(this,n.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){H(this,n.MEDIA_VOLUME_LEVEL,e)}handleClick(){const e=this.mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};Ra.getSlotTemplateHTML=zd;Ra.getTooltipContentHTML=Zd;l.customElements.get("media-mute-button")||l.customElements.define("media-mute-button",Ra);var Xd=Ra;const Qs=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;function Jd(t){return`
    <style>
      :host([${n.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Qs}</slot>
      <slot name="exit">${Qs}</slot>
    </slot>
  `}function jd(){return`
    <slot name="tooltip-enter">${E("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${E("Exit picture in picture mode")}</slot>
  `}const zs=t=>{const e=t.mediaIsPip?E("exit picture in picture mode"):E("enter picture in picture mode");t.setAttribute("aria-label",e)};class Da extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_PIP,n.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),zs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_PIP&&zs(this)}get mediaPipUnavailable(){return W(this,n.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){H(this,n.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return M(this,n.MEDIA_IS_PIP)}set mediaIsPip(e){L(this,n.MEDIA_IS_PIP,e)}handleClick(){const e=this.mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}Da.getSlotTemplateHTML=Jd;Da.getTooltipContentHTML=jd;l.customElements.get("media-pip-button")||l.customElements.define("media-pip-button",Da);var eu=Da,tu=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ut=(t,e,i)=>(tu(t,e,"read from private field"),i?i.call(t):e.get(t)),iu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ve;const Va={RATES:"rates"},au=[1,1.2,1.5,1.7,2],Zt=1;function Er(t){return Math.round(t*100)/100}function ru(t){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t.mediaplaybackrate?Er(+t.mediaplaybackrate):Zt}x</slot>
  `}function su(){return E("Playback rate")}class Ca extends X{constructor(){var e;super(),iu(this,Ve,new Tn(this,Va.RATES,{defaultValue:au})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${Er((e=this.mediaPlaybackRate)!=null?e:Zt)}x`}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PLAYBACK_RATE,Va.RATES]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),e===Va.RATES&&(ut(this,Ve).value=a),e===n.MEDIA_PLAYBACK_RATE){const r=a?+a:Number.NaN,s=Er(Number.isNaN(r)?Zt:r);this.container.innerHTML=`${s}x`,this.setAttribute("aria-label",E("Playback rate {playbackRate}",{playbackRate:s}))}}get rates(){return ut(this,Ve)}set rates(e){e?Array.isArray(e)?ut(this,Ve).value=e.join(" "):typeof e=="string"&&(ut(this,Ve).value=e):ut(this,Ve).value=""}get mediaPlaybackRate(){return $(this,n.MEDIA_PLAYBACK_RATE,Zt)}set mediaPlaybackRate(e){Z(this,n.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,i;const a=Array.from(ut(this,Ve).values(),o=>+o).sort((o,d)=>o-d),r=(i=(e=a.find(o=>o>this.mediaPlaybackRate))!=null?e:a[0])!=null?i:Zt,s=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:r});this.dispatchEvent(s)}}Ve=new WeakMap;Ca.getSlotTemplateHTML=ru;Ca.getTooltipContentHTML=su;l.customElements.get("media-playback-rate-button")||l.customElements.define("media-playback-rate-button",Ca);var nu=Ca;const ou=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,lu=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;function du(t){return`
    <style>
      :host([${n.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${n.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${ou}</slot>
      <slot name="pause">${lu}</slot>
    </slot>
  `}function uu(){return`
    <slot name="tooltip-play">${E("Play")}</slot>
    <slot name="tooltip-pause">${E("Pause")}</slot>
  `}const Zs=t=>{const e=t.mediaPaused?E("play"):E("pause");t.setAttribute("aria-label",e)};let Pa=class extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),Zs(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PAUSED||e===n.MEDIA_LANG)&&Zs(this)}get mediaPaused(){return M(this,n.MEDIA_PAUSED)}set mediaPaused(e){L(this,n.MEDIA_PAUSED,e)}handleClick(){const e=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};Pa.getSlotTemplateHTML=du;Pa.getTooltipContentHTML=uu;l.customElements.get("media-play-button")||l.customElements.define("media-play-button",Pa);var cu=Pa;const be={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"};function hu(t){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `}const mu=t=>{t.style.removeProperty("background-image")},pu=(t,e)=>{t.style["background-image"]=`url('${e}')`};class Oa extends l.HTMLElement{static get observedAttributes(){return[be.PLACEHOLDER_SRC,be.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,i,a){e===be.SRC&&(a==null?this.image.removeAttribute(be.SRC):this.image.setAttribute(be.SRC,a)),e===be.PLACEHOLDER_SRC&&(a==null?mu(this.image):pu(this.image,a))}get placeholderSrc(){return W(this,be.PLACEHOLDER_SRC)}set placeholderSrc(e){H(this,be.SRC,e)}get src(){return W(this,be.SRC)}set src(e){H(this,be.SRC,e)}}Oa.shadowRootOptions={mode:"open"};Oa.getTemplateHTML=hu;l.customElements.get("media-poster-image")||l.customElements.define("media-poster-image",Oa);var Eu=Oa,eo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},vu=(t,e,i)=>(eo(t,e,"read from private field"),i?i.call(t):e.get(t)),_u=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},fu=(t,e,i,a)=>(eo(t,e,"write to private field"),e.set(t,i),i),Yi;class to extends Ne{constructor(){super(),_u(this,Yi,void 0),fu(this,Yi,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_LANG]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PREVIEW_CHAPTER||e===n.MEDIA_LANG)&&a!==i&&a!=null)if(vu(this,Yi).textContent=a,a!==""){const r=E("chapter: {chapterName}",{chapterName:a});this.setAttribute("aria-valuetext",r)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return W(this,n.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){H(this,n.MEDIA_PREVIEW_CHAPTER,e)}}Yi=new WeakMap;l.customElements.get("media-preview-chapter-display")||l.customElements.define("media-preview-chapter-display",to);var gu=to,io=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ki=(t,e,i)=>(io(t,e,"read from private field"),i?i.call(t):e.get(t)),bu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Mi=(t,e,i,a)=>(io(t,e,"write to private field"),e.set(t,i),i),Le;function Au(t){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}class Ua extends l.HTMLElement{constructor(){if(super(),bu(this,Le,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=ge(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[C.MEDIA_CONTROLLER,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,i,a;const r=this.getAttribute(C.MEDIA_CONTROLLER);r&&(Mi(this,Le,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=ki(this,Le))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=ki(this,Le))==null?void 0:e.unassociateElement)==null||i.call(e,this),Mi(this,Le,null)}attributeChangedCallback(e,i,a){var r,s,o,d,u;[n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===C.MEDIA_CONTROLLER&&(i&&((s=(r=ki(this,Le))==null?void 0:r.unassociateElement)==null||s.call(r,this),Mi(this,Le,null)),a&&this.isConnected&&(Mi(this,Le,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(u=(d=ki(this,Le))==null?void 0:d.associateElement)==null||u.call(d,this)))}get mediaPreviewImage(){return W(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){H(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){const e=this.getAttribute(n.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(n.MEDIA_PREVIEW_COORDS);return}this.setAttribute(n.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){const e=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(e&&i))return;const[a,r,s,o]=e,d=i.split("#")[0],u=getComputedStyle(this),{maxWidth:y,maxHeight:I,minWidth:b,minHeight:p}=u,h=u.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain";let g,_;if(h==="fill"){const J=parseInt(y)/s,Ce=parseInt(I)/o,xt=parseInt(b)/s,ze=parseInt(p)/o;g=J<1?J:Math.max(J,xt),_=Ce<1?Ce:Math.max(Ce,ze)}else{const J=Math.min(parseInt(y)/s,parseInt(I)/o),Ce=Math.max(parseInt(b)/s,parseInt(p)/o),ze=J<1?J:Ce>1?Ce:1;g=ze,_=ze}const{style:A}=q(this.shadowRoot,":host"),T=q(this.shadowRoot,"img").style,S=this.shadowRoot.querySelector("img"),B=Math.min(g,_)<1?"min":"max";A.setProperty(`${B}-width`,"initial","important"),A.setProperty(`${B}-height`,"initial","important"),A.width=`${s*g}px`,A.height=`${o*_}px`;const ie=()=>{T.width=`${this.imgWidth*g}px`,T.height=`${this.imgHeight*_}px`,T.display="block"};S.src!==d&&(S.onload=()=>{this.imgWidth=S.naturalWidth,this.imgHeight=S.naturalHeight,ie(),S.onload=null},S.src=d,ie()),ie(),T.transform=`translate(-${a*g}px, -${r*_}px)`}}Le=new WeakMap;Ua.shadowRootOptions={mode:"open"};Ua.getTemplateHTML=Au;l.customElements.get("media-preview-thumbnail")||l.customElements.define("media-preview-thumbnail",Ua);var vr=Ua,ao=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Xs=(t,e,i)=>(ao(t,e,"read from private field"),i?i.call(t):e.get(t)),Tu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Iu=(t,e,i,a)=>(ao(t,e,"write to private field"),e.set(t,i),i),Xt;class ro extends Ne{constructor(){super(),Tu(this,Xt,void 0),Iu(this,Xt,this.shadowRoot.querySelector("slot")),Xs(this,Xt).textContent=Qe(0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_PREVIEW_TIME&&a!=null&&(Xs(this,Xt).textContent=Qe(parseFloat(a)))}get mediaPreviewTime(){return $(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){Z(this,n.MEDIA_PREVIEW_TIME,e)}}Xt=new WeakMap;l.customElements.get("media-preview-time-display")||l.customElements.define("media-preview-time-display",ro);var yu=ro;const ct={SEEK_OFFSET:"seekoffset"},Ga=30,Su=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${t}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`;function ku(t,e){return`
    <slot name="icon">${Su(e.seekOffset)}</slot>
  `}const Mu=(t,e)=>{t.setAttribute("aria-label",E("seek back {seekOffset} seconds",{seekOffset:e}))};function Lu(){return E("Seek backward")}const wu=0;class xa extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,ct.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=$(this,ct.SEEK_OFFSET,Ga)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Mu(this,this.seekOffset),e===ct.SEEK_OFFSET&&(this.seekOffset=$(this,ct.SEEK_OFFSET,Ga))}get seekOffset(){return $(this,ct.SEEK_OFFSET,Ga)}set seekOffset(e){Z(this,ct.SEEK_OFFSET,e),this.setAttribute("aria-label",E("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),hn(mn(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return $(this,n.MEDIA_CURRENT_TIME,wu)}set mediaCurrentTime(e){Z(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){const e=Math.max(this.mediaCurrentTime-this.seekOffset,0),i=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}xa.getSlotTemplateHTML=ku;xa.getTooltipContentHTML=Lu;l.customElements.get("media-seek-backward-button")||l.customElements.define("media-seek-backward-button",xa);var Ru=xa;const ht={SEEK_OFFSET:"seekoffset"},Ka=30,Du=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${t}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`;function Cu(t,e){return`
    <slot name="icon">${Du(e.seekOffset)}</slot>
  `}const Pu=(t,e)=>{t.setAttribute("aria-label",E("seek forward {seekOffset} seconds",{seekOffset:e}))};function Ou(){return E("Seek forward")}const Uu=0;class Na extends X{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,ht.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=$(this,ht.SEEK_OFFSET,Ka)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Pu(this,this.seekOffset),e===ht.SEEK_OFFSET&&(this.seekOffset=$(this,ht.SEEK_OFFSET,Ka))}get seekOffset(){return $(this,ht.SEEK_OFFSET,Ka)}set seekOffset(e){Z(this,ht.SEEK_OFFSET,e),this.setAttribute("aria-label",E("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),hn(mn(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return $(this,n.MEDIA_CURRENT_TIME,Uu)}set mediaCurrentTime(e){Z(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){const e=this.mediaCurrentTime+this.seekOffset,i=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}Na.getSlotTemplateHTML=Cu;Na.getTooltipContentHTML=Ou;l.customElements.get("media-seek-forward-button")||l.customElements.define("media-seek-forward-button",Na);var xu=Na,Fr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},_e=(t,e,i)=>(Fr(t,e,"read from private field"),i?i.call(t):e.get(t)),Xe=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Wr=(t,e,i,a)=>(Fr(t,e,"write to private field"),e.set(t,i),i),Ke=(t,e,i)=>(Fr(t,e,"access private method"),i),bt,De,$a,Br,so,ua,Vr,Jt,Qi,zi,_r;const Ge={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},Js=[...Object.values(Ge),n.MEDIA_CURRENT_TIME,n.MEDIA_DURATION,n.MEDIA_SEEKABLE],no=["Enter"," "],Nu="&nbsp;/&nbsp;",fr=(t,{timesSep:e=Nu}={})=>{var i,a;const r=(i=t.mediaCurrentTime)!=null?i:0,[,s]=(a=t.mediaSeekable)!=null?a:[];let o=0;Number.isFinite(t.mediaDuration)?o=t.mediaDuration:Number.isFinite(s)&&(o=s);const d=t.remaining?Qe(0-(o-r)):Qe(r);return t.showDuration?`${d}${e}${Qe(o)}`:d},$u=t=>{var e;const i=t.mediaCurrentTime,[,a]=(e=t.mediaSeekable)!=null?e:[];let r=null;if(Number.isFinite(t.mediaDuration)?r=t.mediaDuration:Number.isFinite(a)&&(r=a),i==null||r===null){t.setAttribute("aria-description",E("video not loaded, unknown time."));return}const s=t.remaining?ii(0-(r-i)):ii(i);if(!t.showDuration){t.setAttribute("aria-description",s);return}const o=ii(r),d=E("{currentTime} of {totalTime}",{currentTime:s,totalTime:o});t.setAttribute("aria-description",d)};function Hu(t,e){return`
    <slot>${fr(e)}</slot>
  `}const Fu=t=>{t.setAttribute("aria-label",E("playback time"))};let Gr=class extends Ne{constructor(){super(),Xe(this,Br),Xe(this,ua),Xe(this,Jt),Xe(this,zi),Xe(this,bt,void 0),Xe(this,De,null),Xe(this,$a,e=>{const{metaKey:i,altKey:a,key:r}=e;if(i||a||!no.includes(r)){this.removeEventListener("keyup",_e(this,De));return}this.addEventListener("keyup",_e(this,De))}),Wr(this,bt,this.shadowRoot.querySelector("slot")),_e(this,bt).innerHTML=`${fr(this)}`}static get observedAttributes(){return[...super.observedAttributes,...Js,"disabled"]}connectedCallback(){const{style:e}=q(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",E("playback time")),Ke(this,Jt,Qi).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),Ke(this,ua,Vr).call(this),super.disconnectedCallback()}attributeChangedCallback(e,i,a){Fu(this),Js.includes(e)?this.update():e==="disabled"&&a!==i?a==null?Ke(this,Jt,Qi).call(this):Ke(this,zi,_r).call(this):e===Ge.NO_TOGGLE&&a!==i&&(this.noToggle?Ke(this,zi,_r).call(this):Ke(this,Jt,Qi).call(this)),super.attributeChangedCallback(e,i,a)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return M(this,Ge.REMAINING)}set remaining(e){L(this,Ge.REMAINING,e)}get showDuration(){return M(this,Ge.SHOW_DURATION)}set showDuration(e){L(this,Ge.SHOW_DURATION,e)}get noToggle(){return M(this,Ge.NO_TOGGLE)}set noToggle(e){L(this,Ge.NO_TOGGLE,e)}get mediaDuration(){return $(this,n.MEDIA_DURATION)}set mediaDuration(e){Z(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return $(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){Z(this,n.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){const e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}update(){const e=fr(this);$u(this),e!==_e(this,bt).innerHTML&&(_e(this,bt).innerHTML=e)}};bt=new WeakMap;De=new WeakMap;$a=new WeakMap;Br=new WeakSet;so=function(){_e(this,De)||(Wr(this,De,t=>{const{key:e}=t;if(!no.includes(e)){this.removeEventListener("keyup",_e(this,De));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",_e(this,$a)),this.addEventListener("click",this.toggleTimeDisplay))};ua=new WeakSet;Vr=function(){_e(this,De)&&(this.removeEventListener("keyup",_e(this,De)),this.removeEventListener("keydown",_e(this,$a)),this.removeEventListener("click",this.toggleTimeDisplay),Wr(this,De,null))};Jt=new WeakSet;Qi=function(){!this.noToggle&&!this.hasAttribute("disabled")&&(this.setAttribute("role","button"),this.enable(),Ke(this,Br,so).call(this))};zi=new WeakSet;_r=function(){this.removeAttribute("role"),this.disable(),Ke(this,ua,Vr).call(this)};Gr.getSlotTemplateHTML=Hu;l.customElements.get("media-time-display")||l.customElements.define("media-time-display",Gr);var Wu=Gr,oo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Q=(t,e,i)=>(oo(t,e,"read from private field"),e.get(t)),Ae=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},oe=(t,e,i,a)=>(oo(t,e,"write to private field"),e.set(t,i),i),Bu=(t,e,i,a)=>({set _(r){oe(t,e,r)},get _(){return Q(t,e)}}),At,Zi,Tt,jt,Xi,Ji,ji,It,je,ea;class Vu{constructor(e,i,a){Ae(this,At,void 0),Ae(this,Zi,void 0),Ae(this,Tt,void 0),Ae(this,jt,void 0),Ae(this,Xi,void 0),Ae(this,Ji,void 0),Ae(this,ji,void 0),Ae(this,It,void 0),Ae(this,je,0),Ae(this,ea,(r=performance.now())=>{oe(this,je,requestAnimationFrame(Q(this,ea))),oe(this,jt,performance.now()-Q(this,Tt));const s=1e3/this.fps;if(Q(this,jt)>s){oe(this,Tt,r-Q(this,jt)%s);const o=1e3/((r-Q(this,Zi))/++Bu(this,Xi)._),d=(r-Q(this,Ji))/1e3/this.duration;let u=Q(this,ji)+d*this.playbackRate;u-Q(this,At).valueAsNumber>0?oe(this,It,this.playbackRate/this.duration/o):(oe(this,It,.995*Q(this,It)),u=Q(this,At).valueAsNumber+Q(this,It)),this.callback(u)}}),oe(this,At,e),this.callback=i,this.fps=a}start(){Q(this,je)===0&&(oe(this,Tt,performance.now()),oe(this,Zi,Q(this,Tt)),oe(this,Xi,0),Q(this,ea).call(this))}stop(){Q(this,je)!==0&&(cancelAnimationFrame(Q(this,je)),oe(this,je,0))}update({start:e,duration:i,playbackRate:a}){const r=e-Q(this,At).valueAsNumber,s=Math.abs(i-this.duration);(r>0||r<-.03||s>=.5)&&this.callback(e),oe(this,ji,e),oe(this,Ji,performance.now()),this.duration=i,this.playbackRate=a}}At=new WeakMap;Zi=new WeakMap;Tt=new WeakMap;jt=new WeakMap;Xi=new WeakMap;Ji=new WeakMap;ji=new WeakMap;It=new WeakMap;je=new WeakMap;ea=new WeakMap;var Kr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},U=(t,e,i)=>(Kr(t,e,"read from private field"),i?i.call(t):e.get(t)),K=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},de=(t,e,i,a)=>(Kr(t,e,"write to private field"),e.set(t,i),i),ue=(t,e,i)=>(Kr(t,e,"access private method"),i),yt,qe,ca,si,ha,ta,ui,ci,St,kt,ei,gr,lo,br,ma,qr,pa,Yr,Ea,Qr,Ar,uo,hi,va,Tr,co;const Gu=t=>{const e=t.range,i=ii(+ho(t)),a=ii(+t.mediaSeekableEnd),r=i&&a?E("{currentTime} of {totalTime}",{currentTime:i,totalTime:a}):E("video not loaded, unknown time.");e.setAttribute("aria-valuetext",r)};function Ku(t){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${vr.shadowRootOptions.mode}">
            ${vr.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}const Li=(t,e=t.mediaCurrentTime)=>{const i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;if(Number.isNaN(a))return 0;const r=(e-i)/(a-i);return Math.max(0,Math.min(r,1))},ho=(t,e=t.range.valueAsNumber)=>{const i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;return Number.isNaN(a)?0:e*(a-i)+i};let Ha=class extends st{constructor(){super(),K(this,gr),K(this,ma),K(this,pa),K(this,Ea),K(this,Ar),K(this,hi),K(this,Tr),K(this,yt,null),K(this,qe,void 0),K(this,ca,void 0),K(this,si,void 0),K(this,ha,void 0),K(this,ta,void 0),K(this,ui,void 0),K(this,ci,void 0),K(this,St,void 0),K(this,kt,void 0),K(this,ei,()=>{ue(this,gr,lo).call(this)?U(this,qe).start():U(this,qe).stop()}),K(this,br,a=>{this.dragging||(Ir(a)&&(this.range.valueAsNumber=a),U(this,kt)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),de(this,ca,this.shadowRoot.querySelectorAll('[part~="box"]')),de(this,ha,this.shadowRoot.querySelector('[part~="preview-box"]')),de(this,ta,this.shadowRoot.querySelector('[part~="current-box"]'));const i=getComputedStyle(this);de(this,ui,parseInt(i.getPropertyValue("--media-box-padding-left"))),de(this,ci,parseInt(i.getPropertyValue("--media-box-padding-right"))),de(this,qe,new Vu(this.range,U(this,br),60))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_DURATION,n.MEDIA_SEEKABLE,n.MEDIA_CURRENT_TIME,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_TIME,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_BUFFERED,n.MEDIA_PLAYBACK_RATE,n.MEDIA_LOADING,n.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",E("seek")),U(this,ei).call(this),de(this,yt,this.getRootNode()),(e=U(this,yt))==null||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),U(this,qe).stop(),(e=U(this,yt))==null||e.removeEventListener("transitionstart",this),de(this,yt,null)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),i!=a&&(e===n.MEDIA_CURRENT_TIME||e===n.MEDIA_PAUSED||e===n.MEDIA_ENDED||e===n.MEDIA_LOADING||e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE?(U(this,qe).update({start:Li(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),U(this,ei).call(this),Gu(this)):e===n.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=U(this,St),this.updateBar()))}get mediaChaptersCues(){return U(this,St)}set mediaChaptersCues(e){var i;de(this,St,e),this.updateSegments((i=U(this,St))==null?void 0:i.map(a=>({start:Li(this,a.startTime),end:Li(this,a.endTime)})))}get mediaPaused(){return M(this,n.MEDIA_PAUSED)}set mediaPaused(e){L(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return M(this,n.MEDIA_LOADING)}set mediaLoading(e){L(this,n.MEDIA_LOADING,e)}get mediaDuration(){return $(this,n.MEDIA_DURATION)}set mediaDuration(e){Z(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return $(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){Z(this,n.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return $(this,n.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){Z(this,n.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){const e=this.getAttribute(n.MEDIA_BUFFERED);return e?e.split(" ").map(i=>i.split(":").map(a=>+a)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(n.MEDIA_BUFFERED);return}const i=e.map(a=>a.join(":")).join(" ");this.setAttribute(n.MEDIA_BUFFERED,i)}get mediaSeekable(){const e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;const[,i=this.mediaDuration]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaSeekableStart(){var e;const[i=0]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaPreviewImage(){return W(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){H(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return $(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){Z(this,n.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return M(this,n.MEDIA_ENDED)}set mediaEnded(e){L(this,n.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;const i=this.mediaBuffered;if(!i.length)return;let a;if(this.mediaEnded)a=1;else{const s=this.mediaCurrentTime,[,o=this.mediaSeekableStart]=(e=i.find(([d,u])=>d<=s&&s<=u))!=null?e:[];a=Li(this,o)}const{style:r}=q(this.shadowRoot,"#buffered");r.setProperty("width",`${a*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;const i=q(this.shadowRoot,"#current-rail"),a=q(this.shadowRoot,'[part~="current-box"]'),r=ue(this,ma,qr).call(this,U(this,ta)),s=ue(this,pa,Yr).call(this,r,this.range.valueAsNumber),o=ue(this,Ea,Qr).call(this,r,this.range.valueAsNumber);i.style.transform=`translateX(${s})`,i.style.setProperty("--_range-width",`${r.range.width}`),a.style.setProperty("--_box-shift",`${o}`),a.style.setProperty("--_box-width",`${r.box.width}px`),a.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":ue(this,Tr,co).call(this);break;case"pointermove":ue(this,Ar,uo).call(this,e);break;case"pointerup":U(this,kt)&&de(this,kt,!1);break;case"pointerdown":de(this,kt,!0);break;case"pointerleave":ue(this,hi,va).call(this,null);break;case"transitionstart":Ut(e.target,this)&&setTimeout(()=>U(this,ei).call(this),0);break}}};yt=new WeakMap;qe=new WeakMap;ca=new WeakMap;si=new WeakMap;ha=new WeakMap;ta=new WeakMap;ui=new WeakMap;ci=new WeakMap;St=new WeakMap;kt=new WeakMap;ei=new WeakMap;gr=new WeakSet;lo=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&En(this)};br=new WeakMap;ma=new WeakSet;qr=function(t){var e;const a=((e=this.getAttribute("bounds")?pi(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?e:this).getBoundingClientRect(),r=this.range.getBoundingClientRect(),s=t.offsetWidth,o=-(r.left-a.left-s/2),d=a.right-r.left-s/2;return{box:{width:s,min:o,max:d},bounds:a,range:r}};pa=new WeakSet;Yr=function(t,e){let i=`${e*100}%`;const{width:a,min:r,max:s}=t.box;if(!a)return i;if(Number.isNaN(r)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${r}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(s)){const d=`calc(1 / var(--_range-width) * 100 * ${s}% - var(--media-box-padding-right))`;i=`min(${i}, ${d})`}return i};Ea=new WeakSet;Qr=function(t,e){const{width:i,min:a,max:r}=t.box,s=e*t.range.width;if(s<a+U(this,ui)){const o=t.range.left-t.bounds.left-U(this,ui);return`${s-i/2+o}px`}if(s>r-U(this,ci)){const o=t.bounds.right-t.range.right-U(this,ci);return`${s+i/2-o-t.range.width}px`}return 0};Ar=new WeakSet;uo=function(t){const e=[...U(this,ca)].some(I=>t.composedPath().includes(I));if(!this.dragging&&(e||!t.composedPath().includes(this))){ue(this,hi,va).call(this,null);return}const i=this.mediaSeekableEnd;if(!i)return;const a=q(this.shadowRoot,"#preview-rail"),r=q(this.shadowRoot,'[part~="preview-box"]'),s=ue(this,ma,qr).call(this,U(this,ha));let o=(t.clientX-s.range.left)/s.range.width;o=Math.max(0,Math.min(1,o));const d=ue(this,pa,Yr).call(this,s,o),u=ue(this,Ea,Qr).call(this,s,o);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${s.range.width}`),r.style.setProperty("--_box-shift",`${u}`),r.style.setProperty("--_box-width",`${s.box.width}px`);const y=Math.round(U(this,si))-Math.round(o*i);Math.abs(y)<1&&o>.01&&o<.99||(de(this,si,o*i),ue(this,hi,va).call(this,U(this,si)))};hi=new WeakSet;va=function(t){this.dispatchEvent(new l.CustomEvent(m.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))};Tr=new WeakSet;co=function(){U(this,qe).stop();const t=ho(this);this.dispatchEvent(new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))};Ha.shadowRootOptions={mode:"open"};Ha.getContainerTemplateHTML=Ku;l.customElements.get("media-time-range")||l.customElements.define("media-time-range",Ha);var qu=Ha,Yu=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},js=(t,e,i)=>(Yu(t,e,"read from private field"),i?i.call(t):e.get(t)),Qu=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ia;const zu=1,Zu=t=>t.mediaMuted?0:t.mediaVolume,Xu=t=>`${Math.round(t*100)}%`;let mo=class extends st{constructor(){super(...arguments),Qu(this,ia,()=>{const e=this.range.value,i=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)})}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME,n.MEDIA_MUTED,n.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",E("volume")),this.range.addEventListener("input",js(this,ia))}disconnectedCallback(){this.range.removeEventListener("input",js(this,ia)),super.disconnectedCallback()}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_VOLUME||e===n.MEDIA_MUTED)&&(this.range.valueAsNumber=Zu(this),this.range.setAttribute("aria-valuetext",Xu(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return $(this,n.MEDIA_VOLUME,zu)}set mediaVolume(e){Z(this,n.MEDIA_VOLUME,e)}get mediaMuted(){return M(this,n.MEDIA_MUTED)}set mediaMuted(e){L(this,n.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return W(this,n.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){H(this,n.MEDIA_VOLUME_UNAVAILABLE,e)}};ia=new WeakMap;l.customElements.get("media-volume-range")||l.customElements.define("media-volume-range",mo);var Ju=mo;function ju(t){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${n.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `}function ec(){return E("Loop")}class Fa extends X{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.container=((e=this.shadowRoot)==null?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=E("Loop"))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return M(this,n.MEDIA_LOOP)}set mediaLoop(e){L(this,n.MEDIA_LOOP,e)}handleClick(){const e=!this.mediaLoop,i=new l.CustomEvent(m.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}Fa.getSlotTemplateHTML=ju;Fa.getTooltipContentHTML=ec;l.customElements.get("media-loop-button")||l.customElements.define("media-loop-button",Fa);var tc=Fa;function D(t){if(typeof t=="boolean")return t?"":void 0;if(typeof t=="function")return;const e=i=>typeof i=="string"||typeof i=="number"||typeof i=="boolean";if(Array.isArray(t)&&t.every(e))return t.join(" ");if(!(typeof t=="object"&&t!==null))return t}R({tagName:"media-gesture-receiver",elementClass:qa,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-container",elementClass:tl,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const ic=R({tagName:"media-controller",elementClass:xl,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-tooltip",elementClass:tr,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-chrome-button",elementClass:Bl,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-airplay-button",elementClass:Kl,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-captions-button",elementClass:Zl,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-cast-button",elementClass:td,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-chrome-dialog",elementClass:rd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-chrome-range",elementClass:od,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const ac=R({tagName:"media-control-bar",elementClass:ud,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-text-display",elementClass:pd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const rc=R({tagName:"media-duration-display",elementClass:fd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-error-dialog",elementClass:kd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-keyboard-shortcuts-dialog",elementClass:Rd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-fullscreen-button",elementClass:$d,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-live-button",elementClass:Vd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-loading-indicator",elementClass:qd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const sc=R({tagName:"media-mute-button",elementClass:Xd,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-pip-button",elementClass:eu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-playback-rate-button",elementClass:nu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const nc=R({tagName:"media-play-button",elementClass:cu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-poster-image",elementClass:Eu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-preview-chapter-display",elementClass:gu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-preview-thumbnail",elementClass:vr,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-preview-time-display",elementClass:yu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-seek-backward-button",elementClass:Ru,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-seek-forward-button",elementClass:xu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const oc=R({tagName:"media-time-display",elementClass:Wu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}}),lc=R({tagName:"media-time-range",elementClass:qu,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}}),dc=R({tagName:"media-volume-range",elementClass:Ju,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});R({tagName:"media-loop-button",elementClass:tc,react:w,toAttributeValue:D,defaultProps:{suppressHydrationWarning:!0}});const kc=({children:t,style:e,...i})=>te.jsx(ic,{audio:!0,"data-slot":"audio-player",style:{"--media-background-color":"transparent","--media-button-icon-height":"1rem","--media-button-icon-width":"1rem","--media-control-background":"transparent","--media-control-hover-background":"var(--color-accent)","--media-control-padding":"0","--media-font":"var(--font-sans)","--media-font-size":"0.75rem","--media-icon-color":"var(--color-foreground)","--media-preview-time-background":"var(--color-background)","--media-preview-time-border-radius":"var(--radius-md)","--media-preview-time-text-shadow":"none","--media-primary-color":"var(--color-primary)","--media-range-bar-color":"var(--color-primary)","--media-range-track-background":"var(--color-border)","--media-secondary-color":"var(--color-muted-foreground)","--media-text-color":"var(--color-foreground)","--media-tooltip-arrow-display":"none","--media-tooltip-background":"var(--color-background)","--media-tooltip-border-radius":"var(--radius-md)",...e},...i,children:t}),Mc=({...t})=>te.jsx("audio",{"data-slot":"audio-player-element",slot:"media",src:"src"in t?t.src:`data:${t.data.mediaType};base64,${t.data.base64}`,...t}),Lc=({children:t,...e})=>te.jsx(ac,{"data-slot":"audio-player-control-bar",...e,children:te.jsx(Io,{orientation:"horizontal",children:t})}),wc=({className:t,...e})=>te.jsx(To,{asChild:!0,size:"icon-sm",variant:"outline",children:te.jsx(nc,{className:Ot("bg-transparent",t),"data-slot":"audio-player-play-button",...e})}),Rc=({className:t,...e})=>te.jsx(mi,{asChild:!0,className:"bg-transparent",children:te.jsx(oc,{className:Ot("tabular-nums",t),"data-slot":"audio-player-time-display",...e})}),Dc=({className:t,...e})=>te.jsx(mi,{asChild:!0,className:"bg-transparent",children:te.jsx(lc,{className:Ot("",t),"data-slot":"audio-player-time-range",...e})}),Cc=({className:t,...e})=>te.jsx(mi,{asChild:!0,className:"bg-transparent",children:te.jsx(rc,{className:Ot("tabular-nums",t),"data-slot":"audio-player-duration-display",...e})}),Pc=({className:t,...e})=>te.jsx(mi,{asChild:!0,className:"bg-transparent",children:te.jsx(sc,{className:Ot("",t),"data-slot":"audio-player-mute-button",...e})}),Oc=({className:t,...e})=>te.jsx(mi,{asChild:!0,className:"bg-transparent",children:te.jsx(dc,{className:Ot("",t),"data-slot":"audio-player-volume-range",...e})});export{kc as A,Mc as a,Lc as b,wc as c,Rc as d,Dc as e,Cc as f,Pc as g,Oc as h};
