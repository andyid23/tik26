/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const U=globalThis,ae=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,de=Symbol(),xe=new WeakMap;let ke=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==de)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(ae&&e===void 0){const a=t!==void 0&&t.length===1;a&&(e=xe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&xe.set(t,e))}return e}toString(){return this.cssText}};const u=o=>new ke(typeof o=="string"?o:o+"",void 0,de),h=(o,...e)=>{const t=o.length===1?o[0]:e.reduce((a,d,l)=>a+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(d)+o[l+1],o[0]);return new ke(t,o,de)},ut=(o,e)=>{if(ae)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const a=document.createElement("style"),d=U.litNonce;d!==void 0&&a.setAttribute("nonce",d),a.textContent=t.cssText,o.appendChild(a)}},we=ae?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(const a of e.cssRules)t+=a.cssText;return u(t)})(o):o;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:gt,defineProperty:bt,getOwnPropertyDescriptor:vt,getOwnPropertyNames:yt,getOwnPropertySymbols:xt,getPrototypeOf:kt}=Object,j=globalThis,Se=j.trustedTypes,wt=Se?Se.emptyScript:"",St=j.reactiveElementPolyfillSupport,O=(o,e)=>o,oe={toAttribute(o,e){switch(e){case Boolean:o=o?wt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Ae=(o,e)=>!gt(o,e),Te={attribute:!0,type:String,converter:oe,reflect:!1,useDefault:!1,hasChanged:Ae};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;let z=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Te){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const a=Symbol(),d=this.getPropertyDescriptor(e,a,t);d!==void 0&&bt(this.prototype,e,d)}}static getPropertyDescriptor(e,t,a){const{get:d,set:l}=vt(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:d,set(r){const s=d?.call(this);l?.call(this,r),this.requestUpdate(e,s,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Te}static _$Ei(){if(this.hasOwnProperty(O("elementProperties")))return;const e=kt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(O("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(O("properties"))){const t=this.properties,a=[...yt(t),...xt(t)];for(const d of a)this.createProperty(d,t[d])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[a,d]of t)this.elementProperties.set(a,d)}this._$Eh=new Map;for(const[t,a]of this.elementProperties){const d=this._$Eu(t,a);d!==void 0&&this._$Eh.set(d,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const a=new Set(e.flat(1/0).reverse());for(const d of a)t.unshift(we(d))}else e!==void 0&&t.push(we(e));return t}static _$Eu(e,t){const a=t.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ut(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$ET(e,t){const a=this.constructor.elementProperties.get(e),d=this.constructor._$Eu(e,a);if(d!==void 0&&a.reflect===!0){const l=(a.converter?.toAttribute!==void 0?a.converter:oe).toAttribute(t,a.type);this._$Em=e,l==null?this.removeAttribute(d):this.setAttribute(d,l),this._$Em=null}}_$AK(e,t){const a=this.constructor,d=a._$Eh.get(e);if(d!==void 0&&this._$Em!==d){const l=a.getPropertyOptions(d),r=typeof l.converter=="function"?{fromAttribute:l.converter}:l.converter?.fromAttribute!==void 0?l.converter:oe;this._$Em=d;const s=r.fromAttribute(t,l.type);this[d]=s??this._$Ej?.get(d)??s,this._$Em=null}}requestUpdate(e,t,a,d=!1,l){if(e!==void 0){const r=this.constructor;if(d===!1&&(l=this[e]),a??=r.getPropertyOptions(e),!((a.hasChanged??Ae)(l,t)||a.useDefault&&a.reflect&&l===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,a))))return;this.C(e,t,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:a,reflect:d,wrapped:l},r){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),l!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(t=void 0),this._$AL.set(e,t)),d===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[d,l]of this._$Ep)this[d]=l;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[d,l]of a){const{wrapped:r}=l,s=this[d];r!==!0||this._$AL.has(d)||s===void 0||this.C(d,void 0,l,s)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(t)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};z.elementStyles=[],z.shadowRootOptions={mode:"open"},z[O("elementProperties")]=new Map,z[O("finalized")]=new Map,St?.({ReactiveElement:z}),(j.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const le=globalThis,Ce=o=>o,X=le.trustedTypes,_e=X?X.createPolicy("lit-html",{createHTML:o=>o}):void 0,De="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,ze="?"+S,At=`<${ze}>`,A=document,R=()=>A.createComment(""),I=o=>o===null||typeof o!="object"&&typeof o!="function",re=Array.isArray,Tt=o=>re(o)||typeof o?.[Symbol.iterator]=="function",ie=`[ 	
\f\r]`,H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Le=/-->/g,Ee=/>/g,T=RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$e=/'/g,Me=/"/g,Oe=/^(?:script|style|textarea|title)$/i,Ct=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),m=Ct(1),L=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Re=new WeakMap,C=A.createTreeWalker(A,129);function Ie(o,e){if(!re(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return _e!==void 0?_e.createHTML(e):e}const _t=(o,e)=>{const t=o.length-1,a=[];let d,l=e===2?"<svg>":e===3?"<math>":"",r=H;for(let s=0;s<t;s++){const i=o[s];let n,p,c=-1,f=0;for(;f<i.length&&(r.lastIndex=f,p=r.exec(i),p!==null);)f=r.lastIndex,r===H?p[1]==="!--"?r=Le:p[1]!==void 0?r=Ee:p[2]!==void 0?(Oe.test(p[2])&&(d=RegExp("</"+p[2],"g")),r=T):p[3]!==void 0&&(r=T):r===T?p[0]===">"?(r=d??H,c=-1):p[1]===void 0?c=-2:(c=r.lastIndex-p[2].length,n=p[1],r=p[3]===void 0?T:p[3]==='"'?Me:$e):r===Me||r===$e?r=T:r===Le||r===Ee?r=H:(r=T,d=void 0);const g=r===T&&o[s+1].startsWith("/>")?" ":"";l+=r===H?i+At:c>=0?(a.push(n),i.slice(0,c)+De+i.slice(c)+S+g):i+S+(c===-2?s:g)}return[Ie(o,l+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]};class F{constructor({strings:e,_$litType$:t},a){let d;this.parts=[];let l=0,r=0;const s=e.length-1,i=this.parts,[n,p]=_t(e,t);if(this.el=F.createElement(n,a),C.currentNode=this.el.content,t===2||t===3){const c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(d=C.nextNode())!==null&&i.length<s;){if(d.nodeType===1){if(d.hasAttributes())for(const c of d.getAttributeNames())if(c.endsWith(De)){const f=p[r++],g=d.getAttribute(c).split(S),v=/([.?@])?(.*)/.exec(f);i.push({type:1,index:l,name:v[2],strings:g,ctor:v[1]==="."?zt:v[1]==="?"?Lt:v[1]==="@"?Et:W}),d.removeAttribute(c)}else c.startsWith(S)&&(i.push({type:6,index:l}),d.removeAttribute(c));if(Oe.test(d.tagName)){const c=d.textContent.split(S),f=c.length-1;if(f>0){d.textContent=X?X.emptyScript:"";for(let g=0;g<f;g++)d.append(c[g],R()),C.nextNode(),i.push({type:2,index:++l});d.append(c[f],R())}}}else if(d.nodeType===8)if(d.data===ze)i.push({type:2,index:l});else{let c=-1;for(;(c=d.data.indexOf(S,c+1))!==-1;)i.push({type:7,index:l}),c+=S.length-1}l++}}static createElement(e,t){const a=A.createElement("template");return a.innerHTML=e,a}}function E(o,e,t=o,a){if(e===L)return e;let d=a!==void 0?t._$Co?.[a]:t._$Cl;const l=I(e)?void 0:e._$litDirective$;return d?.constructor!==l&&(d?._$AO?.(!1),l===void 0?d=void 0:(d=new l(o),d._$AT(o,t,a)),a!==void 0?(t._$Co??=[])[a]=d:t._$Cl=d),d!==void 0&&(e=E(o,d._$AS(o,e.values),d,a)),e}class Dt{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:a}=this._$AD,d=(e?.creationScope??A).importNode(t,!0);C.currentNode=d;let l=C.nextNode(),r=0,s=0,i=a[0];for(;i!==void 0;){if(r===i.index){let n;i.type===2?n=new B(l,l.nextSibling,this,e):i.type===1?n=new i.ctor(l,i.name,i.strings,this,e):i.type===6&&(n=new $t(l,this,e)),this._$AV.push(n),i=a[++s]}r!==i?.index&&(l=C.nextNode(),r++)}return C.currentNode=A,d}p(e){let t=0;for(const a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}}class B{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,a,d){this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=d,this._$Cv=d?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=E(this,e,t),I(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==L&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Tt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==b&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(A.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:a}=e,d=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=F.createElement(Ie(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===d)this._$AH.p(t);else{const l=new Dt(d,this),r=l.u(this.options);l.p(t),this.T(r),this._$AH=l}}_$AC(e){let t=Re.get(e.strings);return t===void 0&&Re.set(e.strings,t=new F(e)),t}k(e){re(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let a,d=0;for(const l of e)d===t.length?t.push(a=new B(this.O(R()),this.O(R()),this,this.options)):a=t[d],a._$AI(l),d++;d<t.length&&(this._$AR(a&&a._$AB.nextSibling,d),t.length=d)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const a=Ce(e).nextSibling;Ce(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class W{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,d,l){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=d,this.options=l,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=b}_$AI(e,t=this,a,d){const l=this.strings;let r=!1;if(l===void 0)e=E(this,e,t,0),r=!I(e)||e!==this._$AH&&e!==L,r&&(this._$AH=e);else{const s=e;let i,n;for(e=l[0],i=0;i<l.length-1;i++)n=E(this,s[a+i],t,i),n===L&&(n=this._$AH[i]),r||=!I(n)||n!==this._$AH[i],n===b?e=b:e!==b&&(e+=(n??"")+l[i+1]),this._$AH[i]=n}r&&!d&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class zt extends W{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}}class Lt extends W{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==b)}}class Et extends W{constructor(e,t,a,d,l){super(e,t,a,d,l),this.type=5}_$AI(e,t=this){if((e=E(this,e,t,0)??b)===L)return;const a=this._$AH,d=e===b&&a!==b||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,l=e!==b&&(a===b||d);d&&this.element.removeEventListener(this.name,this,a),l&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class $t{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){E(this,e)}}const Mt=le.litHtmlPolyfillSupport;Mt?.(F,B),(le.litHtmlVersions??=[]).push("3.3.3");const Ot=(o,e,t)=>{const a=t?.renderBefore??e;let d=a._$litPart$;if(d===void 0){const l=t?.renderBefore??null;a._$litPart$=d=new B(e.insertBefore(R(),l),l,void 0,t??{})}return d._$AI(o),d};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const se=globalThis;class y extends z{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ot(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}}y._$litElement$=!0,y.finalized=!0,se.litElementHydrateSupport?.({LitElement:y});const Rt=se.litElementPolyfillSupport;Rt?.({LitElement:y}),(se.litElementVersions??=[]).push("4.2.2");/**
 * Copyright 2018 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *
 * `simple-colors-shared-styles`
 * @element simple-colors-shared-styles
 * a shared set of styles for `simple-colors`
 */globalThis.SimpleColorsSharedStyles=globalThis.SimpleColorsSharedStyles||{},globalThis.SimpleColorsSharedStyles.instance=globalThis.SimpleColorsSharedStyles.instance||null;class P extends y{static get styles(){return[h`
        html {
          --simple-colors-default-theme-accent-1: #ffffff;
          --simple-colors-default-theme-accent-2: #eeeeee;
          --simple-colors-default-theme-accent-3: #dddddd;
          --simple-colors-default-theme-accent-4: #cccccc;
          --simple-colors-default-theme-accent-5: #bbbbbb;
          --simple-colors-default-theme-accent-6: #999999;
          --simple-colors-default-theme-accent-7: #666666;
          --simple-colors-default-theme-accent-8: #444444;
          --simple-colors-default-theme-accent-9: #333333;
          --simple-colors-default-theme-accent-10: #222222;
          --simple-colors-default-theme-accent-11: #111111;
          --simple-colors-default-theme-accent-12: #000000;

          --simple-colors-default-theme-grey-1: #ffffff;
          --simple-colors-default-theme-grey-2: #eeeeee;
          --simple-colors-default-theme-grey-3: #dddddd;
          --simple-colors-default-theme-grey-4: #cccccc;
          --simple-colors-default-theme-grey-5: #bbbbbb;
          --simple-colors-default-theme-grey-6: #999999;
          --simple-colors-default-theme-grey-7: #666666;
          --simple-colors-default-theme-grey-8: #444444;
          --simple-colors-default-theme-grey-9: #333333;
          --simple-colors-default-theme-grey-10: #222222;
          --simple-colors-default-theme-grey-11: #111111;
          --simple-colors-default-theme-grey-12: #000000;

          --simple-colors-default-theme-red-1: #ffdddd;
          --simple-colors-default-theme-red-2: #ffaeae;
          --simple-colors-default-theme-red-3: #ff8f8f;
          --simple-colors-default-theme-red-4: #ff7474;
          --simple-colors-default-theme-red-5: #fd5151;
          --simple-colors-default-theme-red-6: #ff2222;
          --simple-colors-default-theme-red-7: #ee0000;
          --simple-colors-default-theme-red-8: #ac0000;
          --simple-colors-default-theme-red-9: #850000;
          --simple-colors-default-theme-red-10: #670000;
          --simple-colors-default-theme-red-11: #520000;
          --simple-colors-default-theme-red-12: #3f0000;

          --simple-colors-default-theme-pink-1: #ffe6f1;
          --simple-colors-default-theme-pink-2: #ffa5cf;
          --simple-colors-default-theme-pink-3: #ff87c0;
          --simple-colors-default-theme-pink-4: #ff73b5;
          --simple-colors-default-theme-pink-5: #fd60aa;
          --simple-colors-default-theme-pink-6: #ff3996;
          --simple-colors-default-theme-pink-7: #da004e;
          --simple-colors-default-theme-pink-8: #b80042;
          --simple-colors-default-theme-pink-9: #980036;
          --simple-colors-default-theme-pink-10: #78002b;
          --simple-colors-default-theme-pink-11: #5a0020;
          --simple-colors-default-theme-pink-12: #440019;

          --simple-colors-default-theme-purple-1: #fce6ff;
          --simple-colors-default-theme-purple-2: #f4affd;
          --simple-colors-default-theme-purple-3: #f394ff;
          --simple-colors-default-theme-purple-4: #f07cff;
          --simple-colors-default-theme-purple-5: #ed61ff;
          --simple-colors-default-theme-purple-6: #e200ff;
          --simple-colors-default-theme-purple-7: #a500ba;
          --simple-colors-default-theme-purple-8: #8a009b;
          --simple-colors-default-theme-purple-9: #6c0079;
          --simple-colors-default-theme-purple-10: #490052;
          --simple-colors-default-theme-purple-11: #33003a;
          --simple-colors-default-theme-purple-12: #200025;

          --simple-colors-default-theme-deep-purple-1: #f3e4ff;
          --simple-colors-default-theme-deep-purple-2: #ddacff;
          --simple-colors-default-theme-deep-purple-3: #c97eff;
          --simple-colors-default-theme-deep-purple-4: #bb63f9;
          --simple-colors-default-theme-deep-purple-5: #b44aff;
          --simple-colors-default-theme-deep-purple-6: #a931ff;
          --simple-colors-default-theme-deep-purple-7: #7e00d8;
          --simple-colors-default-theme-deep-purple-8: #5d009f;
          --simple-colors-default-theme-deep-purple-9: #4c0081;
          --simple-colors-default-theme-deep-purple-10: #3a0063;
          --simple-colors-default-theme-deep-purple-11: #2a0049;
          --simple-colors-default-theme-deep-purple-12: #1d0033;

          --simple-colors-default-theme-indigo-1: #e5ddff;
          --simple-colors-default-theme-indigo-2: #c3b2ff;
          --simple-colors-default-theme-indigo-3: #af97ff;
          --simple-colors-default-theme-indigo-4: #9e82ff;
          --simple-colors-default-theme-indigo-5: #9373ff;
          --simple-colors-default-theme-indigo-6: #835fff;
          --simple-colors-default-theme-indigo-7: #3a00ff;
          --simple-colors-default-theme-indigo-8: #2801b0;
          --simple-colors-default-theme-indigo-9: #20008c;
          --simple-colors-default-theme-indigo-10: #160063;
          --simple-colors-default-theme-indigo-11: #100049;
          --simple-colors-default-theme-indigo-12: #0a0030;

          --simple-colors-default-theme-blue-1: #e2ecff;
          --simple-colors-default-theme-blue-2: #acc9ff;
          --simple-colors-default-theme-blue-3: #95baff;
          --simple-colors-default-theme-blue-4: #74a5ff;
          --simple-colors-default-theme-blue-5: #5892fd;
          --simple-colors-default-theme-blue-6: #4083ff;
          --simple-colors-default-theme-blue-7: #0059ff;
          --simple-colors-default-theme-blue-8: #0041bb;
          --simple-colors-default-theme-blue-9: #003494;
          --simple-colors-default-theme-blue-10: #002569;
          --simple-colors-default-theme-blue-11: #001947;
          --simple-colors-default-theme-blue-12: #001333;

          --simple-colors-default-theme-light-blue-1: #cde8ff;
          --simple-colors-default-theme-light-blue-2: #a1d1ff;
          --simple-colors-default-theme-light-blue-3: #92c9ff;
          --simple-colors-default-theme-light-blue-4: #65b3ff;
          --simple-colors-default-theme-light-blue-5: #58adff;
          --simple-colors-default-theme-light-blue-6: #41a1ff;
          --simple-colors-default-theme-light-blue-7: #007ffc;
          --simple-colors-default-theme-light-blue-8: #0066ca;
          --simple-colors-default-theme-light-blue-9: #0055a8;
          --simple-colors-default-theme-light-blue-10: #003f7d;
          --simple-colors-default-theme-light-blue-11: #002850;
          --simple-colors-default-theme-light-blue-12: #001b36;

          --simple-colors-default-theme-cyan-1: #ddf8ff;
          --simple-colors-default-theme-cyan-2: #9beaff;
          --simple-colors-default-theme-cyan-3: #77e2ff;
          --simple-colors-default-theme-cyan-4: #33d4ff;
          --simple-colors-default-theme-cyan-5: #1ccfff;
          --simple-colors-default-theme-cyan-6: #00c9ff;
          --simple-colors-default-theme-cyan-7: #009dc7;
          --simple-colors-default-theme-cyan-8: #007999;
          --simple-colors-default-theme-cyan-9: #005970;
          --simple-colors-default-theme-cyan-10: #003f50;
          --simple-colors-default-theme-cyan-11: #002c38;
          --simple-colors-default-theme-cyan-12: #001a20;

          --simple-colors-default-theme-teal-1: #d9fff0;
          --simple-colors-default-theme-teal-2: #98ffd7;
          --simple-colors-default-theme-teal-3: #79ffcb;
          --simple-colors-default-theme-teal-4: #56ffbd;
          --simple-colors-default-theme-teal-5: #29ffac;
          --simple-colors-default-theme-teal-6: #00ff9c;
          --simple-colors-default-theme-teal-7: #009d75;
          --simple-colors-default-theme-teal-8: #007658;
          --simple-colors-default-theme-teal-9: #004e3a;
          --simple-colors-default-theme-teal-10: #003829;
          --simple-colors-default-theme-teal-11: #002a20;
          --simple-colors-default-theme-teal-12: #001b14;

          --simple-colors-default-theme-green-1: #e1ffeb;
          --simple-colors-default-theme-green-2: #acffc9;
          --simple-colors-default-theme-green-3: #79ffa7;
          --simple-colors-default-theme-green-4: #49ff88;
          --simple-colors-default-theme-green-5: #24ff70;
          --simple-colors-default-theme-green-6: #00f961;
          --simple-colors-default-theme-green-7: #008c37;
          --simple-colors-default-theme-green-8: #00762e;
          --simple-colors-default-theme-green-9: #005a23;
          --simple-colors-default-theme-green-10: #003d18;
          --simple-colors-default-theme-green-11: #002a11;
          --simple-colors-default-theme-green-12: #001d0c;

          --simple-colors-default-theme-light-green-1: #ebffdb;
          --simple-colors-default-theme-light-green-2: #c7ff9b;
          --simple-colors-default-theme-light-green-3: #b1ff75;
          --simple-colors-default-theme-light-green-4: #a1fd5a;
          --simple-colors-default-theme-light-green-5: #8efd38;
          --simple-colors-default-theme-light-green-6: #6fff00;
          --simple-colors-default-theme-light-green-7: #429d00;
          --simple-colors-default-theme-light-green-8: #357f00;
          --simple-colors-default-theme-light-green-9: #296100;
          --simple-colors-default-theme-light-green-10: #1b3f00;
          --simple-colors-default-theme-light-green-11: #143000;
          --simple-colors-default-theme-light-green-12: #0d2000;

          --simple-colors-default-theme-lime-1: #f1ffd2;
          --simple-colors-default-theme-lime-2: #dfff9b;
          --simple-colors-default-theme-lime-3: #d4ff77;
          --simple-colors-default-theme-lime-4: #caff58;
          --simple-colors-default-theme-lime-5: #bdff2d;
          --simple-colors-default-theme-lime-6: #aeff00;
          --simple-colors-default-theme-lime-7: #649900;
          --simple-colors-default-theme-lime-8: #4d7600;
          --simple-colors-default-theme-lime-9: #3b5a00;
          --simple-colors-default-theme-lime-10: #293f00;
          --simple-colors-default-theme-lime-11: #223400;
          --simple-colors-default-theme-lime-12: #182400;

          --simple-colors-default-theme-yellow-1: #ffffd5;
          --simple-colors-default-theme-yellow-2: #ffffac;
          --simple-colors-default-theme-yellow-3: #ffff90;
          --simple-colors-default-theme-yellow-4: #ffff7c;
          --simple-colors-default-theme-yellow-5: #ffff3a;
          --simple-colors-default-theme-yellow-6: #f6f600;
          --simple-colors-default-theme-yellow-7: #929100;
          --simple-colors-default-theme-yellow-8: #787700;
          --simple-colors-default-theme-yellow-9: #585700;
          --simple-colors-default-theme-yellow-10: #454400;
          --simple-colors-default-theme-yellow-11: #303000;
          --simple-colors-default-theme-yellow-12: #242400;

          --simple-colors-default-theme-amber-1: #fff2d4;
          --simple-colors-default-theme-amber-2: #ffdf92;
          --simple-colors-default-theme-amber-3: #ffd677;
          --simple-colors-default-theme-amber-4: #ffcf5e;
          --simple-colors-default-theme-amber-5: #ffc235;
          --simple-colors-default-theme-amber-6: #ffc500;
          --simple-colors-default-theme-amber-7: #b28900;
          --simple-colors-default-theme-amber-8: #876800;
          --simple-colors-default-theme-amber-9: #614b00;
          --simple-colors-default-theme-amber-10: #413200;
          --simple-colors-default-theme-amber-11: #302500;
          --simple-colors-default-theme-amber-12: #221a00;

          --simple-colors-default-theme-orange-1: #ffebd7;
          --simple-colors-default-theme-orange-2: #ffca92;
          --simple-colors-default-theme-orange-3: #ffbd75;
          --simple-colors-default-theme-orange-4: #ffb05c;
          --simple-colors-default-theme-orange-5: #ff9e36;
          --simple-colors-default-theme-orange-6: #ff9625;
          --simple-colors-default-theme-orange-7: #e56a00;
          --simple-colors-default-theme-orange-8: #ae5100;
          --simple-colors-default-theme-orange-9: #833d00;
          --simple-colors-default-theme-orange-10: #612d00;
          --simple-colors-default-theme-orange-11: #3d1c00;
          --simple-colors-default-theme-orange-12: #2c1400;

          --simple-colors-default-theme-deep-orange-1: #ffe7e0;
          --simple-colors-default-theme-deep-orange-2: #ffb299;
          --simple-colors-default-theme-deep-orange-3: #ffa588;
          --simple-colors-default-theme-deep-orange-4: #ff8a64;
          --simple-colors-default-theme-deep-orange-5: #ff7649;
          --simple-colors-default-theme-deep-orange-6: #ff6c3c;
          --simple-colors-default-theme-deep-orange-7: #f53100;
          --simple-colors-default-theme-deep-orange-8: #b92500;
          --simple-colors-default-theme-deep-orange-9: #8a1c00;
          --simple-colors-default-theme-deep-orange-10: #561100;
          --simple-colors-default-theme-deep-orange-11: #3a0c00;
          --simple-colors-default-theme-deep-orange-12: #240700;

          --simple-colors-default-theme-brown-1: #f0e2de;
          --simple-colors-default-theme-brown-2: #e5b8aa;
          --simple-colors-default-theme-brown-3: #c59485;
          --simple-colors-default-theme-brown-4: #b68373;
          --simple-colors-default-theme-brown-5: #ac7868;
          --simple-colors-default-theme-brown-6: #a47060;
          --simple-colors-default-theme-brown-7: #85574a;
          --simple-colors-default-theme-brown-8: #724539;
          --simple-colors-default-theme-brown-9: #5b3328;
          --simple-colors-default-theme-brown-10: #3b1e15;
          --simple-colors-default-theme-brown-11: #2c140e;
          --simple-colors-default-theme-brown-12: #200e09;

          --simple-colors-default-theme-blue-grey-1: #e7eff1;
          --simple-colors-default-theme-blue-grey-2: #b1c5ce;
          --simple-colors-default-theme-blue-grey-3: #9badb6;
          --simple-colors-default-theme-blue-grey-4: #8d9fa7;
          --simple-colors-default-theme-blue-grey-5: #7a8f98;
          --simple-colors-default-theme-blue-grey-6: #718892;
          --simple-colors-default-theme-blue-grey-7: #56707c;
          --simple-colors-default-theme-blue-grey-8: #40535b;
          --simple-colors-default-theme-blue-grey-9: #2f3e45;
          --simple-colors-default-theme-blue-grey-10: #1e282c;
          --simple-colors-default-theme-blue-grey-11: #182023;
          --simple-colors-default-theme-blue-grey-12: #0f1518;
          --simple-colors-fixed-theme-accent-1: #ffffff;
          --simple-colors-fixed-theme-accent-2: #eeeeee;
          --simple-colors-fixed-theme-accent-3: #dddddd;
          --simple-colors-fixed-theme-accent-4: #cccccc;
          --simple-colors-fixed-theme-accent-5: #bbbbbb;
          --simple-colors-fixed-theme-accent-6: #999999;
          --simple-colors-fixed-theme-accent-7: #666666;
          --simple-colors-fixed-theme-accent-8: #444444;
          --simple-colors-fixed-theme-accent-9: #333333;
          --simple-colors-fixed-theme-accent-10: #222222;
          --simple-colors-fixed-theme-accent-11: #111111;
          --simple-colors-fixed-theme-accent-12: #000000;

          --simple-colors-fixed-theme-grey-1: #ffffff;
          --simple-colors-fixed-theme-grey-2: #eeeeee;
          --simple-colors-fixed-theme-grey-3: #dddddd;
          --simple-colors-fixed-theme-grey-4: #cccccc;
          --simple-colors-fixed-theme-grey-5: #bbbbbb;
          --simple-colors-fixed-theme-grey-6: #999999;
          --simple-colors-fixed-theme-grey-7: #666666;
          --simple-colors-fixed-theme-grey-8: #444444;
          --simple-colors-fixed-theme-grey-9: #333333;
          --simple-colors-fixed-theme-grey-10: #222222;
          --simple-colors-fixed-theme-grey-11: #111111;
          --simple-colors-fixed-theme-grey-12: #000000;

          --simple-colors-fixed-theme-red-1: #ffdddd;
          --simple-colors-fixed-theme-red-2: #ffaeae;
          --simple-colors-fixed-theme-red-3: #ff8f8f;
          --simple-colors-fixed-theme-red-4: #ff7474;
          --simple-colors-fixed-theme-red-5: #fd5151;
          --simple-colors-fixed-theme-red-6: #ff2222;
          --simple-colors-fixed-theme-red-7: #ee0000;
          --simple-colors-fixed-theme-red-8: #ac0000;
          --simple-colors-fixed-theme-red-9: #850000;
          --simple-colors-fixed-theme-red-10: #670000;
          --simple-colors-fixed-theme-red-11: #520000;
          --simple-colors-fixed-theme-red-12: #3f0000;

          --simple-colors-fixed-theme-pink-1: #ffe6f1;
          --simple-colors-fixed-theme-pink-2: #ffa5cf;
          --simple-colors-fixed-theme-pink-3: #ff87c0;
          --simple-colors-fixed-theme-pink-4: #ff73b5;
          --simple-colors-fixed-theme-pink-5: #fd60aa;
          --simple-colors-fixed-theme-pink-6: #ff3996;
          --simple-colors-fixed-theme-pink-7: #da004e;
          --simple-colors-fixed-theme-pink-8: #b80042;
          --simple-colors-fixed-theme-pink-9: #980036;
          --simple-colors-fixed-theme-pink-10: #78002b;
          --simple-colors-fixed-theme-pink-11: #5a0020;
          --simple-colors-fixed-theme-pink-12: #440019;

          --simple-colors-fixed-theme-purple-1: #fce6ff;
          --simple-colors-fixed-theme-purple-2: #f4affd;
          --simple-colors-fixed-theme-purple-3: #f394ff;
          --simple-colors-fixed-theme-purple-4: #f07cff;
          --simple-colors-fixed-theme-purple-5: #ed61ff;
          --simple-colors-fixed-theme-purple-6: #e200ff;
          --simple-colors-fixed-theme-purple-7: #a500ba;
          --simple-colors-fixed-theme-purple-8: #8a009b;
          --simple-colors-fixed-theme-purple-9: #6c0079;
          --simple-colors-fixed-theme-purple-10: #490052;
          --simple-colors-fixed-theme-purple-11: #33003a;
          --simple-colors-fixed-theme-purple-12: #200025;

          --simple-colors-fixed-theme-deep-purple-1: #f3e4ff;
          --simple-colors-fixed-theme-deep-purple-2: #ddacff;
          --simple-colors-fixed-theme-deep-purple-3: #c97eff;
          --simple-colors-fixed-theme-deep-purple-4: #bb63f9;
          --simple-colors-fixed-theme-deep-purple-5: #b44aff;
          --simple-colors-fixed-theme-deep-purple-6: #a931ff;
          --simple-colors-fixed-theme-deep-purple-7: #7e00d8;
          --simple-colors-fixed-theme-deep-purple-8: #5d009f;
          --simple-colors-fixed-theme-deep-purple-9: #4c0081;
          --simple-colors-fixed-theme-deep-purple-10: #3a0063;
          --simple-colors-fixed-theme-deep-purple-11: #2a0049;
          --simple-colors-fixed-theme-deep-purple-12: #1d0033;

          --simple-colors-fixed-theme-indigo-1: #e5ddff;
          --simple-colors-fixed-theme-indigo-2: #c3b2ff;
          --simple-colors-fixed-theme-indigo-3: #af97ff;
          --simple-colors-fixed-theme-indigo-4: #9e82ff;
          --simple-colors-fixed-theme-indigo-5: #9373ff;
          --simple-colors-fixed-theme-indigo-6: #835fff;
          --simple-colors-fixed-theme-indigo-7: #3a00ff;
          --simple-colors-fixed-theme-indigo-8: #2801b0;
          --simple-colors-fixed-theme-indigo-9: #20008c;
          --simple-colors-fixed-theme-indigo-10: #160063;
          --simple-colors-fixed-theme-indigo-11: #100049;
          --simple-colors-fixed-theme-indigo-12: #0a0030;

          --simple-colors-fixed-theme-blue-1: #e2ecff;
          --simple-colors-fixed-theme-blue-2: #acc9ff;
          --simple-colors-fixed-theme-blue-3: #95baff;
          --simple-colors-fixed-theme-blue-4: #74a5ff;
          --simple-colors-fixed-theme-blue-5: #5892fd;
          --simple-colors-fixed-theme-blue-6: #4083ff;
          --simple-colors-fixed-theme-blue-7: #0059ff;
          --simple-colors-fixed-theme-blue-8: #0041bb;
          --simple-colors-fixed-theme-blue-9: #003494;
          --simple-colors-fixed-theme-blue-10: #002569;
          --simple-colors-fixed-theme-blue-11: #001947;
          --simple-colors-fixed-theme-blue-12: #001333;

          --simple-colors-fixed-theme-light-blue-1: #cde8ff;
          --simple-colors-fixed-theme-light-blue-2: #a1d1ff;
          --simple-colors-fixed-theme-light-blue-3: #92c9ff;
          --simple-colors-fixed-theme-light-blue-4: #65b3ff;
          --simple-colors-fixed-theme-light-blue-5: #58adff;
          --simple-colors-fixed-theme-light-blue-6: #41a1ff;
          --simple-colors-fixed-theme-light-blue-7: #007ffc;
          --simple-colors-fixed-theme-light-blue-8: #0066ca;
          --simple-colors-fixed-theme-light-blue-9: #0055a8;
          --simple-colors-fixed-theme-light-blue-10: #003f7d;
          --simple-colors-fixed-theme-light-blue-11: #002850;
          --simple-colors-fixed-theme-light-blue-12: #001b36;

          --simple-colors-fixed-theme-cyan-1: #ddf8ff;
          --simple-colors-fixed-theme-cyan-2: #9beaff;
          --simple-colors-fixed-theme-cyan-3: #77e2ff;
          --simple-colors-fixed-theme-cyan-4: #33d4ff;
          --simple-colors-fixed-theme-cyan-5: #1ccfff;
          --simple-colors-fixed-theme-cyan-6: #00c9ff;
          --simple-colors-fixed-theme-cyan-7: #009dc7;
          --simple-colors-fixed-theme-cyan-8: #007999;
          --simple-colors-fixed-theme-cyan-9: #005970;
          --simple-colors-fixed-theme-cyan-10: #003f50;
          --simple-colors-fixed-theme-cyan-11: #002c38;
          --simple-colors-fixed-theme-cyan-12: #001a20;

          --simple-colors-fixed-theme-teal-1: #d9fff0;
          --simple-colors-fixed-theme-teal-2: #98ffd7;
          --simple-colors-fixed-theme-teal-3: #79ffcb;
          --simple-colors-fixed-theme-teal-4: #56ffbd;
          --simple-colors-fixed-theme-teal-5: #29ffac;
          --simple-colors-fixed-theme-teal-6: #00ff9c;
          --simple-colors-fixed-theme-teal-7: #009d75;
          --simple-colors-fixed-theme-teal-8: #007658;
          --simple-colors-fixed-theme-teal-9: #004e3a;
          --simple-colors-fixed-theme-teal-10: #003829;
          --simple-colors-fixed-theme-teal-11: #002a20;
          --simple-colors-fixed-theme-teal-12: #001b14;

          --simple-colors-fixed-theme-green-1: #e1ffeb;
          --simple-colors-fixed-theme-green-2: #acffc9;
          --simple-colors-fixed-theme-green-3: #79ffa7;
          --simple-colors-fixed-theme-green-4: #49ff88;
          --simple-colors-fixed-theme-green-5: #24ff70;
          --simple-colors-fixed-theme-green-6: #00f961;
          --simple-colors-fixed-theme-green-7: #008c37;
          --simple-colors-fixed-theme-green-8: #00762e;
          --simple-colors-fixed-theme-green-9: #005a23;
          --simple-colors-fixed-theme-green-10: #003d18;
          --simple-colors-fixed-theme-green-11: #002a11;
          --simple-colors-fixed-theme-green-12: #001d0c;

          --simple-colors-fixed-theme-light-green-1: #ebffdb;
          --simple-colors-fixed-theme-light-green-2: #c7ff9b;
          --simple-colors-fixed-theme-light-green-3: #b1ff75;
          --simple-colors-fixed-theme-light-green-4: #a1fd5a;
          --simple-colors-fixed-theme-light-green-5: #8efd38;
          --simple-colors-fixed-theme-light-green-6: #6fff00;
          --simple-colors-fixed-theme-light-green-7: #429d00;
          --simple-colors-fixed-theme-light-green-8: #357f00;
          --simple-colors-fixed-theme-light-green-9: #296100;
          --simple-colors-fixed-theme-light-green-10: #1b3f00;
          --simple-colors-fixed-theme-light-green-11: #143000;
          --simple-colors-fixed-theme-light-green-12: #0d2000;

          --simple-colors-fixed-theme-lime-1: #f1ffd2;
          --simple-colors-fixed-theme-lime-2: #dfff9b;
          --simple-colors-fixed-theme-lime-3: #d4ff77;
          --simple-colors-fixed-theme-lime-4: #caff58;
          --simple-colors-fixed-theme-lime-5: #bdff2d;
          --simple-colors-fixed-theme-lime-6: #aeff00;
          --simple-colors-fixed-theme-lime-7: #649900;
          --simple-colors-fixed-theme-lime-8: #4d7600;
          --simple-colors-fixed-theme-lime-9: #3b5a00;
          --simple-colors-fixed-theme-lime-10: #293f00;
          --simple-colors-fixed-theme-lime-11: #223400;
          --simple-colors-fixed-theme-lime-12: #182400;

          --simple-colors-fixed-theme-yellow-1: #ffffd5;
          --simple-colors-fixed-theme-yellow-2: #ffffac;
          --simple-colors-fixed-theme-yellow-3: #ffff90;
          --simple-colors-fixed-theme-yellow-4: #ffff7c;
          --simple-colors-fixed-theme-yellow-5: #ffff3a;
          --simple-colors-fixed-theme-yellow-6: #f6f600;
          --simple-colors-fixed-theme-yellow-7: #929100;
          --simple-colors-fixed-theme-yellow-8: #787700;
          --simple-colors-fixed-theme-yellow-9: #585700;
          --simple-colors-fixed-theme-yellow-10: #454400;
          --simple-colors-fixed-theme-yellow-11: #303000;
          --simple-colors-fixed-theme-yellow-12: #242400;

          --simple-colors-fixed-theme-amber-1: #fff2d4;
          --simple-colors-fixed-theme-amber-2: #ffdf92;
          --simple-colors-fixed-theme-amber-3: #ffd677;
          --simple-colors-fixed-theme-amber-4: #ffcf5e;
          --simple-colors-fixed-theme-amber-5: #ffc235;
          --simple-colors-fixed-theme-amber-6: #ffc500;
          --simple-colors-fixed-theme-amber-7: #b28900;
          --simple-colors-fixed-theme-amber-8: #876800;
          --simple-colors-fixed-theme-amber-9: #614b00;
          --simple-colors-fixed-theme-amber-10: #413200;
          --simple-colors-fixed-theme-amber-11: #302500;
          --simple-colors-fixed-theme-amber-12: #221a00;

          --simple-colors-fixed-theme-orange-1: #ffebd7;
          --simple-colors-fixed-theme-orange-2: #ffca92;
          --simple-colors-fixed-theme-orange-3: #ffbd75;
          --simple-colors-fixed-theme-orange-4: #ffb05c;
          --simple-colors-fixed-theme-orange-5: #ff9e36;
          --simple-colors-fixed-theme-orange-6: #ff9625;
          --simple-colors-fixed-theme-orange-7: #e56a00;
          --simple-colors-fixed-theme-orange-8: #ae5100;
          --simple-colors-fixed-theme-orange-9: #833d00;
          --simple-colors-fixed-theme-orange-10: #612d00;
          --simple-colors-fixed-theme-orange-11: #3d1c00;
          --simple-colors-fixed-theme-orange-12: #2c1400;

          --simple-colors-fixed-theme-deep-orange-1: #ffe7e0;
          --simple-colors-fixed-theme-deep-orange-2: #ffb299;
          --simple-colors-fixed-theme-deep-orange-3: #ffa588;
          --simple-colors-fixed-theme-deep-orange-4: #ff8a64;
          --simple-colors-fixed-theme-deep-orange-5: #ff7649;
          --simple-colors-fixed-theme-deep-orange-6: #ff6c3c;
          --simple-colors-fixed-theme-deep-orange-7: #f53100;
          --simple-colors-fixed-theme-deep-orange-8: #b92500;
          --simple-colors-fixed-theme-deep-orange-9: #8a1c00;
          --simple-colors-fixed-theme-deep-orange-10: #561100;
          --simple-colors-fixed-theme-deep-orange-11: #3a0c00;
          --simple-colors-fixed-theme-deep-orange-12: #240700;

          --simple-colors-fixed-theme-brown-1: #f0e2de;
          --simple-colors-fixed-theme-brown-2: #e5b8aa;
          --simple-colors-fixed-theme-brown-3: #c59485;
          --simple-colors-fixed-theme-brown-4: #b68373;
          --simple-colors-fixed-theme-brown-5: #ac7868;
          --simple-colors-fixed-theme-brown-6: #a47060;
          --simple-colors-fixed-theme-brown-7: #85574a;
          --simple-colors-fixed-theme-brown-8: #724539;
          --simple-colors-fixed-theme-brown-9: #5b3328;
          --simple-colors-fixed-theme-brown-10: #3b1e15;
          --simple-colors-fixed-theme-brown-11: #2c140e;
          --simple-colors-fixed-theme-brown-12: #200e09;

          --simple-colors-fixed-theme-blue-grey-1: #e7eff1;
          --simple-colors-fixed-theme-blue-grey-2: #b1c5ce;
          --simple-colors-fixed-theme-blue-grey-3: #9badb6;
          --simple-colors-fixed-theme-blue-grey-4: #8d9fa7;
          --simple-colors-fixed-theme-blue-grey-5: #7a8f98;
          --simple-colors-fixed-theme-blue-grey-6: #718892;
          --simple-colors-fixed-theme-blue-grey-7: #56707c;
          --simple-colors-fixed-theme-blue-grey-8: #40535b;
          --simple-colors-fixed-theme-blue-grey-9: #2f3e45;
          --simple-colors-fixed-theme-blue-grey-10: #1e282c;
          --simple-colors-fixed-theme-blue-grey-11: #182023;
          --simple-colors-fixed-theme-blue-grey-12: #0f1518;
        }
      `]}render(){return m``}static get properties(){return{...super.properties,colors:{attribute:"colors",type:Object},contrasts:{attribute:"contrasts",type:Object}}}constructor(){super(),this.colors={grey:["#ffffff","#eeeeee","#dddddd","#cccccc","#bbbbbb","#999999","#666666","#444444","#333333","#222222","#111111","#000000"],red:["#ffdddd","#ffaeae","#ff8f8f","#ff7474","#fd5151","#ff2222","#ee0000","#ac0000","#850000","#670000","#520000","#3f0000"],pink:["#ffe6f1","#ffa5cf","#ff87c0","#ff73b5","#fd60aa","#ff3996","#da004e","#b80042","#980036","#78002b","#5a0020","#440019"],purple:["#fce6ff","#f4affd","#f394ff","#f07cff","#ed61ff","#e200ff","#a500ba","#8a009b","#6c0079","#490052","#33003a","#200025"],"deep-purple":["#f3e4ff","#ddacff","#c97eff","#bb63f9","#b44aff","#a931ff","#7e00d8","#5d009f","#4c0081","#3a0063","#2a0049","#1d0033"],indigo:["#e5ddff","#c3b2ff","#af97ff","#9e82ff","#9373ff","#835fff","#3a00ff","#2801b0","#20008c","#160063","#100049","#0a0030"],blue:["#e2ecff","#acc9ff","#95baff","#74a5ff","#5892fd","#4083ff","#0059ff","#0041bb","#003494","#002569","#001947","#001333"],"light-blue":["#cde8ff","#a1d1ff","#92c9ff","#65b3ff","#58adff","#41a1ff","#007ffc","#0066ca","#0055a8","#003f7d","#002850","#001b36"],cyan:["#ddf8ff","#9beaff","#77e2ff","#33d4ff","#1ccfff","#00c9ff","#009dc7","#007999","#005970","#003f50","#002c38","#001a20"],teal:["#d9fff0","#98ffd7","#79ffcb","#56ffbd","#29ffac","#00ff9c","#009d75","#007658","#004e3a","#003829","#002a20","#001b14"],green:["#e1ffeb","#acffc9","#79ffa7","#49ff88","#24ff70","#00f961","#008c37","#00762e","#005a23","#003d18","#002a11","#001d0c"],"light-green":["#ebffdb","#c7ff9b","#b1ff75","#a1fd5a","#8efd38","#6fff00","#429d00","#357f00","#296100","#1b3f00","#143000","#0d2000"],lime:["#f1ffd2","#dfff9b","#d4ff77","#caff58","#bdff2d","#aeff00","#649900","#4d7600","#3b5a00","#293f00","#223400","#182400"],yellow:["#ffffd5","#ffffac","#ffff90","#ffff7c","#ffff3a","#f6f600","#929100","#787700","#585700","#454400","#303000","#242400"],amber:["#fff2d4","#ffdf92","#ffd677","#ffcf5e","#ffc235","#ffc500","#b28900","#876800","#614b00","#413200","#302500","#221a00"],orange:["#ffebd7","#ffca92","#ffbd75","#ffb05c","#ff9e36","#ff9625","#e56a00","#ae5100","#833d00","#612d00","#3d1c00","#2c1400"],"deep-orange":["#ffe7e0","#ffb299","#ffa588","#ff8a64","#ff7649","#ff6c3c","#f53100","#b92500","#8a1c00","#561100","#3a0c00","#240700"],brown:["#f0e2de","#e5b8aa","#c59485","#b68373","#ac7868","#a47060","#85574a","#724539","#5b3328","#3b1e15","#2c140e","#200e09"],"blue-grey":["#e7eff1","#b1c5ce","#9badb6","#8d9fa7","#7a8f98","#718892","#56707c","#40535b","#2f3e45","#1e282c","#182023","#0f1518"]},this.contrasts={greyColor:{aaLarge:[{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:10,max:12},{min:1,max:3},{min:1,max:5},{min:1,max:6},{min:1,max:6},{min:1,max:6},{min:1,max:6}],aa:[{min:7,max:12},{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:8,max:12},{min:11,max:12},{min:1,max:2},{min:1,max:7},{min:1,max:7},{min:1,max:6},{min:1,max:6},{min:1,max:6}]},colorColor:{aaLarge:[{min:7,max:12},{min:7,max:12},{min:8,max:12},{min:9,max:12},{min:10,max:12},{min:11,max:12},{min:1,max:2},{min:1,max:3},{min:1,max:4},{min:1,max:5},{min:1,max:6},{min:1,max:6}],aa:[{min:8,max:12},{min:8,max:12},{min:9,max:12},{min:9,max:12},{min:11,max:12},{min:12,max:12},{min:1,max:1},{min:1,max:2},{min:1,max:4},{min:1,max:4},{min:1,max:5},{min:1,max:5}]}}}static get tag(){return"simple-colors-shared-styles"}getColorInfo(e){let t=e.replace(/(simple-colors-)?(-text)?(-border)?/g,"").split("-theme-"),a=t.length>1?t[0].replace(/^[.-]+/,""):"default",d=(t.length>1?t[1]:t[0]).split("-"),l=d.length>1?d.slice(0,d.length-1).join("-"):"grey",r=d.length>1?d[d.length-1]:"1";return{theme:a,color:l,shade:r}}makeVariable(e="grey",t=1,a="default"){return["--simple-colors",a,"theme",e,t].join("-")}getContrastingShades(e,t,a,d){let l=t==="grey"||d==="grey"?"greyColor":"colorColor",r=e?"aaLarge":"aa",s=this.shadeToIndex(a),i=this.contrasts&&this.contrasts[l][r][s];return i?Array(i.max-i.min+1).fill().map((n,p)=>i.min+p):[]}getContrastingColors(e,t,a){let d={};return Object.keys(this.colors).forEach(l=>{d[l]=this.getContrastingShades(a,e,t,l)}),d}isContrastCompliant(e,t,a,d,l){let r=t==="grey"||d==="grey"?"greyColor":"colorColor",s=e?"aaLarge":"aa",i=this.shadeToIndex(a),n=this.contrasts&&this.contrasts[r][s][i];return!!n&&l>=n.min&&l<=n.max}indexToShade(e){return parseInt(e)+1}shadeToIndex(e){return parseInt(e)-1}invertShade(e){return 13-parseInt(e)}}globalThis.customElements.get(P.tag)||globalThis.customElements.define(P.tag,P),globalThis.SimpleColorsSharedStyles.requestAvailability=()=>(globalThis.SimpleColorsSharedStyles.instance==null&&(globalThis.SimpleColorsSharedStyles.instance=globalThis.document.createElement("simple-colors-shared-styles"),globalThis.SimpleColorsSharedStyles.colors=globalThis.SimpleColorsSharedStyles.instance.colors,globalThis.SimpleColorsSharedStyles.contrasts=globalThis.SimpleColorsSharedStyles.instance.contrasts,globalThis.SimpleColorsSharedStyles.stylesheet=globalThis.document.createElement("style"),globalThis.SimpleColorsSharedStyles.stylesheet.textContent=`${P.styles[0].cssText}`,globalThis.document&&globalThis.document.head&&globalThis.document.head.appendChild(globalThis.SimpleColorsSharedStyles.stylesheet)),globalThis.SimpleColorsSharedStyles.instance);const _=typeof global<"u"?new P:globalThis.SimpleColorsSharedStyles.requestAvailability();/**
 * Copyright 2018 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const ne=h`
  :host([dark]) {
    --simple-colors-default-theme-accent-1: #000000;
    --simple-colors-default-theme-accent-2: #111111;
    --simple-colors-default-theme-accent-3: #222222;
    --simple-colors-default-theme-accent-4: #333333;
    --simple-colors-default-theme-accent-5: #444444;
    --simple-colors-default-theme-accent-6: #666666;
    --simple-colors-default-theme-accent-7: #999999;
    --simple-colors-default-theme-accent-8: #bbbbbb;
    --simple-colors-default-theme-accent-9: #cccccc;
    --simple-colors-default-theme-accent-10: #dddddd;
    --simple-colors-default-theme-accent-11: #eeeeee;
    --simple-colors-default-theme-accent-12: #ffffff;

    --simple-colors-default-theme-grey-1: #000000;
    --simple-colors-default-theme-grey-2: #111111;
    --simple-colors-default-theme-grey-3: #222222;
    --simple-colors-default-theme-grey-4: #333333;
    --simple-colors-default-theme-grey-5: #444444;
    --simple-colors-default-theme-grey-6: #666666;
    --simple-colors-default-theme-grey-7: #999999;
    --simple-colors-default-theme-grey-8: #bbbbbb;
    --simple-colors-default-theme-grey-9: #cccccc;
    --simple-colors-default-theme-grey-10: #dddddd;
    --simple-colors-default-theme-grey-11: #eeeeee;
    --simple-colors-default-theme-grey-12: #ffffff;

    --simple-colors-default-theme-red-1: #3f0000;
    --simple-colors-default-theme-red-2: #520000;
    --simple-colors-default-theme-red-3: #670000;
    --simple-colors-default-theme-red-4: #850000;
    --simple-colors-default-theme-red-5: #ac0000;
    --simple-colors-default-theme-red-6: #ee0000;
    --simple-colors-default-theme-red-7: #ff2222;
    --simple-colors-default-theme-red-8: #fd5151;
    --simple-colors-default-theme-red-9: #ff7474;
    --simple-colors-default-theme-red-10: #ff8f8f;
    --simple-colors-default-theme-red-11: #ffaeae;
    --simple-colors-default-theme-red-12: #ffdddd;

    --simple-colors-default-theme-pink-1: #440019;
    --simple-colors-default-theme-pink-2: #5a0020;
    --simple-colors-default-theme-pink-3: #78002b;
    --simple-colors-default-theme-pink-4: #980036;
    --simple-colors-default-theme-pink-5: #b80042;
    --simple-colors-default-theme-pink-6: #da004e;
    --simple-colors-default-theme-pink-7: #ff3996;
    --simple-colors-default-theme-pink-8: #fd60aa;
    --simple-colors-default-theme-pink-9: #ff73b5;
    --simple-colors-default-theme-pink-10: #ff87c0;
    --simple-colors-default-theme-pink-11: #ffa5cf;
    --simple-colors-default-theme-pink-12: #ffe6f1;

    --simple-colors-default-theme-purple-1: #200025;
    --simple-colors-default-theme-purple-2: #33003a;
    --simple-colors-default-theme-purple-3: #490052;
    --simple-colors-default-theme-purple-4: #6c0079;
    --simple-colors-default-theme-purple-5: #8a009b;
    --simple-colors-default-theme-purple-6: #a500ba;
    --simple-colors-default-theme-purple-7: #e200ff;
    --simple-colors-default-theme-purple-8: #ed61ff;
    --simple-colors-default-theme-purple-9: #f07cff;
    --simple-colors-default-theme-purple-10: #f394ff;
    --simple-colors-default-theme-purple-11: #f4affd;
    --simple-colors-default-theme-purple-12: #fce6ff;

    --simple-colors-default-theme-deep-purple-1: #1d0033;
    --simple-colors-default-theme-deep-purple-2: #2a0049;
    --simple-colors-default-theme-deep-purple-3: #3a0063;
    --simple-colors-default-theme-deep-purple-4: #4c0081;
    --simple-colors-default-theme-deep-purple-5: #5d009f;
    --simple-colors-default-theme-deep-purple-6: #7e00d8;
    --simple-colors-default-theme-deep-purple-7: #a931ff;
    --simple-colors-default-theme-deep-purple-8: #b44aff;
    --simple-colors-default-theme-deep-purple-9: #bb63f9;
    --simple-colors-default-theme-deep-purple-10: #c97eff;
    --simple-colors-default-theme-deep-purple-11: #ddacff;
    --simple-colors-default-theme-deep-purple-12: #f3e4ff;

    --simple-colors-default-theme-indigo-1: #0a0030;
    --simple-colors-default-theme-indigo-2: #100049;
    --simple-colors-default-theme-indigo-3: #160063;
    --simple-colors-default-theme-indigo-4: #20008c;
    --simple-colors-default-theme-indigo-5: #2801b0;
    --simple-colors-default-theme-indigo-6: #3a00ff;
    --simple-colors-default-theme-indigo-7: #835fff;
    --simple-colors-default-theme-indigo-8: #9373ff;
    --simple-colors-default-theme-indigo-9: #9e82ff;
    --simple-colors-default-theme-indigo-10: #af97ff;
    --simple-colors-default-theme-indigo-11: #c3b2ff;
    --simple-colors-default-theme-indigo-12: #e5ddff;

    --simple-colors-default-theme-blue-1: #001333;
    --simple-colors-default-theme-blue-2: #001947;
    --simple-colors-default-theme-blue-3: #002569;
    --simple-colors-default-theme-blue-4: #003494;
    --simple-colors-default-theme-blue-5: #0041bb;
    --simple-colors-default-theme-blue-6: #0059ff;
    --simple-colors-default-theme-blue-7: #4083ff;
    --simple-colors-default-theme-blue-8: #5892fd;
    --simple-colors-default-theme-blue-9: #74a5ff;
    --simple-colors-default-theme-blue-10: #95baff;
    --simple-colors-default-theme-blue-11: #acc9ff;
    --simple-colors-default-theme-blue-12: #e2ecff;

    --simple-colors-default-theme-light-blue-1: #001b36;
    --simple-colors-default-theme-light-blue-2: #002850;
    --simple-colors-default-theme-light-blue-3: #003f7d;
    --simple-colors-default-theme-light-blue-4: #0055a8;
    --simple-colors-default-theme-light-blue-5: #0066ca;
    --simple-colors-default-theme-light-blue-6: #007ffc;
    --simple-colors-default-theme-light-blue-7: #41a1ff;
    --simple-colors-default-theme-light-blue-8: #58adff;
    --simple-colors-default-theme-light-blue-9: #65b3ff;
    --simple-colors-default-theme-light-blue-10: #92c9ff;
    --simple-colors-default-theme-light-blue-11: #a1d1ff;
    --simple-colors-default-theme-light-blue-12: #cde8ff;

    --simple-colors-default-theme-cyan-1: #001a20;
    --simple-colors-default-theme-cyan-2: #002c38;
    --simple-colors-default-theme-cyan-3: #003f50;
    --simple-colors-default-theme-cyan-4: #005970;
    --simple-colors-default-theme-cyan-5: #007999;
    --simple-colors-default-theme-cyan-6: #009dc7;
    --simple-colors-default-theme-cyan-7: #00c9ff;
    --simple-colors-default-theme-cyan-8: #1ccfff;
    --simple-colors-default-theme-cyan-9: #33d4ff;
    --simple-colors-default-theme-cyan-10: #77e2ff;
    --simple-colors-default-theme-cyan-11: #9beaff;
    --simple-colors-default-theme-cyan-12: #ddf8ff;

    --simple-colors-default-theme-teal-1: #001b14;
    --simple-colors-default-theme-teal-2: #002a20;
    --simple-colors-default-theme-teal-3: #003829;
    --simple-colors-default-theme-teal-4: #004e3a;
    --simple-colors-default-theme-teal-5: #007658;
    --simple-colors-default-theme-teal-6: #009d75;
    --simple-colors-default-theme-teal-7: #00ff9c;
    --simple-colors-default-theme-teal-8: #29ffac;
    --simple-colors-default-theme-teal-9: #56ffbd;
    --simple-colors-default-theme-teal-10: #79ffcb;
    --simple-colors-default-theme-teal-11: #98ffd7;
    --simple-colors-default-theme-teal-12: #d9fff0;

    --simple-colors-default-theme-green-1: #001d0c;
    --simple-colors-default-theme-green-2: #002a11;
    --simple-colors-default-theme-green-3: #003d18;
    --simple-colors-default-theme-green-4: #005a23;
    --simple-colors-default-theme-green-5: #00762e;
    --simple-colors-default-theme-green-6: #008c37;
    --simple-colors-default-theme-green-7: #00f961;
    --simple-colors-default-theme-green-8: #24ff70;
    --simple-colors-default-theme-green-9: #49ff88;
    --simple-colors-default-theme-green-10: #79ffa7;
    --simple-colors-default-theme-green-11: #acffc9;
    --simple-colors-default-theme-green-12: #e1ffeb;

    --simple-colors-default-theme-light-green-1: #0d2000;
    --simple-colors-default-theme-light-green-2: #143000;
    --simple-colors-default-theme-light-green-3: #1b3f00;
    --simple-colors-default-theme-light-green-4: #296100;
    --simple-colors-default-theme-light-green-5: #357f00;
    --simple-colors-default-theme-light-green-6: #429d00;
    --simple-colors-default-theme-light-green-7: #6fff00;
    --simple-colors-default-theme-light-green-8: #8efd38;
    --simple-colors-default-theme-light-green-9: #a1fd5a;
    --simple-colors-default-theme-light-green-10: #b1ff75;
    --simple-colors-default-theme-light-green-11: #c7ff9b;
    --simple-colors-default-theme-light-green-12: #ebffdb;

    --simple-colors-default-theme-lime-1: #182400;
    --simple-colors-default-theme-lime-2: #223400;
    --simple-colors-default-theme-lime-3: #293f00;
    --simple-colors-default-theme-lime-4: #3b5a00;
    --simple-colors-default-theme-lime-5: #4d7600;
    --simple-colors-default-theme-lime-6: #649900;
    --simple-colors-default-theme-lime-7: #aeff00;
    --simple-colors-default-theme-lime-8: #bdff2d;
    --simple-colors-default-theme-lime-9: #caff58;
    --simple-colors-default-theme-lime-10: #d4ff77;
    --simple-colors-default-theme-lime-11: #dfff9b;
    --simple-colors-default-theme-lime-12: #f1ffd2;

    --simple-colors-default-theme-yellow-1: #242400;
    --simple-colors-default-theme-yellow-2: #303000;
    --simple-colors-default-theme-yellow-3: #454400;
    --simple-colors-default-theme-yellow-4: #585700;
    --simple-colors-default-theme-yellow-5: #787700;
    --simple-colors-default-theme-yellow-6: #929100;
    --simple-colors-default-theme-yellow-7: #f6f600;
    --simple-colors-default-theme-yellow-8: #ffff3a;
    --simple-colors-default-theme-yellow-9: #ffff7c;
    --simple-colors-default-theme-yellow-10: #ffff90;
    --simple-colors-default-theme-yellow-11: #ffffac;
    --simple-colors-default-theme-yellow-12: #ffffd5;

    --simple-colors-default-theme-amber-1: #221a00;
    --simple-colors-default-theme-amber-2: #302500;
    --simple-colors-default-theme-amber-3: #413200;
    --simple-colors-default-theme-amber-4: #614b00;
    --simple-colors-default-theme-amber-5: #876800;
    --simple-colors-default-theme-amber-6: #b28900;
    --simple-colors-default-theme-amber-7: #ffc500;
    --simple-colors-default-theme-amber-8: #ffc235;
    --simple-colors-default-theme-amber-9: #ffcf5e;
    --simple-colors-default-theme-amber-10: #ffd677;
    --simple-colors-default-theme-amber-11: #ffdf92;
    --simple-colors-default-theme-amber-12: #fff2d4;

    --simple-colors-default-theme-orange-1: #2c1400;
    --simple-colors-default-theme-orange-2: #3d1c00;
    --simple-colors-default-theme-orange-3: #612d00;
    --simple-colors-default-theme-orange-4: #833d00;
    --simple-colors-default-theme-orange-5: #ae5100;
    --simple-colors-default-theme-orange-6: #e56a00;
    --simple-colors-default-theme-orange-7: #ff9625;
    --simple-colors-default-theme-orange-8: #ff9e36;
    --simple-colors-default-theme-orange-9: #ffb05c;
    --simple-colors-default-theme-orange-10: #ffbd75;
    --simple-colors-default-theme-orange-11: #ffca92;
    --simple-colors-default-theme-orange-12: #ffebd7;

    --simple-colors-default-theme-deep-orange-1: #240700;
    --simple-colors-default-theme-deep-orange-2: #3a0c00;
    --simple-colors-default-theme-deep-orange-3: #561100;
    --simple-colors-default-theme-deep-orange-4: #8a1c00;
    --simple-colors-default-theme-deep-orange-5: #b92500;
    --simple-colors-default-theme-deep-orange-6: #f53100;
    --simple-colors-default-theme-deep-orange-7: #ff6c3c;
    --simple-colors-default-theme-deep-orange-8: #ff7649;
    --simple-colors-default-theme-deep-orange-9: #ff8a64;
    --simple-colors-default-theme-deep-orange-10: #ffa588;
    --simple-colors-default-theme-deep-orange-11: #ffb299;
    --simple-colors-default-theme-deep-orange-12: #ffe7e0;

    --simple-colors-default-theme-brown-1: #200e09;
    --simple-colors-default-theme-brown-2: #2c140e;
    --simple-colors-default-theme-brown-3: #3b1e15;
    --simple-colors-default-theme-brown-4: #5b3328;
    --simple-colors-default-theme-brown-5: #724539;
    --simple-colors-default-theme-brown-6: #85574a;
    --simple-colors-default-theme-brown-7: #a47060;
    --simple-colors-default-theme-brown-8: #ac7868;
    --simple-colors-default-theme-brown-9: #b68373;
    --simple-colors-default-theme-brown-10: #c59485;
    --simple-colors-default-theme-brown-11: #e5b8aa;
    --simple-colors-default-theme-brown-12: #f0e2de;

    --simple-colors-default-theme-blue-grey-1: #0f1518;
    --simple-colors-default-theme-blue-grey-2: #182023;
    --simple-colors-default-theme-blue-grey-3: #1e282c;
    --simple-colors-default-theme-blue-grey-4: #2f3e45;
    --simple-colors-default-theme-blue-grey-5: #40535b;
    --simple-colors-default-theme-blue-grey-6: #56707c;
    --simple-colors-default-theme-blue-grey-7: #718892;
    --simple-colors-default-theme-blue-grey-8: #7a8f98;
    --simple-colors-default-theme-blue-grey-9: #8d9fa7;
    --simple-colors-default-theme-blue-grey-10: #9badb6;
    --simple-colors-default-theme-blue-grey-11: #b1c5ce;
    --simple-colors-default-theme-blue-grey-12: #e7eff1;
  }

  :host {
    accent-color: var(--simple-colors-default-theme-accent-7);
  }

  :host([accent-color="grey"]) {
    --simple-colors-default-theme-accent-1: #ffffff;
    --simple-colors-default-theme-accent-2: #eeeeee;
    --simple-colors-default-theme-accent-3: #dddddd;
    --simple-colors-default-theme-accent-4: #cccccc;
    --simple-colors-default-theme-accent-5: #bbbbbb;
    --simple-colors-default-theme-accent-6: #999999;
    --simple-colors-default-theme-accent-7: #666666;
    --simple-colors-default-theme-accent-8: #444444;
    --simple-colors-default-theme-accent-9: #333333;
    --simple-colors-default-theme-accent-10: #222222;
    --simple-colors-default-theme-accent-11: #111111;
    --simple-colors-default-theme-accent-12: #000000;
    --simple-colors-fixed-theme-accent-1: #ffffff;
    --simple-colors-fixed-theme-accent-2: #eeeeee;
    --simple-colors-fixed-theme-accent-3: #dddddd;
    --simple-colors-fixed-theme-accent-4: #cccccc;
    --simple-colors-fixed-theme-accent-5: #bbbbbb;
    --simple-colors-fixed-theme-accent-6: #999999;
    --simple-colors-fixed-theme-accent-7: #666666;
    --simple-colors-fixed-theme-accent-8: #444444;
    --simple-colors-fixed-theme-accent-9: #333333;
    --simple-colors-fixed-theme-accent-10: #222222;
    --simple-colors-fixed-theme-accent-11: #111111;
    --simple-colors-fixed-theme-accent-12: #000000;
  }

  :host([dark][accent-color="grey"]) {
    --simple-colors-default-theme-accent-1: #000000;
    --simple-colors-default-theme-accent-2: #111111;
    --simple-colors-default-theme-accent-3: #222222;
    --simple-colors-default-theme-accent-4: #333333;
    --simple-colors-default-theme-accent-5: #444444;
    --simple-colors-default-theme-accent-6: #666666;
    --simple-colors-default-theme-accent-7: #999999;
    --simple-colors-default-theme-accent-8: #bbbbbb;
    --simple-colors-default-theme-accent-9: #cccccc;
    --simple-colors-default-theme-accent-10: #dddddd;
    --simple-colors-default-theme-accent-11: #eeeeee;
    --simple-colors-default-theme-accent-12: #ffffff;
  }

  :host([accent-color="red"]) {
    --simple-colors-default-theme-accent-1: #ffdddd;
    --simple-colors-default-theme-accent-2: #ffaeae;
    --simple-colors-default-theme-accent-3: #ff8f8f;
    --simple-colors-default-theme-accent-4: #ff7474;
    --simple-colors-default-theme-accent-5: #fd5151;
    --simple-colors-default-theme-accent-6: #ff2222;
    --simple-colors-default-theme-accent-7: #ee0000;
    --simple-colors-default-theme-accent-8: #ac0000;
    --simple-colors-default-theme-accent-9: #850000;
    --simple-colors-default-theme-accent-10: #670000;
    --simple-colors-default-theme-accent-11: #520000;
    --simple-colors-default-theme-accent-12: #3f0000;
    --simple-colors-fixed-theme-accent-1: #ffdddd;
    --simple-colors-fixed-theme-accent-2: #ffaeae;
    --simple-colors-fixed-theme-accent-3: #ff8f8f;
    --simple-colors-fixed-theme-accent-4: #ff7474;
    --simple-colors-fixed-theme-accent-5: #fd5151;
    --simple-colors-fixed-theme-accent-6: #ff2222;
    --simple-colors-fixed-theme-accent-7: #ee0000;
    --simple-colors-fixed-theme-accent-8: #ac0000;
    --simple-colors-fixed-theme-accent-9: #850000;
    --simple-colors-fixed-theme-accent-10: #670000;
    --simple-colors-fixed-theme-accent-11: #520000;
    --simple-colors-fixed-theme-accent-12: #3f0000;
  }

  :host([dark][accent-color="red"]) {
    --simple-colors-default-theme-accent-1: #3f0000;
    --simple-colors-default-theme-accent-2: #520000;
    --simple-colors-default-theme-accent-3: #670000;
    --simple-colors-default-theme-accent-4: #850000;
    --simple-colors-default-theme-accent-5: #ac0000;
    --simple-colors-default-theme-accent-6: #ee0000;
    --simple-colors-default-theme-accent-7: #ff2222;
    --simple-colors-default-theme-accent-8: #fd5151;
    --simple-colors-default-theme-accent-9: #ff7474;
    --simple-colors-default-theme-accent-10: #ff8f8f;
    --simple-colors-default-theme-accent-11: #ffaeae;
    --simple-colors-default-theme-accent-12: #ffdddd;
  }

  :host([accent-color="pink"]) {
    --simple-colors-default-theme-accent-1: #ffe6f1;
    --simple-colors-default-theme-accent-2: #ffa5cf;
    --simple-colors-default-theme-accent-3: #ff87c0;
    --simple-colors-default-theme-accent-4: #ff73b5;
    --simple-colors-default-theme-accent-5: #fd60aa;
    --simple-colors-default-theme-accent-6: #ff3996;
    --simple-colors-default-theme-accent-7: #da004e;
    --simple-colors-default-theme-accent-8: #b80042;
    --simple-colors-default-theme-accent-9: #980036;
    --simple-colors-default-theme-accent-10: #78002b;
    --simple-colors-default-theme-accent-11: #5a0020;
    --simple-colors-default-theme-accent-12: #440019;
    --simple-colors-fixed-theme-accent-1: #ffe6f1;
    --simple-colors-fixed-theme-accent-2: #ffa5cf;
    --simple-colors-fixed-theme-accent-3: #ff87c0;
    --simple-colors-fixed-theme-accent-4: #ff73b5;
    --simple-colors-fixed-theme-accent-5: #fd60aa;
    --simple-colors-fixed-theme-accent-6: #ff3996;
    --simple-colors-fixed-theme-accent-7: #da004e;
    --simple-colors-fixed-theme-accent-8: #b80042;
    --simple-colors-fixed-theme-accent-9: #980036;
    --simple-colors-fixed-theme-accent-10: #78002b;
    --simple-colors-fixed-theme-accent-11: #5a0020;
    --simple-colors-fixed-theme-accent-12: #440019;
  }

  :host([dark][accent-color="pink"]) {
    --simple-colors-default-theme-accent-1: #440019;
    --simple-colors-default-theme-accent-2: #5a0020;
    --simple-colors-default-theme-accent-3: #78002b;
    --simple-colors-default-theme-accent-4: #980036;
    --simple-colors-default-theme-accent-5: #b80042;
    --simple-colors-default-theme-accent-6: #da004e;
    --simple-colors-default-theme-accent-7: #ff3996;
    --simple-colors-default-theme-accent-8: #fd60aa;
    --simple-colors-default-theme-accent-9: #ff73b5;
    --simple-colors-default-theme-accent-10: #ff87c0;
    --simple-colors-default-theme-accent-11: #ffa5cf;
    --simple-colors-default-theme-accent-12: #ffe6f1;
  }

  :host([accent-color="purple"]) {
    --simple-colors-default-theme-accent-1: #fce6ff;
    --simple-colors-default-theme-accent-2: #f4affd;
    --simple-colors-default-theme-accent-3: #f394ff;
    --simple-colors-default-theme-accent-4: #f07cff;
    --simple-colors-default-theme-accent-5: #ed61ff;
    --simple-colors-default-theme-accent-6: #e200ff;
    --simple-colors-default-theme-accent-7: #a500ba;
    --simple-colors-default-theme-accent-8: #8a009b;
    --simple-colors-default-theme-accent-9: #6c0079;
    --simple-colors-default-theme-accent-10: #490052;
    --simple-colors-default-theme-accent-11: #33003a;
    --simple-colors-default-theme-accent-12: #200025;
    --simple-colors-fixed-theme-accent-1: #fce6ff;
    --simple-colors-fixed-theme-accent-2: #f4affd;
    --simple-colors-fixed-theme-accent-3: #f394ff;
    --simple-colors-fixed-theme-accent-4: #f07cff;
    --simple-colors-fixed-theme-accent-5: #ed61ff;
    --simple-colors-fixed-theme-accent-6: #e200ff;
    --simple-colors-fixed-theme-accent-7: #a500ba;
    --simple-colors-fixed-theme-accent-8: #8a009b;
    --simple-colors-fixed-theme-accent-9: #6c0079;
    --simple-colors-fixed-theme-accent-10: #490052;
    --simple-colors-fixed-theme-accent-11: #33003a;
    --simple-colors-fixed-theme-accent-12: #200025;
  }

  :host([dark][accent-color="purple"]) {
    --simple-colors-default-theme-accent-1: #200025;
    --simple-colors-default-theme-accent-2: #33003a;
    --simple-colors-default-theme-accent-3: #490052;
    --simple-colors-default-theme-accent-4: #6c0079;
    --simple-colors-default-theme-accent-5: #8a009b;
    --simple-colors-default-theme-accent-6: #a500ba;
    --simple-colors-default-theme-accent-7: #e200ff;
    --simple-colors-default-theme-accent-8: #ed61ff;
    --simple-colors-default-theme-accent-9: #f07cff;
    --simple-colors-default-theme-accent-10: #f394ff;
    --simple-colors-default-theme-accent-11: #f4affd;
    --simple-colors-default-theme-accent-12: #fce6ff;
  }

  :host([accent-color="deep-purple"]) {
    --simple-colors-default-theme-accent-1: #f3e4ff;
    --simple-colors-default-theme-accent-2: #ddacff;
    --simple-colors-default-theme-accent-3: #c97eff;
    --simple-colors-default-theme-accent-4: #bb63f9;
    --simple-colors-default-theme-accent-5: #b44aff;
    --simple-colors-default-theme-accent-6: #a931ff;
    --simple-colors-default-theme-accent-7: #7e00d8;
    --simple-colors-default-theme-accent-8: #5d009f;
    --simple-colors-default-theme-accent-9: #4c0081;
    --simple-colors-default-theme-accent-10: #3a0063;
    --simple-colors-default-theme-accent-11: #2a0049;
    --simple-colors-default-theme-accent-12: #1d0033;
    --simple-colors-fixed-theme-accent-1: #f3e4ff;
    --simple-colors-fixed-theme-accent-2: #ddacff;
    --simple-colors-fixed-theme-accent-3: #c97eff;
    --simple-colors-fixed-theme-accent-4: #bb63f9;
    --simple-colors-fixed-theme-accent-5: #b44aff;
    --simple-colors-fixed-theme-accent-6: #a931ff;
    --simple-colors-fixed-theme-accent-7: #7e00d8;
    --simple-colors-fixed-theme-accent-8: #5d009f;
    --simple-colors-fixed-theme-accent-9: #4c0081;
    --simple-colors-fixed-theme-accent-10: #3a0063;
    --simple-colors-fixed-theme-accent-11: #2a0049;
    --simple-colors-fixed-theme-accent-12: #1d0033;
  }

  :host([dark][accent-color="deep-purple"]) {
    --simple-colors-default-theme-accent-1: #1d0033;
    --simple-colors-default-theme-accent-2: #2a0049;
    --simple-colors-default-theme-accent-3: #3a0063;
    --simple-colors-default-theme-accent-4: #4c0081;
    --simple-colors-default-theme-accent-5: #5d009f;
    --simple-colors-default-theme-accent-6: #7e00d8;
    --simple-colors-default-theme-accent-7: #a931ff;
    --simple-colors-default-theme-accent-8: #b44aff;
    --simple-colors-default-theme-accent-9: #bb63f9;
    --simple-colors-default-theme-accent-10: #c97eff;
    --simple-colors-default-theme-accent-11: #ddacff;
    --simple-colors-default-theme-accent-12: #f3e4ff;
  }

  :host([accent-color="indigo"]) {
    --simple-colors-default-theme-accent-1: #e5ddff;
    --simple-colors-default-theme-accent-2: #c3b2ff;
    --simple-colors-default-theme-accent-3: #af97ff;
    --simple-colors-default-theme-accent-4: #9e82ff;
    --simple-colors-default-theme-accent-5: #9373ff;
    --simple-colors-default-theme-accent-6: #835fff;
    --simple-colors-default-theme-accent-7: #3a00ff;
    --simple-colors-default-theme-accent-8: #2801b0;
    --simple-colors-default-theme-accent-9: #20008c;
    --simple-colors-default-theme-accent-10: #160063;
    --simple-colors-default-theme-accent-11: #100049;
    --simple-colors-default-theme-accent-12: #0a0030;
    --simple-colors-fixed-theme-accent-1: #e5ddff;
    --simple-colors-fixed-theme-accent-2: #c3b2ff;
    --simple-colors-fixed-theme-accent-3: #af97ff;
    --simple-colors-fixed-theme-accent-4: #9e82ff;
    --simple-colors-fixed-theme-accent-5: #9373ff;
    --simple-colors-fixed-theme-accent-6: #835fff;
    --simple-colors-fixed-theme-accent-7: #3a00ff;
    --simple-colors-fixed-theme-accent-8: #2801b0;
    --simple-colors-fixed-theme-accent-9: #20008c;
    --simple-colors-fixed-theme-accent-10: #160063;
    --simple-colors-fixed-theme-accent-11: #100049;
    --simple-colors-fixed-theme-accent-12: #0a0030;
  }

  :host([dark][accent-color="indigo"]) {
    --simple-colors-default-theme-accent-1: #0a0030;
    --simple-colors-default-theme-accent-2: #100049;
    --simple-colors-default-theme-accent-3: #160063;
    --simple-colors-default-theme-accent-4: #20008c;
    --simple-colors-default-theme-accent-5: #2801b0;
    --simple-colors-default-theme-accent-6: #3a00ff;
    --simple-colors-default-theme-accent-7: #835fff;
    --simple-colors-default-theme-accent-8: #9373ff;
    --simple-colors-default-theme-accent-9: #9e82ff;
    --simple-colors-default-theme-accent-10: #af97ff;
    --simple-colors-default-theme-accent-11: #c3b2ff;
    --simple-colors-default-theme-accent-12: #e5ddff;
  }

  :host([accent-color="blue"]) {
    --simple-colors-default-theme-accent-1: #e2ecff;
    --simple-colors-default-theme-accent-2: #acc9ff;
    --simple-colors-default-theme-accent-3: #95baff;
    --simple-colors-default-theme-accent-4: #74a5ff;
    --simple-colors-default-theme-accent-5: #5892fd;
    --simple-colors-default-theme-accent-6: #4083ff;
    --simple-colors-default-theme-accent-7: #0059ff;
    --simple-colors-default-theme-accent-8: #0041bb;
    --simple-colors-default-theme-accent-9: #003494;
    --simple-colors-default-theme-accent-10: #002569;
    --simple-colors-default-theme-accent-11: #001947;
    --simple-colors-default-theme-accent-12: #001333;
    --simple-colors-fixed-theme-accent-1: #e2ecff;
    --simple-colors-fixed-theme-accent-2: #acc9ff;
    --simple-colors-fixed-theme-accent-3: #95baff;
    --simple-colors-fixed-theme-accent-4: #74a5ff;
    --simple-colors-fixed-theme-accent-5: #5892fd;
    --simple-colors-fixed-theme-accent-6: #4083ff;
    --simple-colors-fixed-theme-accent-7: #0059ff;
    --simple-colors-fixed-theme-accent-8: #0041bb;
    --simple-colors-fixed-theme-accent-9: #003494;
    --simple-colors-fixed-theme-accent-10: #002569;
    --simple-colors-fixed-theme-accent-11: #001947;
    --simple-colors-fixed-theme-accent-12: #001333;
  }

  :host([dark][accent-color="blue"]) {
    --simple-colors-default-theme-accent-1: #001333;
    --simple-colors-default-theme-accent-2: #001947;
    --simple-colors-default-theme-accent-3: #002569;
    --simple-colors-default-theme-accent-4: #003494;
    --simple-colors-default-theme-accent-5: #0041bb;
    --simple-colors-default-theme-accent-6: #0059ff;
    --simple-colors-default-theme-accent-7: #4083ff;
    --simple-colors-default-theme-accent-8: #5892fd;
    --simple-colors-default-theme-accent-9: #74a5ff;
    --simple-colors-default-theme-accent-10: #95baff;
    --simple-colors-default-theme-accent-11: #acc9ff;
    --simple-colors-default-theme-accent-12: #e2ecff;
  }

  :host([accent-color="light-blue"]) {
    --simple-colors-default-theme-accent-1: #cde8ff;
    --simple-colors-default-theme-accent-2: #a1d1ff;
    --simple-colors-default-theme-accent-3: #92c9ff;
    --simple-colors-default-theme-accent-4: #65b3ff;
    --simple-colors-default-theme-accent-5: #58adff;
    --simple-colors-default-theme-accent-6: #41a1ff;
    --simple-colors-default-theme-accent-7: #007ffc;
    --simple-colors-default-theme-accent-8: #0066ca;
    --simple-colors-default-theme-accent-9: #0055a8;
    --simple-colors-default-theme-accent-10: #003f7d;
    --simple-colors-default-theme-accent-11: #002850;
    --simple-colors-default-theme-accent-12: #001b36;
    --simple-colors-fixed-theme-accent-1: #cde8ff;
    --simple-colors-fixed-theme-accent-2: #a1d1ff;
    --simple-colors-fixed-theme-accent-3: #92c9ff;
    --simple-colors-fixed-theme-accent-4: #65b3ff;
    --simple-colors-fixed-theme-accent-5: #58adff;
    --simple-colors-fixed-theme-accent-6: #41a1ff;
    --simple-colors-fixed-theme-accent-7: #007ffc;
    --simple-colors-fixed-theme-accent-8: #0066ca;
    --simple-colors-fixed-theme-accent-9: #0055a8;
    --simple-colors-fixed-theme-accent-10: #003f7d;
    --simple-colors-fixed-theme-accent-11: #002850;
    --simple-colors-fixed-theme-accent-12: #001b36;
  }

  :host([dark][accent-color="light-blue"]) {
    --simple-colors-default-theme-accent-1: #001b36;
    --simple-colors-default-theme-accent-2: #002850;
    --simple-colors-default-theme-accent-3: #003f7d;
    --simple-colors-default-theme-accent-4: #0055a8;
    --simple-colors-default-theme-accent-5: #0066ca;
    --simple-colors-default-theme-accent-6: #007ffc;
    --simple-colors-default-theme-accent-7: #41a1ff;
    --simple-colors-default-theme-accent-8: #58adff;
    --simple-colors-default-theme-accent-9: #65b3ff;
    --simple-colors-default-theme-accent-10: #92c9ff;
    --simple-colors-default-theme-accent-11: #a1d1ff;
    --simple-colors-default-theme-accent-12: #cde8ff;
  }

  :host([accent-color="cyan"]) {
    --simple-colors-default-theme-accent-1: #ddf8ff;
    --simple-colors-default-theme-accent-2: #9beaff;
    --simple-colors-default-theme-accent-3: #77e2ff;
    --simple-colors-default-theme-accent-4: #33d4ff;
    --simple-colors-default-theme-accent-5: #1ccfff;
    --simple-colors-default-theme-accent-6: #00c9ff;
    --simple-colors-default-theme-accent-7: #009dc7;
    --simple-colors-default-theme-accent-8: #007999;
    --simple-colors-default-theme-accent-9: #005970;
    --simple-colors-default-theme-accent-10: #003f50;
    --simple-colors-default-theme-accent-11: #002c38;
    --simple-colors-default-theme-accent-12: #001a20;
    --simple-colors-fixed-theme-accent-1: #ddf8ff;
    --simple-colors-fixed-theme-accent-2: #9beaff;
    --simple-colors-fixed-theme-accent-3: #77e2ff;
    --simple-colors-fixed-theme-accent-4: #33d4ff;
    --simple-colors-fixed-theme-accent-5: #1ccfff;
    --simple-colors-fixed-theme-accent-6: #00c9ff;
    --simple-colors-fixed-theme-accent-7: #009dc7;
    --simple-colors-fixed-theme-accent-8: #007999;
    --simple-colors-fixed-theme-accent-9: #005970;
    --simple-colors-fixed-theme-accent-10: #003f50;
    --simple-colors-fixed-theme-accent-11: #002c38;
    --simple-colors-fixed-theme-accent-12: #001a20;
  }

  :host([dark][accent-color="cyan"]) {
    --simple-colors-default-theme-accent-1: #001a20;
    --simple-colors-default-theme-accent-2: #002c38;
    --simple-colors-default-theme-accent-3: #003f50;
    --simple-colors-default-theme-accent-4: #005970;
    --simple-colors-default-theme-accent-5: #007999;
    --simple-colors-default-theme-accent-6: #009dc7;
    --simple-colors-default-theme-accent-7: #00c9ff;
    --simple-colors-default-theme-accent-8: #1ccfff;
    --simple-colors-default-theme-accent-9: #33d4ff;
    --simple-colors-default-theme-accent-10: #77e2ff;
    --simple-colors-default-theme-accent-11: #9beaff;
    --simple-colors-default-theme-accent-12: #ddf8ff;
  }

  :host([accent-color="teal"]) {
    --simple-colors-default-theme-accent-1: #d9fff0;
    --simple-colors-default-theme-accent-2: #98ffd7;
    --simple-colors-default-theme-accent-3: #79ffcb;
    --simple-colors-default-theme-accent-4: #56ffbd;
    --simple-colors-default-theme-accent-5: #29ffac;
    --simple-colors-default-theme-accent-6: #00ff9c;
    --simple-colors-default-theme-accent-7: #009d75;
    --simple-colors-default-theme-accent-8: #007658;
    --simple-colors-default-theme-accent-9: #004e3a;
    --simple-colors-default-theme-accent-10: #003829;
    --simple-colors-default-theme-accent-11: #002a20;
    --simple-colors-default-theme-accent-12: #001b14;
    --simple-colors-fixed-theme-accent-1: #d9fff0;
    --simple-colors-fixed-theme-accent-2: #98ffd7;
    --simple-colors-fixed-theme-accent-3: #79ffcb;
    --simple-colors-fixed-theme-accent-4: #56ffbd;
    --simple-colors-fixed-theme-accent-5: #29ffac;
    --simple-colors-fixed-theme-accent-6: #00ff9c;
    --simple-colors-fixed-theme-accent-7: #009d75;
    --simple-colors-fixed-theme-accent-8: #007658;
    --simple-colors-fixed-theme-accent-9: #004e3a;
    --simple-colors-fixed-theme-accent-10: #003829;
    --simple-colors-fixed-theme-accent-11: #002a20;
    --simple-colors-fixed-theme-accent-12: #001b14;
  }

  :host([dark][accent-color="teal"]) {
    --simple-colors-default-theme-accent-1: #001b14;
    --simple-colors-default-theme-accent-2: #002a20;
    --simple-colors-default-theme-accent-3: #003829;
    --simple-colors-default-theme-accent-4: #004e3a;
    --simple-colors-default-theme-accent-5: #007658;
    --simple-colors-default-theme-accent-6: #009d75;
    --simple-colors-default-theme-accent-7: #00ff9c;
    --simple-colors-default-theme-accent-8: #29ffac;
    --simple-colors-default-theme-accent-9: #56ffbd;
    --simple-colors-default-theme-accent-10: #79ffcb;
    --simple-colors-default-theme-accent-11: #98ffd7;
    --simple-colors-default-theme-accent-12: #d9fff0;
  }

  :host([accent-color="green"]) {
    --simple-colors-default-theme-accent-1: #e1ffeb;
    --simple-colors-default-theme-accent-2: #acffc9;
    --simple-colors-default-theme-accent-3: #79ffa7;
    --simple-colors-default-theme-accent-4: #49ff88;
    --simple-colors-default-theme-accent-5: #24ff70;
    --simple-colors-default-theme-accent-6: #00f961;
    --simple-colors-default-theme-accent-7: #008c37;
    --simple-colors-default-theme-accent-8: #00762e;
    --simple-colors-default-theme-accent-9: #005a23;
    --simple-colors-default-theme-accent-10: #003d18;
    --simple-colors-default-theme-accent-11: #002a11;
    --simple-colors-default-theme-accent-12: #001d0c;
    --simple-colors-fixed-theme-accent-1: #e1ffeb;
    --simple-colors-fixed-theme-accent-2: #acffc9;
    --simple-colors-fixed-theme-accent-3: #79ffa7;
    --simple-colors-fixed-theme-accent-4: #49ff88;
    --simple-colors-fixed-theme-accent-5: #24ff70;
    --simple-colors-fixed-theme-accent-6: #00f961;
    --simple-colors-fixed-theme-accent-7: #008c37;
    --simple-colors-fixed-theme-accent-8: #00762e;
    --simple-colors-fixed-theme-accent-9: #005a23;
    --simple-colors-fixed-theme-accent-10: #003d18;
    --simple-colors-fixed-theme-accent-11: #002a11;
    --simple-colors-fixed-theme-accent-12: #001d0c;
  }

  :host([dark][accent-color="green"]) {
    --simple-colors-default-theme-accent-1: #001d0c;
    --simple-colors-default-theme-accent-2: #002a11;
    --simple-colors-default-theme-accent-3: #003d18;
    --simple-colors-default-theme-accent-4: #005a23;
    --simple-colors-default-theme-accent-5: #00762e;
    --simple-colors-default-theme-accent-6: #008c37;
    --simple-colors-default-theme-accent-7: #00f961;
    --simple-colors-default-theme-accent-8: #24ff70;
    --simple-colors-default-theme-accent-9: #49ff88;
    --simple-colors-default-theme-accent-10: #79ffa7;
    --simple-colors-default-theme-accent-11: #acffc9;
    --simple-colors-default-theme-accent-12: #e1ffeb;
  }

  :host([accent-color="light-green"]) {
    --simple-colors-default-theme-accent-1: #ebffdb;
    --simple-colors-default-theme-accent-2: #c7ff9b;
    --simple-colors-default-theme-accent-3: #b1ff75;
    --simple-colors-default-theme-accent-4: #a1fd5a;
    --simple-colors-default-theme-accent-5: #8efd38;
    --simple-colors-default-theme-accent-6: #6fff00;
    --simple-colors-default-theme-accent-7: #429d00;
    --simple-colors-default-theme-accent-8: #357f00;
    --simple-colors-default-theme-accent-9: #296100;
    --simple-colors-default-theme-accent-10: #1b3f00;
    --simple-colors-default-theme-accent-11: #143000;
    --simple-colors-default-theme-accent-12: #0d2000;
    --simple-colors-fixed-theme-accent-1: #ebffdb;
    --simple-colors-fixed-theme-accent-2: #c7ff9b;
    --simple-colors-fixed-theme-accent-3: #b1ff75;
    --simple-colors-fixed-theme-accent-4: #a1fd5a;
    --simple-colors-fixed-theme-accent-5: #8efd38;
    --simple-colors-fixed-theme-accent-6: #6fff00;
    --simple-colors-fixed-theme-accent-7: #429d00;
    --simple-colors-fixed-theme-accent-8: #357f00;
    --simple-colors-fixed-theme-accent-9: #296100;
    --simple-colors-fixed-theme-accent-10: #1b3f00;
    --simple-colors-fixed-theme-accent-11: #143000;
    --simple-colors-fixed-theme-accent-12: #0d2000;
  }

  :host([dark][accent-color="light-green"]) {
    --simple-colors-default-theme-accent-1: #0d2000;
    --simple-colors-default-theme-accent-2: #143000;
    --simple-colors-default-theme-accent-3: #1b3f00;
    --simple-colors-default-theme-accent-4: #296100;
    --simple-colors-default-theme-accent-5: #357f00;
    --simple-colors-default-theme-accent-6: #429d00;
    --simple-colors-default-theme-accent-7: #6fff00;
    --simple-colors-default-theme-accent-8: #8efd38;
    --simple-colors-default-theme-accent-9: #a1fd5a;
    --simple-colors-default-theme-accent-10: #b1ff75;
    --simple-colors-default-theme-accent-11: #c7ff9b;
    --simple-colors-default-theme-accent-12: #ebffdb;
  }

  :host([accent-color="lime"]) {
    --simple-colors-default-theme-accent-1: #f1ffd2;
    --simple-colors-default-theme-accent-2: #dfff9b;
    --simple-colors-default-theme-accent-3: #d4ff77;
    --simple-colors-default-theme-accent-4: #caff58;
    --simple-colors-default-theme-accent-5: #bdff2d;
    --simple-colors-default-theme-accent-6: #aeff00;
    --simple-colors-default-theme-accent-7: #649900;
    --simple-colors-default-theme-accent-8: #4d7600;
    --simple-colors-default-theme-accent-9: #3b5a00;
    --simple-colors-default-theme-accent-10: #293f00;
    --simple-colors-default-theme-accent-11: #223400;
    --simple-colors-default-theme-accent-12: #182400;
    --simple-colors-fixed-theme-accent-1: #f1ffd2;
    --simple-colors-fixed-theme-accent-2: #dfff9b;
    --simple-colors-fixed-theme-accent-3: #d4ff77;
    --simple-colors-fixed-theme-accent-4: #caff58;
    --simple-colors-fixed-theme-accent-5: #bdff2d;
    --simple-colors-fixed-theme-accent-6: #aeff00;
    --simple-colors-fixed-theme-accent-7: #649900;
    --simple-colors-fixed-theme-accent-8: #4d7600;
    --simple-colors-fixed-theme-accent-9: #3b5a00;
    --simple-colors-fixed-theme-accent-10: #293f00;
    --simple-colors-fixed-theme-accent-11: #223400;
    --simple-colors-fixed-theme-accent-12: #182400;
  }

  :host([dark][accent-color="lime"]) {
    --simple-colors-default-theme-accent-1: #182400;
    --simple-colors-default-theme-accent-2: #223400;
    --simple-colors-default-theme-accent-3: #293f00;
    --simple-colors-default-theme-accent-4: #3b5a00;
    --simple-colors-default-theme-accent-5: #4d7600;
    --simple-colors-default-theme-accent-6: #649900;
    --simple-colors-default-theme-accent-7: #aeff00;
    --simple-colors-default-theme-accent-8: #bdff2d;
    --simple-colors-default-theme-accent-9: #caff58;
    --simple-colors-default-theme-accent-10: #d4ff77;
    --simple-colors-default-theme-accent-11: #dfff9b;
    --simple-colors-default-theme-accent-12: #f1ffd2;
  }

  :host([accent-color="yellow"]) {
    --simple-colors-default-theme-accent-1: #ffffd5;
    --simple-colors-default-theme-accent-2: #ffffac;
    --simple-colors-default-theme-accent-3: #ffff90;
    --simple-colors-default-theme-accent-4: #ffff7c;
    --simple-colors-default-theme-accent-5: #ffff3a;
    --simple-colors-default-theme-accent-6: #f6f600;
    --simple-colors-default-theme-accent-7: #929100;
    --simple-colors-default-theme-accent-8: #787700;
    --simple-colors-default-theme-accent-9: #585700;
    --simple-colors-default-theme-accent-10: #454400;
    --simple-colors-default-theme-accent-11: #303000;
    --simple-colors-default-theme-accent-12: #242400;
    --simple-colors-fixed-theme-accent-1: #ffffd5;
    --simple-colors-fixed-theme-accent-2: #ffffac;
    --simple-colors-fixed-theme-accent-3: #ffff90;
    --simple-colors-fixed-theme-accent-4: #ffff7c;
    --simple-colors-fixed-theme-accent-5: #ffff3a;
    --simple-colors-fixed-theme-accent-6: #f6f600;
    --simple-colors-fixed-theme-accent-7: #929100;
    --simple-colors-fixed-theme-accent-8: #787700;
    --simple-colors-fixed-theme-accent-9: #585700;
    --simple-colors-fixed-theme-accent-10: #454400;
    --simple-colors-fixed-theme-accent-11: #303000;
    --simple-colors-fixed-theme-accent-12: #242400;
  }

  :host([dark][accent-color="yellow"]) {
    --simple-colors-default-theme-accent-1: #242400;
    --simple-colors-default-theme-accent-2: #303000;
    --simple-colors-default-theme-accent-3: #454400;
    --simple-colors-default-theme-accent-4: #585700;
    --simple-colors-default-theme-accent-5: #787700;
    --simple-colors-default-theme-accent-6: #929100;
    --simple-colors-default-theme-accent-7: #f6f600;
    --simple-colors-default-theme-accent-8: #ffff3a;
    --simple-colors-default-theme-accent-9: #ffff7c;
    --simple-colors-default-theme-accent-10: #ffff90;
    --simple-colors-default-theme-accent-11: #ffffac;
    --simple-colors-default-theme-accent-12: #ffffd5;
  }

  :host([accent-color="amber"]) {
    --simple-colors-default-theme-accent-1: #fff2d4;
    --simple-colors-default-theme-accent-2: #ffdf92;
    --simple-colors-default-theme-accent-3: #ffd677;
    --simple-colors-default-theme-accent-4: #ffcf5e;
    --simple-colors-default-theme-accent-5: #ffc235;
    --simple-colors-default-theme-accent-6: #ffc500;
    --simple-colors-default-theme-accent-7: #b28900;
    --simple-colors-default-theme-accent-8: #876800;
    --simple-colors-default-theme-accent-9: #614b00;
    --simple-colors-default-theme-accent-10: #413200;
    --simple-colors-default-theme-accent-11: #302500;
    --simple-colors-default-theme-accent-12: #221a00;
    --simple-colors-fixed-theme-accent-1: #fff2d4;
    --simple-colors-fixed-theme-accent-2: #ffdf92;
    --simple-colors-fixed-theme-accent-3: #ffd677;
    --simple-colors-fixed-theme-accent-4: #ffcf5e;
    --simple-colors-fixed-theme-accent-5: #ffc235;
    --simple-colors-fixed-theme-accent-6: #ffc500;
    --simple-colors-fixed-theme-accent-7: #b28900;
    --simple-colors-fixed-theme-accent-8: #876800;
    --simple-colors-fixed-theme-accent-9: #614b00;
    --simple-colors-fixed-theme-accent-10: #413200;
    --simple-colors-fixed-theme-accent-11: #302500;
    --simple-colors-fixed-theme-accent-12: #221a00;
  }

  :host([dark][accent-color="amber"]) {
    --simple-colors-default-theme-accent-1: #221a00;
    --simple-colors-default-theme-accent-2: #302500;
    --simple-colors-default-theme-accent-3: #413200;
    --simple-colors-default-theme-accent-4: #614b00;
    --simple-colors-default-theme-accent-5: #876800;
    --simple-colors-default-theme-accent-6: #b28900;
    --simple-colors-default-theme-accent-7: #ffc500;
    --simple-colors-default-theme-accent-8: #ffc235;
    --simple-colors-default-theme-accent-9: #ffcf5e;
    --simple-colors-default-theme-accent-10: #ffd677;
    --simple-colors-default-theme-accent-11: #ffdf92;
    --simple-colors-default-theme-accent-12: #fff2d4;
  }

  :host([accent-color="orange"]) {
    --simple-colors-default-theme-accent-1: #ffebd7;
    --simple-colors-default-theme-accent-2: #ffca92;
    --simple-colors-default-theme-accent-3: #ffbd75;
    --simple-colors-default-theme-accent-4: #ffb05c;
    --simple-colors-default-theme-accent-5: #ff9e36;
    --simple-colors-default-theme-accent-6: #ff9625;
    --simple-colors-default-theme-accent-7: #e56a00;
    --simple-colors-default-theme-accent-8: #ae5100;
    --simple-colors-default-theme-accent-9: #833d00;
    --simple-colors-default-theme-accent-10: #612d00;
    --simple-colors-default-theme-accent-11: #3d1c00;
    --simple-colors-default-theme-accent-12: #2c1400;
    --simple-colors-fixed-theme-accent-1: #ffebd7;
    --simple-colors-fixed-theme-accent-2: #ffca92;
    --simple-colors-fixed-theme-accent-3: #ffbd75;
    --simple-colors-fixed-theme-accent-4: #ffb05c;
    --simple-colors-fixed-theme-accent-5: #ff9e36;
    --simple-colors-fixed-theme-accent-6: #ff9625;
    --simple-colors-fixed-theme-accent-7: #e56a00;
    --simple-colors-fixed-theme-accent-8: #ae5100;
    --simple-colors-fixed-theme-accent-9: #833d00;
    --simple-colors-fixed-theme-accent-10: #612d00;
    --simple-colors-fixed-theme-accent-11: #3d1c00;
    --simple-colors-fixed-theme-accent-12: #2c1400;
  }

  :host([dark][accent-color="orange"]) {
    --simple-colors-default-theme-accent-1: #2c1400;
    --simple-colors-default-theme-accent-2: #3d1c00;
    --simple-colors-default-theme-accent-3: #612d00;
    --simple-colors-default-theme-accent-4: #833d00;
    --simple-colors-default-theme-accent-5: #ae5100;
    --simple-colors-default-theme-accent-6: #e56a00;
    --simple-colors-default-theme-accent-7: #ff9625;
    --simple-colors-default-theme-accent-8: #ff9e36;
    --simple-colors-default-theme-accent-9: #ffb05c;
    --simple-colors-default-theme-accent-10: #ffbd75;
    --simple-colors-default-theme-accent-11: #ffca92;
    --simple-colors-default-theme-accent-12: #ffebd7;
  }

  :host([accent-color="deep-orange"]) {
    --simple-colors-default-theme-accent-1: #ffe7e0;
    --simple-colors-default-theme-accent-2: #ffb299;
    --simple-colors-default-theme-accent-3: #ffa588;
    --simple-colors-default-theme-accent-4: #ff8a64;
    --simple-colors-default-theme-accent-5: #ff7649;
    --simple-colors-default-theme-accent-6: #ff6c3c;
    --simple-colors-default-theme-accent-7: #f53100;
    --simple-colors-default-theme-accent-8: #b92500;
    --simple-colors-default-theme-accent-9: #8a1c00;
    --simple-colors-default-theme-accent-10: #561100;
    --simple-colors-default-theme-accent-11: #3a0c00;
    --simple-colors-default-theme-accent-12: #240700;
    --simple-colors-fixed-theme-accent-1: #ffe7e0;
    --simple-colors-fixed-theme-accent-2: #ffb299;
    --simple-colors-fixed-theme-accent-3: #ffa588;
    --simple-colors-fixed-theme-accent-4: #ff8a64;
    --simple-colors-fixed-theme-accent-5: #ff7649;
    --simple-colors-fixed-theme-accent-6: #ff6c3c;
    --simple-colors-fixed-theme-accent-7: #f53100;
    --simple-colors-fixed-theme-accent-8: #b92500;
    --simple-colors-fixed-theme-accent-9: #8a1c00;
    --simple-colors-fixed-theme-accent-10: #561100;
    --simple-colors-fixed-theme-accent-11: #3a0c00;
    --simple-colors-fixed-theme-accent-12: #240700;
  }

  :host([dark][accent-color="deep-orange"]) {
    --simple-colors-default-theme-accent-1: #240700;
    --simple-colors-default-theme-accent-2: #3a0c00;
    --simple-colors-default-theme-accent-3: #561100;
    --simple-colors-default-theme-accent-4: #8a1c00;
    --simple-colors-default-theme-accent-5: #b92500;
    --simple-colors-default-theme-accent-6: #f53100;
    --simple-colors-default-theme-accent-7: #ff6c3c;
    --simple-colors-default-theme-accent-8: #ff7649;
    --simple-colors-default-theme-accent-9: #ff8a64;
    --simple-colors-default-theme-accent-10: #ffa588;
    --simple-colors-default-theme-accent-11: #ffb299;
    --simple-colors-default-theme-accent-12: #ffe7e0;
  }

  :host([accent-color="brown"]) {
    --simple-colors-default-theme-accent-1: #f0e2de;
    --simple-colors-default-theme-accent-2: #e5b8aa;
    --simple-colors-default-theme-accent-3: #c59485;
    --simple-colors-default-theme-accent-4: #b68373;
    --simple-colors-default-theme-accent-5: #ac7868;
    --simple-colors-default-theme-accent-6: #a47060;
    --simple-colors-default-theme-accent-7: #85574a;
    --simple-colors-default-theme-accent-8: #724539;
    --simple-colors-default-theme-accent-9: #5b3328;
    --simple-colors-default-theme-accent-10: #3b1e15;
    --simple-colors-default-theme-accent-11: #2c140e;
    --simple-colors-default-theme-accent-12: #200e09;
    --simple-colors-fixed-theme-accent-1: #f0e2de;
    --simple-colors-fixed-theme-accent-2: #e5b8aa;
    --simple-colors-fixed-theme-accent-3: #c59485;
    --simple-colors-fixed-theme-accent-4: #b68373;
    --simple-colors-fixed-theme-accent-5: #ac7868;
    --simple-colors-fixed-theme-accent-6: #a47060;
    --simple-colors-fixed-theme-accent-7: #85574a;
    --simple-colors-fixed-theme-accent-8: #724539;
    --simple-colors-fixed-theme-accent-9: #5b3328;
    --simple-colors-fixed-theme-accent-10: #3b1e15;
    --simple-colors-fixed-theme-accent-11: #2c140e;
    --simple-colors-fixed-theme-accent-12: #200e09;
  }

  :host([dark][accent-color="brown"]) {
    --simple-colors-default-theme-accent-1: #200e09;
    --simple-colors-default-theme-accent-2: #2c140e;
    --simple-colors-default-theme-accent-3: #3b1e15;
    --simple-colors-default-theme-accent-4: #5b3328;
    --simple-colors-default-theme-accent-5: #724539;
    --simple-colors-default-theme-accent-6: #85574a;
    --simple-colors-default-theme-accent-7: #a47060;
    --simple-colors-default-theme-accent-8: #ac7868;
    --simple-colors-default-theme-accent-9: #b68373;
    --simple-colors-default-theme-accent-10: #c59485;
    --simple-colors-default-theme-accent-11: #e5b8aa;
    --simple-colors-default-theme-accent-12: #f0e2de;
  }

  :host([accent-color="blue-grey"]) {
    --simple-colors-default-theme-accent-1: #e7eff1;
    --simple-colors-default-theme-accent-2: #b1c5ce;
    --simple-colors-default-theme-accent-3: #9badb6;
    --simple-colors-default-theme-accent-4: #8d9fa7;
    --simple-colors-default-theme-accent-5: #7a8f98;
    --simple-colors-default-theme-accent-6: #718892;
    --simple-colors-default-theme-accent-7: #56707c;
    --simple-colors-default-theme-accent-8: #40535b;
    --simple-colors-default-theme-accent-9: #2f3e45;
    --simple-colors-default-theme-accent-10: #1e282c;
    --simple-colors-default-theme-accent-11: #182023;
    --simple-colors-default-theme-accent-12: #0f1518;
    --simple-colors-fixed-theme-accent-1: #e7eff1;
    --simple-colors-fixed-theme-accent-2: #b1c5ce;
    --simple-colors-fixed-theme-accent-3: #9badb6;
    --simple-colors-fixed-theme-accent-4: #8d9fa7;
    --simple-colors-fixed-theme-accent-5: #7a8f98;
    --simple-colors-fixed-theme-accent-6: #718892;
    --simple-colors-fixed-theme-accent-7: #56707c;
    --simple-colors-fixed-theme-accent-8: #40535b;
    --simple-colors-fixed-theme-accent-9: #2f3e45;
    --simple-colors-fixed-theme-accent-10: #1e282c;
    --simple-colors-fixed-theme-accent-11: #182023;
    --simple-colors-fixed-theme-accent-12: #0f1518;
  }

  :host([dark][accent-color="blue-grey"]) {
    --simple-colors-default-theme-accent-1: #0f1518;
    --simple-colors-default-theme-accent-2: #182023;
    --simple-colors-default-theme-accent-3: #1e282c;
    --simple-colors-default-theme-accent-4: #2f3e45;
    --simple-colors-default-theme-accent-5: #40535b;
    --simple-colors-default-theme-accent-6: #56707c;
    --simple-colors-default-theme-accent-7: #718892;
    --simple-colors-default-theme-accent-8: #7a8f98;
    --simple-colors-default-theme-accent-9: #8d9fa7;
    --simple-colors-default-theme-accent-10: #9badb6;
    --simple-colors-default-theme-accent-11: #b1c5ce;
    --simple-colors-default-theme-accent-12: #e7eff1;
  }

  /* visually hidden, still read by screen readers */
  .sr-only {
    position: absolute;
    left: -10000px;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
`,He=function(o){return class extends o{static get styles(){let e=h("");return super.styles&&(e=super.styles),[e,ne]}render(){return m` <slot></slot>`}static get properties(){return{...super.properties,accentColor:{attribute:"accent-color",type:String,reflect:!0},dark:{name:"dark",type:Boolean,reflect:!0}}}constructor(){super(),this.accentColor="grey",this.dark=!1,this.colors=_.colors}static get tag(){return"simple-colors"}invertShade(e){return _.invertShade(e)}getColorInfo(e){return _.getColorInfo(e)}makeVariable(e="grey",t=1,a="default"){return _.makeVariable(e,t,a)}getContrastingColors(e,t,a){return _.getContrastingColors(e,t,a)}getContrastingShades(e,t,a,d){return _.getContrastingShades(e,t,a,d)}isContrastCompliant(e,t,a,d,l){return _.isContrastCompliant(e,t,a,d,l)}}};class Pe extends He(y){}globalThis.customElements.define(Pe.tag,Pe);/**
 * Copyright 2020 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */class Y extends y{static get tag(){return"simple-iconset"}constructor(){super(),this.iconsets={},this.iconlist=[],this.manifest={},this.needsHydrated=[],this.aliases={}}setAliases(e={}){this.aliases=e&&typeof e=="object"?{...e}:{},globalThis.dispatchEvent(new CustomEvent("simple-iconset-aliases"))}registerManifest(e){(e||[]).forEach(t=>{this.manifest[t.name]||(this.manifest[t.name]=t.icons||[],this.manifest[t.name].forEach(a=>{this.iconlist.push(`${t.name}:${a}`)}))})}registerIconset(e,t={}){if(typeof t=="object"?this.iconsets[e]={...t}:typeof t=="string"&&(this.iconsets[e]=t),this.needsHydrated.length>0){let a=[];this.needsHydrated.forEach((d,l)=>{typeof d.setSrcByIcon=="function"&&d.setSrcByIcon(this)&&a.push(l)}),a.reverse().forEach(d=>{this.needsHydrated.splice(d,1)})}}getIcon(e,t){let a=e.replaceAll("/","-").split(":");a.length===1&&(a=["icons",e]);const d=a.length===2?this.aliases[`${a[0]}:${a[1]}`]:null;if(typeof d=="string"){const l=d.split(":"),r=l.length===2?this.iconsets[l[0]]:null;if(typeof r=="string")return`${r}${l[1]}.svg`;if(r&&typeof r[l[1]]=="string")return r[l[1]]}if(a.length===2&&this.iconsets[a[0]]){if(typeof this.iconsets[a[0]]!="string"&&this.iconsets[a[0]][a[1]]&&typeof this.iconsets[a[0]][a[1]]!="function")return this.iconsets[a[0]][a[1]];if(a[1])return`${this.iconsets[a[0]]}${a[1]}.svg`}return t!==this&&t&&!this.needsHydrated.includes(t)&&this.needsHydrated.push(t),null}cancelHydration(e){for(let t=this.needsHydrated.length-1;t>=0;t--)this.needsHydrated[t]===e&&this.needsHydrated.splice(t,1)}}globalThis.customElements.define(Y.tag,Y),globalThis.SimpleIconset=globalThis.SimpleIconset||{},globalThis.SimpleIconset.requestAvailability=()=>(globalThis.SimpleIconset.instance==null&&globalThis.document&&globalThis.document.body?(globalThis.SimpleIconset.instance=globalThis.document.createElement("simple-iconset"),globalThis.document&&globalThis.document.body&&globalThis.document.body.appendChild(globalThis.SimpleIconset.instance)):!globalThis.SimpleIconset.instance&&globalThis.document&&(globalThis.SimpleIconset.instance=new Y),globalThis.SimpleIconset.instance);const G=typeof global<"u"?new Y:globalThis.SimpleIconset.requestAvailability();/**
 * Copyright 2020 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */["courseicons","hax","lrn","mdextra","mdi-social","editable-table","drawing","paper-audio-icons"].forEach(o=>{G.registerIconset(o,`${new URL("./simple-hax-iconset.js",import.meta.url).href}/../svgs/${o}/`)});/**
 * Copyright 2020 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const ce=new URL("./simple-icons.js",import.meta.url).href+"/../";["av","communication","device","editor","elmsln-custom","hardware","icons","image","maps","notification","places","social","loading"].forEach(o=>{G.registerIconset(o,`${ce}svgs/${o}/`)}),G.registerIconset("flags",`${ce}../../../node_modules/flag-icons/flags/4x3/`),G.registerIconset("flags1x1",`${ce}../../../node_modules/flag-icons/flags/1x1/`);/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const V=Object.freeze({sm:600,md:900,lg:1200,xl:1440}),me=Object.freeze({sm:640,md:840,lg:960}),pe=Object.freeze({rail:56,sm:240,md:300,lg:360}),Ge=Object.freeze({md:1200,lg:1440});/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */h`
  :root,
  :host {
    /* ===========================================
       FORM STATUS
       State of an answer or field in learning content and forms.
       Each state names a signal colour (border and icon), an ink colour
       (the status word), a background and a line style, so states read
       apart by line, icon and word as well as by colour. Correct and
       incorrect pair green with purple, which stays distinct for
       red-green colour blindness and differs in lightness.
       Each line style belongs to one meaning: solid is a plain or correct
       state, dotted is incorrect, double is an answer the reveal action
       showed, dashed is not available. A double line needs at least the
       --ddd-status-revealed-width to show as two lines, so revealed
       borders use that width.
       Usage: border: 2px var(--ddd-status-correct-line)
                var(--ddd-status-correct-signal);
       =========================================== */
    --ddd-status-default-signal: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
    --ddd-status-default-ink: light-dark(
      var(--ddd-theme-default-coalyGray),
      var(--ddd-theme-default-white)
    );
    --ddd-status-default-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-default-line: solid;
    --ddd-status-answered-signal: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-answered-ink: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-answered-bg: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-answered-line: solid;
    --ddd-status-correct-signal: light-dark(
      var(--ddd-theme-default-opportunityGreen),
      var(--ddd-theme-default-futureLime)
    );
    --ddd-status-correct-ink: light-dark(
      var(--ddd-theme-default-success),
      var(--ddd-theme-default-futureLime)
    );
    --ddd-status-correct-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-correct-line: solid;
    --ddd-status-incorrect-signal: light-dark(
      var(--ddd-theme-default-wonderPurple),
      var(--ddd-theme-default-athertonViolet)
    );
    --ddd-status-incorrect-ink: light-dark(
      var(--ddd-theme-default-wonderPurple),
      var(--ddd-theme-default-athertonViolet)
    );
    --ddd-status-incorrect-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-incorrect-line: dotted;
    --ddd-status-revealed-signal: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-revealed-ink: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-revealed-bg: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-status-revealed-line: double;
    --ddd-status-revealed-width: var(--ddd-border-size-md);
    --ddd-status-required-ink: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    --ddd-status-missing-signal: light-dark(
      var(--ddd-theme-default-error),
      var(--ddd-theme-default-errorLight)
    );
    --ddd-status-missing-ink: light-dark(
      var(--ddd-theme-default-error),
      var(--ddd-theme-default-errorLight)
    );
    --ddd-status-missing-bg: light-dark(
      var(--ddd-theme-default-errorLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-missing-line: solid;
    --ddd-status-disabled-signal: var(--ddd-theme-default-limestoneGray);
    --ddd-status-disabled-ink: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-limestoneGray)
    );
    --ddd-status-disabled-bg: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    --ddd-status-disabled-line: dashed;
  }
`;/**
 * Copyright 2024 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const It={content:"Content",assessment:"Assessment",quiz:"Quiz",submission:"Submission",lesson:"Lesson",module:"Module",task:"Task",activity:"Activity",project:"Project",practice:"Practice",unit:"Unit",objectives:"Learning Objectives",takeaways:"Key Takeaways"},Ht={connection:"Connection",knowledge:"Did You Know?",strategy:"Learning Strategy",discuss:"Discuss",listen:"Listen",make:"Make",observe:"Observe",present:"Present",read:"Read",reflect:"Reflect",research:"Research",watch:"Watch",write:"Write"},Pt={...Ht,...It},Ne={content:"blue-grey",assessment:"red",quiz:"blue",submission:"deep-purple",lesson:"purple",module:"red",task:"blue-grey",activity:"orange",project:"deep-orange",practice:"brown",unit:"light-green",objectives:"indigo",takeaways:"blue",connection:"green",knowledge:"cyan",strategy:"teal",discuss:"blue",listen:"purple",make:"orange",observe:"yellow",present:"light-blue",read:"lime",reflect:"amber",research:"deep-orange",watch:"pink",write:"deep-purple"};function Gt(o){switch(o){case"content":return"lrn:page";case"assessment":return"lrn:assessment";case"quiz":return"lrn:quiz";case"submission":return"icons:move-to-inbox";case"lesson":return"hax:lesson";case"module":return"hax:module";case"unit":return"hax:unit";case"task":return"hax:task";case"activity":return"hax:ticket";case"project":return"hax:bulletin-board";case"practice":return"hax:shovel";case"connection":return"courseicons:chem-connection";case"knowledge":return"courseicons:knowledge";case"strategy":return"courseicons:strategy";case"discuss":return"courseicons:strategy";case"listen":return"courseicons:listen";case"make":return"courseicons:strategy";case"observe":return"courseicons:strategy";case"present":return"courseicons:strategy";case"read":return"courseicons:strategy";case"reflect":return"courseicons:strategy";case"research":return"courseicons:strategy";case"watch":return"courseicons:strategy";case"write":return"lrn:write";case"takeaways":return"editor:format-list-bulleted"}return"courseicons:learning-objectives"}const K={primary:{0:"Pugh blue",1:"Beaver blue",2:"Nittany navy",3:"Potential midnight",4:"Coaly gray",5:"Limestone gray",6:"Slate gray",7:"Creek teal",8:"Sky blue",9:"Shrine tan",10:"Roar golden",11:"Original 87 pink",12:"Discovery coral",13:"Wonder purple",14:"Artherton violet",15:"Invent orange",16:"Keystone yellow",17:"Opportunity green",18:"Future lime",19:"Forest green",20:"Landgrant brown",21:"Global Neon",22:"Error",23:"Warning",24:"Info",25:"Success"},accent:{0:"Sky Max",1:"Slate Max",2:"Limestone Max",3:"Shrine Max",4:"Roar Max",5:"Creek Max",6:"White",7:"Error Light",8:"Warning Light",9:"Info Light",10:"Success Light",11:"Alert Immediate",12:"Alert Urgent",13:"Alert All Clear",14:"Alert Non Emergency"},margin:{center:"Center",xs:"X-Small",s:"Small",m:"Medium",l:"Large",xl:"X-Large"},padding:{xs:"X-Small",s:"Small",m:"Medium",l:"Large",xl:"X-Large"},border:{xs:"X-Small",sm:"Small",md:"Medium",lg:"Large"},"border-radius":{xs:"Rounded",md:"Rounder",xl:"Roundest"},"box-shadow":{sm:"Drop shadow"},"design-treatment":{vert:"Vertical line","horz-10p":"Horizontal line 10%","horz-25p":"Horizontal line 25%","horz-50p":"Horizontal line 50%","horz-full":"Horizontal line 100%","horz-md":"Horizontal line Medium","horz-lg":"Horizontal line Large",bg:"Background color","dropCap-sm":"Drop Cap - Small","dropCap-md":"Drop Cap - Medium","dropCap-lg":"Drop Cap - Large"},"font-family":{primary:"Roboto",secondary:"Roboto Slab",navigation:"Roboto Condensed"},"font-weight":{light:"Light",medium:"Medium",bold:"Bold"},"font-size":{"3xs":"Smaller",s:"Large",m:"Larger",l:"Largest"},"instructional-action":Pt},qe={primary:["22","23","24","25"],accent:["6","7","8","9","10","11","12","13","14"]};function Nt(o,e){const t=K[o],a=t&&t[e]!=null?t[e]:"";if(!a||!qe[o])return a;const d=globalThis.DesignSystemManager&&globalThis.DesignSystemManager.instance,l=d&&typeof d.activeColorNames=="function"?d.activeColorNames():null;return l?l[o]&&l[o][e]?l[o][e]:qe[o].includes(String(e))?a:`${o==="primary"?"Primary":"Accent"} ${e}`:a}function qt(o){return Object.keys(K[o]).map(e=>({value:e,html:["primary","accent"].includes(o)?m`<d-d-d-sample
            @click="${Ft}"
            type="${o}"
            option="${e}"
            tooltip
          ></d-d-d-sample>`:m`<d-d-d-sample type="${o}" option="${e}"></d-d-d-sample>`}))}function Ft(o){let e=o.target;globalThis.document.body.style.setProperty(`--ddd-sample-theme-${e.type}`,`var(--ddd-${e.type}-${e.option})`)}const Fe=Object.keys(Ne).map(o=>{let e=Ne[o];return h`
      [data-instructional-action="${u(o)}"] {
        --instructional-action-color: var(
          --simple-colors-default-theme-${u(e)}-8,
          ${u(e)}
        );
      }

      [data-instructional-action="${u(o)}"]::before {
        -webkit-mask-image: url("${u(G.getIcon(Gt(o)))}");
      }
    `}),Bt=["Roboto","Roboto Slab","Roboto Condensed"],Ut=h`
  :root,
  :host {
    /* base colors */
    --ddd-theme-default-beaverBlue: #1e407c;
    --ddd-theme-default-beaver70: rgba(30, 64, 124, 0.7);
    --ddd-theme-default-beaver80: rgba(30, 64, 124, 0.8);
    --ddd-theme-default-landgrantBrown: #6a3028;
    --ddd-theme-default-nittanyNavy: #001e44;
    --ddd-theme-default-navy40: rgba(0, 30, 68, 0.4);
    --ddd-theme-default-navy60: rgba(0, 30, 68, 0.6);
    --ddd-theme-default-navy65: rgba(0, 30, 68, 0.65);
    --ddd-theme-default-navy70: rgba(0, 30, 68, 0.7);
    --ddd-theme-default-navy80: rgba(0, 30, 68, 0.8);
    --ddd-theme-default-black: #000000;
    --ddd-theme-default-potentialMidnight: #000321;
    --ddd-theme-default-potential0: rgba(0, 3, 33, 0);
    --ddd-theme-default-potential50: rgba(0, 3, 33, 0.5);
    --ddd-theme-default-potential70: rgba(0, 3, 33, 0.7);
    --ddd-theme-default-potential75: rgba(0, 3, 33, 0.75);
    --ddd-theme-default-pughBlue: #96bee6;
    --ddd-theme-default-coalyGray: #262626;
    --ddd-theme-default-keystoneYellow: #ffd100;
    --ddd-theme-default-slateGray: #314d64;
    --ddd-theme-default-slateLight: #ccdae6;
    --ddd-theme-default-slateMaxLight: #eef3f7;
    --ddd-theme-default-skyBlue: #009cde;
    --ddd-theme-default-skyLight: #ccf0ff;
    --ddd-theme-default-skyMaxLight: #e6f7ff;
    --ddd-theme-default-limestoneGray: #a2aaad;
    --ddd-theme-default-limestoneLight: #e4e5e7;
    --ddd-theme-default-limestoneMaxLight: #f2f2f4;
    --ddd-theme-default-white: #ffffff;
    --ddd-theme-default-shrineLight: #f7f2ee;
    --ddd-theme-default-shrineMaxLight: #fdfbf5;
    --ddd-theme-default-creekTeal: #3ea39e;
    --ddd-theme-default-creekLight: #cfeceb;
    --ddd-theme-default-creekMaxLight: #edf8f7;
    --ddd-theme-default-shrineTan: #b88965;
    --ddd-theme-default-roarGolden: #bf8226;
    --ddd-theme-default-roarLight: #f9eddc;
    --ddd-theme-default-roarMaxlight: #fffaf2;
    --ddd-theme-default-forestGreen: #4a7729;
    --ddd-theme-default-athertonViolet: #ac8dce;
    --ddd-theme-default-original87Pink: #bc204b;
    --ddd-theme-default-discoveryCoral: #f2665e;
    --ddd-theme-default-futureLime: #99cc00;
    --ddd-theme-default-wonderPurple: #491d70;
    --ddd-theme-default-inventOrange: #e98300;
    --ddd-theme-default-opportunityGreen: #008755;
    --ddd-theme-default-globalNeon: #ebff00;
    --ddd-theme-default-accent: #96bee6;
    --ddd-theme-default-white85: rgba(255, 255, 255, 0.85);
    --ddd-theme-default-white65: rgba(255, 255, 255, 0.65);

    /* 
  base colors, cannot be modified by user; SimpleColors hijacks this
  
  Theme level color, components pick up hues of theme color
  
  User can override these colors with their own theme colors
  */

    /* functional colors */
    --ddd-theme-default-link: #005fa9;
    --ddd-theme-default-link80: rgba(0, 95, 169, 0.8);
    --ddd-theme-default-linkLight: #cce9ff;
    --ddd-theme-default-disabled: #f4f4f4;
    --ddd-theme-default-error: #5f2120;
    --ddd-theme-default-errorLight: #fdeded;
    --ddd-theme-default-warning: #663c00;
    --ddd-theme-default-warningLight: #fff4e5;
    --ddd-theme-default-info: #014361;
    --ddd-theme-default-infoLight: #e5f6fd;
    --ddd-theme-default-success: #1e4620;
    --ddd-theme-default-successLight: #edf7ed;
    --ddd-theme-default-alertImmediate: #f8d3de;
    --ddd-theme-default-alertUrgent: #fff6cc;
    --ddd-theme-default-alertAllClear: #f2ffcc;
    --ddd-theme-default-alertNonEmergency: #e6f7ff;
    --ddd-theme-default-background: #eff2f5;

    /* DDDSpecific: Define primary colors in RGB for use in rgba() */
    --ddd-primary-0-rgb: 150, 190, 230, 0.7; /* Pugh Blue */
    --ddd-primary-1-rgb: 30, 64, 124; /* Beaver Blue */
    --ddd-primary-2-rgb: 0, 30, 68; /* Nittany Navy */
    --ddd-primary-3-rgb: 0, 3, 33; /* Potential Midnight */
    --ddd-primary-4-rgb: 38, 38, 38; /* Coaly Gray */
    --ddd-primary-5-rgb: 162, 170, 173; /* Limestone Gray */
    --ddd-primary-6-rgb: 49, 77, 100; /* Slate Gray */
    --ddd-primary-7-rgb: 62, 163, 158; /* Creek Teal */
    --ddd-primary-8-rgb: 0, 156, 222; /* Sky Blue */
    --ddd-primary-9-rgb: 184, 137, 101; /* Shrine Tan */
    --ddd-primary-10-rgb: 191, 130, 38; /* Roar Golden */
    --ddd-primary-11-rgb: 188, 32, 75, 0.7; /* Original 87 Pink */
    --ddd-primary-12-rgb: 242, 102, 94; /* Discovery Coral */
    --ddd-primary-13-rgb: 73, 29, 112; /* Wonder Purple */
    --ddd-primary-14-rgb: 172, 141, 206; /* Atherton Violet */
    --ddd-primary-15-rgb: 233, 131, 0; /* Invent Orange */
    --ddd-primary-16-rgb: 255, 209, 0; /* Keystone Yellow */
    --ddd-primary-17-rgb: 0, 135, 85; /* Opportunity Green */
    --ddd-primary-18-rgb: 153, 204, 0; /* Future Lime */
    --ddd-primary-19-rgb: 74, 119, 41; /* Forest Green */
    --ddd-primary-20-rgb: 106, 48, 40; /* Landgrant Brown */
    --ddd-primary-21-rgb: 235, 255, 0; /* Global Neon */
    --ddd-primary-22-rgb: 95, 33, 32; /* Error */
    --ddd-primary-23-rgb: 102, 60, 0; /* Warning */
    --ddd-primary-24-rgb: 1, 67, 97; /* Info */
    --ddd-primary-25-rgb: 30, 70, 32; /* Success */

    /* primary colors */
    --ddd-primary-0: var(
      --ddd-theme-default-pughBlue
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-1: var(
      --ddd-theme-default-beaverBlue
    ); /* not enough contrast to black */
    --ddd-primary-2: var(
      --ddd-theme-default-nittanyNavy
    ); /* not enough contrast to black */
    --ddd-primary-3: var(
      --ddd-theme-default-potentialMidnight
    ); /* not enough contrast to black */
    --ddd-primary-4: var(
      --ddd-theme-default-coalyGray
    ); /* not enough contrast to black */
    --ddd-primary-5: var(
      --ddd-theme-default-limestoneGray
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-6: var(
      --ddd-theme-default-slateGray
    ); /* not enough contrast to black */
    --ddd-primary-7: var(
      --ddd-theme-default-creekTeal
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-8: var(
      --ddd-theme-default-skyBlue
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-9: var(
      --ddd-theme-default-shrineTan
    ); /* not enough contrast to accent-5 3, 1*/
    --ddd-primary-10: var(
      --ddd-theme-default-roarGolden
    ); /* not enough contrast to accent-0, accent-1, accent-2 */
    --ddd-primary-11: var(--ddd-theme-default-original87Pink);
    --ddd-primary-12: var(
      --ddd-theme-default-discoveryCoral
    ); /* not enough contrast to accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-13: var(
      --ddd-theme-default-wonderPurple
    ); /* not enough contrast to black */
    --ddd-primary-14: var(
      --ddd-theme-default-athertonViolet
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-15: var(
      --ddd-theme-default-inventOrange
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-16: var(
      --ddd-theme-default-keystoneYellow
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-17: var(--ddd-theme-default-opportunityGreen);
    --ddd-primary-18: var(
      --ddd-theme-default-futureLime
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-19: var(--ddd-theme-default-forestGreen);
    --ddd-primary-20: var(
      --ddd-theme-default-landgrantBrown
    ); /* not enough contrast to black */
    --ddd-primary-21: var(
      --ddd-theme-default-globalNeon
    ); /* not enough contrast to white, accent-0, accent-1, accent-2, accent-3, accent-4, accent-5 */
    --ddd-primary-22: var(--ddd-theme-default-error);
    --ddd-primary-23: var(--ddd-theme-default-warning);
    --ddd-primary-24: var(--ddd-theme-default-info);
    --ddd-primary-25: var(--ddd-theme-default-success);

    /* the text color paired with each primary: what reads on that color as
       a background. A design system bridge may remap a primary to a lighter
       or darker color, so the pair travels with it (--ddd-primary-N-on). */
    --ddd-primary-0-on: black;
    --ddd-primary-1-on: white;
    --ddd-primary-2-on: white;
    --ddd-primary-3-on: white;
    --ddd-primary-4-on: white;
    --ddd-primary-5-on: black;
    --ddd-primary-6-on: white;
    --ddd-primary-7-on: black;
    --ddd-primary-8-on: black;
    --ddd-primary-9-on: black;
    --ddd-primary-10-on: black;
    --ddd-primary-11-on: white;
    --ddd-primary-12-on: black;
    --ddd-primary-13-on: white;
    --ddd-primary-14-on: black;
    --ddd-primary-15-on: black;
    --ddd-primary-16-on: black;
    --ddd-primary-17-on: black;
    --ddd-primary-18-on: black;
    --ddd-primary-19-on: white;
    --ddd-primary-20-on: white;
    --ddd-primary-21-on: black;
    --ddd-primary-22-on: white;
    --ddd-primary-23-on: white;
    --ddd-primary-24-on: white;
    --ddd-primary-25-on: white;

    /* accent colors */

    --ddd-accent-0: var(--ddd-theme-default-skyMaxLight);
    --ddd-accent-1: var(--ddd-theme-default-slateMaxLight);
    --ddd-accent-2: var(--ddd-theme-default-limestoneMaxLight);
    --ddd-accent-3: var(--ddd-theme-default-shrineMaxLight);
    --ddd-accent-4: var(--ddd-theme-default-roarMaxlight);
    --ddd-accent-5: var(--ddd-theme-default-creekMaxLight);
    --ddd-accent-6: var(--ddd-theme-default-white);
    --ddd-accent-7: var(--ddd-theme-default-errorLight);
    --ddd-accent-8: var(--ddd-theme-default-warningLight);
    --ddd-accent-9: var(--ddd-theme-default-infoLight);
    --ddd-accent-10: var(--ddd-theme-default-successLight);
    --ddd-accent-11: var(--ddd-theme-default-alertImmediate);
    --ddd-accent-12: var(--ddd-theme-default-alertUrgent);
    --ddd-accent-13: var(--ddd-theme-default-alertAllClear);
    --ddd-accent-14: var(--ddd-theme-default-alertNonEmergency);

    /*fonts*/
    --ddd-font-primary: "Roboto", "Franklin Gothic Medium", Tahoma, sans-serif;
    --ddd-font-secondary: "Roboto Slab", serif;
    --ddd-font-navigation: "Roboto Condensed", sans-serif; /* navigation font */
    --ddd-font-mono:
      ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono",
      "Courier New", monospace; /* code, keyboard input, tabular data */
    --ddd-font-heading: var(
      --ddd-font-primary
    ); /* headings and block titles; a design system may give them their own face */

    /* font weights - generalized */
    --ddd-font-weight-light: 300;
    --ddd-font-weight-regular: 400; /* default weight for body */
    --ddd-font-weight-medium: 500;
    --ddd-font-weight-bold: 700; /* default weight for headers */
    --ddd-font-weight-black: 900;

    /* font sizes */
    --ddd-font-size-6xs: 12px;
    --ddd-font-size-5xs: 14px;
    --ddd-font-size-4xs: 16px;
    --ddd-font-size-3xs: 18px;
    --ddd-font-size-xxs: 20px; /* h6; body default via --ddd-theme-body-font-size */
    --ddd-font-size-xs: 22px; /* h5 */
    --ddd-font-size-s: 24px; /* h4 */
    --ddd-font-size-ms: 28px; /* h3 */
    --ddd-font-size-m: 32px; /* h2 */
    --ddd-font-size-ml: 36px;
    --ddd-font-size-l: 40px; /* h1 */
    --ddd-font-size-xl: 48px;
    --ddd-font-size-xxl: 56px;
    --ddd-font-size-3xl: 64px;
    --ddd-font-size-4xl: 72px;
    /* a mark set inside another glyph's box (a number in a grid cell, a
       count on a badge): relative, so it scales with the text it sits in */
    --ddd-font-size-annotation: 0.6em;

    --ddd-font-size-type1-s: 80px;
    --ddd-font-size-type1-m: 150px;
    --ddd-font-size-type1-l: 200px;

    /* global override font styles for light-dom content */
    --ddd-theme-h1-font-size: var(--ddd-font-size-l);
    --ddd-theme-h2-font-size: var(--ddd-font-size-m);
    --ddd-theme-h3-font-size: var(--ddd-font-size-ms);
    --ddd-theme-h4-font-size: var(--ddd-font-size-s);
    --ddd-theme-h5-font-size: var(--ddd-font-size-xs);
    --ddd-theme-h6-font-size: var(--ddd-font-size-xxs);
    --ddd-theme-body-font-size: var(--ddd-font-size-xxs);

    /* letter spacing */
    --ddd-ls-16-sm: 0.08px;
    --ddd-ls-18-sm: 0.09px;
    --ddd-ls-20-sm: 0.1px;
    --ddd-ls-22-sm: 0.11px;
    --ddd-ls-24-sm: 0.12px;
    --ddd-ls-28-sm: 0.14px;
    --ddd-ls-32-sm: 0.16px;
    --ddd-ls-36-sm: 0.18px;
    --ddd-ls-40-sm: 0.2px;
    --ddd-ls-48-sm: 0.24px;
    --ddd-ls-56-sm: 0.28px;
    --ddd-ls-64-sm: 0.32px;
    --ddd-ls-72-sm: 0.36px;
    --ddd-ls-16-lg: 0.24px;
    --ddd-ls-18-lg: 0.27px;
    --ddd-ls-20-lg: 0.3px;
    --ddd-ls-22-lg: 0.33px;
    --ddd-ls-24-lg: 0.36px;
    --ddd-ls-28-lg: 0.42px;
    --ddd-ls-32-lg: 0.48px;
    --ddd-ls-36-lg: 0.54px;
    --ddd-ls-40-lg: 0.6px;
    --ddd-ls-48-lg: 0.72px;
    --ddd-ls-56-lg: 0.84px;
    --ddd-ls-64-lg: 0.96px;
    --ddd-ls-72-lg: 1.08px;

    /* line height */
    --ddd-lh-120: 120%;
    --ddd-lh-140: 140%;
    --ddd-lh-150: 150%;
    --ddd-lh-170: 170%; /* long-form reading body copy */
    /* single-line UI: icon buttons, chips, badges, grid cells. Unitless so
       each child keeps the same ratio to its own font size */
    --ddd-lh-100: 1;

    /* spacing */
    --ddd-spacing-0: 0px;
    --ddd-spacing-1: 4px; /*  body default */
    --ddd-spacing-2: 8px;
    --ddd-spacing-3: 12px; /* h6 */
    --ddd-spacing-4: 16px; /* h5 */
    --ddd-spacing-5: 20px; /* h4 */
    --ddd-spacing-6: 24px; /* h3 */
    --ddd-spacing-7: 28px; /* h2 */
    --ddd-spacing-8: 32px; /* h1 */
    --ddd-spacing-9: 36px;
    --ddd-spacing-10: 40px;
    --ddd-spacing-11: 44px;
    --ddd-spacing-12: 48px;
    --ddd-spacing-13: 52px;
    --ddd-spacing-14: 56px;
    --ddd-spacing-15: 60px;
    --ddd-spacing-16: 64px;
    --ddd-spacing-17: 68px;
    --ddd-spacing-18: 72px;
    --ddd-spacing-19: 76px;
    --ddd-spacing-20: 80px;
    --ddd-spacing-21: 84px;
    --ddd-spacing-22: 88px;
    --ddd-spacing-23: 92px;
    --ddd-spacing-24: 96px;
    --ddd-spacing-25: 100px;
    --ddd-spacing-26: 104px;
    --ddd-spacing-27: 108px;
    --ddd-spacing-28: 112px;
    --ddd-spacing-29: 116px;
    --ddd-spacing-30: 120px;
    /* insets inside a grid cell that is a size container (crossword
       squares, game boards): a share of the cell's width, so marks and
       numbers stay in place as the cell grows or shrinks */
    --ddd-cell-inset-xs: 4cqi;
    --ddd-cell-inset-sm: 6cqi;
    --ddd-cell-inset-md: 10cqi;

    /* borders */
    --ddd-border-xs: 1px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-sm: 2px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-md: 3px solid var(--ddd-theme-default-limestoneLight);
    --ddd-border-lg: 4px solid var(--ddd-theme-default-limestoneLight);

    --ddd-border-size-xs: 1px;
    --ddd-border-size-sm: 2px;
    --ddd-border-size-md: 3px;
    --ddd-border-size-lg: 4px;

    --ddd-theme-header-border-thickness-0: 0px;
    --ddd-theme-header-border-thickness-xs: 1px;
    --ddd-theme-header-border-thickness-sm: 2px;
    --ddd-theme-header-border-thickness-md: 3px;
    --ddd-theme-header-border-thickness-lg: 4px;

    --ddd-theme-header-border-treatment-0: 0px;
    --ddd-theme-header-border-treatment-10p: 10%; /* good */
    --ddd-theme-header-border-treatment-25p: 25%; /* good */
    --ddd-theme-header-border-treatment-50p: 50%; /* good */
    --ddd-theme-header-border-treatment-75p: 75%;
    --ddd-theme-header-border-treatment-full: 100%; /* good */
    --ddd-theme-header-border-treatment-sm: 28px;
    --ddd-theme-header-border-treatment-md: 56px; /* good */
    --ddd-theme-header-border-treatment-lg: 84px; /* good */

    --ddd-theme-header-border-thickness: var(
      --ddd-theme-header-border-thickness-lg
    );
    --ddd-theme-header-border-color: var(--ddd-theme-primary);
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-lg
    );

    /* ===========================================
       DROP ZONES
       Consistent drag-and-drop visual feedback
       =========================================== */
    --ddd-drop-zone-outline-color: var(--ddd-theme-default-skyBlue, #009dc7);
    --ddd-drop-zone-outline-width: 2px;
    --ddd-drop-zone-outline-style: dashed;
    --ddd-drop-zone-outline-offset: 4px;
    --ddd-drop-zone-background-color: var(
      --ddd-theme-default-skyLight,
      #ccf0ff
    );
    --ddd-drop-zone-radius: var(--ddd-radius-xs);

    /* ===========================================
       BOX SHADOWS
       Elevation system for depth and hierarchy
       Usage: box-shadow: var(--ddd-boxShadow-md);
       =========================================== */
    --ddd-boxShadow-0: 0px 0px 0px 0px rgba(0, 0, 0, 0); /* No shadow */
    --ddd-boxShadow-sm: light-dark(
        rgba(0, 3, 33, 0.1),
        rgba(150, 190, 230, 0.08)
      )
      0px 4px 8px 0px; /* Subtle elevation */
    --ddd-boxShadow-md: light-dark(
        rgba(0, 3, 33, 0.15),
        rgba(150, 190, 230, 0.1)
      )
      0px 8px 16px 0px; /* Standard elevation */
    --ddd-boxShadow-lg: light-dark(
        rgba(0, 3, 33, 0.2),
        rgba(150, 190, 230, 0.12)
      )
      0px 12px 24px 0px; /* High elevation */
    --ddd-boxShadow-xl: light-dark(
        rgba(0, 3, 33, 0.25),
        rgba(150, 190, 230, 0.14)
      )
      0px 16px 32px 0px; /* Maximum elevation */

    /* ===========================================
       BREAKPOINTS
       Generated from DDDBreakpoints in lib/DDDLayout.js (the source of truth).
       CSS custom properties do NOT work inside media queries, so these
       properties are for reading from JS (getComputedStyle) and documentation.
       In media queries, import DDDBreakpoints and interpolate the number with
       unsafeCSS. Sizes are named by width, not device, so the same scale
       works for the viewport (themes) or an element's own width (grid-plate).
       =========================================== */
    --ddd-breakpoint-sm: ${u(V.sm)}px; /* narrow, phones */
    --ddd-breakpoint-md: ${u(V.md)}px; /* tablets, sidebar collapses below this */
    --ddd-breakpoint-lg: ${u(V.lg)}px; /* sidebar + content column + gutters fit */
    --ddd-breakpoint-xl: ${u(V.xl)}px; /* wide desktop */

    /* ===========================================
       LAYOUT
       Shared vocabulary for constructing themes and layout elements.
       Primitives are scales; the --ddd-theme-* aliases are what a theme
       sets (or overrides) to describe its regions, matching the
       --ddd-theme-header-border-* pattern.
       Usage: max-width: var(--ddd-theme-content-width);
              width: var(--ddd-theme-sidebar-width);
       =========================================== */
    --ddd-content-width-sm: ${u(me.sm)}px;
    --ddd-content-width-md: ${u(me.md)}px; /* de-facto theme default */
    --ddd-content-width-lg: ${u(me.lg)}px;

    --ddd-sidebar-width-rail: var(--ddd-spacing-14); /* collapsed, icons only */
    --ddd-sidebar-width-sm: ${u(pe.sm)}px;
    --ddd-sidebar-width-md: ${u(pe.md)}px; /* de-facto theme default */
    --ddd-sidebar-width-lg: ${u(pe.lg)}px;

    --ddd-container-width-md: ${u(Ge.md)}px;
    --ddd-container-width-lg: ${u(Ge.lg)}px;

    --ddd-theme-content-width: var(--ddd-content-width-md);
    --ddd-theme-sidebar-width: var(--ddd-sidebar-width-md);
    --ddd-theme-container-width: var(--ddd-container-width-md);
    --ddd-theme-layout-gutter: var(--ddd-spacing-6);

    /* grid: column gap and per-item spacing for grid-plate and card grids */
    --ddd-grid-gap: var(--ddd-spacing-4);
    --ddd-grid-item-spacing: var(--ddd-spacing-4);

    /* ===========================================
       BORDER RADIUS
       Corner rounding for consistent shape language
       Usage: border-radius: var(--ddd-radius-md);
       =========================================== */
    --ddd-radius-0: 0px; /* Sharp corners */
    --ddd-radius-xs: 4px; /* Subtle rounding */
    --ddd-radius-sm: 8px; /* Small rounding */
    --ddd-radius-md: 12px; /* Medium rounding */
    --ddd-radius-lg: 16px; /* Large rounding */
    --ddd-radius-xl: 20px; /* Extra large rounding */
    --ddd-radius-rounded: 100px; /* Pill shape */
    --ddd-radius-circle: 100%; /* Perfect circle */

    /* ===========================================
       GRADIENTS
       Pre-defined gradient patterns for consistent theming
       Usage: background: var(--ddd-theme-default-gradient-navBar);
       =========================================== */
    --ddd-theme-default-gradient-navBar: linear-gradient(
      90deg,
      rgb(0, 30, 68) 0%,
      rgb(0, 30, 68) 31%,
      rgb(30, 64, 124) 76%,
      rgb(0, 3, 33) 100%
    );
    --ddd-theme-default-gradient-footer: linear-gradient(
      rgb(30, 64, 124) 0%,
      rgb(0, 30, 68) 65%,
      rgb(0, 30, 68) 100%
    );
    --ddd-theme-default-gradient-newsFeature: linear-gradient(
      360deg,
      rgb(30, 64, 124) 20%,
      rgb(0, 156, 222) 100%
    );
    --ddd-theme-default-gradient-buttons: linear-gradient(
      rgb(0, 156, 222) 0%,
      rgb(30, 64, 124) 85%
    );
    --ddd-theme-default-gradient-hero: linear-gradient(
      360deg,
      rgba(0, 30, 68, 0.8) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-hero2: linear-gradient(
      360deg,
      rgb(0, 30, 68) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-antihero: linear-gradient(
      180deg,
      rgba(0, 30, 68, 0.8) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );
    --ddd-theme-default-gradient-antihero2: linear-gradient(
      180deg,
      rgb(0, 30, 68) 0%,
      rgba(0, 30, 68, 0.4) 50%,
      rgba(0, 3, 33, 0) 100%
    );

    /* ===========================================
       ICON SIZING
       Standard icon dimensions for consistent UI
       Usage: width: var(--ddd-icon-md); height: var(--ddd-icon-md);
       =========================================== */
    --ddd-icon-4xs: 16px; /* Ultra-tiny icons (micro indicators, status dots) */
    --ddd-icon-3xs: 20px; /* Tiny icons (badges, indicators) */
    --ddd-icon-xxs: 24px; /* Small inline icons */
    --ddd-icon-xs: 32px; /* Default inline icons */
    --ddd-icon-sm: 40px; /* Button icons */
    --ddd-icon-md: 48px; /* Navigation icons */
    --ddd-icon-lg: 56px; /* Header icons */
    --ddd-icon-xl: 64px; /* Feature icons */
    --ddd-icon-2xl: 72px; /* Hero icons */
    --ddd-icon-3xl: 84px; /* Large decorative icons */
    --ddd-icon-4xl: 96px; /* Massive hero icons */

    /* ===========================================
       Z-INDEX SCALE
       Layering system for proper element stacking, lowest to highest.
       Each layer must sit above the one before it: a tooltip or popover
       opened from inside a modal has to render on top of that modal.
       Pick the token by what the element is, not by its number, and keep
       a deliberate order inside a layer with calc(var(--ddd-z-toast) + n).
       Role by role: docs/stacking-order.md
       Usage: z-index: var(--ddd-z-modal);
       =========================================== */
    --ddd-z-base: 0; /* Base layer */
    --ddd-z-dropdown: 100; /* Dropdown menus */
    --ddd-z-sticky: 200; /* Sticky positioned elements */
    --ddd-z-overlay: 300; /* Background overlays */
    --ddd-z-modal: 10000; /* Modal dialogs and critical UI */
    --ddd-z-tooltip: 10100; /* Tooltips and popovers, above modals */
    --ddd-z-toast: 100000000; /* Always on top: toasts and the system UI beside them */

    /* ===========================================
       OPACITY SCALE
       Standardized transparency values (base 4)
       Usage: opacity: var(--ddd-opacity-60);
       =========================================== */
    --ddd-opacity-0: 0; /* Fully transparent */
    --ddd-opacity-20: 0.2; /* Very light */
    --ddd-opacity-40: 0.4; /* Light */
    --ddd-opacity-60: 0.6; /* Medium */
    --ddd-opacity-80: 0.8; /* Strong */
    --ddd-opacity-100: 1; /* Fully opaque */

    /* ===========================================
       BACKDROP
       The scrim behind a modal dialog or bottom sheet
       Usage: dialog::backdrop { background-color: var(--ddd-backdrop); }
       =========================================== */
    --ddd-backdrop: rgb(0 3 33 / 0.6);

    /* ===========================================
       ANIMATION TIMING
       Standard animation and transition durations
       Usage: transition: all var(--ddd-duration-normal) var(--ddd-timing-ease);
       =========================================== */
    --ddd-duration-fast: 150ms; /* Quick interactions (2x speed) */
    --ddd-duration-normal: 300ms; /* Standard transitions */
    --ddd-duration-slow: 600ms; /* Slow transitions (1/2 speed) */
    --ddd-timing-ease: cubic-bezier(
      0.4,
      0,
      0.2,
      1
    ); /* Material design easing */
    /* easing by intent: things arriving decelerate, things leaving
       accelerate, emphasized is for larger moves that should feel deliberate */
    --ddd-timing-enter: cubic-bezier(
      0,
      0,
      0.2,
      1
    ); /* decelerate, elements entering */
    --ddd-timing-exit: cubic-bezier(
      0.4,
      0,
      1,
      1
    ); /* accelerate, elements leaving */
    --ddd-timing-emphasized: cubic-bezier(
      0.2,
      0,
      0,
      1
    ); /* large or deliberate moves */
    --ddd-timing-linear: linear; /* progress, spinners, continuous loops */
    /* for prefers-reduced-motion: near-zero rather than 0ms so transitionend
       still fires for code that waits on it */
    --ddd-duration-reduced: 0.01ms;

    /* ===========================================
       FOCUS SYSTEM
       Standardized focus indicators for accessibility
       Usage: outline: var(--ddd-focus-ring); outline-offset: var(--ddd-focus-offset);
       =========================================== */
    /* link blue on light surfaces, linkLight on dark ones: the dark blue
       ring is under 3:1 against dark pages (WCAG 1.4.11) */
    --ddd-focus-ring: 2px solid
      light-dark(
        var(--ddd-theme-default-link),
        var(--ddd-theme-default-linkLight)
      ); /* Focus ring style */
    --ddd-focus-offset: 2px; /* Focus ring offset distance */

    /* ===========================================
       TEXT FIELD HEIGHTS
       Standard heights for single-line inputs and selects;
       use as minimums for multi-line textareas
       Usage: height: var(--ddd-textfield-height-md);
       =========================================== */
    --ddd-textfield-height-sm: 40px; /* compact - clears the WCAG 2.5.8 AA 24px minimum */
    --ddd-textfield-height-md: 48px; /* default - 48px tap target, clears the WCAG 2.5.5 AAA 44px minimum */
    --ddd-textfield-height-lg: 56px; /* large - Material standard field height */

    /* ===========================================
       CONTROL SIZES AND TOUCH TARGETS
       Heights for buttons and other single-line controls. sm/md/lg match the
       text field heights so a button lines up with the field beside it.
       Interactive targets should never be smaller than --ddd-target-min.
       A control built to the touch target (a mobile menu button, a round
       footer button) takes --ddd-target-comfortable for its height, and for
       its width too when it is a square or a circle: 44px sits between sm
       and md, so it is named for what it is instead of a size letter.
       Usage: min-height: var(--ddd-control-height-md);
              min-width: var(--ddd-target-min);
              height: var(--ddd-target-comfortable, 44px);
       =========================================== */
    --ddd-control-height-xs: 32px; /* dense toolbars only */
    --ddd-control-height-sm: 40px; /* matches --ddd-textfield-height-sm */
    --ddd-control-height-md: 48px; /* default, matches --ddd-textfield-height-md */
    --ddd-control-height-lg: 56px; /* matches --ddd-textfield-height-lg */
    --ddd-target-min: 24px; /* WCAG 2.5.8 AA minimum target size */
    --ddd-target-comfortable: 44px; /* WCAG 2.5.5 AAA, preferred for touch; also the height of a control sized to the touch target */

    /* component tokens: a design system can say cards are square while
       buttons are pills. Each defaults to what the element used before the
       token existed, so nothing changes until a bridge maps one. Blocks
       with a deliberate design of their own (stop-note) have none. */
    --ddd-card-radius: var(--ddd-radius-xl);
    --ddd-card-padding: var(--ddd-surface-padding, var(--ddd-spacing-4));
    --ddd-card-border-width: var(--ddd-border-size-sm);
    --ddd-card-shadow: var(--ddd-boxShadow-sm);
    --ddd-card-background: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-control-radius: var(--ddd-radius-xs);
    /* control height has no DDD value: buttons size themselves by padding,
       as they always have. initial leaves it unset so var() fallbacks
       apply; a bridge sets it when its system fixes button height. */
    --ddd-control-height: initial;
    --ddd-tag-radius: var(--ddd-radius-rounded);

    /* ===========================================
       DENSITY (semantic spacing)
       Named roles for the spacing a design system tunes: surface padding,
       the gap between stacked blocks, inline gaps, control padding. Each
       defaults to the DDD scale step blocks already use, so nothing moves
       until a design system bridge answers it; the scales stay fixed.
       Usage: padding: var(--ddd-surface-padding);
              margin-block: var(--ddd-stack-gap);
       =========================================== */
    --ddd-surface-padding: var(
      --ddd-spacing-4
    ); /* cards, callouts, collapse bodies */
    --ddd-surface-padding-lg: var(
      --ddd-spacing-6
    ); /* hero and feature surfaces */
    --ddd-stack-gap: var(--ddd-spacing-4); /* space between stacked blocks */
    --ddd-inline-gap: var(
      --ddd-spacing-2
    ); /* icon and label, button groups, chips */
    --ddd-control-padding-inline: var(--ddd-spacing-4); /* buttons and inputs */

    /* ===========================================
       MEDIA CONTROL
       The round play / pause button laid over decorative background
       motion, such as a hero video. Motion that plays on its own for more
       than five seconds needs a visible way to stop it (WCAG 2.2.2).
       Usage: inline-size: var(--ddd-media-control-size);
              inset-inline-end: var(--ddd-media-control-inset);
       =========================================== */
    --ddd-media-control-size: var(--ddd-control-height-md);
    --ddd-media-control-bg: var(--ddd-theme-default-navy80);
    --ddd-media-control-bg-hover: var(--ddd-theme-default-nittanyNavy);
    --ddd-media-control-color: var(--ddd-theme-default-white);
    --ddd-media-control-border: 2px solid var(--ddd-theme-default-white65);
    --ddd-media-control-focus-ring: 3px solid
      var(--ddd-theme-default-keystoneYellow);
    --ddd-media-control-inset: var(--ddd-spacing-4);
    --ddd-media-control-radius: var(--ddd-radius-circle);

    /* ===========================================
       INTERACTION STATES
       Opacity of a state layer drawn over a control (usually currentColor)
       for hover / focus / pressed / selected, plus the disabled opacity.
       Disabled matches the 0.5 the monorepo already uses.
       Usage: opacity: var(--ddd-state-disabled-opacity);
       =========================================== */
    --ddd-state-hover-opacity: 0.08;
    --ddd-state-focus-opacity: 0.12;
    --ddd-state-pressed-opacity: 0.12;
    --ddd-state-selected-opacity: 0.16;
    --ddd-state-disabled-opacity: 0.5;

    /* ===========================================
       READING MEASURE
       Comfortable line lengths for running text, in characters.
       Usage: max-width: var(--ddd-theme-measure);
       Opt-in for authored content: data-measure (or data-measure="sm|md|lg")
       on a block of running text or on the container around it.
       =========================================== */
    --ddd-measure-sm: 45ch;
    --ddd-measure-md: 65ch; /* default for body copy */
    --ddd-measure-lg: 80ch;
    --ddd-theme-measure: var(--ddd-measure-md);

    /* ===========================================
       EYEBROW
       A short label above a heading (kicker). Mark it up as a p with
       data-eyebrow inside an hgroup with the heading, so it stays out of
       the document outline. Letter spacing is its own value because the
       --ddd-ls-* steps are tuned for mixed case and read tight in uppercase.
       On a dark surface, set --ddd-eyebrow-color to
       var(--ddd-eyebrow-color-on-dark).
       Usage: <p data-eyebrow>For the glory</p>
       =========================================== */
    --ddd-eyebrow-font-family: var(--ddd-font-navigation);
    --ddd-eyebrow-font-size: var(--ddd-font-size-4xs);
    --ddd-eyebrow-font-weight: var(--ddd-font-weight-bold);
    --ddd-eyebrow-letter-spacing: 0.12em;
    /* small uppercase labels (block type labels, chips, tags): half the
       eyebrow's tracking, for text that sits inside a component */
    --ddd-label-letter-spacing: 0.06em;
    --ddd-eyebrow-line-height: var(--ddd-lh-120);
    --ddd-eyebrow-text-transform: uppercase;
    --ddd-eyebrow-color: light-dark(
      var(--ddd-theme-default-beaverBlue),
      var(--ddd-theme-default-pughBlue)
    );
    --ddd-eyebrow-color-on-dark: var(--ddd-theme-default-pughBlue);
    --ddd-eyebrow-gap: var(--ddd-spacing-2);

    /* ===========================================
       ASPECT RATIOS
       Usage: aspect-ratio: var(--ddd-aspect-video);
       =========================================== */
    --ddd-aspect-video: 16 / 9;
    --ddd-aspect-standard: 4 / 3;
    --ddd-aspect-square: 1 / 1;

    /* ===========================================
       LOADING / SKELETON
       Placeholders shown while content loads, so the layout holds its shape
       and nothing jumps when the real content arrives. Put aria-busy="true"
       on the region and one role="status" line that says what is loading;
       the skeleton blocks themselves are presentational.
       Usage: <span data-skeleton="text"></span>
              <span data-skeleton="media"></span>
       =========================================== */
    --ddd-skeleton-base: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-slateGray)
    );
    --ddd-skeleton-shine: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      rgba(150, 190, 230, 0.25)
    );
    --ddd-skeleton-radius: var(--ddd-radius-xs);
    --ddd-skeleton-duration: 1.4s;
    --ddd-skeleton-text-height: 0.8em;

    /* ===========================================
       RANGE PIN LIFT
       The track of a scrubber bends up into a bump under its pin while
       the pin is grabbed (pointer down or keyboard focus), so you can see
       where you are and that you have hold of it, and on touch the bump
       shows above the fingertip. Space for the bump is always reserved so
       nothing jumps. For long-track scrubbers only (media seek bars), not
       short sliders, settings, or read-only progress.
       Usage: <simple-range-input lift></simple-range-input>
       A design system without a lift sets --ddd-range-lift-height and
       --ddd-range-lift-height-coarse to 0px.
       =========================================== */
    --ddd-range-lift-height: var(--ddd-spacing-3); /* fine pointers */
    --ddd-range-lift-height-coarse: var(
      --ddd-spacing-6
    ); /* touch: clears a fingertip */
    --ddd-range-lift-width: var(--ddd-spacing-16); /* width of the bump */
    --ddd-range-lift-rest: 0; /* share of the lift shown at rest, 0 to 1 */
    --ddd-range-lift-duration: var(--ddd-duration-fast); /* rise and settle */

    --simple-modal-content-container-color: light-dark(
      var(--ddd-primary-4),
      var(--ddd-accent-6)
    );
    --simple-modal-content-container-background: light-dark(
      var(--ddd-accent-6),
      var(--ddd-primary-4)
    );

    --simple-tooltip-opacity: 1;
    --simple-tooltip-delay-in: 0;
    --simple-tooltip-duration-in: 300ms;
    --simple-tooltip-duration-out: 0;
    --simple-tooltip-border-radius: 0;
    --simple-tooltip-font-size: var(--ddd-font-size-4xs);
  }
`,jt=h`
  :root {
    color-scheme: light dark;
    scroll-behavior: smooth;
    font-family: var(--ddd-font-primary);
    font-size: var(--ddd-theme-body-font-size);
    font-weight: var(--ddd-font-weight-regular);
    letter-spacing: normal;
  }
  /* a site's own light / dark choice wins over the system's, all the way
     out to the window (the system can be dark while the site is light) */
  :root:has(> body.dark-mode),
  body.dark-mode .haxcms-theme-element,
  body.dark-mode {
    color-scheme: only dark;
  }
  :root:has(> body.light-mode),
  body.light-mode .haxcms-theme-element,
  body.light-mode {
    color-scheme: only light;
  }
  /* a footnote whose element has not loaded (or never will) still reads as
     a note where it was written, instead of running into the sentence */
  a11y-footnote:not(:defined) {
    font-size: 0.85em;
  }
  a11y-footnote:not(:defined)::before {
    content: " [";
  }
  a11y-footnote:not(:defined)::after {
    content: "]";
  }
`,Be=h`
  /* basic width operation, not great but not terrible */
  @media (min-width: 600px) {
    [data-width="25"] {
      width: 25%;
    }
    [data-width="50"] {
      width: 50%;
    }
    [data-width="75"] {
      width: 75%;
    }
    [data-width="100"] {
      width: 100%;
    }
  }

  /* Float positioning for larger devices */
  @media (min-width: 1440px) {
    [data-float-position="left"] {
      float: left;
      margin: var(--ddd-spacing-8) var(--ddd-spacing-8) 0 var(--ddd-spacing-4);
    }
    [data-float-position="right"] {
      float: right;
      margin: var(--ddd-spacing-8) var(--ddd-spacing-4) 0 var(--ddd-spacing-8);
    }
    [data-hax-ray][data-float-position]:focus-within::after,
    [data-hax-ray][data-float-position]:hover::after {
      content: "Floating item";
      position: absolute;
      white-space: nowrap;
      font-style: normal;
      position: absolute;
      padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
      color: var(--ddd-theme-font-color, var(--ddd-theme-default-white, #fff));
      background-color: var(--ddd-theme-default-info, rgba(175, 184, 193, 0.2));
      font-size: var(--ddd-theme-body-font-size);
      font-weight: var(--ddd-font-weight-regular);
      border-radius: var(--ddd-radius-xs);
      right: var(--ddd-spacing-4);
      left: unset;
      margin-top: -16px;
    }
    [data-hax-ray][data-float-position="left"]:focus-within::after,
    [data-hax-ray][data-float-position="left"]:hover::after {
      left: var(--ddd-spacing-4);
      right: unset;
    }
  }

  /* basic text operations, not DDD specific persay */
  [data-text-align="left"] {
    text-align: left;
  }
  [data-text-align="center"] {
    text-align: center;
  }
  [data-text-align="right"] {
    text-align: right;
  }
  [data-text-align="justify"] {
    text-align: justify;
  }
`,Xt=h`
  /* skeleton placeholders while content loads, see LOADING tokens */
  [data-skeleton] {
    display: block;
    background-color: var(--ddd-skeleton-base);
    background-image: linear-gradient(
      90deg,
      transparent 0%,
      var(--ddd-skeleton-shine) 50%,
      transparent 100%
    );
    background-size: 200% 100%;
    background-repeat: no-repeat;
    border-radius: var(--ddd-skeleton-radius);
    color: transparent;
    animation: ddd-skeleton var(--ddd-skeleton-duration) var(--ddd-timing-ease)
      infinite;
  }
  [data-skeleton="text"] {
    height: var(--ddd-skeleton-text-height);
    margin-block: calc((1lh - var(--ddd-skeleton-text-height)) / 2);
  }
  [data-skeleton="media"] {
    aspect-ratio: var(--ddd-aspect-video);
    max-width: 100%;
  }
  [data-skeleton="circle"] {
    aspect-ratio: var(--ddd-aspect-square);
    border-radius: var(--ddd-radius-circle);
  }
  @keyframes ddd-skeleton {
    from {
      background-position: 150% 0;
    }
    to {
      background-position: -50% 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    [data-skeleton] {
      animation: none;
      background-image: none;
    }
  }
`,Ue=h`
  /* eyebrow: short uppercase label above a heading, see EYEBROW tokens */
  [data-eyebrow] {
    font-family: var(--ddd-eyebrow-font-family);
    font-size: var(--ddd-eyebrow-font-size);
    font-weight: var(--ddd-eyebrow-font-weight);
    letter-spacing: var(--ddd-eyebrow-letter-spacing);
    line-height: var(--ddd-eyebrow-line-height);
    text-transform: var(--ddd-eyebrow-text-transform);
    color: var(--ddd-eyebrow-color);
    margin: 0 0 var(--ddd-eyebrow-gap);
  }
  [data-eyebrow="slash"]::after {
    content: " //";
    opacity: var(--ddd-opacity-80);
  }
  [data-eyebrow] + :is(h1, h2, h3, h4, h5, h6) {
    margin-top: 0;
  }

  /* reading measure: opt-in cap on line length, see READING MEASURE tokens.
     On a block of running text it caps that block. On a container it caps
     the running text directly inside it; media, tables and grids keep the
     full width. Nothing is capped unless the attribute is set. */
  :is(p, ul, ol, dl, blockquote, h1, h2, h3, h4, h5, h6)[data-measure],
  [data-measure] > :is(p, ul, ol, dl, blockquote, h1, h2, h3, h4, h5, h6) {
    max-width: var(--ddd-theme-measure);
  }
  [data-measure="sm"] {
    --ddd-theme-measure: var(--ddd-measure-sm);
  }
  [data-measure="md"] {
    --ddd-theme-measure: var(--ddd-measure-md);
  }
  [data-measure="lg"] {
    --ddd-theme-measure: var(--ddd-measure-lg);
  }

  [data-primary] {
    --lowContrast-override: unset;
    --ddd-theme-bgContrast: unset;
    --ddd-theme-primary: var(--ddd-primary-0);
  }
  [data-primary="0"] {
    --ddd-theme-primary: var(--ddd-primary-0);
    --ddd-theme-on-primary: var(--ddd-primary-0-on);
    --lowContrast-override: var(--ddd-primary-0-on);
  }
  [data-primary="1"] {
    --ddd-theme-primary: var(--ddd-primary-1);
    --ddd-theme-on-primary: var(--ddd-primary-1-on);
    --ddd-theme-bgContrast: var(--ddd-primary-1-on);
  }
  [data-primary="2"] {
    --ddd-theme-primary: var(--ddd-primary-2);
    --ddd-theme-on-primary: var(--ddd-primary-2-on);
    --ddd-theme-bgContrast: var(--ddd-primary-2-on);
  }
  [data-primary="3"] {
    --ddd-theme-primary: var(--ddd-primary-3);
    --ddd-theme-on-primary: var(--ddd-primary-3-on);
    --ddd-theme-bgContrast: var(--ddd-primary-3-on);
  }
  [data-primary="4"] {
    --ddd-theme-primary: var(--ddd-primary-4);
    --ddd-theme-on-primary: var(--ddd-primary-4-on);
    --ddd-theme-bgContrast: var(--ddd-primary-4-on);
  }
  [data-primary="5"] {
    --ddd-theme-primary: var(--ddd-primary-5);
    --ddd-theme-on-primary: var(--ddd-primary-5-on);
    --lowContrast-override: var(--ddd-primary-5-on);
  }
  [data-primary="6"] {
    --ddd-theme-primary: var(--ddd-primary-6);
    --ddd-theme-on-primary: var(--ddd-primary-6-on);
    --ddd-theme-bgContrast: var(--ddd-primary-6-on);
  }
  [data-primary="7"] {
    --ddd-theme-primary: var(--ddd-primary-7);
    --ddd-theme-on-primary: var(--ddd-primary-7-on);
    --lowContrast-override: var(--ddd-primary-7-on);
  }
  [data-primary="8"] {
    --ddd-theme-primary: var(--ddd-primary-8);
    --ddd-theme-on-primary: var(--ddd-primary-8-on);
    --lowContrast-override: var(--ddd-primary-8-on);
  }
  [data-primary="9"] {
    --ddd-theme-primary: var(--ddd-primary-9);
    --ddd-theme-on-primary: var(--ddd-primary-9-on);
    --lowContrast-override: var(--ddd-primary-9-on);
  }
  [data-primary="10"] {
    --ddd-theme-primary: var(--ddd-primary-10);
    --ddd-theme-on-primary: var(--ddd-primary-10-on);
    --lowContrast-override: var(--ddd-primary-10-on);
  }
  [data-primary="11"] {
    --ddd-theme-primary: var(--ddd-primary-11);
    --ddd-theme-on-primary: var(--ddd-primary-11-on);
    --ddd-theme-bgContrast: var(--ddd-primary-11-on);
  }
  [data-primary="12"] {
    --ddd-theme-primary: var(--ddd-primary-12);
    --ddd-theme-on-primary: var(--ddd-primary-12-on);
    --lowContrast-override: var(--ddd-primary-12-on);
  }
  [data-primary="13"] {
    --ddd-theme-primary: var(--ddd-primary-13);
    --ddd-theme-on-primary: var(--ddd-primary-13-on);
    --ddd-theme-bgContrast: var(--ddd-primary-13-on);
  }
  [data-primary="14"] {
    --ddd-theme-primary: var(--ddd-primary-14);
    --ddd-theme-on-primary: var(--ddd-primary-14-on);
    --lowContrast-override: var(--ddd-primary-14-on);
  }
  [data-primary="15"] {
    --ddd-theme-primary: var(--ddd-primary-15);
    --ddd-theme-on-primary: var(--ddd-primary-15-on);
    --lowContrast-override: var(--ddd-primary-15-on);
  }
  [data-primary="16"] {
    --ddd-theme-primary: var(--ddd-primary-16);
    --ddd-theme-on-primary: var(--ddd-primary-16-on);
    --lowContrast-override: var(--ddd-primary-16-on);
  }
  [data-primary="17"] {
    --ddd-theme-primary: var(--ddd-primary-17);
    --ddd-theme-on-primary: var(--ddd-primary-17-on);
    --lowContrast-override: var(--ddd-primary-17-on);
  }
  [data-primary="18"] {
    --ddd-theme-primary: var(--ddd-primary-18);
    --ddd-theme-on-primary: var(--ddd-primary-18-on);
    --lowContrast-override: var(--ddd-primary-18-on);
  }
  [data-primary="19"] {
    --ddd-theme-primary: var(--ddd-primary-19);
    --ddd-theme-on-primary: var(--ddd-primary-19-on);
    --ddd-theme-bgContrast: var(--ddd-primary-19-on);
  }
  [data-primary="20"] {
    --ddd-theme-primary: var(--ddd-primary-20);
    --ddd-theme-on-primary: var(--ddd-primary-20-on);
    --ddd-theme-bgContrast: var(--ddd-primary-20-on);
  }
  [data-primary="21"] {
    --ddd-theme-primary: var(--ddd-primary-21);
    --ddd-theme-on-primary: var(--ddd-primary-21-on);
    --lowContrast-override: var(--ddd-primary-21-on);
  }
  [data-primary="22"] {
    --ddd-theme-primary: var(--ddd-primary-22);
    --ddd-theme-on-primary: var(--ddd-primary-22-on);
    --ddd-theme-bgContrast: var(--ddd-primary-22-on);
  }
  [data-primary="23"] {
    --ddd-theme-primary: var(--ddd-primary-23);
    --ddd-theme-on-primary: var(--ddd-primary-23-on);
    --ddd-theme-bgContrast: var(--ddd-primary-23-on);
  }
  [data-primary="24"] {
    --ddd-theme-primary: var(--ddd-primary-24);
    --ddd-theme-on-primary: var(--ddd-primary-24-on);
    --ddd-theme-bgContrast: var(--ddd-primary-24-on);
  }
  [data-primary="25"] {
    --ddd-theme-primary: var(--ddd-primary-25);
    --ddd-theme-on-primary: var(--ddd-primary-25-on);
    --ddd-theme-bgContrast: var(--ddd-primary-25-on);
  }

  /* accent color */
  [data-accent] {
    --ddd-theme-colorContrast: black;
  }
  [data-accent="0"] {
    --ddd-theme-accent: var(--ddd-accent-0);
  }
  [data-accent="1"] {
    --ddd-theme-accent: var(--ddd-accent-1);
  }
  [data-accent="2"] {
    --ddd-theme-accent: var(--ddd-accent-2);
  }
  [data-accent="3"] {
    --ddd-theme-accent: var(--ddd-accent-3);
  }
  [data-accent="4"] {
    --ddd-theme-accent: var(--ddd-accent-4);
  }
  [data-accent="5"] {
    --ddd-theme-accent: var(--ddd-accent-5);
  }
  [data-accent="6"] {
    --ddd-theme-accent: var(--ddd-accent-6);
  }
  [data-accent="7"] {
    --ddd-theme-accent: var(--ddd-accent-7);
  }
  [data-accent="8"] {
    --ddd-theme-accent: var(--ddd-accent-8);
  }
  [data-accent="9"] {
    --ddd-theme-accent: var(--ddd-accent-9);
  }
  [data-accent="10"] {
    --ddd-theme-accent: var(--ddd-accent-10);
  }
  [data-accent="11"] {
    --ddd-theme-accent: var(--ddd-accent-11);
  }
  [data-accent="12"] {
    --ddd-theme-accent: var(--ddd-accent-12);
  }
  [data-accent="13"] {
    --ddd-theme-accent: var(--ddd-accent-13);
  }
  [data-accent="14"] {
    --ddd-theme-accent: var(--ddd-accent-14);
  }

  [data-primary="19"][data-accent="11"],
  [data-primary="11"][data-accent="11"] {
    --lowContrast-override: black;
  }

  /* font family */

  [data-font-family="primary"] {
    font-family: var(--ddd-font-primary);
  }
  [data-font-family="secondary"] {
    font-family: var(--ddd-font-secondary);
  }
  [data-font-family="navigation"] {
    font-family: var(--ddd-font-navigation);
  }

  /* font weight */

  [data-font-weight="light"] {
    font-weight: var(--ddd-font-weight-light);
  }
  [data-font-weight="regular"] {
    font-weight: var(--ddd-font-weight-regular);
  }
  [data-font-weight="medium"] {
    font-weight: var(--ddd-font-weight-medium);
  }
  [data-font-weight="bold"] {
    font-weight: var(--ddd-font-weight-bold);
  }
  [data-font-weight="black"] {
    font-weight: var(--ddd-font-weight-black);
  }

  /* font size */
  /* normal line height if we are letting use mess w/ font size */
  [data-font-size] {
    line-height: normal;
  }
  [data-font-size="6xs"] {
    font-size: var(--ddd-font-size-6xs);
  }
  [data-font-size="5xs"] {
    font-size: var(--ddd-font-size-5xs);
  }
  [data-font-size="4xs"] {
    font-size: var(--ddd-font-size-4xs);
  }
  [data-font-size="3xs"] {
    font-size: var(--ddd-font-size-3xs);
  }
  [data-font-size="xxs"] {
    font-size: var(--ddd-font-size-xxs);
  }
  [data-font-size="xs"] {
    font-size: var(--ddd-font-size-xs);
  }
  [data-font-size="s"] {
    font-size: var(--ddd-font-size-s);
  }
  [data-font-size="ms"] {
    font-size: var(--ddd-font-size-ms);
  }
  [data-font-size="m"] {
    font-size: var(--ddd-font-size-m);
  }
  [data-font-size="ml"] {
    font-size: var(--ddd-font-size-ml);
  }
  [data-font-size="l"] {
    font-size: var(--ddd-font-size-l);
  }
  [data-font-size="xl"] {
    font-size: var(--ddd-font-size-xl);
  }
  [data-font-size="xxl"] {
    font-size: var(--ddd-font-size-xxl);
  }
  [data-font-size="3xl"] {
    font-size: var(--ddd-font-size-3xl);
  }
  [data-font-size="4xl"] {
    font-size: var(--ddd-font-size-4xl);
  }
  [data-font-size="type1-s"] {
    font-size: var(--ddd-font-size-type1-s);
  }
  [data-font-size="type1-m"] {
    font-size: var(--ddd-font-size-type1-m);
  }
  [data-font-size="type1-l"] {
    font-size: var(--ddd-font-size-type1-l);
  }
  /* padding spacing in content, only apply above small screens */
  @media (min-width: 600px) {
    [data-design-treatment="bg"][data-padding="xs"],
    [data-accent][data-padding="xs"],
    [data-padding="xs"] {
      padding: var(--ddd-spacing-2);
    }
    [data-design-treatment="bg"][data-padding="s"],
    [data-accent][data-padding="s"],
    [data-padding="s"] {
      padding: var(--ddd-spacing-4);
    }
    [data-design-treatment="bg"][data-padding="m"],
    [data-accent][data-padding="m"],
    [data-padding="m"] {
      padding: var(--ddd-spacing-8);
    }
    [data-design-treatment="bg"][data-padding="l"],
    [data-accent][data-padding="l"],
    [data-padding="l"] {
      padding: var(--ddd-spacing-12);
    }
    [data-design-treatment="bg"][data-padding="xl"],
    [data-accent][data-padding="xl"],
    [data-padding="xl"] {
      padding: var(--ddd-spacing-16);
    }
    /* margin spacing */
    [data-margin="center"] {
      margin-left: auto;
      margin-right: auto;
    }
    [data-margin="xs"] {
      margin: var(--ddd-spacing-2);
    }
    [data-margin="s"] {
      margin: var(--ddd-spacing-4);
    }
    [data-margin="m"] {
      margin: var(--ddd-spacing-8);
    }
    [data-margin="l"] {
      margin: var(--ddd-spacing-12);
    }
    [data-margin="xl"] {
      margin: var(--ddd-spacing-16);
    }
  }

  /* border width */
  p[data-border],
  blockquote[data-border],
  ol[data-border],
  ul[data-border],
  div[data-border] [data-border] {
    border-color: var(--ddd-theme-primary);
  }
  [data-border="xs"] {
    border: var(--ddd-border-xs);
    --ddd-theme-border-size: var(--ddd-border-size-xs);
  }
  [data-border="sm"] {
    border: var(--ddd-border-sm);
    --ddd-theme-border-size: var(--ddd-border-size-sm);
  }
  [data-border="md"] {
    border: var(--ddd-border-md);
    --ddd-theme-border-size: var(--ddd-border-size-md);
  }
  [data-border="lg"] {
    border: var(--ddd-border-lg);
    --ddd-theme-border-size: var(--ddd-border-size-lg);
  }

  /* border-radius */
  [data-border-radius="xs"] {
    border-radius: var(--ddd-radius-xs);
  }
  [data-border-radius="sm"] {
    border-radius: var(--ddd-radius-sm);
  }
  [data-border-radius="md"] {
    border-radius: var(--ddd-radius-md);
  }
  [data-border-radius="lg"] {
    border-radius: var(--ddd-radius-lg);
  }
  [data-border-radius="xl"] {
    border-radius: var(--ddd-radius-xl);
  }

  /* box-shadow */
  [data-box-shadow="sm"] {
    box-shadow: var(--ddd-boxShadow-sm);
  }
  [data-box-shadow="md"] {
    box-shadow: var(--ddd-boxShadow-md);
  }
  [data-box-shadow="lg"] {
    box-shadow: var(--ddd-boxShadow-lg);
  }
  [data-box-shadow="xl"] {
    box-shadow: var(--ddd-boxShadow-xl);
  }
`,Wt=[u(Be.cssText+Ue.cssText),...Fe],je=h`
  /* helper class for accessibility of screen reader only content;
     lives here so every DDDSuper-based element ships it through
     super.styles without a separate styles-package import */
  .sr-only {
    position: absolute;
    left: -10000px;
    inset-inline-start: -10000px;
    inset-inline-end: initial;
    top: auto;
    width: 1px;
    height: 1px;
    overflow: hidden;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--ddd-font-heading, var(--ddd-font-primary));
    font-weight: var(--ddd-font-weight-bold);
    line-height: normal;
    letter-spacing: normal;
  }

  h1 {
    margin: var(--ddd-spacing-12) 0 var(--ddd-spacing-8);
  }
  h2,
  h3,
  h4,
  h5,
  h6 {
    margin: var(--ddd-spacing-8) 0 var(--ddd-spacing-4);
    padding: 0;
  }
  h1 + h2,
  h1 + h3,
  h1 + h4,
  h1 + h5,
  h1 + h6,
  h2 + h3,
  h2 + h4,
  h2 + h5,
  h2 + h6,
  h3 + h4,
  h3 + h5,
  h3 + h6,
  h4 + h5,
  h4 + h6,
  h5 + h6 {
    margin-top: 0;
  }
  h1 {
    font-size: var(--ddd-theme-h1-font-size);
  }
  h2 {
    font-size: var(--ddd-theme-h2-font-size);
  }
  h3 {
    font-size: var(--ddd-theme-h3-font-size);
  }
  h4 {
    font-size: var(--ddd-theme-h4-font-size);
  }
  h5 {
    font-size: var(--ddd-theme-h5-font-size);
  }
  h6 {
    font-size: var(--ddd-theme-h6-font-size);
  }
  h1 + p,
  h2 + p,
  h3 + p,
  h4 + p,
  h5 + p,
  h6 + p {
    margin-top: 0;
  }
  p {
    margin: var(--ddd-spacing-6) 0;
  }
  dl {
    padding: var(--ddd-spacing-6);
    margin: 0;
    border: var(--ddd-border-sm);
    display: block;
    min-height: inherit;
  }
  dt {
    font-weight: var(--ddd-font-weight-bold);
    font-size: var(--ddd-theme-h6-font-size);
    display: block;
    min-height: inherit;
    padding: var(--ddd-spacing-1);
  }
  dd {
    margin-bottom: var(--ddd-spacing-4);
    margin-inline-start: var(--ddd-spacing-8);
    display: block;
    min-height: inherit;
    padding: var(--ddd-spacing-1);
  }

  p[data-accent],
  blockquote[data-accent],
  ol[data-accent],
  ul[data-accent],
  div[data-accent] {
    color: light-dark(currentcolor, var(--ddd-theme-colorContrast));
    border: var(--ddd-border-sm);
    border-color: var(--ddd-theme-primary);
    border-width: var(--ddd-theme-border-size);
    background-color: var(--ddd-theme-accent);
  }
  p[data-accent]:not([data-padding]),
  blockquote[data-accent]:not([data-padding]),
  ol[data-accent]:not([data-padding]),
  ul[data-accent]:not([data-padding]),
  div[data-accent]:not([data-padding]),
  p[data-border]:not([data-padding]),
  blockquote[data-border]:not([data-padding]),
  ol[data-border]:not([data-padding]),
  ul[data-border]:not([data-padding]),
  div[data-border]:not([data-padding]) {
    padding: var(--ddd-surface-padding-lg, var(--ddd-spacing-6));
  }
  /* room for the markers inside an accent box; the :is() matches the
     specificity of the surface padding rules above so this wins whether or
     not the list sets data-padding */
  ol[data-accent]:is([data-padding], :not([data-padding])),
  ul[data-accent]:is([data-padding], :not([data-padding])) {
    padding-inline-start: var(--ddd-spacing-9);
  }
  /* p uniformity but ignore if either is in a slot */
  p:not([slot]) + p:not([slot]) {
    margin-top: 0;
  }

  /* heading presets */
  h1.type1 {
    font-size: var(--ddd-font-size-type1-s);
    font-weight: var(--ddd-font-weight-black);
    display: flex;
    text-align: center;
    justify-content: center;
    width: 100%;
    color: var(--ddd-theme-default-white);
    flex-wrap: nowrap;
    overflow-wrap: normal;
    text-wrap: wrap;
  }
  @media (min-width: 768px) {
    h1.type1 {
      font-size: var(--ddd-font-size-type1-m);
    }
  }
  @media (min-width: 1080px) {
    h1.type1 {
      font-size: var(--ddd-font-size-type1-l);
    }
  }

  h2.type2 {
    font-size: var(--ddd-font-size-4xl);
    color: var(--ddd-theme-default-beaverBlue);
  }
  .h2 > hr {
    width: 84px;
    border-width: 4px;
    margin-top: var(--ddd-spacing-6);
  }
  h2.type3 {
    font-size: var(--ddd-font-size-xxl);
    color: var(--ddd-theme-default-nittanyNavy);
  }

  a,
  a:any-link,
  a:-webkit-any-link {
    line-break: auto;
    font-weight: var(--ddd-font-weight-bold);
    text-decoration: none;
    background-color: var(--ddd-theme-accent);
  }
  body a,
  body a:any-link,
  body a:-webkit-any-link {
    color: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-colorContrast, var(--ddd-theme-default-linkLight))
    );
  }
  @media (prefers-color-scheme: dark) {
    body a,
    body a:any-link,
    body a:-webkit-any-link {
      text-decoration: underline;
    }
  }
  body.dark-mode a,
  body.dark-mode a:any-link,
  body.dark-mode a:-webkit-any-link {
    text-decoration: underline;
  }
  a:hover {
    text-decoration: underline;
    cursor: pointer;
  }

  thead[data-primary] tr th {
    background-color: var(--ddd-theme-primary);
    color: var(--lowContrast-override, var(--ddd-theme-bgContrast, inherit));
    border-color: inherit;
  }

  table[data-primary] tbody > tr:nth-child(odd),
  table[data-primary] > tr:nth-child(odd) {
    background-color: var(--ddd-theme-primary);
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, inherit));
  }

  thead,
  tbody,
  tfoot,
  tr,
  td,
  th {
    padding: inherit;
    border-color: inherit !important;
  }

  thead,
  tbody,
  tfoot,
  tr,
  td,
  th {
    font-size: var(--ddd-theme-body-font-size);
    font-family: var(--ddd-font-primary);
    border: 1px solid;
  }
  table {
    border-collapse: collapse;
  }
  ul,
  ol {
    font-size: var(--ddd-theme-body-font-size);
    display: flex;
    flex-flow: column;
    gap: var(--ddd-spacing-3);
    font-family: var(--ddd-font-primary);
    margin: 0 0 var(--ddd-spacing-6) 0;
  }
  /** can't override margin requirements when in a more specific context **/
  grid-plate ul,
  grid-plate ol {
    margin: var(--grid-plate-item-padding, 16px);
    padding: var(--grid-plate-item-padding, 16px);
  }
  ul.link-list {
    list-style: none;
  }
  ul.link-list li::after {
    content: url('data:image/svg+xml; utf8, <svg style="width:32px;height:32px;" fill="%23005fa9" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="%23005fa9" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>');
    height: calc(var(--ddd-theme-body-font-size) + 2px);
    width: calc(var(--ddd-theme-body-font-size) + 2px);
    display: inline-block;
    position: relative;
    bottom: calc(-1 * var(--ddd-spacing-1));
    left: 0px;
  }
`,Xe=h`
  /* Reading list: a framed list with numbered circles (ol), dots (ul) and
     a PDF tag on links to PDF files. Two ways to apply it, sharing the
     same rules:
     1. a list placed right after a heading marked with the Read
        instructional action (original authoring pattern, no list markup)
     2. data-design-treatment="reading-required" or "reading-optional"
        on the ul / ol itself (style guide presets of the same names).
     The visible label is the authored heading before the list, so it is
     real, translatable text and not CSS generated content.
     Optional reading is told apart from required by a dashed frame and
     outlined markers, not by colour. */
  [data-instructional-action="read"] + ol,
  [data-instructional-action="read"] + ul,
  ol[data-design-treatment="reading-required"],
  ul[data-design-treatment="reading-required"],
  ol[data-design-treatment="reading-optional"],
  ul[data-design-treatment="reading-optional"] {
    list-style: none;
    counter-reset: ddd-reading;
    gap: 0;
    padding-block: var(--ddd-spacing-1);
    padding-inline: var(--ddd-spacing-4);
    border: var(--ddd-border-xs);
    border-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
    border-radius: var(--ddd-radius-md);
  }
  [data-instructional-action="read"] + ol > li,
  [data-instructional-action="read"] + ul > li,
  ol[data-design-treatment="reading-required"] > li,
  ul[data-design-treatment="reading-required"] > li,
  ol[data-design-treatment="reading-optional"] > li,
  ul[data-design-treatment="reading-optional"] > li {
    counter-increment: ddd-reading;
    position: relative;
    padding-block: var(--ddd-spacing-3);
    padding-inline-start: var(--ddd-spacing-10);
    border-bottom: var(--ddd-border-xs);
    border-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-limestoneGray)
    );
  }
  [data-instructional-action="read"] + ol > li:last-child,
  [data-instructional-action="read"] + ul > li:last-child,
  ol[data-design-treatment="reading-required"] > li:last-child,
  ul[data-design-treatment="reading-required"] > li:last-child,
  ol[data-design-treatment="reading-optional"] > li:last-child,
  ul[data-design-treatment="reading-optional"] > li:last-child {
    border-bottom: none;
  }
  [data-instructional-action="read"] + ol > li::before,
  [data-instructional-action="read"] + ul > li::before,
  ol[data-design-treatment="reading-required"] > li::before,
  ul[data-design-treatment="reading-required"] > li::before,
  ol[data-design-treatment="reading-optional"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    content: counter(ddd-reading);
    position: absolute;
    inset-inline-start: 0;
    top: var(--ddd-spacing-3);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--ddd-icon-xxs);
    height: var(--ddd-icon-xxs);
    border-radius: var(--ddd-radius-circle);
    font-family: var(--ddd-font-navigation);
    font-size: var(--ddd-font-size-4xs);
    font-weight: var(--ddd-font-weight-bold);
    background-color: light-dark(
      var(--ddd-theme-default-nittanyNavy),
      var(--ddd-theme-default-linkLight)
    );
    color: light-dark(
      var(--ddd-theme-default-white),
      var(--ddd-theme-default-potentialMidnight)
    );
  }
  [data-instructional-action="read"] + ul > li::before,
  ul[data-design-treatment="reading-required"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    content: "";
    width: var(--ddd-spacing-2);
    height: var(--ddd-spacing-2);
    top: calc(var(--ddd-spacing-3) + 0.6em);
    inset-inline-start: var(--ddd-spacing-2);
  }
  /* optional reading: dashed frame and outlined (not filled) markers */
  ol[data-design-treatment="reading-optional"],
  ul[data-design-treatment="reading-optional"] {
    border-style: dashed;
    border-color: var(--ddd-theme-default-limestoneGray);
  }
  ol[data-design-treatment="reading-optional"] > li,
  ul[data-design-treatment="reading-optional"] > li {
    border-bottom-style: dashed;
  }
  ol[data-design-treatment="reading-optional"] > li::before,
  ul[data-design-treatment="reading-optional"] > li::before {
    background-color: transparent;
    border: var(--ddd-border-sm);
    border-color: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-slateLight)
    );
    color: light-dark(
      var(--ddd-theme-default-slateGray),
      var(--ddd-theme-default-slateLight)
    );
  }
  ul[data-design-treatment="reading-optional"] > li::before {
    width: var(--ddd-spacing-3);
    height: var(--ddd-spacing-3);
    top: calc(var(--ddd-spacing-3) + 0.5em);
  }
  [data-instructional-action="read"] + ol a[href$=".pdf" i]::after,
  [data-instructional-action="read"] + ul a[href$=".pdf" i]::after,
  ol[data-design-treatment^="reading-"] a[href$=".pdf" i]::after,
  ul[data-design-treatment^="reading-"] a[href$=".pdf" i]::after {
    content: "PDF";
    display: inline-block;
    margin-inline-start: var(--ddd-spacing-2);
    padding: 0 var(--ddd-spacing-1);
    border: var(--ddd-border-xs);
    border-radius: var(--ddd-radius-xs);
    font-family: var(--ddd-font-navigation);
    font-size: var(--ddd-font-size-4xs);
    font-weight: var(--ddd-font-weight-bold);
    vertical-align: middle;
  }
`,We=h`
  /* embedded media never pushes past the content column */
  iframe {
    max-width: 100%;
  }
  ul li,
  ol li {
    font-size: var(--ddd-theme-body-font-size);
  }
  ul li::marker,
  ol li::marker {
    unicode-bidi: isolate;
    font-variant-numeric: tabular-nums;
    text-transform: none;
    text-indent: 0px;
    text-align: start;
    text-align-last: start;
  }
  ul {
    list-style-type: square;
  }
  ol {
    list-style-type: decimal;
  }
  ul[data-design-treatment="disc"],
  ul[data-design-treatment="list-disc"],
  ul[type="disc"] {
    list-style-type: disc;
  }
  ul[data-design-treatment="circle"],
  ul[data-design-treatment="list-circle"],
  ul[type="circle"] {
    list-style-type: circle;
  }
  ul[data-design-treatment="square"],
  ul[data-design-treatment="list-square"],
  ul[type="square"] {
    list-style-type: square;
  }
  ol[data-design-treatment="decimal"],
  ol[data-design-treatment="list-decimal"],
  ol[type="1"] {
    list-style-type: decimal;
  }
  ol[data-design-treatment="decimal-leading-zero"],
  ol[data-design-treatment="list-decimal-leading-zero"],
  ol[type="01"] {
    list-style-type: decimal-leading-zero;
  }
  ol[data-design-treatment="lower-alpha"],
  ol[data-design-treatment="list-lower-alpha"],
  ol[type="a"] {
    list-style-type: lower-alpha;
  }
  ol[data-design-treatment="upper-alpha"],
  ol[data-design-treatment="list-upper-alpha"],
  ol[type="A"] {
    list-style-type: upper-alpha;
  }
  ol[data-design-treatment="lower-roman"],
  ol[data-design-treatment="list-lower-roman"],
  ol[type="i"] {
    list-style-type: lower-roman;
  }
  ol[data-design-treatment="upper-roman"],
  ol[data-design-treatment="list-upper-roman"],
  ol[type="I"] {
    list-style-type: upper-roman;
  }
  /* wider markers (iii., VIII., 01.) need more room than the default
     indent so they stay inside the list's box */
  ol[data-design-treatment="lower-roman"],
  ol[data-design-treatment="list-lower-roman"],
  ol[type="i"],
  ol[data-design-treatment="decimal-leading-zero"],
  ol[data-design-treatment="list-decimal-leading-zero"],
  ol[type="01"] {
    padding-inline-start: var(--ddd-spacing-14);
  }
  ol[data-design-treatment="upper-roman"],
  ol[data-design-treatment="list-upper-roman"],
  ol[type="I"] {
    padding-inline-start: var(--ddd-spacing-16);
  }
  /* markers: palette, then theme primary; a list that picks its own
     data-primary keeps it */
  ul li::marker {
    color: var(
      --lowContrast-override,
      var(
        --ddd-palette-marker,
        var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
      )
    );
  }
  ol li::marker {
    color: var(--lowContrast-override, var(--ddd-palette-marker, inherit));
  }
  ul li li::marker,
  ol li li::marker {
    color: var(
      --lowContrast-override,
      var(
        --ddd-palette-secondary,
        var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
      )
    );
  }
  ul[data-primary] li::marker,
  ol[data-primary] li::marker {
    color: var(
      --lowContrast-override,
      var(--ddd-theme-primary, var(--ddd-theme-default-skyBlue))
    );
  }
  blockquote {
    font-family: var(--ddd-font-primary);
    font-size: var(--ddd-theme-body-font-size);
    font-style: italic;
    border-left: var(--ddd-spacing-1) solid
      var(--ddd-palette-accent, var(--ddd-theme-primary));
    padding-left: var(--ddd-spacing-6);
    padding-bottom: var(--ddd-spacing-2);
    margin: var(--ddd-spacing-9) 0 var(--ddd-spacing-9) var(--ddd-spacing-10);
    line-height: var(--ddd-lh-150);
  }
  blockquote[data-primary] {
    border-left-color: var(--ddd-theme-primary);
  }
  hr {
    display: block;
    border: none;
    border-color: var(--ddd-theme-primary);
    border-top-width: var(--ddd-theme-header-border-thickness);
    border-top-style: solid;
    margin: 0 auto;
    padding: 0;
  }

  .h-invert {
    background-color: var(--ddd-theme-primary);
    color: var(--ddd-theme-bgContrast);
  }

  /** smooth transitions in hax when applying these design system attributes */
  [data-hax-ray][data-design-treatment],
  [data-hax-ray][data-accent],
  [data-hax-ray][data-primary],
  [data-hax-ray][data-padding],
  [data-hax-ray][data-margin],
  [data-hax-ray][data-width] {
    transition:
      padding var(--ddd-duration-normal, 0.3s) ease-in-out,
      margin var(--ddd-duration-normal, 0.3s) ease-in-out,
      border var(--ddd-duration-normal, 0.3s) ease-in-out,
      color var(--ddd-duration-normal, 0.3s) ease-in-out,
      width var(--ddd-duration-normal, 0.3s) ease-in-out,
      box-shadow var(--ddd-duration-normal, 0.3s) ease-in-out,
      border-radius var(--ddd-duration-normal, 0.3s) ease-in-out,
      background-color var(--ddd-duration-normal, 0.3s) ease-in-out;
  }

  /* treatment lines and instructional icons: palette, then theme primary;
     an element that picks its own data-primary keeps it */
  [data-design-treatment],
  [data-instructional-action] {
    --ddd-treatment-accent: var(
      --ddd-palette-accent,
      var(--ddd-theme-primary, var(--ddd-primary-0))
    );
  }
  [data-design-treatment][data-primary],
  [data-instructional-action][data-primary] {
    --ddd-treatment-accent: var(--ddd-theme-primary, var(--ddd-primary-0));
  }
  /* the action icon: palette chip, then theme primary, then the colour of
     the action type */
  [data-instructional-action] {
    --ddd-instructional-icon: var(
      --ddd-palette-chip,
      var(--ddd-theme-primary, var(--instructional-action-color, blue))
    );
  }
  [data-instructional-action][data-primary] {
    --ddd-instructional-icon: var(
      --ddd-theme-primary,
      var(--instructional-action-color, blue)
    );
  }
  [data-design-treatment="vert"] {
    border-bottom: none;
    border-left: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    padding-left: var(--ddd-spacing-3);
  }

  [data-design-treatment="horz-10p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-10p
    );
  }
  [data-design-treatment="horz-25p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-25p
    );
  }
  [data-design-treatment="horz-50p"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-50p
    );
  }
  [data-design-treatment="horz-full"] {
    --ddd-theme-header-border-treatment: calc(
      var(--ddd-theme-header-border-treatment-full) - 32px
    );
  }
  [data-instructional-action][data-design-treatment="horz-full"] {
    --ddd-theme-header-border-treatment: calc(
      var(--ddd-theme-header-border-treatment-full) - 32px - 40px
    );
  }
  [data-design-treatment="horz-md"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-md
    );
  }
  [data-design-treatment="horz-lg"] {
    --ddd-theme-header-border-treatment: var(
      --ddd-theme-header-border-treatment-lg
    );
  }

  [data-design-treatment^="horz"]::after {
    content: "";
    transition: width var(--ddd-duration-normal, 0.3s) ease-in-out;
    width: var(--ddd-theme-header-border-treatment);
    border-bottom: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    height: 0;
    display: block;
    padding-top: var(--ddd-spacing-2);
  }
  /** hack for compatibility with .haxcms-copyable */
  .haxcms-copyable[data-design-treatment^="horz"]::after {
    float: none;
  }

  [data-instructional-action][data-design-treatment^="horz"]::after {
    content: "";
    width: var(--ddd-theme-header-border-treatment);
    border-bottom: var(--ddd-theme-header-border-thickness) solid
      var(--ddd-treatment-accent);
    height: 0;
    display: block;
    position: relative;
    bottom: 12px;
    left: 32px;
    margin-left: var(--ddd-spacing-3);
  }

  [data-design-treatment="bg"] {
    background-color: var(--ddd-theme-primary, var(--ddd-primary-0));
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, black));
    padding: var(--ddd-spacing-3);
  }

  [data-instructional-action][data-design-treatment="bg"] {
    padding: var(--ddd-spacing-2);
  }

  [data-instructional-action][data-design-treatment="bg"]::before {
    background-color: var(--ddd-theme-bgContrast, black);
    margin-right: var(--ddd-spacing-3);
    margin-left: var(--ddd-spacing-1);
  }

  [data-instructional-action]::before {
    content: "";
    /* an empty box has no text baseline, and engines invent different ones
       for an empty inline-flex box (Firefox put the heading text below the
       icon); inline-block plus an explicit offset centers the icon on the
       text the same way everywhere */
    display: inline-block;
    vertical-align: calc(var(--ddd-icon-sm) / -2);
    position: relative;
    padding: 12px 0 0;
    margin: 8px 4px 0 0;
    z-index: 2;
    background-color: var(
      --lowContrast-override,
      var(--ddd-instructional-icon)
    );
    mask-repeat: no-repeat;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-size: contain;
    height: var(--ddd-icon-sm);
    width: var(--ddd-icon-sm);
  }

  [data-design-treatment] {
    transition:
      var(--ddd-duration-normal, 0.3s) ease-in-out margin,
      var(--ddd-duration-normal, 0.3s) ease-in-out background-color,
      var(--ddd-duration-normal, 0.3s) ease-in-out padding,
      var(--ddd-duration-normal, 0.3s) ease-in-out border;
  }

  [data-accent] [data-design-treatment^="dropCap"] {
    min-height: calc(
      (var(--initialLetter) * var(--ddd-theme-body-font-size) + 20px)
    );
  }

  /* A drop cap sinks --initialLetter lines into its block, so the block is
     at least that many lines tall (1lh is one line of the block's own
     line-height) and contains the letter even when the text is shorter.
     flow-root also contains the floated letter browsers without
     initial-letter get from .dropCap-noSupport below. */
  [data-design-treatment^="dropCap"] {
    --initialLetter: 6;
    display: flow-root;
    min-height: calc(
      var(--initialLetter) * var(--ddd-theme-body-font-size) * 1.5
    );
    min-height: calc(var(--initialLetter) * 1lh);
  }

  [data-design-treatment^="dropCap"]::first-letter {
    -webkit-initial-letter: var(--initialLetter);
    text-transform: uppercase;
    initial-letter: var(--initialLetter);
    color: var(--ddd-theme-primary, currentColor);
    font-weight: var(--ddd-font-weight-bold);
    margin-right: var(--ddd-spacing-3);
    padding: 0 var(--ddd-spacing-1);
  }
  [data-design-treatment="dropCap-xs"] {
    --initialLetter: 2;
  }

  [data-design-treatment="dropCap-sm"] {
    --initialLetter: 4;
  }

  [data-design-treatment="dropCap-md"] {
    --initialLetter: 6;
  }

  [data-design-treatment="dropCap-lg"] {
    --initialLetter: 8;
  }

  [data-design-treatment="dropCap-xl"] {
    --initialLetter: 10;
  }

  [data-design-treatment="dropCap-xs"]::first-letter {
    margin-right: var(--ddd-spacing-1);
  }

  [data-design-treatment="dropCap-sm"]::first-letter {
    margin-right: var(--ddd-spacing-2);
  }

  [data-design-treatment="dropCap-md"]::first-letter {
    margin-right: var(--ddd-spacing-3);
  }

  [data-design-treatment="dropCap-lg"]::first-letter {
    margin-right: var(--ddd-spacing-4);
  }

  [data-design-treatment="dropCap-xl"]::first-letter {
    margin-right: var(--ddd-spacing-5);
  }

  /* dropCap outline for low contrasting colors 
  [data-design-treatment^="dropCap"][data-primary="0"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="5"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="7"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="8"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="9"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="10"]::first-letter,
  [data-design-treatment^="dropCap"][data-accent][data-primary="12"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="14"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="15"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="16"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="18"]::first-letter,
  [data-design-treatment^="dropCap"][data-primary="21"]::first-letter
  */

  /** These are for Firefox / browsers not supporting dropcap in order to fake support */

  .dropCap-noSupport [data-design-treatment^="dropCap"]::first-letter {
    font-size: 180px;
    float: left;
    padding: 8px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-xs"]::first-letter {
    font-size: 56px;
    float: left;
    padding: 4px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-sm"]::first-letter {
    font-size: 112px;
    float: left;
    padding: 4px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-md"]::first-letter {
    font-size: 168px;
    float: left;
    padding: 8px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-lg"]::first-letter {
    font-size: 230px;
    float: left;
    padding: 12px 0px 0px 0px;
  }

  .dropCap-noSupport [data-design-treatment^="dropCap-xl"]::first-letter {
    font-size: 300px;
    float: left;
    padding: 12px 0px 0px 0px;
  }

  /*
    h2 > hr {
      margin-top: var(--ddd-spacing-4);
    }
  */

  summary {
    display: flex;
    font-size: var(--ddd-theme-h4-font-size);
    font-weight: var(--ddd-font-weight-bold);
    color: light-dark(
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-nittanyNavy))
      ),
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-linkLight))
      )
    );
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    cursor: pointer;
    text-wrap: wrap;
    align-items: center;
    padding: var(--ddd-spacing-5) var(--ddd-spacing-4);
    user-select: none;
    transition: all var(--ddd-duration-normal, 0.3s) ease-in-out;
  }
  summary::marker {
    content: "";
  }
  summary::after {
    content: "+";
    margin-left: auto;
    text-align: right;
    font-weight: var(--ddd-font-weight-regular);
    font-size: var(--ddd-font-size-m);
    line-height: var(--ddd-lh-100, 1);
  }
  details {
    overflow: hidden;
    display: block;
    position: relative;
    max-width: 650px;
    padding: 0;
    margin: 0;
  }
  details[disabled] {
    cursor: not-allowed;
    pointer-events: none;
    opacity: var(--ddd-state-disabled-opacity, 0.5);
  }
  details[open] > summary::after {
    content: "-";
  }
  details[open] > summary {
    color: light-dark(
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-nittanyNavy))
      ),
      var(
        --lowContrast-override,
        var(--ddd-theme-primary, var(--ddd-theme-default-linkLight))
      )
    );
    filter: saturate(1.5);
  }
  details[open] > summary {
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
  }
  details summary:focus,
  details summary:hover {
    background-color: light-dark(
      var(--ddd-theme-default-limestoneLight),
      var(--ddd-theme-default-nittanyNavy)
    );
  }

  code {
    user-select: all;
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    display: inline-block;
    padding: 2px var(--ddd-spacing-1); /* breaking DDD spacing sys on purpose for code */
    margin: 0 var(--ddd-spacing-1);
    font-size: calc(var(--ddd-theme-body-font-size) - var(--ddd-spacing-1));
    background-color: var(
      --ddd-theme-code-background-color,
      light-dark(var(--ddd-theme-default-limestoneLight), black)
    );
    color: var(
      --ddd-theme-code-color,
      light-dark(black, var(--ddd-theme-default-limestoneLight))
    );
    line-height: var(--ddd-lh-100, 1);
    border-radius: var(--ddd-radius-xs);
    border: var(--ddd-border-md);
    border-style: groove;
    border-color: light-dark(var(--ddd-theme-default-limestoneMaxLight), black);
    font-family: var(--ddd-font-mono, monospace);
    letter-spacing: var(--ddd-ls-16-lg);
    pointer-events: auto;
  }
  code.block-code {
    padding: var(--ddd-spacing-2);
    margin: var(--ddd-spacing-5) 0;
  }
  code::-moz-selection {
    /* Code for Firefox */
    background: var(--ddd-theme-default-keystoneYellow);
  }
  code::selection {
    background: var(--ddd-theme-default-keystoneYellow);
  }

  pre {
    display: inline-block;
    padding: var(--ddd-spacing-4);
    overflow: auto;
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight, rgba(175, 184, 193, 0.8)),
      var(--ddd-theme-default-coalyGray, rgba(175, 184, 193, 0.2))
    );
    color: inherit;
    border-radius: var(--ddd-radius-sm);
    margin: var(--ddd-spacing-1) 0;
    white-space: pre-wrap;
    font-size: var(--ddd-theme-body-font-size);
  }

  /* a keyboard key: Save with <kbd>Ctrl</kbd> + <kbd>S</kbd> */
  kbd {
    display: inline-block;
    padding: var(--ddd-spacing-0) var(--ddd-spacing-1);
    font-family: var(--ddd-font-mono, monospace);
    font-size: calc(var(--ddd-theme-body-font-size) - var(--ddd-spacing-1));
    line-height: var(--ddd-lh-120);
    white-space: nowrap;
    color: light-dark(
      var(--ddd-theme-default-coalyGray),
      var(--ddd-theme-default-white)
    );
    background-color: light-dark(
      var(--ddd-theme-default-limestoneMaxLight),
      var(--ddd-theme-default-potentialMidnight)
    );
    border: var(--ddd-border-size-xs) solid
      light-dark(
        var(--ddd-theme-default-limestoneGray),
        var(--ddd-theme-default-slateLight)
      );
    border-bottom-width: var(--ddd-border-size-md);
    border-radius: var(--ddd-radius-xs);
  }

  mark {
    font-weight: var(--ddd-font-weight-medium);
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    border-radius: var(--ddd-radius-xs);
    background-color: light-dark(
      var(--ddd-theme-primary, var(--ddd-theme-default-keystoneYellow)),
      var(--ddd-theme-primary, var(--ddd-theme-default-roarGolden))
    );
    color: var(--ddd-theme-bgContrast, black);
    box-decoration-break: clone;
  }
  abbr {
    background-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    font-style: italic;
    text-decoration: underline;
    pointer-events: auto;
    cursor: pointer;
    outline-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    color: var(--ddd-theme-bgContrast, var(--lowContrast-override, white));
    position: relative;
  }
  abbr:focus,
  abbr:active,
  abbr:hover {
    text-decoration: none;
    background-color: var(--ddd-theme-primary, var(--ddd-theme-default-info));
    outline-offset: 2px;
    outline-style: dotted;
    outline-width: 2px;
  }
  abbr:focus::after,
  abbr:active::after,
  abbr:hover::after {
    content: attr(title);
    position: absolute;
    white-space: nowrap;
    font-style: normal;
    position: absolute;
    bottom: 100%;
    left: 0;
    width: fit-content;
    height: fit-content;
    padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
    color: var(--ddd-theme-font-color, var(--ddd-theme-default-white, #fff));
    background-color: var(--ddd-theme-default-info, rgba(175, 184, 193, 0.2));
    font-size: var(--ddd-theme-body-font-size);
    font-weight: var(--ddd-font-weight-regular);
    border-radius: var(--ddd-radius-xs);
  }
  div[slot="citation"] {
    font-size: var(--ddd-font-size-4xs);
  }
  *::selection {
    background-color: var(--ddd-theme-default-linkLight);
    color: black;
  }
  select {
    display: flex;
    box-sizing: border-box;
    transition: all var(--ddd-duration-normal, 0.3s) ease 0s;
    cursor: pointer;
    color: var(--ddd-theme-default-coalyGray);
    width: fit-content;
    border: var(--ddd-border-xs);
    background-color: var(--ddd-theme-default-white);
    font-family: var(--ddd-font-primary);
    font-weight: var(--ddd-font-weight-regular);
    font-size: var(--ddd-theme-body-font-size);
    line-height: 150%;
    letter-spacing: normal;
    padding: var(--ddd-spacing-2);
    border-radius: var(--ddd-radius-xs);
    border-color: var(--ddd-theme-default-potential50);
  }
  hax-body,
  .haxcms-theme-element {
    line-height: var(--ddd-lh-150);
    font-size: var(--ddd-theme-body-font-size);
    font-family: var(--ddd-font-primary);
    letter-spacing: normal;
    text-align: start;
  }
  @media (max-width: 900px) {
    hax-body,
    .haxcms-theme-element {
      text-align: start;
    }
  }
`,Ye=u(je.cssText+We.cssText);h`
  .breadcrumb {
    font-weight: var(--ddd-font-weight-light);
    margin: var(--ddd-spacing-6) 0;
    padding: 0;
    pointer-events: auto;
    list-style: "/";
    gap: var(--ddd-spacing-2);
    display: flex;
    flex-flow: row;
    color: light-dark(
      var(--ddd-theme-default-link),
      var(--ddd-theme-default-linkLight)
    );
    line-height: normal;
    text-align: start;
  }
  .breadcrumb li::marker {
    color: light-dark(black, white);
    font-weight: var(--ddd-font-weight-bold);
  }
  .breadcrumb li:first-child {
    list-style: none;
  }
  .breadcrumb li:last-child a {
    color: light-dark(black, white);
    pointer-events: none;
  }
  .breadcrumb li a {
    vertical-align: text-top;
    display: inline-block;
    padding: 0 var(--ddd-spacing-2);
    font-family: var(--ddd-font-navigation);
    font-weight: var(--ddd-font-weight-regular);
    text-decoration: none;
  }
  .breadcrumb li a:hover {
    text-decoration: underline;
    pointer-events: auto;
  }
`,h`
  /* Apply primary color as pulse effect using CSS variable */
  :host([data-primary="0"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-0-rgb);
  }
  :host([data-primary="1"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-1-rgb);
  }
  :host([data-primary="2"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-2-rgb);
  }
  :host([data-primary="3"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-3-rgb);
  }
  :host([data-primary="4"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-4-rgb);
  }
  :host([data-primary="5"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-5-rgb);
  }
  :host([data-primary="6"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-6-rgb);
  }
  :host([data-primary="7"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-7-rgb);
  }
  :host([data-primary="8"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-8-rgb);
  }
  :host([data-primary="9"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-9-rgb);
  }
  :host([data-primary="10"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-10-rgb);
  }
  :host([data-primary="11"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-11-rgb);
  }
  :host([data-primary="12"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-12-rgb);
  }
  :host([data-primary="13"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-13-rgb);
  }
  :host([data-primary="14"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-14-rgb);
  }
  :host([data-primary="15"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-15-rgb);
  }
  :host([data-primary="16"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-16-rgb);
  }
  :host([data-primary="17"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-17-rgb);
  }
  :host([data-primary="18"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-18-rgb);
  }
  :host([data-primary="19"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-19-rgb);
  }
  :host([data-primary="20"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-20-rgb);
  }
  :host([data-primary="21"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-21-rgb);
  }
  :host([data-primary="22"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-22-rgb);
  }
  :host([data-primary="23"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-23-rgb);
  }
  :host([data-primary="24"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-24-rgb);
  }
  :host([data-primary="25"]) {
    --ddd-animation-pulse-color: var(--ddd-primary-25-rgb);
  }

  /* two pulses, then it rests: an animated box-shadow repaints every frame,
     so an endless pulse kept the main thread busy for as long as the page
     was open, and motion that starts on its own must stop within five
     seconds (WCAG 2.2.2) */
  :host([data-pulse]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-4);
    animation-delay: 2.8s;
    animation-name: pulse;
    animation-duration: 2s;
    animation-iteration-count: 2;
    z-index: 10000;
  }
  @media (prefers-reduced-motion: reduce) {
    :host([data-pulse]) {
      animation: none;
    }
  }
  :host([data-pulse="1"]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-6);
  }
  :host([data-pulse="2"]) {
    --ddd-animation-pulse-size: var(--ddd-spacing-10);
  }
  :host([data-pulse]:not([data-primary])) {
    --ddd-animation-pulse-color: var(--ddd-primary-1-rgb);
  }
`;const Yt=h`
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(var(--ddd-animation-pulse-color));
    }
    70% {
      box-shadow: 0 0 0 var(--ddd-animation-pulse-size) rgba(0, 0, 0, 0); /* Use a transparent color derived from the original color */
    }
    100% {
      box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); /* Same here */
    }
  }
`,Vt=h`
  /** Default Palette */
  html,
  :root {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-default-theme-grey-9);
    --ddd-palette-color-3: var(--simple-colors-default-theme-grey-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-grey-5);
    --ddd-palette-color-5: var(--simple-colors-default-theme-grey-3);
    --ddd-palette-color-6: var(--simple-colors-default-theme-grey-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-6);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    --ddd-palette-text-color-1: var(--ddd-theme-default-white);
    --ddd-palette-text-color-2: var(--simple-colors-default-theme-grey-4);
    --ddd-palette-text-color-3: var(--simple-colors-default-theme-grey-2);
    --ddd-palette-text-color-4: var(--simple-colors-default-theme-grey-10);
    --ddd-palette-text-color-5: var(--simple-colors-default-theme-grey-9);
    --ddd-palette-text-color-6: var(--simple-colors-default-theme-grey-4);
    --ddd-palette-text-color-7: var(--simple-colors-default-theme-grey-10);
  }

  /** Wisdom Walk Green */
  [data-palette="wisdom-walk-green"],
  [data-palette="0"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-green-10);
    --ddd-palette-color-2: var(--simple-colors-default-theme-lime-8);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-lime-7);
    --ddd-palette-color-4: var(--ddd-theme-default-futureLime);
    --ddd-palette-color-5: var(--simple-colors-default-theme-lime-5);
    --ddd-palette-color-6: var(--ddd-theme-default-inventOrange);
    --ddd-palette-color-7: var(--simple-colors-default-theme-orange-3);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    --ddd-palette-text-color-1: var(
      --ddd-palette-0-text-color-1,
      var(--simple-colors-fixed-theme-green-3)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-0-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-0-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-0-text-color-4,
      var(--simple-colors-fixed-theme-teal-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-0-text-color-5,
      var(--simple-colors-default-theme-lime-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-0-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-0-text-color-7,
      var(--simple-colors-default-theme-deep-orange-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-1),
      var(--ddd-palette-color-6)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Very Violent Red */
  [data-palette="very-violent-red"],
  [data-palette="1"] {
    --ddd-palette-color-1: var(--simple-colors-fixed-theme-red-12);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-deep-orange-8);
    --ddd-palette-color-3: var(--simple-colors-default-theme-deep-orange-7);
    --ddd-palette-color-4: var(--ddd-theme-default-discoveryCoral);
    --ddd-palette-color-5: var(--simple-colors-default-theme-red-2);
    --ddd-palette-color-6: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-7: var(--ddd-theme-default-pughBlue);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-1-text-color-1,
      var(--simple-colors-fixed-theme-red-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-1-text-color-2,
      var(--simple-colors-fixed-theme-red-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-1-text-color-3,
      var(--simple-colors-default-theme-deep-orange-12)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-1-text-color-4,
      var(--simple-colors-default-theme-red-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-1-text-color-5,
      var(--simple-colors-default-theme-red-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-1-text-color-6,
      var(--ddd-theme-default-skyLight)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-1-text-color-7,
      var(--simple-colors-default-theme-blue-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-2);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Beetles Yellow */
  [data-palette="beetles-yellow"],
  [data-palette="2"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-orange-9);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-orange-7);
    --ddd-palette-color-3: var(--simple-colors-default-theme-orange-6);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-amber-6);
    --ddd-palette-color-5: var(--ddd-theme-default-keystoneYellow);
    --ddd-palette-color-6: var(--ddd-theme-default-creekTeal);
    --ddd-palette-color-7: var(--simple-colors-default-theme-cyan-1);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-2-text-color-1,
      var(--simple-colors-fixed-theme-yellow-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-2-text-color-2,
      var(--simple-colors-fixed-theme-orange-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-2-text-color-3,
      var(--simple-colors-fixed-theme-orange-11)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-2-text-color-4,
      var(--simple-colors-fixed-theme-orange-10)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-2-text-color-5,
      var(--simple-colors-fixed-theme-deep-orange-11)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-2-text-color-6,
      var(--simple-colors-fixed-theme-cyan-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-2-text-color-7,
      var(--simple-colors-fixed-theme-light-blue-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Offbrand Blue */
  [data-palette="offbrand-nittany-blue"],
  [data-palette="3"] {
    --ddd-palette-color-1: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-light-blue-10);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-light-blue-8);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-light-blue-6);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-cyan-2);
    --ddd-palette-color-6: var(--simple-colors-fixed-theme-orange-7);
    --ddd-palette-color-7: var(--ddd-theme-default-keystoneYellow);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-3-text-color-1,
      var(--simple-colors-default-theme-light-blue-4)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-3-text-color-2,
      var(--simple-colors-fixed-theme-cyan-2)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-3-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-3-text-color-4,
      var(--simple-colors-fixed-theme-blue-11)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-3-text-color-5,
      var(--simple-colors-fixed-theme-light-blue-10)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-3-text-color-6,
      var(--simple-colors-fixed-theme-orange-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-3-text-color-7,
      var(--simple-colors-fixed-theme-orange-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Boring Blue Gray */
  [data-palette="boring-blue-gray"],
  [data-palette="4"] {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-fixed-theme-blue-grey-9);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-blue-grey-8);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-blue-grey-6);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-blue-grey-4);
    --ddd-palette-color-6: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-7: var(--simple-colors-fixed-theme-blue-grey-2);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-4-text-color-1,
      var(--simple-colors-fixed-theme-blue-grey-2)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-4-text-color-2,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-4-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-4-text-color-4,
      var(--simple-colors-fixed-theme-blue-grey-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-4-text-color-5,
      var(--simple-colors-fixed-theme-blue-grey-11)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-4-text-color-6,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-4-text-color-7,
      var(--simple-colors-fixed-theme-blue-grey-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Monotone Gray */
  [data-palette="monotone"],
  [data-palette="5"] {
    --ddd-palette-color-1: var(--simple-colors-fixed-theme-grey-12);
    --ddd-palette-color-2: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-3: var(--simple-colors-fixed-theme-grey-9);
    --ddd-palette-color-4: var(--simple-colors-fixed-theme-grey-7);
    --ddd-palette-color-5: var(--simple-colors-fixed-theme-grey-5);
    --ddd-palette-color-6: var(--simple-colors-fixed-theme-grey-3);
    --ddd-palette-color-7: var(--ddd-theme-default-white);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-5-text-color-1,
      var(--simple-colors-fixed-theme-blue-grey-1)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-5-text-color-2,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-5-text-color-3,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-5-text-color-4,
      var(--simple-colors-fixed-theme-grey-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-5-text-color-5,
      var(--simple-colors-fixed-theme-grey-12)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-5-text-color-6,
      var(--simple-colors-fixed-theme-grey-12)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-5-text-color-7,
      var(--simple-colors-fixed-theme-orange-12)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-5)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-4);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-5)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-5)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-5) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Salmon Season */
  [data-palette="salmon-season"],
  [data-palette="6"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-pink-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-pink-4);
    --ddd-palette-color-3: var(--ddd-theme-default-original87Pink);
    --ddd-palette-color-4: var(--ddd-theme-default-discoveryCoral);
    --ddd-palette-color-5: var(--simple-colors-default-theme-red-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-lime-9);
    --ddd-palette-color-7: var(--simple-colors-default-theme-lime-5);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);
    --ddd-palette-video-player-caption-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-6-text-color-1,
      var(--simple-colors-default-theme-pink-11)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-6-text-color-2,
      var(--simple-colors-default-theme-pink-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-6-text-color-3,
      var(--simple-colors-default-theme-pink-1)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-6-text-color-4,
      var(--simple-colors-default-theme-red-12)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-6-text-color-5,
      var(--simple-colors-default-theme-pink-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-6-text-color-6,
      var(--simple-colors-default-theme-lime-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-6-text-color-7,
      var(--simple-colors-default-theme-light-green-10)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Tweedle Dee */
  [data-palette="tweedle-dee"],
  [data-palette="7"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-indigo-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-5);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-blue-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-cyan-9);
    --ddd-palette-color-5: var(--simple-colors-default-theme-teal-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-purple-8);
    --ddd-palette-color-7: var(--simple-colors-default-theme-pink-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-7-text-color-1,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-7-text-color-2,
      var(--simple-colors-default-theme-light-blue-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-7-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-7-text-color-4,
      var(--simple-colors-default-theme-cyan-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-7-text-color-5,
      var(--simple-colors-default-theme-teal-1)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-7-text-color-6,
      var(--simple-colors-default-theme-purple-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-7-text-color-7,
      var(--ddd-theme-default-white)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /* Sky and Ember */
  [data-palette="polaris-invent"],
  [data-palette="8"] {
    /* Derived from colors in polaris-invent-theme */
    --ddd-palette-color-1: var(--ddd-theme-default-skyBlue);
    --ddd-palette-color-2: var(--ddd-theme-default-beaver80);
    --ddd-palette-color-3: var(--ddd-theme-default-beaverBlue);
    --ddd-palette-color-4: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-5: var(--ddd-theme-default-limestoneLight);
    --ddd-palette-color-6: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-7: var(--ddd-theme-default-inventOrange);

    --ddd-palette-video-player-color: var(--ddd-theme-default-white);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-8-text-color-1,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-8-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-8-text-color-3,
      var(--simple-colors-default-theme-cyan-2)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-8-text-color-4,
      var(--simple-colors-default-theme-cyan-4)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-8-text-color-5,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-8-text-color-6,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-8-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-1);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-1);
    --ddd-palette-marker: var(--ddd-palette-color-1);
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: var(--ddd-palette-color-1);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-1);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-1) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-1) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="positively-purple"],
  [data-palette="9"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-purple-2);
    --ddd-palette-color-2: var(--ddd-theme-default-wonderPurple);
    --ddd-palette-color-3: var(--ddd-theme-default-athertonViolet);
    --ddd-palette-color-4: var(--simple-colors-default-theme-deep-purple-11);
    --ddd-palette-color-5: var(--simple-colors-default-theme-deep-purple-12);
    --ddd-palette-color-6: var(--ddd-theme-default-shrineTan);
    --ddd-palette-color-7: var(--simple-colors-default-theme-brown-2);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-9-text-color-1,
      var(--simple-colors-default-theme-deep-purple-11)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-9-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-9-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-9-text-color-4,
      var(--simple-colors-default-theme-deep-purple-2)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-9-text-color-5,
      var(--simple-colors-default-theme-deep-purple-5)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-9-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-9-text-color-7,
      var(--simple-colors-default-theme-brown-11)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="honey-bear"],
  [data-palette="10"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-orange-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-deep-orange-3);
    --ddd-palette-color-3: var(--ddd-theme-default-landgrantBrown);
    --ddd-palette-color-4: var(--simple-colors-default-theme-brown-8);
    --ddd-palette-color-5: var(--simple-colors-default-theme-brown-11);
    --ddd-palette-color-6: var(--simple-colors-default-theme-amber-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-12);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-10-text-color-1,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-10-text-color-2,
      var(--simple-colors-default-theme-orange-10)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-10-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-10-text-color-4,
      var(--simple-colors-default-theme-brown-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-10-text-color-5,
      var(--simple-colors-default-theme-brown-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-10-text-color-6,
      var(--simple-colors-default-theme-orange-3)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-10-text-color-7,
      var(--simple-colors-default-theme-orange-4)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-2)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-6),
      var(--ddd-palette-color-1)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-2)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  [data-palette="boldly-lion"],
  [data-palette="11"] {
    --ddd-palette-color-1: var(--ddd-theme-default-nittanyNavy);
    --ddd-palette-color-2: var(--ddd-theme-default-beaverBlue);
    --ddd-palette-color-3: var(--ddd-theme-default-pughBlue);
    --ddd-palette-color-4: var(--ddd-theme-default-slateGray);
    --ddd-palette-color-5: var(--ddd-theme-default-limestoneLight);
    --ddd-palette-color-6: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-7: var(--ddd-theme-default-keystoneYellow);

    --ddd-palette-video-player-color: var(--ddd-theme-default-white);
    --ddd-palette-video-player-caption-color: var(--ddd-theme-default-white);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-11-text-color-1,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-11-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-11-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-11-text-color-4,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-11-text-color-5,
      var(--ddd-theme-default-nittanyNavy)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-11-text-color-6,
      var(--ddd-theme-default-limestoneLight)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-11-text-color-7,
      var(--ddd-theme-default-nittanyNavy)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-1),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Ocean Current */
  [data-palette="ocean-current"],
  [data-palette="12"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-indigo-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-3);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-blue-6);
    --ddd-palette-color-4: var(--simple-colors-default-theme-cyan-7);
    --ddd-palette-color-5: var(--simple-colors-default-theme-teal-7);
    --ddd-palette-color-6: var(--simple-colors-default-theme-blue-grey-11);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-12-text-color-1,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-12-text-color-2,
      var(--simple-colors-default-theme-light-blue-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-12-text-color-3,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-12-text-color-4,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-12-text-color-5,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-12-text-color-6,
      var(--simple-colors-default-theme-blue-grey-2)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-12-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-4);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-4);
    --ddd-palette-marker: var(--ddd-palette-color-4);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-4);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-4);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Twilight Indigo */
  [data-palette="twilight-indigo"],
  [data-palette="13"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-deep-purple-1);
    --ddd-palette-color-2: var(--simple-colors-default-theme-indigo-3);
    --ddd-palette-color-3: var(--simple-colors-default-theme-indigo-6);
    --ddd-palette-color-4: var(--simple-colors-default-theme-deep-purple-8);
    --ddd-palette-color-5: var(--simple-colors-default-theme-purple-10);
    --ddd-palette-color-6: var(--simple-colors-default-theme-blue-grey-10);
    --ddd-palette-color-7: var(--simple-colors-default-theme-blue-grey-12);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-13-text-color-1,
      var(--simple-colors-default-theme-deep-purple-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-13-text-color-2,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-13-text-color-3,
      var(--simple-colors-default-theme-indigo-12)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-13-text-color-4,
      var(--simple-colors-default-theme-deep-purple-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-13-text-color-5,
      var(--simple-colors-default-theme-purple-2)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-13-text-color-6,
      var(--simple-colors-default-theme-blue-grey-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-13-text-color-7,
      var(--simple-colors-default-theme-blue-grey-2)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-4),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-2)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-4),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Evergreen Earth */
  [data-palette="evergreen-earth"],
  [data-palette="14"] {
    --ddd-palette-color-1: var(--simple-colors-default-theme-green-2);
    --ddd-palette-color-2: var(--simple-colors-default-theme-green-5);
    --ddd-palette-color-3: var(--simple-colors-default-theme-light-green-7);
    --ddd-palette-color-4: var(--simple-colors-default-theme-lime-9);
    --ddd-palette-color-5: var(--simple-colors-default-theme-brown-7);
    --ddd-palette-color-6: var(--simple-colors-default-theme-amber-8);
    --ddd-palette-color-7: var(--simple-colors-default-theme-brown-11);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-14-text-color-1,
      var(--simple-colors-default-theme-green-12)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-14-text-color-2,
      var(--simple-colors-default-theme-green-12)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-14-text-color-3,
      var(--ddd-theme-default-black)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-14-text-color-4,
      var(--simple-colors-default-theme-lime-1)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-14-text-color-5,
      var(--simple-colors-default-theme-brown-1)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-14-text-color-6,
      var(--simple-colors-default-theme-amber-1)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-14-text-color-7,
      var(--simple-colors-default-theme-brown-2)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Graphite Contrast */
  [data-palette="graphite-contrast"],
  [data-palette="15"] {
    --ddd-palette-color-1: var(--ddd-theme-default-coalyGray);
    --ddd-palette-color-2: var(--simple-colors-default-theme-blue-grey-9);
    --ddd-palette-color-3: var(--simple-colors-default-theme-grey-8);
    --ddd-palette-color-4: var(--simple-colors-default-theme-grey-5);
    --ddd-palette-color-5: var(--simple-colors-default-theme-blue-grey-3);
    --ddd-palette-color-6: var(--simple-colors-default-theme-cyan-7);
    --ddd-palette-color-7: var(--simple-colors-default-theme-amber-7);

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(
      --ddd-palette-15-text-color-1,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-2: var(
      --ddd-palette-15-text-color-2,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-3: var(
      --ddd-palette-15-text-color-3,
      var(--ddd-theme-default-white)
    );
    --ddd-palette-text-color-4: var(
      --ddd-palette-15-text-color-4,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-5: var(
      --ddd-palette-15-text-color-5,
      var(--simple-colors-default-theme-blue-grey-12)
    );
    --ddd-palette-text-color-6: var(
      --ddd-palette-15-text-color-6,
      var(--ddd-theme-default-coalyGray)
    );
    --ddd-palette-text-color-7: var(
      --ddd-palette-15-text-color-7,
      var(--ddd-theme-default-coalyGray)
    );
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-6);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-6);
    --ddd-palette-marker: var(--ddd-palette-color-6);
    --ddd-palette-secondary: var(--ddd-palette-color-7);
    --ddd-palette-chip: var(--ddd-palette-color-6);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-6);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-6) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-6) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Tidepool Teal: teal and aqua with coral and sand accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="tidepool-teal"],
  [data-palette="16"] {
    --ddd-palette-color-1: #00302c;
    --ddd-palette-color-2: #00594f;
    --ddd-palette-color-3: #00897b;
    --ddd-palette-color-4: #2ec4b6;
    --ddd-palette-color-5: #b2f2ea;
    --ddd-palette-color-6: #ff7f61;
    --ddd-palette-color-7: #ffe29a;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-16-text-color-1, #0bcbbb);
    --ddd-palette-text-color-2: var(--ddd-palette-16-text-color-2, #adfbf2);
    --ddd-palette-text-color-3: var(--ddd-palette-16-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-16-text-color-4, #0a2926);
    --ddd-palette-text-color-5: var(--ddd-palette-16-text-color-5, #0e534a);
    --ddd-palette-text-color-6: var(--ddd-palette-16-text-color-6, #300b03);
    --ddd-palette-text-color-7: var(--ddd-palette-16-text-color-7, #5c4305);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-6)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Desert Dune: umber, clay, terracotta and sand with sage and dusty teal accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="desert-dune"],
  [data-palette="17"] {
    --ddd-palette-color-1: #3b2416;
    --ddd-palette-color-2: #7a4a2a;
    --ddd-palette-color-3: #b5713e;
    --ddd-palette-color-4: #d9a066;
    --ddd-palette-color-5: #f1dfc4;
    --ddd-palette-color-6: #6e8b6b;
    --ddd-palette-color-7: #2f5d6b;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-17-text-color-1, #d7ad93);
    --ddd-palette-text-color-2: var(--ddd-palette-17-text-color-2, #fcf9f7);
    --ddd-palette-text-color-3: var(--ddd-palette-17-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-17-text-color-4, #2d1c0b);
    --ddd-palette-text-color-5: var(--ddd-palette-17-text-color-5, #5f4216);
    --ddd-palette-text-color-6: var(--ddd-palette-17-text-color-6, #000000);
    --ddd-palette-text-color-7: var(--ddd-palette-17-text-color-7, #fbfdfd);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: var(--ddd-palette-color-3);
    --ddd-palette-accent-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-marker: var(--ddd-palette-color-3);
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-7),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip: var(--ddd-palette-color-3);
    --ddd-palette-chip-ink: var(--ddd-palette-text-color-3);
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Berry Bramble: berry and magenta with leaf green and gold accents. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="berry-bramble"],
  [data-palette="18"] {
    --ddd-palette-color-1: #2e0624;
    --ddd-palette-color-2: #6b0f4f;
    --ddd-palette-color-3: #a3176f;
    --ddd-palette-color-4: #d94e9b;
    --ddd-palette-color-5: #f7c6e2;
    --ddd-palette-color-6: #3f7d3a;
    --ddd-palette-color-7: #f2b33d;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-18-text-color-1, #ed78d0);
    --ddd-palette-text-color-2: var(--ddd-palette-18-text-color-2, #f5b7e2);
    --ddd-palette-text-color-3: var(--ddd-palette-18-text-color-3, #fefbfd);
    --ddd-palette-text-color-4: var(--ddd-palette-18-text-color-4, #000000);
    --ddd-palette-text-color-5: var(--ddd-palette-18-text-color-5, #79114c);
    --ddd-palette-text-color-6: var(--ddd-palette-18-text-color-6, #ffffff);
    --ddd-palette-text-color-7: var(--ddd-palette-18-text-color-7, #3e2a04);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-secondary: light-dark(
      var(--ddd-palette-color-4),
      var(--ddd-palette-color-7)
    );
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-3),
      var(--ddd-palette-color-4)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-3),
      var(--ddd-palette-text-color-4)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-4) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /** Clear Sight: the Okabe-Ito colorblind-safe set. Literal values; every
   * text-color-N meets WCAG AA (4.5:1) on color-N */
  [data-palette="clear-sight"],
  [data-palette="19"] {
    --ddd-palette-color-1: #000000;
    --ddd-palette-color-2: #0072b2;
    --ddd-palette-color-3: #009e73;
    --ddd-palette-color-4: #56b4e9;
    --ddd-palette-color-5: #f0e442;
    --ddd-palette-color-6: #d55e00;
    --ddd-palette-color-7: #cc79a7;

    --ddd-palette-video-player-color: var(--ddd-theme-default-black);

    /* text colors; to be used on top of corresponding palette-color */
    --ddd-palette-text-color-1: var(--ddd-palette-19-text-color-1, #ffffff);
    --ddd-palette-text-color-2: var(--ddd-palette-19-text-color-2, #ffffff);
    --ddd-palette-text-color-3: var(--ddd-palette-19-text-color-3, #000000);
    --ddd-palette-text-color-4: var(--ddd-palette-19-text-color-4, #062232);
    --ddd-palette-text-color-5: var(--ddd-palette-19-text-color-5, #4c4706);
    --ddd-palette-text-color-6: var(--ddd-palette-19-text-color-6, #000000);
    --ddd-palette-text-color-7: var(--ddd-palette-19-text-color-7, #000000);
    /* accent roles: decorative accents only, never meaning (status) colours */
    --ddd-palette-accent: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-accent-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-marker: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-secondary: var(--ddd-palette-color-6);
    --ddd-palette-chip: light-dark(
      var(--ddd-palette-color-2),
      var(--ddd-palette-color-3)
    );
    --ddd-palette-chip-ink: light-dark(
      var(--ddd-palette-text-color-2),
      var(--ddd-palette-text-color-3)
    );
    --ddd-palette-tint: light-dark(
      color-mix(
        in srgb,
        var(--ddd-palette-color-2) 14%,
        var(--ddd-theme-default-white)
      ),
      color-mix(
        in srgb,
        var(--ddd-palette-color-3) 24%,
        var(--ddd-theme-default-potentialMidnight)
      )
    );
  }

  /**
   * Link role: text color for links (and other palette-colored text) sitting
   * on the page surface. Invariant: it reads at 4.5:1 or better on the light
   * page surface in light mode and on the dark page surface in dark mode, in
   * every palette and under every bridged design system, whatever order a
   * palette's color slots run in. It keeps the palette's own accent hue: the
   * accent slots are clamped in OKLCH lightness (at most the light maximum in
   * light mode, at least the dark minimum in dark mode), so a bridge that
   * remaps the underlying colors cannot push it out of range. Browsers
   * without relative color syntax use DDD's link colors instead.
   * Themes and elements use this, never a palette slot by number, for text
   * on the page surface. Its two halves serve a surface that keeps one
   * lightness in both schemes (a white button in dark mode, say):
   * --ddd-palette-link-on-light reads on white and limestone max light,
   * --ddd-palette-link-on-dark on coaly gray and potential midnight.
   */
  html,
  :root,
  [data-palette] {
    --ddd-palette-link-light-max: 0.5;
    --ddd-palette-link-dark-min: 0.8;
  }
  [data-palette] {
    --ddd-palette-link-on-light: var(--ddd-theme-default-link);
    --ddd-palette-link-on-dark: var(--ddd-theme-default-linkLight);
    --ddd-palette-link: light-dark(
      var(--ddd-palette-link-on-light),
      var(--ddd-palette-link-on-dark)
    );
  }
  @supports (color: oklch(from red l c h)) {
    [data-palette="wisdom-walk-green"],
    [data-palette="0"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="very-violent-red"],
    [data-palette="1"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="beetles-yellow"],
    [data-palette="2"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="offbrand-nittany-blue"],
    [data-palette="3"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="boring-blue-gray"],
    [data-palette="4"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="monotone"],
    [data-palette="5"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-5) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="salmon-season"],
    [data-palette="6"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="tweedle-dee"],
    [data-palette="7"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="polaris-invent"],
    [data-palette="8"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-1)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-1) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="positively-purple"],
    [data-palette="9"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="honey-bear"],
    [data-palette="10"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-2) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="boldly-lion"],
    [data-palette="11"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="ocean-current"],
    [data-palette="12"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-4)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="twilight-indigo"],
    [data-palette="13"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-4)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="evergreen-earth"],
    [data-palette="14"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="graphite-contrast"],
    [data-palette="15"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-6)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-6) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="tidepool-teal"],
    [data-palette="16"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="desert-dune"],
    [data-palette="17"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="berry-bramble"],
    [data-palette="18"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-3)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-4) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
    [data-palette="clear-sight"],
    [data-palette="19"] {
      --ddd-palette-link-on-light: oklch(
        from var(--ddd-palette-color-2)
          min(l, var(--ddd-palette-link-light-max)) c h
      );
      --ddd-palette-link-on-dark: oklch(
        from var(--ddd-palette-color-3) max(l, var(--ddd-palette-link-dark-min))
          c h
      );
    }
  }
`,Kt=[jt,Ut,Vt,Be,Xt,Ue,...Fe,je,Xe,We,Yt];/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *
 * Generated by scripts/vendor-fonts.mjs from scripts/fonts/hax-fonts.json:
 * do not edit. The fonts HAX serves itself, by Google Fonts family name:
 * the CSS file under lib/fonts and the font's own license (each font keeps
 * its license, see the LICENSE beside its CSS).
 */const Ve={"Abril Fatface":{css:"abril-fatface/abril-fatface.css",license:"OFL-1.1"},Anton:{css:"anton/anton.css",license:"OFL-1.1"},Archivo:{css:"archivo/archivo.css",license:"OFL-1.1"},"Archivo Black":{css:"archivo-black/archivo-black.css",license:"OFL-1.1"},"Archivo Narrow":{css:"archivo-narrow/archivo-narrow.css",license:"OFL-1.1"},"Bebas Neue":{css:"bebas-neue/bebas-neue.css",license:"OFL-1.1"},"Black Ops One":{css:"black-ops-one/black-ops-one.css",license:"OFL-1.1"},Bungee:{css:"bungee/bungee.css",license:"OFL-1.1"},Caveat:{css:"caveat/caveat.css",license:"OFL-1.1"},Cinzel:{css:"cinzel/cinzel.css",license:"OFL-1.1"},Geist:{css:"geist/geist.css",license:"OFL-1.1"},"Geist Mono":{css:"geist-mono/geist-mono.css",license:"OFL-1.1"},"IBM Plex Mono":{css:"ibm-plex-mono/ibm-plex-mono.css",license:"OFL-1.1"},"IBM Plex Sans":{css:"ibm-plex-sans/ibm-plex-sans.css",license:"OFL-1.1"},Inter:{css:"inter/inter.css",license:"OFL-1.1"},Lobster:{css:"lobster/lobster.css",license:"OFL-1.1"},Manrope:{css:"manrope/manrope.css",license:"OFL-1.1"},Merriweather:{css:"merriweather/merriweather.css",license:"OFL-1.1"},"Mona Sans":{css:"mona-sans/mona-sans.css",license:"OFL-1.1"},Monoton:{css:"monoton/monoton.css",license:"OFL-1.1"},"Open Sans":{css:"open-sans/open-sans.css",license:"OFL-1.1"},Orbitron:{css:"orbitron/orbitron.css",license:"OFL-1.1"},Oswald:{css:"oswald/oswald.css",license:"OFL-1.1"},"Patrick Hand":{css:"patrick-hand/patrick-hand.css",license:"OFL-1.1"},"Permanent Marker":{css:"permanent-marker/permanent-marker.css",license:"Apache-2.0"},"Playfair Display":{css:"playfair-display/playfair-display.css",license:"OFL-1.1"},"Press Start 2P":{css:"press-start-2p/press-start-2p.css",license:"OFL-1.1"},"Red Hat Display":{css:"red-hat-display/red-hat-display.css",license:"OFL-1.1"},"Red Hat Mono":{css:"red-hat-mono/red-hat-mono.css",license:"OFL-1.1"},"Red Hat Text":{css:"red-hat-text/red-hat-text.css",license:"OFL-1.1"},Righteous:{css:"righteous/righteous.css",license:"OFL-1.1"},Roboto:{css:"roboto/roboto.css",license:"OFL-1.1"},"Roboto Condensed":{css:"roboto-condensed/roboto-condensed.css",license:"OFL-1.1"},"Roboto Mono":{css:"roboto-mono/roboto-mono.css",license:"OFL-1.1"},"Roboto Slab":{css:"roboto-slab/roboto-slab.css",license:"Apache-2.0"},"Russo One":{css:"russo-one/russo-one.css",license:"OFL-1.1"},"Source Code Pro":{css:"source-code-pro/source-code-pro.css",license:"OFL-1.1"},"Source Sans 3":{css:"source-sans-3/source-sans-3.css",license:"OFL-1.1"},"Special Elite":{css:"special-elite/special-elite.css",license:"Apache-2.0"},Staatliches:{css:"staatliches/staatliches.css",license:"OFL-1.1"},VT323:{css:"vt323/vt323.css",license:"OFL-1.1"},"Work Sans":{css:"work-sans/work-sans.css",license:"OFL-1.1"}};/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *
 * Fonts HAX serves itself. DDD, the design system bridges and the themes
 * name their fonts by family ("IBM Plex Sans"), as Google Fonts names them;
 * these functions turn a family into its stylesheet under lib/fonts, which HAX ships with the rest of the build (the CDN, both
 * backends, a site's own copy). A family that is not vendored keeps loading
 * from Google Fonts, so nothing that names a new family breaks.
 *
 * Invariant: no request goes to Google for a family listed in
 * lib/fonts/registry.js. Side-effect free: importing this loads nothing.
 */const he="fonts.googleapis.com";function Ke(o){const e=String(o||"").trim(),t=Object.prototype.hasOwnProperty.call(Ve,e)?Ve[e]:null;return t?new URL(`./fonts/${t.css}`,import.meta.url).href:null}function Jt(o,e){const t=Ke(o);if(t)return t;const a=String(o||"").trim().replace(/ /g,"+");return`https://${he}/css2?family=${a}&display=swap`}function Qt(o){const e=[];return o.searchParams.getAll("family").forEach(t=>{(o.pathname==="/css"?t.split("|"):[t]).forEach(d=>{const l=d.indexOf(":"),r=(l===-1?d:d.slice(0,l)).trim();r&&e.push([r,l===-1?"":d.slice(l+1)])})}),e}function Zt(o){const e=Array.isArray(o)?o:[],t=[],a=d=>{d&&!t.includes(d)&&t.push(d)};return e.forEach(d=>{if(typeof d=="string"&&d.indexOf("://")===-1){a(Jt(d));return}let l=null;try{l=new URL(d)}catch{l=null}if(!l||l.hostname!==he||l.pathname!=="/css2"&&l.pathname!=="/css"){a(d);return}const r=[];if(Qt(l).forEach(([s,i])=>{const n=Ke(s);n?a(n):r.push([s,i])}),r.length){const s=r.map(([n,p])=>`family=${n.replace(/ /g,"+")}${p?`:${p}`:""}`),i=l.searchParams.get("display");i&&s.push(`display=${i}`),a(`https://${he}/css2?${s.join("&")}`)}}),t}function ea(o,e){const t=globalThis.document;if(!t||typeof o!="string"||o.indexOf("/")!==-1)return!1;const a=o.trim().toLowerCase();if(!a||typeof t.querySelectorAll!="function")return!1;const d=/@font-face\s*\{[^}]*?font-family\s*:\s*["']?([^"';}]+)/gi;for(const l of t.querySelectorAll("style[data-haxcms-ssr]")){const r=l.textContent||"";let s;for(d.lastIndex=0;(s=d.exec(r))!==null;)if(s[1].trim().toLowerCase()===a)return!0}return!1}/**
 * Copyright 2025 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */class fe extends y{constructor(){super(),this.active=null,this.systems=[],this.__loadedIntegrations={},this.__pendingIntegrations={}}static get tag(){return"design-system"}static get properties(){return{active:{type:String},systems:{type:Object}}}updated(e){super.updated&&super.updated(e),e.forEach((t,a)=>{if(a==="active"&&this[a]&&this.systems[this.active]&&globalThis.document&&globalThis.document.head){this.applyDesignSystem(t?this.resolvedSystem(t):null,this.resolvedSystem(this.active));const d=this._integrationContextFromRuntime();Promise.resolve(this.loadActiveSystemIntegrations(d)).catch(l=>{console.warn(l)}).finally(()=>{this._rehydrateHAXElementList(),globalThis.dispatchEvent(new CustomEvent("design-system-active-changed",{bubbles:!0,cancelable:!1,composed:!0,detail:{active:this.active,previous:t||null,context:d}}))})}})}addDesignSystem(e){e.name&&e.styles&&e.fonts&&(this.systems[e.name]=e)}systemChain(e){const t=[];let a=this.systems[e];for(;a&&!t.includes(a);)t.unshift(a),a=a.extends?this.systems[a.extends]:null;return t}isActiveCompatible(e){return this.active?this.systemChain(this.active).some(t=>t.name===e):!1}resolvedSystem(e){const t=this.systemChain(e);if(t.length===0)return null;const a={...t[t.length-1]};return a.styles=[],t.forEach(d=>{a.styles=[...a.styles,...d.styles||[]],d.fonts&&d.fonts.length>0&&(a.fonts=d.fonts),["hax","onload","icons","colorNames"].forEach(l=>{d[l]!==void 0&&(a[l]=d[l])})}),a.fonts||(a.fonts=[]),a}activeColorNames(){if(!this.active)return null;const e=this.systemChain(this.active);for(let t=e.length-1;t>=0;t--)if(e[t].colorNames)return e[t].colorNames;return null}_integrationContextFromRuntime(){let e=!1,t=!0;return globalThis.HaxStore&&typeof globalThis.HaxStore.requestAvailability=="function"&&(e=!!globalThis.HaxStore.requestAvailability().editMode),globalThis.HAXCMS&&globalThis.HAXCMS.instance&&globalThis.HAXCMS.instance.store&&typeof globalThis.HAXCMS.instance.store.isLoggedIn<"u"&&(t=!!globalThis.HAXCMS.instance.store.isLoggedIn),{editMode:e,isAuthenticated:t}}_integrationCacheKey(e,t){return`${e}::${t}`}async loadSystemIntegration(e,t="hax",a={}){const d=this.systems[e];if(!d||!d.integrations||!d.integrations[t])return;const l=d.integrations[t];if(!l||!l.module&&typeof l.importer!="function"||l.shouldLoad&&typeof l.shouldLoad=="function"&&!l.shouldLoad(a))return;const r=this._integrationCacheKey(e,t);if(!this.__loadedIntegrations[r]){if(this.__pendingIntegrations[r])return this.__pendingIntegrations[r];this.__pendingIntegrations[r]=this._runSystemIntegration(d,e,t,l,a,r);try{await this.__pendingIntegrations[r]}finally{delete this.__pendingIntegrations[r]}}}async _runSystemIntegration(e,t,a,d,l,r){try{const s=typeof d.importer=="function"?await d.importer():await import(d.module),i={manager:this,systemName:t,system:e,integrationName:a,integration:d,context:l,options:d.options||{}};d.exportName&&typeof s[d.exportName]=="function"?await s[d.exportName](i):typeof s.default=="function"&&await s.default(i),this.__loadedIntegrations[r]=!0}catch(s){console.warn(s)}}async loadActiveSystemIntegrations(e={},t="hax"){if(!this.active)return;const a=this.systemChain(this.active);for(const d of a)await this.loadSystemIntegration(d.name,t,e)}_rehydrateHAXElementList(){if(!globalThis.HaxStore||typeof globalThis.HaxStore.requestAvailability!="function")return;const e=globalThis.HaxStore.requestAvailability();!e||typeof e.designSystemHAXProperties!="function"||Object.keys(e.elementList||{}).forEach(t=>{e.elementList[t]&&(e.elementList[t]=e.designSystemHAXProperties(e.elementList[t],t))})}applyDesignSystem(e,t){if(e){try{globalThis.document.adoptedStyleSheets&&globalThis.document.adoptedStyleSheets.map((a,d)=>{a.ds&&globalThis.document.adoptedStyleSheets.splice(d,1)})}catch{globalThis.document.querySelectorAll('style[data-ds="style"]').forEach(a=>{a.remove()})}e.fonts&&globalThis.document.head.querySelectorAll("[data-ds]").forEach(a=>{a.remove()}),e.onload&&(globalThis.document.onload=null)}if(t){let a=t.styles.map(d=>d.cssText?d.cssText:"").join("");try{const d=new CSSStyleSheet;d.ds=!0,d.replaceSync(a),t.hax&&(d.hax=!0),globalThis.document.adoptedStyleSheets=[...globalThis.document.adoptedStyleSheets,d]}catch{const d=globalThis.document.createElement("style");d.setAttribute("data-ds","style"),d.textContent=a,globalThis.document.head.appendChild(d)}if(t.fonts){const d=t.fonts.filter(l=>!ea(l));ta(Zt(d)).forEach(l=>{const r=globalThis.document.createElement("link");r.setAttribute("href",l),r.setAttribute("rel","stylesheet"),r.setAttribute("fetchpriority","low"),r.setAttribute("data-ds","font"),globalThis.document.head.appendChild(r)})}t.onload&&(globalThis.document.onload=t.onload())}this.applyDesignSystemIcons(t)}applyDesignSystemIcons(e){const t=globalThis.SimpleIconset&&typeof globalThis.SimpleIconset.requestAvailability=="function"?globalThis.SimpleIconset.requestAvailability():null;if(!t||typeof t.setAliases!="function")return;const a=e&&e.icons?e.icons:null;a&&a.set&&a.basePath&&a.aliases?(t.registerIconset(a.set,a.basePath),t.setAliases(a.aliases)):Object.keys(t.aliases||{}).length&&t.setAliases({})}}function ta(o){const e=Array.isArray(o)?o:[],t={},a=[];e.forEach(l=>{let r=null;try{r=new URL(l)}catch{r=null}if(r&&r.protocol==="https:"&&r.hostname==="fonts.googleapis.com"&&r.pathname==="/css2"&&r.searchParams.getAll("family").length>0&&Array.from(r.searchParams.keys()).every(s=>s==="family"||s==="display")){const s=r.searchParams.get("display")||"";t[s]||(t[s]={families:[],index:a.length},a.push(null)),r.searchParams.getAll("family").forEach(i=>{t[s].families.includes(i)||t[s].families.push(i)})}else a.push(l)});const d=l=>encodeURIComponent(l).replace(/%20/g,"+").replace(/%3A/gi,":").replace(/%3B/gi,";").replace(/%2C/gi,",").replace(/%40/gi,"@");return Object.keys(t).forEach(l=>{const r=t[l].families.map(s=>`family=${d(s)}`);l&&r.push(`display=${d(l)}`),a[t[l].index]="https://fonts.googleapis.com/css2?"+r.join("&")}),a}globalThis.customElements.define(fe.tag,fe),globalThis.DesignSystemManager=globalThis.DesignSystemManager||{},globalThis.DesignSystemManager.requestAvailability=()=>{if(!globalThis.DesignSystemManager.instance&&globalThis.document&&globalThis.document.body){let o=globalThis.document.createElement("design-system");globalThis.document.body.appendChild(o),globalThis.DesignSystemManager.instance=o}else!globalThis.DesignSystemManager.instance&&globalThis.document&&(globalThis.DesignSystemManager.instance=new fe);return globalThis.DesignSystemManager.instance};const J=globalThis.DesignSystemManager.requestAvailability();/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *//**
 * Copyright 2026 haxtheweb
 * @license Apache-2.0, see LICENSE for full text.
 *
 * DDD motion library: named keyframes that elements share instead of each
 * writing their own. This is the seed of the motion library proposed in
 * https://github.com/haxtheweb/issues/issues/3221 and follows its rules:
 *
 * - keyframes are prefixed ddd-motion-* so they cannot collide with
 *   element-local keyframes (and pulse keeps its own meaning)
 * - durations and easing come from tokens built on the existing
 *   --ddd-duration-* and --ddd-timing-* scale in DDDStyles.js
 * - prefers-reduced-motion is handled here, centrally, so no element can
 *   forget it
 * - motion is decorative: it is never the only way something is shown
 *
 * Keyframes in the document stylesheet do not reach a shadow root, so this
 * is a css export that components include, like the other DDD shared
 * styles. Standalone on purpose, like DDDBlock.js and DDDChart.js: it adds
 * no exports to d-d-d.js or DDDStyles.js (d-d-d.js only adds the icon
 * motions to the sheet DDD puts in the document). Import it directly:
 *
 *   import { DDDMotionStyles } from "@haxtheweb/d-d-d/lib/DDDMotion.js";
 *   static get styles() { return [super.styles, DDDMotionStyles, css`...`]; }
 *
 * Two sets live here: the line motions graph and diagram blocks need
 * (DDDMotionStyles, which DDDConnector.js includes) and the icon motions
 * (DDDMotionIconStyles and DDDMotionIconHostStyles, described above their
 * exports further down).
 *
 * Motions (class on an SVG path, line or polyline):
 *
 *   .ddd-motion-draw-in  the line draws itself in once, start to end.
 *     Put pathLength="1" on the path, or set --ddd-connector-length to the
 *     path length in user units (measureDDDConnector() in DDDConnector.js
 *     does that) when the line keeps a dash pattern. While it draws the line
 *     is solid; its own dash pattern returns when the motion ends.
 *   .ddd-motion-flow     the dash pattern marches along the line, start to
 *     end, to show direction. It runs a few times and rests (under five
 *     seconds, WCAG 2.2.2); set --ddd-motion-flow-iterations: infinite only
 *     with a visible pause control, and pause with .ddd-motion-paused or
 *     [data-motion-paused]. Always pair it with an arrowhead or other static
 *     cue: under reduced motion the dots stand still.
 *
 * Tokens (set on :host, all optional):
 *   --ddd-motion-draw-in-duration     600ms (--ddd-duration-slow)
 *   --ddd-motion-draw-in-timing       --ddd-timing-enter
 *   --ddd-motion-draw-in-delay        0ms
 *   --ddd-motion-flow-duration        1200ms (two --ddd-duration-slow)
 *   --ddd-motion-flow-timing          --ddd-timing-linear
 *   --ddd-motion-flow-iterations      4
 *   --ddd-motion-flow-dash            0 10 (round dots, for solid lines)
 *   --ddd-motion-flow-period          10 (the length of one dash period)
 */const aa=h`
  :host {
    --ddd-motion-draw-in-duration: var(--ddd-duration-slow, 600ms);
    --ddd-motion-draw-in-timing: var(--ddd-timing-enter, ease-out);
    --ddd-motion-draw-in-delay: 0ms;
    --ddd-motion-flow-duration: calc(var(--ddd-duration-slow, 600ms) * 2);
    --ddd-motion-flow-timing: var(--ddd-timing-linear, linear);
    --ddd-motion-flow-iterations: 4;
    --ddd-motion-flow-dash: 0 10;
    --ddd-motion-flow-period: 10;
  }
`;h`
    @keyframes ddd-motion-draw-in {
      from {
        stroke-dasharray: var(--ddd-connector-length, 1);
        stroke-dashoffset: var(--ddd-connector-length, 1);
      }
      to {
        stroke-dasharray: var(--ddd-connector-length, 1);
        stroke-dashoffset: 0;
      }
    }
    @keyframes ddd-motion-flow {
      from {
        stroke-dashoffset: 0;
      }
      to {
        stroke-dashoffset: calc(-1 * var(--ddd-connector-period, 10));
      }
    }
    .ddd-motion-draw-in {
      animation-name: ddd-motion-draw-in;
      animation-duration: var(--ddd-motion-draw-in-duration);
      animation-timing-function: var(--ddd-motion-draw-in-timing);
      animation-delay: var(--ddd-motion-draw-in-delay);
      animation-iteration-count: 1;
      animation-fill-mode: backwards;
    }
    .ddd-motion-flow {
      animation-name: ddd-motion-flow;
      animation-duration: var(--ddd-motion-flow-duration);
      animation-timing-function: var(--ddd-motion-flow-timing);
      animation-iteration-count: var(--ddd-motion-flow-iterations);
    }
    .ddd-motion-paused,
    [data-motion-paused] .ddd-motion-flow,
    [data-motion-paused].ddd-motion-flow {
      animation-play-state: paused;
    }
    @media (prefers-reduced-motion: reduce) {
      .ddd-motion-draw-in,
      .ddd-motion-flow {
        animation: none;
      }
    }
  `;const Je=["pop","wiggle","tilt","beat","lift","spin","nudge","strike","glow"],da=h`
  @keyframes ddd-motion-pop {
    0%,
    100% {
      scale: 1;
    }
    45% {
      scale: 1.25;
    }
  }
  @keyframes ddd-motion-wiggle {
    0%,
    100% {
      rotate: 0deg;
    }
    20% {
      rotate: -11deg;
    }
    45% {
      rotate: 10deg;
    }
    70% {
      rotate: -6deg;
    }
  }
  @keyframes ddd-motion-tilt {
    0%,
    100% {
      rotate: 0deg;
    }
    50% {
      rotate: -16deg;
    }
  }
  @keyframes ddd-motion-beat {
    0%,
    100% {
      scale: 1;
    }
    30% {
      scale: 1.14;
    }
    55% {
      scale: 0.97;
    }
    80% {
      scale: 1.07;
    }
  }
  @keyframes ddd-motion-lift {
    0%,
    100% {
      translate: 0 0;
    }
    45% {
      translate: 0
        calc(-1.5 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px)));
    }
  }
  @keyframes ddd-motion-spin {
    0% {
      rotate: 0deg;
    }
    100% {
      rotate: 360deg;
    }
  }
  @keyframes ddd-motion-nudge {
    0%,
    100% {
      translate: 0 0;
    }
    40% {
      translate: calc(
          1.25 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
        )
        0;
    }
    70% {
      translate: calc(
          -0.25 * var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
        )
        0;
    }
  }
  @keyframes ddd-motion-strike {
    0%,
    80%,
    100% {
      rotate: 0deg;
    }
    35% {
      rotate: -24deg;
    }
    60% {
      rotate: 8deg;
    }
  }
  @keyframes ddd-motion-glow {
    0%,
    100% {
      filter: drop-shadow(0 0 0 currentColor) brightness(1);
    }
    50% {
      filter: drop-shadow(
          0 0 var(--ddd-motion-icon-distance, var(--ddd-spacing-1, 4px))
            currentColor
        )
        brightness(1.2);
    }
  }
`,oa=o=>`animation: ddd-motion-${o} var(--ddd-motion-icon-duration, var(--ddd-duration-slow, 600ms)) var(--ddd-motion-icon-timing, var(--ddd-timing-ease, ease-in-out)) 1;`,la=o=>{const e=[`.ddd-motion-${o}`,`[motion="${o}"]`],t=[`.ddd-motion-${o}:hover`,`.ddd-motion-${o}:focus-visible`,`.ddd-motion-${o}.ddd-motion-play`];return e.forEach(a=>{["hover","focus-within"].forEach(d=>{t.push(`.ddd-motion-trigger:${d} ${a}`),t.push(`:host(.ddd-motion-trigger:${d}) ${a}`),t.push(`:host(.ddd-motion-trigger:${d}) ::slotted(${a})`)})}),t.join(`,
`)},ra=o=>[`:host([motion="${o}"]:hover)`,`:host([motion="${o}"]:focus-visible)`,`:host([motion="${o}"][motion-active])`].join(`,
`),ia=o=>Je.map(e=>`${o(e)} {
${oa(e)}
}`).join(`
`),sa=h`
  html {
    --ddd-motion-icon-duration: var(--ddd-duration-slow, 600ms);
    --ddd-motion-icon-timing: var(--ddd-timing-ease, ease-in-out);
    --ddd-motion-icon-distance: var(--ddd-spacing-1, 4px);
  }
`,Qe=o=>`@media (prefers-reduced-motion: no-preference) {
${da.cssText}
${ia(o)}
}`,na=u(sa.cssText+Qe(la)),ca=u(Qe(ra));function ma(o){const e=ca.styleSheet;return!o||!e||!o.adoptedStyleSheets?!1:(o.adoptedStyleSheets.indexOf(e)===-1&&(o.adoptedStyleSheets=[...o.adoptedStyleSheets,e]),!0)}globalThis.document&&globalThis.dispatchEvent&&(globalThis.DDDMotion=globalThis.DDDMotion||{},globalThis.DDDMotion.names=Je,globalThis.DDDMotion.adoptHost=ma,globalThis.dispatchEvent(new CustomEvent("ddd-motion-ready"))),h`
  @keyframes ddd-glyph-spread-left {
    50% {
      transform: translateX(-1.6px);
    }
  }
  @keyframes ddd-glyph-spread-right {
    50% {
      transform: translateX(1.6px);
    }
  }
  @keyframes ddd-glyph-pop {
    50% {
      transform: scale(1.18);
    }
  }
  @keyframes ddd-glyph-nudge {
    50% {
      transform: translateX(1.4px) scale(1.12);
    }
  }
  @keyframes ddd-glyph-blink {
    50% {
      opacity: 0.25;
    }
  }
  @keyframes ddd-glyph-swing {
    25% {
      transform: rotate(-9deg);
    }
    75% {
      transform: rotate(9deg);
    }
  }
  @keyframes ddd-glyph-scan {
    0% {
      transform: translateY(-1.6px);
      opacity: 0.4;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: translateY(1.6px);
      opacity: 0.4;
    }
  }
  @keyframes ddd-glyph-snap {
    0% {
      transform: translate(2.4px, -3px) rotate(16deg);
    }
    35%,
    100% {
      transform: none;
    }
    45% {
      transform: scale(1.1);
    }
  }
  @keyframes ddd-glyph-float {
    0%,
    100% {
      transform: translate(0, 0) scale(1);
    }
    30% {
      transform: translate(0.5px, -0.7px) scale(1.35);
    }
    65% {
      transform: translate(-0.4px, 0.5px) scale(1);
    }
  }
  @keyframes ddd-glyph-signal {
    50% {
      opacity: 0.35;
    }
  }
  @keyframes ddd-glyph-fire {
    0%,
    60%,
    100% {
      transform: scale(1);
    }
    30% {
      transform: scale(1.6);
    }
  }
`;/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const pa=h`
  @media (prefers-reduced-motion: reduce) {
    :host,
    *,
    *::before,
    *::after {
      animation-duration: var(--ddd-duration-reduced, 0.01ms) !important;
      animation-iteration-count: 1 !important;
      transition-duration: var(--ddd-duration-reduced, 0.01ms) !important;
      transition-delay: 0ms !important;
      scroll-behavior: auto !important;
    }
  }
`;/**
 * Copyright 2024 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const ha=[Ye,ne],ue=function(o){return class extends o{constructor(){super(),this.isSafari=globalThis.safari!==void 0,J&&!J.systems.ddd&&(J.addDesignSystem({name:"ddd",styles:[...Kt,na],fonts:Bt,integrations:{hax:{importer:()=>Promise.resolve().then(function(){return Aa}),exportName:"registerDDDStyleGuideAuthoring",shouldLoad:e=>!!e&&!!e.editMode&&e.isAuthenticated!==!1,options:{HAXOptionSampleFactory:qt}}},templates:{importer:()=>Promise.resolve().then(function(){return Pa}),exportName:"dddTemplates"},onload:()=>{CSS.supports("initial-letter","1")||(console.warn("CSS feature: initial-letter not supported"),console.warn("Adding dropCap-noSupport class"),globalThis.document.body.classList.add("dropCap-noSupport"))},hax:!0}),J.active="ddd")}static get properties(){return{...super.properties,isSafari:{type:Boolean,reflect:!0,attribute:"is-safari"}}}static get styles(){let e=[];return super.styles&&(e=super.styles),[e,Ye,pa]}static get ssrStyles(){!this.elementStyles&&typeof this.finalize=="function"&&this.finalize();const e=this.ssrKeepsDDDReset===!0?[ne]:ha;return(this.elementStyles||[]).filter(t=>!e.includes(t))}}};class Ze extends ue(He(y)){constructor(){super()}static get tag(){return"d-d-d"}}if(globalThis.customElements.define(Ze.tag,Ze),globalThis.document&&globalThis.addEventListener){const o=()=>Promise.resolve().then(function(){return Ba}).then(({activateDesignSystemTemplates:e})=>e(),()=>{});globalThis.HaxStore&&globalThis.HaxStore.instance?o():globalThis.addEventListener("hax-store-ready",o,{once:!0})}const ge="gc_roster_map",D={NONE:"\xB7",DONE:"\u2713",WAIT:"\u23F3",RECLAIM:"\u21A9",LATE:"\u23F0",NA:"\u2013"};class et extends ue(y){static get tag(){return"gc-progress-board"}static get properties(){return{...super.properties,src:{type:String,reflect:!0},view:{type:String,reflect:!0},kkm:{type:Number,reflect:!0},data:{type:Object,state:!0},rosterMap:{type:Object,state:!0},error:{type:String,state:!0},selectedId:{type:String,state:!0}}}constructor(){super(),this.src="files/payload.json",this.view="summary",this.kkm=75,this.data=null,this.rosterMap=null,this.error="",this._loadedSrc=null,this.selectedId=""}static get haxProperties(){return{canScale:!0,canPosition:!1,canEditSource:!0,gizmo:{title:"Papan Progres Kelas",description:"Ringkasan, matriks progres, dan remidi siswa dari data Google Classroom anonim (payload.json).",icon:"icons:assignment",color:"green",tags:["pendidikan","classroom","progres"],groups:[],handles:[],meta:{author:"gc-progress-board"}},settings:{configure:[{property:"src",title:"Sumber data",description:"Path payload.json relatif akar situs",inputMethod:"textfield"},{property:"view",title:"Mode tampilan",description:"Ringkasan kelas, matriks per siswa, atau daftar remidi",inputMethod:"select",options:{summary:"Ringkasan",matrix:"Matriks siswa",remedy:"Remidi"}},{property:"kkm",title:"KKM",description:"Kriteria ketercapaian minimal (default 75)",inputMethod:"number"}],advanced:[]},demoSchema:[{tag:"gc-progress-board",properties:{src:"files/payload.json",view:"summary",kkm:75},content:""}]}}connectedCallback(){super.connectedCallback(),this.loadRoster(),this._loadedSrc!==this.src&&this.loadData()}updated(e){e.has("src")&&this._loadedSrc!==this.src&&this.loadData()}async loadData(){this.error="",this.data=null;try{const e=await fetch(this.src);if(!e.ok)throw new Error("HTTP "+e.status+" saat memuat "+this.src);this.data=await e.json(),this._loadedSrc=this.src}catch(e){this.error=String(e)}}loadRoster(){try{const e=globalThis.localStorage.getItem(ge);this.rosterMap=e?JSON.parse(e):null}catch{this.rosterMap=null}}displayName(e){return this.rosterMap&&this.rosterMap[e]?this.rosterMap[e]:""}onRosterFile(e){const t=e.target,a=t.files&&t.files[0];if(!a)return;const d=new FileReader;d.onload=()=>{try{const l=JSON.parse(String(d.result));globalThis.localStorage.setItem(ge,JSON.stringify(l)),this.loadRoster()}catch(l){this.error="Roster JSON tidak valid: "+String(l)}},d.readAsText(a)}clearRoster(){globalThis.localStorage.removeItem(ge),this.loadRoster()}toggleDetail(e){this.selectedId=this.selectedId===e?"":e}gradeFor(e,t){const a=(e.gradeByIdx||[]).find(function(d){return d.idx===t});return a?a.grade:null}renderDetail(e){return m`<table class="detail-table">
      <thead>
        <tr>
          <th scope="col">Tugas</th>
          <th scope="col">Status</th>
          <th scope="col">Nilai</th>
        </tr>
      </thead>
      <tbody>
        ${(e.targetIdx||[]).map(t=>{const a=this.symbolFor(e,t),d=this.gradeFor(e,t);return m`<tr>
            <td>${this.workTitle(t)}</td>
            <td title="${a.title}">${a.symbol} ${a.title}</td>
            <td>${d===null?"\u2013":d}</td>
          </tr>`})}
      </tbody>
    </table>`}workTitle(e){const t=this.data&&this.data.courseWork[e]||null;return t?t.title:"Tugas "+(e+1)}symbolFor(e,t){if((e.targetIdx||[]).indexOf(t)===-1)return{symbol:D.NA,title:"tidak ditugaskan"};if((e.lateIdx||[]).indexOf(t)!==-1)return{symbol:D.LATE,title:"terlambat"};const a=(e.states||[]).find(function(r){return r.idx===t}),d=a?a.state:0;if(d===2)return{symbol:D.DONE,title:"dinilai / dikembalikan"};if(d===1)return{symbol:D.WAIT,title:"menunggu review"};if(d===3)return{symbol:D.RECLAIM,title:"ditarik siswa"};const l=this.data&&this.data.courseWork[t]||{};return l.due&&new Date(l.due).getTime()<Date.now()?{symbol:D.LATE,title:"lewat tenggat, belum dikumpulkan"}:{symbol:D.NONE,title:"belum ada aksi"}}average(e){const t=(e.gradeByIdx||[]).map(function(a){return a.grade});return t.length?t.reduce(function(a,d){return a+d},0)/t.length:null}fmt(e){return Math.round(e*10)/10}missingIdx(e){const t=e.targetIdx||[],a=e.states||[];return t.filter(function(d){const l=a.find(function(r){return r.idx===d});return!l||l.state===0})}remedyDetail(e){const t=this.data&&this.data.courseWork||[],a=this.average(e),d={avg:a,lowAvg:a!==null&&a<this.kkm,kosong:[],remidi:[],tunggu:[],telat:[]};return this.missingIdx(e).forEach(function(l){d.kosong.push(t[l]?t[l].title:"Tugas "+(l+1))}),(e.gradeByIdx||[]).forEach(function(l){l.grade<this.kkm&&d.remidi.push((t[l.idx]?t[l.idx].title:"Tugas "+(l.idx+1))+" ("+l.grade+")")},this),(e.waitingReviewIdx||[]).forEach(function(l){d.tunggu.push(t[l]?t[l].title:"Tugas "+(l+1))}),(e.lateIdx||[]).forEach(function(l){d.telat.push(t[l]?t[l].title:"Tugas "+(l+1))}),d}remedyStudents(){const e=this,t=[];return(this.data.students||[]).forEach(function(a){const d=e.remedyDetail(a);(d.lowAvg||d.kosong.length)&&t.push({student:a,detail:d})}),t}waitingTotal(){return(this.data.students||[]).reduce(function(e,t){return e+(t.waitingReviewIdx||[]).length},0)}render(){if(this.error)return m`<p class="state" role="alert">Gagal memuat data: ${this.error}</p>`;if(!this.data)return m`<p class="state">Memuat data progres…</p>`;let e=m``;return this.view==="matrix"?e=this.renderMatrix():this.view==="remedy"?e=this.renderRemedy():e=this.renderSummary(),m`${this.renderLoader()}${e}`}renderLoader(){const e=this.rosterMap?Object.keys(this.rosterMap).length+" nama lokal aktif":"belum ada nama lokal";return m`<div class="loader" part="loader">
      <label>
        Muat roster lokal (JSON {"AY-01": "Nama"}):
        <input type="file" accept=".json,application/json" @change="${this.onRosterFile}" />
      </label>
      <button @click="${this.clearRoster}">Hapus roster lokal</button>
      <span class="loader-status">${e}</span>
    </div>`}renderSummary(){const e=[{label:"Total siswa",value:(this.data.roster||[]).length},{label:"Jumlah tugas",value:(this.data.courseWork||[]).length},{label:"Menunggu review",value:this.waitingTotal(),tone:"wait"},{label:"Perlu remidi (KKM "+this.kkm+")",value:this.remedyStudents().length,tone:"remedy"}];return m`<div class="cards">
      ${e.map(t=>m`<div class="card ${t.tone||""}">
          <div class="card-value">${t.value}</div>
          <div class="card-label">${t.label}</div>
        </div>`)}
    </div>`}renderMatrix(){const e=this.data.courseWork||[],t=this.data.students||[],a=this;return m`<table>
      <caption>Matriks progres siswa — simbol: ✓ dinilai, ⏳ menunggu review, · belum ada aksi, ↩ ditarik, – tidak ditugaskan, ⏰ terlambat/lewat tenggat</caption>
      <thead>
        <tr>
          <th scope="col">Kode</th>
          ${e.map(function(d,l){return m`<th scope="col" title="${d.title||""}">${a.workTitle(l)}</th>`})}
          <th scope="col">Nilai</th>
          <th scope="col">Selesai</th>
          <th scope="col">Rata-rata</th>
        </tr>
      </thead>
      <tbody>
        ${t.map(function(d){const l=a.average(d),r=a.displayName(d.id);return m`<tr>
            <td class="code">
              <button
                class="code"
                @click="${()=>a.toggleDetail(d.id)}"
                aria-expanded="${a.selectedId===d.id?"true":"false"}"
              >
                ${d.id}
              </button>
              ${r?m`<span class="name"> ${r}</span>`:m``}
            </td>
            ${e.map(function(s,i){const n=a.symbolFor(d,i);return m`<td class="cell-${n.symbol}"
                title="${n.title}">${n.symbol}</td>`})}
            <td>
              ${(d.gradeByIdx||[]).map(function(s){return s.grade}).join(", ")||"\u2013"}
            </td>
            <td>${a.fmt(d.completionRate||0)}%</td>
            <td>${l===null?"\u2013":a.fmt(l)}</td>
          </tr>
          ${a.selectedId===d.id?m`<tr class="detail">
                <td colspan="${e.length+4}">${a.renderDetail(d)}</td>
              </tr>`:m``}`})}
      </tbody>
    </table>`}renderRemedy(){const e=this.remedyStudents();if(!e.length)return m`<p class="state">Tidak ada siswa yang perlu remidi.</p>`;const t=this;return m`<ul class="remedy-list">
      ${e.map(function(a){const d=a.student,l=a.detail,r=t.displayName(d.id);return m`<li>
          <div class="code">
            <button
              class="code"
              @click="${()=>t.toggleDetail(d.id)}"
              aria-expanded="${t.selectedId===d.id?"true":"false"}"
            >
              ${d.id}
            </button>
            ${r?m`<span class="name"> ${r}</span>`:m``}
          </div>
          ${t.selectedId===d.id?t.renderDetail(d):m``}
          <p class="reason">
            ${l.lowAvg?m`<span>Rata-rata ${t.fmt(l.avg)} &lt; KKM ${t.kkm}</span>`:m``}
            ${l.kosong.length?m`<span>${l.kosong.length} tugas kosong</span>`:m``}
          </p>
          <ul class="fix">
            ${l.kosong.length?m`<li>Tugas kosong: ${l.kosong.join("; ")}</li>`:m``}
            ${l.remidi.length?m`<li>Nilai di bawah KKM: ${l.remidi.join("; ")}</li>`:m``}
            ${l.tunggu.length?m`<li>Menunggu review: ${l.tunggu.join("; ")}</li>`:m``}
            ${l.telat.length?m`<li>Terlambat: ${l.telat.join("; ")}</li>`:m``}
          </ul>
        </li>`})}
    </ul>`}static get styles(){return[super.styles,h`
        :host {
          display: block;
          font-family: var(--ddd-font-primary, sans-serif);
          color: var(--ddd-theme-default-coalyGray);
          background-color: var(--ddd-theme-default-white);
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-md);
          padding: var(--ddd-spacing-4);
        }
        .loader {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-3);
          padding: var(--ddd-spacing-2) 0 var(--ddd-spacing-3);
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
          border-bottom: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          margin-bottom: var(--ddd-spacing-3);
        }
        .loader input[type='file'] {
          font: inherit;
        }
        .loader button {
          font: inherit;
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-sm);
          background-color: var(--ddd-theme-default-white);
          color: var(--ddd-theme-default-coalyGray);
          padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
          cursor: pointer;
        }
        .loader button:hover,
        .loader button:focus-visible {
          background-color: var(--ddd-theme-default-limestoneLight);
        }
        .loader-status {
          color: var(--ddd-theme-default-success);
        }
        .state {
          padding: var(--ddd-spacing-3) 0;
        }
        .cards {
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-3);
        }
        .card {
          flex: 1 1 140px;
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-radius: var(--ddd-radius-md);
          padding: var(--ddd-spacing-3);
          text-align: center;
          background-color: var(--ddd-theme-default-limestoneMaxLight);
        }
        .card-value {
          font-family: var(--ddd-font-heading, inherit);
          font-size: var(--ddd-font-size-xxl);
          font-weight: var(--ddd-font-weight-bold);
          color: var(--ddd-theme-default-nittanyNavy);
        }
        .card.wait .card-value {
          color: var(--ddd-theme-default-warning);
        }
        .card.remedy .card-value {
          color: var(--ddd-theme-default-error);
        }
        .card-label {
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        caption {
          text-align: left;
          font-size: var(--ddd-font-size-xs);
          color: var(--ddd-theme-default-slateGray);
          padding-bottom: var(--ddd-spacing-2);
        }
        th,
        td {
          border: var(--ddd-border-xs) solid var(--ddd-theme-default-limestoneLight);
          padding: var(--ddd-spacing-2) var(--ddd-spacing-3);
          font-size: var(--ddd-font-size-xs);
          text-align: left;
          vertical-align: top;
        }
        th {
          background-color: var(--ddd-theme-default-limestoneLight);
          font-weight: var(--ddd-font-weight-medium);
        }
        .cell-✓ {
          color: var(--ddd-theme-default-success);
          text-align: center;
        }
        .cell-⏳ {
          color: var(--ddd-theme-default-warning);
          text-align: center;
        }
        .cell-· {
          color: var(--ddd-theme-default-slateLight);
          text-align: center;
        }
        .cell-↩ {
          color: var(--ddd-theme-default-info);
          text-align: center;
        }
        .cell-⏰ {
          color: var(--ddd-theme-default-error);
          text-align: center;
        }
        .cell-– {
          color: var(--ddd-theme-default-slateLight);
          text-align: center;
        }
        .name {
          color: var(--ddd-theme-default-slateGray);
          font-style: italic;
        }
        .remedy-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: var(--ddd-spacing-3);
        }
        .remedy-list > li {
          border: var(--ddd-border-sm) solid var(--ddd-theme-default-limestoneLight);
          border-left: var(--ddd-border-lg) solid var(--ddd-theme-default-error);
          border-radius: var(--ddd-radius-sm);
          padding: var(--ddd-spacing-3);
        }
        .reason {
          display: flex;
          gap: var(--ddd-spacing-3);
          flex-wrap: wrap;
          font-weight: var(--ddd-font-weight-medium);
          margin: var(--ddd-spacing-1) 0;
        }
        .fix {
          margin: 0;
          padding-left: var(--ddd-spacing-5);
          font-size: var(--ddd-font-size-xs);
        }
        .code button {
          font: inherit;
          border: none;
          background: none;
          padding: 0;
          color: var(--ddd-theme-default-link);
          cursor: pointer;
          text-decoration: underline;
        }
        .code button:hover,
        .code button:focus-visible {
          color: var(--ddd-theme-default-navy);
        }
        .detail-row > td,
        .detail > td {
          background-color: var(--ddd-theme-default-limestoneMaxLight);
        }
        .detail-table {
          width: 100%;
          border-collapse: collapse;
          margin: var(--ddd-spacing-1) 0;
        }
        .detail-table th,
        .detail-table td {
          border: var(--ddd-border-xs) solid var(--ddd-theme-default-limestoneLight);
          padding: var(--ddd-spacing-1) var(--ddd-spacing-2);
          font-size: var(--ddd-font-size-xs);
        }
        @media print {
          .loader,
          .detail-row,
          .detail-table {
            display: none;
          }
        }
      `]}}globalThis.customElements.define(et.tag,et);/**
 * Copyright 2020 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */class M extends y{static get ssrStyles(){return[h`
        :host {
          display: none;
        }
      `]}static get styles(){return[h`
        :host {
          display: block;
          position: absolute;
          outline: none;
          z-index: var(--ddd-z-tooltip, 10100);
          -moz-user-select: none;
          -ms-user-select: none;
          -webkit-user-select: none;
          user-select: none;
          cursor: default;
          pointer-events: none;
        }
        /* a shown tooltip can be hovered without disappearing (WCAG 1.4.13) */
        :host([data-showing]) {
          pointer-events: auto;
        }

        #tooltip {
          display: block;
          outline: none;
          font-size: var(--simple-tooltip-font-size, 10px);
          line-height: var(--simple-tooltip-line-height, var(--ddd-lh-100, 1));
          /* unset, these inherit from where the tooltip sits, as before */
          font-family: var(--simple-tooltip-font-family);
          font-weight: var(--simple-tooltip-font-weight);
          text-transform: var(--simple-tooltip-text-transform);
          background-color: var(--simple-tooltip-background, #616161);
          color: var(--simple-tooltip-text-color, white);
          padding: var(--simple-tooltip-padding, 8px);
          margin: var(--simple-tooltip-margin, 0px);
          border-radius: var(--simple-tooltip-border-radius, 2px);
          width: var(--simple-tooltip-width);
          /* a cap, so a long tip wraps instead of running across the page */
          max-width: var(--simple-tooltip-max-width, none);
          overflow-wrap: break-word;
        }

        @keyframes keyFrameScaleUp {
          0% {
            transform: scale(0);
          }

          100% {
            transform: scale(1);
          }
        }

        @keyframes keyFrameScaleDown {
          0% {
            transform: scale(1);
          }

          100% {
            transform: scale(0);
          }
        }

        @keyframes keyFrameFadeInOpacity {
          0% {
            opacity: 0;
          }

          100% {
            opacity: var(--simple-tooltip-opacity, 0.9);
          }
        }

        @keyframes keyFrameFadeOutOpacity {
          0% {
            opacity: var(--simple-tooltip-opacity, 0.9);
          }

          100% {
            opacity: 0;
          }
        }

        @keyframes keyFrameSlideDownIn {
          0% {
            transform: translateY(-2000px);
            opacity: 0;
          }

          10% {
            opacity: var(--ddd-opacity-20, 0.2);
          }

          100% {
            transform: translateY(0);
            opacity: var(--simple-tooltip-opacity, 0.9);
          }
        }

        @keyframes keyFrameSlideDownOut {
          0% {
            transform: translateY(0);
            opacity: var(--simple-tooltip-opacity, 0.9);
          }

          10% {
            opacity: var(--ddd-opacity-20, 0.2);
          }

          100% {
            transform: translateY(-2000px);
            opacity: 0;
          }
        }

        .fade-in-animation {
          opacity: 0;
          animation-delay: var(--simple-tooltip-delay-in, 500ms);
          animation-name: keyFrameFadeInOpacity;
          animation-iteration-count: 1;
          animation-timing-function: ease-in;
          animation-duration: var(--simple-tooltip-duration-in, 500ms);
          animation-fill-mode: forwards;
        }

        .fade-out-animation {
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 0ms);
          animation-name: keyFrameFadeOutOpacity;
          animation-iteration-count: 1;
          animation-timing-function: var(--ddd-timing-exit, ease-in);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .scale-up-animation {
          transform: scale(0);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-in, 500ms);
          animation-name: keyFrameScaleUp;
          animation-iteration-count: 1;
          animation-timing-function: ease-in;
          animation-duration: var(--simple-tooltip-duration-in, 500ms);
          animation-fill-mode: forwards;
        }

        .scale-down-animation {
          transform: scale(1);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameScaleDown;
          animation-iteration-count: 1;
          animation-timing-function: var(--ddd-timing-exit, ease-in);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .slide-down-animation {
          transform: translateY(-2000px);
          opacity: 0;
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameSlideDownIn;
          animation-iteration-count: 1;
          animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .slide-down-animation-out {
          transform: translateY(0);
          opacity: var(--simple-tooltip-opacity, 0.9);
          animation-delay: var(--simple-tooltip-delay-out, 500ms);
          animation-name: keyFrameSlideDownOut;
          animation-iteration-count: 1;
          animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
          animation-duration: var(--simple-tooltip-duration-out, 500ms);
          animation-fill-mode: forwards;
        }

        .cancel-animation {
          animation-delay: -30s !important;
        }

        /* reduced motion: near-zero duration, not none, because show and
           hide finish on animationend. The delay before showing is timing,
           not motion, and stays. */
        @media (prefers-reduced-motion: reduce) {
          .fade-in-animation,
          .fade-out-animation,
          .scale-up-animation,
          .scale-down-animation,
          .slide-down-animation,
          .slide-down-animation-out {
            animation-duration: var(--ddd-duration-reduced, 0.01ms);
          }
        }

        /* #tooltip.hidden (not .hidden) so the id-level width/padding/margin
           on #tooltip above cannot override the 1px visually-hidden box */
        #tooltip.hidden {
          position: absolute;
          left: -10000px;
          inset-inline-start: -10000px;
          inset-inline-end: initial;
          top: auto;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: 0;
          overflow: hidden;
        }
      `]}render(){return m` <div
      id="tooltip"
      class="hidden"
      @animationend="${this._onAnimationEnd}"
    >
      <slot></slot>
    </div>`}static get properties(){return{...super.properties,for:{type:String},manualMode:{type:Boolean,attribute:"manual-mode"},position:{type:String},fitToVisibleBounds:{type:Boolean,attribute:"fit-to-visible-bounds"},offset:{type:Number},marginTop:{type:Number,attribute:"margin-top"},animationDelay:{type:Number,attribute:"animation-delay"},animationEntry:{type:String,attribute:"animation-entry"},animationExit:{type:String,attribute:"animation-exit"},_showing:{type:Boolean}}}static get tag(){return"simple-tooltip"}constructor(){super(),this.manualMode=!1,this.position="bottom",this.fitToVisibleBounds=!1,this.offset=14,this.marginTop=14,this.animationEntry="",this.animationExit="",this.animationConfig={entry:[{name:"fade-in-animation",node:this,timing:{delay:0}}],exit:[{name:"fade-out-animation",node:this}]},this.__boundAnimationEnd=this._onAnimationEnd.bind(this),this.__boundHostMouseEnter=()=>clearTimeout(this.__hideTimer),this.__boundHostMouseLeave=()=>this._hideSoon(),this.__boundShow=()=>{clearTimeout(this.__hideTimer),this.show()},this.__boundHide=this.hide.bind(this),this.__boundHideSoon=()=>this._hideSoon(),this.__boundEscape=e=>{e.key==="Escape"&&this._showing&&this.hide()}}get target(){let e=this.parentNode,t=this.getRootNode(),a;return this.for?a=t.querySelector("#"+CSS.escape(this.for)):a=e.nodeType==Node.DOCUMENT_FRAGMENT_NODE?t.host:e,a}connectedCallback(){super.connectedCallback(),this.addEventListener("webkitAnimationEnd",this.__boundAnimationEnd),this.addEventListener("mouseenter",this.__boundHostMouseEnter),this.addEventListener("mouseleave",this.__boundHostMouseLeave),this.manualMode||this._findTarget()}disconnectedCallback(){globalThis.removeEventListener("keydown",this.__boundEscape,!0),clearTimeout(this.__hideTimer),this._removeListeners(),this._unlinkTarget(),this.removeEventListener("webkitAnimationEnd",this.__boundAnimationEnd),this.removeEventListener("mouseenter",this.__boundHostMouseEnter),this.removeEventListener("mouseleave",this.__boundHostMouseLeave),super.disconnectedCallback()}playAnimation(e){e==="entry"?this.show():e==="exit"&&this.hide()}cancelAnimation(){this.shadowRoot.querySelector("#tooltip").classList.add("cancel-animation")}show(){if(!this._showing){if(!this.shadowRoot||!this.shadowRoot.querySelector("#tooltip")){this.updateComplete.then(()=>{this.shadowRoot&&this.shadowRoot.querySelector("#tooltip")&&this.show()});return}if(this.textContent.trim()===""){let e=!0,t=this.children;for(let a=0;a<t.length;a++)if(t[a].textContent.trim()!==""){e=!1;break}if(e)return}this._showing=!0,this.setAttribute("data-showing",""),this._linkTarget(),globalThis.addEventListener("keydown",this.__boundEscape,!0),this.shadowRoot.querySelector("#tooltip").classList.remove("hidden"),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.updatePosition(),this._animationPlaying=!0,this.shadowRoot.querySelector("#tooltip").classList.add(this._getAnimationType("entry"))}}_timeToMs(e){if(typeof e!="string")return 0;let t=e.trim();if(t.endsWith("ms")){let d=parseFloat(t.replace("ms",""));return Number.isNaN(d)?0:d}if(t.endsWith("s")){let d=parseFloat(t.replace("s",""));return Number.isNaN(d)?0:d*1e3}let a=parseFloat(t);return Number.isNaN(a)?0:a}_getExitAnimationTiming(){let e=this.shadowRoot&&this.shadowRoot.querySelector?this.shadowRoot.querySelector("#tooltip"):null;if(!e||!globalThis.getComputedStyle)return{delay:0,duration:0};let t=globalThis.getComputedStyle(e),a=(t.animationDuration||"0s").split(",")[0].trim(),d=(t.animationDelay||"0s").split(",")[0].trim();return{delay:this._timeToMs(d),duration:this._timeToMs(a)}}hide(){if(clearTimeout(this.__hideTimer),!this._showing)return;if(this.removeAttribute("data-showing"),globalThis.removeEventListener("keydown",this.__boundEscape,!0),this._animationPlaying){this._showing=!1,this._cancelAnimation();return}else this._onAnimationFinish();this._showing=!1,this._animationPlaying=!0;let e=this._getExitAnimationTiming(),t=e.delay+e.duration;clearTimeout(this.__debounceCancel),this.__debounceCancel=setTimeout(()=>{this._cancelAnimation()},Math.max(0,t+50)),t===0&&globalThis.requestAnimationFrame(()=>this._onAnimationEnd())}updatePosition(){if(!this._target)return;const e=this.offsetParent;if(!e&&this.getClientRects().length===0)return;let t=this.offset;this.marginTop!=14&&this.offset==14&&(t=this.marginTop);let a=e?e.getBoundingClientRect():{left:0,top:0,height:globalThis.innerHeight},d=this._target.getBoundingClientRect(),l=this.getBoundingClientRect(),r=(d.width-l.width)/2,s=(d.height-l.height)/2,i=d.left-a.left,n=d.top-a.top,p,c;switch(this.position){case"top":p=i+r,c=n-l.height-t;break;case"bottom":p=i+r,c=n+d.height+t;break;case"left":p=i-l.width-t,c=n+s;break;case"right":p=i+d.width+t,c=n+s;break}let f=!0,g=!0;this.fitToVisibleBounds?(a.left+p+l.width>globalThis.innerWidth?(this.style.right="0px",this.style.left="auto",f=!1):(f=p>=0,this.style.left=Math.max(0,p)+"px",this.style.right="auto"),a.top+c+l.height>globalThis.innerHeight?(this.style.bottom=a.height-n+t+"px",this.style.top="auto",g=!1):(g=c>=-a.top,this.style.top=Math.max(-a.top,c)+"px",this.style.bottom="auto")):(this.style.left=p+"px",this.style.top=c+"px");const v=this.getBoundingClientRect();if(f){const w=d.left+(p-i)-v.left;Math.abs(w)>.5&&(this.style.left=p+w+"px")}if(g){const w=d.top+(c-n)-v.top;Math.abs(w)>.5&&(this.style.top=c+w+"px")}this.fitToVisibleBounds&&this._fitInsideClip()}_visibleClipBox(){let e=0,t=globalThis.innerWidth,a=this.parentNode;for(;a;){if(a.nodeType===11){a=a.host;continue}if(a.nodeType!==1||a===globalThis.document.body)break;if(globalThis.getComputedStyle(a).overflowX!=="visible"){const l=a.getBoundingClientRect();e=Math.max(e,l.left),t=Math.min(t,l.right)}a=a.assignedSlot||a.parentNode}return{left:e,right:t}}_fitInsideClip(){const t=this._visibleClipBox(),a=this.getBoundingClientRect();if(a.width===0||t.right-t.left<a.width)return;let d=0;if(a.left<t.left+4?d=t.left+4-a.left:a.right>t.right-4&&(d=t.right-4-a.right),Math.abs(d)>.5){const l=parseFloat(globalThis.getComputedStyle(this).left)||0;this.style.left=l+d+"px",this.style.right="auto"}}_addListeners(){this._target&&(this._target.addEventListener("mouseenter",this.__boundShow),this._target.addEventListener("focus",this.__boundShow),this._target.addEventListener("mouseleave",this.__boundHideSoon),this._target.addEventListener("blur",this.__boundHide),this._target.addEventListener("tap",this.__boundHide))}_findTarget(){this.manualMode||this._removeListeners(),this._unlinkTarget(),this._target=this.target,this.manualMode||this._addListeners(),this._linkTarget()}_hideSoon(){clearTimeout(this.__hideTimer),this.__hideTimer=setTimeout(()=>this.hide(),150)}_tooltipText(){return(this.textContent||"").trim().replace(/\s+/g," ")}_syncRole(){this._tooltipText()!==""?this.setAttribute("role","tooltip"):this.removeAttribute("role")}_linkTarget(){const e=this._target;if(!e||!e.getAttribute||!this.isConnected)return;const t=this._tooltipText(),a=(e.getAttribute("aria-label")||e.getAttribute("label")||e.getAttribute("title")||e.textContent||"").trim().replace(/\s+/g," ");if(!t||t.toLowerCase()===a.toLowerCase()){this._unlinkTarget();return}if(e.getRootNode()===this.getRootNode()){this.id||(M.__count=(M.__count||0)+1,this.id=`simple-tooltip-${M.__count}`);const d=(e.getAttribute("aria-describedby")||"").split(/\s+/).filter(l=>l!=="");d.includes(this.id)||(d.push(this.id),e.setAttribute("aria-describedby",d.join(" "))),this.__linked={target:e,id:this.id}}else if("ariaDescribedByElements"in e&&e.getRootNode().host!==this){const d=e.ariaDescribedByElements||[];d.includes(this)||(e.ariaDescribedByElements=[...d,this]),this.__linked={target:e}}}_unlinkTarget(){const e=this.__linked;if(!e)return;const t=e.target;if(e.id){const a=(t.getAttribute("aria-describedby")||"").split(/\s+/).filter(d=>d!==""&&d!==e.id);a.length?t.setAttribute("aria-describedby",a.join(" ")):t.removeAttribute("aria-describedby")}else if(t.ariaDescribedByElements){const a=t.ariaDescribedByElements.filter(d=>d!==this);t.ariaDescribedByElements=a.length?a:null}this.__linked=null}_manualModeChanged(){this.manualMode?this._removeListeners():this._addListeners()}_cancelAnimation(){clearTimeout(this.__debounceCancel),this._animationPlaying=!1,this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("entry")),this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.add("hidden")}_onAnimationFinish(){this._showing&&(this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("entry")),this.shadowRoot.querySelector("#tooltip").classList.remove("cancel-animation"),this.shadowRoot.querySelector("#tooltip").classList.add(this._getAnimationType("exit")))}_onAnimationEnd(){this._animationPlaying=!1,this._showing||(this.shadowRoot.querySelector("#tooltip").classList.remove(this._getAnimationType("exit")),this.shadowRoot.querySelector("#tooltip").classList.add("hidden"))}_getAnimationType(e){if(e==="entry"&&this.animationEntry!=="")return this.animationEntry;if(e==="exit"&&this.animationExit!=="")return this.animationExit;if(this.animationConfig[e]&&typeof this.animationConfig[e][0].name=="string"){if(this.animationConfig[e][0].timing&&this.animationConfig[e][0].timing.delay&&this.animationConfig[e][0].timing.delay!==0){let t=this.animationConfig[e][0].timing.delay;e==="entry"?globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-in",t+"ms"):e==="exit"&&globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-out",t+"ms")}return this.animationConfig[e][0].name}}_removeListeners(){this._target&&(this._target.removeEventListener("mouseenter",this.__boundShow),this._target.removeEventListener("focus",this.__boundShow),this._target.removeEventListener("mouseleave",this.__boundHideSoon),this._target.removeEventListener("blur",this.__boundHide),this._target.removeEventListener("tap",this.__boundHide))}firstUpdated(e){this._syncRole(),this.setAttribute("tabindex",-1),this._findTarget();const t=this.shadowRoot.querySelector("slot");t&&t.addEventListener("slotchange",()=>{this._syncRole(),this._linkTarget()})}updated(e){e.forEach((t,a)=>{a=="for"&&this._findTarget(this[a],t),a=="manualMode"&&this._manualModeChanged(this[a],t),a=="animationDelay"&&this._delayChange(this[a],t)})}_delayChange(e){e!==500&&globalThis.document.documentElement.style.setProperty("--simple-tooltip-delay-in",e+"ms")}}globalThis.customElements.define(M.tag,M);/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */const k={headline:{name:"Headline",allowedTags:["h1","h2"],default:!0,properties:{"data-design-treatment":"vert","data-primary":"8","data-padding":"xs","data-border-radius":"xs"}},byline:{name:"Byline",allowedTags:["h1","h2","h3","h4","h5","h6"],default:!1,properties:{"data-design-treatment":"horz-10p","data-primary":"8","data-border-radius":"xs"}},sectionDivider:{name:"Section divider",allowedTags:["h2","h3","h4"],default:!1,properties:{"data-design-treatment":"horz-md","data-primary":"2","data-padding":"xs"}},bannerHeading:{name:"Banner",allowedTags:["h2","h3","h4","h5","h6"],default:!1,properties:{"data-design-treatment":"bg","data-primary":"2","data-border-radius":"xs"}},"style-1":{name:"Box Style 1",allowedTags:["p"],default:!1,properties:{"data-design-treatment":"dropCap-sm","data-accent":"2","data-border-radius":"md"}},calloutInfo:{name:"Callout - Info",allowedTags:["p"],default:!1,properties:{"data-primary":"24","data-accent":"9","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutWarning:{name:"Callout - Warning",allowedTags:["p"],default:!1,properties:{"data-primary":"23","data-accent":"8","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutSuccess:{name:"Callout - Success",allowedTags:["p"],default:!1,properties:{"data-primary":"25","data-accent":"10","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},calloutError:{name:"Callout - Error",allowedTags:["p"],default:!1,properties:{"data-primary":"22","data-accent":"7","data-border-radius":"md","data-padding":"s","data-box-shadow":"sm"}},pullQuote:{name:"Pull quote",allowedTags:["blockquote"],default:!1,properties:{"data-design-treatment":"dropCap-sm","data-primary":"2","data-accent":"2","data-border-radius":"xs","data-padding":"s"}},statBlock:{name:"Stat block",allowedTags:["div"],default:!1,properties:{"data-primary":"10","data-accent":"2","data-padding":"m","data-border-radius":"md","data-box-shadow":"sm","data-text-align":"center"}},readingRequired:{name:"Required reading",allowedTags:["ul","ol"],default:!1,properties:{"data-design-treatment":"reading-required"}},readingOptional:{name:"Optional reading",allowedTags:["ul","ol"],default:!1,properties:{"data-design-treatment":"reading-optional"}},listDisc:{name:"Disc bullets",allowedTags:["ul"],default:!1,properties:{"data-design-treatment":"list-disc"}},listCircle:{name:"Circle bullets",allowedTags:["ul"],default:!1,properties:{"data-design-treatment":"list-circle"}},keyPoints:{name:"Key points",allowedTags:["ul"],default:!1,properties:{"data-primary":"2","data-accent":"2","data-border-radius":"md","data-padding":"s"}},listLowerAlpha:{name:"Letters (a, b, c)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-lower-alpha"}},listUpperAlpha:{name:"Capital letters (A, B, C)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-upper-alpha"}},listLowerRoman:{name:"Roman numerals (i, ii, iii)",allowedTags:["ol"],default:!1,properties:{"data-design-treatment":"list-lower-roman"}}};function be(o){return o&&o.toLowerCase?o.toLowerCase():null}function Q(o){return o&&k[o]?k[o]:null}function fa(o){const e=be(o);return e?Object.keys(k).filter(t=>{const a=k[t];return a&&Array.isArray(a.allowedTags)&&a.allowedTags.includes(e)}).map(t=>{const a=k[t];return{value:t,text:a.name}}):[]}function ua(){const o={};return Object.keys(k).forEach(e=>{const t=k[e];t&&t.properties&&Object.keys(t.properties).forEach(a=>{o[a]=!0})}),Object.keys(o)}function ga(o){const e=be(o);if(!e)return null;let t=null;return Object.keys(k).forEach(a=>{const d=k[a];!t&&d&&d.default===!0&&Array.isArray(d.allowedTags)&&d.allowedTags.includes(e)&&(t=a)}),t?{key:t,...k[t]}:null}function ba(o){const e=be(o);if(!e)return null;const t=ga(e);return!t||!t.properties?null:{demoSchema:[{tag:e,properties:{"data-style-guide":t.key,...t.properties},content:""}]}}/**
 * Copyright 2024 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *
 * `d-d-d-sample`: a small swatch + label used to preview a DDD option
 * (a color, spacing, border, font...) in pickers and docs. It is not part
 * of the d-d-d.js entry point so elements that only use DDDSuper do not
 * load it or simple-tooltip. Import it where samples are rendered: the
 * HAX style guide authoring integration (DDDStyleGuideAuthoring.js) and
 * d-d-docs do.
 */class tt extends ue(y){constructor(){super(),this.type=null,this.option=0,this.tooltip=!1}static get styles(){return[super.styles,...Wt,Xe,h`
        :host {
          display: flex;
          padding: 0;
          margin: 0;
          font-size: var(--ddd-font-size-4xs);
        }

        .sample {
          transition:
            background-color var(--ddd-duration-normal, 0.3s) ease-in-out,
            color var(--ddd-duration-normal, 0.3s) ease-in-out,
            border-color var(--ddd-duration-normal, 0.3s) ease-in-out;
        }

        :host([type="accent"]) .sample,
        :host([type="primary"]) .sample {
          border: var(--ddd-border-xs);
          border-radius: var(--ddd-radius-xs);
          height: var(--ddd-spacing-6);
          width: var(--ddd-spacing-6);
          display: inline-block;
        }

        :host([type="border"]) .sample,
        :host([type="border-radius"]) .sample,
        :host([type="box-shadow"]) .sample {
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            light-dark(black, white)
          );
          --ddd-theme-accent: var(
            --ddd-sample-theme-accent,
            var(--ddd-accent-3)
          );
          background-color: var(--ddd-theme-accent);
          border-color: var(--ddd-theme-primary);
          height: var(--ddd-spacing-4);
          width: var(--ddd-spacing-8);
          display: inline-block;
        }
        :host([type="border"]) .sample {
          height: calc(var(--ddd-spacing-4) - var(--ddd-theme-border-size));
          width: calc(var(--ddd-spacing-8) - var(--ddd-theme-border-size));
        }
        :host([type="border-radius"]) .sample {
          border: var(--ddd-border-lg);
          height: var(--ddd-spacing-2);
          width: var(--ddd-spacing-2);
          border-color: var(--ddd-theme-primary);
          clip-path: polygon(50% 0, 0 50%, 0 0, 0 0);
          transform: scale(2);
          padding: 0;
          margin-left: 6px;
          margin-top: 6px;
        }
        :host([type="box-shadow"]) .sample {
          border: var(--ddd-border-sm);
          border-color: var(--ddd-theme-primary);
          margin: 0 12px 12px 12px;
        }

        :host([type="accent"]:hover) .sample,
        :host([type="primary"]:hover) .sample {
          border-color: black;
        }
        :host([type="border"]) .label,
        :host([type="box-shadow"]) .label,
        :host([type="accent"]) .label,
        :host([type="primary"]) .label,
        :host([type="margin"]) .label,
        :host([type="padding"]) .label {
          font-size: var(--ddd-font-size-4xs);
          margin-left: var(--ddd-spacing-3);
          display: inline-block;
          vertical-align: top;
        }
        :host([type="border-radius"]) .label {
          margin-left: calc(-1 * var(--ddd-spacing-2));
          display: inline-block;
          vertical-align: top;
        }

        :host([type="margin"]) .label,
        :host([type="padding"]) .label {
          font-weight: var(--ddd-font-weight-bold);
        }
        :host([type="accent"]) .sample {
          background-color: var(--ddd-theme-accent);
        }
        :host([type="primary"]) .sample {
          background-color: var(--ddd-theme-primary);
        }

        :host([type="margin"]) .sample[data-margin],
        :host([type="padding"]) .sample {
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            light-dark(black, white)
          );
          display: inline-block;
          height: var(--ddd-spacing-4);
          padding-top: 0;
          padding-bottom: 0;
          padding-left: 0;
          background-color: var(--ddd-theme-primary);
          margin: 0;
        }

        /* style guide presets: the label is a small live sample */
        :host([type="style-guide"]) {
          display: block;
          width: 100%;
        }
        :host([type="style-guide"]) .wrapper {
          width: 100%;
        }
        :host([type="style-guide"]) .sample {
          display: none;
        }
        :host([type="style-guide"]) ul.label,
        :host([type="style-guide"]) ol.label {
          margin: 0;
          padding-inline-start: var(--ddd-spacing-6);
        }
        :host([type="style-guide"]) .label li {
          font-size: var(--ddd-font-size-4xs);
          text-align: start;
        }
        :host([type="style-guide"])
          .label:not([data-design-treatment^="reading-"])
          li {
          margin: 0;
          padding-top: 0;
          padding-bottom: 0;
        }
        :host([type="style-guide"]) .label {
          display: block;
          font-weight: var(--ddd-font-weight-medium);
          font-size: var(--ddd-font-size-4xs);
          line-height: var(--ddd-lh-140);
        }
        /* accent blocks style p / ul / div in content; the sample is a span */
        :host([type="style-guide"]) .label[data-accent] {
          background-color: var(--ddd-theme-accent);
          color: light-dark(currentcolor, var(--ddd-theme-colorContrast));
          border: var(--ddd-border-sm);
          border-color: var(--ddd-theme-primary);
        }
        :host([type="style-guide"]) .label[data-accent]:not([data-padding]) {
          padding: var(--ddd-spacing-2);
        }

        /* design treatments may require display block */
        :host([type="design-treatment"]) .label {
          display: block;
          font-weight: bold;
          --ddd-theme-primary: var(
            --ddd-sample-theme-primary,
            var(--ddd-primary-0)
          );
          min-height: calc(
            (var(--initialLetter) / 4 * var(--ddd-theme-body-font-size) * 1.5) +
              4px
          );
        }

        :host([type="design-treatment"][option="bg"]) .label {
          color: var(
            --ddd-theme-bgContrast,
            var(--lowContrast-override, black)
          );
        }

        :host([type="font-weight"]) .label,
        :host([type="font-family"]) .label {
          font-size: var(--ddd-font-size-xxs);
        }

        /* @hack just for the docs bc we can't visualize margins */
        [data-margin="center"] {
          margin-left: auto;
          margin-right: auto;
        }
        [data-margin="xs"] {
          padding: var(--ddd-spacing-2);
        }
        [data-margin="s"] {
          padding: var(--ddd-spacing-4);
        }
        [data-margin="m"] {
          padding: var(--ddd-spacing-8);
        }
        [data-margin="l"] {
          padding: var(--ddd-spacing-12);
        }
        [data-margin="xl"] {
          padding: var(--ddd-spacing-16);
        }

        /* instructional context: a compact row like the other pickers,
           a small icon in the action's color before a bold label */
        :host([type="instructional-action"]) .label {
          display: flex;
          align-items: center;
          gap: var(--ddd-spacing-2);
          font-weight: var(--ddd-font-weight-bold);
          font-size: var(--ddd-font-size-4xs);
          line-height: var(--ddd-lh-120);
        }
        [data-instructional-action]::before {
          flex: 0 0 auto;
          padding: 0;
          margin: 0;
          height: var(--ddd-icon-xxs);
          width: var(--ddd-icon-xxs);
        }

        /* @hack so that we reduce the size of the drop cap or it'll be ridiculous */
        :host([type="design-treatment"])
          .label[data-design-treatment^="dropCap"]::first-letter {
          -webkit-initial-letter: calc(var(--initialLetter) / 3);
          initial-letter: calc(var(--initialLetter) / 3);
        }
        /* @hack so we can see fonts relative to each other, not exact size */
        :host([type="font-size"]) span ::slotted(*) {
          font-size: var(--ddd-font-size-xs);
        }
        :host([type="font-size"]) .label {
          font-size: 0.8em;
        }
        :host([option^="type"]) .label {
          font-size: 0.5em;
        }
        :host([option^="type"]) .label::after {
          content: " (50% scale)";
          font-size: var(--ddd-font-size-4xs);
        }

        /* when tooltip is active, keep the label available to assistive
           tech but visually hide it since the name is presented on hover
           via simple-tooltip instead */
        :host([tooltip]) .label {
          position: absolute;
          left: -10000px;
          inset-inline-start: -10000px;
          inset-inline-end: initial;
          top: auto;
          width: 1px;
          height: 1px;
          margin: 0;
          overflow: hidden;
        }
      `]}connectedCallback(){super.connectedCallback(),this.__designSystemChanged=()=>this.requestUpdate(),globalThis.addEventListener("design-system-active-changed",this.__designSystemChanged)}disconnectedCallback(){globalThis.removeEventListener("design-system-active-changed",this.__designSystemChanged),super.disconnectedCallback()}updated(e){if(super.updated&&super.updated(e),this.type==="style-guide"){this.shadowRoot&&(e.has("type")||e.has("option"))&&this._applyStyleGuidePreset();return}if(e.has("type")&&this.shadowRoot){let t;["accent","primary","padding","margin","border-radius","box-shadow","border"].includes(this.type)?t=this.shadowRoot.querySelector("span.sample"):this.type==="font-size"?t=this.shadowRoot.querySelector("div.wrapper"):t=this.shadowRoot.querySelector("span.label");for(let a in K)t.removeAttribute(`data-${a}`);setTimeout(()=>{t.setAttribute(`data-${this.type}`,this.option)},0)}if(e.has("option")&&this.shadowRoot&&this.type){let t=this.shadowRoot.querySelector(`span[data-${this.type}]`);t&&t.setAttribute(`data-${this.type}`,this.option)}}_applyStyleGuidePreset(){const e=this.shadowRoot.querySelector(".label");if(!e)return;Array.from(e.attributes).forEach(a=>{a.name.indexOf("data-")===0&&e.removeAttribute(a.name)});const t=Q(this.option);t&&t.properties&&Object.keys(t.properties).forEach(a=>{const d=t.properties[a];a==="data-design-treatment"&&String(d).indexOf("dropCap")===0||e.setAttribute(a,d)})}get sampleLabel(){if(this.type==="style-guide"){const t=Q(this.option);return t?t.name:""}const e=this.type?K[this.type]:null;return!e||e[this.option]==null?"":this.type==="primary"||this.type==="accent"?Nt(this.type,this.option):e[this.option]}get styleGuideListTag(){if(this.type!=="style-guide")return null;const e=Q(this.option);return e&&Array.isArray(e.allowedTags)&&e.allowedTags.length>0&&e.allowedTags.every(t=>t==="ul"||t==="ol")?e.allowedTags[0]:null}render(){const e=this.styleGuideListTag;return e==="ol"?m`<div class="wrapper">
        <ol class="label">
          <li>${this.sampleLabel}</li>
        </ol>
      </div>`:e==="ul"?m`<div class="wrapper">
        <ul class="label">
          <li>${this.sampleLabel}</li>
        </ul>
      </div>`:m`
      <div class="wrapper">
        <span class="sample" id="sample"></span
        ><span class="label">${this.sampleLabel}<slot></slot></span>
      </div>
      ${this.tooltip?m`<simple-tooltip
              for="sample"
              fit-to-visible-bounds
              position="top"
              >${this.sampleLabel}</simple-tooltip
            >`:""}
    `}static get properties(){return{type:{type:String,reflect:!0},option:{type:String},tooltip:{type:Boolean,reflect:!0}}}static get tag(){return"d-d-d-sample"}}globalThis.customElements.define(tt.tag,tt);/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 */function va(o,e){const a=Object.keys(o.formElements||{}).find(d=>d.endsWith(`.${e}`));return a?o.formElements[a]:null}function ya(o){const e=ba(o);return e&&e.demoSchema&&e.demoSchema[0]?e.demoSchema[0]:null}const N=new WeakMap,at="ddd-style-guide",xa=["p","ul","ol","dl","blockquote","h1","h2","h3","h4","h5","h6"];function dt(o,e){if(!e||!o)return null;const t=ya(o);if(!t)return null;N.has(e)||N.set(e,Array.isArray(e.demoSchema)?JSON.parse(JSON.stringify(e.demoSchema)):null);const a=e.demoSchema&&e.demoSchema[0]?e.demoSchema[0]:{},d=a.properties?a.properties:{};return e.demoSchema=[{tag:a.tag||t.tag||o,content:typeof a.content=="string"?a.content:typeof t.content=="string"?t.content:"",properties:{...t.properties||{},...d}}],t}function Z(o,e,t){if(!o||!e)return;const a=dt(e,t);a&&(o.styleGuideSchema||(o.styleGuideSchema={}),o.styleGuideSchema[e]||(o.styleGuideSchema[e]={}),o.styleGuideSchema[e].demoSchema=[{tag:a.tag||e,content:typeof a.content=="string"?a.content:"",properties:{...a.properties||{}}}],o.styleGuideSchema[e].source=at,o.elementList&&o.elementList[e]&&o.elementList[e]!==t&&dt(e,o.elementList[e]))}function ka(o){if(!o)return;const e=o.styleGuideSchema||{};Object.keys(e).forEach(t=>{e[t]&&e[t].source===at&&delete e[t]}),Object.keys(o.elementList||{}).forEach(t=>{const a=o.elementList[t];if(a&&N.has(a)){const d=N.get(a);d?a.demoSchema=d:delete a.demoSchema,N.delete(a)}})}function wa(o,e={}){if(!e.form||!e.form.formElements)return;const t=e.form,a=o&&o.detail?o.detail.value:void 0,d=Q(a),l=d&&d.properties?d.properties:null;Object.keys(t.formElements).filter(s=>s.indexOf("settings.configure.ddd-styles.")===0).forEach(s=>{const i=t.formElements[s];!(s.indexOf(".ddd-styleguide")!==-1||s.indexOf(".data-style-guide")!==-1)&&i&&(i.field&&typeof i.field.disabled<"u"&&(l?(typeof i.field.__dddStyleGuidePrevDisabled>"u"&&(i.field.__dddStyleGuidePrevDisabled=!!i.field.disabled),i.field.disabled=!0):typeof i.field.__dddStyleGuidePrevDisabled<"u"&&(i.field.disabled=i.field.__dddStyleGuidePrevDisabled,delete i.field.__dddStyleGuidePrevDisabled)),i.element&&typeof i.element.disabled<"u"&&(l?(typeof i.element.__dddStyleGuidePrevDisabled>"u"&&(i.element.__dddStyleGuidePrevDisabled=!!i.element.disabled),i.element.disabled=!0):typeof i.element.__dddStyleGuidePrevDisabled<"u"&&(i.element.disabled=i.element.__dddStyleGuidePrevDisabled,delete i.element.__dddStyleGuidePrevDisabled)))}),ua().forEach(s=>{const i=l&&typeof l[s]<"u"?l[s]:void 0,n=va(t,s);n&&n.element?n.element.value=i:typeof t._setValue=="function"&&t._setValue(`settings.configure.${s}`,i)})}function q(o=null){let e=o;return!e&&globalThis.DesignSystemManager&&typeof globalThis.DesignSystemManager.requestAvailability=="function"&&(e=globalThis.DesignSystemManager.requestAvailability()),e?typeof e.isActiveCompatible=="function"?e.isActiveCompatible("ddd"):e.active==="ddd":!1}function ot(o){!o||typeof o.designSystemHAXProperties!="function"||Object.keys(o.elementList||{}).forEach(e=>{o.elementList[e]&&(o.elementList[e]=o.designSystemHAXProperties(o.elementList[e],e))})}function Sa(o={}){const e=o.manager||null,t=o.options&&typeof o.options.HAXOptionSampleFactory=="function"?o.options.HAXOptionSampleFactory:null;if(typeof t!="function"||!globalThis||!globalThis.addEventListener||globalThis.__dddStyleGuideAuthoringRegistered)return;globalThis.__dddStyleGuideAuthoringRegistered=!0;const a=()=>{if(globalThis.HaxStore&&typeof globalThis.HaxStore.requestAvailability=="function"){const d=globalThis.HaxStore.requestAvailability();if(d.__dddStyleGuideAuthoringApplied)return;d.__dddStyleGuideAuthoringApplied=!0,d.__dddStyleGuideDefaultSchemaReady||(d.__dddStyleGuideDefaultSchemaReady=!0,globalThis.addEventListener("hax-register-properties",r=>{q(e)&&r&&r.detail&&r.detail.tag&&r.detail.properties&&Z(d,r.detail.tag,r.detail.properties)})),q(e)&&Object.keys(d.elementList||{}).forEach(r=>{Z(d,r,d.elementList[r])});const l=typeof d.designSystemHAXProperties=="function"?d.designSystemHAXProperties.bind(d):null;d.designSystemHAXProperties=(r,s)=>{if(!r||(l&&(r=l(r,s)),!r))return r;r.settings||(r.settings={}),Array.isArray(r.settings.configure)||(r.settings.configure=[]);const i=r.designSystem&&typeof r.designSystem=="object"?r.designSystem:{};if(r.settings.configure=r.settings.configure.filter(x=>x&&x.property!=="ddd-styles"),!q(e))return r;let n=[],p=[],c=[],f=[],g=[],v=[];r.canScale&&n.push({attribute:"data-width",title:"Width",description:"Scaled relative to width of container",inputMethod:"slider",min:r.canScale.min?r.canScale.min:25,max:r.canScale.max?r.canScale.max:100,step:r.canScale.step?r.canScale.step:25});let w=d.isInlineElement(s);if(r.gizmo&&r.gizmo.meta&&r.gizmo.meta.inlineOnly&&(w=!0),!r.hideDefaultSettings&&!w&&r.designSystem!==!1){const x=fa(s);x.length>0&&p.push({attribute:"data-style-guide",title:"Style guide",description:"Preset style combinations from the style guide",inputMethod:"radio",onValueChanged:wa,itemsList:x.map(ye=>({...ye,html:m`<d-d-d-sample
                  type="style-guide"
                  option="${ye.value}"
                ></d-d-d-sample>`}))}),["media-image","img"].includes(s)?n.push({attribute:"data-float-position",title:"Float Position",description:"Alignment relative to other items on large screens",inputMethod:"select",options:{"":"-- default --",left:"Left",center:"Center",right:"Right"}}):i.textAlign!==!1&&n.push({attribute:"data-text-align",title:"Text align",description:"Horizontal alignment of text",inputMethod:"select",options:{"":"-- default --",left:"Left",center:"Center",right:"Right",justify:"Justify"}}),xa.includes(s)&&n.push({attribute:"data-measure",title:"Line length",description:"Limit how far lines of text run, for easier reading",inputMethod:"select",options:{"":"-- default --",sm:"Narrow (45 characters)",md:"Comfortable (65 characters)",lg:"Wide (80 characters)"}}),n.push({attribute:"data-padding",title:"Padding",description:"Padding for added aesthetics",inputMethod:"radio",itemsList:[...t("padding")]}),n.push({attribute:"data-margin",title:"Margin",description:"Margin for added aesthetics",inputMethod:"radio",itemsList:[...t("margin")]})}return(r.designSystem===!0||i.designTreatment===!0)&&(["p","blockquote"].includes(s)?c.push({attribute:"data-design-treatment",title:"Design treatment",description:"Minor aesthetic treatments for emphasis",inputMethod:"radio",itemsList:[...t("design-treatment").filter(x=>!!(x&&x.value.startsWith("dropCap")))]}):["h1","h2","h3","h4","h5","h6"].includes(s)&&c.push({attribute:"data-design-treatment",title:"Design treatment",description:"Minor aesthetic treatments for emphasis",inputMethod:"radio",itemsList:[...t("design-treatment").filter(x=>!!(x&&!x.value.startsWith("dropCap")))]})),(r.designSystem===!0||i.accent===!0)&&v.push({attribute:"data-accent",title:"Accent color",description:"Offset items visually for aesthetic purposes",inputMethod:"radio",itemsList:[...t("accent")]}),(r.designSystem===!0||i.primary===!0)&&v.push({attribute:"data-primary",title:"Primary color",description:"Primary color to apply color, often for meaning or aesthetic",inputMethod:"radio",itemsList:[...t("primary")]}),(r.designSystem===!0||i.designTreatment===!0)&&["h1","h2","h3","h4","h5","h6"].includes(s)&&c.push({attribute:"data-instructional-action",title:"Instructional Context",description:"Indicated to users visually",inputMethod:"radio",itemsList:[...t("instructional-action")]}),(r.designSystem===!0||i.text===!0)&&(f.push({attribute:"data-font-family",title:"Font family",inputMethod:"radio",itemsList:[...t("font-family")]}),f.push({attribute:"data-font-weight",title:"Font weight",description:"Ensure it is only for aesthetic purposes",inputMethod:"radio",itemsList:[...t("font-weight")]}),f.push({attribute:"data-font-size",title:"Font size",description:"Ensure sizing is only for aesthetic purposes",inputMethod:"radio",itemsList:[...t("font-size")]})),(r.designSystem===!0||i.card===!0)&&(g=[{attribute:"data-border-radius",title:"Border radius",description:"Radius of the box border",inputMethod:"radio",itemsList:[...t("border-radius")]},{attribute:"data-border",title:"Border",description:"Thickness of the box border",inputMethod:"radio",itemsList:[...t("border")]},{attribute:"data-box-shadow",title:"Box shadow",description:"Subtly raises the box off the page",inputMethod:"radio",itemsList:[...t("box-shadow")]}]),r.settings.configure.push({inputMethod:"collapse",property:"ddd-styles",properties:[{title:"Style Guide",collapsed:!0,accordion:!0,property:"ddd-styleguide",disabled:p.length===0,properties:p,hidden:p.length===0},{title:"Design treatment",collapsed:!0,accordion:!0,property:"ddd-designtreatment",disabled:c.length===0,properties:c,hidden:c.length===0},{title:"Colors",collapsed:!0,accordion:!0,property:"ddd-card",disabled:v.length===0,properties:v,hidden:v.length===0},{title:"Font",collapsed:!0,accordion:!0,property:"ddd-font",disabled:f.length===0,properties:f,hidden:f.length===0},{title:"Spacing",collapsed:!0,accordion:!0,property:"ddd-spacing",disabled:n.length===0,properties:n,hidden:n.length===0},{title:"Box appearance",collapsed:!0,accordion:!0,property:"ddd-box",disabled:g.length===0,properties:g,hidden:g.length===0}]}),r},q(e)&&Object.keys(d.elementList||{}).forEach(r=>{Z(d,r,d.elementList[r])}),ot(d),d.__dddDesignSystemSwitchListener||(d.__dddDesignSystemSwitchListener=!0,globalThis.addEventListener("design-system-active-changed",()=>{q(e)?Object.keys(d.elementList||{}).forEach(r=>{Z(d,r,d.elementList[r])}):ka(d),ot(d)}))}};a(),globalThis.addEventListener("hax-store-ready",a,{once:!0})}var Aa=Object.freeze({__proto__:null,registerDDDStyleGuideAuthoring:Sa});/**
 * Copyright 2026 The Pennsylvania State University
 * Copyright 2026 haxtheweb
 * @license Apache-2.0, see LICENSE for full text.
 *
 * DDDPatternLibrary.js
 * --------------------
 * Single source of truth for the DDD Atomic Design pattern library.
 * Consumed by:
 *  - elements/d-d-docs/d-d-docs.js (demo rendering of Atoms/Molecules/Organisms/Templates/InternalContracts)
 *  - elements/d-d-d/lib/DDDPatternStax.js (converts entries to HAX stax / demoSchema overrides)
 *  - the hax-pattern-library-audit skill (read-only grading of element conformance)
 *  - AI generation passes (canonical recipes for uniform HAX HTML)
 *
 * Each pattern entry shape:
 *   id, level ('atom'|'molecule'|'organism'|'template'), title, description,
 *   components: [tagName, ...],            // every tag referenced; must be HAX-capable (see gate)
 *   tokens: [dddClassOrAttr, ...],         // DDD utility classes / data-attributes applied
 *   darkMode: 'supported'|'todo'|'n/a',
 *   html: canonical recipe string,
 *   hax: {
 *     publish: 'stax-area'|'stax-page'|'demoSchemaOverride'|'recipe-only',
 *     templateType: 'area'|'page' (when publish is stax-*),
 *     targetTag: tagName (when publish is demoSchemaOverride),
 *     dataAttributes: [data-foo, ...] (atom-level recipes that expand DDDStyleGuidePresets),
 *   }
 *
 * Internal contract shape (cross-cutting; applies to element internals, not compositions):
 *   id, title, description, surface, tokens, structure, targetElements: [tag, ...]
 */const ee={"stop-note":!0,"wikipedia-query":!0,"multiple-choice":!0,"self-check":!0,"media-image":!0,"editable-table":!0,"a11y-collapse":!0,"a11y-tabs":!0,"lrndesign-timeline":!0,"person-testimonial":!0,"author-card":!0,"media-playlist":!0,"image-gallery":!0,"image-compare-slider":!0,"a11y-figure":!0,"video-player":!0,"simple-cta":!0,"accent-card":!0,"grid-plate":!0,"a11y-media-player":!0,"ddd-card":!0,"ddd-steps-list":!0,"ddd-steps-list-item":!0,"page-section":!0,"figure-label":!0,"block-quote":!0,"learning-component":!0,"ddd-hero":!0,"bullet-check-list":!0,"lrndesign-sidenote":!0,"count-up":!0,"simple-tag":!0,"simple-fields":!0,"simple-pager":!1,"page-contents-menu":!1,"simple-login":!1,"flash-card-set":!0,"progress-donut":!0,"audio-player":!0,"q-r":!0,"date-card":!0,"post-card":!0,"a11y-carousel":!1,"social-share-link":!1,"promise-progress":!1,"collection-list":!0,"vocab-term":!0,"oer-schema":!0,"site-menu":!1,"site-top-menu":!1,"site-breadcrumb":!1,"site-title":!1,"site-footer":!1,"site-menu-button":!1,"hax-palette-picker":!1,"simple-toast":!1,"simple-progress":!1,"hexagon-loader":!1,"simple-search":!1},Ta=[{id:"atom-heading-pairings",level:"atom",title:"Heading color / size / letter-spacing / line-height pairings",description:"Canonical pairing of each heading level (h1-h6) with its DDD font-size, font-weight, letter-spacing, and line-height token. Fills the first flagged Logical Gap.",components:[],tokens:["--ddd-theme-h1-font-size","--ddd-font-size-m","--ddd-font-weight-bold","--ddd-lh-120","data-primary"],darkMode:"supported",html:`<h1 data-primary="2">Heading 1</h1>
<h2 data-primary="2">Heading 2</h2>
<h3 data-primary="2">Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,hax:{publish:"recipe-only",dataAttributes:["data-primary","data-font-size","data-font-weight"]}},{id:"atom-link-chevron",level:"atom",title:"Link + chevron convention",description:"When to use a chevron after a link and how to pair it with a DDD-colored link. Fills the chevron-with-links Logical Gap.",components:["simple-icon-lite"],tokens:["--ddd-theme-default-link","--ddd-icon-xs"],darkMode:"supported",html:'<a href="#">Read the brief</a> <simple-icon-lite icon="icons:chevron-right" style="color: var(--ddd-theme-default-link)"></simple-icon-lite>',hax:{publish:"recipe-only",dataAttributes:[]}},{id:"atom-heading-treatments",level:"atom",title:"Heading horizontal-line + vertical-line treatments",description:"data-design-treatment vert / horz-10p / horz-25p / horz-50p / horz-full / horz-md / horz-lg on headings, paired with data-primary for color.",components:[],tokens:["data-design-treatment","data-primary"],darkMode:"supported",html:`<h5 data-design-treatment="vert" data-primary="15">Vertical line</h5>
<h5 data-design-treatment="horz-25p" data-primary="15">Horizontal line 25%</h5>
<h5 data-design-treatment="horz-full" data-primary="15">Horizontal line 100%</h5>`,hax:{publish:"recipe-only",dataAttributes:["data-design-treatment","data-primary"]}},{id:"atom-dropcap",level:"atom",title:"Drop cap on paragraph / blockquote",description:"data-design-treatment dropCap-sm / dropCap-md / dropCap-lg applied to p and blockquote for emphasis.",components:[],tokens:["data-design-treatment","data-accent"],darkMode:"supported",html:`<p data-design-treatment="dropCap-md" data-accent="2">Drop cap medium on a paragraph.</p>
<blockquote data-design-treatment="dropCap-sm" data-accent="2">Drop cap small on a quote.</blockquote>`,hax:{publish:"recipe-only",dataAttributes:["data-design-treatment","data-accent"]}},{id:"atom-reading-list",level:"atom",title:"Required / optional reading list",description:"data-design-treatment reading-required / reading-optional on ul or ol: framed list with numbered circles (ol) or dots (ul) and a PDF tag on PDF links. Optional uses a dashed frame and outlined markers. The label is the authored heading before the list, so it stays translatable.",components:[],tokens:["data-design-treatment","data-instructional-action"],darkMode:"supported",html:`<h3 data-instructional-action="read">Required reading</h3>
<ol data-design-treatment="reading-required">
  <li><a href="files/blackbird-chapter.pdf">Kapurch and Smith, Blackbird chapter</a></li>
  <li><a href="discussion">Discussion board prompt</a></li>
</ol>
<h3 data-instructional-action="read">Optional reading</h3>
<ul data-design-treatment="reading-optional">
  <li><a href="textbook-ch-10">Textbook ch. 10, global warming</a></li>
</ul>`,hax:{publish:"recipe-only",dataAttributes:["data-design-treatment"]}},{id:"atom-header-slash",level:"atom",title:"Double-slash after headers convention",description:"The // suffix convention for section headers; documents when and how to apply it consistently. Fills the // -after-headers Logical Gap.",components:[],tokens:["data-primary","--ddd-font-weight-bold"],darkMode:"supported",html:'<h2 data-primary="2">Objectives<span aria-hidden="true"> //</span></h2>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"atom-skeleton",level:"atom",title:"Skeleton loading placeholder",description:"Placeholder blocks in the shape of content that is still loading (text lines, 16:9 media, avatars), so the layout holds and nothing jumps when content arrives. Put aria-busy on the region and one role=status line; the blocks are presentational. Reduced motion keeps the blocks and stops the shimmer.",components:[],tokens:["--ddd-skeleton-base","--ddd-skeleton-shine","--ddd-skeleton-radius","--ddd-skeleton-duration","--ddd-skeleton-text-height"],darkMode:"supported",html:`<div aria-busy="true">
  <p class="sr-only" role="status">Loading articles</p>
  <span data-skeleton="media"></span>
  <span data-skeleton="text" style="width: 90%"></span>
  <span data-skeleton="text" style="width: 60%"></span>
</div>`,hax:{publish:"recipe-only",dataAttributes:["data-skeleton"]}},{id:"atom-eyebrow",level:"atom",title:"Eyebrow above a heading",description:'A short uppercase label (kicker) above a heading, styled by the --ddd-eyebrow-* tokens. Use a p with data-eyebrow inside an hgroup so it stays out of the document outline. data-eyebrow="slash" adds the // suffix. On dark surfaces set --ddd-eyebrow-color to var(--ddd-eyebrow-color-on-dark).',components:[],tokens:["--ddd-eyebrow-font-family","--ddd-eyebrow-font-size","--ddd-eyebrow-letter-spacing","--ddd-eyebrow-color","--ddd-eyebrow-color-on-dark","--ddd-eyebrow-gap"],darkMode:"supported",html:`<hgroup>
  <p data-eyebrow>For the glory</p>
  <h2>The song that connects us</h2>
</hgroup>`,hax:{publish:"recipe-only",dataAttributes:["data-eyebrow"]}},{id:"atom-icon-sizing",level:"atom",title:"Icon sizing via DDD icon variables",description:"Size simple-icon-lite with DDD icon sizing variables (--ddd-icon-xs etc.) rather than spacing variables. Colorize via light-DOM color.",components:["simple-icon-lite"],tokens:["--ddd-icon-xs","--ddd-icon-sm","--ddd-icon-xxs"],darkMode:"supported",html:'<simple-icon-lite icon="icons:info" style="--simple-icon-height: var(--ddd-icon-sm); --simple-icon-width: var(--ddd-icon-sm); color: var(--ddd-primary-8)"></simple-icon-lite>',hax:{publish:"recipe-only",dataAttributes:[]}},{id:"atom-gradient-surface",level:"atom",title:"Gradient surface",description:"A surface using a DDD gradient token (--ddd-theme-default-gradient-*) as its background. Demonstrates the hero, navBar, footer, newsFeature, and button gradient tokens.",components:[],tokens:["--ddd-theme-default-gradient-hero","--ddd-theme-default-gradient-navBar","--ddd-theme-default-gradient-footer","--ddd-theme-default-gradient-buttons","--ddd-theme-default-gradient-newsFeature"],darkMode:"supported",html:`<div class="p-4 r-md bg-gradient-hero" style="min-height: var(--ddd-spacing-12)"></div>
<div class="p-4 r-md bg-gradient-navBar" style="min-height: var(--ddd-spacing-12)"></div>
<div class="p-4 r-md bg-gradient-footer" style="min-height: var(--ddd-spacing-12)"></div>`,hax:{publish:"recipe-only",dataAttributes:[]}},{id:"atom-palette-preview",level:"atom",title:"Palette preview",description:"hax-palette-picker plus a swatch grid showing the 7 palette-color tokens. Recipe-only: hax-palette-picker is a DDD tooling element, not an author-insertable content block.",components:["hax-palette-picker"],tokens:["--ddd-palette-color-1","--ddd-palette-color-2","--ddd-palette-color-3","--ddd-palette-color-4","--ddd-palette-color-5","--ddd-palette-color-6","--ddd-palette-color-7","data-palette"],darkMode:"supported",html:`<hax-palette-picker label="Theme palette"></hax-palette-picker>
<div class="grid-7 mt-4">
  <span style="background-color: var(--ddd-palette-color-1); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-2); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-3); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-4); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-5); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-6); min-height: var(--ddd-spacing-8)"></span>
  <span style="background-color: var(--ddd-palette-color-7); min-height: var(--ddd-spacing-8)"></span>
</div>`,hax:{publish:"recipe-only",dataAttributes:["data-palette"]}}],Ca=[{id:"mol-media-object",level:"molecule",title:"Media object",description:"Image + heading + paragraph. media-image carries the figure label; heading + body sit beside it.",components:["media-image"],tokens:["m-4","p-4"],darkMode:"supported",html:`<div class="m-4 p-4">
  <media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-01.jpeg" figure-label-title="1.1" figure-label-description="Field site" alt="Researchers at the field site">
    <div slot="caption">A caption describing the scene.</div>
  </media-image>
  <h3>Media object heading</h3>
  <p>Supporting paragraph that sits beside the figure.</p>
</div>`,hax:{publish:"stax-area",templateType:"area"}},{id:"mol-stat-block",level:"molecule",title:"Stat block",description:"A count-up number + label + caption in a bordered, rounded, shadowed box. count-up animates the number when scrolled into view.",components:["count-up"],tokens:["b-xs","p-4","r-md","bs-sm","--ddd-font-size-3xl","--ddd-font-weight-bold","data-primary"],darkMode:"supported",html:`<div class="b-xs p-4 r-md bs-sm" style="text-align: center">
  <count-up end="1250" duration="2.5" suffixtext="+" style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)" data-primary="10"></count-up>
  <div class="label">Students reached</div>
  <p>Across 14 campuses this year.</p>
</div>`,hax:{publish:"stax-area",templateType:"area"}},{id:"mol-pill",level:"molecule",title:"Pill / tag",description:"A compact pill-shaped label using simple-tag. Supports accent-color, auto-accent-color (derive from label), cancel-button, and toggle. This is the canonical pill pattern for the ecosystem and the documented form for token/label metadata inline.",components:["simple-tag"],tokens:["data-primary","data-accent","--ddd-font-size-4xs"],darkMode:"supported",html:`<simple-tag value="NEW" accent-color="blue" readonly></simple-tag>
<simple-tag value="Open" accent-color="green" auto-accent-color></simple-tag>
<simple-tag value="Draft" accent-color="orange" cancel-button></simple-tag>`,hax:{publish:"demoSchemaOverride",targetTag:"simple-tag"}},{id:"mol-callout",level:"molecule",title:"Callout (stop-note status variants)",description:"stop-note with stop / warning / success / info status and a slotted message. stop-note is HAX-capable.",components:["stop-note"],tokens:["data-accent","data-border-radius"],darkMode:"supported",html:`<stop-note title="Read the textbook" status="info" data-accent="9" data-border-radius="xs">
  <span slot="message">Chapters 4-6 cover this concept in depth.</span>
</stop-note>`,hax:{publish:"demoSchemaOverride",targetTag:"stop-note"}},{id:"mol-link-tile",level:"molecule",title:"Link tile",description:"accent-card with heading / content / footer slots and a link. accent-card is HAX-capable.",components:["accent-card"],tokens:["data-primary","data-accent","data-border-radius"],darkMode:"supported",html:`<accent-card accent-color="blue" link="https://haxtheweb.org" image-src="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-02.png" data-primary="1" data-accent="2">
  <h3 slot="heading">Get started with HAX</h3>
  <div slot="content">A quick tour of the authoring experience.</div>
  <div slot="footer">Read more</div>
</accent-card>`,hax:{publish:"demoSchemaOverride",targetTag:"accent-card"}},{id:"mol-avatar-byline",level:"molecule",title:"Avatar byline",description:"author-card with name / title / description / image / profile-url. author-card is HAX-capable and DDD-based.",components:["author-card"],tokens:["data-primary","data-accent","data-border-radius"],darkMode:"supported",html:'<author-card name="Bryan Ollendyke" title="Product Owner, HAX" description="Builds open authoring tools for the web." image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-03.png" profile-url="https://hax.psu.edu" social-link="https://x.com/btopro" social-handle="@btopro" data-primary="1" data-accent="2"></author-card>',hax:{publish:"demoSchemaOverride",targetTag:"author-card"}},{id:"mol-badge-chip",level:"molecule",title:"Badge chip (figure-label)",description:"figure-label as a small badge with title + description + accent-color. figure-label is HAX-capable.",components:["figure-label"],tokens:["data-primary","data-accent"],darkMode:"supported",html:'<figure-label accent-color="blue" title="NEW" description="Interdisciplinary Science and Business Degree"></figure-label>',hax:{publish:"demoSchemaOverride",targetTag:"figure-label"}},{id:"mol-pull-quote",level:"molecule",title:"Pull quote",description:"block-quote with citation + image + slotted quote. block-quote is HAX-capable.",components:["block-quote"],tokens:["data-primary","data-accent","data-border-left"],darkMode:"supported",html:`<block-quote citation="Albert Einstein" image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-04.png" data-primary="2">
  <span slot="quote">If a person falls freely, he will not feel his own weight.</span>
</block-quote>`,hax:{publish:"demoSchemaOverride",targetTag:"block-quote"}},{id:"mol-cta-button",level:"molecule",title:"CTA button (simple-cta variants)",description:"simple-cta with data-primary / data-accent and light / hotline / large / hide-icon / filled / outlined modifiers. simple-cta is HAX-capable.",components:["simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<simple-cta link="https://haxtheweb.org" data-primary="1" data-accent="9" light>Get started</simple-cta>
<simple-cta link="https://haxtheweb.org" data-primary="8" hotline filled>Log in</simple-cta>`,hax:{publish:"demoSchemaOverride",targetTag:"simple-cta"}},{id:"mol-tag-pill-list",level:"molecule",title:"Tag / pill list",description:"ul.ddd-link-list of link pills. Pure light-DOM HTML using the DDD link-list class.",components:[],tokens:["ddd-link-list","data-primary"],darkMode:"supported",html:`<ul class="ddd-link-list" data-primary="1">
  <li><a href="#">All Degrees</a></li>
  <li><a href="#">Engineering</a></li>
  <li><a href="#">Digital Media</a></li>
</ul>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"mol-self-check-question",level:"molecule",title:"Self-check question",description:"self-check with title / image / alt and a slotted question. self-check is HAX-capable.",components:["self-check"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<self-check title="Sharks Self Check" image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-05.png" alt="Great white shark" data-primary="17">
  <span slot="question">How large can the average great white shark grow to be?</span>
  The Great White shark can grow to be 15 ft to more than 20 ft in length.
</self-check>`,hax:{publish:"demoSchemaOverride",targetTag:"self-check"}},{id:"mol-figure-caption",level:"molecule",title:"Figure with caption (a11y-figure)",description:"a11y-figure with imgSrc / imgAlt and figcaption + details + summary slots. a11y-figure is HAX-capable.",components:["a11y-figure"],tokens:["data-border-radius","data-padding"],darkMode:"supported",html:`<a11y-figure img-src="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-06.jpeg" img-alt="Bar chart: enrollment doubled 2019-2024">
  <div slot="figcaption">Enrollment growth, 2019-2024.</div>
  <div slot="summary">Data details</div>
  <div slot="details">Source: institutional research office, fall census.</div>
</a11y-figure>`,hax:{publish:"demoSchemaOverride",targetTag:"a11y-figure"}},{id:"mol-breadcrumb",level:"molecule",title:"Breadcrumb",description:"Static breadcrumb trail using the DDD .breadcrumb CSS class. Matches site-breadcrumb's token usage (--ddd-font-weight-light, --ddd-font-size-4xs, light-dark() link colors, list-style: /) so the static atom composes into the same look the stateful site-breadcrumb produces.",components:[],tokens:["--ddd-font-weight-light","--ddd-font-size-4xs","--ddd-theme-default-link","data-primary"],darkMode:"supported",html:`<ol class="breadcrumb" data-primary="2">
  <li><a href="#">Home</a></li>
  <li><a href="#">Courses</a></li>
  <li><a href="#" aria-current="page">Intro to HAX</a></li>
</ol>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"mol-toast",level:"molecule",title:"Toast notification",description:"simple-toast singleton invoked via a simple-toast-show event. Recipe-only because simple-toast is a programmatic singleton, not an author-inserted block. Demonstrates the canonical event-based invocation.",components:["simple-toast"],tokens:["--ddd-theme-primary","--ddd-boxShadow-sm","--ddd-spacing-4"],darkMode:"supported",html:'<simple-toast opened text="Saved successfully" close-button close-text="Dismiss" duration="3000"></simple-toast>',hax:{publish:"recipe-only",dataAttributes:[]}},{id:"mol-progress-bar",level:"molecule",title:"Progress bar",description:"simple-progress indeterminate linear indicator. Recipe-only because simple-progress is a presentational helper (plain HTMLElement) usually embedded by other components, not an author-inserted block.",components:["simple-progress"],tokens:["--simple-progress-color"],darkMode:"todo",html:"<simple-progress></simple-progress>",hax:{publish:"recipe-only",dataAttributes:[]}},{id:"mol-form-field",level:"molecule",title:"Form field",description:"A single simple-fields input with label and help text \u2014 the atomic form unit. simple-fields is HAX-capable.",components:["simple-fields"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<simple-fields data-primary="1">
  <simple-fields-field type="text" label="Your name" required></simple-fields-field>
</simple-fields>`,hax:{publish:"demoSchemaOverride",targetTag:"simple-fields"}},{id:"mol-audio-player",level:"molecule",title:"Audio player",description:"Standalone audio-player with a media title. audio-player is HAX-capable.",components:["audio-player"],tokens:["data-primary","data-accent"],darkMode:"supported",html:'<audio-player source="files/lecture.mp3" media-title="Lecture 1: Introduction" data-primary="2"></audio-player>',hax:{publish:"demoSchemaOverride",targetTag:"audio-player"}},{id:"mol-count-display",level:"molecule",title:"Count display",description:"Standalone count-up animated number. count-up is HAX-capable.",components:["count-up"],tokens:["data-primary","--ddd-font-size-3xl","--ddd-font-weight-bold"],darkMode:"supported",html:'<count-up end="1250" duration="2.5" suffixtext="+" data-primary="10" style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)"></count-up>',hax:{publish:"demoSchemaOverride",targetTag:"count-up"}},{id:"mol-qr-code",level:"molecule",title:"QR code",description:"q-r wrapper rendering a scannable QR code. q-r is HAX-capable.",components:["q-r"],tokens:["data-primary"],darkMode:"n/a",html:'<q-r data="https://haxtheweb.org" title="HAX website" data-primary="2"></q-r>',hax:{publish:"demoSchemaOverride",targetTag:"q-r"}},{id:"mol-social-share",level:"molecule",title:"Social share links",description:"A row of social-share-link elements for Twitter, LinkedIn, Facebook, and Pinterest. Recipe-only: social-share-link is not HAX-capable, so this pattern is documented for reference but not published to the insert rail.",components:["social-share-link"],tokens:["data-primary"],darkMode:"supported",html:`<social-share-link type="Twitter" url="https://haxtheweb.org" text="HAX" button-style data-primary="8"></social-share-link>
<social-share-link type="LinkedIn" url="https://haxtheweb.org" button-style data-primary="8"></social-share-link>
<social-share-link type="Facebook" url="https://haxtheweb.org" button-style data-primary="8"></social-share-link>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"mol-progress-promise",level:"molecule",title:"Promise progress",description:"promise-progress multi-step progress indicator for async operations. Recipe-only: promise-progress is a programmatic element (accepts promise children), not an author-inserted content block.",components:["promise-progress"],tokens:["data-primary"],darkMode:"todo",html:'<promise-progress data-primary="2"></promise-progress>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}}],_a=[{id:"org-hero",level:"organism",title:"Hero section",description:"page-section large/full/filter/fold/image with h1 + hr + p + simple-cta slot=buttons. hero / antihero / video preset variants.",components:["page-section","simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<page-section large full filter fold image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-07.png" accent-color="blue">
  <h1>We will meet you where you are.</h1>
  <hr />
  <p>Ready for you, future Nittany Lions.</p>
  <simple-cta slot="buttons" link="https://hax.psu.edu" hotline filled>Log in</simple-cta>
</page-section>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-feature-card-grid",level:"organism",title:"Feature card grid",description:"grid-plate layout 1-1-1 holding three accent-cards.",components:["grid-plate","accent-card"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<grid-plate layout="1-1-1">
  <accent-card slot="col-1" accent-color="blue" link="https://haxtheweb.org"><h3 slot="heading">Author</h3><div slot="content">Write pages anywhere.</div></accent-card>
  <accent-card slot="col-2" accent-color="green" link="https://haxtheweb.org"><h3 slot="heading">Publish</h3><div slot="content">Push to the web.</div></accent-card>
  <accent-card slot="col-3" accent-color="orange" link="https://haxtheweb.org"><h3 slot="heading">Remix</h3><div slot="content">Copy and adapt openly.</div></accent-card>
</grid-plate>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-faq-accordion",level:"organism",title:"FAQ accordion group",description:"page-section wrapping a11y-collapse items with heading-button (a11y-collapse heading-button rule).",components:["page-section","a11y-collapse"],tokens:["data-primary"],darkMode:"supported",html:`<page-section accent-color="blue">
  <h3>Frequently Asked Questions</h3>
  <hr />
  <a11y-collapse heading-button heading="Who can use HAX?"><div>Anyone with a web server and a domain.</div></a11y-collapse>
  <a11y-collapse heading-button heading="Is it free?"><div>Yes, open source.</div></a11y-collapse>
</page-section>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-testimonial",level:"organism",title:"Testimonial block",description:"person-testimonial with image / name / position and a slotted quote.",components:["person-testimonial"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<person-testimonial image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-08.png" name="Jamie Rivera" position="Instructional Designer">
  HAX let me ship a course site in an afternoon.
</person-testimonial>`,hax:{publish:"demoSchemaOverride",targetTag:"person-testimonial"}},{id:"org-media-playlist",level:"organism",title:"Media playlist block",description:"media-playlist wrapping audio-player (and/or video-player) children in light DOM. media-playlist + audio-player are HAX-capable.",components:["media-playlist","audio-player"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<media-playlist>
  <audio-player source="files/track1.mp3" media-title="Lecture 1"></audio-player>
  <audio-player source="files/track2.mp3" media-title="Lecture 2"></audio-player>
</media-playlist>`,hax:{publish:"demoSchemaOverride",targetTag:"media-playlist"}},{id:"org-timeline",level:"organism",title:"Timeline",description:"lrndesign-timeline for a sequence of events. lrndesign-timeline is HAX-capable.",components:["lrndesign-timeline"],tokens:["data-primary","data-accent"],darkMode:"todo",html:`<lrndesign-timeline accent-color="blue">
  <div slot="event">2012 - ELMS:LN launched</div>
  <div slot="event">2022 - HAX spun out</div>
</lrndesign-timeline>`,hax:{publish:"demoSchemaOverride",targetTag:"lrndesign-timeline"}},{id:"org-data-table",level:"organism",title:"Data table",description:"editable-table for authored data tables; note editable-table-display is the preferred presentation for admin panels per the standing rule.",components:["editable-table"],tokens:["data-primary","data-accent","data-border-radius"],darkMode:"supported",html:`<editable-table accent-color="blue" data-primary="1" data-border-radius="xs">
  <table>
    <thead><tr><th>Year</th><th>Enrollment</th></tr></thead>
    <tbody><tr><td>2019</td><td>640</td></tr><tr><td>2024</td><td>1250</td></tr></tbody>
  </table>
</editable-table>`,hax:{publish:"demoSchemaOverride",targetTag:"editable-table"}},{id:"org-tabs",level:"organism",title:"Tabs content",description:"a11y-tabs with named tab panels. a11y-tabs is HAX-capable.",components:["a11y-tabs"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<a11y-tabs accent-color="blue">
  <a11y-tab id="overview" label="Overview"><p>High-level summary.</p></a11y-tab>
  <a11y-tab id="details" label="Details"><p>Deep dive.</p></a11y-tab>
</a11y-tabs>`,hax:{publish:"demoSchemaOverride",targetTag:"a11y-tabs"}},{id:"org-steps",level:"organism",title:"Steps / process",description:"ddd-steps-list with ddd-steps-list-item children. Both are HAX-capable.",components:["ddd-steps-list","ddd-steps-list-item"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<ddd-steps-list>
  <ddd-steps-list-item title="Register for classes"><p>Sign up before the deadline.</p></ddd-steps-list-item>
  <ddd-steps-list-item title="Pay for class"><p>Submit payment to hold your seat.</p></ddd-steps-list-item>
  <ddd-steps-list-item title="Go to class"><p>Attend and engage.</p></ddd-steps-list-item>
</ddd-steps-list>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-pagination",level:"organism",title:"Pagination",description:"simple-pager with first/prev/next/last and numbered page buttons. Recipe-only: simple-pager is a system UI element (pagination infrastructure), not an author-insertable content block, so this pattern is documented for reference but not published to the insert rail.",components:["simple-pager"],tokens:["data-primary","--ddd-font-navigation"],darkMode:"supported",html:'<simple-pager total="250" limit="25" offset="0" mode="full" data-primary="2"></simple-pager>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-contents-menu",level:"organism",title:"Page contents menu",description:"page-contents-menu for in-page table of contents navigation. Recipe-only: page-contents-menu is a system UI element (in-page navigation infrastructure), not an author-insertable content block, so this pattern is documented for reference but not published to the insert rail.",components:["page-contents-menu"],tokens:["--ddd-font-navigation","--ddd-font-size-3xs","data-primary"],darkMode:"supported",html:'<page-contents-menu label="On this page" data-primary="2"></page-contents-menu>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-empty-state",level:"organism",title:"Empty state",description:"Composed: accent-card with an icon, a message, and a simple-cta action. Guides users when no content is available.",components:["accent-card","simple-icon-lite","simple-cta"],tokens:["data-primary","data-accent","--ddd-icon-xl"],darkMode:"supported",html:`<accent-card data-primary="5" data-accent="2">
  <simple-icon-lite slot="heading" icon="icons:inbox" style="--simple-icon-height: var(--ddd-icon-xl); --simple-icon-width: var(--ddd-icon-xl)"></simple-icon-lite>
  <h3 slot="subheading">No items yet</h3>
  <div slot="content">Add your first item to get started.</div>
  <div slot="footer"><simple-cta link="#" data-primary="5">Add item</simple-cta></div>
</accent-card>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-contact-form",level:"organism",title:"Contact form",description:"simple-fields composed into a contact form (name, email, message) with a simple-cta submit. simple-fields is HAX-capable.",components:["simple-fields","simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<simple-fields data-primary="1">
  <simple-fields-field type="text" label="Name" required></simple-fields-field>
  <simple-fields-field type="email" label="Email" required></simple-fields-field>
  <simple-fields-field type="textarea" label="Message"></simple-fields-field>
  <simple-cta link="#" data-primary="1" filled>Send message</simple-cta>
</simple-fields>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-settings-panel",level:"organism",title:"Settings panel",description:"simple-fields fieldset groups in an a11y-collapse layout. Mirrors the admin-fieldset internal contract.",components:["simple-fields","a11y-collapse"],tokens:["data-primary","heading-button","--ddd-font-weight-bold"],darkMode:"supported",html:`<a11y-collapse heading-button heading="Profile" expanded data-primary="2">
  <simple-fields><simple-fields-field type="text" label="Display name"></simple-fields-field></simple-fields>
</a11y-collapse>
<a11y-collapse heading-button heading="Notifications" data-primary="2">
  <simple-fields><simple-fields-field type="boolean" label="Email me updates"></simple-fields-field></simple-fields>
</a11y-collapse>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-learning-objectives",level:"organism",title:"Learning objectives",description:"learning-component with an objectives list and icon. learning-component is HAX-capable.",components:["learning-component"],tokens:["data-primary","data-accent","data-instructional-action"],darkMode:"supported",html:`<learning-component subtitle="Unit 1" accent-color="indigo" title="Learning Objectives" icon="courseicons:learning-objectives" data-instructional-action="objectives">
  <ul>
    <li>Define open educational resources</li>
    <li>Identify the 5Rs of OER</li>
  </ul>
</learning-component>`,hax:{publish:"demoSchemaOverride",targetTag:"learning-component"}},{id:"org-quiz",level:"organism",title:"Quiz (multiple-choice)",description:"multiple-choice question block with directions. multiple-choice is HAX-capable.",components:["multiple-choice"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<multiple-choice question="What does OER stand for?" data-primary="13">
  <option correct>Open Educational Resources</option>
  <option>Online Education Resource</option>
  <option>Open Endpoint Registry</option>
</multiple-choice>`,hax:{publish:"demoSchemaOverride",targetTag:"multiple-choice"}},{id:"org-flashcard-set",level:"organism",title:"Flashcard set",description:"flash-card-set with front/back/image slotted cards. flash-card-set is HAX-capable (reuses flash-card.haxProperties.json).",components:["flash-card-set"],tokens:["data-primary","data-accent"],darkMode:"todo",html:`<flash-card-set>
  <flash-card><p slot="front">What is HAX?</p><p slot="back">A headless authoring experience</p></flash-card>
  <flash-card><p slot="front">What is OER?</p><p slot="back">Open Educational Resources</p></flash-card>
</flash-card-set>`,hax:{publish:"demoSchemaOverride",targetTag:"flash-card-set"}},{id:"org-video-feature",level:"organism",title:"Video feature",description:"video-player inside a page-section with a caption and transcript link. video-player is HAX-capable.",components:["video-player","page-section"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<page-section accent-color="blue" data-primary="2">
  <video-player source="https://www.youtube.com/watch?v=example" media-title="Lecture 1: Introduction"></video-player>
  <p><a href="#transcript">View transcript</a></p>
</page-section>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-carousel",level:"organism",title:"Image carousel",description:"a11y-carousel rotating media-image figures. Recipe-only: a11y-carousel is not HAX-capable, so this pattern is documented for reference but not published to the insert rail.",components:["a11y-carousel","media-image"],tokens:["data-primary"],darkMode:"todo",html:`<a11y-carousel data-primary="2">
  <figure><media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-09.jpeg" alt="Slide 1"></media-image></figure>
  <figure><media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-10.png" alt="Slide 2"></media-image></figure>
  <figure><media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-11.jpeg" alt="Slide 3"></media-image></figure>
</a11y-carousel>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-stats-grid",level:"organism",title:"Stats grid",description:"grid-plate of count-up stat tiles. Both grid-plate and count-up are HAX-capable.",components:["grid-plate","count-up"],tokens:["data-primary","--ddd-font-size-3xl","--ddd-font-weight-bold"],darkMode:"supported",html:`<grid-plate layout="1-1-1">
  <div slot="col-1" class="b-xs p-4 r-md bs-sm" style="text-align:center"><count-up end="250" suffixtext="+" data-primary="10" style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)"></count-up><div class="label">Components</div></div>
  <div slot="col-2" class="b-xs p-4 r-md bs-sm" style="text-align:center"><count-up end="10" suffixtext="yr" data-primary="10" style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)"></count-up><div class="label">Of OER</div></div>
  <div slot="col-3" class="b-xs p-4 r-md bs-sm" style="text-align:center"><count-up end="100" suffixtext="%" data-primary="10" style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)"></count-up><div class="label">Open</div></div>
</grid-plate>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-post-header",level:"organism",title:"Post header",description:"Headline + byline + date-card + featured media-image. date-card and media-image are HAX-capable.",components:["date-card","media-image"],tokens:["data-primary","data-accent","data-design-treatment"],darkMode:"supported",html:`<h1 data-design-treatment="vert" data-primary="2">A new approach to open authoring</h1>
<p class="byline" data-design-treatment="horz-10p" data-primary="8">By Bryan Ollendyke</p>
<date-card month="Sep" date="10" day="Wednesday" title="Published" accent-color="light-blue"></date-card>
<media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-01.jpeg" figure-label-title="Featured" figure-label-description="Hero image" alt="Featured article image"><div slot="caption">The HAX authoring workspace.</div></media-image>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-post-list",level:"organism",title:"Post list",description:"A list of post-card items for browsing articles. post-card is HAX-capable.",components:["post-card"],tokens:["data-primary"],darkMode:"todo",html:`<div class="m-4">
  <post-card to="Readers" from="Bryan" message="Welcome to HAX"></post-card>
  <post-card to="Students" from="Bryan" message="Getting started with OER"></post-card>
</div>`,hax:{publish:"demoSchemaOverride",targetTag:"post-card"}},{id:"org-footer",level:"organism",title:"Footer",description:"Composed footer with link columns using simple-tag and social links. Recipe-only: includes social-share-link which is not HAX-capable, so this pattern is documented for reference but not published to the insert rail. Aligns with the stateful site-footer element per contract-site-footer.",components:["simple-tag","social-share-link"],tokens:["data-primary","--ddd-font-size-4xs","--ddd-spacing-4"],darkMode:"supported",html:`<footer class="p-4" data-primary="2">
  <div class="grid-3">
    <div><h4>Resources</h4><ul><li><a href="#">Docs</a></li><li><a href="#">Tutorials</a></li></ul></div>
    <div><h4>Community</h4><ul><li><a href="#">Discord</a></li><li><a href="#">GitHub</a></li></ul></div>
    <div><h4>Share</h4><social-share-link type="Twitter" url="https://haxtheweb.org" mode="icon-only"></social-share-link> <social-share-link type="LinkedIn" url="https://haxtheweb.org" mode="icon-only"></social-share-link></div>
  </div>
  <p class="mt-4" style="font-size: var(--ddd-font-size-4xs)">\xA9 2026 HAXTheWeb. Open source under Apache-2.0.</p>
</footer>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-banner",level:"organism",title:"Announcement banner",description:"accent-card with a message and a simple-cta action for announcements and calls to action.",components:["accent-card","simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<accent-card accent-background accent-color="blue" data-primary="1" data-accent="9">
  <h3 slot="heading">New: HAX AI assistant</h3>
  <div slot="content">Try the new AI-powered authoring assistant now available in beta.</div>
  <div slot="footer"><simple-cta link="#" data-primary="9" filled>Try it now</simple-cta></div>
</accent-card>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-newsletter",level:"organism",title:"Newsletter signup",description:"simple-fields email capture with a simple-cta submit. simple-fields is HAX-capable.",components:["simple-fields","simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<accent-card data-primary="1" data-accent="2">
  <h3 slot="heading">Subscribe to our newsletter</h3>
  <div slot="content"><simple-fields><simple-fields-field type="email" label="Email address" required></simple-fields-field></simple-fields></div>
  <div slot="footer"><simple-cta link="#" data-primary="1" filled>Subscribe</simple-cta></div>
</accent-card>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-sidebar-layout",level:"organism",title:"Sidebar layout",description:"grid-plate 2-1 layout with a sidebar navigation column and a main content column. Aligns with polaris-flex-sidebar and the site-menu sidebar used by themes. grid-plate is HAX-capable.",components:["grid-plate"],tokens:["data-primary","--ddd-font-navigation"],darkMode:"supported",html:`<grid-plate layout="2-1">
  <nav slot="col-1" class="p-4" data-primary="2">
    <h4>On this page</h4>
    <ul>
      <li><a href="#overview">Overview</a></li>
      <li><a href="#details">Details</a></li>
      <li><a href="#resources">Resources</a></li>
    </ul>
  </nav>
  <main slot="col-2" class="p-4">
    <h2>Main content</h2>
    <p>Body content goes here.</p>
  </main>
</grid-plate>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-two-column",level:"organism",title:"Two column",description:"grid-plate 1-1 layout with a heading and two content columns. grid-plate is HAX-capable.",components:["grid-plate"],tokens:["data-primary"],darkMode:"supported",html:`<grid-plate layout="1-1">
  <div slot="col-1" class="p-4" data-primary="2">
    <h3>Left column</h3>
    <p>Left content.</p>
  </div>
  <div slot="col-2" class="p-4" data-primary="2">
    <h3>Right column</h3>
    <p>Right content.</p>
  </div>
</grid-plate>`,hax:{publish:"stax-area",templateType:"area"}},{id:"org-site-header",level:"organism",title:"Site header (theme documentation)",description:"Documents the theme header composition: site-title + site-breadcrumb + site-menu-button row. Recipe-only: all three components are system UI elements (theme-internal, not HAX-capable). This pattern is the reference target for contract-theme-header conformance.",components:["site-title","site-breadcrumb","site-menu-button"],tokens:["--ddd-spacing-4","--ddd-font-weight-bold","data-primary"],darkMode:"supported",html:`<header class="p-4" data-primary="2">
  <site-title></site-title>
  <site-breadcrumb></site-breadcrumb>
  <site-menu-button type="prev"></site-menu-button>
  <site-menu-button type="next"></site-menu-button>
</header>`,hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-vocab-term",level:"organism",title:"Vocabulary term",description:"vocab-term inline definition with a term and its meaning. vocab-term is HAX-capable.",components:["vocab-term"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<vocab-term term="OER" accent-color="blue" data-primary="24">
  <p>Open Educational Resources \u2014 freely accessible, openly licensed teaching, learning, and research materials.</p>
</vocab-term>`,hax:{publish:"demoSchemaOverride",targetTag:"vocab-term"}},{id:"org-course-syllabus",level:"organism",title:"Course syllabus",description:"oer-schema course metadata block with a course outline. oer-schema is HAX-capable.",components:["oer-schema"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<oer-schema schemaType="oer:Course" data-primary="2">
  <h2>Introduction to HAX</h2>
  <p>A hands-on course covering open authoring for the web.</p>
</oer-schema>`,hax:{publish:"demoSchemaOverride",targetTag:"oer-schema"}},{id:"org-category-list",level:"organism",title:"Category list",description:"collection-list grouping items by category. collection-list is HAX-capable.",components:["collection-list"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<collection-list accent-color="blue" data-primary="2">
  <collection-item title="Getting Started"><p>Beginner tutorials</p></collection-item>
  <collection-item title="Advanced Topics"><p>Deep dives</p></collection-item>
</collection-list>`,hax:{publish:"demoSchemaOverride",targetTag:"collection-list"}},{id:"org-site-menu",level:"organism",title:"Site menu (theme documentation)",description:"Documents the stateful site-menu + map-menu sidebar navigation pattern used by themes. Recipe-only: site-menu is a system UI element (theme-internal, not HAX-capable). This pattern is the reference target for contract-site-menu conformance.",components:["site-menu"],tokens:["--ddd-font-navigation","--ddd-font-size-3xs","data-primary"],darkMode:"supported",html:'<site-menu data-primary="2"></site-menu>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}},{id:"org-site-top-menu",level:"organism",title:"Site top menu (theme documentation)",description:"Documents the stateful site-top-menu horizontal navigation pattern. Recipe-only: site-top-menu is a system UI element (theme-internal, not HAX-capable).",components:["site-top-menu"],tokens:["--ddd-font-navigation","data-primary"],darkMode:"supported",html:'<site-top-menu data-primary="2"></site-top-menu>',hax:{publish:"recipe-only",dataAttributes:["data-primary"]}}],Da="https://cdn.hax.cloud/cdn/build/es6/node_modules/@haxtheweb/d-d-d/lib/ddd-hero-demo.svg",za="https://www.youtube.com/watch?v=LrS7dqokTLE",lt=[{id:"ddd-tpl-landing-page",level:"template",title:"Landing page",description:"Front door for a site or course: a hero with the one-line pitch, three cards for where to go next, and a closing call to action.",components:["ddd-hero","grid-plate","ddd-card","page-section","simple-cta"],tokens:["preset antihero-light"],darkMode:"supported",html:`<ddd-hero source="${Da}" alt="" heading="Say what this is in a few words" fade="bottom" height="medium">
  <p>One sentence on who this is for and what they get from it.</p>
</ddd-hero>
<h2>Where to start</h2>
<grid-plate layout="1-1-1">
  <ddd-card slot="col-1" title="First place to go" href="#"><p>A sentence on what someone finds there and why they would go.</p></ddd-card>
  <ddd-card slot="col-2" title="Second place to go" href="#"><p>A sentence on what someone finds there and why they would go.</p></ddd-card>
  <ddd-card slot="col-3" title="Third place to go" href="#"><p>A sentence on what someone finds there and why they would go.</p></ddd-card>
</grid-plate>
<page-section preset="antihero-light">
  <h2>Ready to begin?</h2>
  <hr />
  <p>Tell people the one thing to do next.</p>
  <simple-cta slot="buttons" link="#" filled>Get started</simple-cta>
</page-section>`,hax:{publish:"stax-page",templateType:"page",designSystemTemplate:!0}},{id:"ddd-tpl-lesson-overview",level:"template",title:"Lesson overview",description:"Opens a lesson: what it covers and why, the learning objectives, what to have ready, how long it takes, and the order of what comes next.",components:["learning-component","grid-plate","bullet-check-list","lrndesign-sidenote"],tokens:[],darkMode:"supported",html:`<p>In two or three sentences, say what this lesson covers and why it matters to the learner.</p>
<learning-component type="objectives">
  <ul>
    <li>Explain the main idea of the lesson in your own words</li>
    <li>Apply it to a new example</li>
    <li>Decide when it is the right approach</li>
  </ul>
</learning-component>
<grid-plate layout="1-1">
  <bullet-check-list slot="col-1" title="Before you begin" items='[{"label":"Finish the previous lesson"},{"label":"Open the reading for this lesson"},{"label":"Have somewhere to take notes"}]'></bullet-check-list>
  <lrndesign-sidenote slot="col-2" label="Time and materials" icon="icons:book">
    <ul>
      <li>About 45 minutes</li>
      <li>The reading, the lecture video and the practice activity</li>
    </ul>
  </lrndesign-sidenote>
</grid-plate>
<h2>In this lesson</h2>
<ol>
  <li>Read the background</li>
  <li>Watch the lecture</li>
  <li>Practice with the activity</li>
  <li>Check your understanding</li>
</ol>`,hax:{publish:"stax-page",templateType:"page",designSystemTemplate:!0}},{id:"ddd-tpl-lecture",level:"template",title:"Lecture",description:"A recorded lecture with the reading around it: a short introduction, the video, the key ideas written out, takeaways and a self check.",components:["video-player","learning-component","self-check"],tokens:[],darkMode:"supported",html:`<p>Introduce the lecture: what it covers and what to listen for.</p>
<video-player source="${za}" media-title="Lecture title"></video-player>
<h2>Key ideas</h2>
<h3>First idea</h3>
<p>Restate the first idea from the lecture in a short paragraph, with an example.</p>
<h3>Second idea</h3>
<p>Restate the second idea the same way, and say how it connects to the first.</p>
<learning-component type="takeaways">
  <ul>
    <li>The one thing to remember from the first idea</li>
    <li>The one thing to remember from the second idea</li>
  </ul>
</learning-component>
<self-check title="Check your understanding">
  <p slot="question">Ask one question the lecture answers.</p>
  <p>Give the answer, and say where in the lecture it comes up.</p>
</self-check>`,hax:{publish:"stax-page",templateType:"page",designSystemTemplate:!0}},{id:"ddd-tpl-steps-to-complete",level:"template",title:"Steps to complete",description:"A task broken into numbered steps, then a checklist the learner ticks off before handing it in.",components:["ddd-steps-list","ddd-steps-list-item","bullet-check-list"],tokens:[],darkMode:"supported",html:`<h3>Steps to complete</h3>
<p>Say what the learner will have made or done once these steps are finished.</p>
<ddd-steps-list>
  <ddd-steps-list-item title="Get set up"><p>What to open or gather before starting.</p></ddd-steps-list-item>
  <ddd-steps-list-item title="Do the work"><p>The main task, in one or two sentences.</p></ddd-steps-list-item>
  <ddd-steps-list-item title="Hand it in"><p>Where to submit, and in what form.</p></ddd-steps-list-item>
</ddd-steps-list>
<bullet-check-list title="Before you submit" items='[{"label":"Every step above is done"},{"label":"Your name is on your work"},{"label":"You read it over once"}]'></bullet-check-list>`,hax:{publish:"stax-area",templateType:"area",designSystemTemplate:!0}},{id:"ddd-tpl-self-check-exposition",level:"template",title:"Self check with exposition",description:"Explain an idea, work one example, then ask a self check question whose answer points back to the explanation.",components:["self-check"],tokens:[],darkMode:"supported",html:`<h3>Name the idea</h3>
<p>Explain the idea in plain words: what it is and why it matters.</p>
<p>Work through one example step by step, so the learner sees the idea in use before being asked about it.</p>
<self-check title="Check your understanding">
  <p slot="question">Ask a question the explanation above prepares the learner to answer.</p>
  <p>Give the answer, then say why it is right, pointing back to the example.</p>
</self-check>`,hax:{publish:"stax-area",templateType:"area",designSystemTemplate:!0}}],La=[{id:"tpl-landing",level:"template",title:"Landing",description:"Hero + feature card grid + CTA band. A complete landing area.",components:["page-section","grid-plate","accent-card","simple-cta"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<page-section large full filter fold image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-07.png" accent-color="blue">
  <h1>Create anything with HAX</h1>
  <hr />
  <p>Open authoring for the web.</p>
  <simple-cta slot="buttons" link="https://haxtheweb.org" hotline filled>Start now</simple-cta>
</page-section>
<grid-plate layout="1-1-1">
  <accent-card slot="col-1"><h3 slot="heading">Author</h3><div slot="content">Write pages anywhere.</div></accent-card>
  <accent-card slot="col-2"><h3 slot="heading">Publish</h3><div slot="content">Push to the web.</div></accent-card>
  <accent-card slot="col-3"><h3 slot="heading">Remix</h3><div slot="content">Copy and adapt openly.</div></accent-card>
</grid-plate>
<page-section preset="antihero" scroller><h2>Ready to begin?</h2><simple-cta link="https://haxtheweb.org" filled>Get started</simple-cta></page-section>`,hax:{publish:"stax-page",templateType:"page"}},{id:"tpl-article",level:"template",title:"Article / blog post",description:"Headline + byline + body + pull quote + media-image + self-check.",components:["block-quote","media-image","self-check"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<h1 data-design-treatment="vert" data-primary="2">A new approach to open authoring</h1>
<p class="byline" data-design-treatment="horz-10p" data-primary="8">By Bryan Ollendyke</p>
<p>Body paragraph one.</p>
<block-quote citation="A reader" data-primary="2"><span slot="quote">This changed how I build courses.</span></block-quote>
<media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-02.png" figure-label-title="1.1" figure-label-description="Workflow" alt="Authoring workflow diagram"><div slot="caption">The HAX authoring loop.</div></media-image>
<self-check title="Check your understanding" data-primary="17"><span slot="question">What does HAX prioritize?</span>Accessibility, extensibility, and remixability.</self-check>`,hax:{publish:"stax-page",templateType:"page"}},{id:"tpl-course-module",level:"template",title:"Course module",description:"learning-component + objectives list + content + self-check.",components:["learning-component","self-check"],tokens:["data-primary","data-accent","data-instructional-action"],darkMode:"supported",html:`<learning-component subtitle="Step 1: Frame the problem" accent-color="blue" title="Learning Objectives" icon="courseicons:learning-objectives">
  <ul>
    <li>Define the target audience</li>
    <li>State the core problem</li>
  </ul>
</learning-component>
<h2>Read</h2>
<p>Background reading on the problem space.</p>
<self-check title="Check your understanding" data-primary="17"><span slot="question">Who is the audience?</span>The people who will use what you build.</self-check>`,hax:{publish:"stax-page",templateType:"page"}},{id:"tpl-profile",level:"template",title:"Profile / bio",description:"author-card + media + stats row.",components:["author-card","media-image","grid-plate"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<author-card name="Bryan Ollendyke" title="Product Owner, HAX" description="Builds open authoring tools." image="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-03.png" profile-url="https://hax.psu.edu" data-primary="1" data-accent="2"></author-card>
<media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-03.png" figure-label-title="Workspace" figure-label-description="Where it happens" alt="Workspace photo"><div slot="caption">The desk where HAX is built.</div></media-image>
<grid-plate layout="1-1-1">
  <div slot="col-1" class="b-xs p-4 r-md bs-sm" style="text-align:center"><div style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)" data-primary="10">250+</div><div class="label">Components</div></div>
  <div slot="col-2" class="b-xs p-4 r-md bs-sm" style="text-align:center"><div style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)" data-primary="10">10yr</div><div class="label">Of OER</div></div>
  <div slot="col-3" class="b-xs p-4 r-md bs-sm" style="text-align:center"><div style="font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-bold)" data-primary="10">Open</div><div class="label">By design</div></div>
</grid-plate>`,hax:{publish:"stax-page",templateType:"page"}},{id:"tpl-faq",level:"template",title:"FAQ page",description:"page-section + a11y-collapse group with heading-button.",components:["page-section","a11y-collapse"],tokens:["data-primary"],darkMode:"supported",html:`<page-section accent-color="blue">
  <h1>Frequently Asked Questions</h1>
  <hr />
  <a11y-collapse heading-button heading="Who can use HAX?"><div>Anyone with a web server and a domain.</div></a11y-collapse>
  <a11y-collapse heading-button heading="Is it free?"><div>Yes, open source.</div></a11y-collapse>
  <a11y-collapse heading-button heading="Can I host it myself?"><div>Yes, several backends are supported.</div></a11y-collapse>
</page-section>`,hax:{publish:"stax-page",templateType:"page"}},{id:"tpl-gallery",level:"template",title:"Gallery / portfolio",description:"image-gallery holding media-image children in light DOM, in a grid-plate. image-gallery is HAX-capable.",components:["image-gallery","media-image","grid-plate"],tokens:["data-primary","data-accent"],darkMode:"supported",html:`<grid-plate layout="1">
  <image-gallery slot="col-1" mode="masonry">
    <media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-04.png" alt="Project A"></media-image>
    <media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-05.png" alt="Project B"></media-image>
    <media-image source="https://raw.githubusercontent.com/haxtheweb/art/main/future-traveler/funny-traveler-06.jpeg" alt="Project C"></media-image>
  </image-gallery>
</grid-plate>`,hax:{publish:"stax-page",templateType:"page"}}],rt=[{id:"contract-element-title",title:"Element title / caption",surface:"A titled element's primary heading or caption line.",tokens:["--ddd-theme-h*-font-size","--ddd-font-weight-bold","--ddd-spacing-4","data-primary"],structure:"Use the DDD heading font-size scale (--ddd-theme-h*-font-size) + bold weight; margin top 0, bottom var(--ddd-spacing-2); optional data-primary for color. Apply consistently across video-player .video-caption, a11y-media-player media-title, stop-note #title, multiple-choice/QuestionElement question heading, media-image figure-label.",targetElements:["video-player","a11y-media-player","stop-note","multiple-choice","media-image"],example:'<h3 data-primary="2" style="font-size: var(--ddd-theme-h3-font-size); font-weight: var(--ddd-font-weight-bold); margin: 0 0 var(--ddd-spacing-2)">Element title</h3>'},{id:"contract-callout-status",title:"Callout / status box",surface:"A status callout (error / warning / success / info).",tokens:["r-md","p-4","b-xs","--ddd-icon-xs","data-accent"],structure:"border-radius var(--ddd-radius-md), padding var(--ddd-spacing-4), border var(--ddd-border-xs), icon sized via --ddd-icon-xs, accent background via data-accent. Apply to stop-note status variants and self-check feedback.",targetElements:["stop-note","self-check"],example:'<stop-note title="Read the textbook" status="info" data-accent="9" data-border-radius="md"><span slot="message">Chapters 4-6 cover this concept in depth.</span></stop-note>'},{id:"contract-collapsible-heading",title:"Collapsible heading",surface:"The heading of a collapsible / accordion item or fieldset legend.",tokens:["heading-button","--ddd-font-weight-bold","--ddd-spacing-4"],structure:"heading-button attribute set (per rule) so the whole heading is clickable; heading typography uses --ddd-font-weight-bold; horizontal padding var(--ddd-spacing-4). Apply to a11y-collapse, a11y-details, and admin-panel collapsed fieldset legends (simple-fields, grade-book, cms-hax views).",targetElements:["a11y-collapse","a11y-details","simple-fields","grade-book","cms-hax"],example:'<a11y-collapse heading-button heading="Click the whole heading to expand"><div>Content revealed by clicking anywhere on the heading row.</div></a11y-collapse>'},{id:"contract-click-to-reveal-trigger",title:"Click-to-reveal trigger",surface:"The button that reveals content (check answer, reveal, toggle).",tokens:["simple-cta","simple-icon-button-lite","--ddd-icon-xs","--ddd-spacing-2"],structure:"Use simple-cta or simple-icon-button-lite (preferred per rules) for the trigger; icon sized via --ddd-icon-xs; spacing var(--ddd-spacing-2) between trigger and revealed content. Apply to multiple-choice check-answer, self-check reveal, a11y-collapse toggle.",targetElements:["multiple-choice","self-check","a11y-collapse"],example:'<simple-cta link="#" data-primary="8">Check answer</simple-cta>'},{id:"contract-iframe-embed-wrapper",title:"Iframe / embed wrapper",surface:"A wrapper around an embedded iframe (wikipedia, runkit, spotify, etc.).",tokens:["p-4","b-xs","r-md"],structure:"wrapper padding var(--ddd-spacing-4), border var(--ddd-border-xs), radius var(--ddd-radius-md), with a caption slot below. Apply to wikipedia-query, video-player iframe path, runkit-embed, spotify-embed, twitter-embed, linkedin-embed.",targetElements:["wikipedia-query","video-player","runkit-embed","spotify-embed","twitter-embed","linkedin-embed"],example:'<div class="b-xs p-4 r-md" style="background-color: light-dark(var(--ddd-theme-default-limestoneMaxLight), var(--ddd-theme-default-coalyGray))"><wikipedia-query search="Open Educational Resources"></wikipedia-query><p style="font-size: var(--ddd-font-size-5xs); margin: var(--ddd-spacing-2) 0 0">Caption: embedded Wikipedia summary.</p></div>'},{id:"contract-admin-fieldset",title:"Admin panel fieldset",surface:"A collapsed group / fieldset in an admin panel (a HAX UI admin surface).",tokens:["heading-button","--hax-ui-admin-font-size","--hax-ui-row-height","--hax-ui-gap-md","--hax-ui-gap-lg","--hax-ui-line"],structure:"Admin fieldsets follow HAX UI, which is deliberately smaller and denser than authored content: the collapsed-group heading is a heading-button row at --hax-ui-row-height (32px), bold, --hax-ui-admin-font-size (14px), padding 0 var(--hax-ui-gap-lg); fields inside use the HAX UI field row (label and help left, 40px control right) with --hax-ui-gap-md between them and --hax-ui-line dividers. Admin UI no longer mirrors the DDD content scale; a fieldset that is part of authored content a visitor sees (a form block) keeps a11y-collapse's DDD content spacing instead.",targetElements:["simple-fields","grade-book","cms-hax"],example:'<a11y-collapse heading-button heading="Site settings" expanded style="font-family: var(--ddd-font-navigation); font-size: 14px"><div style="font-size: 14px; padding: var(--ddd-spacing-2) var(--ddd-spacing-3)"><p style="margin: 0 0 var(--ddd-spacing-2)">Field one</p><p style="margin: 0">Field two</p></div></a11y-collapse>'},{id:"contract-admin-surface-tokens",title:"Admin surface tokens (HAX UI)",surface:"Any element a signed-in editor uses to manage settings or data: site admin sections, outline-designer, revisions, reports and system admin. Not authored content, themes or anything a site visitor sees.",tokens:["HaxUiAdminStyles","HaxUiAdminTokens","HaxUiAdminPrimitives","HaxUiAdminControls","HaxUiAdminIcons","--hax-ui-surface","--hax-ui-text","--hax-ui-text-muted","--hax-ui-line","--hax-ui-row-height","--hax-ui-focus"],structure:"Spread HaxUiAdminStyles (tokens, scheme, primitives, controls, simple-fields field) from @haxtheweb/d-d-d/lib/HaxUiAdminStyles.js and style admin chrome with --hax-ui-* only: 14px text (--hax-ui-admin-font-size), 32px rows and buttons (--hax-ui-row-height), 40px field inputs (--hax-ui-field-height), one accent. Use the shared control classes (.hax-ui-btn, .hax-ui-icon-btn, .hax-ui-seg, .hax-ui-chip, .hax-ui-switch, .hax-ui-input / -select / -textarea, .hax-ui-field-row, .hax-ui-message, .hax-ui-callout, .hax-ui-empty, .hax-ui-simple-field) instead of restyling them. Icons come from HaxUiAdminIcons (hax:admin-* only). No raw hex, no --ddd-font-size-* content sizes, no SimpleColors. A missing value is added to HaxUiAdminTokens, mapped to a DDD primitive, before an element uses it. Titlebar, sunken, primary, warning, info, field and bar sizes are --hax-ui-* tokens too (--hax-ui-titlebar, --hax-ui-sunken, --hax-ui-primary, --hax-ui-field-height ...); never copy their values. outline-designer is the reference implementation.",targetElements:["outline-designer","haxcms-site-settings-dashboard","haxcms-outline-editor-dialog","haxcms-content-admin-dialog","haxcms-files-admin-dialog","haxcms-views-admin-dialog","haxcms-site-details-dialog","haxcms-seo-admin-dialog","haxcms-appearance-admin-dialog","haxcms-allowed-blocks-ui","haxcms-editor-settings-dialog-ui","haxcms-site-platform-ui","haxcms-about-dialog-ui","haxcms-site-import-export-dashboard","haxcms-page-revisions-dialog","haxcms-site-reports","haxcms-system-settings","haxcms-theme-preview-panel","rpg-character-builder","app-hax-site-creation-modal","app-hax-user-access-modal","app-hax-confirmation-modal"],example:'<div style="font-family: var(--ddd-font-navigation); font-size: 14px; color: light-dark(var(--ddd-theme-default-coalyGray), var(--ddd-theme-default-white)); border: 1px solid light-dark(var(--ddd-theme-default-limestoneLight), rgba(255, 255, 255, 0.18)); border-radius: var(--ddd-radius-sm)"><div style="height: 32px; display: flex; align-items: center; padding: 0 var(--ddd-spacing-3); font-size: 12px; color: light-dark(var(--ddd-theme-default-slateGray), var(--ddd-theme-default-white65))">Title</div><div style="height: 36px; display: flex; align-items: center; padding: 0 var(--ddd-spacing-3); border-top: 1px solid light-dark(var(--ddd-theme-default-limestoneLight), rgba(255, 255, 255, 0.18))">Cell membranes</div><div style="height: 36px; display: flex; align-items: center; padding: 0 var(--ddd-spacing-3); border-top: 1px solid light-dark(var(--ddd-theme-default-limestoneLight), rgba(255, 255, 255, 0.18)); background: rgba(0, 95, 169, 0.18)">Osmosis lab (selected)</div></div>'},{id:"contract-admin-action-bar",title:"Admin action bar and staged save",surface:"The foot of an admin section that saves settings or acts on a selection.",tokens:["--hax-ui-line","--hax-ui-text-muted","--hax-ui-accent-strong","--hax-ui-danger","--hax-ui-focus"],structure:"The admin shell owns one 56px action bar; a section never renders its own Save button. Modes: form (status line, Discard ghost, Save primary), selection (N selected, Clear, the section's bulk actions in slot=actions) or none. Form sections stage edits: Save stays quiet until something changes, then takes the primary fill; changed fields carry a dot and the status counts and names them. Leaving with unsaved changes (rail, breadcrumb, close, Esc, browser back) asks first: Stay, Discard and leave, Save and leave. One primary per bar; a destructive step that opens a confirm is a danger outline ending in an ellipsis, and only the final commit is a danger fill that names its scope. The status is a live region; failures use role=alert and keep the edits.",targetElements:["haxcms-outline-editor-dialog","haxcms-content-admin-dialog","haxcms-files-admin-dialog","haxcms-site-details-dialog","haxcms-seo-admin-dialog","haxcms-appearance-admin-dialog","haxcms-allowed-blocks-ui","haxcms-editor-settings-dialog-ui","haxcms-site-platform-ui"],example:'<div role="status" style="display: flex; align-items: center; gap: var(--ddd-spacing-3); height: 56px; padding: 0 var(--ddd-spacing-4); font-family: var(--ddd-font-navigation); font-size: 13px; border-top: 1px solid light-dark(var(--ddd-theme-default-limestoneLight), rgba(255, 255, 255, 0.18))"><span style="width: 8px; height: 8px; border-radius: 50%; background: light-dark(var(--ddd-theme-default-link), var(--ddd-theme-default-skyBlue))"></span><strong>2 unsaved changes</strong><span style="flex: 1"></span><button type="button" style="height: 32px; padding: 0 var(--ddd-spacing-3); border: 0; background: transparent; color: inherit; font: inherit">Discard</button><button type="button" style="height: 32px; padding: 0 var(--ddd-spacing-3); border: 0; border-radius: var(--ddd-radius-xs); background: light-dark(var(--ddd-theme-default-nittanyNavy), var(--ddd-theme-default-linkLight)); color: light-dark(var(--ddd-theme-default-white), var(--ddd-theme-default-potentialMidnight)); font: inherit; font-weight: var(--ddd-font-weight-bold)">Save</button></div>'},{id:"contract-admin-row-states",title:"Admin row states",surface:"Rows in admin lists, tables and trees.",tokens:["--hax-ui-hover","--hax-ui-selected","--hax-ui-accent-strong","--hax-ui-accent-soft","--hax-ui-focus","--hax-ui-danger-soft"],structure:"Use outline-designer's states and no others: hover --hax-ui-hover; selected --hax-ui-selected with a checked checkbox; current or inspected an inset 3px --hax-ui-accent-strong left edge; keyboard focus an inset --hax-ui-focus outline; changed but unsaved --hax-ui-accent-soft plus a dot; drop target --hax-ui-accent-soft with a dashed --hax-ui-drop outline; marked for deletion --hax-ui-danger-soft stripes with a struck-through label. Rows are 32px in trees and 36 to 40px in tables under a 32px header row in 12px muted text.",targetElements:["outline-designer","haxcms-content-admin-dialog","haxcms-files-admin-dialog","haxcms-views-admin-dialog","haxcms-page-revisions-dialog"]},{id:"contract-admin-dialog-frame",title:"Admin dialog frame",surface:"Every modal or side panel a signed-in editor opens to change settings or data, in HAXcms and app-hax: site admin, system settings, Merlin, site creation, user access, the character builder, page history, the theme preview panel, the login prompt and the editor's own dialogs. Not theme modals a visitor sees (site-modal, img-view-modal).",tokens:["HaxUiDialogFrame","HaxUiDialogTitlebar","HaxUiDialogTitlebarStyles","SITE_ADMIN_MODAL_SIZE","--hax-ui-titlebar","--hax-ui-titlebar-height","--hax-ui-on-titlebar","--hax-ui-surface","--hax-ui-radius-lg"],structure:"One frame for every admin dialog, from HaxUiDialogFrame.js and nowhere else: a 48px --hax-ui-titlebar band holding the title (16px bold; a breadcrumb such as Site Settings / Content when the dialog has sections) and, at its right end, one 32px close button with a 20px HaxUiAdminIcons.close icon. Every dialog keeps that close button (a simple-modal opened with modal: true passes showClose: true), so each one is left the same way: close, Esc or the action bar's Cancel / Discard. Open a simple-modal with styles spread from HaxUiDialogFrame (or the SITE_ADMIN_* maps built on it); a web-dialog or hand-drawn dialog uses HaxUiDialogTitlebarStyles' .hax-ui-dialog-titlebar, .hax-ui-dialog-title and .hax-ui-dialog-close. A dialog that changes data docks below the app or editor top bar like site admin and system settings, never over it, and sizes from SITE_ADMIN_MODAL_SIZE (a smaller dialog keeps the same margins and corners and changes only its width and height). A side panel that previews or changes settings (theme preview) wears the same titlebar and close, and puts its actions in an action bar, not a full-width button at the top. Body text inside is HAX UI (--hax-ui-admin-font-size), never DDD's content scale.",targetElements:["haxcms-site-admin","haxcms-system-settings","rpg-character-builder","app-hax-site-creation-modal","app-hax-user-access-modal","haxcms-theme-preview-panel","haxcms-page-revisions-dialog","super-daemon"]},{id:"contract-admin-confirm",title:"Admin confirm and prompt",surface:"Every question an admin surface asks before it acts: discard changes, delete, archive, copy, leave with unsaved changes, and every prompt for a value.",tokens:["hax-confirm-dialog","HaxUiDialogConfirm","SITE_ADMIN_CONFIRM_STYLES","adminConfirm","adminPrompt","--hax-ui-danger","--hax-ui-danger-hatch"],structure:"One confirm card: hax-confirm-dialog in a simple-modal opened with HaxUiDialogConfirm (SITE_ADMIN_CONFIRM_STYLES), or adminConfirm / adminPrompt from haxcms-admin-confirm.js, which draw the same card. No dark titlebar: the question is the bold heading, a short message under it, the actions at the bottom right. The safe choice is plain and focused first; the destructive one is a danger fill (with the danger hatch) whose label names the action and its scope (Delete page, Archive site), never a bare Confirm or OK. A question with two constructive answers (Download skeleton / Save to templates) still offers Cancel. Never the browser's confirm(), prompt() or alert(), and never a second hand-drawn confirm element.",targetElements:["hax-confirm-dialog","haxcms-admin-confirm","app-hax-confirmation-modal"]},{id:"contract-admin-shell-areas",title:"Admin shell: the eight areas",surface:"The site admin dialog (haxcms-site-admin) and system admin (haxcms-system-settings), and every section either shell shows.",tokens:["HaxUiAdminShell","HaxcmsAdminSectionMixin","--hax-ui-rail-width","--hax-ui-rail-width-collapsed","--hax-ui-sunken","--hax-ui-action-bar-height"],structure:"Every section uses the same eight areas, drawn by the shell from one registry: 1 title bar (breadcrumb, close), 2 section rail (sections and their parts, badges, collapse; nothing that changes data), 3 page header (title, one line of purpose, a Beta pill), 4 toolbar (search, filters, sort, view, density, count; nothing that changes data), 5 workspace with 5a selector column, 6 detail panel, 7 action bar (status left; every action that changes data right, then Discard and Save, primary last), 8 item menu (right click, the row's \u22EF, long press, Shift+F10 or the menu key, from admin-row-menu.js). A section supplies the toolbar, workspace and detail panel and never draws its own titlebar, rail or Save button. Record panels that take new records (Content, Files) add 9, the add area, at the top right of the page header. Unfinished parts say so where people look first: status: beta on the registry entry, soon: true on an action. A dialog outside the shells with sections or bulk actions (the character builder's groups, a site's options) borrows the same areas rather than inventing a layout.",targetElements:["haxcms-site-admin","haxcms-system-settings","haxcms-content-admin-dialog","haxcms-files-admin-dialog","haxcms-outline-editor-dialog","haxcms-views-admin-dialog","haxcms-site-reports"]},{id:"contract-gallery-areas",title:"Component gallery: the eight areas, borrowed",surface:"The component gallery (webcomponents.hax.cloud, built by scripts/build-component-gallery.js), the dashboard PRAW, hax.cloud stories, CI review links and the Goggles lenses send people to.",tokens:["HaxUiAdminTokens","HaxUiAdminControls","--hax-ui-titlebar","--hax-ui-sunken","--hax-ui-line"],structure:"Borrows the admin shell's eight areas rather than inventing a layout: 0 network bar (hax-network-bar, not the gallery's), 1 title bar (start: the menu button; end: Appearance, a button with the live palette and current pick whose panel hangs from the bar, Help translate (the HAXcms demo with the Goggles Translate lens on), and the lens switch; a demo with its own pickers keeps only its theme picker and takes the gallery pick through applyLook), 2 section rail as the components menu (search, filters including In this page, the list, license links at its foot; hides at any time, resizes by its edge, a drawer on phones), 3 page header (tag, one-line description, status pills, no buttons), 4 toolbar (view switch, demo and topic pickers, no copy/open/export), 5 workspace as the stage (demo, documentation, licenses; keeps its own styling, gallery CSS never reaches in), 6 detail panel as the inspector (Goggles lenses: X-ray, Makers, PRAW; full install and import lines; hides and resizes like the rail; a toolbar view on phones), 7 action bar (left: package, version, why it needs update; right: copy install, copy import, open in new tab, CodePen, fullscreen, report an issue; More on phones), 8 item menu on a list entry. Every area is addressable by link (element, view, demo, topic; menu, panel, lens, in, embed; goggles and lang for the HAXcms demo), a link value wins over the remembered state for that visit, landmarks follow the areas (header, nav, main, aside), and the gallery audit and contrast gates hold it to the bar of other HAX properties. Not an element: held by yarn test:gallery-audit, not by yarn lint:hax-ui-admin.",targetElements:[]},{id:"contract-site-menu",title:"Site menu internals",surface:"Sidebar / horizontal menu internals in theme navigation (scrollbar, item, active state).",tokens:["--ddd-theme-default-coalyGray","--ddd-theme-default-limestoneGray","--ddd-font-navigation","--ddd-font-size-3xs","data-primary"],structure:"Migrate hardcoded scrollbar colors (#252737, #999999) to DDD tokens (--ddd-theme-default-coalyGray / --ddd-theme-default-limestoneGray); heading and item typography via --ddd-font-navigation + --ddd-font-size-3xs; active-item color via data-primary. These elements are NOT DDD-extending today; the contract documents the target state, and conformance is a later migration.",targetElements:["site-menu","site-top-menu","map-menu"],example:'<site-menu style="--site-menu-background-color: var(--ddd-theme-default-coalyGray); --site-menu-color: var(--ddd-theme-default-limestoneMaxLight); --site-menu-font-size: var(--ddd-font-size-3xs)"></site-menu>'},{id:"contract-site-footer",title:"Site footer internals",surface:"Footer typography, spacing, and license alignment in theme footers.",tokens:["--ddd-font-size-4xs","--ddd-spacing-4","--ddd-font-weight-light"],structure:"Footer typography via --ddd-font-size-4xs, spacing via --ddd-spacing-4, license-element aligned with DDD font-weight. site-footer is plain LitElement today (not DDD); the contract documents the target state.",targetElements:["site-footer","license-element"],example:'<footer style="padding: var(--ddd-spacing-4); font-size: var(--ddd-font-size-4xs); font-weight: var(--ddd-font-weight-light)"><license-element></license-element></footer>'},{id:"contract-site-title",title:"Site title typography",surface:"The site title heading displayed in theme headers.",tokens:["--ddd-theme-h1-font-size","--ddd-font-weight-bold","data-primary"],structure:"Site title uses --ddd-theme-h1-font-size + --ddd-font-weight-bold per the existing contract-element-title, so site-title matches element titles across the ecosystem. site-title is plain LitElement today (not DDD); the contract documents the target state.",targetElements:["site-title"],example:'<h1 style="font-size: var(--ddd-theme-h1-font-size); font-weight: var(--ddd-font-weight-bold)" data-primary="2">Site Title</h1>'},{id:"contract-theme-header",title:"Theme header composition",surface:"The composed header row in a theme (site-title + site-breadcrumb + site-menu-button).",tokens:["--ddd-spacing-4","--ddd-font-weight-bold","data-primary"],structure:"Theme header composition: site-title + site-breadcrumb + site-menu-button row spacing via --ddd-spacing-4, alignment, and responsive stacking. Applies to ALL 13 DDD-based themes (learn-two-theme, chamfer-theme, journey-theme, twenty-six-theme, training-theme, haxma-theme, resume-theme, spacebook-theme, clean-portfolio-theme, glossy-portfolio-theme, polaris-theme, clean-one, clean-two). This contract ensures theme headers share the library vocabulary even though each theme renders its own header.",targetElements:["learn-two-theme","chamfer-theme","journey-theme","twenty-six-theme","training-theme","haxma-theme","resume-theme","spacebook-theme","clean-portfolio-theme","glossy-portfolio-theme","polaris-theme","clean-one","clean-two"],example:'<header style="display: flex; align-items: center; gap: var(--ddd-spacing-4); padding: var(--ddd-spacing-4)" data-primary="2"><site-title></site-title><site-breadcrumb></site-breadcrumb><site-menu-button type="prev"></site-menu-button><site-menu-button type="next"></site-menu-button></header>'},{id:"contract-range-pin-lift",title:"Scrubber pin lift",surface:"The seek bar of a media or timeline player: a long track you drag along to move through time.",tokens:["--ddd-range-lift-height","--ddd-range-lift-height-coarse","--ddd-range-lift-width","--ddd-range-lift-rest","--ddd-range-lift-duration"],structure:"Use simple-range-input with the lift attribute. While the pin is grabbed (pointer down, or keyboard focus) the track bends up into a bump under it, so the reader sees where they are and that they have hold of it; on touch the bump is taller so it shows above the fingertip. The space for the bump is always reserved, so nothing moves when it rises. The native range input stays on top for keyboard and assistive technology, and the focus ring stays. Color the played part with --simple-range-input-fill-color and the rest with --simple-range-input-track-color. Not for short sliders (volume, speed), settings, color strips, image compare handles or read-only progress, where a bump would suggest a scrubber that is not there. A bridge whose system has no lift sets --ddd-range-lift-height and --ddd-range-lift-height-coarse to 0px.",targetElements:["simple-range-input","a11y-media-player","video-player","audio-player","documentation-player"],example:'<simple-range-input lift label="Seek" min="0" max="180" value="59"></simple-range-input>'}],$=[...Ta,...Ca,..._a,...lt,...La];function Ea(){return lt}function $a(o){return $.filter(e=>e.level===o)}function Ma(o){return $.find(e=>e.id===o)}function Oa(){const o=new Set;return $.forEach(e=>{(e.components||[]).forEach(t=>o.add(t))}),Array.from(o)}function Ra(o){const e=o||ee,t=[],a=[],d=[],l=[];return $.forEach(r=>{const s=[];(r.components||[]).forEach(i=>{e[i]===!0?t.includes(i)||t.push(i):e[i]===!1?(a.includes(i)||a.push(i),s.includes(i)||s.push(i)):d.includes(i)||d.push(i)}),s.length>0&&l.push({id:r.id,title:r.title,excludedComponents:s})}),{verified:t,excluded:a,unverified:d,flaggedPatterns:l}}function Ia(o){return rt.filter(e=>(e.targetElements||[]).includes(o))}function Ha(o){return $.filter(e=>(e.components||[]).includes(o))}var Pa=Object.freeze({__proto__:null,DDDPATTERNS:$,HAX_CAPABILITY:ee,INTERNAL_CONTRACTS:rt,dddTemplates:Ea,getAllPatternComponents:Oa,getContractsForElement:Ia,getPatternById:Ma,getPatternsByLevel:$a,getPatternsUsingComponent:Ha,resolveHaxCapabilityReport:Ra});/**
 * Copyright 2026 The Pennsylvania State University
 * @license Apache-2.0, see LICENSE for full text.
 *
 * DesignSystemTemplates.js
 * ------------------------
 * One publishing path for the templates a design system ships
 * (haxtheweb/issues#3040). A design system names its template list when it
 * registers with the DesignSystemManager:
 *
 *   manager.addDesignSystem({
 *     name: "patternfly",
 *     ...
 *     templates: {
 *       importer: () => import("./PatternflyTemplates.js"),
 *       exportName: "patternflyTemplates", // an array, or a function returning one
 *     },
 *   });
 *
 * Each template uses the DDD pattern entry shape (see DDDPatternLibrary.js):
 *   { id, title, description, components: [tag, ...], html,
 *     hax: { publish: "stax-page" | "stax-area", templateType: "page" | "area" } }
 *
 * Rules this module keeps:
 *  - A template is listed only while its design system is active, or a
 *    dialect of it is (DesignSystemManager.isActiveCompatible). Switching to
 *    an unrelated system takes its templates back out of the editor.
 *  - Every component a template names must be HAX-capable, so what it
 *    inserts stays editable in HAX; templates naming anything else are left
 *    out and reported as gaps.
 *  - Every tag in the recipe must be one it names in `components`, so the
 *    capability gate sees the whole recipe.
 *  - Block templates honour platformAllows("blockTemplates") and page
 *    templates platformAllows("pageTemplates").
 *  - Nothing loads outside the HAX editor: the template lists are dynamic
 *    imports pulled in only once a HAX store exists.
 */const it="design-system:",Ga=new Set(["a","b","blockquote","br","code","div","em","figcaption","figure","h1","h2","h3","h4","h5","h6","hr","i","li","mark","ol","p","span","strong","sub","sup","table","tbody","td","th","thead","tr","u","ul"]);function ve(o,e){return`${it}${o}:${e}`}function st(o){const e=[],t=/<([a-zA-Z][a-zA-Z0-9-]*)/g;let a=t.exec(o||"");for(;a;){const d=a[1].toLowerCase();e.includes(d)||e.push(d),a=t.exec(o||"")}return e}function nt(o){const e=o.components||[];return st(o.html).filter(t=>!Ga.has(t)&&!e.includes(t))}function ct(o,e){return ee[o]===!0?!0:ee[o]===!1?!1:!!(e&&e.elementList&&e.elementList[o])}function mt(o,e){const t=nt(o);if(t.length>0)return{reason:"recipe uses tags it does not list as components",components:t};const a=(o.components||[]).filter(d=>!ct(d,e));return a.length>0?{reason:"non-HAX-capable component referenced",components:a}:null}const te={};async function pt(o){if(!o||!o.templates)return[];if(te[o.name])return te[o.name];const e=o.templates;let t=[];try{if(Array.isArray(e))t=e;else if(typeof e.importer=="function"){const a=await e.importer(),d=e.exportName?a[e.exportName]:a.default;t=typeof d=="function"?await d():d}}catch(a){console.warn(a),t=[]}return te[o.name]=Array.isArray(t)?t:[],te[o.name]}function Na(o,e){const t=e.title||e.name;return{title:o.title,image:"",author:t,description:o.description,status:"available",rating:"0",tags:["design-system",e.name,o.hax.templateType],templateType:o.hax.templateType,source:t,designSystem:e.name,haxsgId:ve(e.name,o.id)}}function ht(o,e){const t=[];if(!o||!Array.isArray(o.staxList))return t;const a=o.staxList.filter(d=>{const l=d&&d.details;return!l||!l.designSystem||e.includes(l.designSystem)?!0:(t.push(l.haxsgId),!1)});return t.length>0&&(a.forEach((d,l)=>{d.index=l}),o.staxList=a,typeof o.write=="function"&&o.write("staxList",o.staxList,o)),t}async function qa(o,e,t){if(!globalThis.document||typeof o.htmlToHaxElements!="function")return!1;let a=[];try{a=await o.htmlToHaxElements(e.html)}catch{return!1}if(!a||a.length===0)return!1;const d=globalThis.document.createElement("hax-stax");return d.data={details:Na(e,t),stax:a},o.appendChild(d),!0}async function ft(o,e){const t={registered:[],removed:[],skipped:[],gaps:[]};if(!o||!e)return t;const a=e.active&&typeof e.systemChain=="function"?e.systemChain(e.active):[],d=a.map(s=>s.name);t.removed=ht(o,d);const l={area:o.platformAllows?o.platformAllows("blockTemplates"):!0,page:o.platformAllows?o.platformAllows("pageTemplates"):!0},r=new Set((o.staxList||[]).map(s=>s&&s.details&&s.details.haxsgId).filter(Boolean));for(const s of a){const i=await pt(s);for(const n of i){const p=ve(s.name,n.id),c=n.hax&&n.hax.publish;if(c!=="stax-page"&&c!=="stax-area"||r.has(p))continue;const f=mt(n,o);if(f){t.gaps.push({id:p,title:n.title,...f});continue}const g=c==="stax-page"?"page":"area";if(!l[g]){t.skipped.push({id:p,reason:`${g==="page"?"pageTemplates":"blockTemplates"} not allowed on this platform`});continue}await qa(o,n,s)&&(r.add(p),t.registered.push(p))}}return t}function Fa(){if(globalThis.__designSystemTemplatesActive)return;globalThis.__designSystemTemplatesActive=!0;let o=Promise.resolve();const e=()=>(o=o.then(()=>{const t=globalThis.HaxStore&&globalThis.HaxStore.instance,a=globalThis.DesignSystemManager&&globalThis.DesignSystemManager.instance;return!t||!a?null:ft(t,a).catch(d=>{console.warn(d)})}),o);e(),globalThis.addEventListener&&(globalThis.addEventListener("hax-store-ready",e),globalThis.addEventListener("design-system-active-changed",e))}var Ba=Object.freeze({__proto__:null,DESIGN_SYSTEM_STAX_PREFIX:it,activateDesignSystemTemplates:Fa,designSystemStaxId:ve,isHaxCapable:ct,loadSystemTemplates:pt,recipeTags:st,removeIncompatibleTemplates:ht,syncDesignSystemTemplates:ft,templateGap:mt,unlistedRecipeTags:nt});
