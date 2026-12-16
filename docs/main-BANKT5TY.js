var HN=Object.defineProperty,UN=Object.defineProperties;var $N=Object.getOwnPropertyDescriptors;var zc=Object.getOwnPropertySymbols;var Zy=Object.prototype.hasOwnProperty,Xy=Object.prototype.propertyIsEnumerable;var Qy=(n,t,e)=>t in n?HN(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,v=(n,t)=>{for(var e in t||={})Zy.call(t,e)&&Qy(n,e,t[e]);if(zc)for(var e of zc(t))Xy.call(t,e)&&Qy(n,e,t[e]);return n},te=(n,t)=>UN(n,$N(t));var ep=(n,t)=>{var e={};for(var i in n)Zy.call(n,i)&&t.indexOf(i)<0&&(e[i]=n[i]);if(n!=null&&zc)for(var i of zc(n))t.indexOf(i)<0&&Xy.call(n,i)&&(e[i]=n[i]);return e};var Oe=(n,t,e)=>new Promise((i,r)=>{var a=l=>{try{s(e.next(l))}catch(c){r(c)}},o=l=>{try{s(e.throw(l))}catch(c){r(c)}},s=l=>l.done?i(l.value):Promise.resolve(l.value).then(a,o);s((e=e.apply(n,t)).next())});var Ds=[null],jc=[!1],Qr=1,GN=null,Vt=Symbol("SIGNAL");function Z(n){let t=Ds[0];return Ds[0]=n,t}function Gc(){return Ds[0]}var Xr={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function xr(n){if(jc[0])throw new Error("");let t=Ds[0];if(t===null)return;t.consumerOnSignalRead(n);let e=t.producersTail;if(e!==void 0&&e.producer===n)return;let i,r=t.recomputing;if(r&&(i=e!==void 0?e.nextProducer:t.producers,i!==void 0&&i.producer===n)){t.producersTail=i,i.lastReadVersion=n.version,i.knownValidAtEpoch=Qr;return}let a=n.consumersTail;if(a!==void 0&&a.consumer===t&&(!r||a.knownValidAtEpoch===Qr))return;let o=Xa(t),s={producer:n,consumer:t,nextProducer:i,prevConsumer:void 0,knownValidAtEpoch:Qr,lastReadVersion:n.version,nextConsumer:void 0};t.producersTail=s,e!==void 0?e.nextProducer=s:t.producers=s,o&&nw(n,s)}function Jy(){Qr++}function Es(n){if(!(Xa(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Qr)){if(!n.producerMustRecompute(n)&&!Za(n)){$c(n);return}n.producerRecomputeValue(n),$c(n)}}function tp(n){if(n.consumers===void 0)return;let t=jc[0];jc[0]=!0;try{for(let e=n.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||WN(i)}}finally{jc[0]=t}}function np(){return Ds[0]?.consumerAllowSignalWrites!==!1}function WN(n){n.dirty=!0,tp(n),n.consumerMarkedDirty?.(n)}function $c(n){n.dirty=!1,n.lastCleanEpoch=Qr}function Sr(n){return n&&ew(n),Z(n)}function ew(n){if(n.producersTail?.knownValidAtEpoch===Qr){let t=n.producers;for(;t!==void 0;)t.knownValidAtEpoch=null,t=t.nextProducer}n.producersTail=void 0,n.recomputing=!0}function Jr(n,t){Z(t),n&&tw(n)}function tw(n){n.recomputing=!1;let t=n.producersTail,e=t!==void 0?t.nextProducer:n.producers;if(e!==void 0){if(Xa(n))do e=ip(e);while(e!==void 0);t!==void 0?t.nextProducer=void 0:n.producers=void 0}}function Za(n){for(let t=n.producers;t!==void 0;t=t.nextProducer){let e=t.producer,i=t.lastReadVersion;if(i!==e.version||(Es(e),i!==e.version))return!0}return!1}function Cr(n){if(Xa(n)){let t=n.producers;for(;t!==void 0;)t=ip(t)}n.producers=void 0,n.producersTail=void 0,n.consumers=void 0,n.consumersTail=void 0}function nw(n,t){let e=n.consumersTail,i=Xa(n);if(e!==void 0?(t.nextConsumer=e.nextConsumer,e.nextConsumer=t):(t.nextConsumer=void 0,n.consumers=t),t.prevConsumer=e,n.consumersTail=t,!i)for(let r=n.producers;r!==void 0;r=r.nextProducer)nw(r.producer,r)}function ip(n){let t=n.producer,e=n.nextProducer,i=n.nextConsumer,r=n.prevConsumer;if(n.nextConsumer=void 0,n.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:t.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(t.consumers=i,!Xa(t)){let a=t.producers;for(;a!==void 0;)a=ip(a)}return e}function Xa(n){return n.consumerIsAlwaysLive||n.consumers!==void 0}function Wc(n){GN?.(n)}function qc(n,t){return Object.is(n,t)}function Is(n,t){let e=Object.create(qN);e.computation=n,t!==void 0&&(e.equal=t);let i=()=>{if(Es(e),xr(e),e.value===Zr)throw e.error;return e.value};return i[Vt]=e,Wc(e),i}var Hc=Symbol("UNSET"),Uc=Symbol("COMPUTING"),Zr=Symbol("ERRORED"),qN=te(v({},Xr),{value:Hc,dirty:!0,error:null,equal:qc,kind:"computed",producerMustRecompute(n){return n.value===Hc||n.value===Uc},producerRecomputeValue(n){if(n.value===Uc)throw new Error("");let t=n.value;n.value=Uc;let e=Sr(n),i,r=!1;try{i=n.computation(),Z(null),r=t!==Hc&&t!==Zr&&i!==Zr&&n.equal(t,i),n.error=null}catch(a){i=Zr,n.error=a}finally{Jr(n,e)}if(r){n.value=t;return}n.value=i,n.version++}});function KN(){throw new Error}var iw=KN;function rw(n){iw(n)}function rp(n){iw=n}var YN=null;function ap(n,t){let e=Object.create(Ja);e.value=n,t!==void 0&&(e.equal=t);let i=()=>aw(e);return i[Vt]=e,Wc(e),[i,o=>ea(e,o),o=>op(e,o)]}function aw(n){return xr(n),n.value}function ea(n,t){np()||rw(n),n.equal(n.value,t)||(n.value=t,QN(n))}function op(n,t){np()||rw(n),ea(n,t(n.value))}var Ja=te(v({},Xr),{equal:qc,value:void 0,kind:"signal"});function QN(n){n.version++,Jy(),tp(n),YN?.(n)}var sp=te(v({},Xr),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function lp(n){if(n.dirty=!1,n.version>0&&!Za(n))return;n.version++;let t=Sr(n);try{n.cleanup(),n.fn()}finally{Jr(n,t)}}var cp=[void 0];function Kc(){return cp[0]}function xi(n){let t=cp[0];return cp[0]=n,t}var ow=Symbol("NotFound");function eo(n){return n===ow||n?.name==="\u0275NotFound"}function sw(n){let t=Z(null);try{return n()}finally{Z(t)}}function ge(n){return typeof n=="function"}function to(n){let e=n(i=>{Error.call(i),i.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var Yc=to(n=>function(e){n(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function ta(n,t){if(n){let e=n.indexOf(t);0<=e&&n.splice(e,1)}}var pe=class n{constructor(t){this.initialTeardown=t,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let t;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let a of e)a.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(ge(i))try{i()}catch(a){t=a instanceof Yc?a.errors:[a]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let a of r)try{lw(a)}catch(o){t=t??[],o instanceof Yc?t=[...t,...o.errors]:t.push(o)}}if(t)throw new Yc(t)}}add(t){var e;if(t&&t!==this)if(this.closed)lw(t);else{if(t instanceof n){if(t.closed||t._hasParent(this))return;t._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(t)}}_hasParent(t){let{_parentage:e}=this;return e===t||Array.isArray(e)&&e.includes(t)}_addParent(t){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(t),e):e?[e,t]:t}_removeParent(t){let{_parentage:e}=this;e===t?this._parentage=null:Array.isArray(e)&&ta(e,t)}remove(t){let{_finalizers:e}=this;e&&ta(e,t),t instanceof n&&t._removeParent(this)}};pe.EMPTY=(()=>{let n=new pe;return n.closed=!0,n})();var dp=pe.EMPTY;function Qc(n){return n instanceof pe||n&&"closed"in n&&ge(n.remove)&&ge(n.add)&&ge(n.unsubscribe)}function lw(n){ge(n)?n():n.unsubscribe()}var Jn={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var no={setTimeout(n,t,...e){let{delegate:i}=no;return i?.setTimeout?i.setTimeout(n,t,...e):setTimeout(n,t,...e)},clearTimeout(n){let{delegate:t}=no;return(t?.clearTimeout||clearTimeout)(n)},delegate:void 0};function Zc(n){no.setTimeout(()=>{let{onUnhandledError:t}=Jn;if(t)t(n);else throw n})}function Ms(){}var cw=mp("C",void 0,void 0);function dw(n){return mp("E",void 0,n)}function mw(n){return mp("N",n,void 0)}function mp(n,t,e){return{kind:n,value:t,error:e}}var na=null;function io(n){if(Jn.useDeprecatedSynchronousErrorHandling){let t=!na;if(t&&(na={errorThrown:!1,error:null}),n(),t){let{errorThrown:e,error:i}=na;if(na=null,e)throw i}}else n()}function uw(n){Jn.useDeprecatedSynchronousErrorHandling&&na&&(na.errorThrown=!0,na.error=n)}var ia=class extends pe{constructor(t){super(),this.isStopped=!1,t?(this.destination=t,Qc(t)&&t.add(this)):this.destination=JN}static create(t,e,i){return new $i(t,e,i)}next(t){this.isStopped?hp(mw(t),this):this._next(t)}error(t){this.isStopped?hp(dw(t),this):(this.isStopped=!0,this._error(t))}complete(){this.isStopped?hp(cw,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(t){this.destination.next(t)}_error(t){try{this.destination.error(t)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},ZN=Function.prototype.bind;function up(n,t){return ZN.call(n,t)}var pp=class{constructor(t){this.partialObserver=t}next(t){let{partialObserver:e}=this;if(e.next)try{e.next(t)}catch(i){Xc(i)}}error(t){let{partialObserver:e}=this;if(e.error)try{e.error(t)}catch(i){Xc(i)}else Xc(t)}complete(){let{partialObserver:t}=this;if(t.complete)try{t.complete()}catch(e){Xc(e)}}},$i=class extends ia{constructor(t,e,i){super();let r;if(ge(t)||!t)r={next:t??void 0,error:e??void 0,complete:i??void 0};else{let a;this&&Jn.useDeprecatedNextContext?(a=Object.create(t),a.unsubscribe=()=>this.unsubscribe(),r={next:t.next&&up(t.next,a),error:t.error&&up(t.error,a),complete:t.complete&&up(t.complete,a)}):r=t}this.destination=new pp(r)}};function Xc(n){Jn.useDeprecatedSynchronousErrorHandling?uw(n):Zc(n)}function XN(n){throw n}function hp(n,t){let{onStoppedNotification:e}=Jn;e&&no.setTimeout(()=>e(n,t))}var JN={closed:!0,next:Ms,error:XN,complete:Ms};var ro=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Mn(n){return n}function Jc(...n){return fp(n)}function fp(n){return n.length===0?Mn:n.length===1?n[0]:function(e){return n.reduce((i,r)=>r(i),e)}}var ie=class n{constructor(t){t&&(this._subscribe=t)}lift(t){let e=new n;return e.source=this,e.operator=t,e}subscribe(t,e,i){let r=tT(t)?t:new $i(t,e,i);return io(()=>{let{operator:a,source:o}=this;r.add(a?a.call(r,o):o?this._subscribe(r):this._trySubscribe(r))}),r}_trySubscribe(t){try{return this._subscribe(t)}catch(e){t.error(e)}}forEach(t,e){return e=hw(e),new e((i,r)=>{let a=new $i({next:o=>{try{t(o)}catch(s){r(s),a.unsubscribe()}},error:r,complete:i});this.subscribe(a)})}_subscribe(t){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(t)}[ro](){return this}pipe(...t){return fp(t)(this)}toPromise(t){return t=hw(t),new t((e,i)=>{let r;this.subscribe(a=>r=a,a=>i(a),()=>e(r))})}};ie.create=n=>new ie(n);function hw(n){var t;return(t=n??Jn.Promise)!==null&&t!==void 0?t:Promise}function eT(n){return n&&ge(n.next)&&ge(n.error)&&ge(n.complete)}function tT(n){return n&&n instanceof ia||eT(n)&&Qc(n)}function nT(n){return ge(n?.lift)}function _e(n){return t=>{if(nT(t))return t.lift(function(e){try{return n(e,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function we(n,t,e,i,r){return new gp(n,t,e,i,r)}var gp=class extends ia{constructor(t,e,i,r,a,o){super(t),this.onFinalize=a,this.shouldUnsubscribe=o,this._next=e?function(s){try{e(s)}catch(l){t.error(l)}}:super._next,this._error=r?function(s){try{r(s)}catch(l){t.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(s){t.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var t;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((t=this.onFinalize)===null||t===void 0||t.call(this))}}};var ao={schedule(n){let t=requestAnimationFrame,e=cancelAnimationFrame,{delegate:i}=ao;i&&(t=i.requestAnimationFrame,e=i.cancelAnimationFrame);let r=t(a=>{e=void 0,n(a)});return new pe(()=>e?.(r))},requestAnimationFrame(...n){let{delegate:t}=ao;return(t?.requestAnimationFrame||requestAnimationFrame)(...n)},cancelAnimationFrame(...n){let{delegate:t}=ao;return(t?.cancelAnimationFrame||cancelAnimationFrame)(...n)},delegate:void 0};var pw=to(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var S=class extends ie{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let e=new ed(this,this);return e.operator=t,e}_throwIfClosed(){if(this.closed)throw new pw}next(t){io(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(t)}})}error(t){io(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:e}=this;for(;e.length;)e.shift().error(t)}})}complete(){io(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:e,isStopped:i,observers:r}=this;return e||i?dp:(this.currentObservers=null,r.push(t),new pe(()=>{this.currentObservers=null,ta(r,t)}))}_checkFinalizedStatuses(t){let{hasError:e,thrownError:i,isStopped:r}=this;e?t.error(i):r&&t.complete()}asObservable(){let t=new ie;return t.source=this,t}};S.create=(n,t)=>new ed(n,t);var ed=class extends S{constructor(t,e){super(),this.destination=t,this.source=e}next(t){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,t)}error(t){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,t)}complete(){var t,e;(e=(t=this.destination)===null||t===void 0?void 0:t.complete)===null||e===void 0||e.call(t)}_subscribe(t){var e,i;return(i=(e=this.source)===null||e===void 0?void 0:e.subscribe(t))!==null&&i!==void 0?i:dp}};var Ct=class extends S{constructor(t){super(),this._value=t}get value(){return this.getValue()}_subscribe(t){let e=super._subscribe(t);return!e.closed&&t.next(this._value),e}getValue(){let{hasError:t,thrownError:e,_value:i}=this;if(t)throw e;return this._throwIfClosed(),i}next(t){super.next(this._value=t)}};var Ns={now(){return(Ns.delegate||Date).now()},delegate:void 0};var Si=class extends S{constructor(t=1/0,e=1/0,i=Ns){super(),this._bufferSize=t,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,t),this._windowTime=Math.max(1,e)}next(t){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:a,_windowTime:o}=this;e||(i.push(t),!r&&i.push(a.now()+o)),this._trimBuffer(),super.next(t)}_subscribe(t){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(t),{_infiniteTimeWindow:i,_buffer:r}=this,a=r.slice();for(let o=0;o<a.length&&!t.closed;o+=i?1:2)t.next(a[o]);return this._checkFinalizedStatuses(t),e}_trimBuffer(){let{_bufferSize:t,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,a=(r?1:2)*t;if(t<1/0&&a<i.length&&i.splice(0,i.length-a),!r){let o=e.now(),s=0;for(let l=1;l<i.length&&i[l]<=o;l+=2)s=l;s&&i.splice(0,s+1)}}};var td=class extends pe{constructor(t,e){super()}schedule(t,e=0){return this}};var Ts={setInterval(n,t,...e){let{delegate:i}=Ts;return i?.setInterval?i.setInterval(n,t,...e):setInterval(n,t,...e)},clearInterval(n){let{delegate:t}=Ts;return(t?.clearInterval||clearInterval)(n)},delegate:void 0};var oo=class extends td{constructor(t,e){super(t,e),this.scheduler=t,this.work=e,this.pending=!1}schedule(t,e=0){var i;if(this.closed)return this;this.state=t;let r=this.id,a=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(a,r,e)),this.pending=!0,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(a,this.id,e),this}requestAsyncId(t,e,i=0){return Ts.setInterval(t.flush.bind(t,this),i)}recycleAsyncId(t,e,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return e;e!=null&&Ts.clearInterval(e)}execute(t,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(t,e);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(t,e){let i=!1,r;try{this.work(t)}catch(a){i=!0,r=a||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:t,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=!1,ta(i,this),t!=null&&(this.id=this.recycleAsyncId(e,t,null)),this.delay=null,super.unsubscribe()}}};var so=class n{constructor(t,e=n.now){this.schedulerActionCtor=t,this.now=e}schedule(t,e=0,i){return new this.schedulerActionCtor(this,t).schedule(i,e)}};so.now=Ns.now;var lo=class extends so{constructor(t,e=so.now){super(t,e),this.actions=[],this._active=!1}flush(t){let{actions:e}=this;if(this._active){e.push(t);return}let i;this._active=!0;do if(i=t.execute(t.state,t.delay))break;while(t=e.shift());if(this._active=!1,i){for(;t=e.shift();)t.unsubscribe();throw i}}};var ra=new lo(oo),fw=ra;var nd=class extends oo{constructor(t,e){super(t,e),this.scheduler=t,this.work=e}requestAsyncId(t,e,i=0){return i!==null&&i>0?super.requestAsyncId(t,e,i):(t.actions.push(this),t._scheduled||(t._scheduled=ao.requestAnimationFrame(()=>t.flush(void 0))))}recycleAsyncId(t,e,i=0){var r;if(i!=null?i>0:this.delay>0)return super.recycleAsyncId(t,e,i);let{actions:a}=t;e!=null&&e===t._scheduled&&((r=a[a.length-1])===null||r===void 0?void 0:r.id)!==e&&(ao.cancelAnimationFrame(e),t._scheduled=void 0)}};var id=class extends lo{flush(t){this._active=!0;let e;t?e=t.id:(e=this._scheduled,this._scheduled=void 0);let{actions:i}=this,r;t=t||i.shift();do if(r=t.execute(t.state,t.delay))break;while((t=i[0])&&t.id===e&&i.shift());if(this._active=!1,r){for(;(t=i[0])&&t.id===e&&i.shift();)t.unsubscribe();throw r}}};var rd=new id(nd);var Tt=new ie(n=>n.complete());function ad(n){return n&&ge(n.schedule)}function bp(n){return n[n.length-1]}function od(n){return ge(bp(n))?n.pop():void 0}function Ci(n){return ad(bp(n))?n.pop():void 0}function gw(n,t){return typeof bp(n)=="number"?n.pop():t}function vw(n,t,e,i){function r(a){return a instanceof e?a:new e(function(o){o(a)})}return new(e||(e=Promise))(function(a,o){function s(d){try{c(i.next(d))}catch(m){o(m)}}function l(d){try{c(i.throw(d))}catch(m){o(m)}}function c(d){d.done?a(d.value):r(d.value).then(s,l)}c((i=i.apply(n,t||[])).next())})}function bw(n){var t=typeof Symbol=="function"&&Symbol.iterator,e=t&&n[t],i=0;if(e)return e.call(n);if(n&&typeof n.length=="number")return{next:function(){return n&&i>=n.length&&(n=void 0),{value:n&&n[i++],done:!n}}};throw new TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function aa(n){return this instanceof aa?(this.v=n,this):new aa(n)}function _w(n,t,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(n,t||[]),r,a=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",o),r[Symbol.asyncIterator]=function(){return this},r;function o(h){return function(f){return Promise.resolve(f).then(h,m)}}function s(h,f){i[h]&&(r[h]=function(b){return new Promise(function(w,N){a.push([h,b,w,N])>1||l(h,b)})},f&&(r[h]=f(r[h])))}function l(h,f){try{c(i[h](f))}catch(b){p(a[0][3],b)}}function c(h){h.value instanceof aa?Promise.resolve(h.value.v).then(d,m):p(a[0][2],h)}function d(h){l("next",h)}function m(h){l("throw",h)}function p(h,f){h(f),a.shift(),a.length&&l(a[0][0],a[0][1])}}function yw(n){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var t=n[Symbol.asyncIterator],e;return t?t.call(n):(n=typeof bw=="function"?bw(n):n[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(a){e[a]=n[a]&&function(o){return new Promise(function(s,l){o=n[a](o),r(s,l,o.done,o.value)})}}function r(a,o,s,l){Promise.resolve(l).then(function(c){a({value:c,done:s})},o)}}var sd=(n=>n&&typeof n.length=="number"&&typeof n!="function");function ld(n){return ge(n?.then)}function cd(n){return ge(n[ro])}function dd(n){return Symbol.asyncIterator&&ge(n?.[Symbol.asyncIterator])}function md(n){return new TypeError(`You provided ${n!==null&&typeof n=="object"?"an invalid object":`'${n}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function iT(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var ud=iT();function hd(n){return ge(n?.[ud])}function pd(n){return _w(this,arguments,function*(){let e=n.getReader();try{for(;;){let{value:i,done:r}=yield aa(e.read());if(r)return yield aa(void 0);yield yield aa(i)}}finally{e.releaseLock()}})}function fd(n){return ge(n?.getReader)}function We(n){if(n instanceof ie)return n;if(n!=null){if(cd(n))return rT(n);if(sd(n))return aT(n);if(ld(n))return oT(n);if(dd(n))return ww(n);if(hd(n))return sT(n);if(fd(n))return lT(n)}throw md(n)}function rT(n){return new ie(t=>{let e=n[ro]();if(ge(e.subscribe))return e.subscribe(t);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function aT(n){return new ie(t=>{for(let e=0;e<n.length&&!t.closed;e++)t.next(n[e]);t.complete()})}function oT(n){return new ie(t=>{n.then(e=>{t.closed||(t.next(e),t.complete())},e=>t.error(e)).then(null,Zc)})}function sT(n){return new ie(t=>{for(let e of n)if(t.next(e),t.closed)return;t.complete()})}function ww(n){return new ie(t=>{cT(n,t).catch(e=>t.error(e))})}function lT(n){return ww(pd(n))}function cT(n,t){var e,i,r,a;return vw(this,void 0,void 0,function*(){try{for(e=yw(n);i=yield e.next(),!i.done;){let o=i.value;if(t.next(o),t.closed)return}}catch(o){r={error:o}}finally{try{i&&!i.done&&(a=e.return)&&(yield a.call(e))}finally{if(r)throw r.error}}t.complete()})}function bn(n,t,e,i=0,r=!1){let a=t.schedule(function(){e(),r?n.add(this.schedule(null,i)):this.unsubscribe()},i);if(n.add(a),!r)return a}function gd(n,t=0){return _e((e,i)=>{e.subscribe(we(i,r=>bn(i,n,()=>i.next(r),t),()=>bn(i,n,()=>i.complete(),t),r=>bn(i,n,()=>i.error(r),t)))})}function bd(n,t=0){return _e((e,i)=>{i.add(n.schedule(()=>e.subscribe(i),t))})}function xw(n,t){return We(n).pipe(bd(t),gd(t))}function Sw(n,t){return We(n).pipe(bd(t),gd(t))}function Cw(n,t){return new ie(e=>{let i=0;return t.schedule(function(){i===n.length?e.complete():(e.next(n[i++]),e.closed||this.schedule())})})}function kw(n,t){return new ie(e=>{let i;return bn(e,t,()=>{i=n[ud](),bn(e,t,()=>{let r,a;try{({value:r,done:a}=i.next())}catch(o){e.error(o);return}a?e.complete():e.next(r)},0,!0)}),()=>ge(i?.return)&&i.return()})}function vd(n,t){if(!n)throw new Error("Iterable cannot be null");return new ie(e=>{bn(e,t,()=>{let i=n[Symbol.asyncIterator]();bn(e,t,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value)})},0,!0)})})}function Dw(n,t){return vd(pd(n),t)}function Ew(n,t){if(n!=null){if(cd(n))return xw(n,t);if(sd(n))return Cw(n,t);if(ld(n))return Sw(n,t);if(dd(n))return vd(n,t);if(hd(n))return kw(n,t);if(fd(n))return Dw(n,t)}throw md(n)}function qe(n,t){return t?Ew(n,t):We(n)}function Y(...n){let t=Ci(n);return qe(n,t)}function As(n,t){let e=ge(n)?n:()=>n,i=r=>r.error(e());return new ie(t?r=>t.schedule(i,0,r):i)}function _d(n){return!!n&&(n instanceof ie||ge(n.lift)&&ge(n.subscribe))}var oa=to(n=>function(){n(this),this.name="EmptyError",this.message="no elements in sequence"});function Iw(n){return n instanceof Date&&!isNaN(n)}function se(n,t){return _e((e,i)=>{let r=0;e.subscribe(we(i,a=>{i.next(n.call(t,a,r++))}))})}var{isArray:dT}=Array;function mT(n,t){return dT(t)?n(...t):n(t)}function yd(n){return se(t=>mT(n,t))}var{isArray:uT}=Array,{getPrototypeOf:hT,prototype:pT,keys:fT}=Object;function wd(n){if(n.length===1){let t=n[0];if(uT(t))return{args:t,keys:null};if(gT(t)){let e=fT(t);return{args:e.map(i=>t[i]),keys:e}}}return{args:n,keys:null}}function gT(n){return n&&typeof n=="object"&&hT(n)===pT}function xd(n,t){return n.reduce((e,i,r)=>(e[i]=t[r],e),{})}function sa(...n){let t=Ci(n),e=od(n),{args:i,keys:r}=wd(n);if(i.length===0)return qe([],t);let a=new ie(bT(i,t,r?o=>xd(r,o):Mn));return e?a.pipe(yd(e)):a}function bT(n,t,e=Mn){return i=>{Mw(t,()=>{let{length:r}=n,a=new Array(r),o=r,s=r;for(let l=0;l<r;l++)Mw(t,()=>{let c=qe(n[l],t),d=!1;c.subscribe(we(i,m=>{a[l]=m,d||(d=!0,s--),s||i.next(e(a.slice()))},()=>{--o||i.complete()}))},i)},i)}}function Mw(n,t,e){n?bn(e,n,t):t()}function Nw(n,t,e,i,r,a,o,s){let l=[],c=0,d=0,m=!1,p=()=>{m&&!l.length&&!c&&t.complete()},h=b=>c<i?f(b):l.push(b),f=b=>{a&&t.next(b),c++;let w=!1;We(e(b,d++)).subscribe(we(t,N=>{r?.(N),a?h(N):t.next(N)},()=>{w=!0},void 0,()=>{if(w)try{for(c--;l.length&&c<i;){let N=l.shift();o?bn(t,o,()=>f(N)):f(N)}p()}catch(N){t.error(N)}}))};return n.subscribe(we(t,h,()=>{m=!0,p()})),()=>{s?.()}}function Wt(n,t,e=1/0){return ge(t)?Wt((i,r)=>se((a,o)=>t(i,a,r,o))(We(n(i,r))),e):(typeof t=="number"&&(e=t),_e((i,r)=>Nw(i,r,n,e)))}function kr(n=1/0){return Wt(Mn,n)}function Tw(){return kr(1)}function Dr(...n){return Tw()(qe(n,Ci(n)))}function ei(n){return new ie(t=>{We(n()).subscribe(t)})}function Rs(...n){let t=od(n),{args:e,keys:i}=wd(n),r=new ie(a=>{let{length:o}=e;if(!o){a.complete();return}let s=new Array(o),l=o,c=o;for(let d=0;d<o;d++){let m=!1;We(e[d]).subscribe(we(a,p=>{m||(m=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!m)&&(c||a.next(i?xd(i,s):s),a.complete())}))}});return t?r.pipe(yd(t)):r}function Sd(n=0,t,e=fw){let i=-1;return t!=null&&(ad(t)?e=t:i=t),new ie(r=>{let a=Iw(n)?+n-e.now():n;a<0&&(a=0);let o=0;return e.schedule(function(){r.closed||(r.next(o++),0<=i?this.schedule(void 0,i):r.complete())},a)})}function vp(n=0,t=ra){return n<0&&(n=0),Sd(n,n,t)}function en(...n){let t=Ci(n),e=gw(n,1/0),i=n;return i.length?i.length===1?We(i[0]):kr(e)(qe(i,t)):Tt}function Ie(n,t){return _e((e,i)=>{let r=0;e.subscribe(we(i,a=>n.call(t,a,r++)&&i.next(a)))})}function Aw(n){return _e((t,e)=>{let i=!1,r=null,a=null,o=!1,s=()=>{if(a?.unsubscribe(),a=null,i){i=!1;let c=r;r=null,e.next(c)}o&&e.complete()},l=()=>{a=null,o&&e.complete()};t.subscribe(we(e,c=>{i=!0,r=c,a||We(n(c)).subscribe(a=we(e,s,l))},()=>{o=!0,(!i||!a||a.closed)&&e.complete()}))})}function Cd(n,t=ra){return Aw(()=>Sd(n,t))}function Gi(n){return _e((t,e)=>{let i=null,r=!1,a;i=t.subscribe(we(e,void 0,void 0,o=>{a=We(n(o,Gi(n)(t))),i?(i.unsubscribe(),i=null,a.subscribe(e)):r=!0})),r&&(i.unsubscribe(),i=null,a.subscribe(e))})}function Er(n,t){return ge(t)?Wt(n,t,1):Wt(n,1)}function la(n,t=ra){return _e((e,i)=>{let r=null,a=null,o=null,s=()=>{if(r){r.unsubscribe(),r=null;let c=a;a=null,i.next(c)}};function l(){let c=o+n,d=t.now();if(d<c){r=this.schedule(void 0,c-d),i.add(r);return}s()}e.subscribe(we(i,c=>{a=c,o=t.now(),r||(r=t.schedule(l,n),i.add(r))},()=>{s(),i.complete()},void 0,()=>{a=r=null}))})}function Rw(n){return _e((t,e)=>{let i=!1;t.subscribe(we(e,r=>{i=!0,e.next(r)},()=>{i||e.next(n),e.complete()}))})}function vt(n){return n<=0?()=>Tt:_e((t,e)=>{let i=0;t.subscribe(we(e,r=>{++i<=n&&(e.next(r),n<=i&&e.complete())}))})}function kd(n,t=Mn){return n=n??vT,_e((e,i)=>{let r,a=!0;e.subscribe(we(i,o=>{let s=t(o);(a||!n(r,s))&&(a=!1,r=s,i.next(o))}))})}function vT(n,t){return n===t}function Ow(n=_T){return _e((t,e)=>{let i=!1;t.subscribe(we(e,r=>{i=!0,e.next(r)},()=>i?e.complete():e.error(n())))})}function _T(){return new oa}function ca(n){return _e((t,e)=>{try{t.subscribe(e)}finally{e.add(n)}})}function Wi(n,t){let e=arguments.length>=2;return i=>i.pipe(n?Ie((r,a)=>n(r,a,i)):Mn,vt(1),e?Rw(t):Ow(()=>new oa))}function Dd(n){return n<=0?()=>Tt:_e((t,e)=>{let i=[];t.subscribe(we(e,r=>{i.push(r),n<i.length&&i.shift()},()=>{for(let r of i)e.next(r);e.complete()},void 0,()=>{i=null}))})}function _p(){return _e((n,t)=>{let e,i=!1;n.subscribe(we(t,r=>{let a=e;e=r,i&&t.next([a,r]),i=!0}))})}function Os(n={}){let{connector:t=()=>new S,resetOnError:e=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=n;return a=>{let o,s,l,c=0,d=!1,m=!1,p=()=>{s?.unsubscribe(),s=void 0},h=()=>{p(),o=l=void 0,d=m=!1},f=()=>{let b=o;h(),b?.unsubscribe()};return _e((b,w)=>{c++,!m&&!d&&p();let N=l=l??t();w.add(()=>{c--,c===0&&!m&&!d&&(s=yp(f,r))}),N.subscribe(w),!o&&c>0&&(o=new $i({next:k=>N.next(k),error:k=>{m=!0,p(),s=yp(h,e,k),N.error(k)},complete:()=>{d=!0,p(),s=yp(h,i),N.complete()}}),We(b).subscribe(o))})(a)}}function yp(n,t,...e){if(t===!0){n();return}if(t===!1)return;let i=new $i({next:()=>{i.unsubscribe(),n()}});return We(t(...e)).subscribe(i)}function wp(n,t,e){let i,r=!1;return n&&typeof n=="object"?{bufferSize:i=1/0,windowTime:t=1/0,refCount:r=!1,scheduler:e}=n:i=n??1/0,Os({connector:()=>new Si(i,t,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function Ps(n){return Ie((t,e)=>n<=e)}function kt(...n){let t=Ci(n);return _e((e,i)=>{(t?Dr(n,e,t):Dr(n,e)).subscribe(i)})}function ot(n,t){return _e((e,i)=>{let r=null,a=0,o=!1,s=()=>o&&!r&&i.complete();e.subscribe(we(i,l=>{r?.unsubscribe();let c=0,d=a++;We(n(l,d)).subscribe(r=we(i,m=>i.next(t?t(l,m,d,c++):m),()=>{r=null,s()}))},()=>{o=!0,s()}))})}function De(n){return _e((t,e)=>{We(n).subscribe(we(e,()=>e.complete(),Ms)),!e.closed&&t.subscribe(e)})}function xp(n,t=!1){return _e((e,i)=>{let r=0;e.subscribe(we(i,a=>{let o=n(a,r++);(o||t)&&i.next(a),!o&&i.complete()}))})}function At(n,t,e){let i=ge(n)||t||e?{next:n,error:t,complete:e}:n;return i?_e((r,a)=>{var o;(o=i.subscribe)===null||o===void 0||o.call(i);let s=!0;r.subscribe(we(a,l=>{var c;(c=i.next)===null||c===void 0||c.call(i,l),a.next(l)},()=>{var l;s=!1,(l=i.complete)===null||l===void 0||l.call(i),a.complete()},l=>{var c;s=!1,(c=i.error)===null||c===void 0||c.call(i,l),a.error(l)},()=>{var l,c;s&&((l=i.unsubscribe)===null||l===void 0||l.call(i)),(c=i.finalize)===null||c===void 0||c.call(i)}))}):Mn}var Fp="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",y=class extends Error{code;constructor(t,e){super(ni(t,e)),this.code=t}};function yT(n){return`NG0${Math.abs(n)}`}function ni(n,t){return`${yT(n)}${t?": "+t:""}`}function ze(n){for(let t in n)if(n[t]===ze)return t;throw Error("")}function Vw(n,t){for(let e in t)Object.hasOwn(t,e)&&!Object.hasOwn(n,e)&&(n[e]=t[e])}function zs(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(zs).join(", ")}]`;if(n==null)return""+n;let t=n.overriddenName||n.name;if(t)return`${t}`;let e=n.toString();if(e==null)return""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function Rd(n,t){return n?t?`${n} ${t}`:n:t||""}var wT=ze({__forward_ref__:ze});function Kt(n){return n.__forward_ref__=Kt,n}function qt(n){return Lp(n)?n():n}function Lp(n){return typeof n=="function"&&Object.hasOwn(n,wT)&&n.__forward_ref__===Kt}function X(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function E(n){return{providers:n.providers||[],imports:n.imports||[]}}function js(n){return xT(n,Od)}function Bp(n){return js(n)!==null}function xT(n,t){return Object.hasOwn(n,t)&&n[t]||null}function ST(n){let t=n?.[Od]??null;return t||null}function Cp(n){return n&&Object.hasOwn(n,Id)?n[Id]:null}var Od=ze({\u0275prov:ze}),Id=ze({\u0275inj:ze}),g=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(t,e){this._desc=t,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=X({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Vp(n){return n&&!!n.\u0275providers}var Hs=ze({\u0275cmp:ze}),Us=ze({\u0275dir:ze}),zp=ze({\u0275pipe:ze}),jp=ze({\u0275mod:ze}),Ls=ze({\u0275fac:ze}),pa=ze({__NG_ELEMENT_ID__:ze}),Pw=ze({__NG_ENV_ID__:ze});function zw(n){return Fd(n,"@NgModule"),n[jp]||null}function Qi(n){return Fd(n,"@Component"),n[Hs]||null}function Pd(n){return Fd(n,"@Directive"),n[Us]||null}function jw(n){return Fd(n,"@Pipe"),n[zp]||null}function Fd(n,t){if(n==null)throw new y(-919,!1)}function Zi(n){return typeof n=="string"?n:n==null?"":String(n)}var Hw=ze({ngErrorCode:ze}),CT=ze({ngErrorMessage:ze}),kT=ze({ngTokenPath:ze});function Hp(n,t){return Uw("",-200,t)}function Ld(n,t){throw new y(-201,!1)}function Uw(n,t,e){let i=new y(t,n);return i[Hw]=t,i[CT]=n,e&&(i[kT]=e),i}function DT(n){return n[Hw]}var kp;function $w(){return kp}function cn(n){let t=kp;return kp=n,t}function Up(n,t,e){let i=js(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(t!==void 0)return t;Ld(n,"")}var Yt=globalThis;var ET={},da=ET,IT="__NG_DI_FLAG__",Dp=class{injector;constructor(t){this.injector=t}retrieve(t,e){let i=ma(e)||0;try{return this.injector.get(t,i&8?null:da,i)}catch(r){if(eo(r))return r;throw r}}};function MT(n,t=0){let e=Kc();if(e===void 0)throw new y(-203,!1);if(e===null)return Up(n,void 0,t);{let i=NT(t),r=e.retrieve(n,i);if(eo(r)){if(i.optional)return null;throw r}return r}}function F(n,t=0){return($w()||MT)(qt(n),t)}function u(n,t){return F(n,ma(t))}function ma(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function NT(n){return{optional:!!(n&8),host:!!(n&1),self:!!(n&2),skipSelf:!!(n&4)}}function Ep(n){let t=[];for(let e=0;e<n.length;e++){let i=qt(n[e]);if(Array.isArray(i)){if(i.length===0)throw new y(900,!1);let r,a=0;for(let o=0;o<i.length;o++){let s=i[o],l=TT(s);typeof l=="number"?l===-1?r=s.token:a|=l:r=s}t.push(F(r,a))}else t.push(F(i))}return t}function TT(n){return n[IT]}function Ir(n,t){let e=Object.hasOwn(n,Ls);return e?n[Ls]:null}function Gw(n,t,e){if(n.length!==t.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],a=t[i];if(e&&(r=e(r),a=e(a)),a!==r)return!1}return!0}function Ww(n){return n.flat(Number.POSITIVE_INFINITY)}function Bd(n,t){n.forEach(e=>Array.isArray(e)?Bd(e,t):t(e))}function $p(n,t,e){t>=n.length?n.push(e):n.splice(t,0,e)}function $s(n,t){return t>=n.length-1?n.pop():n.splice(t,1)[0]}function qw(n,t){let e=[];for(let i=0;i<n;i++)e.push(t);return e}function Kw(n,t,e,i){let r=n.length;if(r==t)n.push(e,i);else if(r===1)n.push(i,n[0]),n[0]=e;else{for(r--,n.push(n[r-1],n[r]);r>t;){let a=r-2;n[r]=n[a],r--}n[t]=e,n[t+1]=i}}function Vd(n,t,e){let i=uo(n,t);return i>=0?n[i|1]=e:(i=~i,Kw(n,i,t,e)),i}function zd(n,t){let e=uo(n,t);if(e>=0)return n[e|1]}function uo(n,t){return AT(n,t,1)}function AT(n,t,e){let i=0,r=n.length>>e;for(;r!==i;){let a=i+(r-i>>1),o=n[a<<e];if(t===o)return a<<e;o>t?r=a:i=a+1}return~(r<<e)}var Mr={},tn=[],Nr=new g(""),Gp=new g("",-1),Wp=new g(""),mo=class{get(t,e=da){if(e===da){let r=Uw("",-201);throw r.name="\u0275NotFound",r}return e}};function ki(n){return{\u0275providers:n}}function Yw(...n){return{\u0275providers:qp(!0,n),\u0275fromNgModule:!0}}function qp(n,...t){let e=[],i=new Set,r,a=o=>{e.push(o)};return Bd(t,o=>{let s=o;Md(s,a,[],i)&&(r||=[],r.push(s))}),r!==void 0&&Qw(r,a),e}function Qw(n,t){for(let e=0;e<n.length;e++){let{ngModule:i,providers:r}=n[e];Kp(r,a=>{t(a,i)})}}function Md(n,t,e,i){if(n=qt(n),!n)return!1;let r=null,a=Cp(n),o=!a&&Qi(n);if(!a&&!o){let l=n.ngModule;if(a=Cp(l),a)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let s=i.has(r);if(o){if(s)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)Md(c,t,e,i)}}else if(a){if(a.imports!=null&&!s){i.add(r);let c;Bd(a.imports,d=>{Md(d,t,e,i)&&(c||=[],c.push(d))}),c!==void 0&&Qw(c,t)}if(!s){let c=Ir(r)||(()=>new r);t({provide:r,useFactory:c,deps:tn},r),t({provide:Wp,useValue:r,multi:!0},r),t({provide:Nr,useValue:()=>F(r),multi:!0},r)}let l=a.providers;if(l!=null&&!s){let c=n;Kp(l,d=>{t(d,c)})}}else return!1;return r!==n&&n.providers!==void 0}function Kp(n,t){for(let e of n)Vp(e)&&(e=e.\u0275providers),Array.isArray(e)?Kp(e,t):t(e)}var RT=ze({provide:String,useValue:ze});function Zw(n){return n!==null&&typeof n=="object"&&RT in n}function OT(n){return!!(n&&n.useExisting)}function PT(n){return!!(n&&n.useFactory)}function ua(n){return typeof n=="function"}function Xw(n){return!!n.useClass}var Gs=new g(""),Ed={},Fw={},Sp;function ho(){return Sp===void 0&&(Sp=new mo),Sp}var Ke=class{},ha=class extends Ke{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(t,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,Mp(t,o=>this.processProvider(o)),this.records.set(Gp,co(void 0,this)),r.has("environment")&&this.records.set(Ke,co(void 0,this));let a=this.records.get(Gs);a!=null&&typeof a.value=="string"&&this.scopes.add(a.value),this.injectorDefTypes=new Set(this.get(Wp,tn,{self:!0}))}retrieve(t,e){let i=ma(e)||0;try{return this.get(t,da,i)}catch(r){if(eo(r))return r;throw r}}destroy(){Fs(this),this._destroyed=!0;let t=Z(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Z(t)}}onDestroy(t){return Fs(this),this._onDestroyHooks.push(t),()=>this.removeOnDestroy(t)}runInContext(t){Fs(this);let e=xi(this),i=cn(void 0),r;try{return t()}finally{xi(e),cn(i)}}get(t,e=da,i){if(Fs(this),Object.hasOwn(t,Pw))return t[Pw](this);let r=ma(i),a,o=xi(this),s=cn(void 0);try{if(!(r&4)){let c=this.records.get(t);if(c===void 0){let d=zT(t)&&js(t);d&&this.injectableDefInScope(d)?c=co(Ip(t),Ed):c=null,this.records.set(t,c)}if(c!=null)return this.hydrate(t,c,r)}let l=r&2?ho():this.parent;return e=r&8&&e===da?null:e,l.get(t,e)}catch(l){let c=DT(l);throw c===-200||c===-201?new y(c,null):l}finally{cn(s),xi(o)}}resolveInjectorInitializers(){let t=Z(null),e=xi(this),i=cn(void 0),r;try{let a=this.get(Nr,tn,{self:!0});for(let o of a)o()}finally{xi(e),cn(i),Z(t)}}toString(){return"R3Injector[...]"}processProvider(t){t=qt(t);let e=ua(t)?t:qt(t&&t.provide),i=LT(t);if(!ua(t)&&t.multi===!0){let r=this.records.get(e);r||(r=co(void 0,Ed,!0),r.factory=()=>Ep(r.multi),this.records.set(e,r)),e=t,r.multi.push(t)}this.records.set(e,i)}hydrate(t,e,i){let r=Z(null);try{if(e.value===Fw)throw Hp("");return e.value===Ed&&(e.value=Fw,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&VT(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{Z(r)}}injectableDefInScope(t){if(!t.providedIn)return!1;let e=qt(t.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(t){let e=this._onDestroyHooks.indexOf(t);e!==-1&&this._onDestroyHooks.splice(e,1)}};function Ip(n){let t=js(n),e=t!==null?t.factory:Ir(n);if(e!==null)return e;if(n instanceof g)throw new y(-204,!1);if(n instanceof Function)return FT(n);throw new y(-204,!1)}function FT(n){if(n.length>0)throw new y(-204,!1);let e=ST(n);return e!==null?()=>e.factory(n):()=>new n}function LT(n){if(Zw(n))return co(void 0,n.useValue);{let t=Yp(n);return co(t,Ed)}}function Yp(n,t,e){let i;if(ua(n)){let r=qt(n);return Ir(r)||Ip(r)}else if(Zw(n))i=()=>qt(n.useValue);else if(PT(n))i=()=>n.useFactory(...Ep(n.deps||[]));else if(OT(n))i=(r,a)=>F(qt(n.useExisting),a!==void 0&&a&8?8:void 0);else{let r=qt(n&&(n.useClass||n.provide));if(BT(n))i=()=>new r(...Ep(n.deps));else return Ir(r)||Ip(r)}return i}function Fs(n){if(n.destroyed)throw new y(-205,!1)}function co(n,t,e=!1){return{factory:n,value:t,multi:e?[]:void 0}}function BT(n){return!!n.deps}function VT(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function zT(n){return typeof n=="function"||typeof n=="object"&&n.ngMetadataName==="InjectionToken"}function Mp(n,t){for(let e of n)Array.isArray(e)?Mp(e,t):e&&Vp(e)?Mp(e.\u0275providers,t):t(e)}function Dt(n,t){let e;n instanceof ha?(Fs(n),e=n):e=new Dp(n);let i,r=xi(e),a=cn(void 0);try{return t()}finally{xi(r),cn(a)}}function Qp(){return $w()!==void 0||Kc()!=null}var ii=0,ae=1,ue=2,_t=3,Vn=4,zt=5,Tr=6,po=7,ht=8,Di=9,ri=10,et=11,fo=12,Zp=13,Ar=14,Qt=15,Rr=16,fa=17,Ei=18,Ws=19,Xp=20,qi=21,jd=22,Ki=23,Nn=24,ga=25,Jw=26,go=27,it=28,ex=1,Jp=6,ba=7,qs=8,va=9,pt=10;function Xi(n){return Array.isArray(n)&&typeof n[ex]=="object"}function zn(n){return Array.isArray(n)&&n[ex]===!0}function ef(n){return(n.flags&4)!==0}function Ii(n){return n.componentOffset>-1}function Ks(n){return(n.flags&1)===1}function Ji(n){return!!n.template}function bo(n){return(n[ue]&512)!==0}function _a(n){return(n[ue]&256)===256}var Rt=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(Rt||{});var tf="svg",tx="math";function Zt(n){for(;Array.isArray(n);)n=n[ii];return n}function nf(n,t){return Zt(t[n])}function jn(n,t){return Zt(t[n.index])}function Hd(n,t){return n.data[t]}function Ud(n,t){return n[t]}function rf(n,t,e,i){e>=n.data.length&&(n.data[e]=null,n.blueprint[e]=null),t[e]=i}function Hn(n,t){let e=t[n];return Xi(e)?e:e[ii]}function nx(n){return(n[ue]&4)===4}function $d(n){return(n[ue]&128)===128}function ix(n){return zn(n[_t])}function Un(n,t){return t==null?null:n[t]}function af(n){n[fa]=0}function of(n){n[ue]&1024||(n[ue]|=1024,$d(n)&&ya(n))}function rx(n,t){for(;n>0;)t=t[Ar],n--;return t}function Ys(n){return!!(n[ue]&5120||n[Nn]?.dirty)}function Gd(n){n[ri].changeDetectionScheduler?.notify(8),n[ue]&64&&(n[ue]|=1024),Ys(n)&&ya(n)}function ya(n){n[ri].changeDetectionScheduler?.notify(0);let t=Yi(n);for(;t!==null&&!(t[ue]&4096||(t[ue]|=4096,!$d(t)));)t=Yi(t)}function Wd(n,t){if(_a(n))throw new y(911,!1);n[qi]===null&&(n[qi]=[]),n[qi].push(t)}function ax(n,t){if(n[qi]===null)return;let e=n[qi].indexOf(t);e!==-1&&n[qi].splice(e,1)}function Yi(n){let t=n[_t];return zn(t)?t[_t]:t}function sf(n){return n[po]??=[]}function lf(n){return n.cleanup??=[]}function ox(n,t,e,i){let r=sf(t);r.push(e),n.firstCreatePass&&lf(n).push(i,r.length-1)}var ye={lFrame:vx(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Np=!1;function sx(){return ye.lFrame.elementDepthCount}function lx(){ye.lFrame.elementDepthCount++}function cf(){ye.lFrame.elementDepthCount--}function df(){return ye.bindingsEnabled}function mf(){return ye.skipHydrationRootTNode!==null}function uf(n){return ye.skipHydrationRootTNode===n}function hf(){ye.skipHydrationRootTNode=null}function me(){return ye.lFrame.lView}function lt(){return ye.lFrame.tView}function Ot(n){return ye.lFrame.contextLView=n,n[ht]}function Pt(n){return ye.lFrame.contextLView=null,n}function jt(){let n=pf();for(;n!==null&&n.type===64;)n=n.parent;return n}function pf(){return ye.lFrame.currentTNode}function cx(){let n=ye.lFrame,t=n.currentTNode;return n.isParent?t:t.parent}function vo(n,t){let e=ye.lFrame;e.currentTNode=n,e.isParent=t}function ff(){return ye.lFrame.isParent}function gf(){ye.lFrame.isParent=!1}function dx(){return ye.lFrame.contextLView}function bf(){return Np}function Bs(n){let t=Np;return Np=n,t}function vf(){let n=ye.lFrame,t=n.bindingRootIndex;return t===-1&&(t=n.bindingRootIndex=n.tView.bindingStartIndex),t}function mx(){return ye.lFrame.bindingIndex}function ux(n){return ye.lFrame.bindingIndex=n}function er(){return ye.lFrame.bindingIndex++}function qd(n){let t=ye.lFrame,e=t.bindingIndex;return t.bindingIndex=t.bindingIndex+n,e}function hx(){return ye.lFrame.inI18n}function px(n,t){let e=ye.lFrame;e.bindingIndex=e.bindingRootIndex=n,Kd(t)}function fx(){return ye.lFrame.currentDirectiveIndex}function Kd(n){ye.lFrame.currentDirectiveIndex=n}function gx(n){let t=ye.lFrame.currentDirectiveIndex;return t===-1?null:n[t]}function Yd(){return ye.lFrame.currentQueryIndex}function Qs(n){ye.lFrame.currentQueryIndex=n}function jT(n){let t=n[ae];return t.type===2?t.declTNode:t.type===1?n[zt]:null}function _f(n,t,e){if(e&4){let r=t,a=n;for(;r=r.parent,r===null&&!(e&1);)if(r=jT(a),r===null||(a=a[Ar],r.type&10))break;if(r===null)return!1;t=r,n=a}let i=ye.lFrame=bx();return i.currentTNode=t,i.lView=n,!0}function Qd(n){let t=bx(),e=n[ae];ye.lFrame=t,t.currentTNode=e.firstChild,t.lView=n,t.tView=e,t.contextLView=n,t.bindingIndex=e.bindingStartIndex,t.inI18n=!1}function bx(){let n=ye.lFrame,t=n===null?null:n.child;return t===null?vx(n):t}function vx(n){let t={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=t),t}function _x(){let n=ye.lFrame;return ye.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var yf=_x;function Zd(){let n=_x();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function yx(n){return(ye.lFrame.contextLView=rx(n,ye.lFrame.contextLView))[ht]}function Mi(){return ye.lFrame.selectedIndex}function Or(n){ye.lFrame.selectedIndex=n}function Zs(){let n=ye.lFrame;return Hd(n.tView,n.selectedIndex)}function Ht(){ye.lFrame.currentNamespace=tf}function Pr(){HT()}function HT(){ye.lFrame.currentNamespace=null}function wf(){return ye.lFrame.currentNamespace}var wx=!0;function Xd(){return wx}function Jd(n){wx=n}function Tp(n,t=null,e=null,i){let r=xf(n,t,e,i);return r.resolveInjectorInitializers(),r}function xf(n,t=null,e=null,i,r=new Set){let a=[e||tn,Yw(n)],o;return new ha(a,t||ho(),o||null,r)}var z=class n{static THROW_IF_NOT_FOUND=da;static NULL=new mo;static create(t,e){if(Array.isArray(t))return Tp({name:""},e,t,"");{let i=t.name??"";return Tp({name:i},t.parent,t.providers,i)}}static \u0275prov=X({token:n,providedIn:"any",factory:()=>F(Gp)});static __NG_ELEMENT_ID__=-1},G=new g(""),st=class{static __NG_ELEMENT_ID__=UT;static __NG_ENV_ID__=t=>t},Nd=class extends st{_lView;constructor(t){super(),this._lView=t}get destroyed(){return _a(this._lView)}onDestroy(t){let e=this._lView;return Wd(e,t),()=>ax(e,t)}};function UT(){return new Nd(me())}var Sf=!1,xx=new g(""),ai=(()=>{class n{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new Ct(!1);debugTaskTracker=u(xx,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new ie(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=X({token:n,providedIn:"root",factory:()=>new n})}return n})(),Ap=class extends S{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(t=!1){super(),this.__isAsync=t,Qp()&&(this.destroyRef=u(st,{optional:!0})??void 0,this.pendingTasks=u(ai,{optional:!0})??void 0)}emit(t){let e=Z(null);try{super.next(t)}finally{Z(e)}}subscribe(t,e,i){let r=t,a=e||(()=>null),o=i;if(t&&typeof t=="object"){let l=t;r=l.next?.bind(l),a=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(a=this.wrapInTimeout(a),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let s=super.subscribe({next:r,error:a,complete:o});return t instanceof pe&&t.add(s),s}wrapInTimeout(t){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{t(e)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},Q=Ap;function Td(...n){}function Cf(n){let t,e;function i(){n=Td;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),t!==void 0&&clearTimeout(t)}catch(r){}}return t=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Sx(n){return queueMicrotask(()=>n()),()=>{n=Td}}var Cx="isAngularZone",T=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Q(!1);onMicrotaskEmpty=new Q(!1);onStable=new Q(!1);onError=new Q(!1);constructor(t){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:a=Sf}=t;if(typeof Zone>"u")throw new y(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=a,WT(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Cx)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new y(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new y(909,!1)}run(t,e,i){return this._inner.run(t,e,i)}runTask(t,e,i,r){let a=this._inner,o=a.scheduleEventTask("NgZoneEvent: "+r,t,$T,Td,Td);try{return a.runTask(o,e,i)}finally{a.cancelTask(o)}}runGuarded(t,e,i){return this._inner.runGuarded(t,e,i)}runOutsideAngular(t){return this._outer.run(t)}},$T={};function kf(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function GT(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function t(){Cf(()=>{n.callbackScheduled=!1,Rp(n),n.isCheckStableRunning=!0,kf(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{t()}):n._outer.run(()=>{t()}),Rp(n)}function WT(n){let t=()=>{GT(n)};n._inner=n._inner.fork({name:"angular",properties:{[Cx]:!0},onInvokeTask:(e,i,r,a,o,s)=>{if(qT(s))return e.invokeTask(r,a,o,s);try{return Lw(n),e.invokeTask(r,a,o,s)}finally{(n.shouldCoalesceEventChangeDetection&&a.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&t(),Bw(n)}},onInvoke:(e,i,r,a,o,s,l)=>{try{return Lw(n),e.invoke(r,a,o,s,l)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!KT(s)&&t(),Bw(n)}},onHasTask:(e,i,r,a)=>{e.hasTask(r,a),i===r&&(a.change=="microTask"?(n._hasPendingMicrotasks=a.microTask,Rp(n),kf(n)):a.change=="macroTask"&&(n.hasPendingMacrotasks=a.macroTask))},onHandleError:(e,i,r,a)=>(e.handleError(r,a),n.runOutsideAngular(()=>n.onError.emit(a)),!1)})}function Rp(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function Lw(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function Bw(n){n._nesting--,kf(n)}var Vs=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Q;onMicrotaskEmpty=new Q;onStable=new Q;onError=new Q;run(t,e,i){return t.apply(e,i)}runGuarded(t,e,i){return t.apply(e,i)}runOutsideAngular(t){return t()}runTask(t,e,i,r){return t.apply(e,i)}};function qT(n){return kx(n,"__ignore_ng_zone__")}function KT(n){return kx(n,"__scheduler_tick__")}function kx(n,t){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[t]===!0}var vn=class{_console=console;handleError(t){this._console.error("ERROR",t)}};function Dx(n){return YT(n)?n:new Op(n)}function YT(n){return n instanceof Error||typeof n=="object"&&n!==null&&typeof n.name=="string"&&typeof n.message=="string"}var Op=class extends Error{constructor(t){super(String(t),{cause:t}),this.name="ErrorBoundaryWrappedError"}},$n=new g("",{factory:()=>{let n=u(T),t=u(Ke),e=!1,i;return r=>{n.runOutsideAngular(()=>{t.destroyed&&!i?e?console.error("ERROR",r):setTimeout(()=>{throw r}):(i??=t.get(vn),i.handleError(r))})}}}),Ex={provide:Nr,useValue:()=>{let n=u(vn,{optional:!0})},multi:!0};function be(n,t){let[e,i,r]=ap(n,t?.equal),a=e,o=a[Vt];return a.set=i,a.update=r,a.asReadonly=Ix.bind(a),a}function Ix(){let n=this[Vt];if(n.readonlyFn===void 0){let t=()=>this();t[Vt]=n,n.readonlyFn=t}return n.readonlyFn}var tr=new g("",{factory:()=>QT}),QT="ng";var em=new g(""),wa=new g("",{providedIn:"platform",factory:()=>"unknown"}),Fr=new g(""),Lr=new g("",{factory:()=>u(G).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var _o=(()=>{class n{view;node;constructor(e,i){this.view=e,this.node=i}static __NG_ELEMENT_ID__=ZT}return n})();function ZT(){return new _o(me(),jt())}var ti=class{},yo=new g("",{factory:()=>!0});var tm=new g(""),nm=(()=>{class n{static \u0275prov=X({token:n,providedIn:"root",factory:()=>new Pp})}return n})(),Pp=class{dirtyEffectCount=0;queues=new Map;add(t){this.enqueue(t),this.schedule(t)}schedule(t){t.dirty&&this.dirtyEffectCount++}remove(t){let e=t.zone,i=this.queues.get(e);i.has(t)&&(i.delete(t),t.dirty&&this.dirtyEffectCount--)}enqueue(t){let e=t.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(t)||i.add(t)}flush(){for(;this.dirtyEffectCount>0;){let t=!1;for(let[e,i]of this.queues)e===null?t||=this.flushQueue(i):t||=e.run(()=>this.flushQueue(i));t||(this.dirtyEffectCount=0)}}flushQueue(t){let e=!1;for(let i of t)i.dirty&&(this.dirtyEffectCount--,e=!0,i.run());return e}},Ad=class{constructor(t){this[Vt]=t}destroy(){this[Vt].destroy()}};function Ni(n,t){let e=t?.injector??u(z),i=t?.manualCleanup!==!0?e.get(st):null,r,a=e.get(_o,null,{optional:!0}),o=e.get(ti);return a!==null?(r=Nx(a.view,o,n),i instanceof Nd&&i._lView===a.view&&(i=null)):r=eA(n,e.get(nm),o),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new Ad(r)}var Mx=te(v({},sp),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let n=Bs(!1);try{lp(this)}finally{Bs(n)}},cleanup(){if(!this.cleanupFns?.length)return;let n=Z(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],Z(n)}}}),XT=te(v({},Mx),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Cr(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.scheduler.remove(this)}}),JT=te(v({},Mx),{consumerMarkedDirty(){this.view[ue]|=4096,ya(this.view),this.notifier.notify(13)},destroy(){if(Cr(this),this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();this.cleanup(),this.view[Ki]?.delete(this)}});function Nx(n,t,e){let i=Object.create(JT);return i.view=n,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=t,i.userFn=e,i.fn=Tx(i,e),n[Ki]??=new Set,n[Ki].add(i),i.consumerMarkedDirty(i),i}function eA(n,t,e){let i=Object.create(XT);return i.userFn=n,i.fn=Tx(i,n),i.scheduler=t,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function Tx(n,t){return()=>{t(e=>(n.cleanupFns??=[]).push(e))}}function Gn(n){return typeof n=="function"&&n[Vt]!==void 0}var im=(()=>{class n{internalPendingTasks=u(ai);scheduler=u(ti);errorHandler=u($n);destroyRef=u(st);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let i=this.add();try{e().catch(r=>{this.destroyRef.destroyed||this.errorHandler(r)}).finally(i)}catch(r){this.destroyRef.destroyed||this.errorHandler(r),i()}}static \u0275prov=X({token:n,providedIn:"root",factory:()=>new n})}return n})();var wg=Symbol("InputSignalNode#UNSET"),p0=te(v({},Ja),{transformFn:void 0,applyValueToInputSignal(n,t){ea(n,t)}});function cl(n){return{toString:n}.toString()}var Pe=(function(n){return n[n.TemplateCreateStart=0]="TemplateCreateStart",n[n.TemplateCreateEnd=1]="TemplateCreateEnd",n[n.TemplateUpdateStart=2]="TemplateUpdateStart",n[n.TemplateUpdateEnd=3]="TemplateUpdateEnd",n[n.LifecycleHookStart=4]="LifecycleHookStart",n[n.LifecycleHookEnd=5]="LifecycleHookEnd",n[n.OutputStart=6]="OutputStart",n[n.OutputEnd=7]="OutputEnd",n[n.BootstrapApplicationStart=8]="BootstrapApplicationStart",n[n.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",n[n.BootstrapComponentStart=10]="BootstrapComponentStart",n[n.BootstrapComponentEnd=11]="BootstrapComponentEnd",n[n.ChangeDetectionStart=12]="ChangeDetectionStart",n[n.ChangeDetectionEnd=13]="ChangeDetectionEnd",n[n.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",n[n.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",n[n.AfterRenderHooksStart=16]="AfterRenderHooksStart",n[n.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",n[n.ComponentStart=18]="ComponentStart",n[n.ComponentEnd=19]="ComponentEnd",n[n.DeferBlockStateStart=20]="DeferBlockStateStart",n[n.DeferBlockStateEnd=21]="DeferBlockStateEnd",n[n.DynamicComponentStart=22]="DynamicComponentStart",n[n.DynamicComponentEnd=23]="DynamicComponentEnd",n[n.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",n[n.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",n})(Pe||{}),um=class{previousValue;currentValue;firstChange;constructor(t,e,i){this.previousValue=t,this.currentValue=e,this.firstChange=i}isFirstChange(){return this.firstChange}};function f0(n,t,e,i){t!==null?t.applyValueToInputSignal(t,i):n[e]=i}var g0=null,Qe=(()=>{g0=Ax;let n=()=>Ax;return n.ngInherit=!0,n})();function mA(){return g0}function Ax(n){return n.type.prototype.ngOnChanges&&(n.setInput=hA),uA}function uA(){let n=b0(this),t=n?.current;if(t){let e=n.previous;if(e===Mr)n.previous=t;else for(let i in t)e[i]=t[i];n.current=null,this.ngOnChanges(t)}}function hA(n,t,e,i,r){let a=this.declaredInputs[i],o=b0(n)||pA(n,{previous:Mr,current:null}),s=o.current||(o.current={}),l=o.previous,c=l[a];s[a]=new um(c&&c.currentValue,e,l===Mr),f0(n,t,r,e)}var Lf="__ngSimpleChanges__";function b0(n){return Object.hasOwn(n,Lf)&&n[Lf]||null}function pA(n,t){return n[Lf]=t}var Rx=[];var He=function(n,t=null,e){for(let i=0;i<Rx.length;i++){let r=Rx[i];r(n,t,e)}};function fA(n,t,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:a}=t.type.prototype;if(i){let o=mA()(t);(e.preOrderHooks??=[]).push(n,o),(e.preOrderCheckHooks??=[]).push(n,o)}r&&(e.preOrderHooks??=[]).push(0-n,r),a&&((e.preOrderHooks??=[]).push(n,a),(e.preOrderCheckHooks??=[]).push(n,a))}function v0(n,t){for(let e=t.directiveStart,i=t.directiveEnd;e<i;e++){let a=n.data[e].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=a;o&&(n.contentHooks??=[]).push(-e,o),s&&((n.contentHooks??=[]).push(e,s),(n.contentCheckHooks??=[]).push(e,s)),l&&(n.viewHooks??=[]).push(-e,l),c&&((n.viewHooks??=[]).push(e,c),(n.viewCheckHooks??=[]).push(e,c)),d!=null&&(n.destroyHooks??=[]).push(e,d)}}function sm(n,t,e){_0(n,t,3,e)}function lm(n,t,e,i){(n[ue]&3)===e&&_0(n,t,e,i)}function Df(n,t){let e=n[ue];(e&3)===t&&(e&=8191,e+=1,n[ue]=e)}function _0(n,t,e,i){let r=i!==void 0?n[fa]&65535:0,a=i??-1,o=t.length-1,s=0;for(let l=r;l<o;l++)if(typeof t[l+1]=="number"){if(s=t[l],i!=null&&s>=i)break}else t[l]<0&&(n[fa]+=65536),(s<a||a==-1)&&(gA(n,e,t,l),n[fa]=(n[fa]&4294901760)+l+2),l++}function Ox(n,t){He(Pe.LifecycleHookStart,n,t);let e=Z(null);try{t.call(n)}finally{Z(e),He(Pe.LifecycleHookEnd,n,t)}}function gA(n,t,e,i){let r=e[i]<0,a=e[i+1],o=r?-e[i]:e[i],s=n[o];r?n[ue]>>13<n[fa]>>16&&(n[ue]&3)===t&&(n[ue]+=8192,Ox(s,a)):Ox(s,a)}var So=-1,Sa=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(t,e,i,r){this.factory=t,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i}};function bA(n){return(n.flags&8)!==0}function vA(n){return(n.flags&16)!==0}function _A(n,t,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let a=e[i++],o=e[i++],s=e[i++];n.setAttribute(t,o,s,a)}else{let a=r,o=e[++i];yA(a)?n.setProperty(t,a,o):n.setAttribute(t,a,o),i++}}return i}function y0(n){return n===3||n===4||n===6}function yA(n){return n.charCodeAt(0)===64}function Co(n,t){if(!(t===null||t.length===0))if(n===null||n.length===0)n=t.slice();else{let e=-1;for(let i=0;i<t.length;i++){let r=t[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?Px(n,e,r,null,t[++i]):Px(n,e,r,null,null))}}return n}function Px(n,t,e,i,r){let a=0,o=n.length;if(t===-1)o=-1;else for(;a<n.length;){let s=n[a++];if(typeof s=="number"){if(s===t){o=-1;break}else if(s>t){o=a-1;break}}}for(;a<n.length;){let s=n[a];if(typeof s=="number")break;if(s===e){r!==null&&(n[a+1]=r);return}a++,r!==null&&a++}o!==-1&&(n.splice(o,0,t),a=o+1),n.splice(a++,0,e),r!==null&&n.splice(a++,0,r)}function w0(n){return n!==So}function hm(n){return n&32767}function wA(n){return n>>16}function pm(n,t){let e=wA(n),i=t;for(;e>0;)i=i[Ar],e--;return i}var Bf=!0;function fm(n){let t=Bf;return Bf=n,t}var xA=256,x0=xA-1,S0=5,SA=0,Ti={};function CA(n,t,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:Object.hasOwn(e,pa)&&(i=e[pa]),i==null&&(i=e[pa]=SA++);let r=i&x0,a=1<<r;t.data[n+(r>>S0)]|=a}function gm(n,t){let e=C0(n,t);if(e!==-1)return e;let i=t[ae];i.firstCreatePass&&(n.injectorIndex=t.length,Ef(i.data,n),Ef(t,null),Ef(i.blueprint,null));let r=xg(n,t),a=n.injectorIndex;if(w0(r)){let o=hm(r),s=pm(r,t),l=s[ae].data;for(let c=0;c<8;c++)t[a+c]=s[o+c]|l[o+c]}return t[a+8]=r,a}function Ef(n,t){n.push(0,0,0,0,0,0,0,0,t)}function C0(n,t){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||t[n.injectorIndex+8]===null?-1:n.injectorIndex}function xg(n,t){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let e=0,i=null,r=t;for(;r!==null;){if(i=M0(r),i===null)return So;if(e++,r=r[Ar],i.injectorIndex!==-1)return i.injectorIndex|e<<16}return So}function Vf(n,t,e){CA(n,t,e)}function kA(n,t){if(t==="class")return n.classes;if(t==="style")return n.styles;let e=n.attrs;if(e){let i=e.length,r=0;for(;r<i;){let a=e[r];if(y0(a))break;if(a===0)r=r+2;else if(typeof a=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else{if(a===t)return e[r+1];r=r+2}}}return null}function k0(n,t,e){if(e&8||n!==void 0)return n;Ld(t,"NodeInjector")}function D0(n,t,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=n[Di],a=cn(void 0);try{return r?r.get(t,i,e&8):Up(t,i,e&8)}finally{cn(a)}}return k0(i,t,e)}function E0(n,t,e,i=0,r){if(n!==null){if(t[ue]&2048&&!(i&2)){let o=MA(n,t,e,i,Ti);if(o!==Ti)return o}let a=I0(n,t,e,i,Ti);if(a!==Ti)return a}return D0(t,e,i,r)}function I0(n,t,e,i,r){let a=EA(e);if(typeof a=="function"){if(!_f(t,n,i))return i&1?k0(r,e,i):D0(t,e,i,r);try{let o;if(o=a(i),o==null&&!(i&8))Ld(e);else return o}finally{yf()}}else if(typeof a=="number"){let o=null,s=C0(n,t),l=So,c=i&1?t[Qt][zt]:null;for((s===-1||i&4)&&(l=s===-1?xg(n,t):t[s+8],l===So||!Lx(i,!1)?s=-1:(o=t[ae],s=hm(l),t=pm(l,t)));s!==-1;){let d=t[ae];if(Fx(a,s,d.data)){let m=DA(s,t,e,o,i,c);if(m!==Ti)return m}l=t[s+8],l!==So&&Lx(i,t[ae].data[s+8]===c)&&Fx(a,s,t)?(o=d,s=hm(l),t=pm(l,t)):s=-1}}return r}function DA(n,t,e,i,r,a){let o=t[ae],s=o.data[n+8],l=i==null?Ii(s)&&Bf:i!=o&&(s.type&3)!==0,c=r&1&&a===s,d=cm(s,o,e,l,c);return d!==null?tl(t,o,d,s,r):Ti}function cm(n,t,e,i,r){let a=n.providerIndexes,o=t.data,s=a&1048575,l=n.directiveStart,c=n.directiveEnd,d=a>>20,m=i?s:s+d,p=r?s+d:c;for(let h=m;h<p;h++){let f=o[h];if(h<l&&e===f||h>=l&&f.type===e)return h}if(r){let h=o[l];if(h&&Ji(h)&&h.type===e)return l}return null}function tl(n,t,e,i,r){let a=n[e],o=t.data;if(a instanceof Sa){let s=a;if(s.resolving)throw Hp("");let l=fm(s.canSeeViewProviders);s.resolving=!0;let c=o[e].type||o[e],d,m=s.injectImpl?cn(s.injectImpl):null,p=_f(n,i,0),h=Z(null);try{a=n[e]=s.factory(void 0,r,o,n,i),t.firstCreatePass&&e>=i.directiveStart&&fA(e,o[e],t)}finally{Z(h),m!==null&&cn(m),fm(l),s.resolving=!1,yf()}}return a}function EA(n){if(typeof n=="string")return n.charCodeAt(0)||0;let t=Object.hasOwn(n,pa)?n[pa]:void 0;return typeof t=="number"?t>=0?t&x0:IA:t}function Fx(n,t,e){let i=1<<n;return!!(e[t+(n>>S0)]&i)}function Lx(n,t){return!(n&2)&&!(n&1&&t)}var nr=class{_tNode;_lView;constructor(t,e){this._tNode=t,this._lView=e}get(t,e,i){return E0(this._tNode,this._lView,t,ma(i),e)}};function IA(){return new nr(jt(),me())}function ft(n){return cl(()=>{let t=n.prototype.constructor,e=t[Ls]||zf(t),i=Object.prototype,r=Object.getPrototypeOf(n.prototype).constructor;for(;r&&r!==i;){let a=r[Ls]||zf(r);if(a&&a!==e)return a;r=Object.getPrototypeOf(r)}return a=>new a})}function zf(n){return Lp(n)?()=>{let t=zf(qt(n));return t&&t()}:Ir(n)}function MA(n,t,e,i,r){let a=n,o=t,s=i&1?t[Qt][zt]:null;for(;a!==null&&o!==null&&o[ue]&2048&&!bo(o);){let l=I0(a,o,e,i|2,Ti);if(l!==Ti)return l;if(i&=-5,i&1&&a===s)return r;let c=a.parent;if(!c){let d=o[Xp];if(d){let m=d.get(e,Ti,i);if(m!==Ti)return m}c=M0(o),o=o[Ar]}a=c}return r}function M0(n){let t=n[ae],e=t.type;return e===2?t.declTNode:e===1?n[zt]:null}function Em(n){return kA(jt(),n)}function M(n){return{token:n.token,providedIn:n.autoProvided===!1?null:"root",factory:n.factory,value:void 0}}function NA(){return Io(jt(),me())}function Io(n,t){return new U(jn(n,t))}var U=(()=>{class n{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=NA}return n})();function N0(n){return n instanceof U?n.nativeElement:n}function TA(){return this._results[Symbol.iterator]()}var ir=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new S}constructor(t=!1){this._emitDistinctChangesOnly=t}get(t){return this._results[t]}map(t){return this._results.map(t)}filter(t){return this._results.filter(t)}find(t){return this._results.find(t)}reduce(t,e){return this._results.reduce(t,e)}forEach(t){this._results.forEach(t)}some(t){return this._results.some(t)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(t,e){this.dirty=!1;let i=Ww(t);(this._changesDetected=!Gw(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(t){this._onDirty=t}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=TA};function T0(n){let t=n.nextSibling;if(t&&n!==t.previousSibling)throw A0(t);return t}function AA(n){let t=n.firstChild;if(t&&(t.parentNode!==n||t.previousSibling!==null))throw A0(t);return t}function Bx(n){let t=n.nodeName;return typeof t=="string"?t:"FORM"}function A0(n){return new Error(`Action failed because the element is clobbered: ${n.outerHTML}`)}function R0(n){return(n.flags&128)===128}var Sg=(function(n){return n[n.OnPush=0]="OnPush",n[n.Eager=1]="Eager",n[n.Default=1]="Default",n})(Sg||{}),O0=new Map,RA=0;function OA(){return RA++}function PA(n){O0.set(n[Ws],n)}function jf(n){O0.delete(n[Ws])}var Vx="__ngContext__";function ko(n,t){Xi(t)?(n[Vx]=t[Ws],PA(t)):n[Vx]=t}function P0(n){return L0(n[fo])}function F0(n){return L0(n[Vn])}function L0(n){for(;n!==null&&!zn(n);)n=n[Vn];return n}var Hf;function Cg(n){Hf=n}function B0(){if(Hf!==void 0)return Hf;if(typeof document<"u")return document;throw new y(210,!1)}var V0="r";var z0="di";var kg=new g(""),j0=!1,H0=new g("",{factory:()=>j0});var Im=new g("");var zx=new WeakMap;function FA(n,t){if(n==null||typeof n!="object")return;let e=zx.get(n);e||(e=new WeakSet,zx.set(n,e)),e.add(t)}var LA=(n,t,e,i)=>{};function BA(n,t,e,i){LA(n,t,e,i)}function Mm(n){return(n.flags&32)===32}var VA=()=>null;function Uf(n,t,e=!1){return VA(n,t,e)}function U0(n,t){let e=n.contentQueries;if(e!==null){let i=Z(null);try{for(let r=0;r<e.length;r+=2){let a=e[r],o=e[r+1];if(o!==-1){let s=n.data[o];Qs(a),s.contentQueries(2,t[o],o)}}}finally{Z(i)}}}function $f(n,t,e){Qs(0);let i=Z(null);try{t(n,e)}finally{Z(i)}}function $0(n,t,e){if(ef(t)){let i=Z(null);try{let r=t.directiveStart,a=t.directiveEnd;for(let o=r;o<a;o++){let s=n.data[o];if(s.contentQueries){let l=e[o];s.contentQueries(1,l,o)}}}finally{Z(i)}}}var li=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n[n.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",n})(li||{}),rr=class{changingThisBreaksApplicationSecurity;constructor(t){this.changingThisBreaksApplicationSecurity=t}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},Gf=class extends rr{getTypeName(){return"HTML"}},Wf=class extends rr{getTypeName(){return"Style"}},qf=class extends rr{getTypeName(){return"Script"}},Kf=class extends rr{getTypeName(){return"URL"}},Yf=class extends rr{getTypeName(){return"ResourceURL"}};function Tn(n){return n instanceof rr?n.changingThisBreaksApplicationSecurity:n}function Vr(n,t){let e=G0(n);if(e!=null&&e!==t){if(e==="ResourceURL"&&t==="URL")return!0;throw new Error(`Required a safe ${t}, got a ${e} (see ${Fp})`)}return e===t}function G0(n){return n instanceof rr&&n.getTypeName()||null}function Dg(n){return new Gf(n)}function Eg(n){return new Wf(n)}function Ig(n){return new qf(n)}function Mg(n){return new Kf(n)}function Ng(n){return new Yf(n)}var rm;function zA(){if(rm===void 0&&(rm=null,Yt.trustedTypes))try{rm=Yt.trustedTypes.createPolicy("angular",{createHTML:n=>n,createScript:n=>n,createScriptURL:n=>n})}catch(n){}return rm}function Nm(n){return zA()?.createHTML(n)||n}function jA(n){let t=new Zf(n);return HA()?new Qf(t):t}var Qf=class{inertDocumentHelper;constructor(t){this.inertDocumentHelper=t}getInertBodyElement(t){t="<body><remove></remove>"+t;try{let e=new window.DOMParser().parseFromString(Nm(t),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(t):(e.firstChild?.remove(),e)}catch(e){return null}}},Zf=class{inertDocument;constructor(t){this.inertDocument=t.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(t){let e=this.inertDocument.createElement("template");return e.innerHTML=Nm(t),e}};function HA(){try{return!!new window.DOMParser().parseFromString(Nm(""),"text/html")}catch(n){return!1}}var UA=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function dl(n){return n=String(n),n.match(UA)?n:"unsafe:"+n}function ar(n){let t=Object.create(null);for(let e of n.split(","))t[e]=!0;return t}function ml(...n){let t=Object.create(null);for(let e of n)for(let i in e)Object.hasOwn(e,i)&&(t[i]=!0);return t}var W0=ar("area,br,col,hr,img,wbr"),q0=ar("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),K0=ar("rp,rt"),$A=ml(K0,q0),GA=ml(q0,ar("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),WA=ml(K0,ar("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),jx=ml(W0,GA,WA,$A),Y0=ar("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),qA=ar("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),KA=ar("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),YA=ml(Y0,qA,KA),QA=ar("script,style,template"),ZA=/^_(?:blank|self|parent|top)$/i,Hx=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,XA=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,JA=/[\t\n\f\r ]+/,Xf=class{sanitizedSomething=!1;buf=[];sanitizeChildren(t){let e=t.firstChild,i=!0,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,i&&e.firstChild){r.push(e),e=AA(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let a=T0(e);if(a){e=a;break}e=r.pop()}}return this.buf.join("")}startElement(t){let e=Bx(t).toLowerCase();if(!Object.hasOwn(jx,e))return this.sanitizedSomething=!0,!Object.hasOwn(QA,e);this.buf.push("<"),this.buf.push(e);let i=!1;if(e==="a"||e==="area"){let a=t.getAttribute("target");a&&!ZA.test(a)&&(i=!0)}let r=t.attributes;for(let a=0;a<r.length;a++){let o=r.item(a),s=o.name,l=s.toLowerCase();if(!Object.hasOwn(YA,l)){this.sanitizedSomething=!0;continue}let c=o.value;if(Y0[l]&&(c=dl(c)),l==="rel"){let d=this.sanitizeRel(c,i);if(i=!1,d===null)continue;c=d}this.buf.push(" ",s,'="',Ux(c),'"')}return i&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(t,e){let i=Hx.test(t),r=e&&!XA.test(t);if(!i&&!r)return t;i&&(this.sanitizedSomething=!0);let a=t.split(JA).filter(o=>o&&!Hx.test(o));return r&&a.push("noopener"),a.length===0?null:a.join(" ")}endElement(t){let e=Bx(t).toLowerCase();Object.hasOwn(jx,e)&&!Object.hasOwn(W0,e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(t){this.buf.push(Ux(t))}},eR=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,tR=/([^\#-~ |!])/g;function Ux(n){return n.replace(/&/g,"&amp;").replace(eR,function(t){let e=t.charCodeAt(0),i=t.charCodeAt(1);return"&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(tR,function(t){return"&#"+t.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var am;function Tg(n,t){let e=null;try{am=am||jA(n);let i=t?String(t):"";e=am.getInertBodyElement(i);let r=5,a=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=a,a=e.innerHTML,$x(e),e=null,e=am.getInertBodyElement(i)}while(i!==a);let s=new Xf().sanitizeChildren(Q0(e)||e);return Nm(s)}finally{e&&$x(e)}}function $x(n){let t=Q0(n)||n;for(;t.firstChild;)t.firstChild.remove()}function Q0(n){return"content"in n&&nR(n)?n.content:null}function nR(n){return n.nodeType===Node.ELEMENT_NODE&&n.nodeName==="TEMPLATE"}function iR(n,t){return n.createText(t)}function rR(n,t,e){n.setValue(t,e)}function Z0(n,t,e){return n.createElement(t,e)}function xa(n,t,e,i,r){n.insertBefore(t,e,i,r)}function X0(n,t,e){n.appendChild(t,e)}function Gx(n,t,e,i,r){i!==null?xa(n,t,e,i,r):X0(n,t,e)}function J0(n,t,e,i){n.removeChild(null,t,e,i)}function eS(n,t,e,i,r,a,o){if(a==null)o?.(a,i||"",r),n.removeAttribute(t,r,e);else{let s=o==null?Zi(a):o(a,i||"",r);n.setAttribute(t,r,s,e)}}function aR(n,t,e){n.setAttribute(t,"style",e)}function oR(n,t,e){e===""?n.removeAttribute(t,"class"):n.setAttribute(t,"class",e)}function tS(n,t,e){let{mergedAttrs:i,classes:r,styles:a}=e;i!==null&&_A(n,t,i),r!==null&&oR(n,t,r),a!==null&&aR(n,t,a)}function ul(n){let t=sR();return t?t.sanitize(Rt.URL,n)||"":Vr(n,"URL")?Tn(n):dl(Zi(n))}function sR(){let n=me();return n&&n[ri].sanitizer}function lR(n){return n instanceof Function?n():n}function cR(n,t,e){let i=n.length;for(;;){let r=n.indexOf(t,e);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let a=t.length;if(r+a===i||n.charCodeAt(r+a)<=32)return r}e=r+1}}var nS="ng-template";function dR(n,t,e,i){let r=0;if(i){for(;r<t.length&&typeof t[r]=="string";r+=2)if(t[r]==="class"&&cR(t[r+1].toLowerCase(),e,0)!==-1)return!0}else if(Ag(n))return!1;if(r=t.indexOf(1,r),r>-1){let a;for(;++r<t.length&&typeof(a=t[r])=="string";)if(a.toLowerCase()===e)return!0}return!1}function Ag(n){return n.type===4&&n.value!==nS}function mR(n,t,e){let i=n.type===4&&!e?nS:n.value;return t===i}function uR(n,t,e){let i=4,r=n.attrs,a=r!==null?fR(r):0,o=!1;for(let s=0;s<t.length;s++){let l=t[s];if(typeof l=="number"){if(!o&&!oi(i)&&!oi(l))return!1;if(o&&oi(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!mR(n,l,e)||l===""&&t.length===1){if(oi(i))return!1;o=!0}}else if(i&8){if(r===null||!dR(n,r,l,e)){if(oi(i))return!1;o=!0}}else{let c=t[++s],d=hR(l,r,Ag(n),e);if(d===-1){if(oi(i))return!1;o=!0;continue}if(c!==""){let m;if(d>a?m="":m=r[d+1].toLowerCase(),i&2&&c!==m){if(oi(i))return!1;o=!0}}}}return oi(i)||o}function oi(n){return(n&1)===0}function hR(n,t,e,i){if(t===null)return-1;let r=0;if(i||!e){let a=!1;for(;r<t.length;){let o=t[r];if(o===n)return r;if(o===3||o===6)a=!0;else if(o===1||o===2){let s=t[++r];for(;typeof s=="string";)s=t[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=a?1:2}return-1}else return gR(t,n)}function iS(n,t,e=!1){for(let i=0;i<t.length;i++)if(uR(n,t[i],e))return!0;return!1}function pR(n){let t=n.attrs;if(t!=null){let e=t.indexOf(5);if((e&1)===0)return t[e+1]}return null}function fR(n){for(let t=0;t<n.length;t++){let e=n[t];if(y0(e))return t}return n.length}function gR(n,t){let e=n.indexOf(4);if(e>-1)for(e++;e<n.length;){let i=n[e];if(typeof i=="number")return-1;if(i===t)return e;e++}return-1}function bR(n,t){e:for(let e=0;e<t.length;e++){let i=t[e];if(n.length===i.length){for(let r=0;r<n.length;r++)if(n[r]!==i[r])continue e;return!0}}return!1}function Wx(n,t){return n?":not("+t.trim()+")":t}function vR(n){let t=n[0],e=1,i=2,r="",a=!1;for(;e<n.length;){let o=n[e];if(typeof o=="string")if(i&2){let s=n[++e];r+="["+o+(s.length>0?'="'+s+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!oi(o)&&(t+=Wx(a,r),r=""),i=o,a=a||!oi(i);e++}return r!==""&&(t+=Wx(a,r)),t}function _R(n){return n.map(vR).join(",")}function yR(n){let t=[],e=[],i=1,r=2;for(;i<n.length;){let a=n[i];if(typeof a=="string")r===2?a!==""&&t.push(a,n[++i]):r===8&&e.push(a);else{if(!oi(r))break;r=a}i++}return e.length&&t.push(1,...e),t}var dn={},Ai=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Ai||{}),wR;function Rg(n,t){return wR(n,t)}var Og=new Set;var PW=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var bm=new WeakMap;function rS(n){return n?n[Ar]??n:null}var wo=new WeakSet;function xR(n,t,e){let i=bm.get(n);if(!i||i.length===0)return;let r=t.parentNode,a=t.previousSibling,o=rS(e);for(let s=i.length-1;s>=0;s--){let{el:l,declarationView:c}=i[s],d=l.parentNode;l===t?(i.splice(s,1),wo.add(l),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}}))):a&&l===a?(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l)):d&&r&&d!==r&&(o===null||c===null||o===c)&&(i.splice(s,1),l.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:!0}})),l.parentNode?.removeChild(l))}i.length===0&&bm.delete(n)}function SR(n,t,e){let i=rS(e),r=bm.get(n);r?r.some(a=>a.el===t)||r.push({el:t,declarationView:i}):bm.set(n,[{el:t,declarationView:i}])}var Tm=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(Tm||{}),di=new g(""),qx=new Set;function Wn(n){qx.has(n)||(qx.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var Am=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=X({token:n,providedIn:"root",factory:()=>new n})}return n})(),Pg=[0,1,2,3],Fg=(()=>{class n{ngZone=u(T);scheduler=u(ti);errorHandler=u(vn,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){u(di,{optional:!0})}execute(){let e=this.sequences.size>0;e&&He(Pe.AfterRenderHooksStart),this.executing=!0;for(let i of Pg)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let a=r.hooks[i];return a(r.pipelinedValue)},r.snapshot))}catch(a){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(a)}this.executing=!1;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&He(Pe.AfterRenderHooksEnd)}register(e){let{view:i}=e;i!==void 0?((i[ga]??=[]).push(e),ya(i),i[ue]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,i){return i?i.run(Tm.AFTER_NEXT_RENDER,e):e()}static \u0275prov=X({token:n,providedIn:"root",factory:()=>new n})}return n})(),nl=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(t,e,i,r,a,o=null){this.impl=t,this.hooks=e,this.view=i,this.once=r,this.snapshot=o,this.unregisterOnDestroy=a?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let t=this.view?.[ga];t&&(this.view[ga]=t.filter(e=>e!==this))}};function yt(n,t){let e=t?.injector??u(z);return Wn("NgAfterNextRender"),kR(n,e,t,!0)}function CR(n){return n instanceof Function?[void 0,void 0,n,void 0]:[n.earlyRead,n.write,n.mixedReadWrite,n.read]}function kR(n,t,e,i){let r=t.get(Am);r.impl??=t.get(Fg);let a=t.get(di,null,{optional:!0}),o=e?.manualCleanup!==!0?t.get(st):null,s=t.get(_o,null,{optional:!0}),l=new nl(r.impl,CR(n),s?.view,i,o,a?.snapshot(null));return r.impl.register(l),l}var Jf=null,aS=null;function Kx(n,t,e,i){Jf?.maybeQueueEnterAnimation(n,t,e,i)}function Yx(n,t,e,i){Jf===null?i(!1):Jf.runLeaveAnimationsWithCallback(n,t,e,i)}function DR(n){aS?.initViewDetachAnimations(n)}function ER(n){aS?.clearViewDetachAnimations(n)}function xo(n,t,e,i,r,a,o,s){if(r!=null){let l,c=!1;zn(r)?l=r:Xi(r)&&(c=!0,r=r[ii]);let d=Zt(r);n===0&&i!==null?(Kx(s,i,a,e),o==null?X0(t,i,d):xa(t,i,d,o||null,!0)):n===1&&i!==null?(xa(t,i,d,o||null,!0),xR(a,d,s),wo.has(d)||Kx(s,i,a,e)):n===2?(s?.[Jw]?.leave?.has(a.index)&&SR(a,d,s),wo.delete(d),Yx(s,a,e,m=>{if(wo.has(d)){wo.delete(d);return}J0(t,d,c,m)})):n===3&&(wo.delete(d),Yx(s,a,e,()=>{t.destroyNode(d)})),l!=null&&BR(t,n,e,l,a,i,o)}}function IR(n,t){oS(n,t),t[ii]=null,t[zt]=null}function MR(n,t,e,i,r,a){i[ii]=r,i[zt]=t,Om(n,i,e,1,r,a)}function oS(n,t){t[ri].changeDetectionScheduler?.notify(9),Om(n,t,t[et],2,null,null)}function NR(n){let t=n[fo];if(!t)return If(n[ae],n);for(;t;){let e=null;if(Xi(t))e=t[fo];else{let i=t[pt];i&&(e=i)}if(!e){for(;t&&!t[Vn]&&t!==n;)Xi(t)&&If(t[ae],t),t=t[_t];t===null&&(t=n),Xi(t)&&If(t[ae],t),e=t&&t[Vn]}t=e}}function Lg(n,t){let e=n[va],i=e.indexOf(t);e.splice(i,1)}function Rm(n,t){if(_a(t))return;let e=t[et];e.destroyNode&&Om(n,t,e,3,null,null),NR(t)}function If(n,t){if(_a(t))return;let e=Z(null);try{t[ue]&=-129,t[ue]|=256,t[Nn]&&Cr(t[Nn]),AR(n,t),TR(n,t),t[ae].type===1&&t[et].destroy();let i=t[Rr];if(i!==null&&zn(t[_t])){i!==t[_t]&&Lg(i,t);let r=t[Ei];r!==null&&r.detachView(n)}jf(t)}finally{Z(e)}}function TR(n,t){let e=n.cleanup,i=t[po];if(e!==null)for(let o=0;o<e.length-1;o+=2)if(typeof e[o]=="string"){let s=e[o+3];s>=0?i[s]():i[-s].unsubscribe(),o+=2}else{let s=i[e[o+1]];e[o].call(s)}i!==null&&(t[po]=null);let r=t[qi];if(r!==null){t[qi]=null;for(let o=0;o<r.length;o++){let s=r[o];s()}}let a=t[Ki];if(a!==null){t[Ki]=null;for(let o of a)o.destroy()}}function AR(n,t){let e;if(n!=null&&(e=n.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=t[e[i]];if(!(r instanceof Sa)){let a=e[i+1];if(Array.isArray(a))for(let o=0;o<a.length;o+=2){let s=r[a[o]],l=a[o+1];He(Pe.LifecycleHookStart,s,l);try{l.call(s)}finally{He(Pe.LifecycleHookEnd,s,l)}}else{He(Pe.LifecycleHookStart,r,a);try{a.call(r)}finally{He(Pe.LifecycleHookEnd,r,a)}}}}}function sS(n,t,e){if(t===null)throw new y(510,!1);return RR(n,t.parent,e)}function RR(n,t,e){let i=t;for(;i!==null&&i.type&168;)t=i,i=t.parent;if(i===null)return e[ii];if(Ii(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===li.None||r===li.Emulated)return null}return jn(i,e)}function lS(n,t,e){return PR(n,t,e)}function OR(n,t,e){return n.type&40?jn(n,e):null}var PR=OR,Qx;function Bg(n,t,e,i){let r=sS(n,i,t),a=t[et],o=i.parent||t[zt],s=lS(o,i,t);if(r!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)Gx(a,r,e[l],s,!1);else Gx(a,r,e,s,!1);Qx!==void 0&&Qx(a,i,t,e,r)}function Js(n,t){if(t!==null){let e=t.type;if(e&3)return jn(t,n);if(e&4)return eg(-1,n[t.index]);if(e&8){let i=t.child;if(i!==null)return Js(n,i);{let r=n[t.index];return zn(r)?eg(-1,r):Zt(r)}}else{if(e&128)return Js(n,t.next);if(e&32)return Rg(t,n)()||Zt(n[t.index]);{let i=cS(n,t);if(i!==null){if(Array.isArray(i))return i[0];let r=Yi(n[Qt]);return Js(r,i)}else return Js(n,t.next)}}}return null}function cS(n,t){if(t!==null){let i=n[Qt][zt],r=t.projection;return i.projection[r]}return null}function eg(n,t){let e=pt+n+1;if(e<t.length){let i=t[e],r=i[ae].firstChild;if(r!==null)return Js(i,r)}return t[ba]}function Vg(n,t,e,i,r,a,o){for(;e!=null;){let s=i[Di];if(e.type===128){e=e.next;continue}let l=i[e.index],c=e.type;if(o&&t===0&&(l&&ko(Zt(l),i),e.flags|=2),!Mm(e))if(c&8)Vg(n,t,e.child,i,r,a,!1),xo(t,n,s,r,l,e,a,i);else if(c&32){let d=Rg(e,i),m;for(;m=d();)xo(t,n,s,r,m,e,a,i);xo(t,n,s,r,l,e,a,i)}else c&16?dS(n,t,i,e,r,a):xo(t,n,s,r,l,e,a,i);e=o?e.projectionNext:e.next}}function Om(n,t,e,i,r,a){n.type===3?FR(e,i,t,r,a):Vg(e,i,n.firstChild,t,r,a,!1)}function FR(n,t,e,i,r){let o=e[ae].firstChild,s=o.next,l=Zt(e[o.index]),c=Zt(e[s.index]),d=s.index+1,m=e[d];if(t===1||t===0)i!==null&&(m&&m.hasChildNodes()?xa(n,i,m,r,!0):(xa(n,i,l,r,!0),xa(n,i,c,r,!0)));else if(t===2){if(m||(m=document.createDocumentFragment(),e[d]=m),l&&l.parentNode===m)return;let p=l;for(;p!==null;){let h=p.nextSibling;if(m.appendChild(p),p===c)break;p=h}}}function LR(n,t,e){let i=t[et],r=sS(n,e,t),a=e.parent||t[zt],o=lS(a,e,t);dS(i,0,t,e,r,o)}function dS(n,t,e,i,r,a){let o=e[Qt],l=o[zt].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];xo(t,n,e[Di],r,d,i,a,e)}else{let c=l,d=o[_t];R0(i)&&(c.flags|=128),Vg(n,t,c,d,r,a,!0)}}function BR(n,t,e,i,r,a,o){let s=i[ba],l=Zt(i);if(s!==l&&xo(t,n,e,a,s,r,o),(i[ue]&4)===0)for(let c=pt;c<i.length;c++){let d=i[c];Om(d[ae],d,n,t,a,s)}}function VR(n,t,e,i,r){if(t)r?n.addClass(e,i):n.removeClass(e,i);else{let a=i.indexOf("-")===-1?void 0:Ai.DashCase;r==null?n.removeStyle(e,i,a):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),a|=Ai.Important),n.setStyle(e,i,r,a))}}function zg(n,t,e,i,r,a,o,s,l,c,d){let m=it+i,p=m+r,h=zR(m,p),f=typeof c=="function"?c():c;return h[ae]={type:n,blueprint:h,template:e,queries:null,viewQuery:s,declTNode:t,data:h.slice().fill(null,m),bindingStartIndex:m,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof a=="function"?a():a,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:f,incompleteFirstPass:!1,ssrId:d}}function zR(n,t){let e=[];for(let i=0;i<t;i++)e.push(i<n?null:dn);return e}function jR(n){let t=n.tView;return t===null||t.incompleteFirstPass?n.tView=zg(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):t}function jg(n,t,e,i,r,a,o,s,l,c,d){let m=t.blueprint.slice();return m[ii]=r,m[ue]=i|4|128|8|64|1024,(c!==null||n&&n[ue]&2048)&&(m[ue]|=2048),af(m),m[_t]=m[Ar]=n,m[ht]=e,m[ri]=o||n&&n[ri],m[et]=s||n&&n[et],m[Di]=l||n&&n[Di]||null,m[zt]=a,m[Ws]=OA(),m[Tr]=d,m[Xp]=c,m[Qt]=t.type==2?n[Qt]:m,m}function HR(n,t,e){let i=jn(t,n),r=jR(e),a=n[ri].rendererFactory,o=Hg(n,jg(n,r,null,mS(e),i,t,null,a.createRenderer(i,e),null,null,null));return n[t.index]=o}function mS(n){let t=16;return n.onPush&&(t=64),t}function uS(n,t,e,i){if(e===0)return-1;let r=t.length;for(let a=0;a<e;a++)t.push(i),n.blueprint.push(i),n.data.push(null);return r}function Hg(n,t){return n[fo]?n[Zp][Vn]=t:n[fo]=t,n[Zp]=t,t}function C(n=1){hS(lt(),me(),Mi()+n,!1)}function hS(n,t,e,i){if(!i)if((t[ue]&3)===3){let a=n.preOrderCheckHooks;a!==null&&sm(t,a,e)}else{let a=n.preOrderHooks;a!==null&&lm(t,a,0,e)}Or(e)}var Pm=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(Pm||{});function tg(n,t,e,i){let r=Z(null);try{let[a,o,s]=n.inputs[e],l=null;(o&Pm.SignalBased)!==0&&(l=t[a][Vt]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):s!==null&&(i=s.call(t,i)),n.setInput!==null?n.setInput(t,l,i,e,a):f0(t,l,a,i)}finally{Z(r)}}function pS(n,t,e,i,r){let a=Mi(),o=i&2;try{Or(-1),o&&t.length>it&&hS(n,t,it,!1);let s=o?Pe.TemplateUpdateStart:Pe.TemplateCreateStart;He(s,r,e),e(i,r)}finally{Or(a);let s=o?Pe.TemplateUpdateEnd:Pe.TemplateCreateEnd;He(s,r,e)}}function fS(n,t,e){_S(n,t,e),(e.flags&64)===64&&yS(n,t,e)}function Fm(n,t,e=jn){let i=t.localNames;if(i!==null){let r=t.index+1;for(let a=0;a<i.length;a+=2){let o=i[a+1],s=o===-1?e(t,n):n[o];n[r++]=s}}}function UR(n,t,e,i){let a=i.get(H0,j0)||e===li.ShadowDom||e===li.ExperimentalIsolatedShadowDom,o=n.selectRootElement(t,a);return $R(o),o}function $R(n){GR(n)}var GR=()=>null;function WR(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function qR(n,t,e,i,r,a){let o=t[ae];if(Lm(n,o,t,e,i)){Ii(n)&&vS(t,n.index);return}n.type&3&&(e=WR(e)),gS(n,t,e,i,r,a)}function gS(n,t,e,i,r,a){if(n.type&3){let o=jn(n,t);i=a!=null?a(i,n.value||"",e):i,i=bS(e,o,i),r.setProperty(o,e,i)}else n.type&12}function bS(n,t,e,i=!1){return n==="src"&&(t.tagName==="IMG"||t.tagName==="VIDEO")?e==null?i?e:"":Tn(e):e}function vS(n,t){let e=Hn(t,n);e[ue]&16||(e[ue]|=64)}function _S(n,t,e){let i=e.directiveStart,r=e.directiveEnd;Ii(e)&&HR(t,e,n.data[i+e.componentOffset]),n.firstCreatePass||gm(e,t);let a=e.initialInputs;for(let o=i;o<r;o++){let s=n.data[o],l=tl(t,n,o,e);if(ko(l,t),a!==null&&QR(t,o-i,l,s,e,a),Ji(s)){let c=Hn(e.index,t);c[ht]=tl(t,n,o,e)}}}function yS(n,t,e){let i=e.directiveStart,r=e.directiveEnd,a=e.index,o=fx();try{Or(a);for(let s=i;s<r;s++){let l=n.data[s],c=t[s];Kd(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&KR(l,c)}}finally{Or(-1),Kd(o)}}function KR(n,t){n.hostBindings!==null&&n.hostBindings(1,t)}function wS(n,t){let e=n.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let a=e[r];iS(t,a.selectors,!1)&&(i??=[],Ji(a)?i.unshift(a):i.push(a))}return i}function YR(n,t,e,i,r,a){let o=jn(n,t);i=bS(e,o,i,!0),eS(t[et],o,a,n.value,e,i,r)}function QR(n,t,e,i,r,a){let o=a[t];if(o!==null)for(let s=0;s<o.length;s+=2){let l=o[s],c=o[s+1];tg(i,e,l,c)}}function xS(n,t,e,i,r){let a=it+e,o=t[ae],s=r(o,t,n,i,e);t[a]=s,vo(n,!0);let l=n.type===2;return l?(tS(t[et],s,n),(sx()===0||Ks(n))&&ko(s,t),lx()):ko(s,t),Xd()&&(!l||!Mm(n))&&Bg(o,t,s,n),n}function SS(n){let t=n;return ff()?gf():(t=t.parent,vo(t,!1)),t}function ZR(n,t){let e=n[Di];if(!e)return;let i;try{i=e.get($n,null)}catch(r){i=null}i?.(t)}function Lm(n,t,e,i,r){let a=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],s=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],d=o[l+1],m=t.data[c];tg(m,e[c],d,r),s=!0}if(a)for(let l of a){let c=e[l],d=t.data[l];tg(d,c,i,r),s=!0}return s}function XR(n,t){let e=Hn(t,n),i=e[ae];JR(i,e);let r=e[ii];r!==null&&e[Tr]===null&&(e[Tr]=Uf(r,e[Di])),He(Pe.ComponentStart);try{Ug(i,e,e[ht])}finally{He(Pe.ComponentEnd,e[ht])}}function JR(n,t){for(let e=t.length;e<n.blueprint.length;e++)t.push(n.blueprint[e])}function Ug(n,t,e){Qd(t);try{let i=n.viewQuery;i!==null&&$f(1,i,e);let r=n.template;r!==null&&pS(n,t,r,1,e),n.firstCreatePass&&(n.firstCreatePass=!1),t[Ei]?.finishViewCreation(n),n.staticContentQueries&&U0(n,t),n.staticViewQueries&&$f(2,n.viewQuery,e);let a=n.components;a!==null&&e1(t,a)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{t[ue]&=-5,Zd()}}function e1(n,t){for(let e=0;e<t.length;e++)XR(n,t[e])}function hl(n,t,e,i){let r=Z(null);try{let a=t.tView,o=jg(n,a,e,16,null,t,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),s=n[t.index];o[Rr]=s;let l=n[Ei];return l!==null&&(o[Ei]=l.createEmbeddedView(a)),Ug(a,o,e),o}finally{Z(r)}}function Do(n,t){return!t||t.firstChild===null||R0(n)}function il(n,t,e,i,r=!1){if(n.type===3){let a=n.firstChild,o=a.next,s=Zt(t[a.index]),l=Zt(t[o.index]),c=s;for(;c!==null&&(i.push(c),c!==l);)c=c.nextSibling;return i}for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let a=t[e.index];if(a!==null)if(zn(a)){let s=a[ba];s!==a[ii]&&i.push(Zt(a)),a[ue]&4||CS(a,i),i.push(s)}else i.push(Zt(a));let o=e.type;if(o&8)il(n,t,e.child,i);else if(o&32){let s=Rg(e,t),l;for(;l=s();)i.push(l)}else if(o&16){let s=cS(t,e);if(Array.isArray(s))i.push(...s);else{let l=Yi(t[Qt]);il(l[ae],l,s,i,!0)}}e=r?e.projectionNext:e.next}return i}function CS(n,t){for(let e=pt;e<n.length;e++){let i=n[e],r=i[ae].firstChild;r!==null&&il(i[ae],i,r,t)}}function kS(n){if(n[ga]!==null){for(let t of n[ga])t.impl.addSequence(t);n[ga].length=0}}var DS=[];function t1(n){return n[Nn]??n1(n)}function n1(n){let t=DS.pop()??Object.create(r1);return t.lView=n,t}function i1(n){n.lView[Nn]!==n&&(n.lView=null,DS.push(n))}var r1=te(v({},Xr),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{ya(n.lView)},consumerOnSignalRead(){this.lView[Nn]=this}});function a1(n){let t=n[Nn]??Object.create(o1);return t.lView=n,t}var o1=te(v({},Xr),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let t=Yi(n.lView);for(;t&&!ES(t[ae]);)t=Yi(t);t&&of(t)},consumerOnSignalRead(){this.lView[Nn]=this}});function ES(n){return n.type!==2}function IS(n){if(n[Ki]===null)return;let t=!0;for(;t;){let e=!1;for(let i of n[Ki])if(i.dirty&&(e=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()),n[Ki]===null))return;t=e&&!!(n[ue]&4096)}}var s1=100;function MS(n,t=0){let i=n[ri].rendererFactory,r=!1;r||i.begin?.();try{l1(n,t)}finally{r||i.end?.()}}function l1(n,t){let e=bf();try{Bs(!0),ng(n,t);let i=0;for(;Ys(n);){if(i===s1)throw new y(103,!1);i++,ng(n,1)}}finally{Bs(e)}}function c1(n,t,e,i){if(_a(t))return;let r=t[ue],a=!1,o=!1;Qd(t);let s=!0,l=null,c=null;a||(ES(n)?(c=t1(t),l=Sr(c)):Gc()===null?(s=!1,c=a1(t),l=Sr(c)):t[Nn]&&(Cr(t[Nn]),t[Nn]=null));try{af(t),ux(n.bindingStartIndex),e!==null&&pS(n,t,e,2,i);let d=(r&3)===3;if(!a)if(d){let h=n.preOrderCheckHooks;h!==null&&sm(t,h,null)}else{let h=n.preOrderHooks;h!==null&&lm(t,h,0,null),Df(t,0)}if(o||d1(t),IS(t),TS(t,0),n.contentQueries!==null&&U0(n,t),!a)if(d){let h=n.contentCheckHooks;h!==null&&sm(t,h)}else{let h=n.contentHooks;h!==null&&lm(t,h,1),Df(t,1)}u1(n,t);let m=n.components;m!==null&&RS(t,m,0);let p=n.viewQuery;if(p!==null&&$f(2,p,i),!a)if(d){let h=n.viewCheckHooks;h!==null&&sm(t,h)}else{let h=n.viewHooks;h!==null&&lm(t,h,2),Df(t,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),t[jd]){for(let h of t[jd])h();t[jd]=null}a||(kS(t),t[ue]&=-73)}catch(d){NS(t,d,!a)}finally{c!==null&&(Jr(c,l),s&&i1(c)),Zd()}}function NS(n,t,e=!1){let i=!1,r=t,a=n,o=Z(null);try{for(;a!==null;){if(zn(a)){a=a[_t];continue}let s=a[go];if(s)try{let l=n[Qt][ht],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:s},m=Z(null);try{s(Dx(r),d)}finally{Z(m)}i=!0;break}catch(l){r=l}a=a[_t]}}finally{Z(o)}if(!i)throw e&&ya(n),r}function TS(n,t){for(let e=P0(n);e!==null;e=F0(e))for(let i=pt;i<e.length;i++){let r=e[i];AS(r,t)}}function d1(n){for(let t=P0(n);t!==null;t=F0(t)){if(!(t[ue]&2))continue;let e=t[va];for(let i=0;i<e.length;i++){let r=e[i];of(r)}}}function m1(n,t,e){He(Pe.ComponentStart);let i=Hn(t,n);try{AS(i,e)}finally{He(Pe.ComponentEnd,i[ht])}}function AS(n,t){$d(n)&&ng(n,t)}function ng(n,t){let i=n[ae],r=n[ue],a=n[Nn],o=!!(t===0&&r&16);if(o||=!!(r&64&&t===0),o||=!!(r&1024),o||=!!(a?.dirty&&Za(a)),o||=!1,a&&(a.dirty=!1),n[ue]&=-5121,o)c1(i,n,i.template,n[ht]);else if(r&4096){let s=Z(null);try{try{IS(n)}catch(c){NS(n,c,!0)}TS(n,1);let l=i.components;l!==null&&RS(n,l,1),kS(n)}finally{Z(s)}}}function RS(n,t,e){for(let i=0;i<t.length;i++)m1(n,t[i],e)}function u1(n,t){let e=n.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)Or(~r);else{let a=r,o=e[++i],s=e[++i];px(o,a);let l=t[a];He(Pe.HostBindingsUpdateStart,l);try{s(2,l)}finally{He(Pe.HostBindingsUpdateEnd,l)}}}}finally{Or(-1)}}function $g(n,t){let e=bf()?64:1088;for(n[ri].changeDetectionScheduler?.notify(t);n;){n[ue]|=e;let i=Yi(n);if(bo(n)&&!i)return n;n=i}return null}function OS(n,t,e,i){return[n,!0,0,t,null,i,null,e,null,null]}function PS(n,t){let e=pt+t;if(e<n.length)return n[e]}function pl(n,t,e,i=!0){let r=t[ae];if(h1(r,t,n,e),i){let o=eg(e,n),s=t[et],l=s.parentNode(n[ba]);l!==null&&MR(r,n[zt],s,t,l,o)}let a=t[Tr];a!==null&&a.firstChild!==null&&(a.firstChild=null)}function FS(n,t){let e=rl(n,t);return e!==void 0&&Rm(e[ae],e),e}function rl(n,t){if(n.length<=pt)return;let e=pt+t,i=n[e];if(i){let r=i[Rr];r!==null&&r!==n&&Lg(r,i),t>0&&(n[e-1][Vn]=i[Vn]);let a=$s(n,pt+t);IR(i[ae],i);let o=a[Ei];o!==null&&o.detachView(a[ae]),i[_t]=null,i[Vn]=null,i[ue]&=-129}return i}function h1(n,t,e,i){let r=pt+i,a=e.length;i>0&&(e[r-1][Vn]=t),i<a-pt?(t[Vn]=e[r],$p(e,pt+i,t)):(e.push(t),t[Vn]=null),t[_t]=e;let o=t[Rr];o!==null&&e!==o&&LS(o,t);let s=t[Ei];s!==null&&s.insertView(n),Gd(t),t[ue]|=128}function LS(n,t){let e=n[va],i=t[_t];if(Xi(i))n[ue]|=2;else{let r=i[_t][Qt];t[Qt]!==r&&(n[ue]|=2)}e===null?n[va]=[t]:e.push(t)}var Br=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let t=this._lView,e=t[ae];return il(e,t,e.firstChild,[])}constructor(t,e){this._lView=t,this._cdRefInjectingView=e}get context(){return this._lView[ht]}set context(t){this._lView[ht]=t}get destroyed(){return _a(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let t=this._lView[_t];if(zn(t)){let e=t[qs],i=e?e.indexOf(this):-1;i>-1&&(rl(t,i),$s(e,i))}this._attachedToViewContainer=!1}Rm(this._lView[ae],this._lView)}onDestroy(t){Wd(this._lView,t)}markForCheck(){$g(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[ue]&=-129}reattach(){Gd(this._lView),this._lView[ue]|=128}detectChanges(){this._lView[ue]|=1024,MS(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new y(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let t=bo(this._lView),e=this._lView[Rr];e!==null&&!t&&Lg(e,this._lView),oS(this._lView[ae],this._lView)}attachToAppRef(t){if(this._attachedToViewContainer)throw new y(902,!1);this._appRef=t;let e=bo(this._lView),i=this._lView[Rr];i!==null&&!e&&LS(i,this._lView),Gd(this._lView)}};var _n=(()=>{class n{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=p1;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let a=hl(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new Br(a)}}return n})();function p1(){return Bm(jt(),me())}function Bm(n,t){return n.type&4?new _n(t,n,Io(n,t)):null}function Mo(n,t,e,i,r){let a=n.data[t];if(a===null)a=f1(n,t,e,i,r),hx()&&(a.flags|=32);else if(a.type&64){a.type=e,a.value=i,a.attrs=r;let o=cx();a.injectorIndex=o===null?-1:o.injectorIndex}return vo(a,!0),a}function f1(n,t,e,i,r){let a=pf(),o=ff(),s=o?a:a&&a.parent,l=n.data[t]=b1(n,s,e,t,i,r);return g1(n,l,a,o),l}function g1(n,t,e,i){n.firstChild===null&&(n.firstChild=t),e!==null&&(i?e.child==null&&t.parent!==null&&(e.child=t):e.next===null&&(e.next=t,t.prev=e))}function b1(n,t,e,i,r,a){let o=t?t.injectorIndex:-1,s=0;return mf()&&(s|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:r,namespace:wf(),attrs:a,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:t,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function v1(n){let t=n[Jp]??[],i=n[_t][et],r=[];for(let a of t)a.data[z0]!==void 0?r.push(a):_1(a,i);n[Jp]=r}function _1(n,t){let e=0,i=n.firstChild;if(i){let r=n.data[V0];for(;e<r;){let a=T0(i);J0(t,i,!1),i=a,e++}}}var y1=()=>null,w1=()=>null;function vm(n,t){return y1(n,t)}function BS(n,t,e){return w1(n,t,e)}var VS=class{},ct=class{},Ye=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>x1()};function x1(){let n=me(),t=jt(),e=Hn(t.index,n);return(Xi(e)?e:n)[et]}var zS=(()=>{class n{static \u0275prov=X({token:n,providedIn:"root",factory:()=>null})}return n})();function jS(n){return n.debugInfo?.className||n.type.name||null}var dm={},_m=class{injector;parentInjector;constructor(t,e){this.injector=t,this.parentInjector=e}get(t,e,i){let r=this.injector.get(t,dm,i);return r!==dm||e===dm?r:this.parentInjector.get(t,e,i)}};function HS(n,t,e){return n[t]=e}function An(n,t,e){if(e===dn)return!1;let i=n[t];return Object.is(i,e)?!1:(n[t]=e,!0)}function ig(n,t,e,i){let r=An(n,t,e);return An(n,t+1,i)||r}function S1(n,t,e,i,r,a){let o=ig(n,t,e,i);return ig(n,t+2,r,a)||o}function mm(n,t,e){return function i(r){let a=i.__ngNativeEl__;a!==void 0&&FA(r,a);let o=Ii(n)?Hn(n.index,t):t;$g(o,5);let s=t[ht],l=Zx(t,s,e,r),c=i.__ngNextListenerFn__;for(;c;)l=Zx(t,s,c,r)&&l,c=c.__ngNextListenerFn__;return l}}function Zx(n,t,e,i){let r=Z(null);try{return He(Pe.OutputStart,t,e),e(i)!==!1}catch(a){return ZR(n,a),!1}finally{He(Pe.OutputEnd,t,e),Z(r)}}function US(n,t,e,i,r,a,o,s){let l=Ks(n),c=!1,d=null;if(!i&&l&&(d=k1(t,e,a,n.index)),d!==null){let m=d.__ngLastListenerFn__||d;m.__ngNextListenerFn__=o,d.__ngLastListenerFn__=o,c=!0}else{let m=jn(n,e),p=i?i(m):m;BA(e,p,a,s),i||(s.__ngNativeEl__=m);let h=r.listen(p,a,s);if(!C1(a)){let f=i?b=>i(Zt(b[n.index])):n.index;$S(f,t,e,a,s,h,!1)}}return c}function C1(n){return n.startsWith("animation")||n.startsWith("transition")}function k1(n,t,e,i){let r=n.cleanup;if(r!=null)for(let a=0;a<r.length-1;a+=2){let o=r[a];if(o===e&&r[a+1]===i){let s=t[po],l=r[a+2];return s&&s.length>l?s[l]:null}typeof o=="string"&&(a+=2)}return null}function $S(n,t,e,i,r,a,o){let s=t.firstCreatePass?lf(t):null,l=sf(e),c=l.length;l.push(r,a),s&&s.push(i,n,c,(c+1)*(o?-1:1))}function Xx(n,t,e,i,r,a){let o=t[e],s=t[ae],c=s.data[e].outputs[i],m=o[c].subscribe(a);$S(n.index,s,t,r,a,m,!0)}var rg=Symbol("BINDING");var Da=new g("");function ym(n,t,e){let i=e?n.styles:null,r=e?n.classes:null,a=0;if(t!==null)for(let o=0;o<t.length;o++){let s=t[o];if(typeof s=="number")a=s;else if(a==1)r=Rd(r,s);else if(a==2){let l=s,c=t[++o];i=Rd(i,l+": "+c+";")}}e?n.styles=i:n.stylesWithoutHost=i,e?n.classes=r:n.classesWithoutHost=r}function Ze(n,t=0){let e=me();if(e===null)return F(n,t);let i=jt();return E0(i,e,qt(n),t)}function No(){let n="invalid";throw new Error(n)}function GS(n,t,e,i,r){let a=i===null?null:{"":-1},o=r(n,e);if(o!==null){let s=o,l=null,c=null;for(let d of o)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(o);break}I1(n,t,e,s,a,l,c)}a!==null&&i!==null&&D1(e,i,a)}function D1(n,t,e){let i=n.localNames=[];for(let r=0;r<t.length;r+=2){let a=e[t[r+1]];if(a==null)throw new y(-301,!1);i.push(t[r],a)}}function E1(n,t,e){t.componentOffset=e,(n.components??=[]).push(t.index)}function I1(n,t,e,i,r,a,o){let s=i.length,l=null;for(let p=0;p<s;p++){let h=i[p];l===null&&Ji(h)&&(l=h,E1(n,e,p)),Vf(gm(e,t),n,h.type)}O1(e,n.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let h=i[p];h.providersResolver&&h.providersResolver(h)}let c=!1,d=!1,m=uS(n,t,s,null);s>0&&(e.directiveToIndex=new Map);for(let p=0;p<s;p++){let h=i[p];if(e.mergedAttrs=Co(e.mergedAttrs,h.hostAttrs),N1(n,e,t,m,h),R1(m,h,r),o!==null&&o.has(h)){let[b,w]=o.get(h);e.directiveToIndex.set(h.type,[m,b+e.directiveStart,w+e.directiveStart])}else(a===null||!a.has(h))&&e.directiveToIndex.set(h.type,m);h.contentQueries!==null&&(e.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(e.flags|=64);let f=h.type.prototype;!c&&(f.ngOnChanges||f.ngOnInit||f.ngDoCheck)&&((n.preOrderHooks??=[]).push(e.index),c=!0),!d&&(f.ngOnChanges||f.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(e.index),d=!0),m++}M1(n,e,a)}function M1(n,t,e){for(let i=t.directiveStart;i<t.directiveEnd;i++){let r=n.data[i];if(e===null||!e.has(r))Jx(0,t,r,i),Jx(1,t,r,i),t0(t,i,!1);else{let a=e.get(r);e0(0,t,a,i),e0(1,t,a,i),t0(t,i,!0)}}}function Jx(n,t,e,i){let r=n===0?e.inputs:e.outputs;for(let a in r)if(Object.hasOwn(r,a)){let o;n===0?(o=t.inputs??={},WS(t,a)):o=t.outputs??={},o[a]??=[],o[a].push(i)}}function e0(n,t,e,i){let r=n===0?e.inputs:e.outputs;for(let a in r)if(Object.hasOwn(r,a)){let o=r[a],s;n===0?(s=t.hostDirectiveInputs??={},WS(t,o)):s=t.hostDirectiveOutputs??={},s[o]??=[],s[o].push(i,a)}}function WS(n,t){t==="class"?n.flags|=8:t==="style"&&(n.flags|=16)}function t0(n,t,e){let{attrs:i,inputs:r,hostDirectiveInputs:a}=n;if(i===null||!e&&r===null||e&&a===null||Ag(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,s=0;for(;s<i.length;){let l=i[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(r,l)){let c=r[l];for(let d of c)if(d===t){o??=[],o.push(l,i[s+1]);break}}else if(e&&Object.hasOwn(a,l)){let c=a[l];for(let d=0;d<c.length;d+=2)if(c[d]===t){o??=[],o.push(c[d+1],i[s+1]);break}}s+=2}n.initialInputs??=[],n.initialInputs.push(o)}function N1(n,t,e,i,r){n.data[i]=r;let a=r.factory||(r.factory=Ir(r.type,!0)),o=new Sa(a,Ji(r),Ze,null);n.blueprint[i]=o,e[i]=o,T1(n,t,i,uS(n,e,r.hostVars,dn),r)}function T1(n,t,e,i,r){let a=r.hostBindings;if(a){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let s=~t.index;A1(o)!=s&&o.push(s),o.push(e,i,a)}}function A1(n){let t=n.length;for(;t>0;){let e=n[--t];if(typeof e=="number"&&e<0)return e}return 0}function R1(n,t,e){if(e){if(t.exportAs)for(let i=0;i<t.exportAs.length;i++)e[t.exportAs[i]]=n;Ji(t)&&(e[""]=n)}}function O1(n,t,e){n.flags|=1,n.directiveStart=t,n.directiveEnd=t+e,n.providerIndexes=t}function qS(n,t,e,i,r,a,o,s){let l=t[ae],c=l.consts,d=Un(c,o),m=Mo(l,n,e,i,d);return a&&GS(l,t,m,Un(c,s),r),m.mergedAttrs=Co(m.mergedAttrs,m.attrs),m.attrs!==null&&ym(m,m.attrs,!1),m.mergedAttrs!==null&&ym(m,m.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,m),m}function KS(n,t){v0(n,t),ef(t)&&n.queries.elementEnd(t)}function P1(n,t,e,i,r,a){let o=t.consts,s=Un(o,r),l=Mo(t,n,e,i,s);if(l.mergedAttrs=Co(l.mergedAttrs,l.attrs),a!=null){let c=Un(o,a);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&ym(l,l.attrs,!1),l.mergedAttrs!==null&&ym(l,l.mergedAttrs,!0),t.queries!==null&&t.queries.elementStart(t,l),l}var Xs=void 0;function F1(n){let t=Math.floor(Math.abs(n)),e=n.toString().replace(/^[^.]*\.?/,"").length;return t===1&&e===0?1:5}var L1=["en",[["a","p"],["AM","PM"]],[["AM","PM"]],[["S","M","T","W","T","F","S"],["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],["Su","Mo","Tu","We","Th","Fr","Sa"]],Xs,[["J","F","M","A","M","J","J","A","S","O","N","D"],["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],["January","February","March","April","May","June","July","August","September","October","November","December"]],Xs,[["B","A"],["BC","AD"],["Before Christ","Anno Domini"]],0,[6,0],["M/d/yy","MMM d, y","MMMM d, y","EEEE, MMMM d, y"],["h:mm\u202Fa","h:mm:ss\u202Fa","h:mm:ss\u202Fa z","h:mm:ss\u202Fa zzzz"],["{1}, {0}",Xs,Xs,Xs],[".",",",";","%","+","-","E","\xD7","\u2030","\u221E","NaN",":"],["#,##0.###","#,##0%","\xA4#,##0.00","#E0"],"USD","$","US Dollar",{},"ltr",F1],Mf=Object.create(null);function yn(n){let t=B1(n),e=n0(t);if(e)return e;let i=t.split("-")[0];if(e=n0(i),e)return e;if(i==="en")return L1;throw new y(701,!1)}function n0(n){if(!(n in Mf)){let t=Yt.ng&&Yt.ng.common&&Yt.ng.common.locales&&Yt.ng.common.locales[n];return t!==void 0&&(Mf[n]=t),t}return Mf[n]}var wt={LocaleId:0,DayPeriodsFormat:1,DayPeriodsStandalone:2,DaysFormat:3,DaysStandalone:4,MonthsFormat:5,MonthsStandalone:6,Eras:7,FirstDayOfWeek:8,WeekendRange:9,DateFormat:10,TimeFormat:11,DateTimeFormat:12,NumberSymbols:13,NumberFormats:14,CurrencyCode:15,CurrencySymbol:16,CurrencyName:17,Currencies:18,Directionality:19,PluralCase:20,ExtraData:21};function B1(n){return n.toLowerCase().replace(/_/g,"-")}var Gg="en-US";function V1(){return typeof $localize<"u"&&$localize.locale||Gg}var To=new g("",{factory:()=>u(To,{optional:!0,skipSelf:!0})||V1()});var YS=typeof ShadowRoot<"u",z1=typeof Document<"u";function j1(n){return Object.keys(n).map(t=>{let[e,i,r]=n[t],a={propName:e,templateName:t,isSignal:(i&Pm.SignalBased)!==0};return r&&(a.transform=r),a})}function H1(n){return Object.keys(n).map(t=>({propName:n[t],templateName:t}))}function U1(n,t,e){let i=t instanceof Ke?t:t?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new _m(e,i):e}function $1(n){let t=n.get(ct,null);if(t===null)throw new y(407,!1);let e=n.get(zS,null),i=n.get(ti,null),r=n.get(di,null,{optional:!0});return{rendererFactory:t,sanitizer:e,changeDetectionScheduler:i,ngReflect:!1,tracingService:r,locale:n.get(To,Gg)}}function G1(n,t,e){let i=QS(n);return Z0(t,i,i==="svg"?tf:i==="math"?tx:e)}function W1(n){if((n&&"localName"in n&&typeof n.localName=="string"?n.localName:n?.tagName)?.toLowerCase()==="script")throw new y(905,!1)}function QS(n){return(n.selectors[0][0]||"div").toLowerCase()}var Ca=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=j1(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=H1(this.componentDef.outputs),this.cachedOutputs}constructor(t,e){this.componentDef=t,this.ngModule=e,this.componentType=t.type,this.selector=_R(t.selectors),this.ngContentSelectors=t.ngContentSelectors??[],this.isBoundToModule=!!e}create(t,e,i,r,a,o,s,l){He(Pe.DynamicComponentStart);let c=Z(null);try{let d=this.componentDef,m=U1(d,r||this.ngModule,t),p=$1(m),h=p.tracingService;return h&&h.componentCreate?h.componentCreate(jS(d),()=>this.createComponentRef(p,m,e,i,a,o,s,l)):this.createComponentRef(p,m,e,i,a,o,s,l)}finally{Z(c)}}createComponentRef(t,e,i,r,a,o,s,l){let c=this.componentDef,d=q1(r,c,o,a,l),m=t.rendererFactory.createRenderer(null,c),p=r?UR(m,r,c.encapsulation,e):G1(c,m,s??null);W1(p);let h=e.get(Da,null),f=K1(p,()=>e.get(G,null)??B0());h&&h.addHost(f);let b=o?.some(i0)||a?.some(k=>typeof k!="function"&&k.bindings.some(i0)),w=jg(null,d,null,512|mS(c),null,null,t,m,e,null,Uf(p,e,!0));h&&YS&&f instanceof ShadowRoot&&Wd(w,()=>{h.removeHost(f)}),w[it]=p,Qd(w);let N=null;try{let k=qS(it,w,2,"#host",()=>d.directiveRegistry,!0,0);tS(m,p,k),ko(p,w),_S(d,w,k),N=Hn(k.index,w),r&&(N[Tr]=Uf(p,N[Di])),(k.flags&64)===64&&yS(d,w,k),$0(d,k,w),KS(d,k),i!==void 0&&Q1(k,this.ngContentSelectors,i),w[ht]=N[ht],Ug(d,w,null)}catch(k){throw N!==null&&jf(N),jf(w),k}finally{He(Pe.DynamicComponentEnd),Zd()}return new wm(this.componentType,w,!!b)}};function q1(n,t,e,i,r){let a=n?["ng-version","22.3.2"]:yR(t.selectors[0]),o=null,s=null,l=0;if(e)for(let m of e)l+=m[rg].requiredVars,m.create&&(m.targetIdx=0,(o??=[]).push(m)),m.update&&(m.targetIdx=0,(s??=[]).push(m));if(i)for(let m=0;m<i.length;m++){let p=i[m];if(typeof p!="function")for(let h of p.bindings){l+=h[rg].requiredVars;let f=m+1;h.create&&(h.targetIdx=f,(o??=[]).push(h)),h.update&&(h.targetIdx=f,(s??=[]).push(h))}}let c=[t];if(i)for(let m of i){let p=typeof m=="function"?m:m.type,h=Pd(p);c.push(h)}return zg(0,null,Y1(o,s),1,l,c,null,null,null,[a],null)}function K1(n,t){let e=n.getRootNode?.();return z1&&e instanceof Document?e.head:e&&YS&&e instanceof ShadowRoot?e:t().head}function Y1(n,t){return!n&&!t?null:e=>{if(e&1&&n)for(let i of n)i.create();if(e&2&&t)for(let i of t)i.update()}}function i0(n){let t=n[rg].kind;return t==="input"||t==="twoWay"}var wm=class extends VS{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(t,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=Hd(e[ae],it),this.location=Io(this._tNode,e),this.instance=Hn(this._tNode.index,e)[ht],this.hostView=this.changeDetectorRef=new Br(e,void 0),this.componentType=t}setInput(t,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(t)&&Object.is(this.previousInputValues.get(t),e))return;let r=this._rootLView,a=Lm(i,r[ae],r,t,e);this.previousInputValues.set(t,e);let o=Hn(i.index,r);$g(o,1)}get injector(){return new nr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(t){this.hostView.onDestroy(t)}};function Q1(n,t,e){let i=n.projection=[];for(let r=0;r<t.length;r++){let a=e[r];i.push(a!=null&&a.length?Array.from(a):null)}}var mn=(()=>{class n{static __NG_ELEMENT_ID__=Z1}return n})();function Z1(){let n=jt();return ZS(n,me())}var ag=class n extends mn{_lContainer;_hostTNode;_hostLView;constructor(t,e,i){super(),this._lContainer=t,this._hostTNode=e,this._hostLView=i}get element(){return Io(this._hostTNode,this._hostLView)}get injector(){return new nr(this._hostTNode,this._hostLView)}get parentInjector(){let t=xg(this._hostTNode,this._hostLView);if(w0(t)){let e=pm(t,this._hostLView),i=hm(t),r=e[ae].data[i+8];return new nr(r,e)}else return new nr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(t){let e=r0(this._lContainer);return e!==null&&e[t]||null}get length(){return this._lContainer.length-pt}createEmbeddedView(t,e,i){let r,a,o;typeof i=="number"?r=i:i!=null&&(r=i.index,a=i.injector,o=i.onError);let s=vm(this._lContainer,t.ssrId),l=t.createEmbeddedViewImpl(e||{},a,s);return o&&(l._lView[go]=o),this.insertImpl(l,r,Do(this._hostTNode,s)),l}createComponent(t,e,i,r,a,o,s){let l,c,d=e||{};l=d.index,i=d.injector,r=d.projectableNodes,a=d.environmentInjector||d.ngModuleRef,o=d.directives,s=d.bindings,c=d.onError;let m=new Ca(Qi(t)),p=i||this.parentInjector;if(!a&&m.ngModule==null){let k=this.parentInjector.get(Ke,null);k&&(a=k)}let h=Qi(m.componentType??{}),f=vm(this._lContainer,h?.id??null),b=f?.firstChild??null,w=m.create(p,r,b,a,o,s,this._getHostElementNamespace());return c&&(w.hostView._lView[go]=c),this.insertImpl(w.hostView,l,Do(this._hostTNode,f)),w}_getHostElementNamespace(){if(this._hostTNode.type&2){let t=this._hostTNode.parent??this._hostLView[zt];return t!==null&&t.type&2&&typeof t.value=="string"&&t.value.toLowerCase()==="foreignobject"?null:t?.namespace??null}return this._hostTNode.namespace}insert(t,e){return this.insertImpl(t,e,!0)}insertImpl(t,e,i){let r=t._lView;if(ix(r)){let s=this.indexOf(t);if(s!==-1)this.detach(s);else{let l=r[_t],c=new n(l,l[zt],l[_t]);c.detach(c.indexOf(t))}}let a=this._adjustIndex(e),o=this._lContainer;return pl(o,r,a,i),t.attachToViewContainerRef(),$p(Nf(o),a,t),t}move(t,e){return this.insert(t,e)}indexOf(t){let e=r0(this._lContainer);return e!==null?e.indexOf(t):-1}remove(t){let e=this._adjustIndex(t,-1),i=rl(this._lContainer,e);i&&($s(Nf(this._lContainer),e),Rm(i[ae],i))}detach(t){let e=this._adjustIndex(t,-1),i=rl(this._lContainer,e);return i&&$s(Nf(this._lContainer),e)!=null?new Br(i):null}_adjustIndex(t,e=0){return t??this.length+e}};function r0(n){return n[qs]}function Nf(n){return n[qs]||(n[qs]=[])}function ZS(n,t){let e,i=t[n.index];return zn(i)?e=i:(e=OS(i,t,null,n),t[n.index]=e,Hg(t,e)),J1(e,t,n,i),new ag(e,n,t)}function X1(n,t){let e=n[et],i=e.createComment(""),r=jn(t,n),a=e.parentNode(r);return xa(e,a,i,e.nextSibling(r),!1),i}var J1=nO,eO=()=>!1;function tO(n,t,e){return eO(n,t,e)}function nO(n,t,e,i){if(n[ba])return;let r;e.type&8?r=Zt(i):r=X1(t,e),n[ba]=r}var og=class n{queryList;matches=null;constructor(t){this.queryList=t}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},sg=class n{queries;constructor(t=[]){this.queries=t}createEmbeddedView(t){let e=t.queries;if(e!==null){let i=t.contentQueries!==null?t.contentQueries[0]:e.length,r=[];for(let a=0;a<i;a++){let o=e.getByIndex(a),s=this.queries[o.indexInDeclarationView];r.push(s.clone())}return new n(r)}return null}insertView(t){this.dirtyQueriesWithMatches(t)}detachView(t){this.dirtyQueriesWithMatches(t)}finishViewCreation(t){this.dirtyQueriesWithMatches(t)}dirtyQueriesWithMatches(t){for(let e=0;e<this.queries.length;e++)qg(t,e).matches!==null&&this.queries[e].setDirty()}},xm=class{flags;read;predicate;constructor(t,e,i=null){this.flags=e,this.read=i,typeof t=="string"?this.predicate=sO(t):this.predicate=t}},lg=class n{queries;constructor(t=[]){this.queries=t}elementStart(t,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(t,e)}elementEnd(t){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(t)}embeddedTView(t){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,a=this.getByIndex(i).embeddedTView(t,r);a&&(a.indexInDeclarationView=i,e!==null?e.push(a):e=[a])}return e!==null?new n(e):null}template(t,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(t,e)}getByIndex(t){return this.queries[t]}get length(){return this.queries.length}track(t){this.queries.push(t)}},cg=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(t,e=-1){this.metadata=t,this._declarationNodeIndex=e}elementStart(t,e){this.isApplyingToNode(e)&&this.matchTNode(t,e)}elementEnd(t){this._declarationNodeIndex===t.index&&(this._appliesToNextNode=!1)}template(t,e){this.elementStart(t,e)}embeddedTView(t,e){return this.isApplyingToNode(t)?(this.crossesNgTemplate=!0,this.addMatch(-t.index,e),new n(this.metadata)):null}isApplyingToNode(t){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=t.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(t,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let a=i[r];this.matchTNodeWithReadOption(t,e,iO(e,a)),this.matchTNodeWithReadOption(t,e,cm(e,t,a,!1,!1))}else i===_n?e.type&4&&this.matchTNodeWithReadOption(t,e,-1):this.matchTNodeWithReadOption(t,e,cm(e,t,i,!1,!1))}matchTNodeWithReadOption(t,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===U||r===mn||r===z||r===_n&&e.type&4)this.addMatch(e.index,-2);else{let a=cm(e,t,r,!1,!1);a!==null&&this.addMatch(e.index,a)}else this.addMatch(e.index,i)}}addMatch(t,e){this.matches===null?this.matches=[t,e]:this.matches.push(t,e)}};function iO(n,t){let e=n.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===t)return e[i+1]}return null}function rO(n,t){return n.type&11?Io(n,t):n.type&4?Bm(n,t):null}function aO(n,t,e,i){return e===-1?rO(t,n):e===-2?oO(n,t,i):tl(n,n[ae],e,t)}function oO(n,t,e){if(e===U)return Io(t,n);if(e===_n)return Bm(t,n);if(e===mn)return ZS(t,n);if(e===z)return new nr(t,n)}function XS(n,t,e,i){let r=t[Ei].queries[i];if(r.matches===null){let a=n.data,o=e.matches,s=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)s.push(null);else{let d=a[c];s.push(aO(t,d,o[l+1],e.metadata.read))}}r.matches=s}return r.matches}function dg(n,t,e,i){let r=n.queries.getByIndex(e),a=r.matches;if(a!==null){let o=XS(n,t,r,e);for(let s=0;s<a.length;s+=2){let l=a[s];if(l>0)i.push(o[s/2]);else{let c=a[s+1],d=t[-l];for(let m=pt;m<d.length;m++){let p=d[m];p[Rr]===p[_t]&&dg(p[ae],p,c,i)}if(d[va]!==null){let m=d[va];for(let p=0;p<m.length;p++){let h=m[p];dg(h[ae],h,c,i)}}}}}return i}function Wg(n,t){return n[Ei].queries[t].queryList}function JS(n,t,e){let i=new ir((e&4)===4);return ox(n,t,i,i.destroy),(t[Ei]??=new sg).queries.push(new og(i))-1}function eC(n,t,e){let i=lt();return i.firstCreatePass&&(nC(i,new xm(n,t,e),-1),(t&2)===2&&(i.staticViewQueries=!0)),JS(i,me(),t)}function tC(n,t,e,i){let r=lt();if(r.firstCreatePass){let a=jt();nC(r,new xm(t,e,i),a.index),lO(r,n),(e&2)===2&&(r.staticContentQueries=!0)}return JS(r,me(),e)}function sO(n){return n.split(",").map(t=>t.trim())}function nC(n,t,e){n.queries===null&&(n.queries=new lg),n.queries.track(new cg(t,e))}function lO(n,t){let e=n.contentQueries||(n.contentQueries=[]),i=e.length?e[e.length-1]:-1;t!==i&&e.push(n.queries.length-1,t)}function qg(n,t){return n.queries.getByIndex(t)}function iC(n,t){let e=n[ae],i=qg(e,t);return i.crossesNgTemplate?dg(e,n,t,[]):XS(e,n,i,t)}function rC(n,t,e){let i,r=Is(()=>{i._dirtyCounter();let a=cO(i,n);if(t&&a===void 0)throw new y(-951,!1);return a});return i=r[Vt],i._dirtyCounter=be(0),i._flatValue=void 0,r}function Kg(n){return rC(!0,!1,n)}function Yg(n){return rC(!0,!0,n)}function aC(n,t){let e=n[Vt];e._lView=me(),e._queryIndex=t,e._queryList=Wg(e._lView,t),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1))}function cO(n,t){let e=n._lView,i=n._queryIndex;if(e===void 0||i===void 0||e[ue]&4)return t?void 0:tn;let r=Wg(e,i),a=iC(e,i);return r.reset(a,N0),t?r.first:r._changesDetected||n._flatValue===void 0?n._flatValue=r.toArray():n._flatValue}function or(n){return!!n&&typeof n.then=="function"}function Qg(n){return!!n&&typeof n.subscribe=="function"}var ci=class{},Vm=class{};var al=class extends ci{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(t,e,i,r=!0){super(),this.ngModuleType=t,this._parent=e;let a=zw(t);this._bootstrapComponents=lR(a.bootstrap),this._r3Injector=xf(t,e,[{provide:ci,useValue:this},...i],zs(t),new Set(["environment"])),r&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let t=this._r3Injector;!t.destroyed&&t.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(t){this.destroyCbs.push(t)}},ol=class extends Vm{moduleType;constructor(t){super(),this.moduleType=t}create(t){return new al(this.moduleType,t,[])}};function Zg(n,t,e){return new al(n,t,e,!1)}var Sm=class extends ci{injector;instance=null;constructor(t){super();let e=new ha([...t.providers,{provide:ci,useValue:this}],t.parent||ho(),t.debugName,new Set(["environment"]));this.injector=e,t.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(t){this.injector.onDestroy(t)}};function Ao(n,t,e=null){return new Sm({providers:n,parent:t,debugName:e,runEnvironmentInitializers:!0}).injector}var dO=(()=>{class n{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=qp(!1,e.type),r=i.length>0?Ao([i],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=X({token:n,providedIn:"environment",factory:()=>new n(F(Ke))})}return n})();function R(n){return cl(()=>{let t=oC(n),e=te(v({},t),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection!==Sg.Eager,directiveDefs:null,pipeDefs:null,dependencies:t.standalone&&n.dependencies||null,getStandaloneInjector:t.standalone?r=>r.get(dO).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,data:n.data||{},encapsulation:n.encapsulation||li.Emulated,styles:n.styles||tn,_:null,schemas:n.schemas||null,tView:null,id:""});t.standalone&&Wn("NgStandalone"),sC(e);let i=n.dependencies;return e.directiveDefs=a0(i,mO),e.pipeDefs=a0(i,jw),e.id=pO(e),e})}function mO(n){return Qi(n)||Pd(n)}function I(n){return cl(()=>({type:n.type,bootstrap:n.bootstrap||tn,declarations:n.declarations||tn,imports:n.imports||tn,exports:n.exports||tn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function uO(n,t){if(n==null)return Mr;let e={};for(let i in n)if(Object.hasOwn(n,i)){let r=n[i],a,o,s,l;Array.isArray(r)?(s=r[0],a=r[1],o=r[2]??a,l=r[3]||null):(a=r,o=r,s=Pm.None,l=null),e[a]=[i,s,l],t[a]=o}return e}function hO(n){if(n==null)return Mr;let t={};for(let e in n)Object.hasOwn(n,e)&&(t[n[e]]=e);return t}function O(n){return cl(()=>{let t=oC(n);return sC(t),t})}function fl(n){return{type:n.type,name:n.name,factory:null,pure:n.pure!==!1,standalone:n.standalone??!0,onDestroy:n.type.prototype.ngOnDestroy||null}}function oC(n){let t={};return{type:n.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:t,inputConfig:n.inputs||Mr,exportAs:n.exportAs||null,standalone:n.standalone??!0,selectors:n.selectors||tn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:uO(n.inputs,t),outputs:hO(n.outputs),debugInfo:null}}function sC(n){n.features?.forEach(t=>t(n))}function a0(n,t){return n?()=>{let e=typeof n=="function"?n():n,i=[];for(let r of e){let a=t(r);a!==null&&i.push(a)}return i}:null}function pO(n){let t=0,e=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,e,n.vars,n.decls,n.encapsulation,n.standalone,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let a of i.join("|"))t=Math.imul(31,t)+a.charCodeAt(0)<<0;return t+=2147483648,"c"+t}var Xg=new g("");function zm(n){return ki([{provide:Xg,multi:!0,useValue:n}])}var Jg=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i});appInits=u(Xg,{optional:!0})??[];injector=u(z);destroyRef=u(st);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){if(this.destroyRef.destroyed)break;let a=Dt(this.injector,r);if(or(a))e.push(a);else if(Qg(a)){let o=new Promise((s,l)=>{let c=!1,d,m=()=>{c=!0,d?.(),d=void 0},p=a.subscribe({complete:()=>{m(),s()},error:h=>{m(),l(h)}});c||(this.destroyRef.destroyed?(p?.unsubscribe?.(),m(),s()):d=this.destroyRef.onDestroy(()=>{p?.unsubscribe?.(),m(),s()}))});e.push(o)}}let i=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)e.length>0&&Promise.all(e).catch(()=>{}),this.resolve();else if(e.length===0)i();else{let r=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(e).then(()=>{r(),this.destroyRef.destroyed||i()}).catch(a=>{r(),this.destroyRef.destroyed||this.reject(a)})}this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function fO(n){return Object.getPrototypeOf(n.prototype).constructor}function Me(n){let t=fO(n.type),e=!0,i=[n];for(;t&&t!==Function.prototype&&t!==Object.prototype;){let r,a=Object.hasOwn(t,Hs)?t[Hs]:void 0,o=Object.hasOwn(t,Us)?t[Us]:void 0;if(Ji(n))r=a??o;else{if(a&&n.selectors&&n.selectors.length>0)throw new y(903,!1);r=a??o}if(r){if(e){i.push(r);let l=n;l.inputs=Tf(n.inputs),l.declaredInputs=Tf(n.declaredInputs),l.outputs=Tf(n.outputs);let c=r.hostBindings;c&&yO(n,c);let d=r.viewQuery,m=r.contentQueries;d&&vO(n,d),m&&_O(n,m),gO(n,r),Vw(n.outputs,r.outputs);let p=r.data?.animation;if(p){let h=n.data??={};h.animation=(h.animation||[]).concat(p)}}let s=r.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(n),c===Me&&(e=!1)}}t=Object.getPrototypeOf(t)}bO(i)}function gO(n,t){for(let e in t.inputs){if(!Object.hasOwn(t.inputs,e)||Object.hasOwn(n.inputs,e))continue;let i=t.inputs[e];i!==void 0&&(n.inputs[e]=i,n.declaredInputs[e]=t.declaredInputs[e])}}function bO(n){let t=0,e=null;for(let i=n.length-1;i>=0;i--){let r=n[i];r.hostVars=t+=r.hostVars,r.hostAttrs=Co(r.hostAttrs,e=Co(e,r.hostAttrs))}}function Tf(n){return n===Mr?{}:n===tn?[]:n}function vO(n,t){let e=n.viewQuery;e?n.viewQuery=(i,r)=>{t(i,r),e(i,r)}:n.viewQuery=t}function _O(n,t){let e=n.contentQueries;e?n.contentQueries=(i,r,a)=>{t(i,r,a),e(i,r,a)}:n.contentQueries=t}function yO(n,t){let e=n.hostBindings;e?n.hostBindings=(i,r)=>{t(i,r),e(i,r)}:n.hostBindings=t}function lC(n,t,e,i,r,a,o,s){if(e.firstCreatePass){n.mergedAttrs=Co(n.mergedAttrs,n.attrs);let d=n.tView=zg(2,n,r,a,o,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,n),d.queries=e.queries.embeddedTView(n))}s&&(n.flags|=s),vo(n,!1);let l=xO(e,t,n,i);Xd()&&Bg(e,t,l,n),ko(l,t);let c=OS(l,t,l,n);t[i+it]=c,Hg(t,c),tO(c,n,t)}function wO(n,t,e,i,r,a,o,s,l,c,d){let m=e+it,p;return t.firstCreatePass?(p=Mo(t,m,4,o||null,s||null),df()&&GS(t,n,p,Un(t.consts,c),wS),v0(t,p)):p=t.data[m],lC(p,n,t,e,i,r,a,l),Ks(p)&&fS(t,n,p),c!=null&&Fm(n,p,d),p}function sl(n,t,e,i,r,a,o,s,l,c,d){let m=e+it,p;if(t.firstCreatePass){if(p=Mo(t,m,4,o||null,s||null),c!=null){let h=Un(t.consts,c);p.localNames=[];for(let f=0;f<h.length;f+=2)p.localNames.push(h[f],-1)}}else p=t.data[m];return lC(p,n,t,e,i,r,a,l),c!=null&&Fm(n,p,d),p}function Ut(n,t,e,i,r,a,o,s){let l=me(),c=lt(),d=Un(c.consts,a);return wO(l,c,n,t,e,i,r,d,void 0,o,s),Ut}var xO=SO;function SO(n,t,e,i){return Jd(!0),t[et].createComment("")}var jm=(()=>{class n{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"platform"})}return n})();var Hm=new g(""),Ro=new g(""),eb=new g("USE_PENDING_TASKS",{providedIn:"root",factory:()=>typeof Zone>"u"}),gl=(()=>{class n{_ngZone;registry;_isZoneStable=!0;_callbacks=[];_taskTrackingZone=null;_destroyRef;pendingTasksInternal=u(ai);_usePendingTasks=u(eb);constructor(e,i,r){this._ngZone=e,this.registry=i,Qp()&&(this._destroyRef=u(st,{optional:!0})??void 0),tb||(cC(r),r.addToWindow(i)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone")})}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=!1}}),i,r;this._ngZone.runOutsideAngular(()=>{this._usePendingTasks&&(i=this.pendingTasksInternal.hasPendingTasksObservable.subscribe(()=>{this.isStable()&&this._ngZone.runOutsideAngular(()=>{this._runCallbacksIfReady()})})),r=this._ngZone.onStable.subscribe({next:()=>{T.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=!0,this._runCallbacksIfReady()})}})}),this._destroyRef?.onDestroy(()=>{e.unsubscribe(),i?.unsubscribe(),r.unsubscribe()})}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks&&(!this._usePendingTasks||!this.pendingTasksInternal.hasPendingTasks)}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb()}});else{let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(i=>i.updateCb&&i.updateCb(e)?(clearTimeout(i.timeoutId),!1):!0)}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,i,r){let a=-1;i&&i>0&&(a=setTimeout(()=>{this._callbacks=this._callbacks.filter(o=>o.timeoutId!==a),e()},i)),this._callbacks.push({doneCb:e,timeoutId:a,updateCb:r})}whenStable(e,i,r){if(r&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,i,r),this._runCallbacksIfReady()}registerApplication(e){this.registry.registerApplication(e,this)}unregisterApplication(e){this.registry.unregisterApplication(e)}findProviders(e,i,r){return[]}static \u0275fac=function(i){return new(i||n)(F(T),F(bl),F(Ro))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),bl=(()=>{class n{_applications=new Map;registerApplication(e,i){this._applications.set(e,i)}unregisterApplication(e){this._applications.delete(e)}unregisterAllApplications(){this._applications.clear()}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,i=!0){return tb?.findTestabilityInTree(this,e,i)??null}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"platform"})}return n})();function cC(n){tb=n}var tb,vl=new g("");function dC(){rp(n=>{let t="";throw new y(-600,t)})}var CO=10;function nb(n,t){return Array.isArray(t)?t.reduce(nb,n):v(v({},n),t)}var nn=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=u($n);afterRenderManager=u(Am);zonelessEnabled=u(yo);rootEffectScheduler=u(nm);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new S;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=u(ai);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(se(e=>!e))}constructor(){u(di,{optional:!0})}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{e.unsubscribe()})}_injector=u(Ke);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=z.NULL){return this._injector.get(T).run(()=>{if(He(Pe.BootstrapComponentStart),!this._injector.get(Jg).done){let N="";throw new y(405,N)}let s=Qi(e),l=this._injector.get(ci),c=new Ca(s,l);this.componentTypes.push(e);let{hostElement:d,directives:m,bindings:p}=kO(i),h=d||c.selector,f=c.create(r,[],h,l.injector,m,p),b=f.location.nativeElement,w=f.injector.get(Hm,null);return w?.registerApplication(b),f.onDestroy(()=>{this.detachView(f.hostView),el(this.components,f),w?.unregisterApplication(b)}),this._loadComponent(f),He(Pe.BootstrapComponentEnd,f),f})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){He(Pe.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Tm.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw He(Pe.ChangeDetectionEnd),new y(101,!1);let e=Z(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Z(e),this.afterTick.next(),He(Pe.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(ct,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<CO;){He(Pe.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{He(Pe.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!Ys(r))continue;let a=i&&!this.zonelessEnabled?0:1;MS(r,a),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>Ys(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this)}detachView(e){let i=e;el(this._views,i),i.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(vl,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(e){return this._destroyListeners.push(e),()=>el(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new y(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function kO(n){return n===void 0||typeof n=="string"||n instanceof Element?{hostElement:n}:n}function el(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}function _l(n,t){let e=me(),i=er();if(An(e,i,t)){let r=lt(),a=Zs();if(Lm(a,r,e,n,t))Ii(a)&&vS(e,a.index);else{let s=jn(a,e);eS(e[et],s,null,a.value,n,t,null)}}return _l}function K(n,t,e,i){let r=me(),a=er();if(An(r,a,t)){let o=lt(),s=Zs();YR(s,r,n,t,e,i)}return K}var mg=class{destroy(t){}updateValue(t,e){}swap(t,e){let i=Math.min(t,e),r=Math.max(t,e),a=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,a),this.attach(r,o)}else this.attach(i,a)}move(t,e){this.attach(e,this.detach(t))}};function Af(n,t,e,i,r){return n===e&&Object.is(t,i)?1:Object.is(r(n,t),r(e,i))?-1:0}function DO(n,t,e,i){let r,a,o=0,s=n.length-1,l=void 0;if(Array.isArray(t)){Z(i);let c=t.length-1;for(Z(null);o<=s&&o<=c;){let d=n.at(o),m=t[o],p=Af(o,d,o,m,e);if(p!==0){p<0&&n.updateValue(o,m),o++;continue}let h=n.at(s),f=t[c],b=Af(s,h,c,f,e);if(b!==0){b<0&&n.updateValue(s,f),s--,c--;continue}let w=e(o,d),N=e(s,h),k=e(o,m);if(Object.is(k,N)){let L=e(c,f);Object.is(L,w)?(n.swap(o,s),n.updateValue(s,f),c--,s--):n.move(s,o),n.updateValue(o,m),o++;continue}if(r??=new Cm,a??=s0(n,o,s,e),ug(n,r,o,k))n.updateValue(o,m),o++,s++;else if(a.has(k))r.set(w,n.detach(o)),s--;else{let L=n.create(o,t[o]);n.attach(o,L),o++,s++}}for(;o<=c;)o0(n,r,e,o,t[o]),o++}else if(t!=null){Z(i);let c=t[Symbol.iterator],d=typeof c=="function"?c.call(t):null;if(Z(null),d===null)throw new y(-957,!1);let m=d.next();for(;!m.done&&o<=s;){let p=n.at(o),h=m.value,f=Af(o,p,o,h,e);if(f!==0)f<0&&n.updateValue(o,h),o++,m=d.next();else{r??=new Cm,a??=s0(n,o,s,e);let b=e(o,h);if(ug(n,r,o,b))n.updateValue(o,h),o++,s++,m=d.next();else if(!a.has(b))n.attach(o,n.create(o,h)),o++,s++,m=d.next();else{let w=e(o,p);r.set(w,n.detach(o)),s--}}}for(;!m.done;)o0(n,r,e,n.length,m.value),m=d.next()}for(;o<=s;)n.destroy(n.detach(s--));r?.forEach(c=>{n.destroy(c)})}function ug(n,t,e,i){return t!==void 0&&t.has(i)?(n.attach(e,t.get(i)),t.delete(i),!0):!1}function o0(n,t,e,i,r){if(ug(n,t,i,e(i,r)))n.updateValue(i,r);else{let a=n.create(i,r);n.attach(i,a)}}function s0(n,t,e,i){let r=new Set;for(let a=t;a<=e;a++)r.add(i(a,n.at(a)));return r}var Cm=class{kvMap=new Map;_vMap=void 0;has(t){return this.kvMap.has(t)}delete(t){if(!this.has(t))return!1;let e=this.kvMap.get(t);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(t,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(t),!0}get(t){return this.kvMap.get(t)}set(t,e){if(this.kvMap.has(t)){let i=this.kvMap.get(t);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e)}else this.kvMap.set(t,e)}forEach(t){for(let[e,i]of this.kvMap)if(t(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),t(i,e)}}};function le(n,t,e,i,r,a,o,s){Wn("NgControlFlow");let l=me(),c=lt(),d=Un(c.consts,a);return sl(l,c,n,t,e,i,r,d,256,o,s),ib}function ib(n,t,e,i,r,a,o,s){return Wn("NgControlFlow"),EO(n,t,e,i,r,a,o,s),ib}function EO(n,t,e,i,r,a,o,s){let l=me(),c=lt(),d=Un(c.consts,a);sl(l,c,n,t,e,i,r,d,512,o,s)}function ce(n,t){Wn("NgControlFlow");let e=me(),i=er(),r=e[i]!==dn?e[i]:-1,a=r!==-1?km(e,it+r):void 0,o=0;if(An(e,i,n)){let s=Z(null);try{if(a!==void 0&&FS(a,o),n!==-1){let l=it+n,c=km(e,l),d=gg(e[ae],l),m=BS(c,d,e),p=hl(e,d,t,{dehydratedView:m});pl(c,p,o,Do(d,m))}}finally{Z(s)}}else if(a!==void 0){let s=PS(a,o);s!==void 0&&(s[ht]=t)}}var hg=class{lContainer;$implicit;$index;constructor(t,e,i){this.lContainer=t,this.$implicit=e,this.$index=i}get $count(){return this.lContainer.length-pt}};function Ea(n,t){return t}var pg=class{hasEmptyBlock;trackByFn;liveCollection;constructor(t,e,i){this.hasEmptyBlock=t,this.trackByFn=e,this.liveCollection=i}};function Ia(n,t,e,i,r,a,o,s,l,c,d,m,p){Wn("NgControlFlow");let h=me(),f=lt(),b=l!==void 0,w=me(),N=s?o.bind(w[Qt][ht]):o,k=new pg(b,N);w[it+n]=k,sl(h,f,n+1,t,e,i,r,Un(f.consts,a),256),b&&sl(h,f,n+2,l,c,d,m,Un(f.consts,p),512)}var fg=class extends mg{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(t,e,i){super(),this.lContainer=t,this.hostLView=e,this.templateTNode=i}get length(){return this.lContainer.length-pt}at(t){return this.getLView(t)[ht].$implicit}attach(t,e){let i=e[Tr];this.needsIndexUpdate||=t!==this.length,pl(this.lContainer,e,t,Do(this.templateTNode,i)),IO(this.lContainer,t)}detach(t){return this.needsIndexUpdate||=t!==this.length-1,MO(this.lContainer,t),NO(this.lContainer,t)}create(t,e){let i=vm(this.lContainer,this.templateTNode.tView.ssrId);return hl(this.hostLView,this.templateTNode,new hg(this.lContainer,e,t),{dehydratedView:i})}destroy(t){Rm(t[ae],t)}updateValue(t,e){this.getLView(t)[ht].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let t=0;t<this.length;t++)this.getLView(t)[ht].$index=t}getLView(t){return TO(this.lContainer,t)}};function Ma(n){let t=Z(null),e=Mi();try{let i=me(),r=i[ae],a=i[e],o=e+1,s=km(i,o);if(a.liveCollection===void 0){let c=gg(r,o);a.liveCollection=new fg(s,i,c)}else a.liveCollection.reset();let l=a.liveCollection;if(DO(l,n,a.trackByFn,t),l.updateIndexes(),a.hasEmptyBlock){let c=er(),d=l.length===0;if(An(i,c,d)){let m=e+2,p=km(i,m);if(d){let h=gg(r,m),f=BS(p,h,i),b=hl(i,h,void 0,{dehydratedView:f});pl(p,b,0,Do(h,f))}else r.firstUpdatePass&&v1(p),FS(p,0)}}}finally{Z(t)}}function km(n,t){return n[t]}function IO(n,t){if(n.length<=pt)return;let e=pt+t,i=n[e];i&&ER(i)}function MO(n,t){if(n.length<=pt)return;let e=pt+t,i=n[e];i&&DR(i)}function NO(n,t){return rl(n,t)}function TO(n,t){return PS(n,t)}function gg(n,t){return Hd(n,t)}function he(n,t,e){let i=me(),r=er();if(An(i,r,t)){let a=lt(),o=Zs();qR(o,i,n,t,i[et],e)}return he}function bg(n,t,e,i,r){Lm(t,n,e,r?"class":"style",i)}function _(n,t,e,i){let r=me(),a=r[ae],o=n+it,s=a.firstCreatePass?qS(o,r,2,t,wS,df(),e,i):a.data[o];if(Ii(s)){let l=r[ri].tracingService;if(l&&l.componentCreate){let c=a.data[s.directiveStart+s.componentOffset];return l.componentCreate(jS(c),()=>(l0(n,t,r,s,i),_))}}return l0(n,t,r,s,i),_}function l0(n,t,e,i,r){if(xS(i,e,n,t,mC),Ks(i)){let a=e[ae];fS(a,e,i),$0(a,i,e)}r!=null&&Fm(e,i)}function x(){let n=lt(),t=jt(),e=SS(t);return n.firstCreatePass&&KS(n,e),uf(e)&&hf(),cf(),e.classesWithoutHost!=null&&bA(e)&&bg(n,e,me(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&vA(e)&&bg(n,e,me(),e.stylesWithoutHost,!1),x}function J(n,t,e,i){return _(n,t,e,i),x(),J}function rt(n,t,e,i){let r=me(),a=r[ae],o=n+it,s=a.firstCreatePass?P1(o,a,2,t,e,i):a.data[o];return xS(s,r,n,t,mC),i!=null&&Fm(r,s),rt}function dt(){let n=jt(),t=SS(n);return uf(t)&&hf(),cf(),dt}function wn(n,t,e,i){return rt(n,t,e,i),dt(),wn}var mC=(n,t,e,i,r)=>(Jd(!0),Z0(t[et],i,wf()));function xn(){return me()}function Xt(n,t,e){let i=me(),r=er();if(An(i,r,t)){let a=lt(),o=Zs();gS(o,i,n,t,i[et],e)}return Xt}function ee(n,t,e){let i=me(),r=lt(),a=jt();return AO(r,i,i[et],a,n,t,e),ee}function yl(n,t,e){let i=me(),r=lt(),a=jt();return(a.type&3||e)&&US(a,r,i,e,i[et],n,t,mm(a,i,t)),yl}function AO(n,t,e,i,r,a,o){let s=!0,l=null;if((i.type&3||o)&&(l??=mm(i,t,a),US(i,n,t,o,e,r,a,l)&&(s=!1)),s){let c=i.outputs?.[r],d=i.hostDirectiveOutputs?.[r];if(d&&d.length)for(let m=0;m<d.length;m+=2){let p=d[m],h=d[m+1];l??=mm(i,t,a),Xx(i,t,p,h,r,l)}if(c&&c.length)for(let m of c)l??=mm(i,t,a),Xx(i,t,m,r,r,l)}}function xe(n=1){return yx(n)}function RO(n,t){let e=null,i=pR(n);for(let r=0;r<t.length;r++){let a=t[r];if(a==="*"){e=r;continue}if(i===null?iS(n,a,!0):bR(i,a))return r}return e}function Se(n){let t=me()[Qt][zt];if(!t.projection){let e=n?n.length:1,i=t.projection=qw(e,null),r=i.slice(),a=t.child;for(;a!==null;){if(a.type!==128){let o=n?RO(a,n):0;o!==null&&(r[o]?r[o].projectionNext=a:i[o]=a,r[o]=a)}a=a.next}}}function W(n,t=0,e,i,r,a){let o=me(),s=lt(),l=i?n+1:null;l!==null&&sl(o,s,l,i,r,a,null,e);let c=Mo(s,it+n,16,null,e||null);c.projection===null&&(c.projection=t),gf();let m=!o[Tr]||mf();o[Qt][zt].projection[c.projection]===null&&l!==null?OO(o,s,l):m&&!Mm(c)&&LR(s,o,c)}function OO(n,t,e){let i=it+e,r=t.data[i],a=n[i],o=vm(a,r.tView.ssrId),s=hl(n,r,void 0,{dehydratedView:o});pl(a,s,0,Do(r,o))}function Et(n,t,e,i){return tC(n,t,e,i),Et}function Fe(n,t,e){return eC(n,t,e),Fe}function B(n){let t=me(),e=lt(),i=Yd();Qs(i+1);let r=qg(e,i);if(n.dirty&&nx(t)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let a=iC(t,i);n.reset(a,N0),n.notifyOnChanges()}return!0}return!1}function V(){return Wg(me(),Yd())}function Um(n,t,e,i,r){return aC(t,tC(n,e,i,r)),Um}function $m(n,t,e,i){return aC(n,eC(t,e,i)),$m}function Gm(n=1){Qs(Yd()+n)}function mt(n){let t=dx();return Ud(t,it+n)}function om(n,t){return n<<17|t<<2}function ka(n){return n>>17&32767}function PO(n){return(n&2)==2}function FO(n,t){return n&131071|t<<17}function vg(n){return n|2}function Eo(n){return(n&131068)>>2}function Rf(n,t){return n&-131069|t<<2}function LO(n){return(n&1)===1}function _g(n){return n|1}function BO(n,t,e,i,r,a){let o=a?t.classBindings:t.styleBindings,s=ka(o),l=Eo(o);n[i]=e;let c=!1,d;if(Array.isArray(e)){let m=e;d=m[1],(d===null||uo(m,d)>0)&&(c=!0)}else d=e;if(r)if(l!==0){let p=ka(n[s+1]);n[i+1]=om(p,s),p!==0&&(n[p+1]=Rf(n[p+1],i)),n[s+1]=FO(n[s+1],i)}else n[i+1]=om(s,0),s!==0&&(n[s+1]=Rf(n[s+1],i)),s=i;else n[i+1]=om(l,0),s===0?s=i:n[l+1]=Rf(n[l+1],i),l=i;c&&(n[i+1]=vg(n[i+1])),c0(n,d,i,!0),c0(n,d,i,!1),VO(t,d,n,i,a),o=om(s,l),a?t.classBindings=o:t.styleBindings=o}function VO(n,t,e,i,r){let a=r?n.residualClasses:n.residualStyles;a!=null&&typeof t=="string"&&uo(a,t)>=0&&(e[i+1]=_g(e[i+1]))}function c0(n,t,e,i){let r=n[e+1],a=t===null,o=i?ka(r):Eo(r),s=!1;for(;o!==0&&(s===!1||a);){let l=n[o],c=n[o+1];zO(l,t)&&(s=!0,n[o+1]=i?_g(c):vg(c)),o=i?ka(c):Eo(c)}s&&(n[e+1]=i?vg(r):_g(r))}function zO(n,t){return n===null||t==null||(Array.isArray(n)?n[1]:n)===t?!0:Array.isArray(n)&&typeof t=="string"?uo(n,t)>=0:!1}var si={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function jO(n){return n.substring(si.key,si.keyEnd)}function HO(n){return UO(n),uC(n,hC(n,0,si.textEnd))}function uC(n,t){let e=si.textEnd;return e===t?-1:(t=si.keyEnd=$O(n,si.key=t,e),hC(n,t,e))}function UO(n){si.key=0,si.keyEnd=0,si.value=0,si.valueEnd=0,si.textEnd=n.length}function hC(n,t,e){for(;t<e&&n.charCodeAt(t)<=32;)t++;return t}function $O(n,t,e){for(;t<e&&n.charCodeAt(t)>32;)t++;return t}function j(n,t){return WO(n,t,null,!0),j}function It(n){qO(JO,GO,n,!0)}function GO(n,t){for(let e=HO(t);e>=0;e=uC(t,e))Vd(n,jO(t),!0)}function WO(n,t,e,i){let r=me(),a=lt(),o=qd(2);if(a.firstUpdatePass&&fC(a,n,o,i),t!==dn&&An(r,o,t)){let s=a.data[Mi()];gC(a,s,r,r[et],n,r[o+1]=tP(t,e),i,o)}}function qO(n,t,e,i){let r=lt(),a=qd(2);r.firstUpdatePass&&fC(r,null,a,i);let o=me();if(e!==dn&&An(o,a,e)){let s=r.data[Mi()];if(bC(s,i)&&!pC(r,a)){let l=i?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=Rd(l,e||"")),bg(r,s,o,e,i)}else eP(r,s,o,o[et],o[a+1],o[a+1]=XO(n,t,e),i,a)}}function pC(n,t){return t>=n.expandoStartIndex}function fC(n,t,e,i){let r=n.data;if(r[e+1]===null){let a=r[Mi()],o=pC(n,e);bC(a,i)&&t===null&&!o&&(t=!1),t=KO(r,a,t,i),BO(r,a,t,e,o,i)}}function KO(n,t,e,i){let r=gx(n),a=i?t.residualClasses:t.residualStyles;if(r===null)(i?t.classBindings:t.styleBindings)===0&&(e=Of(null,n,t,e,i),e=ll(e,t.attrs,i),a=null);else{let o=t.directiveStylingLast;if(o===-1||n[o]!==r)if(e=Of(r,n,t,e,i),a===null){let l=YO(n,t,i);l!==void 0&&Array.isArray(l)&&(l=Of(null,n,t,l[1],i),l=ll(l,t.attrs,i),QO(n,t,i,l))}else a=ZO(n,t,i)}return a!==void 0&&(i?t.residualClasses=a:t.residualStyles=a),e}function YO(n,t,e){let i=e?t.classBindings:t.styleBindings;if(Eo(i)!==0)return n[ka(i)]}function QO(n,t,e,i){let r=e?t.classBindings:t.styleBindings;n[ka(r)]=i}function ZO(n,t,e){let i,r=t.directiveEnd;for(let a=1+t.directiveStylingLast;a<r;a++){let o=n[a].hostAttrs;i=ll(i,o,e)}return ll(i,t.attrs,e)}function Of(n,t,e,i,r){let a=null,o=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<o&&(a=t[s],i=ll(i,a.hostAttrs,r),a!==n);)s++;return n!==null&&(e.directiveStylingLast=s),i}function ll(n,t,e){let i=e?1:2,r=-1;if(t!==null)for(let a=0;a<t.length;a++){let o=t[a];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),Vd(n,o,e?!0:t[++a]))}return n===void 0?null:n}function XO(n,t,e){if(e==null||e==="")return tn;let i=[],r=Tn(e);if(Array.isArray(r))for(let a=0;a<r.length;a++)n(i,r[a],!0);else if(r instanceof Set)for(let a of r)n(i,a,!0);else if(typeof r=="object")for(let a in r)Object.hasOwn(r,a)&&n(i,a,r[a]);else typeof r=="string"&&t(i,r);return i}function JO(n,t,e){let i=String(t);i!==""&&!i.includes(" ")&&Vd(n,i,e)}function eP(n,t,e,i,r,a,o,s){r===dn&&(r=tn);let l=0,c=0,d=0<r.length?r[0]:null,m=0<a.length?a[0]:null;for(;d!==null||m!==null;){let p=l<r.length?r[l+1]:void 0,h=c<a.length?a[c+1]:void 0,f=null,b;d===m?(l+=2,c+=2,p!==h&&(f=m,b=h)):m===null||d!==null&&d<m?(l+=2,f=d):(c+=2,f=m,b=h),f!==null&&gC(n,t,e,i,f,b,o,s),d=l<r.length?r[l]:null,m=c<a.length?a[c]:null}}function gC(n,t,e,i,r,a,o,s){if(!(t.type&3))return;let l=n.data,c=l[s+1],d=LO(c)?d0(l,t,e,r,Eo(c),o):void 0;if(!Dm(d)){Dm(a)||PO(c)&&(a=d0(l,null,e,r,s,o));let m=nf(Mi(),e);VR(i,o,m,r,a)}}function d0(n,t,e,i,r,a){let o=t===null,s;for(;r>0;){let l=n[r],c=Array.isArray(l),d=c?l[1]:l,m=d===null,p=e[r+1];p===dn&&(p=m?tn:void 0);let h=m?zd(p,i):d===i?p:void 0;if(c&&!Dm(h)&&(h=zd(l,i)),Dm(h)&&(s=h,o))return s;let f=n[r+1];r=o?ka(f):Eo(f)}if(t!==null){let l=a?t.residualClasses:t.residualStyles;l!=null&&(s=zd(l,i))}return s}function Dm(n){return n!==void 0}function tP(n,t){return n==null||n===""||(typeof t=="string"?n=Tn(n)+t:typeof n=="object"&&(n=zs(Tn(n)))),n}function bC(n,t){return(n.flags&(t?8:16))!==0}function $(n,t=""){let e=me(),i=lt(),r=n+it,a=i.firstCreatePass?Mo(i,r,1,t,null):i.data[r],o=nP(i,e,a,t);e[r]=o,Xd()&&Bg(i,e,o,a),vo(a,!1)}var nP=(n,t,e,i)=>(Jd(!0),iR(t[et],i));function vC(n,t,e,i=""){return An(n,er(),e)?t+Zi(e)+i:dn}function iP(n,t,e,i,r,a,o,s,l,c=""){let d=mx(),m=S1(n,d,e,r,o,l);return qd(4),m?t+Zi(e)+i+Zi(r)+a+Zi(o)+s+Zi(l)+c:dn}function $t(n){return ut("",n),$t}function ut(n,t,e){let i=me(),r=vC(i,n,t,e);return r!==dn&&_C(i,Mi(),r),ut}function Wm(n,t,e,i,r,a,o,s,l){let c=me(),d=iP(c,n,t,e,i,r,a,o,s,l);return d!==dn&&_C(c,Mi(),d),Wm}function _C(n,t,e){let i=nf(t,n);rR(n[et],i,e)}function wl(n){return An(me(),er(),n)?Zi(n):dn}function rb(n,t,e=""){return vC(me(),n,t,e)}function m0(n,t,e){let i=lt();i.firstCreatePass&&yC(t,i.data,i.blueprint,Ji(n),e)}function yC(n,t,e,i,r){if(n=qt(n),Array.isArray(n))for(let a=0;a<n.length;a++)yC(n[a],t,e,i,r);else{let a=lt(),o=me(),s=jt(),l=ua(n)?n:qt(n.provide),c=Yp(n),d=s.providerIndexes&1048575,m=s.directiveStart,p=s.providerIndexes>>20;if(ua(n)||!n.multi){let h=new Sa(c,r,Ze,null),f=Ff(l,t,r?d:d+p,m);f===-1?(Vf(gm(s,o),a,l),Pf(a,n,t.length),t.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(h),o.push(h)):(e[f]=h,o[f]=h)}else{let h=Ff(l,t,d+p,m),f=Ff(l,t,d,d+p),b=h>=0&&e[h],w=f>=0&&e[f];if(r&&!w||!r&&!b){Vf(gm(s,o),a,l);let N=oP(r?aP:rP,e.length,r,i,c,n);!r&&w&&(e[f].providerFactory=N),Pf(a,n,t.length,0),t.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(N),o.push(N)}else{let N=wC(e[r?f:h],c,!r&&i);Pf(a,n,h>-1?h:f,N)}!r&&i&&w&&e[f].componentProviders++}}}function Pf(n,t,e,i){let r=ua(t),a=Xw(t);if(r||a){let l=(a?qt(t.useClass):t).prototype.ngOnDestroy;if(l){let c=n.destroyHooks||(n.destroyHooks=[]);if(!r&&t.multi){let d=c.indexOf(e);d===-1?c.push(e,[i,l]):c[d+1].push(i,l)}else c.push(e,l)}}}function wC(n,t,e){return e&&n.componentProviders++,n.multi.push(t)-1}function Ff(n,t,e,i){for(let r=e;r<i;r++)if(t[r]===n)return r;return-1}function rP(n,t,e,i,r){return yg(this.multi,[])}function aP(n,t,e,i,r){let a=this.multi,o;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=tl(i,i[ae],this.providerFactory.index,r);o=l.slice(0,s),yg(a,o);for(let c=s;c<l.length;c++)o.push(l[c])}else o=[],yg(a,o);return o}function yg(n,t){for(let e=0;e<n.length;e++){let i=n[e];t.push(i())}return t}function oP(n,t,e,i,r,a){let o=new Sa(n,e,Ze,null);return o.multi=[],o.index=t,o.componentProviders=0,wC(o,r,i&&!e),o}function Le(n,t){return e=>{e.providersResolver=(i,r)=>m0(i,r?r(n):n,!1),t&&(e.viewProvidersResolver=(i,r)=>m0(i,r?r(t):t,!0))}}function xC(n,t){let e=n[t];return e===dn?void 0:e}function sP(n,t,e,i,r,a){let o=t+e;return An(n,o,r)?HS(n,o+1,a?i.call(a,r):i(r)):xC(n,o+1)}function lP(n,t,e,i,r,a,o){let s=t+e;return ig(n,s,r,a)?HS(n,s+2,o?i.call(o,r,a):i(r,a)):xC(n,s+2)}function Oo(n,t){let e=lt(),i,r=n+it;e.firstCreatePass?(i=cP(t,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let a=i.factory||(i.factory=Ir(i.type,!0)),o,s=cn(Ze);try{let l=fm(!1),c=a();return fm(l),rf(e,me(),r,c),c}finally{cn(s)}}function cP(n,t){if(t)for(let e=t.length-1;e>=0;e--){let i=t[e];if(n===i.name)return i}}function xl(n,t,e){let i=n+it,r=me(),a=Ud(r,i);return SC(r,i)?sP(r,vf(),t,a.transform,e,a):a.transform(e)}function ab(n,t,e,i){let r=n+it,a=me(),o=Ud(a,r);return SC(a,r)?lP(a,vf(),t,o.transform,e,i,o):o.transform(e,i)}function SC(n,t){return n[ae].data[t].pure}function Sl(n,t){return Bm(n,t)}var CC=(()=>{class n{applicationErrorHandler=u($n);appRef=u(nn);taskService=u(ai);ngZone=u(T);zonelessEnabled=u(yo);tracing=u(di,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new pe;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(u(tm,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?Sx:Cf;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.applicationErrorHandler(i)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function kC(){return[{provide:ti,useExisting:CC},{provide:T,useClass:Vs},{provide:yo,useValue:!0}]}var ob=(()=>{class n{compileModuleSync(e){return new ol(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function rn(n,t){return Is(n,t?.equal)}function Te(n){return sw(n)}function RC(n,t){let e=Object.create(p0);e.value=n,e.transformFn=t?.transform;function i(){if(xr(e),e.value===wg){let r=null;throw new y(-950,r)}return e.value}return i[Vt]=e,i}var Rn=class{attributeName;constructor(t){this.attributeName=t}__NG_ELEMENT_ID__=()=>Em(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}},OC=(()=>{let n=new g("");return n.__NG_ELEMENT_ID__=t=>{let e=jt();if(e===null)throw new y(-204,!1);if(e.type&2)return e.value;if(t&8)return null;throw new y(-204,!1)},n})();function ub(n){return CP(n)?n.default:n}function CP(n){return n&&typeof n=="object"&&"default"in n}function DC(n,t){return RC(n,t)}function kP(n){return RC(wg,n)}var Po=(DC.required=kP,DC);function EC(n,t){return Kg(t)}function DP(n,t){return Yg(t)}var kl=(EC.required=DP,EC);function IC(n,t){return Kg(t)}function EP(n,t){return Yg(t)}var PC=(IC.required=EP,IC);var FC=(()=>{class n{constructor(e){}static \u0275fac=function(i){return new(i||n)(F(nn))};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var IP=1e4;var jY=IP-1e3;var Ae=(()=>{class n{static __NG_ELEMENT_ID__=MP}return n})();function MP(n){return NP(jt(),me(),(n&16)===16)}function NP(n,t,e){if(Ii(n)&&!e){let i=Hn(n.index,t);return new Br(i,i)}else if(n.type&175){let i=t[Qt];return new Br(i,t)}return null}var TP=(()=>{class n{zone=u(T);changeDetectionScheduler=u(ti);applicationRef=u(nn);applicationErrorHandler=u($n);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.applicationRef._runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick()}catch(e){this.applicationErrorHandler(e)}})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),AP=new g("",{factory:()=>!1});function RP({ngZoneFactory:n,scheduleInRootZone:t}){return n??=()=>new T(te(v({},BC()),{scheduleInRootZone:t})),[{provide:yo,useValue:!1},{provide:T,useFactory:n},{provide:Nr,multi:!0,useFactory:()=>{let e=u(TP,{optional:!0});return()=>e.initialize()}},{provide:Nr,multi:!0,useFactory:()=>{let e=u(OP);return()=>{e.initialize()}}},{provide:tm,useValue:t??Sf}]}function LC(n){let t=n?.scheduleInRootZone,e=RP({ngZoneFactory:()=>{let i=BC(n);return i.scheduleInRootZone=t,i.shouldCoalesceEventChangeDetection&&Wn("NgZone_CoalesceEvent"),new T(i)},scheduleInRootZone:t});return ki([{provide:AP,useValue:!0},e])}function BC(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var OP=(()=>{class n{subscription=new pe;initialized=!1;zone=u(T);pendingTasks=u(ai);initialize(){if(this.initialized)return;this.initialized=!0;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{T.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{T.assertInAngularZone(),e??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function PP(n,t,e){let i=new ol(e);return Promise.resolve(i)}var Km=new g(""),FP=new g("");function qm(n){return!n.moduleRef}function LP(n){let t=qm(n)?n.r3Injector:n.moduleRef.injector,e=t.get(T);return e.run(()=>{qm(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=t.get($n),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i})}),qm(n)){let o=()=>t.destroy(),s=n.platformInjector.get(Km);s.add(o),t.onDestroy(()=>{r.unsubscribe(),s.delete(o)})}else{let o=()=>n.moduleRef.destroy(),s=n.platformInjector.get(Km);s.add(o),n.moduleRef.onDestroy(()=>{el(n.allPlatformModules,n.moduleRef),r.unsubscribe(),s.delete(o)})}let a=(o,s)=>{if(!t.destroyed){if(!t.get(FP,!0)){s?.();return}o()}};return VP(i,e,t,()=>{let o=t.get(ai),s=o.add(),l=t.get(Jg);if(qm(n)){let c=t.get(nn);return l.runInitializers(),l.donePromise.then(()=>(a(()=>{n.rootComponent!==void 0&&c.bootstrap(n.rootComponent)}),c)).finally(()=>{o.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(a(()=>VC?.(n.moduleRef,n.allPlatformModules),()=>n.allPlatformModules.push(n.moduleRef)),n.moduleRef)).finally(()=>{o.remove(s)})})})}var VC;function MC(){VC=BP}function BP(n,t){let e=n.injector.get(nn);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>e.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(e);else throw new y(-403,!1);t.push(n)}function VP(n,t,e,i){try{let r=i();return or(r)?r.catch(a=>{throw e.destroyed||t.runOutsideAngular(()=>n(a)),a}):r}catch(r){throw e.destroyed||t.runOutsideAngular(()=>n(r)),r}}var zC=(()=>{class n{_injector;_modules=[];_destroyListeners=[];_destroyed=!1;constructor(e){this._injector=e}bootstrapModuleFactory(e,i){let r=[kC(),...i?.applicationProviders??[],Ex],a=Zg(e.moduleType,this.injector,r);return MC(),LP({moduleRef:a,allPlatformModules:this._modules,platformInjector:this.injector})}bootstrapModule(e,i=[]){let r=nb({},i);MC();let a=this._destroyed;return PP(this.injector,r,e).then(o=>{if(!a&&this._destroyed){let s=Zg(o.moduleType,this.injector,[]);return s.destroy(),s}return this.bootstrapModuleFactory(o,r)})}onDestroy(e){this._destroyListeners.push(e)}get injector(){return this._injector}destroy(){if(this._destroyed)throw new y(404,!1);this._modules.slice().forEach(i=>i.destroy()),this._destroyListeners.forEach(i=>i());let e=this._injector.get(Km,null);e&&(e.forEach(i=>i()),e.clear()),this._destroyed=!0}get destroyed(){return this._destroyed}static \u0275fac=function(i){return new(i||n)(F(z))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"platform"})}return n})();var hb=null;function zP(n){if(fb())throw new y(400,!1);dC(),hb=n;let t=n.get(zC);return UP(n),t}function pb(n,t,e=[]){let i=`Platform: ${t}`,r=new g(i);return(a=[])=>{let o=fb();if(!o){let s=[...e,...a,{provide:r,useValue:!0}];o=n?.(s)??zP(jP(s,i))}return HP(r)}}function jP(n=[],t){return z.create({name:t,providers:[{provide:Gs,useValue:"platform"},{provide:Km,useValue:new Set([()=>hb=null])},...n]})}function HP(n){let t=fb();if(!t)throw new y(-401,!1);return t}function fb(){return hb?.get(zC)??null}function UP(n){let t=n.get(em,null);Dt(n,()=>{t?.forEach(e=>e())})}function H(n){return typeof n=="boolean"?n:n!=null&&n!=="false"}function Ft(n,t=NaN){return!isNaN(parseFloat(n))&&!isNaN(Number(n))?Number(n):t}var sb=Symbol("NOT_SET"),jC=new Set,$P=te(v({},Ja),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:sb,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(n){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==sb&&!Za(this))return this.signal;try{for(let r of this.cleanup??jC)r()}finally{this.cleanup?.clear()}let t=[];n!==void 0&&t.push(n),t.push(this.registerCleanupFn);let e=Sr(this),i;try{i=this.userFn.apply(null,t)}finally{Jr(this,e)}return(this.value===sb||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),lb=class extends nl{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(t,e,i,r,a,o=null,s){super(t,[void 0,void 0,void 0,void 0],i,!1,a.get(st),o),this.scheduler=r;for(let l of Pg){let c=e[l];if(c===void 0)continue;let d=Object.create($P);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(xr(d),d.value),d.signal[Vt]=d,d.registerCleanupFn=m=>(d.cleanup??=new Set).add(m),this.nodes[l]=d,this.hooks[l]=m=>d.phaseFn(m)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();super.destroy();for(let t of this.nodes)if(t)try{for(let e of t.cleanup??jC)e()}finally{Cr(t)}}};function gb(n,t){let e=t?.injector??u(z),i=e.get(ti),r=e.get(Am),a=e.get(di,null,{optional:!0});r.impl??=e.get(Fg);let o=n;typeof o=="function"&&(o={mixedReadWrite:n});let s=e.get(_o,null,{optional:!0}),l=new lb(r.impl,[o.earlyRead,o.write,o.mixedReadWrite,o.read],s?.view,i,e,a?.snapshot(null),void 0);return r.impl.register(l),l}var HC=pb(null,"core",[]);function Ym(n,t){let e=Qi(n),i=t.elementInjector||ho(),a=new Ca(e).create(i,t.projectableNodes,t.hostElement,t.environmentInjector,t.directives,t.bindings);return t.onError&&(a.hostView._lView[go]=t.onError),a}function bb(n){let t=Qi(n);if(!t)return null;let e=new Ca(t);return{get selector(){return e.selector},get type(){return e.componentType},get inputs(){return e.inputs},get outputs(){return e.outputs},get ngContentSelectors(){return e.ngContentSelectors},get isStandalone(){return t.standalone}}}var UC=null;function On(){return UC}function vb(n){UC??=n}var Dl=class{},sr=(()=>{class n{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:()=>u($C),providedIn:"platform"})}return n})(),_b=new g(""),$C=(()=>{class n extends sr{_location;_history;_doc=u(G);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return On().getBaseHref(this._doc)}onPopState(e){let i=On().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,!1),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=On().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,!1),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){(r===""?this.href:new URL(r,this._doc.baseURI).href)===this.href?this._history.replaceState(e,i):this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:()=>new n,providedIn:"platform"})}return n})();function Qm(n,t){return n?t?n.endsWith("/")?t.startsWith("/")?n+t.slice(1):n+t:t.startsWith("/")?n+t:`${n}/${t}`:n:t}function GC(n){let t=n.search(/#|\?|$/);return n[t-1]==="/"?n.slice(0,t-1)+n.slice(t):n}function mi(n){return n&&n[0]!=="?"?`?${n}`:n}var lr=(()=>{class n{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:()=>u(Xm),providedIn:"root"})}return n})(),Zm=new g(""),Xm=(()=>{class n extends lr{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??u(G).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Qm(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+mi(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,a){let o=this.prepareExternalUrl(r+mi(a));this._platformLocation.pushState(e,i,o)}replaceState(e,i,r,a){let o=this.prepareExternalUrl(r+mi(a));this._platformLocation.replaceState(e,i,o)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||n)(F(sr),F(Zm,8))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Ri=(()=>{class n{_subject=new S;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=qP(GC(WC(i))),this._locationStrategy.onPopState(r=>{let a={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(a.hasUAVisualTransition=!0),this._subject.next(a)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+mi(i))}normalize(e){return n.stripTrailingSlash(WP(this._basePath,WC(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+mi(i)),r)}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+mi(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=mi;static joinWithSlash=Qm;static stripTrailingSlash=GC;static \u0275fac=function(i){return new(i||n)(F(lr))};static \u0275prov=X({token:n,factory:()=>GP(),providedIn:"root"})}return n})();function GP(){return new Ri(F(lr))}function WP(n,t){if(!n||!t.startsWith(n))return t;let e=t.substring(n.length);return e===""||["/",";","?","#"].includes(e[0])?e:t}function WC(n){return n.replace(/\/index\.html$/,"")}function qP(n){if(new RegExp("^(https?:)?//").test(n)){let[,e]=n.split(/\/\/[^\/]+/);return e}return n}var kb=(()=>{class n extends lr{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,i!=null&&(this._baseHref=i)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let i=this._platformLocation.hash??"#";return i.length>0?i.substring(1):i}prepareExternalUrl(e){let i=Qm(this._baseHref,e);return i.length>0?"#"+i:i}pushState(e,i,r,a){let o=this.prepareExternalUrl(r+mi(a))||this._platformLocation.pathname;this._platformLocation.pushState(e,i,o)}replaceState(e,i,r,a){let o=this.prepareExternalUrl(r+mi(a))||this._platformLocation.pathname;this._platformLocation.replaceState(e,i,o)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||n)(F(sr),F(Zm,8))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})();var Db=(function(n){return n[n.Decimal=0]="Decimal",n[n.Percent=1]="Percent",n[n.Currency=2]="Currency",n[n.Scientific=3]="Scientific",n})(Db||{});var an=(function(n){return n[n.Format=0]="Format",n[n.Standalone=1]="Standalone",n})(an||{}),Ue=(function(n){return n[n.Narrow=0]="Narrow",n[n.Abbreviated=1]="Abbreviated",n[n.Wide=2]="Wide",n[n.Short=3]="Short",n})(Ue||{}),Sn=(function(n){return n[n.Short=0]="Short",n[n.Medium=1]="Medium",n[n.Long=2]="Long",n[n.Full=3]="Full",n})(Sn||{}),un={Decimal:0,Group:1,List:2,PercentSign:3,PlusSign:4,MinusSign:5,Exponential:6,SuperscriptingExponent:7,PerMille:8,Infinity:9,NaN:10,TimeSeparator:11,CurrencyDecimal:12,CurrencyGroup:13};function YC(n){return yn(n)[wt.LocaleId]}function QC(n,t,e){let i=yn(n),r=[i[wt.DayPeriodsFormat],i[wt.DayPeriodsStandalone]],a=qn(r,t);return qn(a,e)}function ZC(n,t,e){let i=yn(n),r=[i[wt.DaysFormat],i[wt.DaysStandalone]],a=qn(r,t);return qn(a,e)}function XC(n,t,e){let i=yn(n),r=[i[wt.MonthsFormat],i[wt.MonthsStandalone]],a=qn(r,t);return qn(a,e)}function JC(n,t){let i=yn(n)[wt.Eras];return qn(i,t)}function El(n,t){let e=yn(n);return qn(e[wt.DateFormat],t)}function Il(n,t){let e=yn(n);return qn(e[wt.TimeFormat],t)}function Ml(n,t){let i=yn(n)[wt.DateTimeFormat];return qn(i,t)}function Oi(n,t){let e=yn(n),i=e[wt.NumberSymbols][t];if(typeof i>"u"){if(t===un.CurrencyDecimal)return e[wt.NumberSymbols][un.Decimal];if(t===un.CurrencyGroup)return e[wt.NumberSymbols][un.Group]}return i}function ek(n,t){return yn(n)[wt.NumberFormats][t]}function tk(n){if(!n[wt.ExtraData])throw new y(2303,!1)}function nk(n){let t=yn(n);return tk(t),(t[wt.ExtraData][2]||[]).map(i=>typeof i=="string"?yb(i):[yb(i[0]),yb(i[1])])}function ik(n,t,e){let i=yn(n);tk(i);let r=[i[wt.ExtraData][0],i[wt.ExtraData][1]],a=qn(r,t)||[];return qn(a,e)||[]}function qn(n,t){for(let e=t;e>-1;e--)if(typeof n[e]<"u")return n[e];throw new y(2304,!1)}function yb(n){let[t,e]=n.split(":");return{hours:+t,minutes:+e}}var KP=/^(\d{4,})-?(\d\d)-?(\d\d)(?:T(\d\d)(?::?(\d\d)(?::?(\d\d)(?:\.(\d+))?)?)?(Z|([+-])(\d\d):?(\d\d))?)?$/,Jm=Object.create(null),YP=/((?:[^BEGHLMOSWYZabcdhmswyz']+)|(?:'(?:[^']|'')*')|(?:G{1,5}|y{1,4}|Y{1,4}|M{1,5}|L{1,5}|w{1,2}|W{1}|d{1,2}|E{1,6}|c{1,6}|a{1,5}|b{1,5}|B{1,5}|h{1,2}|H{1,2}|m{1,2}|s{1,2}|S{1,3}|z{1,4}|Z{1,5}|O{1,4}))([\s\S]*)/,QP=256;function rk(n,t,e,i){let r=oF(n);ZP(t),t=cr(e,t)||t;let o=[],s;for(;t;)if(s=YP.exec(t),s){o=o.concat(s.slice(1));let d=o.pop();if(!d)break;t=d}else{o.push(t);break}let l=r.getTimezoneOffset();i&&(l=ok(i,l),r=aF(r,i));let c="";return o.forEach(d=>{let m=iF(d);c+=m?m(r,e,l):d==="''"?"'":d.replace(/(^'|'$)/g,"").replace(/''/g,"'")}),c}function ZP(n){if(n.length>QP)throw new y(2300,!1)}function ru(n,t,e){let i=new Date(0);return i.setFullYear(n,t,e),i.setHours(0,0,0),i}function cr(n,t){let e=YC(n);if(Jm[e]??=Object.create(null),Jm[e][t])return Jm[e][t];let i="";switch(t){case"shortDate":i=El(n,Sn.Short);break;case"mediumDate":i=El(n,Sn.Medium);break;case"longDate":i=El(n,Sn.Long);break;case"fullDate":i=El(n,Sn.Full);break;case"shortTime":i=Il(n,Sn.Short);break;case"mediumTime":i=Il(n,Sn.Medium);break;case"longTime":i=Il(n,Sn.Long);break;case"fullTime":i=Il(n,Sn.Full);break;case"short":let r=cr(n,"shortTime"),a=cr(n,"shortDate");i=eu(Ml(n,Sn.Short),[r,a]);break;case"medium":let o=cr(n,"mediumTime"),s=cr(n,"mediumDate");i=eu(Ml(n,Sn.Medium),[o,s]);break;case"long":let l=cr(n,"longTime"),c=cr(n,"longDate");i=eu(Ml(n,Sn.Long),[l,c]);break;case"full":let d=cr(n,"fullTime"),m=cr(n,"fullDate");i=eu(Ml(n,Sn.Full),[d,m]);break}return i&&(Jm[e][t]=i),i}function eu(n,t){return t&&(n=n.replace(/\{([^}]+)}/g,function(e,i){return Object.hasOwn(t,i)?t[i]:e})),n}function ui(n,t,e="-",i,r){let a="";(n<0||r&&n<=0)&&(r?n=-n+1:(n=-n,a=e));let o=String(n);for(;o.length<t;)o="0"+o;return i&&(o=o.slice(o.length-t)),a+o}function XP(n,t){return ui(n,3).substring(0,t)}function Mt(n,t,e=0,i=!1,r=!1){return function(a,o){let s=JP(n,a);if((e>0||s>-e)&&(s+=e),n===3)s===0&&e===-12&&(s=12);else if(n===6)return XP(s,t);let l=Oi(o,un.MinusSign);return ui(s,t,l,i,r)}}function JP(n,t){switch(n){case 0:return t.getFullYear();case 1:return t.getMonth();case 2:return t.getDate();case 3:return t.getHours();case 4:return t.getMinutes();case 5:return t.getSeconds();case 6:return t.getMilliseconds();case 7:return t.getDay();default:throw new y(2301,!1)}}function tt(n,t,e=an.Format,i=!1){return function(r,a){return eF(r,a,n,t,e,i)}}function eF(n,t,e,i,r,a){switch(e){case 2:return XC(t,r,i)[n.getMonth()];case 1:return ZC(t,r,i)[n.getDay()];case 0:let o=n.getHours(),s=n.getMinutes();if(a){let c=nk(t),d=ik(t,r,i),m=c.findIndex(p=>{if(Array.isArray(p)){let[h,f]=p,b=o>=h.hours&&s>=h.minutes,w=o<f.hours||o===f.hours&&s<f.minutes;if(h.hours<f.hours){if(b&&w)return!0}else if(b||w)return!0}else if(p.hours===o&&p.minutes===s)return!0;return!1});if(m!==-1)return d[m]}return QC(t,r,i)[o<12?0:1];case 3:return JC(t,i)[n.getFullYear()<=0?0:1];default:let l=e;throw new y(2302,!1)}}function tu(n){return function(t,e,i){let r=-1*i,a=Oi(e,un.MinusSign),o=r>0?Math.floor(r/60):Math.ceil(r/60);switch(n){case 0:return(r>=0?"+":"")+ui(o,2,a)+ui(Math.abs(r%60),2,a);case 1:return"GMT"+(r>=0?"+":"")+ui(o,1,a);case 2:return"GMT"+(r>=0?"+":"")+ui(o,2,a)+":"+ui(Math.abs(r%60),2,a);case 3:return i===0?"Z":(r>=0?"+":"")+ui(o,2,a)+":"+ui(Math.abs(r%60),2,a);default:throw new y(2310,!1)}}}var tF=0,iu=4;function nF(n){let t=ru(n,tF,1).getDay();return ru(n,0,1+(t<=iu?iu:iu+7)-t)}function ak(n){let t=n.getDay(),e=t===0?-3:iu-t;return ru(n.getFullYear(),n.getMonth(),n.getDate()+e)}function wb(n,t=!1){return function(e,i){let r;if(t){let a=new Date(e.getFullYear(),e.getMonth(),1).getDay()-1,o=e.getDate();r=1+Math.floor((o+a)/7)}else{let a=ak(e),o=nF(a.getFullYear()),s=a.getTime()-o.getTime();r=1+Math.round(s/6048e5)}return ui(r,n,Oi(i,un.MinusSign))}}function nu(n,t=!1){return function(e,i){let a=ak(e).getFullYear();return ui(a,n,Oi(i,un.MinusSign),t)}}var xb=Object.create(null);function iF(n){if(xb[n])return xb[n];let t;switch(n){case"G":case"GG":case"GGG":t=tt(3,Ue.Abbreviated);break;case"GGGG":t=tt(3,Ue.Wide);break;case"GGGGG":t=tt(3,Ue.Narrow);break;case"y":t=Mt(0,1,0,!1,!0);break;case"yy":t=Mt(0,2,0,!0,!0);break;case"yyy":t=Mt(0,3,0,!1,!0);break;case"yyyy":t=Mt(0,4,0,!1,!0);break;case"Y":t=nu(1);break;case"YY":t=nu(2,!0);break;case"YYY":t=nu(3);break;case"YYYY":t=nu(4);break;case"M":case"L":t=Mt(1,1,1);break;case"MM":case"LL":t=Mt(1,2,1);break;case"MMM":t=tt(2,Ue.Abbreviated);break;case"MMMM":t=tt(2,Ue.Wide);break;case"MMMMM":t=tt(2,Ue.Narrow);break;case"LLL":t=tt(2,Ue.Abbreviated,an.Standalone);break;case"LLLL":t=tt(2,Ue.Wide,an.Standalone);break;case"LLLLL":t=tt(2,Ue.Narrow,an.Standalone);break;case"w":t=wb(1);break;case"ww":t=wb(2);break;case"W":t=wb(1,!0);break;case"d":t=Mt(2,1);break;case"dd":t=Mt(2,2);break;case"c":case"cc":t=Mt(7,1);break;case"ccc":t=tt(1,Ue.Abbreviated,an.Standalone);break;case"cccc":t=tt(1,Ue.Wide,an.Standalone);break;case"ccccc":t=tt(1,Ue.Narrow,an.Standalone);break;case"cccccc":t=tt(1,Ue.Short,an.Standalone);break;case"E":case"EE":case"EEE":t=tt(1,Ue.Abbreviated);break;case"EEEE":t=tt(1,Ue.Wide);break;case"EEEEE":t=tt(1,Ue.Narrow);break;case"EEEEEE":t=tt(1,Ue.Short);break;case"a":case"aa":case"aaa":t=tt(0,Ue.Abbreviated);break;case"aaaa":t=tt(0,Ue.Wide);break;case"aaaaa":t=tt(0,Ue.Narrow);break;case"b":case"bb":case"bbb":t=tt(0,Ue.Abbreviated,an.Standalone,!0);break;case"bbbb":t=tt(0,Ue.Wide,an.Standalone,!0);break;case"bbbbb":t=tt(0,Ue.Narrow,an.Standalone,!0);break;case"B":case"BB":case"BBB":t=tt(0,Ue.Abbreviated,an.Format,!0);break;case"BBBB":t=tt(0,Ue.Wide,an.Format,!0);break;case"BBBBB":t=tt(0,Ue.Narrow,an.Format,!0);break;case"h":t=Mt(3,1,-12);break;case"hh":t=Mt(3,2,-12);break;case"H":t=Mt(3,1);break;case"HH":t=Mt(3,2);break;case"m":t=Mt(4,1);break;case"mm":t=Mt(4,2);break;case"s":t=Mt(5,1);break;case"ss":t=Mt(5,2);break;case"S":t=Mt(6,1);break;case"SS":t=Mt(6,2);break;case"SSS":t=Mt(6,3);break;case"Z":case"ZZ":case"ZZZ":t=tu(0);break;case"ZZZZZ":t=tu(3);break;case"O":case"OO":case"OOO":case"z":case"zz":case"zzz":t=tu(1);break;case"OOOO":case"ZZZZ":case"zzzz":t=tu(2);break;default:return null}return xb[n]=t,t}function ok(n,t){n=n.replace(/:/g,"");let e=Date.parse("Jan 01, 1970 00:00:00 "+n)/6e4;return isNaN(e)?t:e}function rF(n,t){return n=new Date(n.getTime()),n.setMinutes(n.getMinutes()+t),n}function aF(n,t,e){let r=n.getTimezoneOffset(),a=ok(t,r);return rF(n,-1*(a-r))}function oF(n){if(qC(n))return n;if(typeof n=="number"&&!isNaN(n))return new Date(n);if(typeof n=="string"){if(n=n.trim(),/^(\d{4}(-\d{1,2}(-\d{1,2})?)?)$/.test(n)){let[r,a=1,o=1]=n.split("-").map(s=>+s);return ru(r,a-1,o)}let e=parseFloat(n);if(!isNaN(n-e))return new Date(e);let i;if(i=n.match(KP))return sF(i)}let t=new Date(n);if(!qC(t))throw new y(2311,!1);return t}function sF(n){let t=new Date(0),e=0,i=0,r=n[8]?t.setUTCFullYear:t.setFullYear,a=n[8]?t.setUTCHours:t.setHours;n[9]&&(e=Number(n[9]+n[10]),i=Number(n[9]+n[11])),r.call(t,Number(n[1]),Number(n[2])-1,Number(n[3]));let o=Number(n[4]||0)-e,s=Number(n[5]||0)-i,l=Number(n[6]||0),c=Math.floor(parseFloat("0."+(n[7]||0))*1e3);return a.call(t,o,s,l,c),t}function qC(n){return n instanceof Date&&!isNaN(n.valueOf())}var lF=/^(\d+)?\.((\d+)(-(\d+))?)?$/,KC=22,au=".",Nl="0",cF=";",dF=",",Sb="#";function mF(n,t,e,i,r,a,o=!1){let s="",l=!1;if(!isFinite(n))s=Oi(e,Number.isNaN(n)?un.NaN:un.Infinity);else{let c=pF(n);o&&(c=hF(c));let d=t.minInt,m=t.minFrac,p=t.maxFrac;if(a){let k=a.match(lF);if(k===null)throw new y(2306,!1);let L=k[1],ve=k[3],Je=k[5];L!=null&&(d=Cb(L)),ve!=null&&(m=Cb(ve)),Je!=null?p=Cb(Je):ve!=null&&m>p&&(p=m);let ke=100;if(d>ke||m>ke||p>ke)throw new y(2306,!1)}fF(c,m,p);let h=c.digits,f=c.integerLen,b=c.exponent,w=[];for(l=h.every(k=>!k);f<d;f++)h.unshift(0);for(;f<0;f++)h.unshift(0);f>0?w=h.splice(f,h.length):(w=h,h=[0]);let N=[];for(h.length>=t.lgSize&&N.unshift(h.splice(-t.lgSize,h.length).join(""));h.length>t.gSize;)N.unshift(h.splice(-t.gSize,h.length).join(""));h.length&&N.unshift(h.join("")),s=N.join(Oi(e,i)),w.length&&(s+=Oi(e,r)+w.join("")),b&&(s+=Oi(e,un.Exponential)+"+"+b)}return n<0&&!l?s=t.negPre+s+t.negSuf:s=t.posPre+s+t.posSuf,s}function sk(n,t,e){let i=ek(t,Db.Decimal),r=uF(i,Oi(t,un.MinusSign));return mF(n,r,t,un.Group,un.Decimal,e)}function uF(n,t="-"){let e={minInt:1,minFrac:0,maxFrac:0,posPre:"",posSuf:"",negPre:"",negSuf:"",gSize:0,lgSize:0},i=n.split(cF),r=i[0],a=i[1],o=r.indexOf(au)!==-1?r.split(au):[r.substring(0,r.lastIndexOf(Nl)+1),r.substring(r.lastIndexOf(Nl)+1)],s=o[0],l=o[1]||"";e.posPre=s.substring(0,s.indexOf(Sb));for(let d=0;d<l.length;d++){let m=l.charAt(d);m===Nl?e.minFrac=e.maxFrac=d+1:m===Sb?e.maxFrac=d+1:e.posSuf+=m}let c=s.split(dF);if(e.gSize=c[1]?c[1].length:0,e.lgSize=c[2]||c[1]?(c[2]||c[1]).length:0,a){let d=r.length-e.posPre.length-e.posSuf.length,m=a.indexOf(Sb);e.negPre=a.substring(0,m).replace(/'/g,""),e.negSuf=a.slice(m+d).replace(/'/g,"")}else e.negPre=t+e.posPre,e.negSuf=e.posSuf;return e}function hF(n){if(n.digits[0]===0)return n;let t=n.digits.length-n.integerLen;return n.exponent?n.exponent+=2:(t===0?n.digits.push(0,0):t===1&&n.digits.push(0),n.integerLen+=2),n}function pF(n){let t=Math.abs(n)+"",e=0,i,r,a,o,s;for((r=t.indexOf(au))>-1&&(t=t.replace(au,"")),(a=t.search(/e/i))>0?(r<0&&(r=a),r+=+t.slice(a+1),t=t.substring(0,a)):r<0&&(r=t.length),a=0;t.charAt(a)===Nl;a++);if(a===(s=t.length))i=[0],r=1;else{for(s--;t.charAt(s)===Nl;)s--;for(r-=a,i=[],o=0;a<=s;a++,o++)i[o]=Number(t.charAt(a))}return r>KC&&(i=i.splice(0,KC-1),e=r-1,r=1),{digits:i,exponent:e,integerLen:r}}function fF(n,t,e){if(t>e)throw new y(2307,!1);let i=n.digits,r=i.length-n.integerLen,a=Math.min(Math.max(t,r),e),o=a+n.integerLen,s=i[o];if(o>0){i.splice(Math.max(n.integerLen,o));for(let m=o;m<i.length;m++)i[m]=0}else{r=Math.max(0,r),n.integerLen=1,i.length=Math.max(1,o=a+1),i[0]=0;for(let m=1;m<o;m++)i[m]=0}if(s>=5)if(o-1<0){for(let m=0;m>o;m--)i.unshift(0),n.integerLen++;i.unshift(1),n.integerLen++}else i[o-1]++;for(;r<Math.max(0,a);r++)i.push(0);let l=a!==0,c=t+n.integerLen,d=i.reduceRight(function(m,p,h,f){return p=p+m,f[h]=p<10?p:p-10,l&&(f[h]===0&&h>=c?f.pop():l=!1),p>=10?1:0},0);d&&(i.unshift(d),n.exponent?(i.pop(),n.exponent++):n.integerLen++)}function Cb(n){let t=parseInt(n);if(isNaN(t))throw new y(2305,!1);return t}var Eb=(()=>{class n{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=u(z);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||n)(Ze(mn))};static \u0275dir=O({type:n,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[Qe]})}return n})();function Ib(n,t){return new y(2100,!1)}var gF=/(?:[0-9A-Za-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088E\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16F1-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF40\uDF42-\uDF49\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDE80-\uDEA9\uDEB0\uDEB1\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDEE0-\uDEF2\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDE40-\uDE7F\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD50-\uDD52\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E]|\uD838[\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF38\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A])\S*/g,Mb=(()=>{class n{transform(e){return e==null?null:(bF(n,e),e.replace(gF,i=>i[0].toUpperCase()+i.slice(1).toLowerCase()))}static \u0275fac=function(i){return new(i||n)};static \u0275pipe=fl({name:"titlecase",type:n,pure:!0})}return n})();function bF(n,t){if(typeof t!="string")throw Ib(n,t)}var vF="mediumDate",lk=new g(""),ck=new g(""),Nb=(()=>{class n{locale;defaultTimezone;defaultOptions;constructor(e,i,r){this.locale=e,this.defaultTimezone=i,this.defaultOptions=r}transform(e,i,r,a){if(e==null||e===""||e!==e)return null;try{let o=i??this.defaultOptions?.dateFormat??vF,s=r??this.defaultOptions?.timezone??this.defaultTimezone??void 0;return rk(e,o,a||this.locale,s)}catch(o){throw Ib(n,o.message)}}static \u0275fac=function(i){return new(i||n)(Ze(To,16),Ze(lk,24),Ze(ck,24))};static \u0275pipe=fl({name:"date",type:n,pure:!0})}return n})();var Tb=(()=>{class n{_locale;constructor(e){this._locale=e}transform(e,i,r){if(!_F(e))return null;r||=this._locale;try{let a=yF(e);return sk(a,r,i)}catch(a){throw Ib(n,a.message)}}static \u0275fac=function(i){return new(i||n)(Ze(To,16))};static \u0275pipe=fl({name:"number",type:n,pure:!0})}return n})();function _F(n){return!(n==null||n===""||n!==n)}function yF(n){if(typeof n=="string"&&!isNaN(Number(n)-parseFloat(n)))return Number(n);if(typeof n!="number")throw new y(2309,!1);return n}var Fo=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();function Tl(n,t){t=encodeURIComponent(t);for(let e of n.split(";")){let i=e.indexOf("="),[r,a]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==t)continue;let o=a;try{o=decodeURIComponent(a)}catch(s){}return o.length>1&&o[0]==='"'&&o[o.length-1]==='"'&&(o=o.slice(1,-1)),o}return null}var wF=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),Ab=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=F(wF),r},providedIn:"root"})}return n})();var Ob="browser";function dk(n){return n===Ob}var Pb=(()=>{class n{static \u0275prov=X({token:n,providedIn:"root",factory:()=>new Rb(u(G),window)})}return n})(),Rb=class{document;window;offset=()=>[0,0];constructor(t,e){this.document=t,this.window=e}setOffset(t){Array.isArray(t)?this.offset=()=>t:this.offset=t}getScrollPosition(){return[this.window.scrollX,this.window.scrollY]}scrollToPosition(t,e){this.window.scrollTo(te(v({},e),{left:t[0],top:t[1]}))}scrollToAnchor(t,e){let i=SF(this.document,t);i&&(this.scrollToElement(i,e),i.focus({preventScroll:!0}))}setHistoryScrollRestoration(t){try{this.window.history.scrollRestoration=t}catch(e){console.warn(ni(2400,!1))}}scrollToElement(t,e){let i=t.getBoundingClientRect(),r=i.left+this.window.pageXOffset,a=i.top+this.window.pageYOffset,o=this.offset();this.window.scrollTo(te(v({},e),{left:r-o[0],top:a-o[1]}))}};function SF(n,t){let e=n.getElementById(t)||n.getElementsByName(t)[0];if(e)return e;if(typeof n.createTreeWalker=="function"&&n.body&&typeof n.body.attachShadow=="function"){let i=n.createTreeWalker(n.body,NodeFilter.SHOW_ELEMENT),r=i.currentNode;for(;r;){let a=r.shadowRoot;if(a){let o=a.getElementById(t)||a.querySelector(`[name="${CSS.escape(t)}"]`);if(o)return o}r=i.nextNode()}}return null}var Al=class{_doc;constructor(t){this._doc=t}manager},ou=(()=>{class n extends Al{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,a){return e.addEventListener(i,r,a),()=>this.removeEventListener(e,i,r,a)}removeEventListener(e,i,r,a){return e.removeEventListener(i,r,a)}static \u0275fac=function(i){return new(i||n)(F(G))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),cu=new g(""),Vb=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(o=>{o.manager=this});let r=e.filter(o=>!(o instanceof ou));this._plugins=r.slice().reverse();let a=e.find(o=>o instanceof ou);a&&this._plugins.push(a)}addEventListener(e,i,r,a){return this._findPluginFor(i).addEventListener(e,i,r,a)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(a=>a.supports(e)),!i)throw new y(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||n)(F(cu),F(T))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),Fb="ng-app-id";function mk(n){for(let t of n)t.remove()}function uk(n,t){let e=t.createElement("style");return e.textContent=n,e}function kF(n,t,e,i){let r=n.head?.querySelectorAll(`style[${Fb}="${t}"],link[${Fb}="${t}"]`);if(!r||r.length===0)return!1;for(let a of r)a.removeAttribute(Fb),a instanceof HTMLLinkElement?i.set(a.href.slice(a.href.lastIndexOf("/")+1),{usage:0,elements:[a]}):a.textContent&&e.set(a.textContent,{usage:0,elements:[a]});return!0}function Bb(n,t){let e=t.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",n),e}var zb=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,a={}){this.doc=e,this.appId=i,this.nonce=r,kF(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,uk);i?.forEach(r=>this.addUsage(r,this.external,Bb))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let a=i.get(e);a?a.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(mk(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])mk(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,uk(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Bb(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let a of i.elements)a.parentNode===e?a.remove():r.push(a);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||n)(F(G),F(tr),F(Lr,8),F(wa))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),Lb={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},jb=/%COMP%/g;var pk="%COMP%",DF=`_nghost-${pk}`,EF=`_ngcontent-${pk}`,IF=!0,MF=new g("",{factory:()=>IF}),NF=new g("");function TF(n){return EF.replace(jb,n)}function AF(n){return DF.replace(jb,n)}function fk(n,t){return t.map(e=>e.replace(jb,n))}var Pl=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,a,o,s,l=null,c=null,d=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=a,this.doc=o,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new Rl(e,o,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof lu?r.applyToHost(e):r instanceof Ol&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,a=r.get(i.id);if(!a){let o=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,m=this.tracingService;switch(i.encapsulation){case li.Emulated:a=new lu(l,c,i,this.appId,d,o,s,m,this.cssVarNamespace);break;case li.ShadowDom:return new su(l,e,i,o,s,this.nonce,m,this.cssVarNamespace,c);case li.ExperimentalIsolatedShadowDom:return new su(l,e,i,o,s,this.nonce,m,this.cssVarNamespace);default:a=new Ol(l,c,i,d,o,s,m,this.cssVarNamespace);break}r.set(i.id,a)}return a}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(i){return new(i||n)(F(Vb),F(Da),F(tr),F(MF),F(G),F(T),F(Lr),F(di,8),F(NF,8))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),Rl=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(t,e,i,r,a=""){this.eventManager=t,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=a}destroy(){}destroyNode=null;createElement(t,e){return e?this.doc.createElementNS(Lb[e]||e,t):this.doc.createElement(t)}createComment(t){return this.doc.createComment(t)}createText(t){return this.doc.createTextNode(t)}appendChild(t,e){(hk(t)?t.content:t).appendChild(e)}insertBefore(t,e,i){if(t){let r=hk(t)?t.content:t;try{r.insertBefore(e,i)}catch(a){throw i!=null&&i.parentNode!==r?new y(-5106,!1):a}}}removeChild(t,e){e.remove()}selectRootElement(t,e){let i=typeof t=="string"?this.doc.querySelector(t):t;if(!i)throw new y(-5104,!1);return e||(i.textContent=""),i}parentNode(t){return t.parentNode}nextSibling(t){return t.nextSibling}setAttribute(t,e,i,r){if(r){e=r+":"+e;let a=Lb[r];a?t.setAttributeNS(a,e,i):t.setAttribute(e,i)}else t.setAttribute(e,i)}removeAttribute(t,e,i){if(i){let r=Lb[i];r?t.removeAttributeNS(r,e):t.removeAttribute(`${i}:${e}`)}else t.removeAttribute(e)}addClass(t,e){t.classList.add(e)}removeClass(t,e){t.classList.remove(e)}setStyle(t,e,i,r){let a=e.startsWith("--");a&&(e=e.replace("%NS%",this.cssVarNamespace)),a||r&(Ai.DashCase|Ai.Important)?t.style.setProperty(e,i,r&Ai.Important?"important":""):t.style[e]=i}removeStyle(t,e,i){let r=e.startsWith("--");r&&(e=e.replace("%NS%",this.cssVarNamespace)),r||i&Ai.DashCase?t.style.removeProperty(e):t.style[e]=""}setProperty(t,e,i){t!=null&&(t[e]=i)}setValue(t,e){t.nodeValue=e}listen(t,e,i,r){if(typeof t=="string"&&(t=On().getGlobalEventTarget(this.doc,t),!t))throw new y(-5102,!1);let a=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(a=this.tracingService.wrapEventListener(t,e,a)),this.eventManager.addEventListener(t,e,a,r)}decoratePreventDefault(t){return e=>{if(e==="__ngUnwrap__")return t;t(e)===!1&&e.preventDefault()}}};function hk(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var su=class extends Rl{hostEl;sharedStylesHost;shadowRoot;constructor(t,e,i,r,a,o,s,l,c){super(t,r,a,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=i.styles;d=fk(i.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let h=document.createElement("style");o&&h.setAttribute("nonce",o),h.textContent=p,this.shadowRoot.appendChild(h)}let m=i.getExternalStyles?.();if(m)for(let p of m){let h=Bb(p,r);o&&h.setAttribute("nonce",o),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(t){return t===this.hostEl?this.shadowRoot:t}appendChild(t,e){return super.appendChild(this.nodeOrShadowRoot(t),e)}insertBefore(t,e,i){return super.insertBefore(this.nodeOrShadowRoot(t),e,i)}removeChild(t,e){return super.removeChild(null,e)}parentNode(t){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(t)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},Ol=class extends Rl{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(t,e,i,r,a,o,s,l,c){super(t,a,o,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let d=i.styles,m=c?fk(c,d):d;this.styles=m.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Og.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},lu=class extends Ol{contentAttr;hostAttr;constructor(t,e,i,r,a,o,s,l,c){let d=r+"-"+i.id;super(t,e,i,a,o,s,l,c,d),this.contentAttr=TF(d),this.hostAttr=AF(d)}applyToHost(t){this.applyStyles(),this.setAttribute(t,this.hostAttr,"")}createElement(t,e){let i=super.createElement(t,e);return super.setAttribute(i,this.contentAttr,""),i}};var du=class n extends Dl{supportsDOMEvents=!0;static makeCurrent(){vb(new n)}onAndCancel(t,e,i,r){return t.addEventListener(e,i,r),()=>{t.removeEventListener(e,i,r)}}dispatchEvent(t,e){t.dispatchEvent(e)}remove(t){t.remove()}createElement(t,e){return e=e||this.getDefaultDocument(),e.createElement(t)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(t){return t.nodeType===Node.ELEMENT_NODE}isShadowRoot(t){return t instanceof DocumentFragment}getGlobalEventTarget(t,e){return e==="window"?window:e==="document"?t:e==="body"?t.body:null}getBaseHref(t){let e=RF();return e==null?null:OF(e)}resetBaseElement(){Fl=null}getUserAgent(){return window.navigator.userAgent}getCookie(t){return Tl(document.cookie,t)}},Fl=null;function RF(){return Fl=Fl||document.head.querySelector("base"),Fl?Fl.getAttribute("href"):null}function OF(n){return new URL(n,document.baseURI).pathname}var mu=class{addToWindow(t){Yt.getAngularTestability=(i,r=!0)=>{let a=t.findTestabilityInTree(i,r);if(a==null)throw new y(5103,!1);return a},Yt.getAllAngularTestabilities=()=>t.getAllTestabilities(),Yt.getAllAngularRootElements=()=>t.getAllRootElements();let e=i=>{let r=Yt.getAllAngularTestabilities(),a=r.length,o=function(){a--,a==0&&i()};r.forEach(s=>{s.whenStable(o)})};Yt.frameworkStabilizers||(Yt.frameworkStabilizers=[]),Yt.frameworkStabilizers.push(e)}findTestabilityInTree(t,e,i){if(e==null)return null;let r=t.getTestability(e);return r??(i?On().isShadowRoot(e)?this.findTestabilityInTree(t,e.host,!0):this.findTestabilityInTree(t,e.parentElement,!0):null)}},gk=["alt","control","meta","shift"],PF={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},FF={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},bk=(()=>{class n extends Al{constructor(e){super(e)}supports(e){return n.parseEventName(e)!=null}addEventListener(e,i,r,a){let o=n.parseEventName(i),s=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>On().onAndCancel(e,o.domEventName,s,a))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let a=n._normalizeKey(i.pop()),o="",s=i.indexOf("code");if(s>-1&&(i.splice(s,1),o="code."),gk.forEach(c=>{let d=i.indexOf(c);d>-1&&(i.splice(d,1),o+=c+".")}),o+=a,i.length!=0||a.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(e,i){let r=PF[e.key]||e.key,a="";return i.indexOf("code.")>-1&&(r=e.code,a="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),gk.forEach(o=>{if(o!==r){let s=FF[o];s(e)&&(a+=o+".")}}),a+=r,a===i)}static eventCallback(e,i,r){return a=>{n.matchEventFullKeyCode(a,e)&&r.runGuarded(()=>i(a))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||n)(F(G))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})();function LF(){du.makeCurrent()}function BF(){return new vn}function VF(){return Cg(document),document}var zF=[{provide:wa,useValue:Ob},{provide:em,useValue:LF,multi:!0},{provide:G,useFactory:VF}],Hb=pb(HC,"browser",zF);var jF=[{provide:Ro,useClass:mu},{provide:Hm,useClass:gl,deps:[T,bl,Ro]},{provide:gl,useClass:gl,deps:[T,bl,Ro]}],HF=[{provide:Gs,useValue:"root"},{provide:vn,useFactory:BF},{provide:cu,useClass:ou,multi:!0},{provide:cu,useClass:bk,multi:!0},Pl,{provide:Da,useClass:zb},{provide:zb,useExisting:Da},Vb,{provide:ct,useExisting:Pl},[]],Ll=(()=>{class n{constructor(){}static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[...HF,...jF],imports:[Fo,FC]})}return n})();var Li=class n{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(t){t?typeof t=="string"?this.lazyInit=()=>{this.headers=new Map,t.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),a=e.slice(i+1).trim();this.addHeaderEntry(r,a)}})}:typeof Headers<"u"&&t instanceof Headers?(this.headers=new Map,t.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(t).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=new Map}has(t){return this.init(),this.headers.has(t.toLowerCase())}get(t){this.init();let e=this.headers.get(t.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(t){return this.init(),this.headers.get(t.toLowerCase())||null}append(t,e){return this.clone({name:t,value:e,op:"a"})}set(t,e){return this.clone({name:t,value:e,op:"s"})}delete(t,e){return this.clone({name:t,value:e,op:"d"})}maybeSetNormalizedName(t,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,t)}init(){this.lazyInit&&(this.lazyInit instanceof n?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(t=>this.applyUpdate(t)),this.lazyUpdate=null))}copyFrom(t){t.init();for(let[e,i]of t.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,t.normalizedNames.get(e))}clone(t){let e=new n;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof n?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([t]),e}applyUpdate(t){let e=t.name.toLowerCase();switch(t.op){case"a":case"s":let i=t.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(t.name,e);let r=t.op==="a"?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case"d":let a=t.value;if(a===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let o=Array.isArray(a)?a:[a],s=this.headers.get(e);if(!s)return;s=s.filter(l=>o.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(t,e){let i=t.toLowerCase();this.maybeSetNormalizedName(t,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(t,e){let i=(Array.isArray(e)?e:[e]).map(a=>a.toString()),r=t.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(t,r)}forEach(t){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>t(this.normalizedNames.get(e),this.headers.get(e)))}};var pu=class{map=new Map;set(t,e){return this.map.set(t,e),this}get(t){return this.map.has(t)||this.map.set(t,t.defaultValue()),this.map.get(t)}delete(t){return this.map.delete(t),this}has(t){return this.map.has(t)}keys(){return this.map.keys()}},fu=class{encodeKey(t){return vk(t)}encodeValue(t){return vk(t)}decodeKey(t){return decodeURIComponent(t)}decodeValue(t){return decodeURIComponent(t)}};function UF(n,t){let e=new Map;return n.length>0&&n.replace(/^\?/,"").split("&").forEach(r=>{let a=r.indexOf("="),[o,s]=a==-1?[t.decodeKey(r),""]:[t.decodeKey(r.slice(0,a)),t.decodeValue(r.slice(a+1))],l=e.get(o)||[];l.push(s),e.set(o,l)}),e}var $F=/[&+#]/g;function vk(n){return encodeURI(n).replace($F,encodeURIComponent)}function uu(n){return`${n}`}var dr=class n{map;encoder;updates=null;cloneFrom=null;constructor(t={}){if(this.encoder=t.encoder||new fu,t.fromString){if(t.fromObject)throw new y(2805,!1);this.map=UF(t.fromString,this.encoder)}else t.fromObject?(this.map=new Map,Object.keys(t.fromObject).forEach(e=>{let i=t.fromObject[e],r=Array.isArray(i)?i.map(uu):[uu(i)];r.length>0&&this.map.set(e,r)})):this.map=null}has(t){return this.init(),this.map.has(t)}get(t){this.init();let e=this.map.get(t);return e?e[0]:null}getAll(t){return this.init(),this.map.get(t)||null}keys(){return this.init(),Array.from(this.map.keys())}append(t,e){return this.clone({param:t,value:e,op:"a"})}appendAll(t){let e=[];return Object.keys(t).forEach(i=>{let r=t[i];Array.isArray(r)?r.forEach(a=>{e.push({param:i,value:a,op:"a"})}):e.push({param:i,value:r,op:"a"})}),this.clone(e)}set(t,e){return this.clone({param:t,value:e,op:"s"})}delete(t,e){return this.clone({param:t,value:e,op:"d"})}toString(){return this.init(),this.keys().map(t=>{let e=this.encoder.encodeKey(t);return this.map.get(t).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(t=>t!=="").join("&")}clone(t){let e=new n({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(t),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[t,e]of this.cloneFrom.map.entries())this.map.set(t,e);this.updates.forEach(t=>{switch(t.op){case"a":case"s":let e=t.op==="a"?(this.map.get(t.param)||[]).slice():[];e.push(uu(t.value)),this.map.set(t.param,e);break;case"d":if(t.value!==void 0){let i=(this.map.get(t.param)||[]).slice(),r=i.indexOf(uu(t.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(t.param,i):this.map.delete(t.param)}else{this.map.delete(t.param);break}}}),this.cloneFrom=this.updates=null}}};function GF(n){switch(n){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function _k(n){return typeof ArrayBuffer<"u"&&n instanceof ArrayBuffer}function yk(n){return typeof Blob<"u"&&n instanceof Blob}function wk(n){return typeof FormData<"u"&&n instanceof FormData}function WF(n){return typeof URLSearchParams<"u"&&n instanceof URLSearchParams}var Bl="Content-Type",gu="Accept",kk="text/plain",Dk="application/json",Ek=`${Dk}, ${kk}, */*`,Lo=class n{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(t,e,i,r){this.url=e,this.method=t.toUpperCase();let a;if(GF(this.method)||r?(this.body=i!==void 0?i:null,a=r):a=i,a){if(this.reportProgress=!!a.reportProgress,this.reportUploadProgress=!!a.reportUploadProgress,this.reportDownloadProgress=!!a.reportDownloadProgress,this.withCredentials=!!a.withCredentials,this.keepalive=!!a.keepalive,a.responseType&&(this.responseType=a.responseType),a.headers&&(this.headers=a.headers),a.context&&(this.context=a.context),a.params&&(this.params=a.params),a.priority&&(this.priority=a.priority),a.cache&&(this.cache=a.cache),a.credentials&&(this.credentials=a.credentials),typeof a.timeout=="number"){if(a.timeout<1||!Number.isInteger(a.timeout))throw new y(2822,"");this.timeout=a.timeout}a.mode&&(this.mode=a.mode),a.redirect&&(this.redirect=a.redirect),a.integrity&&(this.integrity=a.integrity),a.referrer!==void 0&&(this.referrer=a.referrer),a.referrerPolicy&&(this.referrerPolicy=a.referrerPolicy),this.transferCache=a.transferCache}if(this.headers??=new Li,this.context??=new pu,!this.params)this.params=new dr,this.urlWithParams=e;else{let o=this.params.toString();if(o.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let d=s.indexOf("?"),m=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+m+o+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||_k(this.body)||yk(this.body)||wk(this.body)||WF(this.body)?this.body:this.body instanceof dr?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||wk(this.body)?null:yk(this.body)?this.body.type||null:_k(this.body)?null:typeof this.body=="string"?kk:this.body instanceof dr?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?Dk:null}clone(t={}){let e=t.method||this.method,i=t.url||this.url,r=t.responseType||this.responseType,a=t.keepalive??this.keepalive,o=t.priority||this.priority,s=t.cache||this.cache,l=t.mode||this.mode,c=t.redirect||this.redirect,d=t.credentials||this.credentials,m=t.referrer??this.referrer,p=t.integrity||this.integrity,h=t.referrerPolicy||this.referrerPolicy,f=t.transferCache??this.transferCache,b=t.timeout??this.timeout,w=t.body!==void 0?t.body:this.body,N=t.withCredentials??this.withCredentials,k=t.reportProgress??this.reportProgress,L=t.reportUploadProgress??this.reportUploadProgress,ve=t.reportDownloadProgress??this.reportDownloadProgress,Je=t.headers||this.headers,ke=t.params||this.params,Ge=t.context??this.context;return t.setHeaders!==void 0&&(Je=Object.keys(t.setHeaders).reduce((nt,bt)=>nt.set(bt,t.setHeaders[bt]),Je)),t.setParams&&(ke=Object.keys(t.setParams).reduce((nt,bt)=>nt.set(bt,t.setParams[bt]),ke)),new n(e,i,w,{params:ke,headers:Je,context:Ge,reportProgress:k,reportUploadProgress:L,reportDownloadProgress:ve,responseType:r,withCredentials:N,transferCache:f,keepalive:a,cache:s,priority:o,timeout:b,mode:l,redirect:c,credentials:d,referrer:m,integrity:p,referrerPolicy:h})}},Fi=(function(n){return n[n.Sent=0]="Sent",n[n.UploadProgress=1]="UploadProgress",n[n.ResponseHeader=2]="ResponseHeader",n[n.DownloadProgress=3]="DownloadProgress",n[n.Response=4]="Response",n[n.User=5]="User",n})(Fi||{}),Bo=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(t,e=200,i="OK"){this.headers=t.headers||new Li,this.status=t.status!==void 0?t.status:e,this.statusText=t.statusText||i,this.url=t.url||null,this.redirected=t.redirected,this.responseType=t.responseType,this.ok=this.status>=200&&this.status<300}},Vl=class n extends Bo{constructor(t={}){super(t)}type=Fi.ResponseHeader;clone(t={}){return new n({headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0})}},Vo=class n extends Bo{body;constructor(t={}){super(t),this.body=t.body!==void 0?t.body:null}type=Fi.Response;clone(t={}){return new n({body:t.body!==void 0?t.body:this.body,headers:t.headers||this.headers,status:t.status!==void 0?t.status:this.status,statusText:t.statusText||this.statusText,url:t.url||this.url||void 0,redirected:t.redirected??this.redirected,responseType:t.responseType??this.responseType})}},Pi=class extends Bo{name="HttpErrorResponse";message;error;ok=!1;constructor(t){super(t,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${t.url||"(unknown url)"}`:this.message=`Http failure response for ${t.url||"(unknown url)"}: ${t.status} ${t.statusText}`,this.error=t.error||null}},Ik=200,qF=204;var KF=/^\)\]\}',?\n/,WZ=1024*1024,Mk=new g("",{factory:()=>null}),bu=(()=>{class n{fetchImpl=u(Ub,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=u(T);destroyRef=u(st);maxResponseSize=u(Mk);handle(e){return new ie(i=>{if(this.destroyRef.destroyed){i.unsubscribe();return}let r=new AbortController,a=!1,o={next:c=>{this.destroyRef.destroyed||(c.type===Fi.Response&&(a=!0),i.next(c))},error:c=>{this.destroyRef.destroyed||(a=!0,i.error(c))},complete:()=>{this.destroyRef.destroyed||(a=!0,i.complete())}},s=this.destroyRef.onDestroy(()=>{i.unsubscribe()});this.doRequest(e,r.signal,o).then($b,c=>o.error(new Pi({error:c})));let l;return e.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!a&&!r.signal.aborted&&r.abort()}})}doRequest(e,i,r){return Oe(this,null,function*(){let a=this.createRequestInit(e),o;try{let w=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,v({signal:i},a)));YF(w),r.next({type:Fi.Sent}),o=yield w}catch(w){r.error(new Pi({error:w,status:w.status??0,statusText:w.statusText,url:e.urlWithParams,headers:w.headers}));return}if(this.destroyRef.destroyed){yield o.body?.cancel();return}let s=new Li(o.headers),l=o.statusText,c=o.url||e.urlWithParams,d=o.status,m=null,p=e.reportProgress||e.reportDownloadProgress;if(p&&r.next(new Vl({headers:s,status:d,statusText:l,url:c})),o.body){let w=o.headers.get(Bl)??"",N=o.headers.get("content-length"),k=N!==null?Number(N):NaN;this.maxResponseSize!==null&&Number.isFinite(k)&&k>this.maxResponseSize&&(yield o.body.cancel(),xk(this.maxResponseSize));let L=[],ve=o.body.getReader(),Je=0,ke,Ge,nt=typeof Zone<"u"&&Zone.current,bt=!1;if(yield this.ngZone.runOutsideAngular(()=>Oe(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield ve.cancel(),bt=!0;break}let{done:Ee,value:D}=yield ve.read();if(this.destroyRef.destroyed){Ee||(yield ve.cancel()),bt=!0;break}if(Ee)break;if(L.push(D),Je+=D.length,this.maxResponseSize!==null&&Je>this.maxResponseSize&&(yield ve.cancel(),xk(this.maxResponseSize)),p){Ge=e.responseType==="text"?(Ge??"")+(ke??=Sk(w)).decode(D,{stream:!0}):void 0;let Ne=()=>r.next({type:Fi.DownloadProgress,total:Number.isFinite(k)?k:void 0,loaded:Je,partialText:Ge});nt?nt.run(Ne):Ne()}}})),bt)return;let oe=this.concatChunks(L,Je);try{m=this.parseBody(e,oe,w,d)}catch(Ee){r.error(new Pi({error:Ee,headers:new Li(o.headers),status:o.status,statusText:o.statusText,url:o.url||e.urlWithParams}));return}}d===0&&(d=m?Ik:0);let h=d>=200&&d<300,f=o.redirected,b=o.type;h?(r.next(new Vo({body:m,headers:s,status:d,statusText:l,url:c,redirected:f,responseType:b})),r.complete()):r.error(new Pi({error:m,headers:s,status:d,statusText:l,url:c,redirected:f,responseType:b}))})}parseBody(e,i,r,a){switch(e.responseType){case"json":let o=new TextDecoder().decode(i).replace(KF,"");if(o==="")return null;try{return JSON.parse(o)}catch(s){if(a<200||a>=300)return o;throw s}case"text":return Sk(r).decode(i);case"blob":return new Blob([i],{type:r});case"arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new y(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((a,o)=>i[a]=o.join(",")),e.headers.has(gu)||(i[gu]=Ek),!e.headers.has(Bl)){let a=e.detectContentTypeHeader();a!==null&&(i[Bl]=a)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),a=0;for(let o of e)r.set(o,a),a+=o.length;return r}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),Ub=class{};function $b(){}function YF(n){n.then($b,$b)}function xk(n){throw new y(-2825,!1)}var QF=/charset=\s*["']?([^;"'\s]+)["']?/i;function Sk(n){let t=n.match(QF);if(t!==null)try{return new TextDecoder(t[1])}catch(e){}return new TextDecoder}var ZF=new g("",{factory:()=>!0}),XF="XSRF-TOKEN",JF=new g("",{factory:()=>XF}),eL="X-XSRF-TOKEN",tL=new g("",{factory:()=>eL}),nL=(()=>{class n{cookieName=u(JF);doc=u(G);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=Tl(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),Nk=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=F(nL),r},providedIn:"root"})}return n})();function Tk(n,t){if(!u(ZF)||n.method==="GET"||n.method==="HEAD"||n.method==="QUERY")return t(n);try{let r=u(sr).href,{origin:a}=new URL(r),{origin:o}=new URL(n.url,a);if(a!==o)return t(n)}catch(r){return t(n)}let e=u(Nk).getToken(),i=u(tL);return e!=null&&!n.headers.has(i)&&(n=n.clone({headers:n.headers.set(i,e)})),t(n)}function Ak(n,t){return t(n)}function iL(n,t){return(e,i)=>t.intercept(e,{handle:r=>n(r,i)})}function rL(n,t,e){return(i,r)=>Dt(e,()=>t(i,a=>n(a,r)))}var Rk=new g(""),Wb=new g("",{factory:()=>[Tk]}),Ok=new g(""),Pk=new g("",{factory:()=>!0});function aL(){let n=null;return(t,e)=>(n===null&&(n=(u(Rk,{optional:!0})??[]).reduceRight(iL,Ak)),n(t,e))}var _u=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=F(bu),r},providedIn:"root"})}return n})();var vu=(()=>{class n{backend;injector;chain=null;pendingTasks=u(im);contributeToStability=u(Pk);destroyRef=u(st);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(yu,null,{skipSelf:!0}),a=r!==null&&this.backend===r,o=this.injector.get(Ok,[],a?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(Wb),...o]));this.chain=s.reduceRight((l,c)=>rL(l,c,this.injector),Ak)}let i=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let r=this.pendingTasks.add(),a=this.destroyRef.onDestroy(r),o=()=>{a(),r()};try{return Te(()=>i(e,s=>this.backend.handle(s))).pipe(ca(o))}catch(s){throw o(),s}}else return Te(()=>i(e,r=>this.backend.handle(r)))}static \u0275fac=function(i){return new(i||n)(F(_u),F(Ke))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),yu=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=F(vu),r},providedIn:"root"})}return n})();function hu(n,t){return v({body:t},n)}var zo=(()=>{class n{handler;constructor(e){this.handler=e}request(e,i,r={}){let a;if(e instanceof Lo)a=e;else{let l;r.headers instanceof Li?l=r.headers:l=new Li(r.headers);let c;r.params&&(r.params instanceof dr?c=r.params:c=new dr({fromObject:r.params})),a=new Lo(e,i,r.body!==void 0?r.body:null,{headers:l,context:r.context,params:c,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let o=Y(a).pipe(Er(l=>this.handler.handle(l)));if(e instanceof Lo||r.observe==="events")return o;let s=o.pipe(Ie(l=>l instanceof Vo));switch(r.observe||"body"){case"body":switch(a.responseType){case"arraybuffer":return s.pipe(se(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new y(2806,!1);return l.body}));case"blob":return s.pipe(se(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new y(2807,!1);return l.body}));case"text":return s.pipe(se(l=>{if(l.body!==null&&typeof l.body!="string")throw new y(2808,!1);return l.body}));default:return s.pipe(se(l=>l.body))}case"response":return s;default:throw new y(2809,!1)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new dr().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,hu(r,i))}post(e,i,r={}){return this.request("POST",e,hu(r,i))}query(e,i,r={}){return this.request("QUERY",e,hu(r,i))}put(e,i,r={}){return this.request("PUT",e,hu(r,i))}static \u0275fac=function(i){return new(i||n)(F(yu))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var oL=/^\)\]\}',?\n/;var Gb=(()=>{class n{xhrFactory;tracingService=u(di,{optional:!0});constructor(e){this.xhrFactory=e}maybePropagateTrace(e){return this.tracingService?.propagate?this.tracingService.propagate(e):e}handle(e){if(e.method==="JSONP")throw new y(-2800,!1);let i=this.xhrFactory;return Y(null).pipe(ot(()=>new ie(a=>{let o=i.build();if(o.open(e.method,e.urlWithParams),e.withCredentials&&(o.withCredentials=!0),e.headers.forEach((k,L)=>o.setRequestHeader(k,L.join(","))),e.headers.has(gu)||o.setRequestHeader(gu,Ek),!e.headers.has(Bl)){let k=e.detectContentTypeHeader();k!==null&&o.setRequestHeader(Bl,k)}if(e.timeout&&(o.timeout=e.timeout),e.responseType){let k=e.responseType.toLowerCase();o.responseType=k!=="json"?k:"text"}let s=e.serializeBody(),l=null,c=()=>{if(l!==null)return l;let k=o.statusText||"OK",L=new Li(o.getAllResponseHeaders()),ve=o.responseURL||e.url;return l=new Vl({headers:L,status:o.status,statusText:k,url:ve}),l},d=this.maybePropagateTrace(()=>{let{headers:k,status:L,statusText:ve,url:Je}=c(),ke=null;L!==qF&&(ke=typeof o.response>"u"?o.responseText:o.response),L===0&&(L=ke?Ik:0);let Ge=L>=200&&L<300;if(e.responseType==="json"&&typeof ke=="string"){let nt=ke;ke=ke.replace(oL,"");try{ke=ke!==""?JSON.parse(ke):null}catch(bt){ke=nt,Ge&&(Ge=!1,ke={error:bt,text:ke})}}Ge?(a.next(new Vo({body:ke,headers:k,status:L,statusText:ve,url:Je||void 0})),a.complete()):a.error(new Pi({error:ke,headers:k,status:L,statusText:ve,url:Je||void 0}))}),m=this.maybePropagateTrace(k=>{let{url:L}=c(),ve=new Pi({error:k,status:o.status||0,statusText:o.statusText||"Unknown Error",url:L||void 0});a.error(ve)}),p=m;e.timeout&&(p=this.maybePropagateTrace(k=>{let{url:L}=c(),ve=new Pi({error:new DOMException("Request timed out","TimeoutError"),status:o.status||0,statusText:o.statusText||"Request timeout",url:L||void 0});a.error(ve)}));let h=!1,f=this.maybePropagateTrace(k=>{h||(a.next(c()),h=!0);let L={type:Fi.DownloadProgress,loaded:k.loaded};k.lengthComputable&&(L.total=k.total),e.responseType==="text"&&o.responseText&&(L.partialText=o.responseText),a.next(L)}),b=this.maybePropagateTrace(k=>{let L={type:Fi.UploadProgress,loaded:k.loaded};k.lengthComputable&&(L.total=k.total),a.next(L)});o.addEventListener("load",d),o.addEventListener("error",m),o.addEventListener("timeout",p),o.addEventListener("abort",m);let w=e.reportProgress||e.reportUploadProgress,N=e.reportProgress||e.reportDownloadProgress;return N&&o.addEventListener("progress",f),w&&s!==null&&o.upload&&o.upload.addEventListener("progress",b),o.send(s),a.next({type:Fi.Sent}),()=>{o.removeEventListener("error",m),o.removeEventListener("abort",m),o.removeEventListener("load",d),o.removeEventListener("timeout",p),N&&o.removeEventListener("progress",f),w&&s!==null&&o.upload&&o.upload.removeEventListener("progress",b),o.readyState!==o.DONE&&o.abort()}})))}static \u0275fac=function(i){return new(i||n)(F(Ab))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),wu=(function(n){return n[n.Interceptors=0]="Interceptors",n[n.LegacyInterceptors=1]="LegacyInterceptors",n[n.CustomXsrfConfiguration=2]="CustomXsrfConfiguration",n[n.NoXsrfProtection=3]="NoXsrfProtection",n[n.JsonpSupport=4]="JsonpSupport",n[n.RequestsMadeViaParent=5]="RequestsMadeViaParent",n[n.Fetch=6]="Fetch",n[n.Xhr=7]="Xhr",n})(wu||{});function Fk(n,t){return{\u0275kind:n,\u0275providers:t}}function qb(...n){let t=[zo,bu,vu,{provide:yu,useExisting:vu},{provide:_u,useFactory:()=>u(bu)},{provide:Wb,useValue:Tk,multi:!0}];for(let e of n)t.push(...e.\u0275providers);return ki(t)}var Ck=new g("");function Kb(){return Fk(wu.LegacyInterceptors,[{provide:Ck,useFactory:aL},{provide:Wb,useExisting:Ck,multi:!0}])}function Yb(){return Fk(wu.Xhr,[Gb,{provide:_u,useExisting:Gb}])}var Lk=(()=>{class n{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(i){return new(i||n)(F(G))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var zl=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:function(i){let r=null;return i?r=new(i||n):r=F(sL),r},providedIn:"root"})}return n})(),sL=(()=>{class n extends zl{_doc=u(G);sanitize(e,i){if(i==null)return null;switch(e){case Rt.NONE:return i;case Rt.HTML:return Vr(i,"HTML")?Tn(i):Tg(this._doc,String(i)).toString();case Rt.STYLE:return Vr(i,"Style")?Tn(i):i;case Rt.SCRIPT:if(Vr(i,"Script"))return Tn(i);throw new y(5200,!1);case Rt.URL:return Vr(i,"URL")?Tn(i):dl(String(i));case Rt.RESOURCE_URL:if(Vr(i,"ResourceURL"))return Tn(i);throw new y(-5201,!1);default:throw new y(5202,!1)}}bypassSecurityTrustHtml(e){return Dg(e)}bypassSecurityTrustStyle(e){return Eg(e)}bypassSecurityTrustScript(e){return Ig(e)}bypassSecurityTrustUrl(e){return Mg(e)}bypassSecurityTrustResourceUrl(e){return Ng(e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var xu=new WeakMap,Xe=(()=>{class n{_appRef;_injector=u(z);_environmentInjector=u(Ke);load(e){let i=this._appRef=this._appRef||this._injector.get(nn),r=xu.get(i);r||(r={loaders:new Set,refs:[]},xu.set(i,r),i.onDestroy(()=>{xu.get(i)?.refs.forEach(a=>a.destroy()),xu.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(Ym(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var mr=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return n})();var Su;function cL(){if(Su===void 0&&(Su=null,typeof window<"u")){let n=window;if(n.trustedTypes!==void 0)try{Su=n.trustedTypes.createPolicy("angular#components",{createHTML:t=>t})}catch(t){console.error(t)}}return Su}function Na(n){return cL()?.createHTML(n)||n}function Bk(n,t,e){let i=e.sanitize(Rt.HTML,t);n.innerHTML=Na(i||"")}function Vk(n){return Error(`Unable to find icon with the name "${n}"`)}function dL(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function zk(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function jk(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var ur=class{url;svgText;options;svgElement=null;constructor(t,e,i){this.url=t,this.svgText=e,this.options=i}},Uk=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,a){this._httpClient=e,this._sanitizer=i,this._errorHandler=a,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,a){return this._addSvgIconConfig(e,i,new ur(r,null,a))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,a){let o=this._sanitizer.sanitize(Rt.HTML,r);if(!o)throw jk(r);let s=Na(o);return this._addSvgIconConfig(e,i,new ur("",s,a))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new ur(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let a=this._sanitizer.sanitize(Rt.HTML,i);if(!a)throw jk(i);let o=Na(a);return this._addSvgIconSetConfig(e,new ur("",o,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=uL(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(Rt.RESOURCE_URL,e);if(!i)throw zk(e);let r=this._cachedIconsByUrl.get(i);return r?Y(Cu(r)):this._loadSvgIconFromConfig(new ur(e,null)).pipe(At(a=>this._cachedIconsByUrl.set(i,a)),se(a=>Cu(a)))}getNamedSvgIcon(e,i=""){let r=Hk(i,e),a=this._svgIconConfigs.get(r);if(a)return this._getSvgFromConfig(a);if(a=this._getIconConfigFromResolvers(i,e),a)return this._svgIconConfigs.set(r,a),this._getSvgFromConfig(a);let o=this._iconSetConfigs.get(i);return o?this._getSvgFromIconSetConfigs(e,o):As(Vk(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?Y(Cu(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(se(i=>Cu(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return Y(r);let a=i.filter(o=>!o.svgText).map(o=>this._loadSvgIconSetFromConfig(o).pipe(Gi(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Rt.RESOURCE_URL,o.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),Y(null)})));return Rs(a).pipe(se(()=>{let o=this._extractIconWithNameFromAnySet(e,i);if(!o)throw Vk(e);return o}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let a=i[r];if(a.svgText&&a.svgText.toString().indexOf(e)>-1){let o=this._svgElementFromConfig(a),s=this._extractSvgIconFromSet(o,e,a.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(At(i=>e.svgText=i),se(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?Y(null):this._fetchIcon(e).pipe(At(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let a=e.querySelector(`[id="${i}"]`);if(!a)return null;let o=a.cloneNode(!0);if(o.removeAttribute("id"),o.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(o,r);if(o.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(o),r);let s=this._svgElementFromString(Na("<svg></svg>"));return s.appendChild(o),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(Na("<svg></svg>")),r=e.attributes;for(let a=0;a<r.length;a++){let{name:o,value:s}=r[a],l=o.toLowerCase();l!=="id"&&!l.startsWith("on")&&i.setAttribute(o,s)}for(let a=0;a<e.childNodes.length;a++)e.childNodes[a].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[a].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,a=r?.withCredentials??!1;if(!this._httpClient)throw dL();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let o=this._sanitizer.sanitize(Rt.RESOURCE_URL,i);if(!o)throw zk(i);let s=this._inProgressUrlFetches.get(o);if(s)return s;let l=this._httpClient.get(o,{responseType:"text",withCredentials:a}).pipe(se(c=>Na(c)),ca(()=>this._inProgressUrlFetches.delete(o)),Os());return this._inProgressUrlFetches.set(o,l),l}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(Hk(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let a=this._resolvers[r](i,e);if(a)return mL(a)?new ur(a.url,null,a.options):new ur(a,null)}}static \u0275fac=function(i){return new(i||n)(F(zo,8),F(zl),F(G,8),F(vn))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Cu(n){return n.cloneNode(!0)}function Hk(n,t){return n+":"+t}function mL(n){return!!(n.url&&n.options)}function uL(n){let t=null,e=!1;return n.fonts&&typeof n.fonts.forEach=="function"&&n.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,"").trim().toLowerCase();(r==="material icons"||r.startsWith("material icons "))&&(e=!0),r.startsWith("material symbols rounded")?t="rounded":r.startsWith("material symbols sharp")?t="sharp":r.startsWith("material symbols")&&(t="outlined")}),[t&&!e?`material-symbols-${t}`:"material-icons","mat-ligature-font"]}var hL=new g("MAT_ICON_DEFAULT_OPTIONS"),pL=new g("mat-icon-location",{providedIn:"root",factory:()=>{let n=u(G),t=n?n.location:null;return{getPathname:()=>t?t.pathname+t.search:""}}}),Gk=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],fL=Gk.map(n=>`[${n}]`).join(", "),gL=/^url\(['"]?#(.*?)['"]?\)$/;function $k(n){return n.replace(/[\\']/g,"\\$&")}var jl=(()=>{class n{_elementRef=u(U);_iconRegistry=u(Uk);_location=u(pL);_errorHandler=u(vn);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=pe.EMPTY;constructor(){let e=u(new Rn("aria-hidden"),{optional:!0}),i=u(hL,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let i=e.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith("//")?`/.${e}`:e,a=$k(r);i&&i.forEach((o,s)=>{o.forEach(l=>{let c=$k(l.value);s.setAttribute(l.name,`url('${a}#${c}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(fL),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let a=0;a<i.length;a++)Gk.forEach(o=>{let s=i[a],l=s.getAttribute(o),c=l?l.match(gL):null;if(c){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:o,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(vt(1)).subscribe(a=>this._setSvgElement(a),a=>{let o=`Error retrieving icon ${i}:${r}! ${a.message}`;this._errorHandler.handleError(new Error(o))})}}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){return R({type:n,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,a){r&2&&(K("data-mat-icon-type",a._usingFontIcon()?"font":"svg")("data-mat-icon-name",a._svgName||a.fontIcon)("data-mat-icon-namespace",a._svgNamespace||a.fontSet)("fontIcon",a._usingFontIcon()?a.fontIcon:null),It(a.color?"mat-"+a.color:""),j("mat-icon-inline",a.inline)("mat-icon-no-color",a.color!=="primary"&&a.color!=="accent"&&a.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",H],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,a){r&1&&(Se(),W(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return n})();var bL=new g("cdk-dir-doc",{providedIn:"root",factory:()=>u(G)}),vL=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Wk(n){let t=n?.toLowerCase()||"";return t==="auto"&&typeof navigator<"u"&&navigator?.language?vL.test(navigator.language)?"rtl":"ltr":t==="rtl"?"rtl":"ltr"}var xt=(()=>{class n{get value(){return this.valueSignal()}valueSignal=be("ltr");change=new Q;constructor(){let e=u(bL,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(Wk(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var re=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var Hl=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();function Ta(n){return n.buttons===0||n.detail===0}function Aa(n){let t=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!t&&t.identifier===-1&&(t.radiusX==null||t.radiusX===1)&&(t.radiusY==null||t.radiusY===1)}var Qb;function Kk(){if(Qb==null){let n=typeof document<"u"?document.head:null;Qb=!!(n&&(n.createShadowRoot||n.attachShadow))}return Qb}function hr(n){if(Kk()){let t=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&t instanceof ShadowRoot)return t}return null}function jo(){let n=typeof document<"u"&&document?document.activeElement:null;for(;n&&n.shadowRoot;){let t=n.shadowRoot.activeElement;if(t===n)break;n=t}return n}function gt(n){if(n.composedPath)try{return n.composedPath()[0]}catch(t){}return n.target}var Zb;try{Zb=typeof Intl<"u"&&Intl.v8BreakIterator}catch(n){Zb=!1}var Be=(()=>{class n{_platformId=u(wa);isBrowser=this._platformId?dk(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Zb)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var Ul;function Yk(){if(Ul==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Ul=!0}))}finally{Ul=Ul||!1}return Ul}function Ho(n){return Yk()?n:!!n.capture}function Nt(n){return n instanceof U?n.nativeElement:n}var Qk=new g("cdk-input-modality-detector-options"),Zk={ignoreKeys:[18,17,224,91,16]},Xk=650,Xb={passive:!0,capture:!0},Jk=(()=>{class n{_platform=u(Be);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new Ct(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=gt(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<Xk||(this._modality.next(Ta(e)?"keyboard":"mouse"),this._mostRecentTarget=gt(e))};_onTouchstart=e=>{if(Aa(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=gt(e)};constructor(){let e=u(T),i=u(G),r=u(Qk,{optional:!0});if(this._options=v(v({},Zk),r),this.modalityDetected=this._modality.pipe(Ps(1)),this.modalityChanged=this.modalityDetected.pipe(kd()),this._platform.isBrowser){let a=u(ct).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[a.listen(i,"keydown",this._onKeydown,Xb),a.listen(i,"mousedown",this._onMousedown,Xb),a.listen(i,"touchstart",this._onTouchstart,Xb)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),$l=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})($l||{}),eD=new g("cdk-focus-monitor-default-options"),ku=Ho({passive:!0,capture:!0}),Pn=(()=>{class n{_ngZone=u(T);_platform=u(Be);_inputModalityDetector=u(Jk);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=u(G);_stopInputModalityDetector=new S;constructor(){let e=u(eD,{optional:!0});this._detectionMode=e?.detectionMode||$l.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=gt(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=Nt(e);if(!this._platform.isBrowser||r.nodeType!==1)return Y();let a=hr(r)||this._document,o=this._elementInfo.get(r);if(o)return i&&(o.checkChildren=!0),o.subject;let s={checkChildren:i,subject:new S,rootNode:a};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=Nt(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let a=Nt(e),o=this._document.activeElement;a===o?this._getClosestElementsInfo(a).forEach(([s,l])=>this._originChanged(s,i,l)):(this._setOrigin(i),typeof a.focus=="function"&&a.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===$l.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===$l.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?Xk:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),a=gt(e);!r||!r.checkChildren&&i!==a||this._originChanged(i,this._getFocusOrigin(a),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,ku),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,ku)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(De(this._stopInputModalityDetector)).subscribe(a=>{this._setOrigin(a,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,ku),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,ku),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,a)=>{(a===e||r.checkChildren&&a.contains(e))&&i.push([a,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let a=e.labels;if(a){for(let o=0;o<a.length;o++)if(a[o].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var ev=(()=>{class n{_platform=u(Be);isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return yL(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let i=_L(IL(e));if(i&&(tD(i)===-1||!this.isVisible(i)))return!1;let r=e.nodeName.toLowerCase(),a=tD(e);return e.hasAttribute("contenteditable")?a!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!DL(e)?!1:r==="audio"?e.hasAttribute("controls")?a!==-1:!1:r==="video"?a===-1?!1:a!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,i){return EL(e)&&!this.isDisabled(e)&&(i?.ignoreInert||!e.closest?.("[inert]"))&&(i?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function _L(n){try{return n.frameElement}catch(t){return null}}function yL(n){return!!(n.offsetWidth||n.offsetHeight||typeof n.getClientRects=="function"&&n.getClientRects().length)}function wL(n){let t=n.nodeName.toLowerCase();return t==="input"||t==="select"||t==="button"||t==="textarea"}function xL(n){return CL(n)&&n.type=="hidden"}function SL(n){return kL(n)&&n.hasAttribute("href")}function CL(n){return n.nodeName.toLowerCase()=="input"}function kL(n){return n.nodeName.toLowerCase()=="a"}function nD(n){if(!n.hasAttribute("tabindex")||n.tabIndex===void 0)return!1;let t=n.getAttribute("tabindex");return!!(t&&!isNaN(parseInt(t,10)))}function tD(n){if(!nD(n))return null;let t=parseInt(n.getAttribute("tabindex")||"",10);return isNaN(t)?-1:t}function DL(n){let t=n.nodeName.toLowerCase(),e=t==="input"&&n.type;return e==="text"||e==="password"||t==="select"||t==="textarea"}function EL(n){return xL(n)?!1:wL(n)||SL(n)||n.hasAttribute("contenteditable")||nD(n)}function IL(n){return n.ownerDocument&&n.ownerDocument.defaultView||window}var Jb=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(t){this._enabled=t,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_enabled=!0;constructor(t,e,i,r,a=!1,o){this._element=t,this._checker=e,this._ngZone=i,this._document=r,this._injector=o,a||this.attachAnchors()}destroy(){let t=this._startAnchor,e=this._endAnchor;t&&(t.removeEventListener("focus",this.startAnchorListener),t.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(t)))})}focusFirstTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(t)))})}focusLastTabbableElementWhenReady(t){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(t)))})}_getRegionBoundary(t){let e=this._element.querySelectorAll(`[cdk-focus-region-${t}], [cdkFocusRegion${t}], [cdk-focus-${t}]`);return t=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(t){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let i=this._getFirstTabbableElement(e);return i?.focus(t),!!i}return e.focus(t),!0}return this.focusFirstTabbableElement(t)}focusFirstTabbableElement(t){let e=this._getRegionBoundary("start");return e&&e.focus(t),!!e}focusLastTabbableElement(t){let e=this._getRegionBoundary("end");return e&&e.focus(t),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let i=0;i<e.length;i++){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[i]):null;if(r)return r}return null}_getLastTabbableElement(t){if(this._checker.isFocusable(t)&&this._checker.isTabbable(t))return t;let e=t.children;for(let i=e.length-1;i>=0;i--){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[i]):null;if(r)return r}return null}_createAnchor(){let t=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,t),t.classList.add("cdk-visually-hidden"),t.classList.add("cdk-focus-trap-anchor"),t.setAttribute("aria-hidden","true"),t}_toggleAnchorTabIndex(t,e){t?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(t){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(t,this._startAnchor),this._toggleAnchorTabIndex(t,this._endAnchor))}_executeOnStable(t){yt(t,{injector:this._injector})}},iD=(()=>{class n{_checker=u(ev);_ngZone=u(T);_document=u(G);_injector=u(z);constructor(){u(Xe).load(mr)}create(e,i=!1){return new Jb(e,this._checker,this._ngZone,this._document,i,this._injector)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function Uo(n){return Array.isArray(n)?n:[n]}var rD=new Set,Ra,$o=(()=>{class n{_platform=u(Be);_nonce=u(Lr,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):NL}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&ML(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function ML(n,t){if(!rD.has(n))try{Ra||(Ra=document.createElement("style"),t&&Ra.setAttribute("nonce",t),Ra.setAttribute("type","text/css"),document.head.appendChild(Ra)),Ra.sheet&&(Ra.sheet.insertRule(`@media ${n.replace(/[{}]/g,"")} {body{ }}`,0),rD.add(n))}catch(e){console.error(e)}}function NL(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}var tv=(()=>{class n{_mediaMatcher=u($o);_zone=u(T);_queries=new Map;_destroySubject=new S;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return aD(Uo(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=aD(Uo(e)).map(o=>this._registerQuery(o).observable),a=sa(r);return a=Dr(a.pipe(vt(1)),a.pipe(Ps(1),la(0))),a.pipe(se(o=>{let s={matches:!1,breakpoints:{}};return o.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let i=this._mediaMatcher.matchMedia(e),a={observable:new ie(o=>{let s=l=>this._zone.run(()=>o.next(l));return i.addListener(s),()=>{i.removeListener(s)}}).pipe(kt(i),se(({matches:o})=>({query:e,matches:o})),De(this._destroySubject)),mql:i};return this._queries.set(e,a),a}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function aD(n){return n.map(t=>t.split(",")).reduce((t,e)=>t.concat(e)).map(t=>t.trim())}function hi(n,t=0){return oD(n)?Number(n):arguments.length===2?t:0}function oD(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}function TL(n){if(n.type==="characterData"&&n.target instanceof Comment)return!0;if(n.type==="childList"){for(let t=0;t<n.addedNodes.length;t++)if(!(n.addedNodes[t]instanceof Comment))return!1;for(let t=0;t<n.removedNodes.length;t++)if(!(n.removedNodes[t]instanceof Comment))return!1;return!0}return!1}var AL=(()=>{class n{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),RL=(()=>{class n{_mutationObserverFactory=u(AL);_observedElements=new Map;_ngZone=u(T);ngOnDestroy(){this._observedElements.forEach((e,i)=>this._cleanupObserver(i))}observe(e){let i=Nt(e);return new ie(r=>{let o=this._observeElement(i).pipe(se(s=>s.filter(l=>!TL(l))),Ie(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{o.unsubscribe(),this._unobserveElement(i)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let i=new S,r=this._mutationObserverFactory.create(a=>i.next(a));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:i,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:i,stream:r}=this._observedElements.get(e);i&&i.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),sD=(()=>{class n{_contentObserver=u(RL);_elementRef=u(U);event=new Q;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=hi(e),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(la(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",H],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return n})();var OL=200,Du=class{_letterKeyStream=new S;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new S;selectedItem=this._selectedItem;constructor(t,e){let i=typeof e?.debounceInterval=="number"?e.debounceInterval:OL;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(t),this._setupKeyHandler(i)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(t){this._selectedItemIndex=t}setItems(t){this._items=t}handleKey(t){let e=t.keyCode;t.key&&t.key.length===1?this._letterKeyStream.next(t.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(t){this._letterKeyStream.pipe(At(e=>this._pressedLetters.push(e)),la(t),Ie(()=>this._pressedLetters.length>0),se(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let i=1;i<this._items.length+1;i++){let r=(this._selectedItemIndex+i)%this._items.length,a=this._items[r];if(!this._skipPredicateFn?.(a)&&a.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(a);break}}this._pressedLetters=[]})}};function on(n,...t){return t.length?t.some(e=>n[e]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Go=class{_items;_activeItemIndex=be(-1);_activeItem=be(null);_wrap=!1;_typeaheadSubscription=pe.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=t=>t.disabled;constructor(t,e){this._items=t,t instanceof ir?this._itemChangesSubscription=t.changes.subscribe(i=>this._itemsChanged(i.toArray())):Gn(t)&&(this._effectRef=Ni(()=>this._itemsChanged(t()),{injector:e}))}tabOut=new S;change=new S;skipPredicate(t){return this._skipPredicateFn=t,this}withWrap(t=!0){return this._wrap=t,this}withVerticalOrientation(t=!0){return this._vertical=t,this}withHorizontalOrientation(t){return this._horizontal=t,this}withAllowedModifierKeys(t){return this._allowedModifierKeys=t,this}withTypeAhead(t=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Du(e,{debounceInterval:typeof t=="number"?t:void 0,skipPredicate:i=>this._skipPredicateFn(i)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(i=>{this.setActiveItem(i)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(t=!0){return this._homeAndEnd=t,this}withPageUpDown(t=!0,e=10){return this._pageUpAndDown={enabled:t,delta:e},this}setActiveItem(t){let e=this._activeItem();this.updateActiveItem(t),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(t){let e=t.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(a=>!t[a]||this._allowedModifierKeys.indexOf(a)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let a=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(a>0?a:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let a=this._activeItemIndex()+this._pageUpAndDown.delta,o=this._getItemsArray().length;this._setActiveItemByIndex(a<o?a:o-1,-1);break}else return;default:(r||on(t,"shiftKey"))&&this._typeahead?.handleKey(t);return}this._typeahead?.reset(),t.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(t){let e=this._getItemsArray(),i=typeof t=="number"?t:e.indexOf(t),r=e[i];this._activeItem.set(r??null),this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(t){this._wrap?this._setActiveInWrapMode(t):this._setActiveInDefaultMode(t)}_setActiveInWrapMode(t){let e=this._getItemsArray();for(let i=1;i<=e.length;i++){let r=(this._activeItemIndex()+t*i+e.length)%e.length,a=e[r];if(!this._skipPredicateFn(a)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(t){this._setActiveItemByIndex(this._activeItemIndex()+t,t)}_setActiveItemByIndex(t,e){let i=this._getItemsArray();if(i[t]){for(;this._skipPredicateFn(i[t]);)if(t+=e,!i[t])return;this.setActiveItem(t)}}_getItemsArray(){return Gn(this._items)?this._items():this._items instanceof ir?this._items.toArray():this._items}_itemsChanged(t){this._typeahead?.setItems(t);let e=this._activeItem();if(e){let i=t.indexOf(e);i>-1&&i!==this._activeItemIndex()&&(this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i))}}};var Gl=class extends Go{setActiveItem(t){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(t),this.activeItem&&this.activeItem.setActiveStyles()}};var Wl=class extends Go{_origin="program";setFocusOrigin(t){return this._origin=t,this}setActiveItem(t){super.setActiveItem(t),this.activeItem&&this.activeItem.focus(this._origin)}};var mD=new Map,$e=class n{_appId=u(tr);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(t,e=!1){this._appId!=="ng"&&(t+=this._appId);let i=mD.get(t);return i===void 0?i=0:i++,mD.set(t,i),`${t}${e?n._infix+"-":""}${i}`}static \u0275fac=function(e){return new(e||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})};var hD=" ";function PL(n,t,e){let i=Iu(n,t);e=e.trim(),!i.some(r=>r.trim()===e)&&(i.push(e),n.setAttribute(t,i.join(hD)))}function FL(n,t,e){let i=Iu(n,t);e=e.trim();let r=i.filter(a=>a!==e);r.length?n.setAttribute(t,r.join(hD)):n.removeAttribute(t)}function Iu(n,t){return n.getAttribute(t)?.match(/\S+/g)??[]}var pD="cdk-describedby-message",Eu="cdk-describedby-host",av=0,fD=(()=>{class n{_platform=u(Be);_document=u(G);_messageRegistry=new Map;_messagesContainer=null;_id=`${av++}`;constructor(){u(Xe).load(mr),this._id=u(tr)+"-"+av++}describe(e,i,r){if(!this._canBeDescribed(e,i))return;let a=rv(i,r);typeof i!="string"?(uD(i,this._id),this._messageRegistry.set(a,{messageElement:i,referenceCount:0})):this._messageRegistry.has(a)||this._createMessageElement(i,r),this._isElementDescribedByMessage(e,a)||this._addMessageReference(e,a)}removeDescription(e,i,r){if(!i||!this._isElementNode(e))return;let a=rv(i,r);if(this._isElementDescribedByMessage(e,a)&&this._removeMessageReference(e,a),typeof i=="string"){let o=this._messageRegistry.get(a);o&&o.referenceCount===0&&this._deleteMessageElement(a)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${Eu}="${this._id}"]`);for(let i=0;i<e.length;i++)this._removeCdkDescribedByReferenceIds(e[i]),e[i].removeAttribute(Eu);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,i){let r=this._document.createElement("div");uD(r,this._id),r.textContent=e,i&&r.setAttribute("role",i),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(rv(e,i),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",i=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let a=0;a<i.length;a++)i[a].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let i=Iu(e,"aria-describedby").filter(r=>r.indexOf(pD)!=0);e.setAttribute("aria-describedby",i.join(" "))}_addMessageReference(e,i){let r=this._messageRegistry.get(i);PL(e,"aria-describedby",r.messageElement.id),e.setAttribute(Eu,this._id),r.referenceCount++}_removeMessageReference(e,i){let r=this._messageRegistry.get(i);r.referenceCount--,FL(e,"aria-describedby",r.messageElement.id),e.removeAttribute(Eu)}_isElementDescribedByMessage(e,i){let r=Iu(e,"aria-describedby"),a=this._messageRegistry.get(i),o=a&&a.messageElement.id;return!!o&&r.indexOf(o)!=-1}_canBeDescribed(e,i){if(!this._isElementNode(e))return!1;if(i&&typeof i=="object")return!0;let r=i==null?"":`${i}`.trim(),a=e.getAttribute("aria-label");return r?!a||a.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function rv(n,t){return typeof n=="string"?`${t||""}/${n}`:n}function uD(n,t){n.id||(n.id=`${pD}-${t}-${av++}`)}var LL=new g("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),BL=new g("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),VL=0,Mu=(()=>{class n{_ngZone=u(T);_defaultOptions=u(BL,{optional:!0});_liveElement;_document=u(G);_sanitizer=u(zl);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=u(LL,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...i){let r=this._defaultOptions,a,o;return i.length===1&&typeof i[0]=="number"?o=i[0]:[a,o]=i,this.clear(),clearTimeout(this._previousTimeout),a||(a=r&&r.politeness?r.politeness:"polite"),o==null&&r&&(o=r.duration),this._liveElement.setAttribute("aria-live",a),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:Bk(this._liveElement,e,this._sanitizer),typeof o=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),o)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",i=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let a=0;a<i.length;a++)i[a].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${VL++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let a=i[r],o=a.getAttribute("aria-owns");o?o.indexOf(e)===-1&&a.setAttribute("aria-owns",o+" "+e):a.setAttribute("aria-owns",e)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var Oa;function gD(){if(Oa==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Oa=!1,Oa;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Oa=!0;else{let n=Element.prototype.scrollTo;n?Oa=!/\{\s*\[native code\]\s*\}/.test(n.toString()):Oa=!1}}return Oa}function ov(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var sv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})(),bD={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var zL=new g("MATERIAL_ANIMATIONS"),vD=null;function jL(){return u(zL,{optional:!0})?.animationsDisabled||u(Fr,{optional:!0})==="NoopAnimations"?"di-disabled":(vD??=u($o).matchMedia("(prefers-reduced-motion)").matches,vD?"reduced-motion":"enabled")}function Ve(){return jL()!=="enabled"}function St(n){return n==null?"":typeof n=="string"?n:`${n}px`}function Cn(n){return n!=null&&`${n}`!="false"}var Kn=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(Kn||{}),lv=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Kn.HIDDEN;constructor(t,e,i,r=!1){this._renderer=t,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},_D=Ho({passive:!0,capture:!0}),cv=class{_events=new Map;addHandler(t,e,i,r){let a=this._events.get(e);if(a){let o=a.get(i);o?o.add(r):a.set(i,new Set([r]))}else this._events.set(e,new Map([[i,new Set([r])]])),t.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,_D)})}removeHandler(t,e,i){let r=this._events.get(t);if(!r)return;let a=r.get(e);a&&(a.delete(i),a.size===0&&r.delete(e),r.size===0&&(this._events.delete(t),document.removeEventListener(t,this._delegateEventHandler,_D)))}_delegateEventHandler=t=>{let e=gt(t);e&&this._events.get(t.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(a=>a.handleEvent(t))})}},ql={enterDuration:225,exitDuration:150},HL=800,yD=Ho({passive:!0,capture:!0}),wD=["mousedown","touchstart"],xD=["mouseup","mouseleave","touchend","touchcancel"],UL=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return n})(),Pa=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new cv;constructor(t,e,i,r,a){this._target=t,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=Nt(i)),a&&a.get(Xe).load(UL)}fadeInRipple(t,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),a=v(v({},ql),i.animation);i.centered&&(t=r.left+r.width/2,e=r.top+r.height/2);let o=i.radius||$L(t,e,r),s=t-r.left,l=e-r.top,c=a.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-o}px`,d.style.top=`${l-o}px`,d.style.height=`${o*2}px`,d.style.width=`${o*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let m=window.getComputedStyle(d),p=m.transitionProperty,h=m.transitionDuration,f=p==="none"||h==="0s"||h==="0s, 0s"||r.width===0&&r.height===0,b=new lv(this,d,i,f);d.style.transform="scale3d(1, 1, 1)",b.state=Kn.FADING_IN,i.persistent||(this._mostRecentTransientRipple=b);let w=null;return!f&&(c||a.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let N=()=>{w&&(w.fallbackTimer=null),clearTimeout(L),this._finishRippleTransition(b)},k=()=>this._destroyRipple(b),L=setTimeout(k,c+100);d.addEventListener("transitionend",N),d.addEventListener("transitioncancel",k),w={onTransitionEnd:N,onTransitionCancel:k,fallbackTimer:L}}),this._activeRipples.set(b,w),(f||!c)&&this._finishRippleTransition(b),b}fadeOutRipple(t){if(t.state===Kn.FADING_OUT||t.state===Kn.HIDDEN)return;let e=t.element,i=v(v({},ql),t.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",t.state=Kn.FADING_OUT,(t._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(t)}fadeOutAll(){this._getActiveRipples().forEach(t=>t.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(t=>{t.config.persistent||t.fadeOut()})}setupTriggerEvents(t){let e=Nt(t);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,wD.forEach(i=>{n._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(t){t.type==="mousedown"?this._onMousedown(t):t.type==="touchstart"?this._onTouchStart(t):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{xD.forEach(e=>{this._triggerElement.addEventListener(e,this,yD)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(t){t.state===Kn.FADING_IN?this._startFadeOutTransition(t):t.state===Kn.FADING_OUT&&this._destroyRipple(t)}_startFadeOutTransition(t){let e=t===this._mostRecentTransientRipple,{persistent:i}=t.config;t.state=Kn.VISIBLE,!i&&(!e||!this._isPointerDown)&&t.fadeOut()}_destroyRipple(t){let e=this._activeRipples.get(t)??null;this._activeRipples.delete(t),this._activeRipples.size||(this._containerRect=null),t===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),t.state=Kn.HIDDEN,e!==null&&(t.element.removeEventListener("transitionend",e.onTransitionEnd),t.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),t.element.remove()}_onMousedown(t){let e=Ta(t),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+HL;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(t.clientX,t.clientY,this._target.rippleConfig))}_onTouchStart(t){if(!this._target.rippleDisabled&&!Aa(t)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=t.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(t=>{let e=t.state===Kn.VISIBLE||t.config.terminateOnPointerUp&&t.state===Kn.FADING_IN;!t.config.persistent&&e&&t.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let t=this._triggerElement;t&&(wD.forEach(e=>n._eventManager.removeHandler(e,t,this)),this._pointerUpEventsRegistered&&(xD.forEach(e=>t.removeEventListener(e,this,yD)),this._pointerUpEventsRegistered=!1))}};function $L(n,t,e){let i=Math.max(Math.abs(n-e.left),Math.abs(n-e.right)),r=Math.max(Math.abs(t-e.top),Math.abs(t-e.bottom));return Math.sqrt(i*i+r*r)}var Fa=new g("mat-ripple-global-options"),zr=(()=>{class n{_elementRef=u(U);_animationsDisabled=Ve();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=u(T),i=u(Be),r=u(Fa,{optional:!0}),a=u(z);this._globalOptions=r||{},this._rippleRenderer=new Pa(this,e,this._elementRef,i,a)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:v(v(v({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,v(v({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,v(v({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&j("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return n})();var GL={capture:!0},WL=["focus","mousedown","mouseenter","touchstart"],dv="mat-ripple-loader-uninitialized",mv="mat-ripple-loader-class-name",SD="mat-ripple-loader-centered",Nu="mat-ripple-loader-disabled",Tu=(()=>{class n{_document=u(G);_animationsDisabled=Ve();_globalRippleOptions=u(Fa,{optional:!0});_platform=u(Be);_ngZone=u(T);_injector=u(z);_eventCleanups;_hosts=new Map;constructor(){let e=u(ct).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>WL.map(i=>e.listen(this._document,i,this._onInteraction,GL)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(dv,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(mv))&&e.setAttribute(mv,i.className||""),i.centered&&e.setAttribute(SD,""),i.disabled&&e.setAttribute(Nu,"")}setDisabled(e,i){let r=this._hosts.get(e);if(r){let a=i||this._isGloballyDisabled();r.target.rippleDisabled=a,!a&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))}else i?e.setAttribute(Nu,""):e.removeAttribute(Nu)}_onInteraction=e=>{let i=gt(e);if(i instanceof HTMLElement){let r=i.closest(`[${dv}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(mv)),e.append(i);let r=this._globalRippleOptions,a=this._animationsDisabled?0:r?.animation?.enterDuration??ql.enterDuration,o=this._animationsDisabled?0:r?.animation?.exitDuration??ql.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||e.hasAttribute(Nu),rippleConfig:{centered:e.hasAttribute(SD),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:a,exitDuration:o}}},l=new Pa(s,this._ngZone,i,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(dv)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var hn=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return n})();var qL=new g("MAT_BUTTON_CONFIG");function CD(n){return n==null?void 0:Ft(n)}var Au=(()=>{class n{_elementRef=u(U);_ngZone=u(T);_animationsDisabled=Ve();_config=u(qL,{optional:!0});_focusMonitor=u(Pn);_cleanupClick;_renderer=u(Ye);_rippleLoader=u(Tu);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=Po(!1,{transform:H});constructor(){u(Xe).load(hn);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(K("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),It(r.color?"mat-"+r.color:""),j("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",H],disabled:[2,"disabled","disabled",H],ariaDisabled:[2,"aria-disabled","ariaDisabled",H],disabledInteractive:[2,"disabledInteractive","disabledInteractive",H],tabIndex:[2,"tabIndex","tabIndex",CD],_tabindex:[2,"tabindex","_tabindex",CD],showProgress:[1,"showProgress"]}})}return n})();var kD=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),pr=(()=>{class n extends Au{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=KL(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?kD.get(this._appearance):null,a=kD.get(e);r&&i.remove(...r),i.add(...a),this._appearance=e}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(a,o){a&1&&(rt(0,"div",2),W(1,3),dt())}return R({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[Me],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(o,s){o&1&&(Se(e),wn(0,"span",0),W(1),rt(2,"span",1),W(3,1),dt(),W(4,2),le(5,r,2,0,"div",2),wn(6,"span",3)(7,"span",4)),o&2&&(j("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),C(5),ce(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();function KL(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var DD=(()=>{class n extends Au{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["*",[["","progressIndicator",""]]],i=["*","[progressIndicator]"];function r(a,o){a&1&&(rt(0,"div",1),W(1,1),dt())}return R({type:n,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[Me],ngContentSelectors:i,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(o,s){o&1&&(Se(e),wn(0,"span",0),W(1),le(2,r,2,0,"div",1),wn(3,"span",2)(4,"span",3)),o&2&&(C(2),ce(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return n})();var uv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var Kl=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new S;bulk={select:t=>this._select(t),deselect:t=>this._deselect(t),setSelection:t=>this._setSelection(t)};constructor(t=!1,e,i=!0,r){this._multiple=t,this._emitChanges=i,this.compareWith=r,e&&e.length&&(t?e.forEach(a=>this._markSelected(a)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){return this._select(t)}deselect(...t){return this._deselect(t)}setSelection(...t){return this._setSelection(t)}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_select(t){this._verifyValueAssignment(t),t.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(t){this._verifyValueAssignment(t),t.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(t){this._verifyValueAssignment(t);let e=this.selected,i=new Set(t.map(a=>this._getConcreteValue(a)));t.forEach(a=>this._markSelected(a)),e.filter(a=>!i.has(this._getConcreteValue(a,i))).forEach(a=>this._unmarkSelected(a));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(t,i))return i;return t}else return t}};var RD=(()=>{class n{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||n)(Ze(Ye),Ze(U))};static \u0275dir=O({type:n})}return n})(),YL=(()=>{class n extends RD{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,features:[Me]})}return n})(),tc=new g("");var QL={provide:tc,useExisting:Kt(()=>OD),multi:!0};function ZL(){let n=On()?On().getUserAgent():"";return/android (\d+)/.test(n.toLowerCase())}var XL=new g(""),OD=(()=>{class n extends RD{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!ZL())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||n)(Ze(Ye),Ze(U),Ze(XL,8))};static \u0275dir=O({type:n,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&ee("input",function(o){return r._handleInput(o.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(o){return r._compositionEnd(o.target.value)})},standalone:!1,features:[Le([QL]),Me]})}return n})();function gv(n){return n==null||bv(n)===0}function bv(n){return n==null?null:Array.isArray(n)||typeof n=="string"?n.length:n instanceof Set?n.size:null}var La=new g(""),PD=new g(""),JL=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,ec=class{static min(t){return e2(t)}static max(t){return t2(t)}static required(t){return FD(t)}static requiredTrue(t){return n2(t)}static email(t){return i2(t)}static minLength(t){return r2(t)}static maxLength(t){return a2(t)}static pattern(t){return o2(t)}static nullValidator(t){return Ou()}static compose(t){return HD(t)}static composeAsync(t){return UD(t)}};function e2(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<n?{min:{min:n,actual:t.value}}:null}}function t2(n){return t=>{if(t.value==null||n==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>n?{max:{max:n,actual:t.value}}:null}}function FD(n){return gv(n.value)?{required:!0}:null}function n2(n){return n.value===!0?null:{required:!0}}function i2(n){return gv(n.value)||JL.test(n.value)?null:{email:!0}}function r2(n){return t=>{let e=t.value?.length??bv(t.value);return e===null||e===0?null:e<n?{minlength:{requiredLength:n,actualLength:e}}:null}}function a2(n){return t=>{let e=t.value?.length??bv(t.value);return e!==null&&e>n?{maxlength:{requiredLength:n,actualLength:e}}:null}}function o2(n){if(!n)return Ou;let t,e;return typeof n=="string"?(e="",n.charAt(0)!=="^"&&(e+="^"),e+=n,n.charAt(n.length-1)!=="$"&&(e+="$"),t=new RegExp(e)):(e=n.toString(),t=n),i=>{if(gv(i.value))return null;let r=i.value;return t.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Ou(n){return null}function LD(n){return n!=null}function BD(n){return or(n)?qe(n):n}function VD(n){let t={};return n.forEach(e=>{t=e!=null?v(v({},t),e):t}),Object.keys(t).length===0?null:t}function zD(n,t){return t.map(e=>e(n))}function s2(n){return!n.validate}function jD(n){return n.map(t=>s2(t)?t:e=>t.validate(e))}function HD(n){if(!n)return null;let t=n.filter(LD);return t.length==0?null:function(e){return VD(zD(e,t))}}function vv(n){return n!=null?HD(jD(n)):null}function UD(n){if(!n)return null;let t=n.filter(LD);return t.length==0?null:function(e){let i=zD(e,t).map(BD);return Rs(i).pipe(se(VD))}}function _v(n){return n!=null?UD(jD(n)):null}function ED(n,t){return n===null?[t]:Array.isArray(n)?[...n,t]:[n,t]}function $D(n){return n._rawValidators}function GD(n){return n._rawAsyncValidators}function pv(n){return n?Array.isArray(n)?n:[n]:[]}function Pu(n,t){return Array.isArray(n)?n.includes(t):n===t}function ID(n,t){let e=pv(t);return pv(n).forEach(r=>{Pu(e,r)||e.push(r)}),e}function MD(n,t){return pv(t).filter(e=>!Pu(n,e))}var Fu=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=vv(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=_v(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}},Ko=class extends Fu{name;get formDirective(){return null}get path(){return null}};var Yl="VALID",Ru="INVALID",Wo="PENDING",Ql="DISABLED",jr=class{},Lu=class extends jr{value;source;constructor(t,e){super(),this.value=t,this.source=e}},Xl=class extends jr{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}},Jl=class extends jr{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}},qo=class extends jr{status;source;constructor(t,e){super(),this.status=t,this.source=e}},Bu=class extends jr{source;constructor(t){super(),this.source=t}},Yo=class extends jr{source;constructor(t){super(),this.source=t}};function WD(n){return($u(n)?n.validators:n)||null}function l2(n){return Array.isArray(n)?vv(n):n||null}function qD(n,t){return($u(t)?t.asyncValidators:n)||null}function c2(n){return Array.isArray(n)?_v(n):n||null}function $u(n){return n!=null&&!Array.isArray(n)&&typeof n=="object"}function d2(n,t,e){let i=n.controls;if(!(t?Object.keys(i):i).length)throw new y(1e3,"");if(!KD(i,e))throw new y(1001,"")}function m2(n,t,e){n._forEachChild((i,r)=>{if(e[r]===void 0)throw new y(-1002,"")})}var u2=Symbol();var Vu=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=be(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this[u2]=!0,this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return Te(this.statusReactive)}set status(t){Te(()=>this.statusReactive.set(t))}_status=rn(()=>this.statusReactive());statusReactive=be(void 0);get valid(){return this.status===Yl}get invalid(){return this.status===Ru}get pending(){return this.status===Wo}get disabled(){return this.status===Ql}get enabled(){return this.status!==Ql}get errors(){return Te(this.errorsReactive)}set errors(t){Te(()=>this.errorsReactive.set(t))}_errors=rn(()=>this.errorsReactive());errorsReactive=be(null);get pristine(){return Te(this.pristineReactive)}set pristine(t){Te(()=>this.pristineReactive.set(t))}_pristine=rn(()=>this.pristineReactive());pristineReactive=be(!0);get dirty(){return!this.pristine}get touched(){return Te(this.touchedReactive)}set touched(t){Te(()=>this.touchedReactive.set(t))}_touched=rn(()=>this.touchedReactive());touchedReactive=be(!1);get untouched(){return!this.touched}_events=new S;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(ID(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(ID(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(MD(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(MD(t,this._rawAsyncValidators))}hasValidator(t){return Pu(this._rawValidators,t)}hasAsyncValidator(t){return Pu(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(te(v({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new Jl(!0,i))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:i})}),t.onlySelf||this._parent?._updateTouched(t,i),e&&t.emitEvent!==!1&&this._events.next(new Jl(!1,i))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let i=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(te(v({},t),{sourceControl:i})),e&&t.emitEvent!==!1&&this._events.next(new Xl(!1,i))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=t.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,i),e&&t.emitEvent!==!1&&this._events.next(new Xl(!0,i))}markAsPending(t={}){this.status=Wo;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new qo(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(te(v({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=Ql,this.errors=null,this._forEachChild(r=>{r.disable(te(v({},t),{onlySelf:!0}))}),this._updateValue();let i=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Lu(this.value,i)),this._events.next(new qo(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(te(v({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=Yl,this._forEachChild(i=>{i.enable(te(v({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(te(v({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Yl||this.status===Wo)&&this._runAsyncValidator(i,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Lu(this.value,e)),this._events.next(new qo(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(te(v({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Ql:Yl}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=Wo,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let i=BD(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(t,e){let i=e?this.get(e):this;return i?.errors?i.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,i){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||i)&&this._events.next(new qo(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,i)}_initObservables(){this.valueChanges=new Q,this.statusChanges=new Q}_calculateStatus(){return this._allControlsDisabled()?Ql:this.errors?Ru:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Wo)?Wo:this._anyControlsHaveStatus(Ru)?Ru:Yl}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,t.onlySelf||this._parent?._updatePristine(t,e),r&&this._events.next(new Xl(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new Jl(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){$u(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=l2(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=c2(this._rawAsyncValidators)}_updateHasRequiredValidator(){Te(()=>this._hasRequired.set(this.hasValidator(ec.required)))}};function KD(n,t){return Object.hasOwn(n,t)}function h2(n){return n.tagName==="INPUT"||n.tagName==="SELECT"||n.tagName==="TEXTAREA"}function p2(n,t,e,i){switch(e){case"name":n.setAttribute(t,e,i);break;case"disabled":case"readonly":case"required":i?n.setAttribute(t,e,""):n.removeAttribute(t,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?n.setAttribute(t,e,i.toString()):n.removeAttribute(t,e);break}}var fv=class{kind;context;control;message;constructor({kind:t,context:e,control:i}){this.kind=t,this.context=e,this.control=i}};var yv=new g("",{factory:()=>YD}),YD="always";function ND(n,t,e=!0){let i=()=>{};t?.valueAccessor?.registerOnChange(i),t?.valueAccessor?.registerOnTouched(i),ju(n,t),n&&(t._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function zu(n,t){n.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function wv(n,t){let e=$D(n);t.validator!==null?n.setValidators(ED(e,t.validator)):typeof e=="function"&&n.setValidators([e]);let i=GD(n);t.asyncValidator!==null?n.setAsyncValidators(ED(i,t.asyncValidator)):typeof i=="function"&&n.setAsyncValidators([i]);let r=()=>n.updateValueAndValidity();zu(t._rawValidators,r),zu(t._rawAsyncValidators,r)}function ju(n,t){let e=!1;if(n!==null){if(t.validator!==null){let r=$D(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==t.validator);a.length!==r.length&&(e=!0,n.setValidators(a))}}if(t.asyncValidator!==null){let r=GD(n);if(Array.isArray(r)&&r.length>0){let a=r.filter(o=>o!==t.asyncValidator);a.length!==r.length&&(e=!0,n.setAsyncValidators(a))}}}let i=()=>{};return zu(t._rawValidators,i),zu(t._rawAsyncValidators,i),e}function QD(n,t){n==null,wv(n,t)}function f2(n,t){return ju(n,t)}function g2(n){return Object.getPrototypeOf(n.constructor)===YL}function ZD(n,t){n._syncPendingControls(),t.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function b2(n,t){if(!t)return null;Array.isArray(t);let e,i,r;return t.forEach(a=>{a.constructor===OD?e=a:g2(a)?i=a:r=a}),r||i||e||null}function v2(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}var _2=(()=>{class n{_validator=Ou;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=be(void 0);ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(i);this.enabledReactive.set(r),this._validator=r?this.createValidator(i):Ou,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,features:[Qe]})}return n})();var y2={provide:La,useExisting:Kt(()=>XD),multi:!0};var XD=(()=>{class n extends _2{required;inputName="required";normalizeInput=H;createValidator=e=>FD;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&K("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Le([y2]),Me]})}return n})();var Hu=class extends Fu{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof Yo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=b2(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(t,e,i){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(st)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.control,e=this.injector?.get(Ae);if(!t||!e)return;wv(t,this);let i=e.markForCheck.bind(e);if(this.subscription=new pe,this.subscription.add(()=>this.discardPendingCustomValue(t)),typeof t.registerOnChange=="function"){let r=(a,o)=>{this.discardPendingCustomValue(t),o&&this.viewToModelUpdate(a),i()};t.registerOnChange(r),this.subscription.add(()=>t._unregisterOnChange(r))}this.subscription.add(t.valueChanges.subscribe(i)),this.subscription.add(t.statusChanges.subscribe(i)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=t.events.subscribe(r=>{r instanceof Yo&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&t.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(r=>{let a=this.control;a&&(a._pendingValue=r,a._pendingChange=!0,a._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,a.updateOn==="change"&&this.updateControlFromCustom(a))}),t.listenToCustomControlOutput("touch",()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn==="blur"&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!=="submit"&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=h2(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof XD))}updateControlFromCustom(t){let e=t._pendingValue;t._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),t._pendingDirty&&t.markAsDirty(),t.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(t.value)}discardPendingCustomValue(t){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),t._pendingValue=t.value,t._pendingChange=!1,t._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(t){if(!this.isCustomControlBased)return;let e=this.control,i=this.customControlBindings;if(!e||!i)return;this.hasPendingCustomValue&&!e._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(i.value,e.value)||(this.discardPendingCustomValue(e),i.value=e.value,t.setCustomControlModelInput(e.value)),this.bindControlProperty(t,i,"touched",e.touched),this.bindControlProperty(t,i,"dirty",e.dirty),this.bindControlProperty(t,i,"valid",e.valid),this.bindControlProperty(t,i,"invalid",e.invalid),this.bindControlProperty(t,i,"pending",e.pending),this.bindControlProperty(t,i,"disabled",e.disabled);let r=this.requiredValidatorViaDi;if(r){let o=this.isRequired;t.setInputOnDirectives("required",o,(s,l)=>l!==r&&s!==o)}else this.bindControlProperty(t,i,"required",this.isRequired);let a=e.errors;if(i.errors!==a){i.errors=a;let o=this._convertErrors(a);t.setInputOnDirectives("errors",o)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(t,e,i,r){if(e[i]===r)return;e[i]=r;let a=t.setInputOnDirectives(i,r);this.isNativeFormElement&&!a&&(i==="disabled"||i==="required")&&this.renderer&&p2(this.renderer,t.nativeElement,i,r)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([i,r])=>new fv({context:r,kind:i,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,i=rn(()=>{let r=t();return r.length===0?null:r.reduce((a,o)=>(a[o.kind]=o,a),{})});this.parseErrorsValidator=()=>(e=Te(i),e),Ni(()=>{let r=i();r!==e&&(e=r,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Ae)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}};var Uu=class extends Vu{constructor(t,e,i){super(WD(e),qD(i,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){let i=this._find(t);return i||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,i={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let i=this._find(t);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,i={}){let r=this._find(t);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){Te(()=>{m2(this,!0,t),Object.keys(t).forEach(i=>{d2(this,!0,i),this.controls[i].setValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(i=>{let r=this._find(i);r&&r.patchValue(t[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((i,r)=>{i.reset(t?t[r]:null,te(v({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Yo(this))}getRawValue(){return this._reduceChildren({},(t,e,i)=>(t[i]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&t(i,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&t(i))return!0;return!1}_reduceValue(){let t={};return this._reduceChildren(t,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(t,e){let i=t;return this._forEachChild((r,a)=>{i=e(i,r,a)}),i}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return KD(this.controls,t)?this.controls[t]:null}};var w2={provide:Ko,useExisting:Kt(()=>xv)},Zl=Promise.resolve(),xv=(()=>{class n extends Ko{callSetDisabledState;get submitted(){return Te(this.submittedReactive)}_submitted=rn(()=>this.submittedReactive());submittedReactive=be(!1);_directives=new Set;form;ngSubmit=new Q;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new Uu({},vv(e),_v(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Zl.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Zl.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Zl.then(()=>{let i=this._findContainer(e.path),r=new Uu({});QD(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Zl.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){Zl.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),ZD(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Bu(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||n)(Ze(La,10),Ze(PD,10),Ze(yv,8))};static \u0275dir=O({type:n,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&ee("submit",function(o){return r.onSubmit(o)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Le([w2]),Me]})}return n})();function TD(n,t){let e=n.indexOf(t);e>-1&&n.splice(e,1)}function AD(n){return typeof n=="object"&&n!==null&&Object.keys(n).length===2&&"value"in n&&"disabled"in n}var x2=class extends Vu{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,i){super(WD(e),qD(i,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),$u(e)&&(e.nonNullable||e.initialValueIsDefault)&&(AD(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){Te(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Yo(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){TD(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){TD(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){AD(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var S2=n=>n instanceof x2;var C2=(()=>{class n extends Ko{callSetDisabledState;get submitted(){return Te(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=rn(()=>this._submittedReactive());_submittedReactive=be(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new y(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(ju(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);if(!i)throw new y(-1055,!1);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){ND(e.control||null,e,!1),v2(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,ZD(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Bu(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(ND(i||null,e),S2(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);QD(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&f2(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){wv(this.form,this),this._oldForm&&ju(this._oldForm,this)}static \u0275fac=function(i){return new(i||n)(Ze(La,10),Ze(PD,10),Ze(yv,8))};static \u0275dir=O({type:n,features:[Me,Qe]})}return n})(),k2={provide:Ko,useExisting:Kt(()=>Sv)},Sv=(()=>{class n extends C2{form=null;ngSubmit=new Q;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&ee("submit",function(o){return r.onSubmit(o)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Le([k2]),Me]})}return n})();var D2=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var JD=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:yv,useValue:e.callSetDisabledState??YD}]}}static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[D2]})}return n})();var Cv=(()=>{class n{get vertical(){return this._vertical}set vertical(e){this._vertical=Cn(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=Cn(e)}_inset=!1;static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(i,r){i&2&&(K("aria-orientation",r.vertical?"vertical":"horizontal"),j("mat-divider-vertical",r.vertical)("mat-divider-horizontal",!r.vertical)("mat-divider-inset",r.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-top-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--%NS%mat-divider-color, var(--%NS%mat-sys-outline-variant));
  border-right-width: var(--%NS%mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2})}return n})(),nc=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var E2=new g("ListOption"),I2=(()=>{class n{_elementRef=u(U);static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return n})(),M2=(()=>{class n{_elementRef=u(U);static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return n})(),N2=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return n})(),eE=(()=>{class n{_listOption=u(E2,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,hostVars:4,hostBindings:function(i,r){i&2&&j("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return n})(),T2=(()=>{class n extends eE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[Me]})}return n})(),A2=(()=>{class n extends eE{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[Me]})}return n})(),R2=new g("MAT_LIST_CONFIG"),kv=(()=>{class n{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=Cn(e)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(Cn(e))}_disabled=be(!1);_defaultOptions=u(R2,{optional:!0});static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,hostVars:1,hostBindings:function(i,r){i&2&&K("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return n})(),O2=(()=>{class n{_elementRef=u(U);_ngZone=u(T);_listBase=u(kv,{optional:!0});_platform=u(Be);_hostElement;_isButtonElement;_noopAnimations=Ve();_avatars;_icons;set lines(e){this._explicitLines=hi(e,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(e){this._disableRipple=Cn(e)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(e){this._disabled.set(Cn(e))}_disabled=be(!1);_subscriptions=new pe;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){u(Xe).load(hn);let e=u(Fa,{optional:!0});this.rippleConfig=e||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new Pa(this,this._ngZone,this._hostElement,this._platform,u(z)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(en(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(e){if(!this._lines||!this._titles||!this._unscopedContent)return;e&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let a=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",a),r.classList.toggle("mdc-list-item__secondary-text",!a)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let e=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(e+=1),e}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(e=>e.nodeType!==e.COMMENT_NODE).some(e=>!!(e.textContent&&e.textContent.trim()))}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,contentQueries:function(i,r,a){if(i&1&&Et(a,T2,4)(a,A2,4),i&2){let o;B(o=V())&&(r._avatars=o),B(o=V())&&(r._icons=o)}},hostVars:4,hostBindings:function(i,r){i&2&&(K("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),j("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return n})();var tE=(()=>{class n extends kv{static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275cmp=(function(){let e=["*"];return R({type:n,selectors:[["mat-list"]],hostAttrs:[1,"mat-mdc-list","mat-mdc-list-base","mdc-list"],exportAs:["matList"],features:[Le([{provide:kv,useExisting:n}]),Me],ngContentSelectors:e,decls:1,vars:0,template:function(r,a){r&1&&(Se(),W(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return n})(),nE=(()=>{class n extends O2{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(e){this._activated=Cn(e)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275cmp=(function(){let e=["unscopedContent"],i=["text"],r=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return R({type:n,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(s,l,c){if(s&1&&Et(c,M2,5)(c,I2,5)(c,N2,5),s&2){let d;B(d=V())&&(l._lines=d),B(d=V())&&(l._titles=d),B(d=V())&&(l._meta=d)}},viewQuery:function(s,l){if(s&1&&Fe(e,5)(i,5),s&2){let c;B(c=V())&&(l._unscopedContent=c.first),B(c=V())&&(l._itemText=c.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(s,l){s&2&&(K("aria-current",l._getAriaCurrent()),j("mdc-list-item--activated",l.activated)("mdc-list-item--with-leading-avatar",l._avatars.length!==0)("mdc-list-item--with-leading-icon",l._icons.length!==0)("mdc-list-item--with-trailing-meta",l._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",l._hasBothLeadingAndTrailing())("_mat-animation-noopable",l._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[Me],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(s,l){s&1&&(Se(r),W(0),_(1,"span",1),W(2,1),W(3,2),_(4,"span",2,0),ee("cdkObserveContent",function(){return l._updateItemLines(!0)}),W(6,3),x()(),W(7,4),W(8,5),J(9,"div",3))},dependencies:[sD],encapsulation:2})})()}return n})();var Dv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re,nc]})}return n})();var F2=new g("MAT_CARD_CONFIG"),iE=(()=>{class n{appearance;constructor(){let e=u(F2,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){return R({type:n,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(r,a){r&2&&j("mat-mdc-card-outlined",a.appearance==="outlined")("mdc-card--outlined",a.appearance==="outlined")("mat-mdc-card-filled",a.appearance==="filled")("mdc-card--filled",a.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,a){r&1&&(Se(),W(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-color: var(--%NS%mat-card-elevated-container-color, var(--%NS%mat-sys-surface-container-low));
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-elevated-container-elevation, var(--%NS%mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--%NS%mat-card-elevated-container-shape, var(--%NS%mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--%NS%mat-card-outlined-container-color, var(--%NS%mat-sys-surface));
  border-radius: var(--%NS%mat-card-outlined-container-shape, var(--%NS%mat-sys-corner-medium));
  border-width: var(--%NS%mat-card-outlined-outline-width, 1px);
  border-color: var(--%NS%mat-card-outlined-outline-color, var(--%NS%mat-sys-outline-variant));
  box-shadow: var(--%NS%mat-card-outlined-container-elevation, var(--%NS%mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--%NS%mat-card-filled-container-color, var(--%NS%mat-sys-surface-container-highest));
  border-radius: var(--%NS%mat-card-filled-container-shape, var(--%NS%mat-sys-corner-medium));
  box-shadow: var(--%NS%mat-card-filled-container-elevation, var(--%NS%mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--%NS%mat-card-title-text-font, var(--%NS%mat-sys-title-large-font));
  line-height: var(--%NS%mat-card-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-size: var(--%NS%mat-card-title-text-size, var(--%NS%mat-sys-title-large-size));
  letter-spacing: var(--%NS%mat-card-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  font-weight: var(--%NS%mat-card-title-text-weight, var(--%NS%mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--%NS%mat-card-subtitle-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-card-subtitle-text-font, var(--%NS%mat-sys-title-medium-font));
  line-height: var(--%NS%mat-card-subtitle-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  font-size: var(--%NS%mat-card-subtitle-text-size, var(--%NS%mat-sys-title-medium-size));
  letter-spacing: var(--%NS%mat-card-subtitle-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
  font-weight: var(--%NS%mat-card-subtitle-text-weight, var(--%NS%mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2})})()}return n})(),rE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return n})();var aE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return n})(),oE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-card-subtitle"],["","mat-card-subtitle",""],["","matCardSubtitle",""]],hostAttrs:[1,"mat-mdc-card-subtitle"]})}return n})(),sE=(()=>{class n{align="start";static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-card-actions"]],hostAttrs:[1,"mat-mdc-card-actions","mdc-card__actions"],hostVars:2,hostBindings:function(i,r){i&2&&j("mat-mdc-card-actions-align-end",r.align==="end")},inputs:{align:"align"},exportAs:["matCardActions"]})}return n})(),lE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=[[["","mat-card-avatar",""],["","matCardAvatar",""]],[["mat-card-title"],["mat-card-subtitle"],["","mat-card-title",""],["","mat-card-subtitle",""],["","matCardTitle",""],["","matCardSubtitle",""]],"*"];return R({type:n,selectors:[["mat-card-header"]],hostAttrs:[1,"mat-mdc-card-header"],ngContentSelectors:["[mat-card-avatar], [matCardAvatar]",`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,"*"],decls:4,vars:0,consts:[[1,"mat-mdc-card-header-text"]],template:function(a,o){a&1&&(Se(e),W(0),rt(1,"div",0),W(2,1),dt(),W(3,2))},encapsulation:2})})()}return n})();var cE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","mat-card-image",""],["","matCardImage",""]],hostAttrs:[1,"mat-mdc-card-image","mdc-card__media"]})}return n})();var dE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","mat-card-avatar",""],["","matCardAvatar",""]],hostAttrs:[1,"mat-mdc-card-avatar"]})}return n})();var Ev=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var uE=Symbol("FIELD_TREE");var hE=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),mE=class{reducer;create;brand;[hE];constructor(t,e){this.reducer=t,this.create=e}};function ic(n){return typeof n=="function"&&n[uE]===!0}var Qo=new g("");var Gu=(()=>{class n{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var Wu=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,i,r,a){this._defaultMatcher=t,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=a,e?Gn(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return t?.isErrorState(i,e)??!1}};var Iv=class{_box;_destroyed=new S;_resizeSubject=new S;_resizeObserver;_elementObservables=new Map;constructor(t){this._box=t,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new ie(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),i.unsubscribe(),this._elementObservables.delete(t)}}).pipe(se(e=>e.filter(i=>i.target===t)),Ie(e=>e.length>0),wp({bufferSize:1,refCount:!0}),De(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},pE=(()=>{class n{_cleanupErrorListener;_observers=new Map;_ngZone=u(T);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Iv(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var Mv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-label"]]})}return n})(),B2=new g("MatError");var Nv=(()=>{class n{align="start";id=u($e).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(Xt("id",r.id),K("align",null),j("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return n})(),V2=new g("MatPrefix");var z2=new g("MatSuffix");var wE=new g("FloatingLabelParent"),fE=(()=>{class n{_elementRef=u(U);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=u(pE);_ngZone=u(T);_parent=u(wE);_resizeSubscription=new pe;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return j2(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&j("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return n})();function j2(n){let t=n;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var gE="mdc-line-ripple--active",qu="mdc-line-ripple--deactivating",bE=(()=>{class n{_elementRef=u(U);_cleanupTransitionEnd;constructor(){let e=u(T),i=u(Ye);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(qu),e.add(gE)}deactivate(){this._elementRef.nativeElement.classList.add(qu)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(qu);e.propertyName==="opacity"&&r&&i.remove(gE,qu)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return n})(),vE=(()=>{class n{_elementRef=u(U);_ngZone=u(T);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["notch"];return R({type:n,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(a,o){if(a&1&&Fe(e,5),a&2){let s;B(s=V())&&(o._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(a,o){a&2&&j("mdc-notched-outline--notched",o.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(a,o){a&1&&(Se(),wn(0,"div",1),rt(1,"div",2,0),W(3),dt(),wn(4,"div",3))},encapsulation:2})})()}return n})(),Tv=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n})}return n})();var Av=new g("MatFormField"),H2=new g("MAT_FORM_FIELD_DEFAULT_OPTIONS"),_E="fill",U2="auto",yE="fixed",$2="translateY(-50%)",Ku=(()=>{class n{_elementRef=u(U);_changeDetectorRef=u(Ae);_platform=u(Be);_idGenerator=u($e);_ngZone=u(T);_defaults=u(H2,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Gn(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=kl("iconPrefixContainer");_textPrefixContainerSignal=kl("textPrefixContainer");_iconSuffixContainerSignal=kl("iconSuffixContainer");_textSuffixContainerSignal=kl("textSuffixContainer");_prefixSuffixContainers=rn(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=PC(Mv);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Cn(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||U2}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||_E;this._appearanceSignal.set(i)}_appearanceSignal=be(_E);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||yE}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||yE}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new S;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Ve();constructor(){let e=this._defaults,i=u(xt);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Ni(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=ic(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!ic(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=rn(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(kt([void 0,void 0]),se(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),_p(),Ie(([[a,o],[s,l]])=>a!==s||o!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!ic(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(De(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),en(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){gb({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=rn(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(ic(i)){let r=i();return e==="valid"?r.valid():e==="dirty"?r.dirty():e==="touched"?r.touched():e==="pending"?r.pending():e==="untouched"?!r.touched():e==="pristine"?!r.dirty():e==="invalid"?!r.valid():!1}else{let r=i;return e==="valid"?r.valid:e==="dirty"?r.dirty:e==="touched"?r.touched:e==="pending"?r.pending:e==="untouched"?r.untouched:e==="pristine"?r.pristine:e==="invalid"?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let a=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,o=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),o&&e.push(o.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let i=this._control.describedByIds,r;if(i){let a=this._describedByIds||e;r=e.concat(i.filter(o=>o&&!a.includes(o)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,o=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=a?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",m=`${o+s}px`,h=`calc(${d} * (${m} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,f=`var(--mat-mdc-form-field-label-transform, ${$2} translateX(${h}))`,b=o+s+l+c;return[f,b]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],i=["textPrefixContainer"],r=["iconSuffixContainer"],a=["textSuffixContainer"],o=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c(oe,Ee){oe&1&&J(0,"span",21)}function d(oe,Ee){if(oe&1&&(_(0,"label",20),W(1,1),le(2,c,1,0,"span",21),x()),oe&2){let D=xe(2);he("floating",D._shouldLabelFloat())("monitorResize",D._hasOutline())("id",D._labelId),K("for",D._control.disableAutomaticLabeling?null:D._control.id),C(2),ce(!D.hideRequiredMarker&&D._unwrapMaybeSignal(D._control.required)?2:-1)}}function m(oe,Ee){if(oe&1&&le(0,d,3,5,"label",20),oe&2){let D=xe();ce(D._hasFloatingLabel()?0:-1)}}function p(oe,Ee){oe&1&&J(0,"div",7)}function h(oe,Ee){}function f(oe,Ee){if(oe&1&&Ut(0,h,0,0,"ng-template",13),oe&2){xe(2);let D=mt(1);he("ngTemplateOutlet",D)}}function b(oe,Ee){if(oe&1&&(_(0,"div",9),le(1,f,1,1,null,13),x()),oe&2){let D=xe();he("matFormFieldNotchedOutlineOpen",D._shouldLabelFloat()),C(),ce(D._forceDisplayInfixLabel()?-1:1)}}function w(oe,Ee){oe&1&&(_(0,"div",10,2),W(2,2),x())}function N(oe,Ee){oe&1&&(_(0,"div",11,3),W(2,3),x())}function k(oe,Ee){}function L(oe,Ee){if(oe&1&&Ut(0,k,0,0,"ng-template",13),oe&2){xe();let D=mt(1);he("ngTemplateOutlet",D)}}function ve(oe,Ee){oe&1&&(_(0,"div",14,4),W(2,4),x())}function Je(oe,Ee){oe&1&&(_(0,"div",15,5),W(2,5),x())}function ke(oe,Ee){oe&1&&J(0,"div",16)}function Ge(oe,Ee){oe&1&&(_(0,"div",18),W(1,6),x())}function nt(oe,Ee){if(oe&1&&(_(0,"mat-hint",22),$(1),x()),oe&2){let D=xe(2);he("id",D._hintLabelId),C(),$t(D.hintLabel)}}function bt(oe,Ee){if(oe&1&&(_(0,"div",19),le(1,nt,2,2,"mat-hint",22),W(2,7),J(3,"div",23),W(4,8),x()),oe&2){let D=xe();C(),ce(D.hintLabel?1:-1)}}return R({type:n,selectors:[["mat-form-field"]],contentQueries:function(Ee,D,Ne){if(Ee&1&&(Um(Ne,D._labelChild,Mv,5),Et(Ne,Tv,5)(Ne,V2,5)(Ne,z2,5)(Ne,B2,5)(Ne,Nv,5)),Ee&2){Gm();let Lt;B(Lt=V())&&(D._formFieldControl=Lt.first),B(Lt=V())&&(D._prefixChildren=Lt),B(Lt=V())&&(D._suffixChildren=Lt),B(Lt=V())&&(D._errorChildren=Lt),B(Lt=V())&&(D._hintChildren=Lt)}},viewQuery:function(Ee,D){if(Ee&1&&($m(D._iconPrefixContainerSignal,e,5)(D._textPrefixContainerSignal,i,5)(D._iconSuffixContainerSignal,r,5)(D._textSuffixContainerSignal,a,5),Fe(o,5)(e,5)(i,5)(r,5)(a,5)(fE,5)(vE,5)(bE,5)),Ee&2){Gm(4);let Ne;B(Ne=V())&&(D._textField=Ne.first),B(Ne=V())&&(D._iconPrefixContainer=Ne.first),B(Ne=V())&&(D._textPrefixContainer=Ne.first),B(Ne=V())&&(D._iconSuffixContainer=Ne.first),B(Ne=V())&&(D._textSuffixContainer=Ne.first),B(Ne=V())&&(D._floatingLabel=Ne.first),B(Ne=V())&&(D._notchedOutline=Ne.first),B(Ne=V())&&(D._lineRipple=Ne.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(Ee,D){Ee&2&&j("mat-mdc-form-field-label-always-float",D._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",D._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",D._hasIconSuffix)("mat-form-field-invalid",D._unwrapMaybeSignal(D._control.errorState))("mat-form-field-disabled",D._unwrapMaybeSignal(D._control.disabled))("mat-form-field-autofilled",D._unwrapMaybeSignal(D._control.autofilled))("mat-form-field-appearance-fill",D.appearance=="fill")("mat-form-field-appearance-outline",D.appearance=="outline")("mat-form-field-hide-placeholder",D._hasFloatingLabel()&&!D._shouldLabelFloat())("mat-primary",D.color!=="accent"&&D.color!=="warn")("mat-accent",D.color==="accent")("mat-warn",D.color==="warn")("ng-untouched",D._shouldForward("untouched"))("ng-touched",D._shouldForward("touched"))("ng-pristine",D._shouldForward("pristine"))("ng-dirty",D._shouldForward("dirty"))("ng-valid",D._shouldForward("valid"))("ng-invalid",D._shouldForward("invalid"))("ng-pending",D._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Le([{provide:Av,useExisting:n},{provide:wE,useExisting:n}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(Ee,D){if(Ee&1&&(Se(s),Ut(0,m,1,1,"ng-template",null,0,Sl),_(2,"div",6,1),ee("click",function(Lt){return D._control.onContainerClick(Lt)}),le(4,p,1,0,"div",7),_(5,"div",8),le(6,b,2,2,"div",9),le(7,w,3,0,"div",10),le(8,N,3,0,"div",11),_(9,"div",12),le(10,L,1,1,null,13),W(11),x(),le(12,ve,3,0,"div",14),le(13,Je,3,0,"div",15),x(),le(14,ke,1,0,"div",16),x(),_(15,"div",17),le(16,Ge,2,0,"div",18)(17,bt,5,1,"div",19),x()),Ee&2){let Ne,Lt=D._unwrapMaybeSignal(D._control.disabled);C(2),j("mdc-text-field--filled",!D._hasOutline())("mdc-text-field--outlined",D._hasOutline())("mdc-text-field--no-label",!D._hasFloatingLabel())("mdc-text-field--disabled",Lt)("mdc-text-field--invalid",D._unwrapMaybeSignal(D._control.errorState)),C(2),ce(!D._hasOutline()&&!Lt?4:-1),C(2),ce(D._hasOutline()?6:-1),C(),ce(D._hasIconPrefix?7:-1),C(),ce(D._hasTextPrefix?8:-1),C(2),ce(!D._hasOutline()||D._forceDisplayInfixLabel()?10:-1),C(2),ce(D._hasTextSuffix?12:-1),C(),ce(D._hasIconSuffix?13:-1),C(),ce(D._hasOutline()?-1:14),C(),j("mat-mdc-form-field-subscript-dynamic-size",D.subscriptSizing==="dynamic");let Bc=D._getSubscriptMessageType();C(),ce((Ne=Bc)==="error"?16:Ne==="hint"?17:-1)}},dependencies:[fE,vE,Eb,bE,Nv],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var G2=new g("mat-chips-default-options",{providedIn:"root",factory:()=>({separatorKeyCodes:[13]})}),xE=new g("MatChipAvatar"),SE=new g("MatChipLeadingIcon"),CE=new g("MatChipTrailingIcon"),kE=new g("MatChipEdit"),DE=new g("MatChipRemove"),EE=new g("MatChip"),IE=(()=>{class n{_elementRef=u(U);_parentChip=u(EE);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(e){this._disabled=e}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?"":null}constructor(){u(Xe).load(hn),this._elementRef.nativeElement.nodeName==="BUTTON"&&this._elementRef.nativeElement.setAttribute("type","button")}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matChipContent",""]],hostAttrs:[1,"mat-mdc-chip-action","mdc-evolution-chip__action","mdc-evolution-chip__action--presentational"],hostVars:8,hostBindings:function(i,r){i&2&&(K("disabled",r._getDisabledAttribute())("aria-disabled",r.disabled),j("mdc-evolution-chip__action--primary",r._isPrimary)("mdc-evolution-chip__action--secondary",!r._isPrimary)("mdc-evolution-chip__action--trailing",!r._isPrimary&&!r._isLeading))},inputs:{disabled:[2,"disabled","disabled",H],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?-1:Ft(e)],_allowFocusWhenDisabled:"_allowFocusWhenDisabled"}})}return n})(),W2=(()=>{class n extends IE{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(e){!this.disabled&&this._isPrimary&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","matChipAction",""]],hostVars:3,hostBindings:function(i,r){i&1&&ee("click",function(o){return r._handleClick(o)})("keydown",function(o){return r._handleKeydown(o)}),i&2&&(K("tabindex",r._getTabindex()),j("mdc-evolution-chip__action--presentational",!1))},features:[Me]})}return n})();var Rv=(()=>{class n{_changeDetectorRef=u(Ae);_elementRef=u(U);_tagName=u(OC);_ngZone=u(T);_focusMonitor=u(Pn);_globalRippleOptions=u(Fa,{optional:!0});_document=u(G);_onFocus=new S;_onBlur=new S;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=Ve();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=u($e).getId("mat-mdc-chip-");ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(e){this._value=e}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(e){this._disabled=e}_disabled=!1;removed=new Q;destroyed=new Q;basicChipAttrName="mat-basic-chip";avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=u(Tu);_injector=u(z);constructor(){let e=u(Xe);e.load(hn),e.load(mr),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:"mat-mdc-chip-ripple",disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(".mat-mdc-chip-action-label"),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=en(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(e){(e.keyCode===8&&!e.repeat||e.keyCode===46)&&(e.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(e){return this._getActions().find(i=>{let r=i._elementRef.nativeElement;return r===e||r.contains(e)})}_getActions(){let e=[];return this.editIcon&&e.push(this.editIcon),this.primaryAction&&e.push(this.primaryAction),this.removeIcon&&e.push(this.removeIcon),e}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(e){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{let i=e!==null;i!==this._hasFocusInternal&&(this._hasFocusInternal=i,i?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["*",[["mat-chip-avatar"],["","matChipAvatar",""],["mat-chip-leading-icon"],["","matChipLeadingIcon",""]],[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],i=["*","mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function r(o,s){o&1&&(_(0,"span",3),W(1,1),x())}function a(o,s){o&1&&(_(0,"span",7),W(1,2),x())}return R({type:n,selectors:[["mat-basic-chip"],["","mat-basic-chip",""],["mat-chip"],["","mat-chip",""]],contentQueries:function(s,l,c){if(s&1&&Et(c,xE,5)(c,SE,5)(c,kE,5)(c,CE,5)(c,DE,5)(c,xE,5)(c,SE,5)(c,CE,5)(c,kE,5)(c,DE,5),s&2){let d;B(d=V())&&(l.avatar=d.first),B(d=V())&&(l.leadingIcon=d.first),B(d=V())&&(l.editIcon=d.first),B(d=V())&&(l.trailingIcon=d.first),B(d=V())&&(l.removeIcon=d.first),B(d=V())&&(l._allAvatars=d),B(d=V())&&(l._allLeadingIcons=d),B(d=V())&&(l._allTrailingIcons=d),B(d=V())&&(l._allEditIcons=d),B(d=V())&&(l._allRemoveIcons=d)}},viewQuery:function(s,l){if(s&1&&Fe(W2,5),s&2){let c;B(c=V())&&(l.primaryAction=c.first)}},hostAttrs:[1,"mat-mdc-chip"],hostVars:33,hostBindings:function(s,l){s&1&&ee("keydown",function(d){return l._handleKeydown(d)}),s&2&&(Xt("id",l.id),K("role",l.role)("aria-label",l.ariaLabel),It("mat-"+(l.color||"primary")),j("mdc-evolution-chip",!l._isBasicChip)("mdc-evolution-chip--disabled",l.disabled)("mdc-evolution-chip--with-trailing-action",l._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",l._hasLeadingGraphic())("mdc-evolution-chip--with-primary-icon",l.leadingIcon||l.avatar)("mdc-evolution-chip--with-avatar",l.avatar)("mat-mdc-chip-with-avatar",l.avatar)("mat-mdc-chip-with-leading-icon",l.leadingIcon)("mat-mdc-chip-highlighted",l.highlighted)("mat-mdc-chip-disabled",l.disabled)("mat-mdc-basic-chip",l._isBasicChip)("mat-mdc-standard-chip",!l._isBasicChip)("mat-mdc-chip-with-trailing-icon",l._hasTrailingIcon())("_mat-animation-noopable",l._animationsDisabled))},inputs:{role:"role",id:"id",ariaLabel:[0,"aria-label","ariaLabel"],ariaDescription:[0,"aria-description","ariaDescription"],value:"value",color:"color",removable:[2,"removable","removable",H],highlighted:[2,"highlighted","highlighted",H],disableRipple:[2,"disableRipple","disableRipple",H],disabled:[2,"disabled","disabled",H]},outputs:{removed:"removed",destroyed:"destroyed"},exportAs:["matChip"],features:[Le([{provide:EE,useExisting:n}])],ngContentSelectors:i,decls:9,vars:2,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipContent",""],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mat-mdc-chip-touch-target"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"]],template:function(s,l){s&1&&(Se(e),J(0,"span",0),_(1,"span",1)(2,"span",2),le(3,r,2,0,"span",3),_(4,"span",4),W(5),J(6,"span",5),x(),J(7,"span",6),x()(),le(8,a,2,0,"span",7)),s&2&&(C(3),ce(l._hasLeadingGraphic()?3:-1),C(5),ce(l._hasTrailingIcon()?8:-1))},dependencies:[IE],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var ME=(()=>{class n{_elementRef=u(U);_changeDetectorRef=u(Ae);_dir=u(xt,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new S;_defaultRole="presentation";get chipFocusChanges(){return this._getChipStream(e=>e._onFocus)}get chipDestroyedChanges(){return this._getChipStream(e=>e.destroyed)}get chipRemovedChanges(){return this._getChipStream(e=>e.removed)}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(e){this._explicitRole=e}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new ir;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(e=>e._hasFocus())}_syncChipsState(){this._chips?.forEach(e=>{e._chipListDisabled=this._disabled,e._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(e){this._originatesFromChip(e)&&this._keyManager.onKeydown(e)}_isValidIndex(e){return e>=0&&e<this._chips.length}_allowFocusEscape(){let e=this._elementRef.nativeElement.tabIndex;e!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=e))}_getChipStream(e){return this._chips.changes.pipe(kt(null),ot(()=>en(...this._chips.map(e))))}_originatesFromChip(e){let i=e.target;for(;i&&i!==this._elementRef.nativeElement;){if(i.classList.contains("mat-mdc-chip"))return!0;i=i.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(kt(this._chips)).subscribe(e=>{let i=[];e.forEach(r=>r._getActions().forEach(a=>i.push(a))),this._chipActions.reset(i),this._chipActions.notifyOnChanges()}),this._keyManager=new Wl(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:"ltr").withHomeAndEnd().skipPredicate(e=>this._skipPredicate(e)),this.chipFocusChanges.pipe(De(this._destroyed)).subscribe(({chip:e})=>{let i=e._getSourceAction(document.activeElement);i&&this._keyManager.updateActiveItem(i)}),this._dir?.change.pipe(De(this._destroyed)).subscribe(e=>this._keyManager.withHorizontalOrientation(e))}_skipPredicate(e){return e.disabled}_trackChipSetChanges(){this._chips.changes.pipe(kt(null),De(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(De(this._destroyed)).subscribe(e=>{let r=this._chips.toArray().indexOf(e.chip),a=e.chip._hasFocus(),o=e.chip._hadFocusOnRemove&&this._keyManager.activeItem&&e.chip._getActions().includes(this._keyManager.activeItem),s=a||o;this._isValidIndex(r)&&s&&(this._lastDestroyedFocusedChipIndex=r)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let e=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),i=this._chips.toArray()[e];i.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():i.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){return R({type:n,selectors:[["mat-chip-set"]],contentQueries:function(r,a,o){if(r&1&&Et(o,Rv,5),r&2){let s;B(s=V())&&(a._chips=s)}},hostAttrs:[1,"mat-mdc-chip-set","mdc-evolution-chip-set"],hostVars:1,hostBindings:function(r,a){r&1&&ee("keydown",function(s){return a._handleKeydown(s)}),r&2&&K("role",a.role)},inputs:{disabled:[2,"disabled","disabled",H],role:"role",tabIndex:[2,"tabIndex","tabIndex",i=>i==null?0:Ft(i)]},ngContentSelectors:["*"],decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(r,a){r&1&&(Se(),rt(0,"div",0),W(1),dt())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();var Ov=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[Gu,{provide:G2,useValue:{separatorKeyCodes:[13]}}],imports:[re]})}return n})();function K2(n,t){if(n&1&&(_(0,"mat-chip"),$(1),x()),n&2){let e=t.$implicit;C(),$t(e)}}function Y2(n,t){if(n&1&&(_(0,"mat-card",10)(1,"mat-card-header"),J(2,"div",11),_(3,"mat-card-title"),$(4),x(),_(5,"mat-card-subtitle"),$(6),Oo(7,"date"),_(8,"mat-chip-set")(9,"mat-chip",12),$(10),x(),_(11,"mat-chip",12),$(12),x()()()(),J(13,"img",13),_(14,"mat-card-content")(15,"p"),$(16),Oo(17,"titlecase"),Oo(18,"number"),x(),_(19,"mat-chip-set"),Ia(20,K2,2,1,"mat-chip",null,Ea),x()(),_(22,"mat-card-actions",0)(23,"a",6)(24,"mat-icon"),$(25,"app_shortcut"),x(),$(26," app"),x(),_(27,"a",14)(28,"mat-icon"),$(29,"terminal"),x(),$(30," code"),x()()()),n&2){let e=t.$implicit;C(4),$t(e.name),C(2),ut("Last updated: ",xl(7,14,e.updated_at)),C(4),ut("",e.watchers," Stars "),C(2),ut("",e.forks," Forks "),C(),he("src",rb("https://raw.githubusercontent.com/davidmimay/",e.name,"/master/src/assets/social-preview.png")),C(3),Wm("",xl(17,16,e.name)," is a ",e.description," web app writed primarly on ",e.language," with a size of ",ab(18,18,e.size/1e3,"1.2-2"),"MB and uses the following technologies:"),C(4),Ma(e.topics),C(3),he("href",wl(e.homepage),ul),C(4),he("href",wl(e.html_url),ul)}}var NE=(()=>{class n{constructor(e){this.http=e,this.username="davidmimay"}ngOnInit(){this.getProfileInfo().subscribe(e=>{console.log("your profile:",e),this.profile=e}),this.getProfileRepos().subscribe(e=>{console.log("your repos:",e),this.repos=e})}getProfileInfo(){return this.http.get("https://api.github.com/users/"+this.username)}getProfileRepos(){return this.http.get("https://api.github.com/users/"+this.username+"/repos")}static{this.\u0275fac=function(i){return new(i||n)(Ze(zo))}}static{this.\u0275cmp=R({type:n,selectors:[["app-profile"]],standalone:!1,decls:45,vars:14,consts:[[1,"center"],[1,"background"],["src","assets/hero.svg",1,"image"],[1,"bio"],[1,"avatar",3,"src"],["mat-raised-button","","color","accent","href","https://github.com/davidmimay","target","_blank"],["mat-raised-button","","color","accent","target","_blank",3,"href"],["color","primary","highlighted",""],["color","accent","highlighted",""],[1,"grid"],[1,"grid-item-anim"],["mat-card-avatar",""],["highlighted",""],["mat-card-image","",3,"src"],["mat-raised-button","","color","","target","_blank",3,"href"]],template:function(i,r){i&1&&(_(0,"div",0)(1,"div",1),J(2,"img",2),_(3,"mat-card",3),J(4,"img",4),_(5,"mat-card-header")(6,"mat-card-title"),$(7),x(),_(8,"mat-card-subtitle"),$(9),x()(),_(10,"mat-list")(11,"mat-list-item"),$(12),x(),_(13,"mat-list-item"),$(14),x()(),_(15,"mat-card-actions")(16,"a",5),$(17,"\u{1F4DD} github "),x(),_(18,"a",6),$(19,"\u{1D54F} chat"),x()(),J(20,"mat-divider"),_(21,"h3"),$(22,"Github member Since: "),_(23,"strong"),$(24),Oo(25,"date"),x()(),_(26,"mat-card-content")(27,"mat-icon"),$(28,"code"),x()(),_(29,"mat-chip-set")(30,"mat-chip",7),$(31),x(),_(32,"mat-chip",8),$(33),x(),_(34,"mat-chip",8),$(35),x(),_(36,"mat-chip",8),$(37),x()()()(),_(38,"h1"),$(39,"Projects"),x(),_(40,"h4"),$(41,"living a life with purpose, I hope to generate a good impact in the world"),x(),_(42,"div",9),Ia(43,Y2,31,21,"mat-card",10,Ea),x()()),i&2&&(C(4),he("src",wl(r.profile.avatar_url)),C(3),$t(r.profile.login),C(2),$t(r.profile.bio),C(3),ut("\u{1F4CD} ",r.profile.location),C(2),ut("\u{1F4BB} ",r.profile.company),C(4),he("href","https://twitter.com/"+r.profile.twitter_username,ul),C(6),$t(xl(25,12,r.profile.created_at)),C(7),ut("",r.profile.public_repos," Public Repos"),C(2),ut("",r.profile.public_gist," Public Gist"),C(2),ut("",r.profile.followers," Followers"),C(2),ut("",r.profile.following," Following"),C(6),Ma(r.repos))},dependencies:[jl,pr,tE,nE,Cv,iE,sE,dE,aE,lE,cE,oE,rE,Rv,ME,Tb,Mb,Nb],styles:[".bio[_ngcontent-%COMP%]{max-width:400px;text-align:center;margin:10px auto}.background[_ngcontent-%COMP%]{background:linear-gradient(180deg,#fff3d2,#c1ddff 70%,#c1ddff00 70%);padding:20px}.image[_ngcontent-%COMP%]{position:absolute;width:50%;max-height:340px}.avatar[_ngcontent-%COMP%]{border-radius:50%;max-width:200px;box-shadow:0 2px 1px -1px #0003,0 1px 1px #00000024,0 1px 3px #0000001f}mat-card[_ngcontent-%COMP%]{border-radius:10px;box-shadow:0 2px 1px -1px #0003,0 1px 1px #00000024,0 1px 3px #0000001f;overflow:hidden;padding:15px}"],changeDetection:1})}}return n})();var TE=(()=>{class n{constructor(){}ngOnInit(){}static{this.\u0275fac=function(i){return new(i||n)}}static{this.\u0275cmp=R({type:n,selectors:[["app-footer"]],standalone:!1,decls:8,vars:0,consts:[[1,"footer"],["src","./assets/google-logo.svg",2,"height","100px"],["mat-flat-button","","color","accent","href","https://angular.io"]],template:function(i,r){i&1&&(_(0,"div",0),J(1,"img",1),_(2,"h1"),$(3,"powered by google"),x(),_(4,"h3"),$(5,"Angular + Material + Firebase"),x(),_(6,"a",2),$(7,"learn more"),x()())},dependencies:[pr],styles:[".footer[_ngcontent-%COMP%]{padding:20px 0 50px}"]})}}return n})();function X2(n,t){n&1&&(_(0,"pre"),$(1,"ng generate component xyz"),x())}function J2(n,t){n&1&&(_(0,"pre"),$(1,"firebase init"),x())}function eB(n,t){n&1&&(_(0,"pre"),$(1,"ng new project"),x())}function tB(n,t){n&1&&(_(0,"pre"),$(1,"ng add @angular/material"),x())}function nB(n,t){n&1&&(_(0,"pre"),$(1,"npm install stripe --save"),x())}var AE=(()=>{class n{constructor(){}ngOnInit(){}static{this.\u0275fac=function(i){return new(i||n)}}static{this.\u0275cmp=R({type:n,selectors:[["app-terminal"]],standalone:!1,decls:33,vars:1,consts:[["selection",""],["type","hidden"],[1,"card-container"],["mat-button","","tabindex","0",3,"click"],[1,"terminal"]],template:function(i,r){if(i&1){let a=xn();_(0,"h1"),$(1,"Languages & Tools"),x(),_(2,"p"),$(3,"What technologies I love to use?"),x(),J(4,"input",1,0),_(6,"div",2)(7,"button",3),ee("click",function(){Ot(a);let s=mt(5);return Pt(s.value="firebase")}),_(8,"mat-icon"),$(9,"local_fire_department"),x(),_(10,"span"),$(11,"Firebase"),x()(),_(12,"button",3),ee("click",function(){Ot(a);let s=mt(5);return Pt(s.value="angular")}),_(13,"mat-icon"),$(14,"subtitles"),x(),_(15,"span"),$(16,"Angular"),x()(),_(17,"button",3),ee("click",function(){Ot(a);let s=mt(5);return Pt(s.value="material")}),_(18,"mat-icon"),$(19,"style"),x(),_(20,"span"),$(21,"Material"),x()(),_(22,"button",3),ee("click",function(){Ot(a);let s=mt(5);return Pt(s.value="stripe")}),_(23,"mat-icon"),$(24,"payment"),x(),_(25,"span"),$(26,"Stripe"),x()()(),_(27,"div",4),le(28,X2,2,0,"pre")(29,J2,2,0,"pre")(30,eB,2,0,"pre")(31,tB,2,0,"pre")(32,nB,2,0,"pre"),x()}if(i&2){let a,o=mt(5);C(28),ce((a=o.value)==="firebase"?29:a==="angular"?30:a==="material"?31:a==="stripe"?32:28)}},dependencies:[jl,pr],styles:['@charset "UTF-8";.terminal[_ngcontent-%COMP%]{position:relative;text-align:left;width:80%;max-width:600px;border-radius:6px;padding-top:30px;padding-left:20px;margin:10px auto;overflow:hidden;background-color:#0f0f10;color:#c2c3c4!important}.terminal[_ngcontent-%COMP%]:before{content:"\\2022\\2022\\2022";position:absolute;top:0;left:0;height:4px;background:#3a3a3a;color:#c2c3c4!important;width:100%;font-size:2rem;line-height:0;padding:14px 0;text-indent:4px}']})}}return n})();var RE=(()=>{class n{static{this.\u0275fac=function(i){return new(i||n)}}static{this.\u0275cmp=R({type:n,selectors:[["app-root"]],standalone:!1,decls:3,vars:0,consts:[[1,"center"]],template:function(i,r){i&1&&J(0,"app-profile")(1,"app-terminal",0)(2,"app-footer",0)},dependencies:[NE,TE,AE],styles:[".spacer[_ngcontent-%COMP%]{flex:1 1 auto}"],changeDetection:1})}}return n})();var Pv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var OE=20,fr=(()=>{class n{_ngZone=u(T);_platform=u(Be);_renderer=u(ct).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new S;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=OE){return this._platform.isBrowser?new ie(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(Cd(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Y()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(Ie(a=>!a||r.indexOf(a)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,a)=>{this._targetContainsElement(a,e)&&i.push(a)}),i}_targetContainsElement(e,i){let r=Nt(i),a=e.getElementRef().nativeElement;do if(r==a)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var PE=20,pn=(()=>{class n{_platform=u(Be);_listeners;_viewportSize=null;_change=new S;_document=u(G);constructor(){let e=u(T),i=u(ct).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=a=>this._change.next(a);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,a=r.getBoundingClientRect(),o=-a.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-a.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:o,left:s}}change(e=PE){return e>0?this._change.pipe(Cd(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var Fn=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})(),Fv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re,Fn,re,Fn]})}return n})();var Lv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Fn,re,Fn]})}return n})();var Zo=class{_attachedHost=null;attach(t){return this._attachedHost=t,t.attach(this)}detach(){let t=this._attachedHost;t!=null&&(this._attachedHost=null,t.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(t){this._attachedHost=t}},Yn=class extends Zo{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(t,e,i,r,a,o){super(),this.component=t,this.viewContainerRef=e,this.injector=i,this.projectableNodes=r,this.bindings=a||null,this.directives=o||null}},Bi=class extends Zo{templateRef;viewContainerRef;context;injector;constructor(t,e,i,r){super(),this.templateRef=t,this.viewContainerRef=e,this.context=i,this.injector=r}get origin(){return this.templateRef.elementRef}attach(t,e=this.context){return this.context=e,super.attach(t)}detach(){return this.context=void 0,super.detach()}},Yu=class extends Zo{element;constructor(t){super(),this.element=t instanceof U?t.nativeElement:t}},gr=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(t){if(t instanceof Yn)return this._attachedPortal=t,this.attachComponentPortal(t);if(t instanceof Bi)return this._attachedPortal=t,this.attachTemplatePortal(t);if(this.attachDomPortal&&t instanceof Yu)return this._attachedPortal=t,this.attachDomPortal(t)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(t){this._disposeFn=t}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},ac=class extends gr{outletElement;_appRef;_defaultInjector;constructor(t,e,i){super(),this.outletElement=t,this._appRef=e,this._defaultInjector=i}attachComponentPortal(t){let e;if(t.viewContainerRef){let i=t.injector||t.viewContainerRef.injector,r=i.get(ci,null,{optional:!0})||void 0;e=t.viewContainerRef.createComponent(t.component,{index:t.viewContainerRef.length,injector:i,ngModuleRef:r,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let i=this._appRef,r=t.injector||this._defaultInjector||z.NULL,a=r.get(Ke,i.injector);e=Ym(t.component,{elementInjector:r,environmentInjector:a,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),i.attachView(e.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=t,e}attachTemplatePortal(t){let e=t.viewContainerRef,i=e.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return i.rootNodes.forEach(r=>this.outletElement.appendChild(r)),i.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(i);r!==-1&&e.remove(r)}),this._attachedPortal=t,i}attachDomPortal=t=>{let e=t.element;e.parentNode;let i=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(i,e),this.outletElement.appendChild(e),this._attachedPortal=t,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(t){return t.hostView.rootNodes[0]}};var Hr=(()=>{class n extends gr{_moduleRef=u(ci,{optional:!0});_document=u(G);_viewContainerRef=u(mn);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new Q;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let i=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=i.createComponent(e.component,{index:i.length,injector:e.injector||i.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return i!==this._viewContainerRef&&this._insertContent(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=e=>{let i=e.element;i.parentNode;let r=this._document.createComment("dom-portal");e.setAttachedHost(this),i.parentNode.insertBefore(r,i),this._insertContent(i),this._attachedPortal=e,super.setDisposeFn(()=>r.parentNode?.replaceChild(i,r))};_insertContent(e){let i=this._viewContainerRef.element.nativeElement;i.nodeType===i.ELEMENT_NODE?i.appendChild(e):i.parentNode?.insertBefore(e,i)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275dir=O({type:n,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[Me]})}return n})(),Bv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var FE=gD();function es(n){return new Qu(n.get(pn),n.get(G))}var Qu=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(t,e){this._viewportRuler=t,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let t=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=t.style.left||"",this._previousHTMLStyles.top=t.style.top||"",t.style.left=St(-this._previousScrollPosition.left),t.style.top=St(-this._previousScrollPosition.top),t.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let t=this._document.documentElement,e=this._document.body,i=t.style,r=e.style,a=i.scrollBehavior||"",o=r.scrollBehavior||"";this._isEnabled=!1,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,t.classList.remove("cdk-global-scrollblock"),FE&&(i.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),FE&&(i.scrollBehavior=a,r.scrollBehavior=o)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,i=this._viewportRuler.getViewportSize();return e.scrollHeight>i.height||e.scrollWidth>i.width}};function UE(n,t){return new Zu(n.get(fr),n.get(T),n.get(pn),t)}var Zu=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(t,e,i,r){this._scrollDispatcher=t,this._ngZone=e,this._viewportRuler=i,this._config=r}attach(t){this._overlayRef,this._overlayRef=t}enable(){if(this._scrollSubscription)return;let t=this._scrollDispatcher.scrolled(0).pipe(Ie(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=t.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=t.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var oc=class{enable(){}disable(){}attach(){}};function zv(n,t){return t.some(e=>{let i=n.bottom<e.top,r=n.top>e.bottom,a=n.right<e.left,o=n.left>e.right;return i||r||a||o})}function LE(n,t){return t.some(e=>{let i=n.top<e.top,r=n.bottom>e.bottom,a=n.left<e.left,o=n.right>e.right;return i||r||a||o})}function br(n,t){return new Xu(n.get(fr),n.get(pn),n.get(T),t)}var Xu=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(t,e,i,r){this._scrollDispatcher=t,this._viewportRuler=e,this._ngZone=i,this._config=r}attach(t){this._overlayRef,this._overlayRef=t}enable(){if(!this._scrollSubscription){let t=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(t).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:r}=this._viewportRuler.getViewportSize();zv(e,[{width:i,height:r,bottom:r,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},$E=(()=>{class n{_injector=u(z);noop=()=>new oc;close=e=>UE(this._injector,e);block=()=>es(this._injector);reposition=e=>br(this._injector,e);static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),pi=class{positionStrategy;scrollStrategy=new oc;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(t){if(t){let e=Object.keys(t);for(let i of e)t[i]!==void 0&&(this[i]=t[i])}}};var Ju=class{connectionPair;scrollableViewProperties;constructor(t,e){this.connectionPair=t,this.scrollableViewProperties=e}};var GE=(()=>{class n{_attachedOverlays=[];_document=u(G);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let i=this._attachedOverlays.indexOf(e);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,i,r){return r.observers.length<1?!1:e.eventPredicate?e.eventPredicate(i):!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),WE=(()=>{class n extends GE{_ngZone=u(T);_renderer=u(ct).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let i=this._attachedOverlays;for(let r=i.length-1;r>-1;r--){let a=i[r];if(this.canReceiveEvent(a,e,a._keydownEvents)){this._ngZone.run(()=>a._keydownEvents.next(e));break}}};static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),qE=(()=>{class n extends GE{_platform=u(Be);_ngZone=u(T);_renderer=u(ct).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let i=this._document.body,r={capture:!0},a=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[a.listen(i,"pointerdown",this._pointerDownListener,r),a.listen(i,"click",this._clickListener,r),a.listen(i,"auxclick",this._clickListener,r),a.listen(i,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=gt(e)};_clickListener=e=>{let i=gt(e),r=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let a=this._attachedOverlays.slice();for(let o=a.length-1;o>-1;o--){let s=a[o],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if(BE(s.overlayElement,i)||BE(s.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function BE(n,t){let e=typeof ShadowRoot<"u"&&ShadowRoot,i=t;for(;i;){if(i===n)return!0;i=e&&i instanceof ShadowRoot?i.host:i.parentNode}return!1}var KE=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return n})(),nh=(()=>{class n{_platform=u(Be);_containerElement;_document=u(G);_styleLoader=u(Xe);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||ov()){let r=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let a=0;a<r.length;a++)r[a].remove()}let i=this._document.createElement("div");i.classList.add(e),ov()?i.setAttribute("platform","test"):this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._containerElement=i}_loadStyles(){this._styleLoader.load(KE)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),jv=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(t,e,i,r){this._renderer=e,this._ngZone=i,this.element=t.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",r)}detach(){this._ngZone.runOutsideAngular(()=>{let t=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(t,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),t.style.pointerEvents="none",t.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Hv(n){return n&&n.nodeType===1}var Vv=be([]),Xo=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new S;_attachments=new S;_detachments=new S;_positionStrategy;_scrollStrategy;_locationChanges;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new S;_outsidePointerEvents=new S;_afterNextRenderRef;constructor(t,e,i,r,a,o,s,l,c,d=!1,m,p){this._portalOutlet=t,this._host=e,this._pane=i,this._config=r,this._ngZone=a,this._keyboardDispatcher=o,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=d,this._injector=m,this._renderer=p,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(t){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(t);if(this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),Te(()=>{Vv.update(i=>i.includes(this)?i:[...i,this])}),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=yt(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation===!0||this._config.disposeOnNavigation==="pop-state"){let i=this._location.subscribe(()=>this.dispose());this._locationChanges=()=>i.unsubscribe()}else this._config.disposeOnNavigation==="url-change"&&(this._locationChanges=this._location.onUrlChange(()=>this.dispose()));return this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let t=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges?.(),this._outsideClickDispatcher.remove(this),Te(()=>{Vv.update(e=>e.filter(i=>i!==this))}),t}dispose(){if(this._disposed)return;let t=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges?.(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,t&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0,Te(()=>{Vv.update(e=>e.filter(i=>i!==this))})}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(t){t!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=t,this.hasAttached()&&(t.attach(this),this.updatePosition()))}updateSize(t){this._config=v(v({},this._config),t),this._updateElementSize()}setDirection(t){this._config=te(v({},this._config),{direction:t}),this._updateElementDirection()}addPanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!0)}removePanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!1)}getDirection(){let t=this._config.direction;return t?typeof t=="string"?t:t.value:"ltr"}updateScrollStrategy(t){t!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=t,this.hasAttached()&&(t.attach(this),t.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let t=this._pane.style;t.width=St(this._config.width),t.height=St(this._config.height),t.minWidth=St(this._config.minWidth),t.minHeight=St(this._config.minHeight),t.maxWidth=St(this._config.maxWidth),t.maxHeight=St(this._config.maxHeight)}_togglePointerEvents(t){this._pane.style.pointerEvents=t?"":"none"}_attachHost(){if(!this._host.parentElement){let t=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Hv(t)?t.after(this._host):t?.type==="parent"?t.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(t){}}_attachBackdrop(){let t="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new jv(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(t))}):this._backdropRef.element.classList.add(t)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(t,e,i){let r=Uo(e||[]).filter(a=>!!a);r.length&&(i?t.classList.add(...r):t.classList.remove(...r))}_detachContentWhenEmpty(){let t=!1;try{this._detachContentAfterRenderRef=yt(()=>{t=!0,this._detachContent()},{injector:this._injector})}catch(e){if(t)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let t=this._scrollStrategy;t?.disable(),t?.detach?.()}},VE="cdk-overlay-connected-position-bounding-box",aB=/([A-Za-z%]+)$/;function ja(n,t){return new eh(t,n.get(pn),n.get(G),n.get(Be),n.get(nh))}var eh=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new S;_resizeSubscription=pe.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(t,e,i,r,a){this._viewportRuler=e,this._document=i,this._platform=r,this._overlayContainer=a,this.setOrigin(t)}attach(t){this._overlayRef&&this._overlayRef,this._validatePositions(),t.hostElement.classList.add(VE),this._overlayRef=t,this._boundingBox=t.hostElement,this._pane=t.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let t=this._originRect,e=this._overlayRect,i=this._viewportRect,r=this._containerRect,a=[],o;for(let s of this._preferredPositions){let l=this._getOriginPoint(t,r,s),c=this._getOverlayPoint(l,e,s),d=this._getOverlayFit(c,e,i,s);if(d.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(d,c,i)){a.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!o||o.overlayFit.visibleArea<d.visibleArea)&&(o={overlayFit:d,overlayPoint:c,originPoint:l,position:s,overlayRect:e})}if(a.length){let s=null,l=-1;for(let c of a){let d=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);d>l&&(l=d,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(o.position,o.originPoint);return}this._applyPosition(o.position,o.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&Va(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(VE),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let t=this._lastPosition;t?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(t,this._getOriginPoint(this._originRect,this._containerRect,t))):this.apply()}withScrollableContainers(t){return this._scrollables=t,this}withPositions(t){return this._preferredPositions=t,t.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(t){return this._viewportMargin=t,this}withFlexibleDimensions(t=!0){return this._hasFlexibleDimensions=t,this}withGrowAfterOpen(t=!0){return this._growAfterOpen=t,this}withPush(t=!0){return this._canPush=t,this}withLockedPosition(t=!0){return this._positionLocked=t,this}setOrigin(t){return this._origin=t,this}withDefaultOffsetX(t){return this._offsetX=t,this}withDefaultOffsetY(t){return this._offsetY=t,this}withTransformOriginOn(t){return this._transformOriginSelector=t,this}withPopoverLocation(t){return this._popoverLocation=t,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof U?this._origin.nativeElement:Hv(this._origin)?this._origin:null}_getOriginPoint(t,e,i){let r;if(i.originX=="center")r=t.left+t.width/2;else{let o=this._isRtl()?t.right:t.left,s=this._isRtl()?t.left:t.right;r=i.originX=="start"?o:s}e.left<0&&(r-=e.left);let a;return i.originY=="center"?a=t.top+t.height/2:a=i.originY=="top"?t.top:t.bottom,e.top<0&&(a-=e.top),{x:r,y:a}}_getOverlayPoint(t,e,i){let r;i.overlayX=="center"?r=-e.width/2:i.overlayX==="start"?r=this._isRtl()?-e.width:0:r=this._isRtl()?0:-e.width;let a;return i.overlayY=="center"?a=-e.height/2:a=i.overlayY=="top"?0:-e.height,{x:t.x+r,y:t.y+a}}_getOverlayFit(t,e,i,r){let a=jE(e),{x:o,y:s}=t,l=this._getOffset(r,"x"),c=this._getOffset(r,"y");l&&(o+=l),c&&(s+=c);let d=0-o,m=o+a.width-i.width,p=0-s,h=s+a.height-i.height,f=this._subtractOverflows(a.width,d,m),b=this._subtractOverflows(a.height,p,h),w=f*b;return{visibleArea:w,isCompletelyWithinViewport:a.width*a.height===w,fitsInViewportVertically:b===a.height,fitsInViewportHorizontally:f==a.width}}_canFitWithFlexibleDimensions(t,e,i){if(this._hasFlexibleDimensions){let r=i.bottom-e.y,a=i.right-e.x,o=zE(this._overlayRef.getConfig().minHeight),s=zE(this._overlayRef.getConfig().minWidth),l=t.fitsInViewportVertically||o!=null&&o<=r,c=t.fitsInViewportHorizontally||s!=null&&s<=a;return l&&c}return!1}_pushOverlayOnScreen(t,e,i){if(this._previousPushAmount&&this._positionLocked)return{x:t.x+this._previousPushAmount.x,y:t.y+this._previousPushAmount.y};let r=jE(e),a=this._viewportRect,o=Math.max(t.x+r.width-a.width,0),s=Math.max(t.y+r.height-a.height,0),l=Math.max(a.top-i.top-t.y,0),c=Math.max(a.left-i.left-t.x,0),d=0,m=0;return r.width<=a.width?d=c||-o:d=t.x<this._getViewportMarginStart()?a.left-i.left-t.x:0,r.height<=a.height?m=l||-s:m=t.y<this._getViewportMarginTop()?a.top-i.top-t.y:0,this._previousPushAmount={x:d,y:m},{x:t.x+d,y:t.y+m}}_applyPosition(t,e){if(this._setTransformOrigin(t),this._setOverlayElementStyles(e,t),this._setBoundingBoxStyles(e,t),t.panelClass&&this._addPanelClasses(t.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(t!==this._lastPosition||!this._lastScrollVisibility||!oB(this._lastScrollVisibility,i)){let r=new Ju(t,i);this._positionChanges.next(r)}this._lastScrollVisibility=i}this._lastPosition=t,this._isInitialRender=!1}_setTransformOrigin(t){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,r=t.overlayY;t.overlayX==="center"?i="center":this._isRtl()?i=t.overlayX==="start"?"right":"left":i=t.overlayX==="start"?"left":"right";for(let a=0;a<e.length;a++)e[a].style.transformOrigin=`${i} ${r}`}_calculateBoundingBoxRect(t,e){let i=this._viewportRect,r=this._isRtl(),a,o,s;if(e.overlayY==="top")o=t.y,a=i.height-o+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=i.height-t.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),a=i.height-s+this._getViewportMarginTop();else{let h=Math.min(i.bottom-t.y+i.top,t.y),f=this._lastBoundingBoxSize.height;a=h*2,o=t.y-h,a>f&&!this._isInitialRender&&!this._growAfterOpen&&(o=t.y-f/2)}let l=e.overlayX==="start"&&!r||e.overlayX==="end"&&r,c=e.overlayX==="end"&&!r||e.overlayX==="start"&&r,d,m,p;if(c)p=i.width-t.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),d=t.x-this._getViewportMarginStart();else if(l)m=t.x,d=i.right-t.x-this._getViewportMarginEnd();else{let h=Math.min(i.right-t.x+i.left,t.x),f=this._lastBoundingBoxSize.width;d=h*2,m=t.x-h,d>f&&!this._isInitialRender&&!this._growAfterOpen&&(m=t.x-f/2)}return{top:o,left:m,bottom:s,right:p,width:d,height:a}}_setBoundingBoxStyles(t,e){let i=this._calculateBoundingBoxRect(t,e);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else{let a=this._overlayRef.getConfig().maxHeight,o=this._overlayRef.getConfig().maxWidth;r.width=St(i.width),r.height=St(i.height),r.top=St(i.top)||"auto",r.bottom=St(i.bottom)||"auto",r.left=St(i.left)||"auto",r.right=St(i.right)||"auto",e.overlayX==="center"?r.alignItems="center":r.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?r.justifyContent="center":r.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",a&&(r.maxHeight=St(a)),o&&(r.maxWidth=St(o))}this._lastBoundingBoxSize=i,Va(this._boundingBox.style,r)}_resetBoundingBoxStyles(){Va(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){Va(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(t,e){let i={},r=this._hasExactPosition(),a=this._hasFlexibleDimensions,o=this._overlayRef.getConfig();if(r){let d=this._viewportRuler.getViewportScrollPosition();Va(i,this._getExactOverlayY(e,t,d)),Va(i,this._getExactOverlayX(e,t,d))}else i.position="static";let s="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),i.transform=s.trim(),o.maxHeight&&(r?i.maxHeight=St(o.maxHeight):a&&(i.maxHeight="")),o.maxWidth&&(r?i.maxWidth=St(o.maxWidth):a&&(i.maxWidth="")),Va(this._pane.style,i)}_getExactOverlayY(t,e,i){let r={top:"",bottom:""},a=this._getOverlayPoint(e,this._overlayRect,t);if(this._isPushed&&(a=this._pushOverlayOnScreen(a,this._overlayRect,i)),t.overlayY==="bottom"){let o=this._document.documentElement.clientHeight;r.bottom=`${o-(a.y+this._overlayRect.height)}px`}else r.top=St(a.y);return r}_getExactOverlayX(t,e,i){let r={left:"",right:""},a=this._getOverlayPoint(e,this._overlayRect,t);this._isPushed&&(a=this._pushOverlayOnScreen(a,this._overlayRect,i));let o;if(this._isRtl()?o=t.overlayX==="end"?"left":"right":o=t.overlayX==="end"?"right":"left",o==="right"){let s=this._document.documentElement.clientWidth;r.right=`${s-(a.x+this._overlayRect.width)}px`}else r.left=St(a.x);return r}_getScrollVisibility(){let t=this._getOriginRect(),e=this._pane.getBoundingClientRect(),i=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:LE(t,i),isOriginOutsideView:zv(t,i),isOverlayClipped:LE(e,i),isOverlayOutsideView:zv(e,i)}}_subtractOverflows(t,...e){return e.reduce((i,r)=>i-Math.max(r,0),t)}_getNarrowedViewportRect(){let t=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return{top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+t-this._getViewportMarginEnd(),bottom:i.top+e-this._getViewportMarginBottom(),width:t-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(t,e){return e==="x"?t.offsetX==null?this._offsetX:t.offsetX:t.offsetY==null?this._offsetY:t.offsetY}_validatePositions(){}_addPanelClasses(t){this._pane&&Uo(t).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(t=>{this._pane.classList.remove(t)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let t=this._origin;if(t instanceof U)return t.nativeElement.getBoundingClientRect();if(t instanceof Element)return t.getBoundingClientRect();let e=t.width||0,i=t.height||0;return{top:t.y,bottom:t.y+i,left:t.x,right:t.x+e,height:i,width:e}}_getContainerRect(){let t=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();t&&(e.style.display="block");let i=e.getBoundingClientRect();return t&&(e.style.display=""),i}};function Va(n,t){for(let e in t)Object.hasOwn(t,e)&&(n[e]=t[e]);return n}function zE(n){if(typeof n!="number"&&n!=null){let[t,e]=n.split(aB);return!e||e==="px"?parseFloat(t):null}return n||null}function jE(n){return{top:Math.floor(n.top),right:Math.floor(n.right),bottom:Math.floor(n.bottom),left:Math.floor(n.left),width:Math.floor(n.width),height:Math.floor(n.height)}}function oB(n,t){return n===t?!0:n.isOriginClipped===t.isOriginClipped&&n.isOriginOutsideView===t.isOriginOutsideView&&n.isOverlayClipped===t.isOverlayClipped&&n.isOverlayOutsideView===t.isOverlayOutsideView}var HE="cdk-global-overlay-wrapper";function Ur(n){return new th}var th=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(t){let e=t.getConfig();this._overlayRef=t,this._width&&!e.width&&t.updateSize({width:this._width}),this._height&&!e.height&&t.updateSize({height:this._height}),t.hostElement.classList.add(HE),this._isDisposed=!1}top(t=""){return this._bottomOffset="",this._topOffset=t,this._alignItems="flex-start",this}left(t=""){return this._xOffset=t,this._xPosition="left",this}bottom(t=""){return this._topOffset="",this._bottomOffset=t,this._alignItems="flex-end",this}right(t=""){return this._xOffset=t,this._xPosition="right",this}start(t=""){return this._xOffset=t,this._xPosition="start",this}end(t=""){return this._xOffset=t,this._xPosition="end",this}width(t=""){return this._overlayRef?this._overlayRef.updateSize({width:t}):this._width=t,this}height(t=""){return this._overlayRef?this._overlayRef.updateSize({height:t}):this._height=t,this}centerHorizontally(t=""){return this.left(t),this._xPosition="center",this}centerVertically(t=""){return this.top(t),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,i=this._overlayRef.getConfig(),{width:r,height:a,maxWidth:o,maxHeight:s}=i,l=(r==="100%"||r==="100vw")&&(!o||o==="100%"||o==="100vw"),c=(a==="100%"||a==="100vh")&&(!s||s==="100%"||s==="100vh"),d=this._xPosition,m=this._xOffset,p=this._overlayRef.getConfig().direction==="rtl",h="",f="",b="";l?b="flex-start":d==="center"?(b="center",p?f=m:h=m):p?d==="left"||d==="end"?(b="flex-end",h=m):(d==="right"||d==="start")&&(b="flex-start",f=m):d==="left"||d==="start"?(b="flex-start",h=m):(d==="right"||d==="end")&&(b="flex-end",f=m),t.position=this._cssPosition,t.marginLeft=l?"0":h,t.marginTop=c?"0":this._topOffset,t.marginBottom=this._bottomOffset,t.marginRight=l?"0":f,e.justifyContent=b,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,i=e.style;e.classList.remove(HE),i.justifyContent=i.alignItems=t.marginTop=t.marginBottom=t.marginLeft=t.marginRight=t.position="",this._overlayRef=null,this._isDisposed=!0}},YE=(()=>{class n{_injector=u(z);global(){return Ur()}flexibleConnectedTo(e){return ja(this._injector,e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),sc=new g("OVERLAY_DEFAULT_CONFIG");function fi(n,t){n.get(Xe).load(KE);let e=n.get(nh),i=n.get(G),r=n.get($e),a=n.get(nn),o=n.get(xt),s=n.get(Ye,null,{optional:!0})||n.get(ct).createRenderer(null,null),l=new pi(t),c=n.get(sc,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||o.value,!i.body||!("showPopover"in i.body)?l.usePopover=!1:l.usePopover=t?.usePopover??c;let d=i.createElement("div"),m=i.createElement("div");d.id=r.getId("cdk-overlay-"),d.classList.add("cdk-overlay-pane"),m.appendChild(d),l.usePopover&&(m.setAttribute("popover","manual"),m.classList.add("cdk-overlay-popover"));let p=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Hv(p)?p.after(m):p?.type==="parent"?p.element.appendChild(m):e.getContainerElement().appendChild(m),new Xo(new ac(d,a,n),m,d,l,n.get(T),n.get(WE),i,n.get(Ri),n.get(qE),t?.disableAnimations??n.get(Fr,null,{optional:!0})==="NoopAnimations",n.get(Ke),s)}var QE=(()=>{class n{scrollStrategies=u($E);_positionBuilder=u(YE);_injector=u(z);create(e){return fi(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),sB=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],lB=new g("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let n=u(z);return()=>br(n)}}),Jo=(()=>{class n{elementRef=u(U);static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return n})(),ZE=new g("cdk-connected-overlay-default-config"),ih=(()=>{class n{_dir=u(xt,{optional:!0});_injector=u(z);_overlayRef;_templatePortal;_backdropSubscription=pe.EMPTY;_attachSubscription=pe.EMPTY;_detachSubscription=pe.EMPTY;_positionSubscription=pe.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=u(lB);_ngZone=u(T);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new Q;positionChange=new Q;attach=new Q;detach=new Q;overlayKeydown=new Q;overlayOutsideClick=new Q;constructor(){let e=u(_n),i=u(mn),r=u(ZE,{optional:!0}),a=u(sc,{optional:!0});this.usePopover=a?.usePopover===!1?null:"global",this._templatePortal=new Bi(e,i),this.scrollStrategy=this._scrollStrategyFactory(),r&&this._assignConfig(r)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=sB);let e=this._overlayRef=fi(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(i=>{this.overlayKeydown.next(i),i.keyCode===27&&!this.disableClose&&!on(i)&&(i.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(i=>{let r=this._getOriginElement(),a=gt(i);(!r||r!==a&&!r.contains(a))&&this.overlayOutsideClick.next(i)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),i=new pi({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(i.height=this.height),(this.minWidth||this.minWidth===0)&&(i.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(i.minHeight=this.minHeight),this.backdropClass&&(i.backdropClass=this.backdropClass),this.panelClass&&(i.panelClass=this.panelClass),i}_updatePositionStrategy(e){let i=this.positions.map(r=>({originX:r.originX,originY:r.originY,overlayX:r.overlayX,overlayY:r.overlayY,offsetX:r.offsetX||this.offsetX,offsetY:r.offsetY||this.offsetY,panelClass:r.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(i).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=ja(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof Jo?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Jo?this.origin.elementRef.nativeElement:this.origin instanceof U?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(i=>this.backdropClick.emit(i)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(xp(()=>this.positionChange.observers.length>0)).subscribe(i=>{this._ngZone.run(()=>this.positionChange.emit(i)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",H],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",H],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",H],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",H],push:[2,"cdkConnectedOverlayPush","push",H],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",e=>e==="url-change"||e==="pop-state"?e:H(e)],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",H],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[Qe]})}return n})(),Ln=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[QE],imports:[Fv,Fv]})}return n})();var Uv=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Ln,re,Fn]})}return n})();var fe="primary",vc=Symbol("RouteTitle"),Yv=class{params;constructor(t){this.params=t||{}}has(t){return Object.hasOwn(this.params,t)}get(t){if(this.has(t)){let e=this.params[t];return Array.isArray(e)?e[0]:e}return null}getAll(t){if(this.has(t)){let e=this.params[t];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function os(n){return new Yv(n)}function $v(n,t,e){for(let i=0;i<n.length;i++){let r=n[i],a=t[i];if(r[0]===":")e[r.substring(1)]=a;else if(r!==a.path)return!1}return!0}function cB(n,t,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>n.length||e.pathMatch==="full"&&(t.hasChildren()||i.length<n.length))return null;let l={},c=n.slice(0,i.length);return $v(i,c,l)?{consumed:c,posParams:l}:null}if(r!==i.lastIndexOf("**"))return null;let a=i.slice(0,r),o=i.slice(r+1);if(a.length+o.length>n.length||e.pathMatch==="full"&&t.hasChildren()&&e.path!=="**")return null;let s={};return!$v(a,n.slice(0,a.length),s)||!$v(o,n.slice(n.length-o.length),s)?null:{consumed:n,posParams:s}}function ch(n){return new Promise((t,e)=>{n.pipe(Wi()).subscribe({next:i=>t(i),error:i=>e(i)})})}function dB(n,t){if(n.length!==t.length)return!1;for(let e=0;e<n.length;++e)if(!zi(n[e],t[e]))return!1;return!0}function zi(n,t){let e=n?Qv(n):void 0,i=t?Qv(t):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let a=0;a<e.length;a++)if(r=e[a],!oI(n[r],t[r]))return!1;return!0}function Qv(n){return[...Object.keys(n),...Object.getOwnPropertySymbols(n)]}function oI(n,t){if(Array.isArray(n)&&Array.isArray(t)){if(n.length!==t.length)return!1;let e=[...n].sort(),i=[...t].sort();return e.every((r,a)=>i[a]===r)}else return n===t}function mB(n){return n.length>0?n[n.length-1]:null}function _c(n){return _d(n)?n:or(n)?qe(Promise.resolve(n)):Y(n)}function sI(n){return _d(n)?ch(n):Promise.resolve(n)}var uB={exact:dI,subset:mI},lI={exact:hB,subset:pB,ignored:()=>!0},cI={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},dh={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function XE(n,t,e){let i=v(v({},dh),e||{});return uB[i.paths](n.root,t.root,i.matrixParams)&&lI[i.queryParams](n.queryParams,t.queryParams)&&!(i.fragment==="exact"&&n.fragment!==t.fragment)}function hB(n,t){return zi(n,t)}function dI(n,t,e){if(!Ua(n.segments,t.segments)||!oh(n.segments,t.segments,e)||n.numberOfChildren!==t.numberOfChildren)return!1;for(let i in t.children)if(!n.children[i]||!dI(n.children[i],t.children[i],e))return!1;return!0}function pB(n,t){return Object.keys(t).length<=Object.keys(n).length&&Object.keys(t).every(e=>oI(n[e],t[e]))}function mI(n,t,e){return uI(n,t,t.segments,e)}function uI(n,t,e,i){if(n.segments.length>e.length){let r=n.segments.slice(0,e.length);return!(!Ua(r,e)||t.hasChildren()||!oh(r,e,i))}else if(n.segments.length===e.length){if(!Ua(n.segments,e)||!oh(n.segments,e,i))return!1;for(let r in t.children)if(!n.children[r]||!mI(n.children[r],t.children[r],i))return!1;return!0}else{let r=e.slice(0,n.segments.length),a=e.slice(n.segments.length);return!Ua(n.segments,r)||!oh(n.segments,r,i)||!n.children[fe]?!1:uI(n.children[fe],t,a,i)}}function oh(n,t,e){return t.every((i,r)=>lI[e](n[r].parameters,i.parameters))}var bi=class{root;queryParams;fragment;_queryParamMap;constructor(t=new je([],{}),e={},i=null){this.root=t,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=os(this.queryParams),this._queryParamMap}toString(){return vB.serialize(this)}},je=class{segments;children;parent=null;constructor(t,e){this.segments=t,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return sh(this)}},Ha=class{path;parameters;_parameterMap;constructor(t,e){this.path=t,this.parameters=e}get parameterMap(){return this._parameterMap??=os(this.parameters),this._parameterMap}toString(){return pI(this)}};function fB(n,t){return Ua(n,t)&&n.every((e,i)=>zi(e.parameters,t[i].parameters))}function Ua(n,t){return n.length!==t.length?!1:n.every((e,i)=>e.path===t[i].path)}function gB(n,t){let e=[];return Object.entries(n.children).forEach(([i,r])=>{i===fe&&(e=e.concat(t(r,i)))}),Object.entries(n.children).forEach(([i,r])=>{i!==fe&&(e=e.concat(t(r,i)))}),e}var us=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:()=>new $r})}return n})(),$r=class{parse(t){let e=new Xv(t);return new bi(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(t){let e=`/${ts(t.root,!0)}`;bB(e)&&(e="/");let i=xB(t.queryParams),r=typeof t.fragment=="string"?`#${yB(t.fragment)}`:"";return`${e}${i}${r}`}},JE="http://fake";function bB(n){try{let t=new URL(n,JE);return t.origin!==JE||t.pathname.startsWith("//")}catch(t){return!0}}var vB=new $r;function sh(n){return n.segments.map(t=>pI(t)).join("/")}function ts(n,t){if(!n.hasChildren())return sh(n);if(t){let e=n.children[fe]?ts(n.children[fe],!1):"",i=[];return Object.entries(n.children).forEach(([r,a])=>{r!==fe&&i.push(`${r}:${ts(a,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{if(Object.keys(n.children).length===1&&n.children[fe]!=null)return`${sh(n)}/${ts(n.children[fe],!1)}`;let e=gB(n,(i,r)=>r===fe?[_B(ts(n.children[fe],!1))]:[`${r}:${ts(i,!1)}`]);return`${sh(n)}/(${e.join("//")})`}}function _B(n){return n.replace(fI,t=>t.replace(/:/g,"%3A"))}function hI(n){return encodeURIComponent(n).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function rh(n){return hI(n).replace(/%3B/gi,";")}function yB(n){return encodeURI(n)}function Zv(n){return hI(n).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function lh(n){return decodeURIComponent(n)}function eI(n){return lh(n.replace(/\+/g,"%20"))}function pI(n){return`${Zv(n.path)}${wB(n.parameters)}`}function wB(n){return Object.entries(n).map(([t,e])=>`;${Zv(t)}=${Zv(e)}`).join("")}function xB(n){let t=Object.entries(n).map(([e,i])=>Array.isArray(i)?i.map(r=>`${rh(e)}=${rh(r)}`).join("&"):`${rh(e)}=${rh(i)}`).filter(e=>e);return t.length?`?${t.join("&")}`:""}var Gv=1073741824;function mh(n,t,e){Number(t)>=32&&!Object.hasOwn(n,Gv)&&(n[Gv]=e,delete n[Gv]),n[t]=e}var fI=/^[^\/()?;#]+/;function Wv(n){let t=n.match(fI);return t?t[0]:""}var SB=/^[^\/()?;=#]+/;function CB(n){let t=n.match(SB);return t?t[0]:""}var kB=/^[^=?&#]+/;function DB(n){let t=n.match(kB);return t?t[0]:""}var EB=/^[^&#]+/;function IB(n){let t=n.match(EB);return t?t[0]:""}var Xv=class{url;remaining;constructor(t){this.url=t,this.remaining=t}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new je([],{}):new je([],this.parseChildren())}parseQueryParams(){let t={};if(this.consumeOptional("?"))do this.parseQueryParam(t);while(this.consumeOptional("&"));return t}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(t=0){if(t>50)throw new y(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,t));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,t)),(e.length>0||Object.keys(i).length>0)&&(r[fe]=new je(e,i)),r}parseSegment(){let t=Wv(this.remaining);if(t===""&&this.peekStartsWith(";"))throw new y(4009,!1);return this.capture(t),new Ha(lh(t),this.parseMatrixParams())}parseMatrixParams(){let t={};for(;this.consumeOptional(";");)this.parseParam(t);return t}parseParam(t){let e=CB(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=Wv(this.remaining);r&&(i=r,this.capture(i))}mh(t,lh(e),lh(i))}parseQueryParam(t){let e=DB(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let o=IB(this.remaining);o&&(i=o,this.capture(i))}let r=eI(e),a=eI(i);if(Object.hasOwn(t,r)){let o=t[r];Array.isArray(o)||(o=[o],t[r]=o),o.push(a)}else t[r]=a}parseParens(t,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=Wv(this.remaining),a=this.remaining[r.length];if(a!=="/"&&a!==")"&&a!==";")throw new y(4010,!1);let o;r.indexOf(":")>-1?(o=r.slice(0,r.indexOf(":")),this.capture(o),this.capture(":")):t&&(o=fe);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[fe]?s[fe]:new je([],s);mh(i,o??fe,l),this.consumeOptional("//")}return i}peekStartsWith(t){return this.remaining.startsWith(t)}consumeOptional(t){return this.peekStartsWith(t)?(this.remaining=this.remaining.substring(t.length),!0):!1}capture(t){if(!this.consumeOptional(t))throw new y(4011,!1)}};function gI(n){return n.segments.length>0?new je([],{[fe]:n}):n}function bI(n){let t=Object.create(null);for(let[i,r]of Object.entries(n.children)){let a=bI(r);if(i===fe&&a.segments.length===0&&a.hasChildren())for(let[o,s]of Object.entries(a.children))mh(t,o,s);else(a.segments.length>0||a.hasChildren())&&mh(t,i,a)}let e=new je(n.segments,t);return MB(e)}function MB(n){if(n.numberOfChildren===1&&n.children[fe]){let t=n.children[fe];return new je(n.segments.concat(t.segments),t.children)}return n}function ss(n){return n instanceof bi}function NB(n,t,e=null,i=null,r=new $r){let a=vI(n);return _I(a,t,e,i,r)}function vI(n){let t;function e(a){let o={};for(let l of a.children){let c=e(l);o[l.outlet]=c}let s=new je(a.url,o);return a===n&&(t=s),s}let i=e(n.root),r=gI(i);return t??r}function _I(n,t,e,i,r){let a=n;for(;a.parent;)a=a.parent;if(t.length===0)return qv(a,a,a,e,i,r);let o=TB(t);if(o.toRoot())return qv(a,a,new je([],{}),e,i,r);let s=AB(o,a,n),l=s.processChildren?cc(s.segmentGroup,s.index,o.commands):wI(s.segmentGroup,s.index,o.commands);return qv(a,s.segmentGroup,l,e,i,r)}function uh(n){return typeof n=="object"&&n!=null&&!n.outlets&&!n.segmentPath}function uc(n){return typeof n=="object"&&n!=null&&n.outlets}function tI(n,t,e){n||="\u0275";let i=new bi;return i.queryParams={[n]:t},e.parse(e.serialize(i)).queryParams[n]}function qv(n,t,e,i,r,a){let o={};for(let[c,d]of Object.entries(i??{}))d!=null&&(o[c]=Array.isArray(d)?d.map(m=>tI(c,m,a)):tI(c,d,a));let s;n===t?s=e:s=yI(n,t,e);let l=gI(bI(s));return new bi(l,o,r)}function yI(n,t,e){let i=Object.create(null);return Object.entries(n.children).forEach(([r,a])=>{a===t?i[r]=e:i[r]=yI(a,t,e)}),new je(n.segments,i)}var hh=class{isAbsolute;numberOfDoubleDots;commands;constructor(t,e,i){if(this.isAbsolute=t,this.numberOfDoubleDots=e,this.commands=i,t&&i.length>0&&uh(i[0]))throw new y(4003,!1);let r=i.find(uc);if(r&&r!==mB(i))throw new y(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function TB(n){if(typeof n[0]=="string"&&n.length===1&&n[0]==="/")return new hh(!0,0,n);let t=0,e=!1,i=n.reduce((r,a,o)=>{if(typeof a=="object"&&a!=null){if(a.outlets){let s={};return Object.entries(a.outlets).forEach(([l,c])=>{s[l]=typeof c=="string"?c.split("/"):c}),[...r,{outlets:s}]}if(a.segmentPath)return[...r,a.segmentPath]}return typeof a!="string"?[...r,a]:o===0?(a.split("/").forEach((s,l)=>{l==0&&s==="."||(l==0&&s===""?e=!0:s===".."?t++:s!=""&&r.push(s))}),r):[...r,a]},[]);return new hh(e,t,i)}var is=class{segmentGroup;processChildren;index;constructor(t,e,i){this.segmentGroup=t,this.processChildren=e,this.index=i}};function AB(n,t,e){if(n.isAbsolute)return new is(t,!0,0);if(!e)return new is(t,!1,NaN);if(e.parent===null)return new is(e,!0,0);let i=uh(n.commands[0])?0:1,r=e.segments.length-1+i;return RB(e,r,n.numberOfDoubleDots)}function RB(n,t,e){let i=n,r=t,a=e;for(;a>r;){if(a-=r,i=i.parent,!i)throw new y(4005,!1);r=i.segments.length}return new is(i,!1,r-a)}function OB(n){return uc(n[0])?n[0].outlets:{[fe]:n}}function wI(n,t,e){if(n??=new je([],{}),n.segments.length===0&&n.hasChildren())return cc(n,t,e);let i=PB(n,t,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<n.segments.length){let a=new je(n.segments.slice(0,i.pathIndex),{});return a.children[fe]=new je(n.segments.slice(i.pathIndex),n.children),cc(a,0,r)}else return i.match&&r.length===0?new je(n.segments,{}):i.match&&!n.hasChildren()?Jv(n,t,e):i.match?cc(n,0,r):Jv(n,t,e)}function cc(n,t,e){if(e.length===0)return new je(n.segments,{});{let i=OB(e),r=Object.create(null);if(Object.keys(i).some(a=>a!==fe)&&n.children[fe]&&n.numberOfChildren===1&&n.children[fe].segments.length===0){let a=cc(n.children[fe],t,e);return new je(n.segments,a.children)}return Object.entries(i).forEach(([a,o])=>{typeof o=="string"&&(o=[o]),o!==null&&(r[a]=wI(n.children[a],t,o))}),Object.entries(n.children).forEach(([a,o])=>{i[a]===void 0&&(r[a]=o)}),new je(n.segments,r)}}function PB(n,t,e){let i=0,r=t,a={match:!1,pathIndex:0,commandIndex:0};for(;r<n.segments.length;){if(i>=e.length)return a;let o=n.segments[r],s=e[i];if(uc(s))break;let l=`${s}`,c=i<e.length-1?e[i+1]:null;if(r>0&&l===void 0)break;if(l&&c&&typeof c=="object"&&c.outlets===void 0){if(!iI(l,c,o))return a;i+=2}else{if(!iI(l,{},o))return a;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function Jv(n,t,e){let i=n.segments.slice(0,t),r=0;for(;r<e.length;){let a=e[r];if(uc(a)){let l=FB(a.outlets);return new je(i,l)}if(r===0&&uh(e[0])){let l=n.segments[t];i.push(new Ha(l.path,nI(e[0]))),r++;continue}let o=uc(a)?a.outlets[fe]:`${a}`,s=r<e.length-1?e[r+1]:null;o&&s&&uh(s)?(i.push(new Ha(o,nI(s))),r+=2):(i.push(new Ha(o,{})),r++)}return new je(i,{})}function FB(n){let t={};return Object.entries(n).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(t[e]=Jv(new je([],{}),0,i))}),t}function nI(n){let t={};return Object.entries(n).forEach(([e,i])=>t[e]=`${i}`),t}function iI(n,t,e){return n==e.path&&zi(t,e.parameters)}var xI=new g(""),e_=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(t){this.rootInjector=t,this.children=new $a(this.rootInjector)}resetChildren(){this.children=new $a(this.rootInjector)}},$a=(()=>{class n{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new e_(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||n)(F(Ke))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),ph=class{_root;constructor(t){this._root=t}get root(){return this._root.value}parent(t){let e=this.pathFromRoot(t);return e.length>1?e[e.length-2]:null}children(t){let e=t_(t,this._root);return e?e.children.map(i=>i.value):[]}firstChild(t){let e=t_(t,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(t){let e=n_(t,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==t)}pathFromRoot(t){return n_(t,this._root).map(e=>e.value)}};function t_(n,t){if(n===t.value)return t;for(let e of t.children){let i=t_(n,e);if(i)return i}return null}function n_(n,t){if(n===t.value)return[t];for(let e of t.children){let i=n_(n,e);if(i.length)return i.unshift(t),i}return[]}var fn=class{value;children;constructor(t,e){this.value=t,this.children=e}toString(){return`TreeNode(${this.value})`}};function ns(n){let t={};return n&&n.children.forEach(e=>t[e.value.outlet]=e),t}var fh=class extends ph{snapshot;constructor(t,e){super(t),this.snapshot=e}toString(){return this.snapshot.toString()}};function SI(n,t){let e=LB(n,t),i=new Ct([new Ha("",{})]),r=new Ct({}),a=new Ct({}),o=new Ct({}),s=new Ct(""),l=new Ga(i,r,o,s,a,fe,n,e.root);l.snapshot=e.root;let c=new fn(l,[]),d=new fh(c,e);return _h(d,c),d}function LB(n,t){let e={},i={},r={},o=new hc([],e,r,"",i,fe,n,null,{},t);return new gh("",new fn(o,[]))}var Ga=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;_ownResources;_ownRawResourcesSignal;_resourceContextSignal;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(t,e,i,r,a,o,s,l){this.urlSubject=t,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=a,this.outlet=o,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(se(c=>c[vc]))??Y(void 0),this.url=t,this.params=e,this.queryParams=i,this.fragment=r,this.data=a}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(se(t=>os(t))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(se(t=>os(t))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(t){this._futureSnapshot=t,this.pending?.set(!0)}},BB="always";function w_(n,t,e){let i,{routeConfig:r}=n;return t!==null&&(e==="always"||r?.path===""||!t.component&&!t.routeConfig?.loadComponent)?i={params:Object.keys(n.params).length===0?t.params:Object.freeze(v(v({},t.params),n.params)),data:Object.freeze(v(v({},t.data),n.data)),resolve:v(v(v(v({},n.data),t.data),r?.data),n._resolvedData)}:i={params:Object.freeze(v({},n.params)),data:Object.freeze(v({},n.data)),resolve:v(v({},n.data),n._resolvedData??{})},r&&kI(r)&&(i.resolve[vc]=r.title),i}var hc=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[vc]}constructor(t,e,i,r,a,o,s,l,c,d){this.url=t,this.params=e,this.queryParams=i,this.fragment=r,this.data=a,this.outlet=o,this.component=s,this.routeConfig=l,this._resolve=c,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=os(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=os(this.queryParams),this._queryParamMap}toString(){let t=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${t}', path:'${e}')`}},gh=class extends ph{url;constructor(t,e){super(e),this.url=t,_h(this,e)}toString(){return CI(this._root)}};function _h(n,t){t.value._routerState=n,t.children.forEach(e=>_h(n,e))}function CI(n){let t=n.children.length>0?` { ${n.children.map(CI).join(", ")} } `:"";return`${n.value}${t}`}function Kv(n){if(n.snapshot){let t=n.snapshot,e=n._futureSnapshot;n.snapshot=e,zi(t.queryParams,e.queryParams)||n.queryParamsSubject.next(e.queryParams),t.fragment!==e.fragment&&n.fragmentSubject.next(e.fragment),zi(t.params,e.params)||n.paramsSubject.next(e.params),dB(t.url,e.url)||n.urlSubject.next(e.url),zi(t.data,e.data)||n.dataSubject.next(e.data)}else n.snapshot=n._futureSnapshot,n.dataSubject.next(n._futureSnapshot.data)}function i_(n,t){let e=zi(n.params,t.params)&&fB(n.url,t.url),i=!n.parent!=!t.parent;return e&&!i&&(!n.parent||i_(n.parent,t.parent))}function kI(n){return typeof n.title=="string"||n.title===null}var VB=new g(""),DI=(()=>{class n{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;isErrorComponentActive=!1;name=fe;activateEvents=new Q;deactivateEvents=new Q;attachEvents=new Q;detachEvents=new Q;routerOutletData=Po();parentContexts=u($a);location=u(mn);changeDetector=u(Ae);inputBinder=u(yc,{optional:!0});errorBoundaryHandler=u(xI,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new y(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new y(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new y(4012,!1);this.isErrorComponentActive=!1,this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.isErrorComponentActive=!1,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){this._activatedRoute=null,this.destroyActivatedComponent()}activateWith(e,i){if(this.isActivated)throw new y(4013,!1);this._activatedRoute=e,this.isErrorComponentActive=!1;let a=e.snapshot.component,o=this.parentContexts.getOrCreateContext(this.name).children,s=this.errorBoundaryHandler,l=s?(d,m)=>{s.handleError(d,m,this,e,i,o)}:void 0,c;try{c=this.activateComponent(a,e,i,o,l)}catch(d){if(l){l(d);return}throw d}this.changeDetector.markForCheck(),this.activateEvents.emit(c.instance)}destroyActivatedComponent(){if(!this.activated)return;let e=this.component,i=this.isErrorComponentActive;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this.isErrorComponentActive=!1,i||this.deactivateEvents.emit(e)}activateComponent(e,i,r,a,o){let s=this.location.createComponent(e,{index:this.location.length,injector:new r_(i,a,this.location.injector,this.routerOutletData),environmentInjector:r,onError:o});return this.activated=s,this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),s}static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[Qe]})}return n})(),r_=class{route;childContexts;parent;outletData;constructor(t,e,i,r){this.route=t,this.childContexts=e,this.parent=i,this.outletData=r}get(t,e){return t===Ga?this.route:t===$a?this.childContexts:t===VB?this.outletData:this.parent.get(t,e)}},yc=new g(""),EI=(()=>{class n{options;feature;outletDataSubscriptions=new Map;outletSeenKeys=new Map;outletEffects=new Map;constructor(e,i=null){this.options=e,this.feature=i,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,i){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,i)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(i=>i.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,i){let{activatedRoute:r}=e,a=[],o=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:l,createdEffects:c}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,r,e.isErrorComponentActive);a.push(...c),o=l}a.length>0&&this.outletEffects.set(e,a);let s=sa([this.options.queryParams?r.queryParams:Y({}),r.params,r.data]).pipe(ot(([l,c,d],m)=>(d=v(v(v(v({},l),c),d),r.resources),m===0?Y(d):Promise.resolve(d)))).subscribe(l=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==r){this.unsubscribeFromRouteData(e);return}let c=e.activatedComponentRef.componentType,d=bb(c);if(!d){this.unsubscribeFromRouteData(e);return}let m=this.outletSeenKeys.get(e);m||(m=new Set,this.outletSeenKeys.set(e,m));for(let h of Object.keys(l))m.add(h);let p=this.options.unmatchedInputBehavior??"alwaysUndefined";for(let{templateName:h}of d.inputs){if(o.includes(h)||e.isErrorComponentActive&&h==="error")continue;let f=l[h];(f!==void 0||p==="alwaysUndefined"||m.has(h))&&e.activatedComponentRef.setInput(h,f)}});this.outletDataSubscriptions.set(e,s)}static \u0275fac=function(i){No()};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),II=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&J(0,"router-outlet")},dependencies:[DI],encapsulation:2,changeDetection:1})}return n})();function x_(n){let t=n.children&&n.children.map(x_),e=t?te(v({},n),{children:t}):v({},n);return!e.component&&!e.loadComponent&&(t||e.loadChildren)&&e.outlet&&e.outlet!==fe&&(e.component=II),e}var rs="imperative",Gt=(function(n){return n[n.NavigationStart=0]="NavigationStart",n[n.NavigationEnd=1]="NavigationEnd",n[n.NavigationCancel=2]="NavigationCancel",n[n.NavigationError=3]="NavigationError",n[n.RoutesRecognized=4]="RoutesRecognized",n[n.ResolveStart=5]="ResolveStart",n[n.ResolveEnd=6]="ResolveEnd",n[n.GuardsCheckStart=7]="GuardsCheckStart",n[n.GuardsCheckEnd=8]="GuardsCheckEnd",n[n.RouteConfigLoadStart=9]="RouteConfigLoadStart",n[n.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",n[n.ChildActivationStart=11]="ChildActivationStart",n[n.ChildActivationEnd=12]="ChildActivationEnd",n[n.ActivationStart=13]="ActivationStart",n[n.ActivationEnd=14]="ActivationEnd",n[n.Scroll=15]="Scroll",n[n.NavigationSkipped=16]="NavigationSkipped",n})(Gt||{}),Qn=class{id;url;constructor(t,e){this.id=t,this.url=e}},Wa=class extends Qn{type=Gt.NavigationStart;navigationTrigger;restoredState;constructor(t,e,i="imperative",r=null){super(t,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},Hi=class extends Qn{urlAfterRedirects;type=Gt.NavigationEnd;constructor(t,e,i){super(t,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},sn=(function(n){return n[n.Redirect=0]="Redirect",n[n.SupersededByNewNavigation=1]="SupersededByNewNavigation",n[n.NoDataFromResolver=2]="NoDataFromResolver",n[n.GuardRejected=3]="GuardRejected",n[n.Aborted=4]="Aborted",n})(sn||{}),pc=(function(n){return n[n.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",n[n.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",n})(pc||{}),gi=class extends Qn{reason;code;type=Gt.NavigationCancel;constructor(t,e,i,r){super(t,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function MI(n){return n instanceof gi&&(n.code===sn.Redirect||n.code===sn.SupersededByNewNavigation)}var vr=class extends Qn{reason;code;type=Gt.NavigationSkipped;constructor(t,e,i,r){super(t,e),this.reason=i,this.code=r}},ls=class extends Qn{error;target;type=Gt.NavigationError;constructor(t,e,i,r){super(t,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},bh=class extends Qn{urlAfterRedirects;state;type=Gt.RoutesRecognized;constructor(t,e,i,r){super(t,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},a_=class extends Qn{urlAfterRedirects;state;type=Gt.GuardsCheckStart;constructor(t,e,i,r){super(t,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},o_=class extends Qn{urlAfterRedirects;state;shouldActivate;type=Gt.GuardsCheckEnd;constructor(t,e,i,r,a){super(t,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=a}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},s_=class extends Qn{urlAfterRedirects;state;type=Gt.ResolveStart;constructor(t,e,i,r){super(t,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},l_=class extends Qn{urlAfterRedirects;state;type=Gt.ResolveEnd;constructor(t,e,i,r){super(t,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},c_=class{route;type=Gt.RouteConfigLoadStart;constructor(t){this.route=t}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},d_=class{route;type=Gt.RouteConfigLoadEnd;constructor(t){this.route=t}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},m_=class{snapshot;type=Gt.ChildActivationStart;constructor(t){this.snapshot=t}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},u_=class{snapshot;type=Gt.ChildActivationEnd;constructor(t){this.snapshot=t}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},h_=class{snapshot;type=Gt.ActivationStart;constructor(t){this.snapshot=t}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},p_=class{snapshot;type=Gt.ActivationEnd;constructor(t){this.snapshot=t}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},fc=class{routerEvent;position;anchor;scrollBehavior;type=Gt.Scroll;constructor(t,e,i,r){this.routerEvent=t,this.position=e,this.anchor=i,this.scrollBehavior=r}toString(){let t=this.position?`${this.position[0]}, ${this.position[1]}`:null;return`Scroll(anchor: '${this.anchor}', position: '${t}')`}},cs=class{},gc=class{},ds=class{url;navigationBehaviorOptions;constructor(t,e){this.url=t,this.navigationBehaviorOptions=e}};function zB(n){return!(n instanceof cs)&&!(n instanceof ds)&&!(n instanceof gc)}function jB(n,t,e){let i=new Set,r=bc(n,t._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new fh(r,t)}}function bc(n,t,e,i){if(e&&n.shouldReuseRoute(t.value,e.value.snapshot)){let r=e.value;r._setPending(t.value);let a=HB(n,t,e,i);return new fn(r,a)}else{if(n.shouldAttach(t.value)){let o=n.retrieve(t.value);if(o!==null){let s=o.route;return s.value._setPending(t.value),s.children=t.children.map(l=>bc(n,l,void 0,i)),s}}let r=UB(t.value);r._setPending(t.value),i.add(r);let a=t.children.map(o=>bc(n,o,void 0,i));return new fn(r,a)}}function HB(n,t,e,i){return t.children.map(r=>{for(let a of e.children)if(n.shouldReuseRoute(r.value,a.value.snapshot))return bc(n,r,a,i);return bc(n,r,void 0,i)})}function UB(n){return new Ga(new Ct(n.url),new Ct(n.params),new Ct(n.queryParams),new Ct(n.fragment),new Ct(n.data),n.outlet,n.component,n)}var Gr=class n extends Error{redirectTo;navigationBehaviorOptions;constructor(t,e){super(),this.redirectTo=t,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,n.prototype)}},NI="ngNavigationCancelingError";function dc(n,t){let{redirectTo:e,navigationBehaviorOptions:i}=ss(t)?{redirectTo:t,navigationBehaviorOptions:void 0}:t,r=TI(!1,sn.Redirect);return r.url=e,r.navigationBehaviorOptions=i,r}function TI(n,t){let e=new Error(`NavigationCancelingError: ${n||""}`);return e[NI]=!0,e.cancellationCode=t,e}function $B(n){return AI(n)&&ss(n.url)}function AI(n){return!!n&&n[NI]}var f_=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(t,e,i,r,a){this.routeReuseStrategy=t,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=a}activate(t){_h(this.futureState,this.futureState._root);let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,t),Kv(this.futureState.root),this.activateChildRoutes(e,i,t)}deactivateChildRoutes(t,e,i){let r=ns(e);t.children.forEach(a=>{let o=a.value.outlet;this.deactivateRoutes(a,r[o],i),delete r[o]}),Object.values(r).forEach(a=>{this.deactivateRouteAndItsChildren(a,i)})}deactivateRoutes(t,e,i){let r=t.value,a=e?e.value:null;if(r===a)if(r.component){let o=i.getContext(r.outlet);o&&this.deactivateChildRoutes(t,e,o.children)}else this.deactivateChildRoutes(t,e,i);else a&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(t,e){!e.getContext(t.value.outlet)?.outlet?.isErrorComponentActive&&t.value.component&&this.routeReuseStrategy.shouldDetach(t.value.snapshot)?this.detachAndStoreRouteSubtree(t,e):this.deactivateRouteAndOutlet(t,e)}detachAndStoreRouteSubtree(t,e){let i=e.getContext(t.value.outlet),r=i&&t.value.component?i.children:e,a=ns(t);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);if(i&&i.outlet){let o=i.outlet.detach(),s=i.children.contexts;i.resetChildren(),this.routeReuseStrategy.store(t.value.snapshot,{componentRef:o,route:t,contexts:s})}}deactivateRouteAndOutlet(t,e){let i=e.getContext(t.value.outlet),r=i&&t.value.component?i.children:e,a=ns(t);for(let o of Object.values(a))this.deactivateRouteAndItsChildren(o,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),t.value._localInjector?.destroy()}activateChildRoutes(t,e,i){let r=ns(e);t.children.forEach(a=>{this.activateRoutes(a,r[a.value.outlet],i),this.forwardEvent(new p_(a.value.snapshot))}),t.children.length&&this.forwardEvent(new u_(t.value.snapshot))}activateRoutes(t,e,i){let r=t.value,a=e?e.value:null;if(Kv(r),r===a)if(r.component){let o=i.getOrCreateContext(r.outlet);o.outlet?.isErrorComponentActive&&(o.outlet.deactivate(),o.outlet.activateWith(r,o.injector)),this.activateChildRoutes(t,e,o.children)}else this.activateChildRoutes(t,e,i);else if(r.component){let o=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),o.children.onOutletReAttached(s.contexts),o.attachRef=s.componentRef,o.route=s.route.value,o.outlet&&o.outlet.attach(s.componentRef,s.route.value),Kv(s.route.value),this.activateChildRoutes(t,null,o.children)}else o.attachRef=null,o.route=r,o.outlet&&o.outlet.activateWith(r,o.injector),this.activateChildRoutes(t,null,o.children)}else this.activateChildRoutes(t,null,i)}},vh=class{path;route;constructor(t){this.path=t,this.route=this.path[this.path.length-1]}},as=class{component;route;constructor(t,e){this.component=t,this.route=e}};function GB(n,t,e){let i=n._root,r=t?t._root:null;return lc(i,r,e,[i.value])}function WB(n){let t=n.routeConfig?n.routeConfig.canActivateChild:null;return!t||t.length===0?null:{node:n,guards:t}}function hs(n,t){let e=Symbol(),i=t.get(n,e);return i===e?typeof n=="function"&&!Bp(n)?n:t.get(n):i}function lc(n,t,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=ns(t);return n.children.forEach(o=>{qB(o,a[o.value.outlet],e,i.concat([o.value]),r),delete a[o.value.outlet]}),Object.entries(a).forEach(([o,s])=>mc(s,e.getContext(o),e,r)),r}function qB(n,t,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let a=n.value,o=t?t.value:null,s=e?e.getContext(n.value.outlet):null;if(o&&a.routeConfig===o.routeConfig){let l=KB(o,a,a.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new vh(i)):(a.data=o.data,a._resolvedData=o._resolvedData),a.component?lc(n,t,s?s.children:null,i,r):lc(n,t,e,i,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new as(s.outlet.component,o))}else o&&mc(t,s,e,r),r.canActivateChecks.push(new vh(i)),a.component?lc(n,null,s?s.children:null,i,r):lc(n,null,e,i,r);return r}function KB(n,t,e){if(typeof e=="function")return Dt(t._environmentInjector,()=>e(n,t));switch(e){case"pathParamsChange":return!Ua(n.url,t.url);case"pathParamsOrQueryParamsChange":return!Ua(n.url,t.url)||!zi(n.queryParams,t.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!i_(n,t)||!zi(n.queryParams,t.queryParams);default:return!i_(n,t)}}function mc(n,t,e,i){let r=ns(n),a=n.value;Object.entries(r).forEach(([o,s])=>{a.component?t?mc(s,t.children.getContext(o),t.children,i):mc(s,null,null,i):mc(s,e?e.getContext(o):null,e,i)}),a.component?t&&t.outlet&&t.outlet.isActivated?i.canDeactivateChecks.push(new as(t.outlet.component,a)):i.canDeactivateChecks.push(new as(null,a)):i.canDeactivateChecks.push(new as(null,a))}function wc(n){return typeof n=="function"}function YB(n){return typeof n=="boolean"}function QB(n){return n&&wc(n.canLoad)}function ZB(n){return n&&wc(n.canActivate)}function XB(n){return n&&wc(n.canActivateChild)}function JB(n){return n&&wc(n.canDeactivate)}function eV(n){return n&&wc(n.canMatch)}function RI(n){return n instanceof oa||n?.name==="EmptyError"}var ah=Symbol("INITIAL_VALUE");function ms(){return ot(n=>sa(n.map(t=>t.pipe(vt(1),Gi(e=>{if(e instanceof Gr)return Y(e);throw e}),kt(ah)))).pipe(se(t=>{for(let e of t)if(e!==!0){if(e===ah)return ah;if(e===!1||tV(e))return e}return!0}),Ie(t=>t!==ah),vt(1)))}function tV(n){return ss(n)||n instanceof Gr}function OI(n){return new ie(t=>{if(n.aborted){t.next(),t.complete();return}let e=()=>{t.next(),t.complete()};return n.addEventListener("abort",e),()=>n.removeEventListener("abort",e)})}function PI(n){return De(OI(n))}function nV(n){return Wt(t=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:a}}=t;return a.length===0&&r.length===0?Y(te(v({},t),{guardsResult:!0})):iV(a,e,i).pipe(Wt(o=>o&&YB(o)?rV(e,r,n):Y(o)),se(o=>te(v({},t),{guardsResult:o})))})}function iV(n,t,e){return qe(n).pipe(Wt(i=>cV(i.component,i.route,e,t)),Wi(i=>i!==!0,!0))}function rV(n,t,e){return qe(t).pipe(Er(i=>Dr(oV(i.route.parent,e),aV(i.route,e),lV(n,i.path),sV(n,i.route))),Wi(i=>i!==!0,!0))}function aV(n,t){return n!==null&&t&&t(new h_(n)),Y(!0)}function oV(n,t){return n!==null&&t&&t(new m_(n)),Y(!0)}function sV(n,t){let e=t.routeConfig?t.routeConfig.canActivate:null;if(!e||e.length===0)return Y(!0);let i=e.map(r=>ei(()=>{let a=t._environmentInjector,o=hs(r,a),s=ZB(o)?o.canActivate(t,n):Dt(a,()=>o(t,n));return _c(s).pipe(Wi())}));return Y(i).pipe(ms())}function lV(n,t){let e=t[t.length-1],r=t.slice(0,t.length-1).reverse().map(a=>WB(a)).filter(a=>a!==null).map(a=>ei(()=>{let o=a.guards.map(s=>{let l=a.node._environmentInjector,c=hs(s,l),d=XB(c)?c.canActivateChild(e,n):Dt(l,()=>c(e,n));return _c(d).pipe(Wi())});return Y(o).pipe(ms())}));return Y(r).pipe(ms())}function cV(n,t,e,i){let r=t&&t.routeConfig?t.routeConfig.canDeactivate:null;if(!r||r.length===0)return Y(!0);let a=r.map(o=>{let s=t._environmentInjector,l=hs(o,s);return S_(()=>JB(l)?l.canDeactivate(n,t,e,i):Dt(s,()=>l(n,t,e,i))).pipe(Wi())});return Y(a).pipe(ms())}function dV(n,t,e,i,r){let a=t.canLoad;if(a===void 0||a.length===0)return Y(!0);let o=a.map(s=>{let l=hs(s,n),c=S_(()=>QB(l)?l.canLoad(t,e):Dt(n,()=>l(t,e)));return r?c.pipe(PI(r)):c});return Y(o).pipe(ms(),FI(i))}function S_(n){try{return _c(n())}catch(t){return new ie(e=>e.error(t))}}function FI(n){return Jc(At(t=>{if(typeof t!="boolean")throw dc(n,t)}),se(t=>t===!0))}function mV(n,t,e,i,r,a){let o=t.canMatch;if(!o||o.length===0)return Y(!0);let s=o.map(l=>{let c=hs(l,n);return S_(()=>eV(c)?c.canMatch(t,e,r):Dt(n,()=>c(t,e,r))).pipe(PI(a))});return Y(s).pipe(ms(),FI(i))}function uV(n){return ot(t=>{let e=LI(t.targetRouterState._root,n);return e.length===0?Y(t):qe(Promise.all(e).then(()=>t))})}function LI(n,t){let e=[],i=n.value,r=i._futureSnapshot;if(r.routeConfig?._loadedComponent)r.component=r.routeConfig._loadedComponent,i.component=r.routeConfig._loadedComponent;else if(r.routeConfig?.loadComponent){let a=r._environmentInjector;e.push(t.loadComponent(a,r.routeConfig).then(o=>{r.component=o,i.component=o}))}for(let a of n.children)e.push(...LI(a,t));return e}var Vi=class{urlTree;constructor(t){this.urlTree=t}};function hV(n){throw new y(4e3,!1)}function pV(n){throw TI(!1,sn.GuardRejected)}var g_=class{urlSerializer;urlTree;constructor(t,e){this.urlSerializer=t,this.urlTree=e}lineralizeSegments(t,e){return Oe(this,null,function*(){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[fe])throw hV(`${t.redirectTo}`);r=r.children[fe]}})}applyRedirectCommands(t,e,i,r,a){return Oe(this,null,function*(){let o=yield fV(e,r,a);if(o instanceof bi)return new Vi(o);let s=this.applyRedirectCreateUrlTree(o,this.urlSerializer.parse(o),t,i);return o[0]==="/"?new Vi(s):s})}applyRedirectCreateUrlTree(t,e,i,r){let a=this.createSegmentGroup(t,e.root,i,r);return new bi(a,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(t,e){let i={};return Object.entries(t).forEach(([r,a])=>{if(typeof a=="string"&&a[0]===":"){let s=a.substring(1);i[r]=e[s]}else i[r]=a}),i}createSegmentGroup(t,e,i,r){let a=this.createSegments(t,e.segments,i,r),o=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{o[s]=this.createSegmentGroup(t,l,i,r)}),new je(a,o)}createSegments(t,e,i,r){return e.map(a=>a.path[0]===":"?this.findPosParam(t,a,r):this.findOrReturn(a,i))}findPosParam(t,e,i){let r=i[e.path.substring(1)];if(!r)throw new y(4001,!1);return r}findOrReturn(t,e){let i=0;for(let r of e){if(r.path===t.path)return e.splice(i),r;i++}return t}};function fV(n,t,e){if(typeof n=="string")return Promise.resolve(n);let i=n;return ch(_c(Dt(e,()=>i(t))))}function BI(n,t){return n.providers&&!n._injector&&(n._injector=Ao(n.providers,t,`Route: ${n.path}`)),n._injector??t}function ji(n){return n.outlet||fe}function gV(n,t){let e=n.filter(i=>ji(i)===t);return e.push(...n.filter(i=>ji(i)!==t)),e}var b_={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function VI(n){return{routeConfig:n.routeConfig,url:n.url,params:n.params,queryParams:n.queryParams,fragment:n.fragment,data:n.data,outlet:n.outlet,title:n.title,paramMap:n.paramMap,queryParamMap:n.queryParamMap}}function bV(n,t,e,i,r,a,o){let s=zI(n,t,e);if(!s.matched)return Y(s);let l=VI(a(s));return i=BI(t,i),mV(i,t,e,r,l,o).pipe(se(c=>c===!0?s:v({},b_)))}function zI(n,t,e){if(t.path==="")return t.pathMatch==="full"&&(n.hasChildren()||e.length>0)?v({},b_):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(t.matcher||cB)(e,n,t);if(!r)return v({},b_);let a={};Object.entries(r.posParams??{}).forEach(([s,l])=>{a[s]=l.path});let o=r.consumed.length>0?v(v({},a),r.consumed[r.consumed.length-1].parameters):a;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:o,positionalParamSegments:r.posParams??{}}}function rI(n,t,e,i){return e.length>0&&yV(n,e,i)?{segmentGroup:new je(t,_V(i,new je(e,n.children))),slicedSegments:[]}:e.length===0&&wV(n,e,i)?{segmentGroup:new je(n.segments,vV(n,e,i,n.children)),slicedSegments:e}:{segmentGroup:new je(n.segments,n.children),slicedSegments:e}}function vV(n,t,e,i){let r={};for(let a of e)if(yh(n,t,a)&&!i[ji(a)]){let o=new je([],{});r[ji(a)]=o}return v(v({},i),r)}function _V(n,t){let e={};e[fe]=t;for(let i of n)if(i.path===""&&ji(i)!==fe){let r=new je([],{});e[ji(i)]=r}return e}function yV(n,t,e){return e.some(i=>yh(n,t,i)&&ji(i)!==fe)}function wV(n,t,e){return e.some(i=>yh(n,t,i))}function yh(n,t,e){return(n.hasChildren()||t.length>0)&&e.pathMatch==="full"?!1:e.path===""}function xV(n,t,e){return t.length===0&&!n.hasChildren()}var v_=class{},kn=class{segmentGroup;constructor(t=null){this.segmentGroup=t}};function SV(n,t,e,i,r,a,o,s){return Oe(this,null,function*(){return new __(n,t,e,i,r,o,a,s).recognize()})}var CV=31,__=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(t,e,i,r,a,o,s,l){this.injector=t,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=a,this.paramsInheritanceStrategy=o,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new g_(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(v({},this.urlTree.queryParams))}noMatchError(t){return new y(4002,`'${t.segmentGroup}'`)}recognize(){return Oe(this,null,function*(){let t=rI(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=yield this.match(t),r=new fn(i,e),a=new gh("",r),o=NB(i,[],this.urlTree.queryParams,this.urlTree.fragment);return o.queryParams=this.urlTree.queryParams,a.url=this.urlSerializer.serialize(o),{state:a,tree:o}})}match(t){return Oe(this,null,function*(){let e=new hc([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),fe,this.rootComponentType,null,{},this.injector),i=yield this.processSegmentGroup(this.injector,this.config,t,fe,e);if(i instanceof Vi)return this.absoluteRedirectCount++,this.absoluteRedirectCount>CV&&(this.allowRedirects=!1),this.urlTree=i.urlTree,this.queryParams=Object.freeze(v({},this.urlTree.queryParams)),this.match(i.urlTree.root);if(i instanceof kn)throw this.noMatchError(i);return{children:i,rootSnapshot:e}})}processSegmentGroup(t,e,i,r,a){return Oe(this,null,function*(){if(i.segments.length===0&&i.hasChildren())return this.processChildren(t,e,i,a);let o=yield this.processSegment(t,e,i,i.segments,r,!0,a);return o instanceof kn||o instanceof Vi?o:o instanceof fn?[o]:[]})}processChildren(t,e,i,r){return Oe(this,null,function*(){let a=[];for(let l of Object.keys(i.children))l==="primary"?a.unshift(l):a.push(l);let o=[];for(let l of a){let c=i.children[l],d=gV(e,l),m=yield this.processSegment(t,d,c,c.segments,l,!0,r);if(m instanceof kn||m instanceof Vi)return m;m instanceof fn&&o.push(m)}let s=jI(o);return kV(s),s})}processSegment(t,e,i,r,a,o,s){return Oe(this,null,function*(){for(let l of e)try{let c=yield this.processSegmentAgainstRoute(l._injector??t,e,l,i,r,a,o,s);if(c instanceof kn)continue;return c}catch(c){if(RI(c))continue;throw c}return xV(i,r)?new v_:new kn(i)})}processSegmentAgainstRoute(t,e,i,r,a,o,s,l){return Oe(this,null,function*(){return ji(i)!==o&&(o===fe||!yh(r,a,i)||!i.children?.length&&!i.loadChildren||a.length===0&&!r.hasChildren())?new kn:i.redirectTo===void 0?this.matchSegmentAgainstRoute(t,r,i,a,o,l):this.allowRedirects&&s?this.expandSegmentAgainstRouteUsingRedirect(t,r,e,i,a,o,l):new kn})}expandSegmentAgainstRouteUsingRedirect(t,e,i,r,a,o,s){return Oe(this,null,function*(){let{matched:l,parameters:c,consumedSegments:d,positionalParamSegments:m,remainingSegments:p}=zI(e,r,a);if(!l)return new kn;let h=this.createSnapshot(t,r,a,c,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let f=yield this.applyRedirects.applyRedirectCommands(d,r.redirectTo,m,VI(h),t);if(f instanceof Vi)return f;let b=yield this.applyRedirects.lineralizeSegments(r,f);return this.processSegment(t,i,e,b.concat(p),o,!1,s)})}createSnapshot(t,e,i,r,a){let o=new hc(i,r,this.queryParams,this.urlTree.fragment,IV(e),ji(e),e.component??e._loadedComponent??null,e,MV(e),t),s=w_(o,a,this.paramsInheritanceStrategy);return o.params=s.params,o.data=s.data,o}matchSegmentAgainstRoute(t,e,i,r,a,o){return Oe(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=L=>this.createSnapshot(t,i,L.consumedSegments,L.parameters,o),l=yield ch(bV(e,i,r,t,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(e.children={}),!l?.matched)return new kn;t=BI(i,t);let{routes:c}=yield this.getChildConfig(t,i,r),d=i._loadedInjector??t,{parameters:m,consumedSegments:p,remainingSegments:h}=l,f=this.createSnapshot(t,i,p,m,o),b=ji(i)===a,{segmentGroup:w,slicedSegments:N}=b?rI(e,p,h,c):{segmentGroup:e,slicedSegments:h};if(b&&N.length===0&&w.hasChildren()){let L=yield this.processChildren(d,c,w,f);return L instanceof kn||L instanceof Vi?L:new fn(f,L)}if(b&&c.length===0&&N.length===0)return new fn(f,[]);let k=yield this.processSegment(d,c,w,N,b?fe:a,!0,f);return k instanceof kn||k instanceof Vi?k:!b&&!(k instanceof fn)?new kn:new fn(f,k instanceof fn?[k]:[])})}getChildConfig(t,e,i){return Oe(this,null,function*(){if(e.children)return{routes:e.children,injector:t};if(e.loadChildren){if(e._loadedRoutes!==void 0){let a=e._loadedNgModuleFactory;return a&&!e._loadedInjector&&(e._loadedInjector=a.create(t).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield ch(dV(t,e,i,this.urlSerializer,this.abortSignal))){let a=yield this.configLoader.loadChildren(t,e);return e._loadedRoutes=a.routes,e._loadedInjector=a.injector,e._loadedNgModuleFactory=a.factory,a}throw pV(e)}return{routes:[],injector:t}})}};function kV(n){n.sort((t,e)=>t.value.outlet===fe?-1:e.value.outlet===fe?1:t.value.outlet.localeCompare(e.value.outlet))}function DV(n){let t=n.value.routeConfig;return t&&t.path===""}function jI(n){let t=[],e=new Set;for(let r of n){if(!DV(r)){t.push(r);continue}let a=t.find(o=>r.value.routeConfig===o.value.routeConfig);a!==void 0?(a.children.push(...r.children),e.add(a)):t.push(r)}for(let r of e){let a=jI(r.children);t.push(new fn(r.value,a))}let i=t.filter(r=>!e.has(r));return EV(i),i}function EV(n){let t=Object.create(null);n.forEach(e=>{let i=t[e.value.outlet];if(i){let r=i.url.map(o=>o.toString()).join("/"),a=e.value.url.map(o=>o.toString()).join("/");throw new y(4006,!1)}t[e.value.outlet]=e.value})}function IV(n){return n.data||{}}function MV(n){return n.resolve||{}}function NV(n,t,e,i,r,a,o){return Wt(s=>Oe(null,null,function*(){let{state:l,tree:c}=yield SV(n,t,e,i,s.extractedUrl,r,a,o);return te(v({},s),{targetSnapshot:l,urlAfterRedirects:c})}))}function TV(n){return Wt(t=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=t;if(!i.length)return Y(t);let r=new Set(i.map(s=>s.route)),a=new Set;for(let s of r)if(!a.has(s))for(let l of HI(s))a.add(l);let o=0;return qe(a).pipe(Er(s=>r.has(s)?AV(s,e,n):(s.data=w_(s,s.parent,n).resolve,Y(void 0))),At(()=>o++),Dd(1),Wt(s=>o===a.size?Y(t):Tt))})}function HI(n){let t=n.children.map(e=>HI(e)).flat();return[n,...t]}function AV(n,t,e){let i=n.routeConfig,r=i?.title!==void 0&&!kI(i)?te(v({},n._resolve),{[vc]:i.title}):n._resolve;return ei(()=>(n.data=w_(n,n.parent,e).resolve,RV(r,n,t).pipe(se(a=>(n._resolvedData=a,n.data=v(v({},n.data),a),null)))))}function RV(n,t,e){let i=Qv(n);if(i.length===0)return Y({});let r={};return qe(i).pipe(Wt(a=>OV(n[a],t,e).pipe(Wi(),At(o=>{if(o instanceof Gr)throw dc(new $r,o);r[a]=o}))),Dd(1),se(()=>r),Gi(a=>RI(a)?Tt:As(a)))}function OV(n,t,e){let i=t._environmentInjector,r=hs(n,i),a=r.resolve?r.resolve(t,e):Dt(i,()=>r(t,e));return _c(a)}var C_=new g("");function UI(n){return ot(t=>{let e=n(t);return e?qe(e).pipe(se(()=>t)):Y(t)})}var $I=(()=>{class n{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(a=>a.outlet===fe);return i}getResolvedTitleForRoute(e){return e.data[vc]}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:()=>u(PV)})}return n})(),PV=(()=>{class n extends $I{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||n)(F(Lk))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),ps=new g("",{factory:()=>({})}),xc=new g(""),wh=(()=>{class n{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=u(ob);loadComponent(e,i){return Oe(this,null,function*(){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=Oe(this,null,function*(){try{let a=yield sI(Dt(e,()=>i.loadComponent())),o=yield GI(ub(a));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=o,o}finally{this.componentLoaders.delete(i)}});return this.componentLoaders.set(i,r),r})}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=Oe(this,null,function*(){try{let a=yield FV(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=a.routes,i._loadedInjector=a.injector,i._loadedNgModuleFactory=a.factory,a}finally{this.childrenLoaders.delete(i)}});return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function FV(n,t,e,i){return Oe(this,null,function*(){let r=yield sI(Dt(e,()=>n.loadChildren())),a=yield GI(ub(r)),o;a instanceof Vm||Array.isArray(a)?o=a:o=yield t.compileModuleAsync(a),i&&i(n);let s,l,c=!1,d;return Array.isArray(o)?(l=o,c=!0):(s=o.create(e).injector,d=o,l=s.get(xc,[],{optional:!0,self:!0}).flat()),{routes:l.map(x_),injector:s,factory:d}})}function GI(n){return Oe(this,null,function*(){return n})}var k_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:()=>u(LV)})}return n})(),LV=(()=>{class n{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),D_=new g(""),E_=new g("");function WI(n,t,e,i){let r=n.get(E_),a=n.get(G);if(i){r.skipNextTransition=!1;return}if(!a.startViewTransition||r.skipNextTransition)return r.skipNextTransition=!1,new Promise(d=>setTimeout(d));let o,s=new Promise(d=>{o=d}),l=a.startViewTransition(()=>(o(),BV(n)));l.updateCallbackDone.catch(d=>{}),l.ready.catch(d=>{}),l.finished.catch(d=>{});let{onViewTransitionCreated:c}=r;return c&&Dt(n,()=>c({transition:l,from:t,to:e})),s}function BV(n){return new Promise(t=>{yt({read:()=>setTimeout(t)},{injector:n})})}var VV=()=>{},I_=new g(""),xh=(()=>{class n{currentNavigation=be(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=be(null);events=new S;transitionAbortWithErrorSubject=new S;configLoader=u(wh);environmentInjector=u(Ke);destroyRef=u(st);urlSerializer=u(us);rootContexts=u($a);location=u(Ri);inputBindingEnabled=u(yc,{optional:!0})!==null;titleStrategy=u($I);options=u(ps,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||BB;urlHandlingStrategy=u(k_);createViewTransition=u(D_,{optional:!0});navigationErrorHandler=u(I_,{optional:!0});routerResourcesFeature=u(C_,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>Y(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new c_(r)),i=r=>this.events.next(new d_(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.destroyed=!0,this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;Te(()=>{this.transitions?.next(te(v({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new Ct(null),this.transitions.pipe(Ie(i=>i!==null),ot(i=>{let r=!0,a=!1,o=new AbortController,s=()=>!a&&this.currentTransition?.id===i.id;return Y(i).pipe(ot(l=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",sn.SupersededByNewNavigation),Tt;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl=="string"?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:c?te(v({},c),{previousNavigation:null}):null,abort:()=>o.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),m=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&m!=="reload")return this.events.next(new vr(l.id,this.urlSerializer.serialize(l.rawUrl),"",pc.IgnoredSameUrlNavigation)),l.resolve(!1),Tt;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return Y(l).pipe(ot(p=>(this.events.next(new Wa(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?Tt:Promise.resolve(p))),NV(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,o.signal),At(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(h=>(h.finalUrl=p.urlAfterRedirects,h)),this.events.next(new gc)}),ot(p=>qe(i.routesRecognizeHandler.deferredHandle??Y(void 0)).pipe(se(()=>p))),At(()=>{let p=new bh(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:p,extractedUrl:h,source:f,restoredState:b,extras:w}=l,N=new Wa(p,this.urlSerializer.serialize(h),f,b);this.events.next(N);let k=SI(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=te(v({},l),{targetSnapshot:k,urlAfterRedirects:h,extras:te(v({},w),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(L=>(L.finalUrl=h,L)),Y(i)}else return this.events.next(new vr(l.id,this.urlSerializer.serialize(l.extractedUrl),"",pc.IgnoredByUrlHandlingStrategy)),l.resolve(!1),Tt}),se(l=>{let c=new a_(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(c),this.currentTransition=i=te(v({},l),{guards:GB(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),i}),nV(l=>this.events.next(l)),ot(l=>{if(i.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!="boolean")throw dc(this.urlSerializer,l.guardsResult);let c=new o_(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(c),!s())return Tt;if(!l.guardsResult)return this.cancelNavigationTransition(l,"",sn.GuardRejected),Tt;if(l.guards.canActivateChecks.length===0)return Y(l);let d=new s_(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(d),!s())return Tt;let m=!1;return Y(l).pipe(TV(this.paramsInheritanceStrategy),At({next:()=>{m=!0;let p=new l_(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)},complete:()=>{m||this.cancelNavigationTransition(l,"",sn.NoDataFromResolver)}}))}),ot(l=>{let{newlyCreatedRoutes:c,state:d}=jB(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=i=l=te(v({},l),{targetRouterState:d,newlyCreatedRoutes:c}),this.currentNavigation.update(m=>(m.targetRouterState=d,m)),Y(l)}),ot(l=>{let c=Y(l).pipe(uV(this.configLoader));if(!this.routerResourcesFeature)return c;let d=Y(l).pipe(this.routerResourcesFeature.setupAndRunResources(o.signal));return sa([c,d]).pipe(se(()=>l))}),UI(()=>this.afterPreactivation()),ot(()=>{let{currentSnapshot:l,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,l.root,c.root,i.hasUAVisualTransition);return d?qe(d).pipe(se(()=>i)):Y(i)}),vt(1),ot(l=>{r=!1,this.events.next(new cs);let c=i.beforeActivateHandler.deferredHandle;return c?qe(c.then(()=>l)):Y(l)}),At(l=>{new f_(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s()&&(qI(l.targetRouterState),a=!0,this.currentNavigation.update(c=>(c.abort=VV,c)),this.lastSuccessfulNavigation.set(Te(this.currentNavigation)),this.events.next(new Hi(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),De(OI(o.signal).pipe(Ie(()=>!a&&r),At(()=>{this.cancelNavigationTransition(i,o.signal.reason+"",sn.Aborted)}))),At({complete:()=>{a=!0}}),De(this.transitionAbortWithErrorSubject.pipe(At(l=>{throw l}))),ca(()=>{o.abort(),a||this.cancelNavigationTransition(i,"",sn.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),Gi(l=>{if(a=!0,aI(i),this.destroyed||this.environmentInjector.destroyed)return i.resolve(!1),Tt;if(l instanceof Gr&&(l=dc(this.urlSerializer,l)),AI(l))this.events.next(new gi(i.id,this.urlSerializer.serialize(i.extractedUrl),l.message,l.cancellationCode)),$B(l)?this.events.next(new ds(l.url,l.navigationBehaviorOptions)):i.resolve(!1);else{let c=new ls(i.id,this.urlSerializer.serialize(i.extractedUrl),l,i.targetSnapshot??void 0);try{let d=Dt(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof Gr){let{message:m,cancellationCode:p}=dc(this.urlSerializer,d);this.events.next(new gi(i.id,this.urlSerializer.serialize(i.extractedUrl),m,p)),this.events.next(new ds(d.redirectTo,d.navigationBehaviorOptions))}else throw this.events.next(c),l}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return Tt}))}))}cancelNavigationTransition(e,i,r){if(aI(e),!this.destroyed&&!this.environmentInjector.destroyed){let a=new gi(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(a)}e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=Te(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function zV(n){return n!==rs}function aI(n){for(let t of n.newlyCreatedRoutes??[])t._localInjector?.destroy(),t._localInjector=void 0;qI(n.targetRouterState)}function qI(n){if(!n)return;let t=e=>{e.value.pending?.set(!1),e.children.forEach(t)};t(n._root)}var KI=new g("");var jV=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:()=>u(HV)})}return n})(),y_=class{shouldDetach(t){return!1}store(t,e){}shouldAttach(t){return!1}retrieve(t){return null}shouldReuseRoute(t,e){return t.routeConfig===e.routeConfig}shouldDestroyInjector(t){return!0}},HV=(()=>{class n extends y_{static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),M_=(()=>{class n{urlSerializer=u(us);options=u(ps,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=u(Ri);urlHandlingStrategy=u(k_);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new bi;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let a=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,o=r??a;return o instanceof bi?this.urlSerializer.serialize(o):o}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=SI(null,u(Ke));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:()=>u(UV)})}return n})(),UV=(()=>{class n extends M_{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0},i.hasUAVisualTransition)})})}handleRouterEvent(e,i){e instanceof Wa?this.updateStateMemento():e instanceof vr?this.commitTransition(i):e instanceof bh?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof cs?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof gi?MI(e)?e.code===sn.Redirect&&this.routerState===i.targetRouterState&&this.resetInternalState(i):this.restoreHistory(i):e instanceof ls?this.restoreHistory(i,!0):e instanceof Hi&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:a}=i,{replaceUrl:o,state:s}=r;if(this.location.isCurrentPathEqualTo(e)||o){let l=this.browserPageId,c=v(v({},s),this.generateNgRouterState(a,l,i));this.location.replaceState(e,"",c)}else{let l=v(v({},s),this.generateNgRouterState(a,this.browserPageId+1,i));this.location.go(e,"",l)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,a=this.currentPageId-r;a!==0&&this.lastSuccessfulId!==-1?this.location.historyGo(a):this.getCurrentUrlTree()===e.finalUrl&&a===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?v({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):v({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function N_(n,t){n.events.pipe(Ie(e=>e instanceof Hi||e instanceof gi||e instanceof ls||e instanceof vr),se(e=>e instanceof Hi||e instanceof vr?0:(e instanceof gi?e.code===sn.Redirect||e.code===sn.SupersededByNewNavigation:!1)?2:1),Ie(e=>e!==2),vt(1)).subscribe(()=>{t()})}var qa=(()=>{class n{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=u(jm);stateManager=u(M_);options=u(ps,{optional:!0})||{};pendingTasks=u(ai);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=u(xh);urlSerializer=u(us);location=u(Ri);urlHandlingStrategy=u(k_);injector=u(Ke);_events=new S;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=u(jV);injectorCleanup=u(KI,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=u(xc,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!u(yc,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.subscribeToNavigationEvents(),this.eventsSubscription.add(this.navigationTransitions.setupNavigations(this).subscribe({error:()=>{}}))}eventsSubscription=new pe;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,a=Te(this.navigationTransitions.currentNavigation);if(r!==null&&a!==null){if(this.stateManager.handleRouterEvent(i,a),i instanceof gi&&i.code!==sn.Redirect&&i.code!==sn.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof Hi)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof ds){let o=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),l=v({scroll:r.extras.scroll,focusReset:r.extras.focusReset,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||zV(r.source)},o);this.scheduleNavigation(s,rs,null,l,r.hasUAVisualTransition,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}zB(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),rs,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,a,o)=>{this.navigateToSyncWithBrowser(e,r,i,a,o)})}navigateToSyncWithBrowser(e,i,r,a,o){let s=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(a=te(v({},a),{browserUrl:e})),r){let d=v({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(a.state=d)}let c=this.parseUrl(l);this.scheduleNavigation(c,i,s,a,o).catch(d=>{this.disposed||this.injector.get($n)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return Te(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(x_),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:a,fragment:o,queryParamsHandling:s,preserveFragment:l}=i,c=l?this.currentUrlTree.fragment:o,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=v(v({},this.currentUrlTree.queryParams),a);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=a||null}let m;try{let p=r?r.snapshot:this.routerState.snapshot.root;m=vI(p)}catch(p){(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),m=this.currentUrlTree.root}return _I(m,e,d,c??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=ss(e)?e:this.parseUrl(e),a=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(a,rs,null,i)}navigate(e,i={skipLocationChange:!1}){return $V(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(i){return this.console.warn(ni(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=v({},cI):i===!1?r=v({},dh):r=v(v({},dh),i),ss(e))return XE(this.currentUrlTree,e,r);let a=this.parseUrl(e);return XE(this.currentUrlTree,a,r)}scheduleNavigation(e,i,r,a,o,s){if(this.disposed)return Promise.resolve(!1);let l,c,d;s?(l=s.resolve,c=s.reject,d=s.promise):d=new Promise((p,h)=>{l=p,c=h});let m=this.pendingTasks.add();return N_(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(m))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:a,hasUAVisualTransition:o,resolve:l,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function $V(n){for(let t=0;t<n.length;t++)if(n[t]==null)throw new y(4008,!1)}var Sc=class{};var YI=(()=>{class n{router;injector;preloadingStrategy;loader;subscription;constructor(e,i,r,a){this.router=e,this.injector=i,this.preloadingStrategy=r,this.loader=a}setUpPreloading(){this.subscription=this.router.events.pipe(Ie(e=>e instanceof Hi),Er(()=>this.preload())).subscribe(()=>{})}preload(){return this.processRoutes(this.injector,this.router.config)}ngOnDestroy(){this.subscription?.unsubscribe()}processRoutes(e,i){let r=[];for(let a of i){a.providers&&!a._injector&&(a._injector=Ao(a.providers,e,""));let o=a._injector??e;a._loadedNgModuleFactory&&!a._loadedInjector&&(a._loadedInjector=a._loadedNgModuleFactory.create(o).injector);let s=a._loadedInjector??o;(a.loadChildren&&!a._loadedRoutes&&a.canLoad===void 0||a.loadComponent&&!a._loadedComponent)&&r.push(this.preloadConfig(o,a)),(a.children||a._loadedRoutes)&&r.push(this.processRoutes(s,a.children??a._loadedRoutes))}return qe(r).pipe(kr())}preloadConfig(e,i){return this.preloadingStrategy.preload(i,()=>{if(e.destroyed)return Y(null);let r;i.loadChildren&&i.canLoad===void 0?r=qe(this.loader.loadChildren(e,i)):r=Y(null);let a=r.pipe(Wt(o=>o===null?Y(void 0):(i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,this.processRoutes(o.injector??e,o.routes))));if(i.loadComponent&&!i._loadedComponent){let o=this.loader.loadComponent(e,i);return qe([a,o]).pipe(kr())}else return a})}static \u0275fac=function(i){return new(i||n)(F(qa),F(Ke),F(Sc),F(wh))};static \u0275prov=X({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),QI=new g(""),GV=(()=>{class n{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=rs;restoredId=0;store={};isHydrating=u(kg,{optional:!0})??!1;urlSerializer=u(us);zone=u(T);viewportScroller=u(Pb);transitions=u(xh);constructor(e){this.options=e,this.options.scrollPositionRestoration||="disabled",this.options.anchorScrolling||="disabled",this.isHydrating&&u(nn).whenStable().then(()=>{this.isHydrating=!1})}init(){this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.setHistoryScrollRestoration("manual"),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents()}createScrollEvents(){return this.transitions.events.subscribe(e=>{e instanceof Wa?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=e.navigationTrigger,this.restoredId=e.restoredState?e.restoredState.navigationId:0):e instanceof Hi?(this.lastId=e.id,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.urlAfterRedirects).fragment)):e instanceof vr&&e.code===pc.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.url).fragment))})}consumeScrollEvents(){return this.transitions.events.subscribe(e=>{if(!(e instanceof fc)||e.scrollBehavior==="manual")return;let i={behavior:"instant"};e.position?this.options.scrollPositionRestoration==="top"?this.viewportScroller.scrollToPosition([0,0],i):this.options.scrollPositionRestoration==="enabled"&&this.viewportScroller.scrollToPosition(e.position,i):e.anchor&&this.options.anchorScrolling==="enabled"?this.viewportScroller.scrollToAnchor(e.anchor):this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.scrollToPosition([0,0])})}scheduleScrollEvent(e,i){if(this.isHydrating)return;let r=Te(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(()=>Oe(this,null,function*(){yield new Promise(a=>{setTimeout(a),typeof requestAnimationFrame<"u"&&requestAnimationFrame(a)}),this.zone.run(()=>{this.transitions.events.next(new fc(e,this.lastSource==="popstate"?this.store[this.restoredId]:null,i,r))})}))}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe()}static \u0275fac=function(i){No()};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})();function WV(){return u(qa).routerState.root}function Cc(n,t){return{\u0275kind:n,\u0275providers:t}}function qV(){let n=u(z);return t=>{let e=n.get(nn);if(t!==e.components[0])return;let i=n.get(qa),r=n.get(ZI);n.get(A_)===1&&i.initialNavigation(),n.get(eM,null,{optional:!0})?.setUpPreloading(),n.get(QI,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var ZI=new g("",{factory:()=>new S}),A_=new g("",{factory:()=>1});function XI(){let n=[{provide:Im,useValue:!0},{provide:A_,useValue:0},zm(()=>{let t=u(Ke);return t.get(_b,Promise.resolve()).then(()=>{if(!t.destroyed)return new Promise(i=>{let r=t.get(qa),a=t.get(ZI);N_(r,()=>{i(!0)}),t.get(xh).afterPreactivation=()=>(i(!0),a.closed?Y(void 0):a),r.initialNavigation()})})})];return Cc(2,n)}function JI(){let n=[zm(()=>{u(qa).setUpLocationChangeListener()}),{provide:A_,useValue:2}];return Cc(3,n)}var eM=new g("");function tM(n){return Cc(0,[{provide:eM,useExisting:YI},{provide:Sc,useExisting:n}])}function nM(n={}){return Cc(8,[{provide:yc,useFactory:()=>new EI(n,u(C_,{optional:!0}))}])}function iM(n){Wn("NgRouterViewTransitions");let t=[{provide:D_,useValue:WI},{provide:E_,useValue:v({skipNextTransition:!!n?.skipInitialTransition},n)}];return Cc(9,t)}var rM=[Ri,{provide:us,useClass:$r},qa,$a,{provide:Ga,useFactory:WV},wh],Sh=(()=>{class n{constructor(){}static forRoot(e,i){return{ngModule:n,providers:[rM,[],{provide:xc,multi:!0,useValue:e},[],i?.errorHandler?{provide:I_,useValue:i.errorHandler}:[],{provide:ps,useValue:i||{}},i?.useHash?YV():QV(),KV(),i?.preloadingStrategy?tM(i.preloadingStrategy).\u0275providers:[],i?.initialNavigation?ZV(i):[],i?.bindToComponentInputs?nM(typeof i.bindToComponentInputs=="object"?i.bindToComponentInputs:{}).\u0275providers:[],i?.enableViewTransitions?iM().\u0275providers:[],XV()]}}static forChild(e){return{ngModule:n,providers:[{provide:xc,multi:!0,useValue:e}]}}static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();function KV(){return{provide:QI,useFactory:()=>{let n=u(Pb),t=u(ps);return t.scrollOffset&&n.setOffset(t.scrollOffset),new GV(t)}}}function YV(){return{provide:lr,useClass:kb}}function QV(){return{provide:lr,useClass:Xm}}function ZV(n){return[n.initialNavigation==="disabled"?JI().\u0275providers:[],n.initialNavigation==="enabledBlocking"?XI().\u0275providers:[]]}var T_=new g("");function XV(){return[{provide:T_,useFactory:qV},{provide:vl,multi:!0,useExisting:T_}]}var Wr=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Ku,re]})}return n})();var aM=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var R_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Wr,Wr,aM,re]})}return n})();var ez=Math.pow(2,31)-1,kc=class{_overlayRef;instance;containerInstance;_afterDismissed=new S;_afterOpened=new S;_onAction=new S;_durationTimeoutId;_dismissedByAction=!1;constructor(t,e){this._overlayRef=e,this.containerInstance=t,t._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(t){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(t,ez))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},oM=new g("MatSnackBarData"),fs=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},tz=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return n})(),nz=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return n})(),iz=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return n})(),sM=(()=>{class n{snackBarRef=u(kc);data=u(oM);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){function e(i,r){if(i&1){let a=xn();_(0,"div",1)(1,"button",2),ee("click",function(){Ot(a);let s=xe();return Pt(s.action())}),$(2),x()()}if(i&2){let a=xe();C(2),ut(" ",a.data.action," ")}}return R({type:n,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(r,a){r&1&&(_(0,"div",0),$(1),x(),le(2,e,3,1,"div",1)),r&2&&(C(),ut(" ",a.data.message,`
`),C(),ce(a.hasAction?2:-1))},dependencies:[pr,tz,nz,iz],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})})()}return n})(),O_="_mat-snack-bar-enter",P_="_mat-snack-bar-exit",rz=(()=>{class n extends gr{_ngZone=u(T);_elementRef=u(U);_changeDetectorRef=u(Ae);_platform=u(Be);_animationsDisabled=Ve();snackBarConfig=u(fs);_document=u(G);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=u(z);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new S;_onExit=new S;_onEnter=new S;_animationState="void";_live;_label;_role;_liveElementId=u($e).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(e){this._assertNotAttached();let i=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),i}attachTemplatePortal(e){this._assertNotAttached();let i=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),i}attachDomPortal=e=>{this._assertNotAttached();let i=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),i};onAnimationEnd(e){e===P_?this._completeExit():e===O_&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?yt(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(O_)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(O_)},200)))}exit(){return this._destroyed?Y(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?yt(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(P_)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(P_),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let e=this._elementRef.nativeElement,i=this.snackBarConfig.panelClass;i&&(Array.isArray(i)?i.forEach(o=>e.classList.add(o)):e.classList.add(i)),this._exposeToModals();let r=this._label.nativeElement,a="mdc-snackbar__label";r.classList.toggle(a,!r.querySelector(`.${a}`))}_exposeToModals(){let e=this._liveElementId,i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let a=i[r],o=a.getAttribute("aria-owns");this._trackedModals.add(a),o?o.indexOf(e)===-1&&a.setAttribute("aria-owns",o+" "+e):a.setAttribute("aria-owns",e)}}_clearFromModals(){this._trackedModals.forEach(e=>{let i=e.getAttribute("aria-owns");if(i){let r=i.replace(this._liveElementId,"").trim();r.length>0?e.setAttribute("aria-owns",r):e.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,i=e.querySelector("[aria-hidden]"),r=e.querySelector("[aria-live]");if(i&&r){let a=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&i.contains(document.activeElement)&&(a=document.activeElement),i.removeAttribute("aria-hidden"),r.appendChild(i),a?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["label"];function i(r,a){}return R({type:n,selectors:[["mat-snack-bar-container"]],viewQuery:function(a,o){if(a&1&&Fe(Hr,7)(e,7),a&2){let s;B(s=V())&&(o._portalOutlet=s.first),B(s=V())&&(o._label=s.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(a,o){a&1&&ee("animationend",function(l){return o.onAnimationEnd(l.animationName)})("animationcancel",function(l){return o.onAnimationEnd(l.animationName)}),a&2&&j("mat-snack-bar-container-enter",o._animationState==="visible")("mat-snack-bar-container-exit",o._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!o._animationsDisabled)},features:[Me],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(a,o){a&1&&(_(0,"div",1)(1,"div",2,0)(3,"div",3),Ut(4,i,0,0,"ng-template",4),x(),J(5,"div"),x()()),a&2&&(C(5),K("aria-live",o._live)("role",o._role)("id",o._liveElementId))},dependencies:[Hr],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--%NS%mat-snack-bar-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-snack-bar-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-snack-bar-container-color, var(--%NS%mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--%NS%mat-snack-bar-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  font-size: var(--%NS%mat-snack-bar-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-snack-bar-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  line-height: var(--%NS%mat-snack-bar-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--%NS%mat-snack-bar-button-color, var(--%NS%mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --%NS%mat-button-text-state-layer-color: currentColor;
  --%NS%mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})})()}return n})(),az=new g("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new fs}),oz=(()=>{class n{_live=u(Mu);_injector=u(z);_breakpointObserver=u(tv);_parentSnackBar=u(n,{optional:!0,skipSelf:!0});_defaultConfig=u(az);_animationsDisabled=Ve();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=sM;snackBarContainerComponent=rz;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e}openFromComponent(e,i){return this._attach(e,i)}openFromTemplate(e,i){return this._attach(e,i)}open(e,i="",r){let a=v(v({},this._defaultConfig),r);return a.data={message:e,action:i},a.announcementMessage===e&&(a.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,a)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(e,i){let r=i&&i.viewContainerRef&&i.viewContainerRef.injector,a=z.create({parent:r||this._injector,providers:[{provide:fs,useValue:i}]}),o=new Yn(this.snackBarContainerComponent,i.viewContainerRef,a),s=e.attach(o);return s.instance.snackBarConfig=i,s.instance}_attach(e,i){let r=v(v(v({},new fs),this._defaultConfig),i),a=this._createOverlay(r),o=this._attachSnackBarContainer(a,r),s=new kc(o,a);if(e instanceof _n){let l=new Bi(e,null,{$implicit:r.data,snackBarRef:s});s.instance=o.attachTemplatePortal(l)}else{let l=this._createInjector(r,s),c=new Yn(e,void 0,l),d=o.attachComponentPortal(c);s.instance=d.instance}return this._breakpointObserver.observe(bD.HandsetPortrait).pipe(De(a.detachments())).subscribe(l=>{a.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),r.announcementMessage&&o._onAnnounce.subscribe(()=>{this._live.announce(r.announcementMessage,r.politeness)}),this._animateSnackBar(s,r),this._openedSnackBarRef=s,this._openedSnackBarRef}_animateSnackBar(e,i){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),i.announcementMessage&&this._live.clear()}),i.duration&&i.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(i.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter()}_createOverlay(e){let i=new pi;i.direction=e.direction;let r=Ur(this._injector),a=e.direction==="rtl",o=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!a||e.horizontalPosition==="end"&&a,s=!o&&e.horizontalPosition!=="center";return o?r.left("0"):s?r.right("0"):r.centerHorizontally(),e.verticalPosition==="top"?r.top("0"):r.bottom("0"),i.positionStrategy=r,i.disableAnimations=this._animationsDisabled,fi(this._injector,i)}_createInjector(e,i){let r=e&&e.viewContainerRef&&e.viewContainerRef.injector;return z.create({parent:r||this._injector,providers:[{provide:kc,useValue:i},{provide:oM,useValue:e.data}]})}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var F_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[oz],imports:[Ln,sM,re]})}return n})();var L_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var Ch=(()=>{class n{_animationsDisabled=Ve();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&j("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return n})();var V_=new g("MAT_OPTION_PARENT_COMPONENT"),z_=new g("MatOptgroup");var B_=class{source;isUserInput;constructor(t,e=!1){this.source=t,this.isUserInput=e}},gs=(()=>{class n{_element=u(U);_changeDetectorRef=u(Ae);_parent=u(V_,{optional:!0});group=u(z_,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=u($e).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=be(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Q;_text;_stateChanges=new S;constructor(){let e=u(Xe);e.load(hn),e.load(mr),this._signalDisableRipple=!!this._parent&&Gn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,i){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!on(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new B_(this,e))}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["text"],i=[[["mat-icon"]],"*"],r=["mat-icon","*"];function a(l,c){if(l&1&&J(0,"mat-pseudo-checkbox",1),l&2){let d=xe();he("disabled",d.disabled)("state",d.selected?"checked":"unchecked")}}function o(l,c){if(l&1&&J(0,"mat-pseudo-checkbox",3),l&2){let d=xe();he("disabled",d.disabled)}}function s(l,c){if(l&1&&(_(0,"span",4),$(1),x()),l&2){let d=xe();C(),ut("(",d.group.label,")")}}return R({type:n,selectors:[["mat-option"]],viewQuery:function(c,d){if(c&1&&Fe(e,7),c&2){let m;B(m=V())&&(d._text=m.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(c,d){c&1&&ee("click",function(){return d._selectViaInteraction()})("keydown",function(p){return d._handleKeydown(p)}),c&2&&(Xt("id",d.id),K("aria-selected",d.selected)("aria-disabled",d.disabled.toString()),j("mdc-list-item--selected",d.selected)("mat-mdc-option-multiple",d.multiple)("mat-mdc-option-active",d.active)("mdc-list-item--disabled",d.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",H]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:r,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(c,d){c&1&&(Se(i),le(0,a,1,2,"mat-pseudo-checkbox",1),W(1),_(2,"span",2,0),W(4,1),x(),le(5,o,1,1,"mat-pseudo-checkbox",3),le(6,s,2,1,"span",4),J(7,"div",5)),c&2&&(ce(d.multiple?0:-1),C(5),ce(!d.multiple&&d.selected&&!d.hideSingleSelectionIndicator?5:-1),C(),ce(d.group&&d.group._inert?6:-1),C(),he("matRippleTrigger",d._getHostElement())("matRippleDisabled",d.disabled||d.disableRipple))},dependencies:[Ch,zr],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function lM(n,t,e){if(e.length){let i=t.toArray(),r=e.toArray(),a=0;for(let o=0;o<n+1;o++)i[o].group&&i[o].group===r[a]&&a++;return a}return 0}function cM(n,t,e,i){return n<e?n:n+t>e+i?Math.max(0,n-i+t):e}var bs=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[gs,re]})}return n})();var j_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Ln,bs,Fn,bs,re]})}return n})();function $_(n){let t=n.cloneNode(!0),e=t.querySelectorAll("[id]"),i=n.nodeName.toLowerCase();t.removeAttribute("id");for(let r=0;r<e.length;r++)e[r].removeAttribute("id");return i==="canvas"?uM(n,t):(i==="input"||i==="select"||i==="textarea")&&mM(n,t),dM("canvas",n,t,uM),dM("input, textarea, select",n,t,mM),t}function dM(n,t,e,i){let r=t.querySelectorAll(n);if(r.length){let a=e.querySelectorAll(n);for(let o=0;o<r.length;o++)i(r[o],a[o])}}var sz=0;function mM(n,t){t.type!=="file"&&(t.value=n.value),t.type==="radio"&&t.name&&(t.name=`mat-clone-${t.name}-${sz++}`)}function uM(n,t){let e=t.getContext("2d");if(e)try{e.drawImage(n,0,0)}catch(i){}}function Q_(n){let t=n.getBoundingClientRect();return{top:t.top,right:t.right,bottom:t.bottom,left:t.left,width:t.width,height:t.height,x:t.x,y:t.y}}function G_(n,t,e){let{top:i,bottom:r,left:a,right:o}=n;return e>=i&&e<=r&&t>=a&&t<=o}function lz(n,t){let e=t.left<n.left,i=t.left+t.width>n.right,r=t.top<n.top,a=t.top+t.height>n.bottom;return e||i||r||a}function Ic(n,t,e){n.top+=t,n.bottom=n.top+n.height,n.left+=e,n.right=n.left+n.width}function hM(n,t,e,i){let{top:r,right:a,bottom:o,left:s,width:l,height:c}=n,d=l*t,m=c*t;return i>r-m&&i<o+m&&e>s-d&&e<a+d}var kh=class{_document;positions=new Map;constructor(t){this._document=t}clear(){this.positions.clear()}cache(t){this.clear(),this.positions.set(this._document,{scrollPosition:this.getViewportScrollPosition()}),t.forEach(e=>{this.positions.set(e,{scrollPosition:{top:e.scrollTop,left:e.scrollLeft},clientRect:Q_(e)})})}handleScroll(t){let e=gt(t),i=this.positions.get(e);if(!i)return null;let r=i.scrollPosition,a,o;if(e===this._document){let c=this.getViewportScrollPosition();a=c.top,o=c.left}else a=e.scrollTop,o=e.scrollLeft;let s=r.top-a,l=r.left-o;return this.positions.forEach((c,d)=>{c.clientRect&&e!==d&&e.contains(d)&&Ic(c.clientRect,s,l)}),r.top=a,r.left=o,{top:s,left:l}}getViewportScrollPosition(){return{top:window.scrollY,left:window.scrollX}}};function CM(n,t){let e=n.rootNodes;if(e.length===1&&e[0].nodeType===t.ELEMENT_NODE)return e[0];let i=t.createElement("div");return e.forEach(r=>i.appendChild(r)),i}function Z_(n,t,e){for(let i in t)if(Object.hasOwn(t,i)){let r=t[i];r?n.setProperty(i,r,e?.has(i)?"important":""):n.removeProperty(i)}return n}function vs(n,t){let e=t?"":"none";Z_(n.style,{"touch-action":t?"":"none","-webkit-user-drag":t?"":"none","-webkit-tap-highlight-color":t?"":"transparent","user-select":e,"-ms-user-select":e,"-webkit-user-select":e,"-moz-user-select":e})}function pM(n,t,e){Z_(n.style,{position:t?"":"fixed",top:t?"":"0",opacity:t?"":"0",left:t?"":"-999em"},e)}function Dh(n,t){return t&&t!="none"?n+" "+t:n}function fM(n,t){n.style.width=`${t.width}px`,n.style.height=`${t.height}px`,n.style.transform=Mc(t.left,t.top)}function Mc(n,t){return`translate3d(${Math.round(n)}px, ${Math.round(t)}px, 0)`}var Dc={capture:!0},H_={passive:!1,capture:!0},cz=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275cmp=R({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-drag-resets-container",""],decls:0,vars:0,template:function(i,r){},styles:[`@layer cdk-resets {
  .cdk-drag-preview {
    background: none;
    border: none;
    padding: 0;
    color: inherit;
    overflow: visible;
    inset: auto;
  }
}
.cdk-drag-placeholder *,
.cdk-drag-preview * {
  pointer-events: none !important;
}
`],encapsulation:2})}return n})(),kM=(()=>{class n{_ngZone=u(T);_document=u(G);_styleLoader=u(Xe);_renderer=u(ct).createRenderer(null,null);_cleanupDocumentTouchmove;_scroll=new S;_dropInstances=new Set;_dragInstances=new Set;_activeDragInstances=be([]);_globalListeners;_draggingPredicate=e=>e.isDragging();_domNodesToDirectives=null;pointerMove=new S;pointerUp=new S;registerDropContainer(e){this._dropInstances.has(e)||this._dropInstances.add(e)}registerDragItem(e){this._dragInstances.add(e),this._dragInstances.size===1&&this._ngZone.runOutsideAngular(()=>{this._cleanupDocumentTouchmove?.(),this._cleanupDocumentTouchmove=this._renderer.listen(this._document,"touchmove",this._persistentTouchmoveListener,H_)})}removeDropContainer(e){this._dropInstances.delete(e)}removeDragItem(e){this._dragInstances.delete(e),this.stopDragging(e),this._dragInstances.size===0&&this._cleanupDocumentTouchmove?.()}startDragging(e,i){if(!(this._activeDragInstances().indexOf(e)>-1)&&(this._styleLoader.load(cz),this._activeDragInstances.update(r=>[...r,e]),this._activeDragInstances().length===1)){let r=i.type.startsWith("touch"),a=s=>this.pointerUp.next(s),o=[["scroll",s=>this._scroll.next(s),Dc],["selectstart",this._preventDefaultWhileDragging,H_]];r?o.push(["touchend",a,Dc],["touchcancel",a,Dc]):o.push(["mouseup",a,Dc]),r||o.push(["mousemove",s=>this.pointerMove.next(s),H_]),this._ngZone.runOutsideAngular(()=>{this._globalListeners=o.map(([s,l,c])=>this._renderer.listen(this._document,s,l,c))})}}stopDragging(e){this._activeDragInstances.update(i=>{let r=i.indexOf(e);return r>-1?(i.splice(r,1),[...i]):i}),this._activeDragInstances().length===0&&this._clearGlobalListeners()}isDragging(e){return this._activeDragInstances().indexOf(e)>-1}scrolled(e){let i=[this._scroll];return e&&e!==this._document&&i.push(new ie(r=>this._ngZone.runOutsideAngular(()=>{let a=this._renderer.listen(e,"scroll",o=>{this._activeDragInstances().length&&r.next(o)},Dc);return()=>{a()}}))),en(...i)}registerDirectiveNode(e,i){this._domNodesToDirectives??=new WeakMap,this._domNodesToDirectives.set(e,i)}removeDirectiveNode(e){this._domNodesToDirectives?.delete(e)}getDragDirectiveForNode(e){return this._domNodesToDirectives?.get(e)||null}ngOnDestroy(){this._dragInstances.forEach(e=>this.removeDragItem(e)),this._dropInstances.forEach(e=>this.removeDropContainer(e)),this._domNodesToDirectives=null,this._clearGlobalListeners(),this.pointerMove.complete(),this.pointerUp.complete()}_preventDefaultWhileDragging=e=>{this._activeDragInstances().length>0&&e.preventDefault()};_persistentTouchmoveListener=e=>{this._activeDragInstances().length>0&&(this._activeDragInstances().some(this._draggingPredicate)&&e.preventDefault(),this.pointerMove.next(e))};_clearGlobalListeners(){this._globalListeners?.forEach(e=>e()),this._globalListeners=void 0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function gM(n){let t=n.toLowerCase().indexOf("ms")>-1?1:1e3;return parseFloat(n)*t}function dz(n){let t=getComputedStyle(n),e=U_(t,"transition-property"),i=e.find(s=>s==="transform"||s==="all");if(!i)return 0;let r=e.indexOf(i),a=U_(t,"transition-duration"),o=U_(t,"transition-delay");return gM(a[r])+gM(o[r])}function U_(n,t){return n.getPropertyValue(t).split(",").map(i=>i.trim())}var mz=new Set(["position"]),W_=class{_document;_rootElement;_direction;_initialDomRect;_previewTemplate;_previewClass;_pickupPositionOnPage;_initialTransform;_zIndex;_renderer;_previewEmbeddedView=null;_preview;get element(){return this._preview}constructor(t,e,i,r,a,o,s,l,c,d){this._document=t,this._rootElement=e,this._direction=i,this._initialDomRect=r,this._previewTemplate=a,this._previewClass=o,this._pickupPositionOnPage=s,this._initialTransform=l,this._zIndex=c,this._renderer=d}attach(t){this._preview=this._createPreview(),t.appendChild(this._preview),bM(this._preview)&&this._preview.showPopover()}destroy(){this._preview.remove(),this._previewEmbeddedView?.destroy(),this._preview=this._previewEmbeddedView=null}setTransform(t){this._preview.style.transform=t}getBoundingClientRect(){return this._preview.getBoundingClientRect()}addClass(t){this._preview.classList.add(t)}getTransitionDuration(){return dz(this._preview)}addEventListener(t,e){return this._renderer.listen(this._preview,t,e)}_createPreview(){let t=this._previewTemplate,e=this._previewClass,i=t?t.template:null,r;if(i&&t){let a=t.matchSize?this._initialDomRect:null,o=t.viewContainer.createEmbeddedView(i,t.context);o.detectChanges(),r=CM(o,this._document),this._previewEmbeddedView=o,t.matchSize?fM(r,a):r.style.transform=Mc(this._pickupPositionOnPage.x,this._pickupPositionOnPage.y)}else r=$_(this._rootElement),fM(r,this._initialDomRect),this._initialTransform&&(r.style.transform=this._initialTransform);return Z_(r.style,{"pointer-events":"none",margin:bM(r)?"0 auto 0 0":"0",position:"fixed",top:"0",left:"0","z-index":this._zIndex+""},mz),vs(r,!1),r.classList.add("cdk-drag-preview"),r.setAttribute("popover","manual"),r.setAttribute("dir",this._direction),e&&(Array.isArray(e)?e.forEach(a=>r.classList.add(a)):r.classList.add(e)),r}};function bM(n){return"showPopover"in n}var uz={passive:!0},vM={passive:!1},hz={passive:!1,capture:!0},pz=800,_M="cdk-drag-placeholder",yM=new Set(["position"]);function fz(n,t,e={dragStartThreshold:5,pointerDirectionChangeThreshold:5}){let i=n.get(Ye,null,{optional:!0})||n.get(ct).createRenderer(null,null);return new q_(t,e,n.get(G),n.get(T),n.get(pn),n.get(kM),i)}var q_=class{_config;_document;_ngZone;_viewportRuler;_dragDropRegistry;_renderer;_rootElementCleanups;_cleanupShadowRootSelectStart;_preview=null;_previewContainer;_placeholderRef=null;_placeholder;_pickupPositionInElement;_pickupPositionOnPage;_marker;_anchor=null;_passiveTransform={x:0,y:0};_activeTransform={x:0,y:0};_initialTransform;_hasStartedDragging=be(!1);_hasMoved=!1;_initialContainer;_initialIndex;_parentPositions;_moveEvents=new S;_pointerDirectionDelta;_pointerPositionAtLastDirectionChange;_lastKnownPointerPosition;_rootElement;_ownerSVGElement=null;_rootElementTapHighlight;_pointerMoveSubscription=pe.EMPTY;_pointerUpSubscription=pe.EMPTY;_scrollSubscription=pe.EMPTY;_resizeSubscription=pe.EMPTY;_lastTouchEventTime;_dragStartTime;_boundaryElement=null;_nativeInteractionsEnabled=!0;_initialDomRect;_previewRect;_boundaryRect;_previewTemplate;_placeholderTemplate;_handles=[];_disabledHandles=new Set;_dropContainer;_direction="ltr";_parentDragRef=null;_cachedShadowRoot;lockAxis=null;dragStartDelay=0;previewClass;scale=1;get disabled(){return this._disabled||!!(this._dropContainer&&this._dropContainer.disabled)}set disabled(t){t!==this._disabled&&(this._disabled=t,this._toggleNativeDragInteractions(),this._handles.forEach(e=>vs(e,t)))}_disabled=!1;beforeStarted=new S;started=new S;released=new S;ended=new S;entered=new S;exited=new S;dropped=new S;moved=this._moveEvents;data;constrainPosition;constructor(t,e,i,r,a,o,s){this._config=e,this._document=i,this._ngZone=r,this._viewportRuler=a,this._dragDropRegistry=o,this._renderer=s,this.withRootElement(t).withParent(e.parentDragRef||null),this._parentPositions=new kh(i),o.registerDragItem(this)}getPlaceholderElement(){return this._placeholder}getRootElement(){return this._rootElement}getVisibleElement(){return this.isDragging()?this.getPlaceholderElement():this.getRootElement()}withHandles(t){this._handles=t.map(i=>Nt(i)),this._handles.forEach(i=>vs(i,this.disabled)),this._toggleNativeDragInteractions();let e=new Set;return this._disabledHandles.forEach(i=>{this._handles.indexOf(i)>-1&&e.add(i)}),this._disabledHandles=e,this}withPreviewTemplate(t){return this._previewTemplate=t,this}withPlaceholderTemplate(t){return this._placeholderTemplate=t,this}withRootElement(t){let e=Nt(t);if(e!==this._rootElement){this._removeRootElementListeners();let i=this._renderer;this._rootElementCleanups=this._ngZone.runOutsideAngular(()=>[i.listen(e,"mousedown",this._pointerDown,vM),i.listen(e,"touchstart",this._pointerDown,uz),i.listen(e,"dragstart",this._nativeDragStart,vM)]),this._initialTransform=void 0,this._rootElement=e}return typeof SVGElement<"u"&&this._rootElement instanceof SVGElement&&(this._ownerSVGElement=this._rootElement.ownerSVGElement),this}withBoundaryElement(t){return this._boundaryElement=t?Nt(t):null,this._resizeSubscription.unsubscribe(),t&&(this._resizeSubscription=this._viewportRuler.change(10).subscribe(()=>this._containInsideBoundaryOnResize())),this}withParent(t){return this._parentDragRef=t,this}dispose(){this._removeRootElementListeners(),this.isDragging()&&this._rootElement?.remove(),this._marker?.remove(),this._destroyPreview(),this._destroyPlaceholder(),this._dragDropRegistry.removeDragItem(this),this._removeListeners(),this.beforeStarted.complete(),this.started.complete(),this.released.complete(),this.ended.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this._moveEvents.complete(),this._handles=[],this._disabledHandles.clear(),this._dropContainer=void 0,this._resizeSubscription.unsubscribe(),this._parentPositions.clear(),this._boundaryElement=this._rootElement=this._ownerSVGElement=this._placeholderTemplate=this._previewTemplate=this._marker=this._parentDragRef=null}isDragging(){return this._hasStartedDragging()&&this._dragDropRegistry.isDragging(this)}reset(){this._rootElement.style.transform=this._initialTransform||"",this._activeTransform={x:0,y:0},this._passiveTransform={x:0,y:0}}resetToBoundary(){if(this._boundaryElement&&this._rootElement&&lz(this._boundaryElement.getBoundingClientRect(),this._rootElement.getBoundingClientRect())){let t=this._boundaryElement.getBoundingClientRect(),e=this._rootElement.getBoundingClientRect(),i=0,r=0;e.left<t.left?i=t.left-e.left:e.right>t.right&&(i=t.right-e.right),e.top<t.top?r=t.top-e.top:e.bottom>t.bottom&&(r=t.bottom-e.bottom);let a=this._activeTransform.x,o=this._activeTransform.y,s=a+i,l=o+r;this._rootElement.style.transform=Mc(s,l),this._activeTransform={x:s,y:l},this._passiveTransform={x:s,y:l}}}disableHandle(t){!this._disabledHandles.has(t)&&this._handles.indexOf(t)>-1&&(this._disabledHandles.add(t),vs(t,!0))}enableHandle(t){this._disabledHandles.has(t)&&(this._disabledHandles.delete(t),vs(t,this.disabled))}withDirection(t){return this._direction=t,this}_withDropContainer(t){this._dropContainer=t}getFreeDragPosition(){let t=this.isDragging()?this._activeTransform:this._passiveTransform;return{x:t.x,y:t.y}}setFreeDragPosition(t){return this._activeTransform={x:0,y:0},this._passiveTransform.x=t.x,this._passiveTransform.y=t.y,this._dropContainer||this._applyRootElementTransform(t.x,t.y),this}withPreviewContainer(t){return this._previewContainer=t,this}_sortFromLastPointerPosition(){let t=this._lastKnownPointerPosition;t&&this._dropContainer&&this._updateActiveDropContainer(this._getConstrainedPointerPosition(t),t)}_removeListeners(){this._pointerMoveSubscription.unsubscribe(),this._pointerUpSubscription.unsubscribe(),this._scrollSubscription.unsubscribe(),this._cleanupShadowRootSelectStart?.(),this._cleanupShadowRootSelectStart=void 0}_destroyPreview(){this._preview?.destroy(),this._preview=null}_destroyPlaceholder(){this._anchor?.remove(),this._placeholder?.remove(),this._placeholderRef?.destroy(),this._placeholder=this._anchor=this._placeholderRef=null}_pointerDown=t=>{if(this.beforeStarted.next(),this._handles.length){let e=this._getTargetHandle(t);e&&!this._disabledHandles.has(e)&&!this.disabled&&this._initializeDragSequence(e,t)}else this.disabled||this._initializeDragSequence(this._rootElement,t)};_pointerMove=t=>{let e=this._getPointerPositionOnPage(t);if(!this._hasStartedDragging()){let r=Math.abs(e.x-this._pickupPositionOnPage.x),a=Math.abs(e.y-this._pickupPositionOnPage.y);if(r+a>=this._config.dragStartThreshold){let s=Date.now()>=this._dragStartTime+this._getDragStartDelay(t),l=this._dropContainer;if(!s){this._endDragSequence(t);return}(!l||!l.isDragging()&&!l.isReceiving())&&(t.cancelable&&t.preventDefault(),this._hasStartedDragging.set(!0),this._ngZone.run(()=>this._startDragSequence(t)))}return}t.cancelable&&t.preventDefault();let i=this._getConstrainedPointerPosition(e);if(this._hasMoved=!0,this._lastKnownPointerPosition=e,this._updatePointerDirectionDelta(i),this._dropContainer)this._updateActiveDropContainer(i,e);else{let r=this.constrainPosition?this._initialDomRect:this._pickupPositionOnPage,a=this._activeTransform;a.x=i.x-r.x+this._passiveTransform.x,a.y=i.y-r.y+this._passiveTransform.y,this._applyRootElementTransform(a.x,a.y)}this._moveEvents.observers.length&&this._ngZone.run(()=>{this._moveEvents.next({source:this,pointerPosition:i,event:t,distance:this._getDragDistance(i),delta:this._pointerDirectionDelta})})};_pointerUp=t=>{this._endDragSequence(t)};_endDragSequence(t){if(this._dragDropRegistry.isDragging(this)&&(this._removeListeners(),this._dragDropRegistry.stopDragging(this),this._toggleNativeDragInteractions(),this._handles&&(this._rootElement.style.webkitTapHighlightColor=this._rootElementTapHighlight),!!this._hasStartedDragging()))if(this.released.next({source:this,event:t}),this._dropContainer)this._dropContainer._stopScrolling(),this._animatePreviewToPlaceholder().then(()=>{this._cleanupDragArtifacts(t),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)});else{this._passiveTransform.x=this._activeTransform.x;let e=this._getPointerPositionOnPage(t);this._passiveTransform.y=this._activeTransform.y,this._ngZone.run(()=>{this.ended.next({source:this,distance:this._getDragDistance(e),dropPoint:e,event:t})}),this._cleanupCachedDimensions(),this._dragDropRegistry.stopDragging(this)}}_startDragSequence(t){Ec(t)&&(this._lastTouchEventTime=Date.now()),this._toggleNativeDragInteractions();let e=this._getShadowRoot(),i=this._dropContainer;if(e&&this._ngZone.runOutsideAngular(()=>{this._cleanupShadowRootSelectStart=this._renderer.listen(e,"selectstart",gz,hz)}),i){let r=this._rootElement,a=r.parentNode,o=this._placeholder=this._createPlaceholderElement(),s=this._marker=this._marker||this._document.createComment("");a.insertBefore(s,r),this._initialTransform=r.style.transform||"",this._preview=new W_(this._document,this._rootElement,this._direction,this._initialDomRect,this._previewTemplate||null,this.previewClass||null,this._pickupPositionOnPage,this._initialTransform,this._config.zIndex||1e3,this._renderer),this._preview.attach(this._getPreviewInsertionPoint(a,e)),pM(r,!1,yM),this._document.body.appendChild(a.replaceChild(o,r)),this.started.next({source:this,event:t}),i.start(),this._initialContainer=i,this._initialIndex=i.getItemIndex(this)}else this.started.next({source:this,event:t}),this._initialContainer=this._initialIndex=void 0;this._parentPositions.cache(i?i.getScrollableParents():[])}_initializeDragSequence(t,e){this._parentDragRef&&e.stopPropagation();let i=this.isDragging(),r=Ec(e),a=!r&&e.button!==0,o=this._rootElement,s=gt(e),l=!r&&this._lastTouchEventTime&&this._lastTouchEventTime+pz>Date.now(),c=r?Aa(e):Ta(e);if(s&&s.draggable&&e.type==="mousedown"&&e.preventDefault(),i||a||l||c)return;if(this._handles.length){let p=o.style;this._rootElementTapHighlight=p.webkitTapHighlightColor||"",p.webkitTapHighlightColor="transparent"}this._hasMoved=!1,this._hasStartedDragging.set(this._hasMoved),this._removeListeners(),this._initialDomRect=this._rootElement.getBoundingClientRect(),this._pointerMoveSubscription=this._dragDropRegistry.pointerMove.subscribe(this._pointerMove),this._pointerUpSubscription=this._dragDropRegistry.pointerUp.subscribe(this._pointerUp),this._scrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(p=>this._updateOnScroll(p)),this._boundaryElement&&(this._boundaryRect=Q_(this._boundaryElement));let d=this._previewTemplate;this._pickupPositionInElement=d&&d.template&&!d.matchSize?{x:0,y:0}:this._getPointerPositionInElement(this._initialDomRect,t,e);let m=this._pickupPositionOnPage=this._lastKnownPointerPosition=this._getPointerPositionOnPage(e);this._pointerDirectionDelta={x:0,y:0},this._pointerPositionAtLastDirectionChange={x:m.x,y:m.y},this._dragStartTime=Date.now(),this._dragDropRegistry.startDragging(this,e)}_cleanupDragArtifacts(t){pM(this._rootElement,!0,yM),this._marker.parentNode.replaceChild(this._rootElement,this._marker),this._destroyPreview(),this._destroyPlaceholder(),this._initialDomRect=this._boundaryRect=this._previewRect=this._initialTransform=void 0,this._ngZone.run(()=>{let e=this._dropContainer,i=e.getItemIndex(this),r=this._getPointerPositionOnPage(t),a=this._getDragDistance(r),o=e._isOverContainer(r.x,r.y);this.ended.next({source:this,distance:a,dropPoint:r,event:t}),this.dropped.next({item:this,currentIndex:i,previousIndex:this._initialIndex,container:e,previousContainer:this._initialContainer,isPointerOverContainer:o,distance:a,dropPoint:r,event:t}),e.drop(this,i,this._initialIndex,this._initialContainer,o,a,r,t),this._dropContainer=this._initialContainer})}_updateActiveDropContainer({x:t,y:e},{x:i,y:r}){let a=this._initialContainer._getSiblingContainerFromPosition(this,t,e);!a&&this._dropContainer!==this._initialContainer&&this._initialContainer._isOverContainer(t,e)&&(a=this._initialContainer),a&&a!==this._dropContainer&&this._ngZone.run(()=>{let o=this._dropContainer.getItemIndex(this),s=this._dropContainer.getItemAtIndex(o+1)?.getVisibleElement()||null;this.exited.next({item:this,container:this._dropContainer}),this._dropContainer.exit(this),this._conditionallyInsertAnchor(a,this._dropContainer,s),this._dropContainer=a,this._dropContainer.enter(this,t,e,a===this._initialContainer&&a.sortingDisabled?this._initialIndex:void 0),this.entered.next({item:this,container:a,currentIndex:a.getItemIndex(this)})}),this.isDragging()&&(this._dropContainer._startScrollingIfNecessary(i,r),this._dropContainer._sortItem(this,t,e,this._pointerDirectionDelta),this.constrainPosition?this._applyPreviewTransform(t,e):this._applyPreviewTransform(t-this._pickupPositionInElement.x,e-this._pickupPositionInElement.y))}_animatePreviewToPlaceholder(){if(!this._hasMoved)return Promise.resolve();let t=this._placeholder.getBoundingClientRect();this._preview.addClass("cdk-drag-animating"),this._applyPreviewTransform(t.left,t.top);let e=this._preview.getTransitionDuration();return e===0?Promise.resolve():this._ngZone.runOutsideAngular(()=>new Promise(i=>{let r=s=>{(!s||this._preview&&gt(s)===this._preview.element&&s.propertyName==="transform")&&(o(),i(),clearTimeout(a))},a=setTimeout(r,e*1.5),o=this._preview.addEventListener("transitionend",r)}))}_createPlaceholderElement(){let t=this._placeholderTemplate,e=t?t.template:null,i;return e?(this._placeholderRef=t.viewContainer.createEmbeddedView(e,t.context),this._placeholderRef.detectChanges(),i=CM(this._placeholderRef,this._document)):i=$_(this._rootElement),i.style.pointerEvents="none",i.classList.add(_M),i}_getPointerPositionInElement(t,e,i){let r=e===this._rootElement?null:e,a=r?r.getBoundingClientRect():t,o=Ec(i)?i.targetTouches[0]:i,s=this._getViewportScrollPosition(),l=o.pageX-a.left-s.left,c=o.pageY-a.top-s.top;return{x:a.left-t.left+l,y:a.top-t.top+c}}_getPointerPositionOnPage(t){let e=this._getViewportScrollPosition(),i=Ec(t)?t.targetTouches[0]||t.changedTouches[0]||{pageX:0,pageY:0}:t,r=i.pageX-e.left,a=i.pageY-e.top;if(this._ownerSVGElement){let o=this._ownerSVGElement.getScreenCTM();if(o){let s=this._ownerSVGElement.createSVGPoint();return s.x=r,s.y=a,s.matrixTransform(o.inverse())}}return{x:r,y:a}}_getConstrainedPointerPosition(t){let e=this._dropContainer?this._dropContainer.lockAxis:null,{x:i,y:r}=this.constrainPosition?this.constrainPosition(t,this,this._initialDomRect,this._pickupPositionInElement):t;if(this.lockAxis==="x"||e==="x"?r=this._pickupPositionOnPage.y-(this.constrainPosition?this._pickupPositionInElement.y:0):(this.lockAxis==="y"||e==="y")&&(i=this._pickupPositionOnPage.x-(this.constrainPosition?this._pickupPositionInElement.x:0)),this._boundaryRect){let{x:a,y:o}=this.constrainPosition?{x:0,y:0}:this._pickupPositionInElement,s=this._boundaryRect,{width:l,height:c}=this._getPreviewRect(),d=s.top+o,m=s.bottom-(c-o),p=s.left+a,h=s.right-(l-a);i=wM(i,p,h),r=wM(r,d,m)}return{x:i,y:r}}_updatePointerDirectionDelta(t){let{x:e,y:i}=t,r=this._pointerDirectionDelta,a=this._pointerPositionAtLastDirectionChange,o=Math.abs(e-a.x),s=Math.abs(i-a.y);return o>this._config.pointerDirectionChangeThreshold&&(r.x=e>a.x?1:-1,a.x=e),s>this._config.pointerDirectionChangeThreshold&&(r.y=i>a.y?1:-1,a.y=i),r}_toggleNativeDragInteractions(){if(!this._rootElement||!this._handles)return;let t=this._handles.length>0||!this.isDragging();t!==this._nativeInteractionsEnabled&&(this._nativeInteractionsEnabled=t,vs(this._rootElement,t))}_removeRootElementListeners(){this._rootElementCleanups?.forEach(t=>t()),this._rootElementCleanups=void 0}_applyRootElementTransform(t,e){let i=1/this.scale,r=Mc(t*i,e*i),a=this._rootElement.style;this._initialTransform==null&&(this._initialTransform=a.transform&&a.transform!="none"?a.transform:""),a.transform=Dh(r,this._initialTransform)}_applyPreviewTransform(t,e){let i=this._previewTemplate?.template?void 0:this._initialTransform,r=Mc(t,e);this._preview.setTransform(Dh(r,i))}_getDragDistance(t){let e=this._pickupPositionOnPage;return e?{x:t.x-e.x,y:t.y-e.y}:{x:0,y:0}}_cleanupCachedDimensions(){this._boundaryRect=this._previewRect=void 0,this._parentPositions.clear()}_containInsideBoundaryOnResize(){let{x:t,y:e}=this._passiveTransform;if(t===0&&e===0||this.isDragging()||!this._boundaryElement)return;let i=this._rootElement.getBoundingClientRect(),r=this._boundaryElement.getBoundingClientRect();if(r.width===0&&r.height===0||i.width===0&&i.height===0)return;let a=r.left-i.left,o=i.right-r.right,s=r.top-i.top,l=i.bottom-r.bottom;r.width>i.width?(a>0&&(t+=a),o>0&&(t-=o)):t=0,r.height>i.height?(s>0&&(e+=s),l>0&&(e-=l)):e=0,(t!==this._passiveTransform.x||e!==this._passiveTransform.y)&&this.setFreeDragPosition({y:e,x:t})}_getDragStartDelay(t){let e=this.dragStartDelay;return typeof e=="number"?e:Ec(t)?e.touch:e?e.mouse:0}_updateOnScroll(t){let e=this._parentPositions.handleScroll(t);if(e){let i=gt(t);this._boundaryRect&&i!==this._boundaryElement&&i.contains(this._boundaryElement)&&Ic(this._boundaryRect,e.top,e.left),this._pickupPositionOnPage.x+=e.left,this._pickupPositionOnPage.y+=e.top,this._dropContainer||(this._activeTransform.x-=e.left,this._activeTransform.y-=e.top,this._applyRootElementTransform(this._activeTransform.x,this._activeTransform.y))}}_getViewportScrollPosition(){return this._parentPositions.positions.get(this._document)?.scrollPosition||this._parentPositions.getViewportScrollPosition()}_getShadowRoot(){return this._cachedShadowRoot===void 0&&(this._cachedShadowRoot=hr(this._rootElement)),this._cachedShadowRoot}_getPreviewInsertionPoint(t,e){let i=this._previewContainer||"global";if(i==="parent")return t;if(i==="global"){let r=this._document;return e||r.fullscreenElement||r.webkitFullscreenElement||r.body}return Nt(i)}_getPreviewRect(){return(!this._previewRect||!this._previewRect.width&&!this._previewRect.height)&&(this._previewRect=this._preview?this._preview.getBoundingClientRect():this._initialDomRect),this._previewRect}_nativeDragStart=t=>{if(this._handles.length){let e=this._getTargetHandle(t);e&&!this._disabledHandles.has(e)&&!this.disabled&&t.preventDefault()}else this.disabled||t.preventDefault()};_getTargetHandle(t){return this._handles.find(e=>t.target&&(t.target===e||e.contains(t.target)))}_conditionallyInsertAnchor(t,e,i){if(t===this._initialContainer)this._anchor?.remove(),this._anchor=null;else if(e===this._initialContainer&&e.hasAnchor){let r=this._anchor??=$_(this._placeholder);r.classList.remove(_M),r.classList.add("cdk-drag-anchor"),r.style.transform="",i?i.before(r):Nt(e.element).appendChild(r)}}};function wM(n,t,e){return Math.max(t,Math.min(e,n))}function Ec(n){return n.type[0]==="t"}function gz(n){n.preventDefault()}function DM(n,t,e){let i=xM(t,n.length-1),r=xM(e,n.length-1);if(i===r)return;let a=n[i],o=r<i?-1:1;for(let s=i;s!==r;s+=o)n[s]=n[s+o];n[r]=a}function xM(n,t){return Math.max(0,Math.min(t,n))}var Eh=class{_dragDropRegistry;_element;_sortPredicate;_itemPositions=[];_activeDraggables;orientation="vertical";direction="ltr";constructor(t){this._dragDropRegistry=t}_previousSwap={drag:null,delta:0,overlaps:!1};start(t){this.withItems(t)}sort(t,e,i,r){let a=this._itemPositions,o=this._getItemIndexFromPointerPosition(t,e,i,r);if(o===-1&&a.length>0)return null;let s=this.orientation==="horizontal",l=a.findIndex(w=>w.drag===t),c=a[o],d=a[l].clientRect,m=c.clientRect,p=l>o?1:-1,h=this._getItemOffsetPx(d,m,p),f=this._getSiblingOffsetPx(l,a,p),b=a.slice();return DM(a,l,o),a.forEach((w,N)=>{if(b[N]===w)return;let k=w.drag===t,L=k?h:f,ve=k?t.getPlaceholderElement():w.drag.getRootElement();w.offset+=L;let Je=Math.round(w.offset*(1/w.drag.scale));s?(ve.style.transform=Dh(`translate3d(${Je}px, 0, 0)`,w.initialTransform),Ic(w.clientRect,0,L)):(ve.style.transform=Dh(`translate3d(0, ${Je}px, 0)`,w.initialTransform),Ic(w.clientRect,L,0))}),this._previousSwap.overlaps=G_(m,e,i),this._previousSwap.drag=c.drag,this._previousSwap.delta=s?r.x:r.y,{previousIndex:l,currentIndex:o}}enter(t,e,i,r){let a=this._activeDraggables,o=a.indexOf(t),s=t.getPlaceholderElement();o>-1&&a.splice(o,1);let l=r==null||r<0?this._getItemIndexFromPointerPosition(t,e,i):r,c=a[l];if(c===t&&(c=a[l+1]),!c&&(l==null||l===-1||l<a.length-1)&&this._shouldEnterAsFirstChild(e,i)&&(c=a[0]),c&&!this._dragDropRegistry.isDragging(c)){let d=c.getRootElement();d.parentElement.insertBefore(s,d),a.splice(l,0,t)}else this._element.appendChild(s),a.push(t);s.style.transform="",this._cacheItemPositions()}withItems(t){this._activeDraggables=t.slice(),this._cacheItemPositions()}withSortPredicate(t){this._sortPredicate=t}reset(){this._activeDraggables?.forEach(t=>{let e=t.getRootElement();if(e){let i=this._itemPositions.find(r=>r.drag===t)?.initialTransform;e.style.transform=i||""}}),this._itemPositions=[],this._activeDraggables=[],this._previousSwap.drag=null,this._previousSwap.delta=0,this._previousSwap.overlaps=!1}getActiveItemsSnapshot(){return this._activeDraggables}getItemIndex(t){return this._getVisualItemPositions().findIndex(e=>e.drag===t)}getItemAtIndex(t){return this._getVisualItemPositions()[t]?.drag||null}updateOnScroll(t,e){this._itemPositions.forEach(({clientRect:i})=>{Ic(i,t,e)}),this._itemPositions.forEach(({drag:i})=>{this._dragDropRegistry.isDragging(i)&&i._sortFromLastPointerPosition()})}withElementContainer(t){this._element=t}_cacheItemPositions(){let t=this.orientation==="horizontal";this._itemPositions=this._activeDraggables.map(e=>{let i=e.getVisibleElement();return{drag:e,offset:0,initialTransform:i.style.transform||"",clientRect:Q_(i)}}).sort((e,i)=>t?e.clientRect.left-i.clientRect.left:e.clientRect.top-i.clientRect.top)}_getVisualItemPositions(){return this.orientation==="horizontal"&&this.direction==="rtl"?this._itemPositions.slice().reverse():this._itemPositions}_getItemOffsetPx(t,e,i){let r=this.orientation==="horizontal",a=r?e.left-t.left:e.top-t.top;return i===-1&&(a+=r?e.width-t.width:e.height-t.height),a}_getSiblingOffsetPx(t,e,i){let r=this.orientation==="horizontal",a=e[t].clientRect,o=e[t+i*-1],s=a[r?"width":"height"]*i;if(o){let l=r?"left":"top",c=r?"right":"bottom";i===-1?s-=o.clientRect[l]-a[c]:s+=a[l]-o.clientRect[c]}return s}_shouldEnterAsFirstChild(t,e){if(!this._activeDraggables.length)return!1;let i=this._itemPositions,r=this.orientation==="horizontal";if(i[0].drag!==this._activeDraggables[0]){let o=i[i.length-1].clientRect;return r?t>=o.right:e>=o.bottom}else{let o=i[0].clientRect;return r?t<=o.left:e<=o.top}}_getItemIndexFromPointerPosition(t,e,i,r){let a=this.orientation==="horizontal",o=this._itemPositions.findIndex(({drag:s,clientRect:l})=>{if(s===t)return!1;if(r){let c=a?r.x:r.y;if(s===this._previousSwap.drag&&this._previousSwap.overlaps&&c===this._previousSwap.delta)return!1}return a?e>=Math.floor(l.left)&&e<Math.floor(l.right):i>=Math.floor(l.top)&&i<Math.floor(l.bottom)});return o===-1||!this._sortPredicate(o,t)?-1:o}},K_=class{_document;_dragDropRegistry;_element;_sortPredicate;_rootNode;_activeItems;_previousSwap={drag:null,deltaX:0,deltaY:0,overlaps:!1};_relatedNodes=[];constructor(t,e){this._document=t,this._dragDropRegistry=e}start(t){let e=this._element.childNodes;this._relatedNodes=[];for(let i=0;i<e.length;i++){let r=e[i];this._relatedNodes.push([r,r.nextSibling])}this.withItems(t)}sort(t,e,i,r){let a=this._getItemIndexFromPointerPosition(t,e,i),o=this._previousSwap;if(a===-1||this._activeItems[a]===t)return null;let s=this._activeItems[a];if(o.drag===s&&o.overlaps&&o.deltaX===r.x&&o.deltaY===r.y)return null;let l=this.getItemIndex(t),c=t.getPlaceholderElement(),d=s.getRootElement();a>l?d.after(c):d.before(c),DM(this._activeItems,l,a);let m=this._getRootNode().elementFromPoint(e,i);return o.deltaX=r.x,o.deltaY=r.y,o.drag=s,o.overlaps=d===m||d.contains(m),{previousIndex:l,currentIndex:a}}enter(t,e,i,r){let a=this._activeItems.indexOf(t);a>-1&&this._activeItems.splice(a,1);let o=r==null||r<0?this._getItemIndexFromPointerPosition(t,e,i):r;o===-1&&(o=this._getClosestItemIndexToPointer(t,e,i));let s=this._activeItems[o];s&&!this._dragDropRegistry.isDragging(s)?(this._activeItems.splice(o,0,t),s.getRootElement().before(t.getPlaceholderElement())):(this._activeItems.push(t),this._element.appendChild(t.getPlaceholderElement()))}withItems(t){this._activeItems=t.slice()}withSortPredicate(t){this._sortPredicate=t}reset(){let t=this._element,e=this._previousSwap;for(let i=this._relatedNodes.length-1;i>-1;i--){let[r,a]=this._relatedNodes[i];r.parentNode===t&&r.nextSibling!==a&&(a===null?t.appendChild(r):a.parentNode===t&&t.insertBefore(r,a))}this._relatedNodes=[],this._activeItems=[],e.drag=null,e.deltaX=e.deltaY=0,e.overlaps=!1}getActiveItemsSnapshot(){return this._activeItems}getItemIndex(t){return this._activeItems.indexOf(t)}getItemAtIndex(t){return this._activeItems[t]||null}updateOnScroll(){this._activeItems.forEach(t=>{this._dragDropRegistry.isDragging(t)&&t._sortFromLastPointerPosition()})}withElementContainer(t){t!==this._element&&(this._element=t,this._rootNode=void 0)}_getItemIndexFromPointerPosition(t,e,i){let r=this._getRootNode().elementFromPoint(Math.floor(e),Math.floor(i)),a=r?this._activeItems.findIndex(o=>{let s=o.getRootElement();return r===s||s.contains(r)}):-1;return a===-1||!this._sortPredicate(a,t)?-1:a}_getRootNode(){return this._rootNode||(this._rootNode=hr(this._element)||this._document),this._rootNode}_getClosestItemIndexToPointer(t,e,i){if(this._activeItems.length===0)return-1;if(this._activeItems.length===1)return 0;let r=1/0,a=-1;for(let o=0;o<this._activeItems.length;o++){let s=this._activeItems[o];if(s!==t){let{x:l,y:c}=s.getRootElement().getBoundingClientRect(),d=Math.hypot(e-l,i-c);d<r&&(r=d,a=o)}}return a}},SM=.05,EM=.05,Zn=(function(n){return n[n.NONE=0]="NONE",n[n.UP=1]="UP",n[n.DOWN=2]="DOWN",n})(Zn||{}),gn=(function(n){return n[n.NONE=0]="NONE",n[n.LEFT=1]="LEFT",n[n.RIGHT=2]="RIGHT",n})(gn||{});function bz(n,t){return new Y_(t,n.get(kM),n.get(G),n.get(T),n.get(pn))}var Y_=class{_dragDropRegistry;_ngZone;_viewportRuler;element;disabled=!1;sortingDisabled=!1;lockAxis=null;autoScrollDisabled=!1;autoScrollStep=2;hasAnchor=!1;enterPredicate=()=>!0;sortPredicate=()=>!0;beforeStarted=new S;entered=new S;exited=new S;dropped=new S;sorted=new S;receivingStarted=new S;receivingStopped=new S;data;_container;_isDragging=!1;_parentPositions;_sortStrategy;_domRect;_draggables=[];_siblings=[];_activeSiblings=new Set;_viewportScrollSubscription=pe.EMPTY;_verticalScrollDirection=Zn.NONE;_horizontalScrollDirection=gn.NONE;_scrollNode;_stopScrollTimers=new S;_cachedShadowRoot=null;_document;_scrollableElements=[];_initialScrollSnap;_direction="ltr";constructor(t,e,i,r,a){this._dragDropRegistry=e,this._ngZone=r,this._viewportRuler=a;let o=this.element=Nt(t);this._document=i,this.withOrientation("vertical").withElementContainer(o),e.registerDropContainer(this),this._parentPositions=new kh(i)}dispose(){this._stopScrolling(),this._stopScrollTimers.complete(),this._viewportScrollSubscription.unsubscribe(),this.beforeStarted.complete(),this.entered.complete(),this.exited.complete(),this.dropped.complete(),this.sorted.complete(),this.receivingStarted.complete(),this.receivingStopped.complete(),this._activeSiblings.clear(),this._scrollNode=null,this._parentPositions.clear(),this._dragDropRegistry.removeDropContainer(this)}isDragging(){return this._isDragging}start(){this._draggingStarted(),this._notifyReceivingSiblings()}enter(t,e,i,r){this._draggingStarted(),r==null&&this.sortingDisabled&&(r=this._draggables.indexOf(t)),this._sortStrategy.enter(t,e,i,r),this._cacheParentPositions(),this._notifyReceivingSiblings(),this.entered.next({item:t,container:this,currentIndex:this.getItemIndex(t)})}exit(t){this._reset(),this.exited.next({item:t,container:this})}drop(t,e,i,r,a,o,s,l){this._reset(),this.dropped.next({item:t,currentIndex:e,previousIndex:i,container:this,previousContainer:r,isPointerOverContainer:a,distance:o,dropPoint:s,event:l})}withItems(t){let e=this._draggables;return this._draggables=t,t.forEach(i=>i._withDropContainer(this)),this.isDragging()&&(e.filter(r=>r.isDragging()).every(r=>t.indexOf(r)===-1)?this._reset():this._sortStrategy.withItems(this._draggables)),this}withDirection(t){return this._direction=t,this._sortStrategy instanceof Eh&&(this._sortStrategy.direction=t),this}connectedTo(t){return this._siblings=t.slice(),this}withOrientation(t){if(t==="mixed")this._sortStrategy=new K_(this._document,this._dragDropRegistry);else{let e=new Eh(this._dragDropRegistry);e.direction=this._direction,e.orientation=t,this._sortStrategy=e}return this._sortStrategy.withElementContainer(this._container),this._sortStrategy.withSortPredicate((e,i)=>this.sortPredicate(e,i,this)),this}withScrollableParents(t){let e=this._container;return this._scrollableElements=t.indexOf(e)===-1?[e,...t]:t.slice(),this}withElementContainer(t){if(t===this._container)return this;let e=Nt(this.element),i=this._scrollableElements.indexOf(this._container),r=this._scrollableElements.indexOf(t);return i>-1&&this._scrollableElements.splice(i,1),r>-1&&this._scrollableElements.splice(r,1),this._sortStrategy&&this._sortStrategy.withElementContainer(t),this._cachedShadowRoot=null,this._scrollableElements.unshift(t),this._container=t,this}getScrollableParents(){return this._scrollableElements}getItemIndex(t){return this._isDragging?this._sortStrategy.getItemIndex(t):this._draggables.indexOf(t)}getItemAtIndex(t){return this._isDragging?this._sortStrategy.getItemAtIndex(t):this._draggables[t]||null}isReceiving(){return this._activeSiblings.size>0}_sortItem(t,e,i,r){if(this.sortingDisabled||!this._domRect||!hM(this._domRect,SM,e,i))return;let a=this._sortStrategy.sort(t,e,i,r);a&&this.sorted.next({previousIndex:a.previousIndex,currentIndex:a.currentIndex,container:this,item:t})}_startScrollingIfNecessary(t,e){if(this.autoScrollDisabled)return;let i,r=Zn.NONE,a=gn.NONE;if(this._parentPositions.positions.forEach((o,s)=>{s===this._document||!o.clientRect||i||hM(o.clientRect,SM,t,e)&&([r,a]=vz(s,o.clientRect,this._direction,t,e),(r||a)&&(i=s))}),!r&&!a){let{width:o,height:s}=this._viewportRuler.getViewportSize(),l={width:o,height:s,top:0,right:o,bottom:s,left:0};r=IM(l,e),a=MM(l,t),i=window}i&&(r!==this._verticalScrollDirection||a!==this._horizontalScrollDirection||i!==this._scrollNode)&&(this._verticalScrollDirection=r,this._horizontalScrollDirection=a,this._scrollNode=i,(r||a)&&i?this._ngZone.runOutsideAngular(this._startScrollInterval):this._stopScrolling())}_stopScrolling(){this._stopScrollTimers.next()}_draggingStarted(){let t=this._container.style;this.beforeStarted.next(),this._isDragging=!0,this._initialScrollSnap=t.msScrollSnapType||t.scrollSnapType||"",t.scrollSnapType=t.msScrollSnapType="none",this._sortStrategy.start(this._draggables),this._cacheParentPositions(),this._viewportScrollSubscription.unsubscribe(),this._listenToScrollEvents()}_cacheParentPositions(){this._parentPositions.cache(this._scrollableElements),this._domRect=this._parentPositions.positions.get(this._container).clientRect}_reset(){this._isDragging=!1;let t=this._container.style;t.scrollSnapType=t.msScrollSnapType=this._initialScrollSnap,this._siblings.forEach(e=>e._stopReceiving(this)),this._sortStrategy.reset(),this._stopScrolling(),this._viewportScrollSubscription.unsubscribe(),this._parentPositions.clear()}_startScrollInterval=()=>{this._stopScrolling(),vp(0,rd).pipe(De(this._stopScrollTimers)).subscribe(()=>{let t=this._scrollNode,e=this.autoScrollStep;this._verticalScrollDirection===Zn.UP?t.scrollBy(0,-e):this._verticalScrollDirection===Zn.DOWN&&t.scrollBy(0,e),this._horizontalScrollDirection===gn.LEFT?t.scrollBy(-e,0):this._horizontalScrollDirection===gn.RIGHT&&t.scrollBy(e,0)})};_isOverContainer(t,e){return this._domRect!=null&&G_(this._domRect,t,e)}_getSiblingContainerFromPosition(t,e,i){return this._siblings.find(r=>r._canReceive(t,e,i))}_canReceive(t,e,i){if(!this._domRect||!G_(this._domRect,e,i)||!this.enterPredicate(t,this))return!1;let r=this._getShadowRoot().elementFromPoint(e,i);return r?r===this._container||this._container.contains(r):!1}_startReceiving(t,e){let i=this._activeSiblings;!i.has(t)&&e.every(r=>this.enterPredicate(r,this)||this._draggables.indexOf(r)>-1)&&(i.add(t),this._cacheParentPositions(),this._listenToScrollEvents(),this.receivingStarted.next({initiator:t,receiver:this,items:e}))}_stopReceiving(t){this._activeSiblings.delete(t),this._viewportScrollSubscription.unsubscribe(),this.receivingStopped.next({initiator:t,receiver:this})}_listenToScrollEvents(){this._viewportScrollSubscription=this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe(t=>{if(this.isDragging()){let e=this._parentPositions.handleScroll(t);e&&this._sortStrategy.updateOnScroll(e.top,e.left)}else this.isReceiving()&&this._cacheParentPositions()})}_getShadowRoot(){if(!this._cachedShadowRoot){let t=hr(this._container);this._cachedShadowRoot=t||this._document}return this._cachedShadowRoot}_notifyReceivingSiblings(){let t=this._sortStrategy.getActiveItemsSnapshot().filter(e=>e.isDragging());this._siblings.forEach(e=>e._startReceiving(this,t))}};function IM(n,t){let{top:e,bottom:i,height:r}=n,a=r*EM;return t>=e-a&&t<=e+a?Zn.UP:t>=i-a&&t<=i+a?Zn.DOWN:Zn.NONE}function MM(n,t){let{left:e,right:i,width:r}=n,a=r*EM;return t>=e-a&&t<=e+a?gn.LEFT:t>=i-a&&t<=i+a?gn.RIGHT:gn.NONE}function vz(n,t,e,i,r){let a=IM(t,r),o=MM(t,i),s=Zn.NONE,l=gn.NONE;if(a){let c=n.scrollTop;a===Zn.UP?c>0&&(s=Zn.UP):n.scrollHeight-c>n.clientHeight&&(s=Zn.DOWN)}if(o){let c=n.scrollLeft;e==="rtl"?o===gn.RIGHT?c<0&&(l=gn.RIGHT):n.scrollWidth+c>n.clientWidth&&(l=gn.LEFT):o===gn.LEFT?c>0&&(l=gn.LEFT):n.scrollWidth-c>n.clientWidth&&(l=gn.RIGHT)}return[s,l]}var _z=(()=>{class n{_injector=u(z);createDrag(e,i){return fz(this._injector,e,i)}createDropList(e){return bz(this._injector,e)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var X_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[_z],imports:[Fn]})}return n})();var J_=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var yz=new g("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let n=u(z);return()=>br(n)}}),wz=new g("MAT_SELECT_CONFIG"),xz=new g("MatSelectTrigger"),ey=class{source;value;constructor(t,e){this.source=t,this.value=e}},NM=(()=>{class n{_viewportRuler=u(pn);_changeDetectorRef=u(Ae);_elementRef=u(U);_dir=u(xt,{optional:!0});_idGenerator=u($e);_renderer=u(Ye);_parentFormField=u(Av,{optional:!0});ngControl=u(Hu,{self:!0,optional:!0});_liveAnnouncer=u(Mu);_defaultOptions=u(wz,{optional:!0});_animationsDisabled=Ve();_popoverLocation;_initialized=new S;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let i=this.options.toArray()[e];if(i){let r=this.panel.nativeElement,a=lM(e,this.options,this.optionGroups),o=i._getHostElement();e===0&&a===1?r.scrollTop=0:r.scrollTop=cM(o.offsetTop,o.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new ey(this,e)}_scrollStrategyFactory=u(yz);_panelOpen=!1;_compareWith=(e,i)=>e===i;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new S;_errorStateTracker;stateChanges=new S;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=be(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(ec.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=ei(()=>{let e=this.options;return e?e.changes.pipe(kt(e),ot(()=>en(...e.map(i=>i.onSelectionChange)))):this._initialized.pipe(ot(()=>this.optionSelectionChanges))});openedChange=new Q;_openedStream=this.openedChange.pipe(Ie(e=>e),se(()=>{}));_closedStream=this.openedChange.pipe(Ie(e=>!e),se(()=>{}));selectionChange=new Q;valueChange=new Q;constructor(){let e=u(Gu),i=u(xv,{optional:!0}),r=u(Sv,{optional:!0}),a=u(new Rn("tabindex"),{optional:!0}),o=u(sc,{optional:!0}),s=u(Qo,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Wu(e,s||this.ngControl,r,i,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=a==null?0:parseInt(a)||0,this._popoverLocation=o?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Kl(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(De(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(De(this._destroy)).subscribe(e=>{e.added.forEach(i=>i.select()),e.removed.forEach(i=>i.deselect())}),this.options.changes.pipe(kt(null),De(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),i=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute("aria-labelledby",e):r.removeAttribute("aria-labelledby")}i&&(this._previousControl!==i.control&&(this._previousControl!==void 0&&i.disabled!==null&&i.disabled!==this.disabled&&(this.disabled=i.disabled),this._previousControl=i.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(vt(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{i(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,i=this._renderer.listen(e,"animationend",a=>{a.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(i=>i.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let i=e.keyCode,r=i===40||i===38||i===37||i===39,a=i===13||i===32,o=this._keyManager;if(!o.isTyping()&&a&&!on(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;o.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let i=this._keyManager,r=e.keyCode,a=r===40||r===38,o=i.isTyping();if(a&&e.altKey)e.preventDefault(),this.close();else if(!o&&(r===13||r===32)&&i.activeItem&&!on(e))e.preventDefault(),i.activeItem._selectViaInteraction();else if(!o&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=i.activeItemIndex;i.onKeydown(e),this._multiple&&a&&e.shiftKey&&i.activeItem&&i.activeItemIndex!==s&&i.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!on(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(i=>i.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(i=>this._selectOptionByValue(i)),this._sortValues();else{let i=this._selectOptionByValue(e);i?this._keyManager.updateActiveItem(i):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let i=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch(a){return!1}});return i&&this._selectionModel.select(i),i}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof Jo?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Gl(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=en(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(De(e)).subscribe(i=>{this._onSelect(i.source,i.isUserInput),i.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),en(...this.options.map(i=>i._stateChanges)).pipe(De(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,i){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),i&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),i&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((i,r)=>this.sortComparator?this.sortComparator(i,r,e):e.indexOf(i)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let i;this.multiple?i=this.selected.map(r=>r.value):i=this.selected?this.selected.value:e,this._value=i,this.valueChange.emit(i),this._onChange(i),this.selectionChange.emit(this._getChangeEvent(i)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let i=0;i<this.options.length;i++)if(!this.options.get(i).disabled){e=i;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,i=e?e+" ":"";return this.ariaLabelledby?i+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(e){let i=gt(e);i&&(i.tagName==="MAT-OPTION"||i.classList.contains("cdk-overlay-backdrop")||i.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["trigger"],i=["panel"],r=[[["mat-select-trigger"]],"*"],a=["mat-select-trigger","*"];function o(m,p){if(m&1&&(_(0,"span",4),$(1),x()),m&2){let h=xe();C(),$t(h.placeholder)}}function s(m,p){m&1&&W(0)}function l(m,p){if(m&1&&(_(0,"span",11),$(1),x()),m&2){let h=xe(2);C(),$t(h.triggerValue)}}function c(m,p){if(m&1&&(_(0,"span",5),le(1,s,1,0)(2,l,2,1,"span",11),x()),m&2){let h=xe();C(),ce(h.customTrigger?1:2)}}function d(m,p){if(m&1){let h=xn();_(0,"div",12,1),ee("keydown",function(b){Ot(h);let w=xe();return Pt(w._handleKeydown(b))}),W(2,1),x()}if(m&2){let h=xe();It(h.panelClass),j("mat-select-panel-animations-enabled",!h._animationsDisabled)("mat-primary",h._parentFormField?.color==="primary")("mat-accent",h._parentFormField?.color==="accent")("mat-warn",h._parentFormField?.color==="warn")("mat-undefined",!h._parentFormField?.color),K("id",h.id+"-panel")("aria-multiselectable",h.multiple)("aria-label",h.ariaLabel||null)("aria-labelledby",h._getPanelAriaLabelledby())}}return R({type:n,selectors:[["mat-select"]],contentQueries:function(p,h,f){if(p&1&&Et(f,xz,5)(f,gs,5)(f,z_,5),p&2){let b;B(b=V())&&(h.customTrigger=b.first),B(b=V())&&(h.options=b),B(b=V())&&(h.optionGroups=b)}},viewQuery:function(p,h){if(p&1&&Fe(e,5)(i,5)(ih,5),p&2){let f;B(f=V())&&(h.trigger=f.first),B(f=V())&&(h.panel=f.first),B(f=V())&&(h._overlayDir=f.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(p,h){p&1&&ee("keydown",function(b){return h._handleKeydown(b)})("focus",function(){return h._onFocus()})("blur",function(){return h._onBlur()}),p&2&&(K("id",h.id)("tabindex",h.disabled?-1:h.tabIndex)("aria-controls",h.panelOpen?h.id+"-panel":null)("aria-expanded",h.panelOpen)("aria-label",h.ariaLabel||null)("aria-required",h.required.toString())("aria-disabled",h.disabled.toString())("aria-invalid",h.errorState)("aria-activedescendant",h._getAriaActiveDescendant()),j("mat-mdc-select-disabled",h.disabled)("mat-mdc-select-invalid",h.errorState)("mat-mdc-select-required",h.required)("mat-mdc-select-empty",h.empty)("mat-mdc-select-multiple",h.multiple)("mat-select-open",h.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",H],disableRipple:[2,"disableRipple","disableRipple",H],tabIndex:[2,"tabIndex","tabIndex",m=>m==null?0:Ft(m)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",H],placeholder:"placeholder",required:[2,"required","required",H],multiple:[2,"multiple","multiple",H],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",H],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Ft],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",H]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[Le([{provide:Tv,useExisting:n},{provide:V_,useExisting:n}]),Qe],ngContentSelectors:a,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(p,h){if(p&1&&(Se(r),_(0,"div",2,0),ee("click",function(){return h.open()}),_(3,"div",3),le(4,o,2,1,"span",4)(5,c,3,1,"span",5),x(),_(6,"div",6)(7,"div",7),Ht(),_(8,"svg",8),J(9,"path",9),x()()()(),Ut(10,d,3,16,"ng-template",10),ee("detach",function(){return h.close()})("backdropClick",function(){return h.close()})("overlayKeydown",function(b){return h._handleOverlayKeydown(b)})),p&2){let f=mt(1);C(3),K("id",h._valueId),C(),ce(h.empty?4:5),C(6),he("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",h._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",h._scrollStrategy)("cdkConnectedOverlayOrigin",h._preferredOverlayOrigin||f)("cdkConnectedOverlayPositions",h._positions)("cdkConnectedOverlayWidth",h._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",h._popoverLocation)}},dependencies:[Jo,ih],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var Sz=20;var Cz=new g("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let n=u(z);return()=>br(n,{scrollThrottle:Sz})}}),kz=new g("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var TM="tooltip-panel",Dz={passive:!0},Ez=8,Iz=8,Mz=24,Nz=200,AM=(()=>{class n{_elementRef=u(U);_ngZone=u(T);_platform=u(Be);_ariaDescriber=u(fD);_focusMonitor=u(Pn);_dir=u(xt);_injector=u(z);_viewContainerRef=u(mn);_mediaMatcher=u($o);_document=u(G);_renderer=u(Ye);_animationsDisabled=Ve();_defaultOptions=u(kz,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=Tz;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Cn(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let i=Cn(e);this._disabled!==i&&(this._disabled=i,i?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=hi(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=hi(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let i=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(i)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new S;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Ez}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(De(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(i=>i()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,i){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(i);this._detach(),this._portal=this._portal||new Yn(this._tooltipComponent,this._viewContainerRef);let a=this._tooltipInstance=r.attach(this._portal).instance;a._triggerElement=this._elementRef.nativeElement,a._mouseLeaveHideDelay=this._hideDelay,a.afterHidden().pipe(De(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),a.show(e)}hide(e=this.hideDelay){let i=this._tooltipInstance;i&&(i.isVisible()?i.hide(e):(i._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let o=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&o._origin instanceof U)return this._overlayRef;this._detach()}let i=this._injector.get(fr).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${TM}`,a=ja(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(i).withPopoverLocation("global");return a.positionChanges.pipe(De(this._destroyed)).subscribe(o=>{this._updateCurrentPositionClass(o.connectionPair),this._tooltipInstance&&o.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=fi(this._injector,{direction:this._dir,positionStrategy:a,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(Cz)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(De(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(De(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(De(this._destroyed)).subscribe(o=>{o.preventDefault(),o.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(De(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let i=e.getConfig().positionStrategy,r=this._getOrigin(),a=this._getOverlayPosition();i.withPositions([this._addOffset(v(v({},r.main),a.main)),this._addOffset(v(v({},r.fallback),a.fallback))])}_addOffset(e){let i=Iz,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-i:e.originY==="bottom"?e.offsetY=i:e.originX==="start"?e.offsetX=r?-i:i:e.originX==="end"&&(e.offsetX=r?i:-i),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"||i=="below"?r={originX:"center",originY:i=="above"?"top":"bottom"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={originX:"start",originY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:a,y:o}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:a,originY:o}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"?r={overlayX:"center",overlayY:"bottom"}:i=="below"?r={overlayX:"center",overlayY:"top"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:a,y:o}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:a,overlayY:o}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),yt(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,i){return this.position==="above"||this.position==="below"?i==="top"?i="bottom":i==="bottom"&&(i="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:i}}_updateCurrentPositionClass(e){let{overlayY:i,originX:r,originY:a}=e,o;if(i==="center"?this._dir&&this._dir.value==="rtl"?o=r==="end"?"left":"right":o=r==="start"?"left":"right":o=i==="bottom"&&a==="top"?"above":"below",o!==this._currentPosition){let s=this._overlayRef;if(s){let l=`${this._cssClassPrefix}-${TM}-`;s.removePanelClass(l+this._currentPosition),s.addPanelClass(l+o)}this._currentPosition=o}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let i=e.targetTouches?.[0],r=i?{x:i.clientX,y:i.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let a=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??a)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let i;e.x!==void 0&&e.y!==void 0&&(i=e),this.show(void 0,i)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let i=e.relatedTarget;(!i||!this._overlayRef?.overlayElement.contains(i))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let i=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;i!==r&&!r.contains(i)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,i){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,i,Dz))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let i=this._elementRef.nativeElement,r=i.style;(e==="on"||i.nodeName!=="INPUT"&&i.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!i.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||yt({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!on(e):!0;static \u0275fac=function(i){return new(i||n)};static \u0275dir=O({type:n,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(i,r){i&2&&j("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return n})(),Tz=(()=>{class n{_changeDetectorRef=u(Ae);_elementRef=u(U);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=Ve();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new S;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Mz&&e.width>=Nz}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let i=this._tooltip.nativeElement,r=this._showAnimation,a=this._hideAnimation;if(i.classList.remove(e?a:r),i.classList.add(e?r:a),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let o=getComputedStyle(i);(o.getPropertyValue("animation-duration")==="0s"||o.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(i.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["tooltip"];return R({type:n,selectors:[["mat-tooltip-component"]],viewQuery:function(r,a){if(r&1&&Fe(e,7),r&2){let o;B(o=V())&&(a._tooltip=o.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(r,a){r&1&&ee("mouseleave",function(s){return a._handleMouseLeave(s)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(r,a){r&1&&(rt(0,"div",1,0),yl("animationend",function(s){return a._handleAnimationEnd(s)}),rt(2,"div",2),$(3),dt()()),r&2&&(It(a.tooltipClass),j("mdc-tooltip--multiline",a._isMultiline),C(3),$t(a.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--%NS%mat-tooltip-container-color, var(--%NS%mat-sys-inverse-surface));
  color: var(--%NS%mat-tooltip-supporting-text-color, var(--%NS%mat-sys-inverse-on-surface));
  border-radius: var(--%NS%mat-tooltip-container-shape, var(--%NS%mat-sys-corner-extra-small));
  font-family: var(--%NS%mat-tooltip-supporting-text-font, var(--%NS%mat-sys-body-small-font));
  font-size: var(--%NS%mat-tooltip-supporting-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-tooltip-supporting-text-weight, var(--%NS%mat-sys-body-small-weight));
  line-height: var(--%NS%mat-tooltip-supporting-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  letter-spacing: var(--%NS%mat-tooltip-supporting-text-tracking, var(--%NS%mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})})()}return n})();var Az=(()=>{class n{changes=new S;itemsPerPageLabel="Items per page:";nextPageLabel="Next page";previousPageLabel="Previous page";firstPageLabel="First page";lastPageLabel="Last page";getRangeLabel=(e,i,r)=>{if(r==0||i==0)return`0 of ${r}`;r=Math.max(r,0);let a=e*i,o=a<r?Math.min(a+i,r):a+i;return`${a+1} \u2013 ${o} of ${r}`};static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})(),Rz=50;var Oz=new g("MAT_PAGINATOR_DEFAULT_OPTIONS"),Pz=(()=>{class n{_intl=u(Az);_changeDetectorRef=u(Ae);_formFieldAppearance;_pageSizeLabelId=u($e).getId("mat-paginator-page-size-label-");_intlChanges;_isInitialized=!1;_initializedStream=new Si(1);color;get pageIndex(){return this._pageIndex}set pageIndex(e){this._pageIndex=Math.max(e||0,0),this._changeDetectorRef.markForCheck()}_pageIndex=0;get length(){return this._length}set length(e){this._length=e||0,this._changeDetectorRef.markForCheck()}_length=0;get pageSize(){return this._pageSize}set pageSize(e){this._pageSize=Math.max(e||0,0),this._updateDisplayedPageSizeOptions()}_pageSize;get pageSizeOptions(){return this._pageSizeOptions}set pageSizeOptions(e){this._pageSizeOptions=(e||[]).map(i=>Ft(i,0)),this._updateDisplayedPageSizeOptions()}_pageSizeOptions=[];hidePageSize=!1;showFirstLastButtons=!1;selectConfig={};disabled=!1;page=new Q;_displayedPageSizeOptions;initialized=this._initializedStream;constructor(){let e=this._intl,i=u(Oz,{optional:!0});if(this._intlChanges=e.changes.subscribe(()=>this._changeDetectorRef.markForCheck()),i){let{pageSize:r,pageSizeOptions:a,hidePageSize:o,showFirstLastButtons:s}=i;r!=null&&(this._pageSize=r),a!=null&&(this._pageSizeOptions=a),o!=null&&(this.hidePageSize=o),s!=null&&(this.showFirstLastButtons=s)}this._formFieldAppearance=i?.formFieldAppearance||"outline"}ngOnInit(){this._isInitialized=!0,this._updateDisplayedPageSizeOptions(),this._initializedStream.next()}ngOnDestroy(){this._initializedStream.complete(),this._intlChanges.unsubscribe()}nextPage(){this.hasNextPage()&&this._navigate(this.pageIndex+1)}previousPage(){this.hasPreviousPage()&&this._navigate(this.pageIndex-1)}firstPage(){this.hasPreviousPage()&&this._navigate(0)}lastPage(){this.hasNextPage()&&this._navigate(this.getNumberOfPages()-1)}hasPreviousPage(){return this.pageIndex>=1&&this.pageSize!=0}hasNextPage(){let e=this.getNumberOfPages()-1;return this.pageIndex<e&&this.pageSize!=0}getNumberOfPages(){return this.pageSize?Math.ceil(this.length/this.pageSize):0}_changePageSize(e){let i=this.pageIndex*this.pageSize,r=this.pageIndex;this.pageIndex=Math.floor(i/e)||0,this.pageSize=e,this._emitPageEvent(r)}_nextButtonsDisabled(){return this.disabled||!this.hasNextPage()}_previousButtonsDisabled(){return this.disabled||!this.hasPreviousPage()}_updateDisplayedPageSizeOptions(){this._isInitialized&&(this.pageSize||(this._pageSize=this.pageSizeOptions.length!=0?this.pageSizeOptions[0]:Rz),this._displayedPageSizeOptions=this.pageSizeOptions.slice(),this._displayedPageSizeOptions.indexOf(this.pageSize)===-1&&this._displayedPageSizeOptions.push(this.pageSize),this._displayedPageSizeOptions.sort((e,i)=>e-i),this._changeDetectorRef.markForCheck())}_emitPageEvent(e){this.page.emit({previousPageIndex:e,pageIndex:this.pageIndex,pageSize:this.pageSize,length:this.length})}_navigate(e){let i=this.pageIndex;e!==i&&(this.pageIndex=e,this._emitPageEvent(i))}_buttonClicked(e,i){i||this._navigate(e)}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){function e(l,c){if(l&1&&(_(0,"mat-option",17),$(1),x()),l&2){let d=c.$implicit;he("value",d),C(),ut(" ",d," ")}}function i(l,c){if(l&1){let d=xn();_(0,"mat-form-field",14)(1,"mat-select",16,0),ee("selectionChange",function(p){Ot(d);let h=xe(2);return Pt(h._changePageSize(p.value))}),Ia(3,e,2,2,"mat-option",17,Ea),x(),_(5,"div",18),ee("click",function(){Ot(d);let p=mt(2);return Pt(p.open())}),x()()}if(l&2){let d=xe(2);he("appearance",d._formFieldAppearance)("color",d.color),C(),he("value",d.pageSize)("disabled",d.disabled),_l("aria-labelledby",d._pageSizeLabelId),he("panelClass",d.selectConfig.panelClass||"")("disableOptionCentering",d.selectConfig.disableOptionCentering),C(2),Ma(d._displayedPageSizeOptions)}}function r(l,c){if(l&1&&(_(0,"div",15),$(1),x()),l&2){let d=xe(2);C(),$t(d.pageSize)}}function a(l,c){if(l&1&&(_(0,"div",3)(1,"div",13),$(2),x(),le(3,i,6,7,"mat-form-field",14),le(4,r,2,1,"div",15),x()),l&2){let d=xe();C(),K("id",d._pageSizeLabelId),C(),ut(" ",d._intl.itemsPerPageLabel," "),C(),ce(d._displayedPageSizeOptions.length>1?3:-1),C(),ce(d._displayedPageSizeOptions.length<=1?4:-1)}}function o(l,c){if(l&1){let d=xn();_(0,"button",19),ee("click",function(){Ot(d);let p=xe();return Pt(p._buttonClicked(0,p._previousButtonsDisabled()))}),Ht(),_(1,"svg",8),J(2,"path",20),x()()}if(l&2){let d=xe();he("matTooltip",d._intl.firstPageLabel)("matTooltipDisabled",d._previousButtonsDisabled())("disabled",d._previousButtonsDisabled())("tabindex",d._previousButtonsDisabled()?-1:null),K("aria-label",d._intl.firstPageLabel)}}function s(l,c){if(l&1){let d=xn();_(0,"button",21),ee("click",function(){Ot(d);let p=xe();return Pt(p._buttonClicked(p.getNumberOfPages()-1,p._nextButtonsDisabled()))}),Ht(),_(1,"svg",8),J(2,"path",22),x()()}if(l&2){let d=xe();he("matTooltip",d._intl.lastPageLabel)("matTooltipDisabled",d._nextButtonsDisabled())("disabled",d._nextButtonsDisabled())("tabindex",d._nextButtonsDisabled()?-1:null),K("aria-label",d._intl.lastPageLabel)}}return R({type:n,selectors:[["mat-paginator"]],hostAttrs:["role","group",1,"mat-mdc-paginator"],inputs:{color:"color",pageIndex:[2,"pageIndex","pageIndex",Ft],length:[2,"length","length",Ft],pageSize:[2,"pageSize","pageSize",Ft],pageSizeOptions:"pageSizeOptions",hidePageSize:[2,"hidePageSize","hidePageSize",H],showFirstLastButtons:[2,"showFirstLastButtons","showFirstLastButtons",H],selectConfig:"selectConfig",disabled:[2,"disabled","disabled",H]},outputs:{page:"page"},exportAs:["matPaginator"],decls:14,vars:14,consts:[["selectRef",""],[1,"mat-mdc-paginator-outer-container"],[1,"mat-mdc-paginator-container"],[1,"mat-mdc-paginator-page-size"],[1,"mat-mdc-paginator-range-actions"],["aria-atomic","true","aria-live","polite","role","status",1,"mat-mdc-paginator-range-label"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-first",3,"matTooltip","matTooltipDisabled","disabled","tabindex"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-previous",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true",1,"mat-mdc-paginator-icon"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-next",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-last",3,"matTooltip","matTooltipDisabled","disabled","tabindex"],["aria-hidden","true",1,"mat-mdc-paginator-page-size-label"],[1,"mat-mdc-paginator-page-size-select",3,"appearance","color"],[1,"mat-mdc-paginator-page-size-value"],["hideSingleSelectionIndicator","",3,"selectionChange","value","disabled","aria-labelledby","panelClass","disableOptionCentering"],[3,"value"],[1,"mat-mdc-paginator-touch-target",3,"click"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-first",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-last",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"]],template:function(c,d){c&1&&(_(0,"div",1)(1,"div",2),le(2,a,5,4,"div",3),_(3,"div",4)(4,"div",5),$(5),x(),le(6,o,3,5,"button",6),_(7,"button",7),ee("click",function(){return d._buttonClicked(d.pageIndex-1,d._previousButtonsDisabled())}),Ht(),_(8,"svg",8),J(9,"path",9),x()(),Pr(),_(10,"button",10),ee("click",function(){return d._buttonClicked(d.pageIndex+1,d._nextButtonsDisabled())}),Ht(),_(11,"svg",8),J(12,"path",11),x()(),le(13,s,3,5,"button",12),x()()()),c&2&&(C(2),ce(d.hidePageSize?-1:2),C(3),ut(" ",d._intl.getRangeLabel(d.pageIndex,d.pageSize,d.length)," "),C(),ce(d.showFirstLastButtons?6:-1),C(),he("matTooltip",d._intl.previousPageLabel)("matTooltipDisabled",d._previousButtonsDisabled())("disabled",d._previousButtonsDisabled())("tabindex",d._previousButtonsDisabled()?-1:null),K("aria-label",d._intl.previousPageLabel),C(3),he("matTooltip",d._intl.nextPageLabel)("matTooltipDisabled",d._nextButtonsDisabled())("disabled",d._nextButtonsDisabled())("tabindex",d._nextButtonsDisabled()?-1:null),K("aria-label",d._intl.nextPageLabel),C(3),ce(d.showFirstLastButtons?13:-1))},dependencies:[Ku,NM,gs,DD,AM],styles:[`.mat-mdc-paginator {
  display: block;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-paginator-container-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-paginator-container-background-color, var(--%NS%mat-sys-surface));
  font-family: var(--%NS%mat-paginator-container-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-paginator-container-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-paginator-container-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-paginator-container-text-weight, var(--%NS%mat-sys-body-small-weight));
  letter-spacing: var(--%NS%mat-paginator-container-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  --%NS%mat-form-field-container-height: var(--%NS%mat-paginator-form-field-container-height, 40px);
  --%NS%mat-form-field-container-vertical-padding: var(--%NS%mat-paginator-form-field-container-vertical-padding, 8px);
}
.mat-mdc-paginator .mat-mdc-select-value {
  font-size: var(--%NS%mat-paginator-select-trigger-text-size, var(--%NS%mat-sys-body-small-size));
}
.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {
  display: none;
}
.mat-mdc-paginator .mat-mdc-select {
  line-height: 1.5;
}

.mat-mdc-paginator-outer-container {
  display: flex;
}

.mat-mdc-paginator-container {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
  flex-wrap: wrap;
  width: 100%;
  min-height: var(--%NS%mat-paginator-container-size, 56px);
}

.mat-mdc-paginator-page-size {
  display: flex;
  align-items: baseline;
  margin-right: 8px;
}
[dir=rtl] .mat-mdc-paginator-page-size {
  margin-right: 0;
  margin-left: 8px;
}

.mat-mdc-paginator-page-size-label {
  margin: 0 4px;
}

.mat-mdc-paginator-page-size-select {
  margin: 0 4px;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
}

.mat-mdc-paginator-range-label {
  margin: 0 32px 0 24px;
}

.mat-mdc-paginator-range-actions {
  display: flex;
  align-items: center;
}

.mat-mdc-paginator-icon {
  display: inline-block;
  width: 28px;
  fill: var(--%NS%mat-paginator-enabled-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {
  fill: var(--%NS%mat-paginator-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
[dir=rtl] .mat-mdc-paginator-icon {
  transform: rotate(180deg);
}

@media (forced-colors: active) {
  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,
  .mat-mdc-paginator-icon {
    fill: currentColor;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {
    outline: solid 1px;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {
    color: GrayText;
  }
}
.mat-mdc-paginator-touch-target {
  display: var(--%NS%mat-paginator-touch-target-display, block);
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
  height: var(--%NS%mat-paginator-page-size-select-touch-target-height, 48px);
  background-color: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
`],encapsulation:2})})()}return n})(),ty=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Pz]})}return n})();var ny=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var iy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Ln,bs,re,Fn,Wr,bs]})}return n})();var qr=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var ay=(()=>{class n extends gr{_elementRef=u(U);_focusTrapFactory=u(iD);_config;_interactivityChecker=u(ev);_ngZone=u(T);_focusMonitor=u(Pn);_renderer=u(Ye);_changeDetectorRef=u(Ae);_injector=u(z);_platform=u(Be);_document=u(G);_portalOutlet;_focusTrapped=new S;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=u(qr,{optional:!0})||new qr,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let i=this._ariaLabelledByQueue.indexOf(e);i>-1&&(this._ariaLabelledByQueue.splice(i,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let i=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),i}attachTemplatePortal(e){this._portalOutlet.hasAttached();let i=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),i}attachDomPortal=e=>{this._portalOutlet.hasAttached();let i=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),i};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,i){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{a(),o(),e.removeAttribute("tabindex")},a=this._renderer.listen(e,"blur",r),o=this._renderer.listen(e,"mousedown",r)})),e.focus(i)}_focusByCssSelector(e,i){let r=this._elementRef.nativeElement.querySelector(e);r&&this._forceFocus(r,i)}_trapFocus(e){this._isDestroyed||yt(()=>{let i=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||i.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,i=null;if(typeof e=="string"?i=this._document.querySelector(e):typeof e=="boolean"?i=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(i=e),this._config.restoreFocus&&i&&typeof i.focus=="function"){let r=jo(),a=this._elementRef.nativeElement;(!r||r===this._document.body||r===a||a.contains(r))&&(this._focusMonitor?(this._focusMonitor.focusVia(i,this._closeInteractionType),this._closeInteractionType=null):i.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,i=jo();return e===i||e.contains(i)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=jo()))}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){function e(i,r){}return R({type:n,selectors:[["cdk-dialog-container"]],viewQuery:function(r,a){if(r&1&&Fe(Hr,7),r&2){let o;B(o=V())&&(a._portalOutlet=o.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(r,a){r&2&&K("id",a._config.id||null)("role",a._config.role)("aria-modal",a._config.ariaModal)("aria-labelledby",a._config.ariaLabel?null:a._ariaLabelledByQueue[0])("aria-label",a._config.ariaLabel)("aria-describedby",a._config.ariaDescribedBy||null)},features:[Me],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(r,a){r&1&&Ut(0,e,0,0,"ng-template",0)},dependencies:[Hr],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})})()}return n})(),Ka=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new S;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(t,e){this.overlayRef=t,this.config=e,this.disableClose=e.disableClose,this.backdropClick=t.backdropClick(),this.keydownEvents=t.keydownEvents(),this.outsidePointerEvents=t.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(i=>{i.keyCode===27&&!this.disableClose&&!on(i)&&(i.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=t.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(t,e){if(this._canClose(t)){let i=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),i.next(t),i.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(t="",e=""){return this.overlayRef.updateSize({width:t,height:e}),this}addPanelClass(t){return this.overlayRef.addPanelClass(t),this}removePanelClass(t){return this.overlayRef.removePanelClass(t),this}_canClose(t){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(t,e,this.componentInstance))}},Fz=new g("DialogScrollStrategy",{providedIn:"root",factory:()=>{let n=u(z);return()=>es(n)}}),Lz=new g("DialogData"),Bz=new g("DefaultDialogConfig");function Vz(n){let t=be(n),e=new Q;return{valueSignal:t,get value(){return t()},change:e,ngOnDestroy(){e.complete()}}}var oy=(()=>{class n{_injector=u(z);_defaultOptions=u(Bz,{optional:!0});_parentDialog=u(n,{optional:!0,skipSelf:!0});_overlayContainer=u(nh);_idGenerator=u($e);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new S;_afterOpenedAtThisLevel=new S;_ariaHiddenElements=new Map;_scrollStrategy=u(Fz);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=ei(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(kt(void 0)));open(e,i){let r=this._defaultOptions||new qr;i=v(v({},r),i),i.id=i.id||this._idGenerator.getId("cdk-dialog-"),i.id&&this.getDialogById(i.id);let a=this._getOverlayConfig(i),o=fi(this._injector,a),s=new Ka(o,i),l=this._attachContainer(o,s,i);if(s.containerInstance=l,!this.openDialogs.length){let c=this._overlayContainer.getContainerElement();l._focusTrapped?l._focusTrapped.pipe(vt(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(c)}):this._hideNonDialogContentFromAssistiveTechnology(c)}return this._attachDialogContent(e,s,l,i),this.openDialogs.push(s),s.closed.subscribe(()=>this._removeOpenDialog(s,!0)),this.afterOpened.next(s),s}closeAll(){ry(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(i=>i.id===e)}ngOnDestroy(){ry(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),ry(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let i=new pi({positionStrategy:e.positionStrategy||Ur().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(i.backdropClass=e.backdropClass),i}_attachContainer(e,i,r){let a=r.injector||r.viewContainerRef?.injector,o=[{provide:qr,useValue:r},{provide:Ka,useValue:i},{provide:Xo,useValue:e}],s;r.container?typeof r.container=="function"?s=r.container:(s=r.container.type,o.push(...r.container.providers(r))):s=ay;let l=new Yn(s,r.viewContainerRef,z.create({parent:a||this._injector,providers:o}));return e.attach(l).instance}_attachDialogContent(e,i,r,a){if(e instanceof _n){let o=this._createInjector(a,i,r,void 0),s={$implicit:a.data,dialogRef:i};a.templateContext&&(s=v(v({},s),typeof a.templateContext=="function"?a.templateContext():a.templateContext)),r.attachTemplatePortal(new Bi(e,null,s,o))}else{let o=this._createInjector(a,i,r,this._injector),s=r.attachComponentPortal(new Yn(e,a.viewContainerRef,o,null,a.bindings));i.componentRef=s,i.componentInstance=s.instance}}_createInjector(e,i,r,a){let o=e.injector||e.viewContainerRef?.injector,s=[{provide:Lz,useValue:e.data},{provide:Ka,useValue:i}];return e.providers&&(typeof e.providers=="function"?s.push(...e.providers(i,e,r)):s.push(...e.providers)),e.direction&&(!o||!o.get(xt,null,{optional:!0}))&&s.push({provide:xt,useValue:Vz(e.direction)}),z.create({parent:o||a,providers:s})}_removeOpenDialog(e,i){let r=this.openDialogs.indexOf(e);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((a,o)=>{a?o.setAttribute("aria-hidden",a):o.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),i&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){let i=e;if(!i.parentElement){let r=hr(e)?.host;r&&(i=r)}if(i.parentElement){let r=i.parentElement.children;for(let a=r.length-1;a>-1;a--){let o=r[a];o!==i&&o.nodeName!=="SCRIPT"&&o.nodeName!=="STYLE"&&!o.hasAttribute("aria-live")&&!o.hasAttribute("popover")&&(this._ariaHiddenElements.set(o,o.getAttribute("aria-hidden")),o.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();function ry(n,t){let e=n.length;for(;e--;)t(n[e])}var RM=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[oy],imports:[Ln,Bv,Bv]})}return n})();var Nh=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings},Ih="mdc-dialog--open",OM="mdc-dialog--opening",PM="mdc-dialog--closing",zz=150,jz=75,Hz=(()=>{class n extends ay{_animationStateChanged=new Q;_animationsEnabled=!Ve();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?LM(this._config.enterAnimationDuration)??zz:0;_exitAnimationDuration=this._animationsEnabled?LM(this._config.exitAnimationDuration)??jz:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(FM,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(OM,Ih)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Ih),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){if(this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),!this._animationsEnabled){this._hostElement.classList.remove(Ih),Promise.resolve().then(()=>this._finishDialogClose());return}this._hostElement.style.setProperty(FM,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>{let e=this._hostElement.classList;e.remove(Ih),e.add(PM)}),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(OM,PM)}_waitForAnimationToComplete(e,i){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(i,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let i=super.attachComponentPortal(e);return i.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),i}static \u0275fac=(()=>{let e;return function(r){return(e||(e=ft(n)))(r||n)}})();static \u0275cmp=(function(){function e(i,r){}return R({type:n,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(r,a){r&2&&(Xt("id",a._config.id),K("aria-modal",a._config.ariaModal)("role",a._config.role)("aria-labelledby",a._config.ariaLabel?null:a._ariaLabelledByQueue[0])("aria-label",a._config.ariaLabel)("aria-describedby",a._config.ariaDescribedBy||null),j("_mat-animation-noopable",!a._animationsEnabled)("mat-mdc-dialog-container-with-actions",a._actionSectionCount>0))},features:[Me],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(r,a){r&1&&(_(0,"div",0)(1,"div",1),Ut(2,e,0,0,"ng-template",2),x()())},dependencies:[Hr],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--%NS%mat-dialog-container-max-width, 560px);
  min-width: var(--%NS%mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--%NS%mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--%NS%mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--%NS%mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--%NS%mat-dialog-container-elevation-shadow, none);
  border-radius: var(--%NS%mat-dialog-container-shape, var(--%NS%mat-sys-corner-extra-large, 4px));
  background-color: var(--%NS%mat-dialog-container-color, var(--%NS%mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--%NS%mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--%NS%mat-dialog-subhead-color, var(--%NS%mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--%NS%mat-dialog-subhead-font, var(--%NS%mat-sys-headline-small-font, inherit));
  line-height: var(--%NS%mat-dialog-subhead-line-height, var(--%NS%mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-subhead-size, var(--%NS%mat-sys-headline-small-size, 1rem));
  font-weight: var(--%NS%mat-dialog-subhead-weight, var(--%NS%mat-sys-headline-small-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-subhead-tracking, var(--%NS%mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--%NS%mat-dialog-supporting-text-color, var(--%NS%mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--%NS%mat-dialog-supporting-text-font, var(--%NS%mat-sys-body-medium-font, inherit));
  line-height: var(--%NS%mat-dialog-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--%NS%mat-dialog-supporting-text-size, var(--%NS%mat-sys-body-medium-size, 1rem));
  font-weight: var(--%NS%mat-dialog-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight, 400));
  letter-spacing: var(--%NS%mat-dialog-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--%NS%mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--%NS%mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--%NS%mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})})()}return n})(),FM="--mat-dialog-transition-duration";function LM(n){return n==null?null:typeof n=="number"?n:n.endsWith("ms")?hi(n.substring(0,n.length-2)):n.endsWith("s")?hi(n.substring(0,n.length-1))*1e3:n==="0"?0:null}var Mh=(function(n){return n[n.OPEN=0]="OPEN",n[n.CLOSING=1]="CLOSING",n[n.CLOSED=2]="CLOSED",n})(Mh||{}),sy=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Si(1);_beforeClosed=new Si(1);_result;_closeFallbackTimeout;_state=Mh.OPEN;_closeInteractionType;constructor(t,e,i){this._ref=t,this._config=e,this._containerInstance=i,this.disableClose=e.disableClose,this.id=t.id,t.addPanelClass("mat-mdc-dialog-panel"),i._animationStateChanged.pipe(Ie(r=>r.state==="opened"),vt(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),i._animationStateChanged.pipe(Ie(r=>r.state==="closed"),vt(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),t.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),en(this.backdropClick(),this.keydownEvents().pipe(Ie(r=>r.keyCode===27&&!this.disableClose&&!on(r)))).subscribe(r=>{this.disableClose||(r.preventDefault(),Uz(this,r.type==="keydown"?"keyboard":"mouse"))})}close(t){let e=this._config.closePredicate;e&&!e(t,this._config,this.componentInstance)||(this._result=t,this._containerInstance._animationStateChanged.pipe(Ie(i=>i.state==="closing"),vt(1)).subscribe(i=>{this._beforeClosed.next(t),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),i.totalTime+100)}),this._state=Mh.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(t){let e=this._ref.config.positionStrategy;return t&&(t.left||t.right)?t.left?e.left(t.left):e.right(t.right):e.centerHorizontally(),t&&(t.top||t.bottom)?t.top?e.top(t.top):e.bottom(t.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(t="",e=""){return this._ref.updateSize(t,e),this}addPanelClass(t){return this._ref.addPanelClass(t),this}removePanelClass(t){return this._ref.removePanelClass(t),this}getState(){return this._state}_finishDialogClose(){this._state=Mh.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Uz(n,t,e){return n._closeInteractionType=t,n.close(e)}var $z=new g("MatMdcDialogData"),Gz=new g("mat-mdc-dialog-default-options"),Wz=new g("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let n=u(z);return()=>es(n)}}),qz=(()=>{class n{_defaultOptions=u(Gz,{optional:!0});_scrollStrategy=u(Wz);_parentDialog=u(n,{optional:!0,skipSelf:!0});_idGenerator=u($e);_injector=u(z);_dialog=u(oy);_animationsDisabled=Ve();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new S;_afterOpenedAtThisLevel=new S;dialogConfigClass=Nh;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=ei(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(kt(void 0)));constructor(){this._dialogRefConstructor=sy,this._dialogContainerType=Hz,this._dialogDataToken=$z}open(e,i){let r;i=v(v({},this._defaultOptions||new Nh),i),i.id=i.id||this._idGenerator.getId("mat-mdc-dialog-"),i.scrollStrategy=i.scrollStrategy||this._scrollStrategy();let a=this._dialog.open(e,te(v({},i),{positionStrategy:Ur(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||i.enterAnimationDuration?.toLocaleString()==="0"||i.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:i},{provide:qr,useValue:i}]},templateContext:()=>({dialogRef:r}),providers:(o,s,l)=>(r=new this._dialogRefConstructor(o,i,l),r.updatePosition(i?.position),[{provide:this._dialogContainerType,useValue:l},{provide:this._dialogDataToken,useValue:s.data},{provide:this._dialogRefConstructor,useValue:r},{provide:Ka,useValue:null}])}));return r.componentRef=a.componentRef,r.componentInstance=a.componentInstance,this.openDialogs.push(r),this.afterOpened.next(r),r.afterClosed().subscribe(()=>{let o=this.openDialogs.indexOf(r);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||this._getAfterAllClosed().next())}),r}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(i=>i.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let i=e.length;for(;i--;)e[i].close()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=M({token:n,factory:n.\u0275fac})}return n})();var ly=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:[qz],imports:[RM,Ln,re]})}return n})();var cy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var Th=(()=>{class n{labelPosition="after";static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){return R({type:n,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(r,a){r&2&&j("mdc-form-field--align-end",a.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(r,a){r&1&&(Se(),W(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var dy={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},Kz=new g("mat-checkbox-default-options",{providedIn:"root",factory:()=>dy}),ln=(function(n){return n[n.Init=0]="Init",n[n.Checked=1]="Checked",n[n.Unchecked=2]="Unchecked",n[n.Indeterminate=3]="Indeterminate",n})(ln||{}),my=class{source;checked},Yz=(()=>{class n{_elementRef=u(U);_changeDetectorRef=u(Ae);_ngZone=u(T);_animationsDisabled=Ve();_options=u(Kz,{optional:!0});_injector=u(z);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let i=new my;return i.source=this,i.checked=e,i}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new Q;indeterminateChange=new Q;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=ln.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){u(Xe).load(hn);let e=u(new Rn("tabindex"),{optional:!0});this._options=this._options||dy,this.color=this._options.color||dy.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=u($e).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(Qo,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let i=e!=this._indeterminate();this._indeterminate.set(e),i&&(e?this._transitionCheckState(ln.Indeterminate):this._transitionCheckState(this.checked?ln.Checked:ln.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=be(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let i=this._currentCheckState,r=this._getAnimationTargetElement();if(!(i===e||!r)&&(this._currentAnimationClass&&r.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(i,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){r.classList.add(this._currentAnimationClass);let a=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{r.classList.remove(a)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!=="noop"?(this.indeterminate&&e!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?ln.Checked:ln.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,i){if(this._animationsDisabled)return"";switch(e){case ln.Init:if(i===ln.Checked)return this._animationClasses.uncheckedToChecked;if(i==ln.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case ln.Unchecked:return i===ln.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case ln.Checked:return i===ln.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case ln.Indeterminate:return i===ln.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(e){let i=this._inputElement;i&&(i.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(e){e.target&&this._inputElement&&e.target!==this._inputElement.nativeElement&&e.stopPropagation()}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["input"],i=["*"];return R({type:n,selectors:[["mat-checkbox"]],viewQuery:function(a,o){if(a&1&&Fe(e,5),a&2){let s;B(s=V())&&(o._inputElement=s.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(a,o){a&2&&(Xt("id",o.id),K("tabindex",null)("aria-label",null)("aria-labelledby",null),It(o.color?"mat-"+o.color:"mat-accent"),j("_mat-animation-noopable",o._animationsDisabled)("mdc-checkbox--disabled",o.disabled)("mat-mdc-checkbox-disabled",o.disabled)("mat-mdc-checkbox-checked",o.checked)("mat-mdc-checkbox-disabled-interactive",o.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",H],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",H],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",H],tabIndex:[2,"tabIndex","tabIndex",r=>r==null?void 0:Ft(r)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",H],checked:[2,"checked","checked",H],disabled:[2,"disabled","disabled",H],indeterminate:[2,"indeterminate","indeterminate",H]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Le([{provide:tc,useExisting:Kt(()=>n),multi:!0},{provide:La,useExisting:n,multi:!0}]),Qe],ngContentSelectors:i,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition","for"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-internal-form-field-label","mdc-label"]],template:function(a,o){if(a&1&&(Se(),_(0,"label",3),ee("click",function(l){return o._preventBubblingFromLabel(l)}),_(1,"span",4,0),J(3,"span",5),_(4,"input",6,1),ee("blur",function(){return o._onBlur()})("click",function(){return o._onInputClick()})("change",function(l){return o._onInteractionEvent(l)}),x(),J(6,"span",7),_(7,"span",8),Ht(),_(8,"svg",9),J(9,"path",10),x(),Pr(),J(10,"span",11),x(),J(11,"span",12),x(),_(12,"span",13,2),W(14),x()()),a&2){let s=mt(2);he("labelPosition",o.labelPosition)("for",o.inputId),C(4),j("mdc-checkbox--selected",o.checked),he("checked",o.checked)("indeterminate",o.indeterminate)("disabled",o.disabled&&!o.disabledInteractive)("id",o.inputId)("required",o.required)("tabIndex",o.disabled&&!o.disabledInteractive?-1:o.tabIndex),K("aria-label",o.ariaLabel||null)("aria-labelledby",o.ariaLabelledby)("aria-describedby",o.ariaDescribedby)("aria-checked",o.indeterminate?"mixed":null)("aria-controls",o.ariaControls)("aria-disabled",o.disabled&&o.disabledInteractive?!0:null)("aria-expanded",o.ariaExpanded)("aria-owns",o.ariaOwns)("name",o.name)("value",o.value),C(7),he("matRippleTrigger",s)("matRippleDisabled",o.disableRipple||o.disabled)("matRippleCentered",!0)}},dependencies:[zr,Th],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-checkbox-state-layer-size, 40px);
  height: var(--%NS%mat-checkbox-state-layer-size, 40px);
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
    color: GrayText;
  }
}
.mat-mdc-checkbox .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-checkbox-touch-target-size, 48px);
  width: var(--%NS%mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})(),uy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Yz,re]})}return n})();var hy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[re]})}return n})();var py=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[hy,re,hy]})}return n})();var Qz=new g("MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS",{providedIn:"root",factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})}),Zz=new g("MatButtonToggleGroup");var fy=class{source;value;constructor(t,e){this.source=t,this.value=e}};var Xz=(()=>{class n{_changeDetectorRef=u(Ae);_elementRef=u(U);_focusMonitor=u(Pn);_idGenerator=u($e);_animationDisabled=Ve();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new Q;constructor(){u(Xe).load(hn);let e=u(Zz,{optional:!0}),i=u(new Rn("tabindex"),{optional:!0})||"",r=u(Qz,{optional:!0});this._tabIndex=be(parseInt(i)||0),this.buttonToggleGroup=e,this._appearance=r&&r.appearance?r.appearance:"standard",this._disabledInteractive=r?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId("mat-button-toggle-"),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add("mat-button-toggle-animations-enabled"),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let i=this.buttonToggleGroup._buttonToggles.find(r=>r.tabIndex===0);i&&(i.tabIndex=-1),this.tabIndex=0}this.change.emit(new fy(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["button"],i=["*"];function r(a,o){if(a&1&&(_(0,"div",2),J(1,"mat-pseudo-checkbox",6),x()),a&2){let s=xe();C(),he("disabled",s.disabled)}}return R({type:n,selectors:[["mat-button-toggle"]],viewQuery:function(o,s){if(o&1&&Fe(e,5),o&2){let l;B(l=V())&&(s._buttonElement=l.first)}},hostAttrs:["role","presentation",1,"mat-button-toggle"],hostVars:14,hostBindings:function(o,s){o&1&&ee("focus",function(){return s.focus()}),o&2&&(K("aria-label",null)("aria-labelledby",null)("id",s.id)("name",null),j("mat-button-toggle-standalone",!s.buttonToggleGroup)("mat-button-toggle-checked",s.checked)("mat-button-toggle-disabled",s.disabled)("mat-button-toggle-disabled-interactive",s.disabledInteractive)("mat-button-toggle-appearance-standard",s.appearance==="standard"))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],id:"id",name:"name",value:"value",tabIndex:"tabIndex",disableRipple:[2,"disableRipple","disableRipple",H],appearance:"appearance",checked:[2,"checked","checked",H],disabled:[2,"disabled","disabled",H],disabledInteractive:[2,"disabledInteractive","disabledInteractive",H]},outputs:{change:"change"},exportAs:["matButtonToggle"],ngContentSelectors:i,decls:7,vars:13,consts:[["button",""],["type","button",1,"mat-button-toggle-button","mat-focus-indicator",3,"click","id","disabled"],[1,"mat-button-toggle-checkbox-wrapper"],[1,"mat-button-toggle-label-content"],[1,"mat-button-toggle-focus-overlay"],["matRipple","",1,"mat-button-toggle-ripple",3,"matRippleTrigger","matRippleDisabled"],["state","checked","aria-hidden","true","appearance","minimal",3,"disabled"]],template:function(o,s){if(o&1&&(Se(),_(0,"button",1,0),ee("click",function(){return s._onButtonClick()}),le(2,r,2,1,"div",2),_(3,"span",3),W(4),x()(),J(5,"span",4)(6,"span",5)),o&2){let l=mt(1);he("id",s.buttonId)("disabled",s.disabled&&!s.disabledInteractive||null),K("role",s.isSingleSelector()?"radio":"button")("tabindex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("aria-pressed",s.isSingleSelector()?null:s.checked)("aria-checked",s.isSingleSelector()?s.checked:null)("name",s._getButtonName())("aria-label",s.ariaLabel)("aria-labelledby",s.ariaLabelledby)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),C(2),ce(s.buttonToggleGroup&&(!s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideSingleSelectionIndicator||s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),C(4),he("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)}},dependencies:[zr,Ch],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})(),gy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[Xz,re]})}return n})();var Jz=new g("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),Ah=class{source;checked;constructor(t,e){this.source=t,this.checked=e}},ej=(()=>{class n{_elementRef=u(U);_focusMonitor=u(Pn);_changeDetectorRef=u(Ae);defaults=u(Jz);_injector=u(z);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Ah(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=Ve();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Q;toggleChange=new Q;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){u(Xe).load(hn);let e=u(new Rn("tabindex"),{optional:!0}),i=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=i.color||"accent",this.id=this._uniqueId=u($e).getId("mat-mdc-slide-toggle-"),this.hideIcon=i.hideIcon??!1,this.disabledInteractive=i.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngOnInit(){this._signalFormField=this._injector.get(Qo,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e==="keyboard"||e==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Ah(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=(function(){let e=["switch"],i=["*"];function r(a,o){a&1&&(_(0,"span",11),Ht(),_(1,"svg",13),J(2,"path",14),x(),_(3,"svg",15),J(4,"path",16),x()())}return R({type:n,selectors:[["mat-slide-toggle"]],viewQuery:function(o,s){if(o&1&&Fe(e,5),o&2){let l;B(l=V())&&(s._switchElement=l.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:15,hostBindings:function(o,s){o&2&&(Xt("id",s.id),K("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),It(s.color?"mat-"+s.color:""),j("mat-mdc-slide-toggle-focused",s._focused)("mat-mdc-slide-toggle-checked",s.checked)("mat-slide-toggle-full-width",s.fullWidth)("_mat-animation-noopable",s._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",H],color:"color",disabled:[2,"disabled","disabled",H],fullWidth:[2,"fullWidth","fullWidth",H],disableRipple:[2,"disableRipple","disableRipple",H],tabIndex:[2,"tabIndex","tabIndex",a=>a==null?0:Ft(a)],checked:[2,"checked","checked",H],hideIcon:[2,"hideIcon","hideIcon",H],disabledInteractive:[2,"disabledInteractive","disabledInteractive",H]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[Le([{provide:tc,useExisting:Kt(()=>n),multi:!0},{provide:La,useExisting:n,multi:!0}]),Qe],ngContentSelectors:i,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(o,s){if(o&1&&(Se(),_(0,"div",1)(1,"button",2,0),ee("click",function(){return s._handleClick()}),J(3,"div",3)(4,"span",4),_(5,"span",5)(6,"span",6)(7,"span",7),J(8,"span",8),x(),_(9,"span",9),J(10,"span",10),x(),le(11,r,5,0,"span",11),x()()(),_(12,"label",12),ee("click",function(c){return c.stopPropagation()}),W(13),x()()),o&2){let l=mt(2);he("labelPosition",s.labelPosition),C(),j("mdc-switch--selected",s.checked)("mdc-switch--unselected",!s.checked)("mdc-switch--checked",s.checked)("mdc-switch--disabled",s.disabled)("mat-mdc-slide-toggle-disabled-interactive",s.disabledInteractive),he("tabIndex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("disabled",s.disabled&&!s.disabledInteractive),K("id",s.buttonId)("name",s.name)("aria-label",s.ariaLabel)("aria-labelledby",s._getAriaLabelledBy())("aria-describedby",s.ariaDescribedby)("aria-required",s.required||null)("aria-checked",s.checked)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),C(9),he("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)("matRippleCentered",!0),C(),ce(s.hideIcon?-1:11),C(),he("for",s.buttonId),K("id",s._labelId)}},dependencies:[zr,Th],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})(),by=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({imports:[ej,re]})}return n})();var vy=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({})}return n})();var tj=[Fo,Sh,Pv,Hl,sv,uv,Lv,Dv,Uv,Hl,Ev,Wr,R_,F_,L_,j_,X_,J_,ty,ny,iy,Ov,nc,ly,cy,uy,py,gy,by,vy],BM=(()=>{class n{static{this.\u0275fac=function(i){return new(i||n)}}static{this.\u0275mod=I({type:n})}static{this.\u0275inj=E({imports:[tj,Fo,Sh,Pv,Hl,sv,uv,Lv,Dv,Uv,Hl,Ev,Wr,R_,F_,L_,j_,X_,J_,ty,ny,iy,Ov,nc,ly,cy,uy,py,gy,by,vy]})}}return n})();var Ce=(function(n){return n[n.State=0]="State",n[n.Transition=1]="Transition",n[n.Sequence=2]="Sequence",n[n.Group=3]="Group",n[n.Animate=4]="Animate",n[n.Keyframes=5]="Keyframes",n[n.Style=6]="Style",n[n.Trigger=7]="Trigger",n[n.Reference=8]="Reference",n[n.AnimateChild=9]="AnimateChild",n[n.AnimateRef=10]="AnimateRef",n[n.Query=11]="Query",n[n.Stagger=12]="Stagger",n})(Ce||{}),vi="*";function VM(n,t=null){return{type:Ce.Sequence,steps:n,options:t}}function _y(n){return{type:Ce.Style,styles:n,offset:null}}var _r=class{_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_originalOnDoneFns=[];_originalOnStartFns=[];_started=!1;_destroyed=!1;_finished=!1;_position=0;parentPlayer=null;totalTime;constructor(t=0,e=0){this.totalTime=t+e}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(t=>t()),this._onDoneFns=[])}onStart(t){this._originalOnStartFns.push(t),this._onStartFns.push(t)}onDone(t){this._originalOnDoneFns.push(t),this._onDoneFns.push(t)}onDestroy(t){this._onDestroyFns.push(t)}hasStarted(){return this._started}init(){}play(){this.hasStarted()||(this._onStart(),this.triggerMicrotask()),this._started=!0}triggerMicrotask(){queueMicrotask(()=>this._onFinish())}_onStart(){this._onStartFns.forEach(t=>t()),this._onStartFns=[]}pause(){}restart(){}finish(){this._onFinish()}destroy(){this._destroyed||(this._destroyed=!0,this.hasStarted()||this._onStart(),this.finish(),this._onDestroyFns.forEach(t=>t()),this._onDestroyFns=[])}reset(){this._started=!1,this._finished=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}setPosition(t){this._position=this.totalTime?t*this.totalTime:1}getPosition(){return this.totalTime?this._position/this.totalTime:1}triggerCallback(t){let e=t=="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},_s=class{_onDoneFns=[];_onStartFns=[];_finished=!1;_started=!1;_destroyed=!1;_onDestroyFns=[];parentPlayer=null;totalTime=0;players;constructor(t){this.players=t;let e=0,i=0,r=0,a=this.players.length;a==0?queueMicrotask(()=>this._onFinish()):this.players.forEach(o=>{o.onDone(()=>{++e==a&&this._onFinish()}),o.onDestroy(()=>{++i==a&&this._onDestroy()}),o.onStart(()=>{++r==a&&this._onStart()})}),this.totalTime=this.players.reduce((o,s)=>Math.max(o,s.totalTime),0)}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(t=>t()),this._onDoneFns=[])}init(){this.players.forEach(t=>t.init())}onStart(t){this._onStartFns.push(t)}_onStart(){this.hasStarted()||(this._started=!0,this._onStartFns.forEach(t=>t()),this._onStartFns=[])}onDone(t){this._onDoneFns.push(t)}onDestroy(t){this._onDestroyFns.push(t)}hasStarted(){return this._started}play(){this.parentPlayer||this.init(),this._onStart(),this.players.forEach(t=>t.play())}pause(){this.players.forEach(t=>t.pause())}restart(){this.players.forEach(t=>t.restart())}finish(){this._onFinish(),this.players.forEach(t=>t.finish())}destroy(){this._onDestroy()}_onDestroy(){this._destroyed||(this._destroyed=!0,this._onFinish(),this.players.forEach(t=>t.destroy()),this._onDestroyFns.forEach(t=>t()),this._onDestroyFns=[])}reset(){this.players.forEach(t=>t.reset()),this._destroyed=!1,this._finished=!1,this._started=!1}setPosition(t){let e=t*this.totalTime;this.players.forEach(i=>{let r=i.totalTime?Math.min(1,e/i.totalTime):1;i.setPosition(r)})}getPosition(){let t=this.players.reduce((e,i)=>e===null||i.totalTime>e.totalTime?i:e,null);return t!=null?t.getPosition():0}beforeDestroy(){this.players.forEach(t=>{t.beforeDestroy&&t.beforeDestroy()})}triggerCallback(t){let e=t=="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},Nc="!";function zM(n){return new y(3e3,!1)}function nj(){return new y(3100,!1)}function ij(){return new y(3101,!1)}function rj(n){return new y(3001,!1)}function aj(n){return new y(3003,!1)}function oj(n){return new y(3004,!1)}function HM(n,t){return new y(3005,!1)}function UM(){return new y(3006,!1)}function $M(){return new y(3007,!1)}function GM(n,t){return new y(3008,!1)}function WM(n){return new y(3002,!1)}function qM(n,t,e,i,r){return new y(3010,!1)}function KM(){return new y(3011,!1)}function YM(){return new y(3012,!1)}function QM(){return new y(3200,!1)}function ZM(){return new y(3202,!1)}function XM(){return new y(3013,!1)}function JM(n){return new y(3014,!1)}function eN(n){return new y(3015,!1)}function tN(n){return new y(3016,!1)}function nN(n,t){return new y(3404,!1)}function sj(n){return new y(3502,!1)}function iN(n){return new y(3503,!1)}function rN(){return new y(3300,!1)}function aN(n){return new y(3504,!1)}function oN(n){return new y(3301,!1)}function sN(n,t){return new y(3302,!1)}function lN(n){return new y(3303,!1)}function cN(n,t){return new y(3400,!1)}function dN(n){return new y(3401,!1)}function mN(n){return new y(3402,!1)}function uN(n,t){return new y(3505,!1)}function yr(n){switch(n.length){case 0:return new _r;case 1:return n[0];default:return new _s(n)}}function Sy(n,t,e=new Map,i=new Map){let r=[],a=[],o=-1,s=null;if(t.forEach(l=>{let c=l.get("offset"),d=c==o,m=d&&s||new Map;l.forEach((p,h)=>{let f=h,b=p;if(h!=="offset")switch(f=n.normalizePropertyName(f,r),b){case Nc:b=e.get(h);break;case vi:b=i.get(h);break;default:b=n.normalizeStyleValue(h,f,b,r);break}m.set(f,b)}),d||a.push(m),s=m,o=c}),r.length)throw sj(r);return a}function Rh(n,t,e,i){switch(t){case"start":n.onStart(()=>i(e&&yy(e,"start",n)));break;case"done":n.onDone(()=>i(e&&yy(e,"done",n)));break;case"destroy":n.onDestroy(()=>i(e&&yy(e,"destroy",n)));break}}function yy(n,t,e){let i=e.totalTime,r=!!e.disabled,a=Oh(n.element,n.triggerName,n.fromState,n.toState,t||n.phaseName,i??n.totalTime,r),o=n._data;return o!=null&&(a._data=o),a}function Oh(n,t,e,i,r="",a=0,o){return{element:n,triggerName:t,fromState:e,toState:i,phaseName:r,totalTime:a,disabled:!!o}}function Dn(n,t,e){let i=n.get(t);return i||n.set(t,i=e),i}function Cy(n){let t=n.indexOf(":"),e=n.substring(1,t),i=n.slice(t+1);return[e,i]}var lj=typeof document>"u"?null:document.documentElement;function Ph(n){let t=n.parentNode||n.host||null;return t===lj?null:t}function cj(n){return n.substring(1,6)=="ebkit"}var Ya=null,jM=!1;function hN(n){Ya||(Ya=dj()||{},jM=Ya.style?"WebkitAppearance"in Ya.style:!1);let t=!0;return Ya.style&&!cj(n)&&(t=n in Ya.style,!t&&jM&&(t="Webkit"+n.charAt(0).toUpperCase()+n.slice(1)in Ya.style)),t}function dj(){return typeof document<"u"?document.body:null}function ky(n,t){for(;t;){if(t===n)return!0;t=Ph(t)}return!1}function Dy(n,t,e){if(e)return Array.from(n.querySelectorAll(t));let i=n.querySelector(t);return i?[i]:[]}var mj=1e3,Ey="{{",uj="}}",Iy="ng-enter",Fh="ng-leave",Tc="ng-trigger",Ac=".ng-trigger",My="ng-animating",Lh=".ng-animating";function Ui(n){if(typeof n=="number")return n;let t=n.match(/^(-?[\.\d]+)(m?s)/);return!t||t.length<2?0:wy(parseFloat(t[1]),t[2])}function wy(n,t){return t==="s"?n*mj:n}function Rc(n,t,e){return typeof n=="object"&&n!==null&&Object.hasOwn(n,"duration")?n:pj(n,t,e)}var hj=/^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i;function pj(n,t,e){let i,r=0,a="";if(typeof n=="string"){let o=n.match(hj);if(o===null)return t.push(zM(n)),{duration:0,delay:0,easing:""};i=wy(parseFloat(o[1]),o[2]);let s=o[3];s!=null&&(r=wy(parseFloat(s),o[4]));let l=o[5];l&&(a=l)}else i=n;if(!e){let o=!1,s=t.length;i<0&&(t.push(nj()),o=!0),r<0&&(t.push(ij()),o=!0),o&&t.splice(s,0,zM(n))}return{duration:i,delay:r,easing:a}}function pN(n){return n.length?n[0]instanceof Map?n:n.map(t=>new Map(Object.entries(t))):[]}function _i(n,t,e){t.forEach((i,r)=>{let a=Bh(r);e&&!e.has(r)&&e.set(r,n.style[a]),n.style[a]=i})}function Kr(n,t){t.forEach((e,i)=>{let r=Bh(i);n.style[r]=""})}function ys(n){return Array.isArray(n)?n.length==1?n[0]:VM(n):n}function fN(n,t,e){let i=t.params||{},r=Ny(n);r.length&&r.forEach(a=>{Object.hasOwn(i,a)||e.push(rj(a))})}var xy=new RegExp(`${Ey}\\s*(.+?)\\s*${uj}`,"g");function Ny(n){let t=[];if(typeof n=="string"){let e;for(;e=xy.exec(n);)t.push(e[1]);xy.lastIndex=0}return t}function ws(n,t,e){let i=`${n}`,r=i.replace(xy,(a,o)=>{let s=t[o];return s==null&&(e.push(aj(o)),s=""),s.toString()});return r==i?n:r}var fj=/-+([a-z0-9])/g;function Bh(n){return n.replace(fj,(...t)=>t[1].toUpperCase())}function gN(n,t){return n===0||t===0}function bN(n,t,e){if(e.size&&t.length){let i=t[0],r=[];if(e.forEach((a,o)=>{i.has(o)||r.push(o),i.set(o,a)}),r.length)for(let a=1;a<t.length;a++){let o=t[a];r.forEach(s=>o.set(s,Vh(n,s)))}}return t}function En(n,t,e){switch(t.type){case Ce.Trigger:return n.visitTrigger(t,e);case Ce.State:return n.visitState(t,e);case Ce.Transition:return n.visitTransition(t,e);case Ce.Sequence:return n.visitSequence(t,e);case Ce.Group:return n.visitGroup(t,e);case Ce.Animate:return n.visitAnimate(t,e);case Ce.Keyframes:return n.visitKeyframes(t,e);case Ce.Style:return n.visitStyle(t,e);case Ce.Reference:return n.visitReference(t,e);case Ce.AnimateChild:return n.visitAnimateChild(t,e);case Ce.AnimateRef:return n.visitAnimateRef(t,e);case Ce.Query:return n.visitQuery(t,e);case Ce.Stagger:return n.visitStagger(t,e);default:throw oj(t.type)}}function Vh(n,t){return window.getComputedStyle(n)[t]}var qy=(()=>{class n{validateStyleProperty(e){return hN(e)}containsElement(e,i){return ky(e,i)}getParentElement(e){return Ph(e)}query(e,i,r){return Dy(e,i,r)}computeStyle(e,i,r){return r||""}animate(e,i,r,a,o,s=[],l){return new _r(r,a)}static \u0275fac=function(i){return new(i||n)};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})(),Ss=class{static NOOP=new qy},Cs=class{};var gj=new Set(["width","height","minWidth","minHeight","maxWidth","maxHeight","left","top","bottom","right","fontSize","outlineWidth","outlineOffset","paddingTop","paddingLeft","paddingBottom","paddingRight","marginTop","marginLeft","marginBottom","marginRight","borderRadius","borderWidth","borderTopWidth","borderLeftWidth","borderRightWidth","borderBottomWidth","textIndent","perspective"]),$h=class extends Cs{normalizePropertyName(t,e){return Bh(t)}normalizeStyleValue(t,e,i,r){let a="",o=i.toString().trim();if(gj.has(e)&&i!==0&&i!=="0")if(typeof i=="number")a="px";else{let s=i.match(/^[+-]?[\d\.]+([a-z]*)$/);s&&s[1].length==0&&r.push(HM(t,i))}return o+a}};var Gh="*";function bj(n,t){let e=[];return typeof n=="string"?n.split(/\s*,\s*/).forEach(i=>vj(i,e,t)):e.push(n),e}function vj(n,t,e){if(n[0]==":"){let l=_j(n,e);if(typeof l=="function"){t.push(l);return}n=l}let i=n.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);if(i==null||i.length<4)return e.push(eN(n)),t;let r=i[1],a=i[2],o=i[3];t.push(vN(r,o));let s=r==Gh&&o==Gh;a[0]=="<"&&!s&&t.push(vN(o,r))}function _j(n,t){switch(n){case":enter":return"void => *";case":leave":return"* => void";case":increment":return(e,i)=>parseFloat(i)>parseFloat(e);case":decrement":return(e,i)=>parseFloat(i)<parseFloat(e);default:return t.push(tN(n)),"* => *"}}var zh=new Set(["true","1"]),jh=new Set(["false","0"]);function vN(n,t){let e=zh.has(n)||jh.has(n),i=zh.has(t)||jh.has(t);return(r,a)=>{let o=n==Gh||n==r,s=t==Gh||t==a;return!o&&e&&typeof r=="boolean"&&(o=r?zh.has(n):jh.has(n)),!s&&i&&typeof a=="boolean"&&(s=a?zh.has(t):jh.has(t)),o&&s}}var IN=":self",yj=new RegExp(`s*${IN}s*,?`,"g");function MN(n,t,e,i){return new Fy(n).build(t,e,i)}var _N="",Fy=class{_driver;constructor(t){this._driver=t}build(t,e,i){let r=new Ly(e);return this._resetContextStyleTimingState(r),En(this,ys(t),r)}_resetContextStyleTimingState(t){t.currentQuerySelector=_N,t.collectedStyles=new Map,t.collectedStyles.set(_N,new Map),t.currentTime=0}visitTrigger(t,e){let i=e.queryCount=0,r=e.depCount=0,a=[],o=[];return t.name.charAt(0)=="@"&&e.errors.push(UM()),t.definitions.forEach(s=>{if(this._resetContextStyleTimingState(e),s.type==Ce.State){let l=s,c=l.name;c.toString().split(/\s*,\s*/).forEach(d=>{l.name=d,a.push(this.visitState(l,e))}),l.name=c}else if(s.type==Ce.Transition){let l=this.visitTransition(s,e);i+=l.queryCount,r+=l.depCount,o.push(l)}else e.errors.push($M())}),{type:Ce.Trigger,name:t.name,states:a,transitions:o,queryCount:i,depCount:r,options:null}}visitState(t,e){let i=this.visitStyle(t.styles,e),r=t.options&&t.options.params||null;if(i.containsDynamicStyles){let a=new Set,o=r||{};i.styles.forEach(s=>{s instanceof Map&&s.forEach(l=>{Ny(l).forEach(c=>{Object.hasOwn(o,c)||a.add(c)})})}),a.size&&e.errors.push(GM(t.name,[...a.values()]))}return{type:Ce.State,name:t.name,style:i,options:r?{params:r}:null}}visitTransition(t,e){e.queryCount=0,e.depCount=0;let i=En(this,ys(t.animation),e),r=bj(t.expr,e.errors);return{type:Ce.Transition,matchers:r,animation:i,queryCount:e.queryCount,depCount:e.depCount,options:Qa(t.options)}}visitSequence(t,e){return{type:Ce.Sequence,steps:t.steps.map(i=>En(this,i,e)),options:Qa(t.options)}}visitGroup(t,e){let i=e.currentTime,r=0,a=t.steps.map(o=>{e.currentTime=i;let s=En(this,o,e);return r=Math.max(r,e.currentTime),s});return e.currentTime=r,{type:Ce.Group,steps:a,options:Qa(t.options)}}visitAnimate(t,e){let i=Cj(t.timings,e.errors);e.currentAnimateTimings=i;let r,a=t.styles?t.styles:_y({});if(a.type==Ce.Keyframes)r=this.visitKeyframes(a,e);else{let o=t.styles,s=!1;if(!o){s=!0;let c={};i.easing&&(c.easing=i.easing),o=_y(c)}e.currentTime+=i.duration+i.delay;let l=this.visitStyle(o,e);l.isEmptyStep=s,r=l}return e.currentAnimateTimings=null,{type:Ce.Animate,timings:i,style:r,options:null}}visitStyle(t,e){let i=this._makeStyleAst(t,e);return this._validateStyleAst(i,e),i}_makeStyleAst(t,e){let i=[],r=Array.isArray(t.styles)?t.styles:[t.styles];for(let s of r)typeof s=="string"?s===vi?i.push(s):e.errors.push(WM(s)):i.push(new Map(Object.entries(s)));let a=!1,o=null;return i.forEach(s=>{if(s instanceof Map&&(s.has("easing")&&(o=s.get("easing"),s.delete("easing")),!a)){for(let l of s.values())if(l.toString().indexOf(Ey)>=0){a=!0;break}}}),{type:Ce.Style,styles:i,easing:o,offset:t.offset,containsDynamicStyles:a,options:null}}_validateStyleAst(t,e){let i=e.currentAnimateTimings,r=e.currentTime,a=e.currentTime;i&&a>0&&(a-=i.duration+i.delay),t.styles.forEach(o=>{typeof o!="string"&&o.forEach((s,l)=>{let c=e.collectedStyles.get(e.currentQuerySelector),d=c.get(l),m=!0;d&&(a!=r&&a>=d.startTime&&r<=d.endTime&&(e.errors.push(qM(l,d.startTime,d.endTime,a,r)),m=!1),a=d.startTime),m&&c.set(l,{startTime:a,endTime:r}),e.options&&fN(s,e.options,e.errors)})})}visitKeyframes(t,e){let i={type:Ce.Keyframes,styles:[],options:null};if(!e.currentAnimateTimings)return e.errors.push(KM()),i;let r=1,a=0,o=[],s=!1,l=!1,c=0,d=t.steps.map(N=>{let k=this._makeStyleAst(N,e),L=k.offset!=null?k.offset:Sj(k.styles),ve=0;return L!=null&&(a++,ve=k.offset=L),l=l||ve<0||ve>1,s=s||ve<c,c=ve,o.push(ve),k});l&&e.errors.push(YM()),s&&e.errors.push(QM());let m=t.steps.length,p=0;a>0&&a<m?e.errors.push(ZM()):a==0&&(p=r/(m-1));let h=m-1,f=e.currentTime,b=e.currentAnimateTimings,w=b.duration;return d.forEach((N,k)=>{let L=p>0?k==h?1:p*k:o[k],ve=L*w;e.currentTime=f+b.delay+ve,b.duration=ve,this._validateStyleAst(N,e),N.offset=L,i.styles.push(N)}),i}visitReference(t,e){return{type:Ce.Reference,animation:En(this,ys(t.animation),e),options:Qa(t.options)}}visitAnimateChild(t,e){return e.depCount++,{type:Ce.AnimateChild,options:Qa(t.options)}}visitAnimateRef(t,e){return{type:Ce.AnimateRef,animation:this.visitReference(t.animation,e),options:Qa(t.options)}}visitQuery(t,e){let i=e.currentQuerySelector,r=t.options||{};e.queryCount++,e.currentQuery=t;let[a,o]=wj(t.selector);e.currentQuerySelector=i.length?i+" "+a:a,Dn(e.collectedStyles,e.currentQuerySelector,new Map);let s=En(this,ys(t.animation),e);return e.currentQuery=null,e.currentQuerySelector=i,{type:Ce.Query,selector:a,limit:r.limit||0,optional:!!r.optional,includeSelf:o,animation:s,originalSelector:t.selector,options:Qa(t.options)}}visitStagger(t,e){e.currentQuery||e.errors.push(XM());let i=t.timings==="full"?{duration:0,delay:0,easing:"full"}:Rc(t.timings,e.errors,!0);return{type:Ce.Stagger,animation:En(this,ys(t.animation),e),timings:i,options:null}}};function wj(n){let t=!!n.split(/\s*,\s*/).find(e=>e==IN);return t&&(n=n.replace(yj,"")),n=n.replace(/@\*/g,Ac).replace(/@\w+/g,e=>Ac+"-"+e.slice(1)).replace(/:animating/g,Lh),[n,t]}function xj(n){return n?v({},n):null}var Ly=class{errors;queryCount=0;depCount=0;currentTransition=null;currentQuery=null;currentQuerySelector=null;currentAnimateTimings=null;currentTime=0;collectedStyles=new Map;options=null;unsupportedCSSPropertiesFound=new Set;constructor(t){this.errors=t}};function Sj(n){if(typeof n=="string")return null;let t=null;if(Array.isArray(n))n.forEach(e=>{if(e instanceof Map&&e.has("offset")){let i=e;t=parseFloat(i.get("offset")),i.delete("offset")}});else if(n instanceof Map&&n.has("offset")){let e=n;t=parseFloat(e.get("offset")),e.delete("offset")}return t}function Cj(n,t){if(typeof n=="object"&&n!==null&&Object.hasOwn(n,"duration"))return n;if(typeof n=="number"){let a=Rc(n,t).duration;return Ty(a,0,"")}let e=n;if(e.split(/\s+/).some(a=>a.charAt(0)=="{"&&a.charAt(1)=="{")){let a=Ty(0,0,"");return a.dynamic=!0,a.strValue=e,a}let r=Rc(e,t);return Ty(r.duration,r.delay,r.easing)}function Qa(n){return n?(n=v({},n),n.params&&(n.params=xj(n.params))):n={},n}function Ty(n,t,e){return{duration:n,delay:t,easing:e}}function Ky(n,t,e,i,r,a,o=null,s=!1){return{type:1,element:n,keyframes:t,preStyleProps:e,postStyleProps:i,duration:r,delay:a,totalTime:r+a,easing:o,subTimeline:s}}var Pc=class{_map=new Map;get(t){return this._map.get(t)||[]}append(t,e){let i=this._map.get(t);i||this._map.set(t,i=[]),i.push(...e)}has(t){return this._map.has(t)}clear(){this._map.clear()}},kj=1,Dj=":enter",Ej=new RegExp(Dj,"g"),Ij=":leave",Mj=new RegExp(Ij,"g");function NN(n,t,e,i,r,a=new Map,o=new Map,s,l,c=[]){return new By().buildKeyframes(n,t,e,i,r,a,o,s,l,c)}var By=class{buildKeyframes(t,e,i,r,a,o,s,l,c,d=[]){c=c||new Pc;let m=new Vy(t,e,c,r,a,d,[]);m.options=l;let p=l.delay?Ui(l.delay):0;m.currentTimeline.delayNextStep(p),m.currentTimeline.setStyles([o],null,m.errors,l),En(this,i,m);let h=m.timelines.filter(f=>f.containsAnimation());if(h.length&&s.size){let f;for(let b=h.length-1;b>=0;b--){let w=h[b];if(w.element===e){f=w;break}}f&&!f.allowOnlyTimelineStyles()&&f.setStyles([s],null,m.errors,l)}return h.length?h.map(f=>f.buildKeyframes()):[Ky(e,[],[],[],0,p,"",!1)]}visitTrigger(t,e){}visitState(t,e){}visitTransition(t,e){}visitAnimateChild(t,e){let i=e.subInstructions.get(e.element);if(i){let r=e.createSubContext(t.options),a=e.currentTimeline.currentTime,o=this._visitSubInstructions(i,r,r.options);a!=o&&e.transformIntoNewTimeline(o)}e.previousNode=t}visitAnimateRef(t,e){let i=e.createSubContext(t.options);i.transformIntoNewTimeline(),this._applyAnimationRefDelays([t.options,t.animation.options],e,i),this.visitReference(t.animation,i),e.transformIntoNewTimeline(i.currentTimeline.currentTime),e.previousNode=t}_applyAnimationRefDelays(t,e,i){for(let r of t){let a=r?.delay;if(a){let o=typeof a=="number"?a:Ui(ws(a,r?.params??{},e.errors));i.delayNextStep(o)}}}_visitSubInstructions(t,e,i){let a=e.currentTimeline.currentTime,o=i.duration!=null?Ui(i.duration):null,s=i.delay!=null?Ui(i.delay):null;return o!==0&&t.forEach(l=>{let c=e.appendInstructionToTimeline(l,o,s);a=Math.max(a,c.duration+c.delay)}),a}visitReference(t,e){e.updateOptions(t.options,!0),En(this,t.animation,e),e.previousNode=t}visitSequence(t,e){let i=e.subContextCount,r=e,a=t.options;if(a&&(a.params||a.delay)&&(r=e.createSubContext(a),r.transformIntoNewTimeline(),a.delay!=null)){r.previousNode.type==Ce.Style&&(r.currentTimeline.snapshotCurrentStyles(),r.previousNode=Wh);let o=Ui(a.delay);r.delayNextStep(o)}t.steps.length&&(t.steps.forEach(o=>En(this,o,r)),r.currentTimeline.applyStylesToKeyframe(),r.subContextCount>i&&r.transformIntoNewTimeline()),e.previousNode=t}visitGroup(t,e){let i=[],r=e.currentTimeline.currentTime,a=t.options&&t.options.delay?Ui(t.options.delay):0;t.steps.forEach(o=>{let s=e.createSubContext(t.options);a&&s.delayNextStep(a),En(this,o,s),r=Math.max(r,s.currentTimeline.currentTime),i.push(s.currentTimeline)}),i.forEach(o=>e.currentTimeline.mergeTimelineCollectedStyles(o)),e.transformIntoNewTimeline(r),e.previousNode=t}_visitTiming(t,e){if(t.dynamic){let i=t.strValue,r=e.params?ws(i,e.params,e.errors):i;return Rc(r,e.errors)}else return{duration:t.duration,delay:t.delay,easing:t.easing}}visitAnimate(t,e){let i=e.currentAnimateTimings=this._visitTiming(t.timings,e),r=e.currentTimeline;i.delay&&(e.incrementTime(i.delay),r.snapshotCurrentStyles());let a=t.style;a.type==Ce.Keyframes?this.visitKeyframes(a,e):(e.incrementTime(i.duration),this.visitStyle(a,e),r.applyStylesToKeyframe()),e.currentAnimateTimings=null,e.previousNode=t}visitStyle(t,e){let i=e.currentTimeline,r=e.currentAnimateTimings;!r&&i.hasCurrentStyleProperties()&&i.forwardFrame();let a=r&&r.easing||t.easing;t.isEmptyStep?i.applyEmptyStep(a):i.setStyles(t.styles,a,e.errors,e.options),e.previousNode=t}visitKeyframes(t,e){let i=e.currentAnimateTimings,r=e.currentTimeline.duration,a=i.duration,s=e.createSubContext().currentTimeline;s.easing=i.easing,t.styles.forEach(l=>{let c=l.offset||0;s.forwardTime(c*a),s.setStyles(l.styles,l.easing,e.errors,e.options),s.applyStylesToKeyframe()}),e.currentTimeline.mergeTimelineCollectedStyles(s),e.transformIntoNewTimeline(r+a),e.previousNode=t}visitQuery(t,e){let i=e.currentTimeline.currentTime,r=t.options||{},a=r.delay?Ui(r.delay):0;a&&(e.previousNode.type===Ce.Style||i==0&&e.currentTimeline.hasCurrentStyleProperties())&&(e.currentTimeline.snapshotCurrentStyles(),e.previousNode=Wh);let o=i,s=e.invokeQuery(t.selector,t.originalSelector,t.limit,t.includeSelf,!!r.optional,e.errors);e.currentQueryTotal=s.length;let l=null;s.forEach((c,d)=>{e.currentQueryIndex=d;let m=e.createSubContext(t.options,c);a&&m.delayNextStep(a),c===e.element&&(l=m.currentTimeline),En(this,t.animation,m),m.currentTimeline.applyStylesToKeyframe();let p=m.currentTimeline.currentTime;o=Math.max(o,p)}),e.currentQueryIndex=0,e.currentQueryTotal=0,e.transformIntoNewTimeline(o),l&&(e.currentTimeline.mergeTimelineCollectedStyles(l),e.currentTimeline.snapshotCurrentStyles()),e.previousNode=t}visitStagger(t,e){let i=e.parentContext,r=e.currentTimeline,a=t.timings,o=Math.abs(a.duration),s=o*(e.currentQueryTotal-1),l=o*e.currentQueryIndex;switch(a.duration<0?"reverse":a.easing){case"reverse":l=s-l;break;case"full":l=i.currentStaggerTime;break}let d=e.currentTimeline;l&&d.delayNextStep(l);let m=d.currentTime;En(this,t.animation,e),e.previousNode=t,i.currentStaggerTime=r.currentTime-m+(r.startTime-i.currentTimeline.startTime)}},Wh={},Vy=class n{_driver;element;subInstructions;_enterClassName;_leaveClassName;errors;timelines;parentContext=null;currentTimeline;currentAnimateTimings=null;previousNode=Wh;subContextCount=0;options={};currentQueryIndex=0;currentQueryTotal=0;currentStaggerTime=0;constructor(t,e,i,r,a,o,s,l){this._driver=t,this.element=e,this.subInstructions=i,this._enterClassName=r,this._leaveClassName=a,this.errors=o,this.timelines=s,this.currentTimeline=l||new qh(this._driver,e,0),s.push(this.currentTimeline)}get params(){return this.options.params}updateOptions(t,e){if(!t)return;let i=t,r=this.options;i.duration!=null&&(r.duration=Ui(i.duration)),i.delay!=null&&(r.delay=Ui(i.delay));let a=i.params;if(a){let o=r.params;o||(o=this.options.params={}),Object.keys(a).forEach(s=>{(!e||!Object.hasOwn(o,s))&&(o[s]=ws(a[s],o,this.errors))})}}_copyOptions(){let t={};if(this.options){let e=this.options.params;if(e){let i=t.params={};Object.keys(e).forEach(r=>{i[r]=e[r]})}}return t}createSubContext(t=null,e,i){let r=e||this.element,a=new n(this._driver,r,this.subInstructions,this._enterClassName,this._leaveClassName,this.errors,this.timelines,this.currentTimeline.fork(r,i||0));return a.previousNode=this.previousNode,a.currentAnimateTimings=this.currentAnimateTimings,a.options=this._copyOptions(),a.updateOptions(t),a.currentQueryIndex=this.currentQueryIndex,a.currentQueryTotal=this.currentQueryTotal,a.parentContext=this,this.subContextCount++,a}transformIntoNewTimeline(t){return this.previousNode=Wh,this.currentTimeline=this.currentTimeline.fork(this.element,t),this.timelines.push(this.currentTimeline),this.currentTimeline}appendInstructionToTimeline(t,e,i){let r={duration:e??t.duration,delay:this.currentTimeline.currentTime+(i??0)+t.delay,easing:""},a=new zy(this._driver,t.element,t.keyframes,t.preStyleProps,t.postStyleProps,r,t.stretchStartingKeyframe);return this.timelines.push(a),r}incrementTime(t){this.currentTimeline.forwardTime(this.currentTimeline.duration+t)}delayNextStep(t){t>0&&this.currentTimeline.delayNextStep(t)}invokeQuery(t,e,i,r,a,o){let s=[];if(r&&s.push(this.element),t.length>0){t=t.replace(Ej,"."+this._enterClassName),t=t.replace(Mj,"."+this._leaveClassName);let l=i!=1,c=this._driver.query(this.element,t,l);i!==0&&(c=i<0?c.slice(c.length+i,c.length):c.slice(0,i)),s.push(...c)}return!a&&s.length==0&&o.push(JM(e)),s}},qh=class n{_driver;element;startTime;_elementTimelineStylesLookup;duration=0;easing=null;_previousKeyframe=new Map;_currentKeyframe=new Map;_keyframes=new Map;_styleSummary=new Map;_localTimelineStyles=new Map;_globalTimelineStyles;_pendingStyles=new Map;_backFill=new Map;_currentEmptyStepKeyframe=null;constructor(t,e,i,r){this._driver=t,this.element=e,this.startTime=i,this._elementTimelineStylesLookup=r,this._elementTimelineStylesLookup||(this._elementTimelineStylesLookup=new Map),this._globalTimelineStyles=this._elementTimelineStylesLookup.get(e),this._globalTimelineStyles||(this._globalTimelineStyles=this._localTimelineStyles,this._elementTimelineStylesLookup.set(e,this._localTimelineStyles)),this._loadKeyframe()}containsAnimation(){switch(this._keyframes.size){case 0:return!1;case 1:return this.hasCurrentStyleProperties();default:return!0}}hasCurrentStyleProperties(){return this._currentKeyframe.size>0}get currentTime(){return this.startTime+this.duration}delayNextStep(t){let e=this._keyframes.size===1&&this._pendingStyles.size;this.duration||e?(this.forwardTime(this.currentTime+t),e&&this.snapshotCurrentStyles()):this.startTime+=t}fork(t,e){return this.applyStylesToKeyframe(),new n(this._driver,t,e||this.currentTime,this._elementTimelineStylesLookup)}_loadKeyframe(){this._currentKeyframe&&(this._previousKeyframe=this._currentKeyframe),this._currentKeyframe=this._keyframes.get(this.duration),this._currentKeyframe||(this._currentKeyframe=new Map,this._keyframes.set(this.duration,this._currentKeyframe))}forwardFrame(){this.duration+=kj,this._loadKeyframe()}forwardTime(t){this.applyStylesToKeyframe(),this.duration=t,this._loadKeyframe()}_updateStyle(t,e){this._localTimelineStyles.set(t,e),this._globalTimelineStyles.set(t,e),this._styleSummary.set(t,{time:this.currentTime,value:e})}allowOnlyTimelineStyles(){return this._currentEmptyStepKeyframe!==this._currentKeyframe}applyEmptyStep(t){t&&this._previousKeyframe.set("easing",t);for(let[e,i]of this._globalTimelineStyles)this._backFill.set(e,i||vi),this._currentKeyframe.set(e,vi);this._currentEmptyStepKeyframe=this._currentKeyframe}setStyles(t,e,i,r){e&&this._previousKeyframe.set("easing",e);let a=r&&r.params||{},o=Nj(t,this._globalTimelineStyles);for(let[s,l]of o){let c=ws(l,a,i);this._pendingStyles.set(s,c),this._localTimelineStyles.has(s)||this._backFill.set(s,this._globalTimelineStyles.get(s)??vi),this._updateStyle(s,c)}}applyStylesToKeyframe(){this._pendingStyles.size!=0&&(this._pendingStyles.forEach((t,e)=>{this._currentKeyframe.set(e,t)}),this._pendingStyles.clear(),this._localTimelineStyles.forEach((t,e)=>{this._currentKeyframe.has(e)||this._currentKeyframe.set(e,t)}))}snapshotCurrentStyles(){for(let[t,e]of this._localTimelineStyles)this._pendingStyles.set(t,e),this._updateStyle(t,e)}getFinalKeyframe(){return this._keyframes.get(this.duration)}get properties(){let t=[];for(let e in this._currentKeyframe)t.push(e);return t}mergeTimelineCollectedStyles(t){t._styleSummary.forEach((e,i)=>{let r=this._styleSummary.get(i);(!r||e.time>r.time)&&this._updateStyle(i,e.value)})}buildKeyframes(){this.applyStylesToKeyframe();let t=new Set,e=new Set,i=this._keyframes.size===1&&this.duration===0,r=[];this._keyframes.forEach((s,l)=>{let c=new Map([...this._backFill,...s]);c.forEach((d,m)=>{d===Nc?t.add(m):d===vi&&e.add(m)}),i||c.set("offset",l/this.duration),r.push(c)});let a=[...t.values()],o=[...e.values()];if(i){let s=r[0],l=new Map(s);s.set("offset",0),l.set("offset",1),r=[s,l]}return Ky(this.element,r,a,o,this.duration,this.startTime,this.easing,!1)}},zy=class extends qh{keyframes;preStyleProps;postStyleProps;_stretchStartingKeyframe;timings;constructor(t,e,i,r,a,o,s=!1){super(t,e,o.delay),this.keyframes=i,this.preStyleProps=r,this.postStyleProps=a,this._stretchStartingKeyframe=s,this.timings={duration:o.duration,delay:o.delay,easing:o.easing}}containsAnimation(){return this.keyframes.length>1}buildKeyframes(){let t=this.keyframes,{delay:e,duration:i,easing:r}=this.timings;if(this._stretchStartingKeyframe&&e){let a=[],o=i+e,s=e/o,l=new Map(t[0]);l.set("offset",0),a.push(l);let c=new Map(t[0]);c.set("offset",yN(s)),a.push(c);let d=t.length-1;for(let m=1;m<=d;m++){let p=new Map(t[m]),h=p.get("offset"),f=e+h*i;p.set("offset",yN(f/o)),a.push(p)}i=o,e=0,r="",t=a}return Ky(this.element,t,this.preStyleProps,this.postStyleProps,i,e,r,!0)}};function yN(n,t=3){let e=Math.pow(10,t-1);return Math.round(n*e)/e}function Nj(n,t){let e=new Map,i;return n.forEach(r=>{if(r==="*"){i??=t.keys();for(let a of i)e.set(a,vi)}else for(let[a,o]of r)e.set(a,o)}),e}function wN(n,t,e,i,r,a,o,s,l,c,d,m,p){return{type:0,element:n,triggerName:t,isRemovalTransition:r,fromState:e,fromStyles:a,toState:i,toStyles:o,timelines:s,queriedElements:l,preStyleProps:c,postStyleProps:d,totalTime:m,errors:p}}var Ay={},Kh=class{_triggerName;ast;_stateStyles;constructor(t,e,i){this._triggerName=t,this.ast=e,this._stateStyles=i}match(t,e,i,r){return Tj(this.ast.matchers,t,e,i,r)}buildStyles(t,e,i){let r=this._stateStyles.get("*");return t!==void 0&&(r=this._stateStyles.get(t?.toString())||r),r?r.buildStyles(e,i):new Map}build(t,e,i,r,a,o,s,l,c,d){let m=[],p=this.ast.options&&this.ast.options.params||Ay,h=s&&s.params||Ay,f=this.buildStyles(i,h,m),b=l&&l.params||Ay,w=this.buildStyles(r,b,m),N=new Set,k=new Map,L=new Map,ve=r==="void",Je={params:TN(b,p),delay:this.ast.options?.delay},ke=d?[]:NN(t,e,this.ast.animation,a,o,f,w,Je,c,m),Ge=0;return ke.forEach(nt=>{Ge=Math.max(nt.duration+nt.delay,Ge)}),m.length?wN(e,this._triggerName,i,r,ve,f,w,[],[],k,L,Ge,m):(ke.forEach(nt=>{let bt=nt.element,oe=Dn(k,bt,new Set);nt.preStyleProps.forEach(D=>oe.add(D));let Ee=Dn(L,bt,new Set);nt.postStyleProps.forEach(D=>Ee.add(D)),bt!==e&&N.add(bt)}),wN(e,this._triggerName,i,r,ve,f,w,ke,[...N.values()],k,L,Ge))}};function Tj(n,t,e,i,r){return n.some(a=>a(t,e,i,r))}function TN(n,t){let e=v({},t);return Object.entries(n).forEach(([i,r])=>{r!=null&&(e[i]=r)}),e}var jy=class{styles;defaultParams;normalizer;constructor(t,e,i){this.styles=t,this.defaultParams=e,this.normalizer=i}buildStyles(t,e){let i=new Map,r=TN(t,this.defaultParams);return this.styles.styles.forEach(a=>{typeof a!="string"&&a.forEach((o,s)=>{o&&(o=ws(o,r,e));let l=this.normalizer.normalizePropertyName(s,e);o=this.normalizer.normalizeStyleValue(s,l,o,e),i.set(s,o)})}),i}};function Aj(n,t,e){return new Hy(n,t,e)}var Hy=class{name;ast;_normalizer;transitionFactories=[];fallbackTransition;states=new Map;constructor(t,e,i){this.name=t,this.ast=e,this._normalizer=i,e.states.forEach(r=>{let a=r.options&&r.options.params||{};this.states.set(r.name,new jy(r.style,a,i))}),xN(this.states,"true","1"),xN(this.states,"false","0"),e.transitions.forEach(r=>{this.transitionFactories.push(new Kh(t,r,this.states))}),this.fallbackTransition=Rj(t,this.states)}get containsQueries(){return this.ast.queryCount>0}matchTransition(t,e,i,r){return this.transitionFactories.find(o=>o.match(t,e,i,r))||null}matchStyles(t,e,i){return this.fallbackTransition.buildStyles(t,e,i)}};function Rj(n,t,e){let i=[(o,s)=>!0],r={type:Ce.Sequence,steps:[],options:null},a={type:Ce.Transition,animation:r,matchers:i,options:null,queryCount:0,depCount:0};return new Kh(n,a,t)}function xN(n,t,e){n.has(t)?n.has(e)||n.set(e,n.get(t)):n.has(e)&&n.set(t,n.get(e))}var Oj=new Pc,Uy=class{bodyNode;_driver;_normalizer;_animations=new Map;_playersById=new Map;players=[];constructor(t,e,i){this.bodyNode=t,this._driver=e,this._normalizer=i}register(t,e){let i=[],r=[],a=MN(this._driver,e,i,r);if(i.length)throw iN(i);this._animations.set(t,a)}_buildPlayer(t,e,i){let r=t.element,a=Sy(this._normalizer,t.keyframes,e,i);return this._driver.animate(r,a,t.duration,t.delay,t.easing,[],!0)}create(t,e,i={}){let r=[],a=this._animations.get(t),o,s=new Map;if(a?(o=NN(this._driver,e,a,Iy,Fh,new Map,new Map,i,Oj,r),o.forEach(d=>{let m=Dn(s,d.element,new Map);d.postStyleProps.forEach(p=>m.set(p,null))})):(r.push(rN()),o=[]),r.length)throw aN(r);s.forEach((d,m)=>{d.forEach((p,h)=>{d.set(h,this._driver.computeStyle(m,h,vi))})});let l=o.map(d=>{let m=s.get(d.element);return this._buildPlayer(d,new Map,m)}),c=yr(l);return this._playersById.set(t,c),c.onDestroy(()=>this.destroy(t)),this.players.push(c),c}destroy(t){let e=this._getPlayer(t);e.destroy(),this._playersById.delete(t);let i=this.players.indexOf(e);i>=0&&this.players.splice(i,1)}_getPlayer(t){let e=this._playersById.get(t);if(!e)throw oN(t);return e}listen(t,e,i,r){let a=Oh(e,"","","");return Rh(this._getPlayer(t),i,a,r),()=>{}}command(t,e,i,r){if(i=="register"){this.register(t,r[0]);return}if(i=="create"){let o=r[0]||{};this.create(t,e,o);return}let a=this._getPlayer(t);switch(i){case"play":a.play();break;case"pause":a.pause();break;case"reset":a.reset();break;case"restart":a.restart();break;case"finish":a.finish();break;case"init":a.init();break;case"setPosition":a.setPosition(parseFloat(r[0]));break;case"destroy":this.destroy(t);break}}},SN="ng-animate-queued",Pj=".ng-animate-queued",Ry="ng-animate-disabled",Fj=".ng-animate-disabled",Lj="ng-star-inserted",Bj=".ng-star-inserted",Vj=[],AN={namespaceId:"",setForRemoval:!1,setForMove:!1,hasAnimation:!1,removedBeforeQueried:!1},zj={namespaceId:"",setForMove:!1,setForRemoval:!1,hasAnimation:!1,removedBeforeQueried:!0},yi="__ng_removed",Fc=class{namespaceId;value;options;get params(){return this.options.params}constructor(t,e=""){this.namespaceId=e;let i=t&&Object.hasOwn(t,"value"),r=i?t.value:t;if(this.value=Hj(r),i){let a=t,{value:o}=a,s=ep(a,["value"]);this.options=s}else this.options={};this.options.params||(this.options.params={})}absorbOptions(t){let e=t.params;if(e){let i=this.options.params;Object.keys(e).forEach(r=>{i[r]==null&&(i[r]=e[r])})}}},Oc="void",Oy=new Fc(Oc),$y=class{id;hostElement;_engine;players=[];_triggers=new Map;_queue=[];_elementListeners=new Map;_hostClassName;constructor(t,e,i){this.id=t,this.hostElement=e,this._engine=i,this._hostClassName="ng-tns-"+t,Xn(e,this._hostClassName)}listen(t,e,i,r){if(!this._triggers.has(e))throw sN(i,e);if(i==null||i.length==0)throw lN(e);if(!Uj(i))throw cN(i,e);let a=Dn(this._elementListeners,t,[]),o={name:e,phase:i,callback:r};a.push(o);let s=Dn(this._engine.statesByElement,t,new Map);return s.has(e)||(Xn(t,Tc),Xn(t,Tc+"-"+e),s.set(e,Oy)),()=>{this._engine.afterFlush(()=>{let l=a.indexOf(o);l>=0&&a.splice(l,1),this._triggers.has(e)||s.delete(e)})}}register(t,e){return this._triggers.has(t)?!1:(this._triggers.set(t,e),!0)}_getTrigger(t){let e=this._triggers.get(t);if(!e)throw dN(t);return e}trigger(t,e,i,r=!0){let a=this._getTrigger(e),o=new Lc(this.id,e,t),s=this._engine.statesByElement.get(t);s||(Xn(t,Tc),Xn(t,Tc+"-"+e),this._engine.statesByElement.set(t,s=new Map));let l=s.get(e),c=new Fc(i,this.id);if(!(i&&Object.hasOwn(i,"value"))&&l&&c.absorbOptions(l.options),s.set(e,c),l||(l=Oy),!(c.value===Oc)&&l.value===c.value){if(!Wj(l.params,c.params)){let b=[],w=a.matchStyles(l.value,l.params,b),N=a.matchStyles(c.value,c.params,b);b.length?this._engine.reportError(b):this._engine.afterFlush(()=>{Kr(t,w),_i(t,N)})}return}let p=Dn(this._engine.playersByElement,t,[]);p.forEach(b=>{b.namespaceId==this.id&&b.triggerName==e&&b.queued&&b.destroy()});let h=a.matchTransition(l.value,c.value,t,c.params),f=!1;if(!h){if(!r)return;h=a.fallbackTransition,f=!0}return this._engine.totalQueuedPlayers++,this._queue.push({element:t,triggerName:e,transition:h,fromState:l,toState:c,player:o,isFallbackTransition:f}),f||(Xn(t,SN),o.onStart(()=>{xs(t,SN)})),o.onDone(()=>{let b=this.players.indexOf(o);b>=0&&this.players.splice(b,1);let w=this._engine.playersByElement.get(t);if(w){let N=w.indexOf(o);N>=0&&w.splice(N,1)}}),this.players.push(o),p.push(o),o}deregister(t){this._triggers.delete(t),this._engine.statesByElement.forEach(e=>e.delete(t)),this._elementListeners.forEach((e,i)=>{this._elementListeners.set(i,e.filter(r=>r.name!=t))})}clearElementCache(t){this._engine.statesByElement.delete(t),this._elementListeners.delete(t);let e=this._engine.playersByElement.get(t);e&&(e.forEach(i=>i.destroy()),this._engine.playersByElement.delete(t))}_signalRemovalForInnerTriggers(t,e){let i=this._engine.driver.query(t,Ac,!0);i.forEach(r=>{if(r[yi])return;let a=this._engine.fetchNamespacesByElement(r);a.size?a.forEach(o=>o.triggerLeaveAnimation(r,e,!1,!0)):this.clearElementCache(r)}),this._engine.afterFlushAnimationsDone(()=>i.forEach(r=>this.clearElementCache(r)))}triggerLeaveAnimation(t,e,i,r){let a=this._engine.statesByElement.get(t),o=new Map;if(a){let s=[];if(a.forEach((l,c)=>{if(o.set(c,l.value),this._triggers.has(c)){let d=this.trigger(t,c,Oc,r);d&&s.push(d)}}),s.length)return this._engine.markElementAsRemoved(this.id,t,!0,e,o),i&&yr(s).onDone(()=>this._engine.processLeaveNode(t)),!0}return!1}prepareLeaveAnimationListeners(t){let e=this._elementListeners.get(t),i=this._engine.statesByElement.get(t);if(e&&i){let r=new Set;e.forEach(a=>{let o=a.name;if(r.has(o))return;r.add(o);let l=this._triggers.get(o).fallbackTransition,c=i.get(o)||Oy,d=new Fc(Oc),m=new Lc(this.id,o,t);this._engine.totalQueuedPlayers++,this._queue.push({element:t,triggerName:o,transition:l,fromState:c,toState:d,player:m,isFallbackTransition:!0})})}}removeNode(t,e){let i=this._engine;if(t.childElementCount&&this._signalRemovalForInnerTriggers(t,e),this.triggerLeaveAnimation(t,e,!0))return;let r=!1;if(i.totalAnimations){let a=i.players.length?i.playersByQueriedElement.get(t):[];if(a&&a.length)r=!0;else{let o=t;for(;o=o.parentNode;)if(i.statesByElement.get(o)){r=!0;break}}}if(this.prepareLeaveAnimationListeners(t),r)i.markElementAsRemoved(this.id,t,!1,e);else{let a=t[yi];(!a||a===AN)&&(i.afterFlush(()=>this.clearElementCache(t)),i.destroyInnerAnimations(t),i._onRemovalComplete(t,e))}}insertNode(t,e){Xn(t,this._hostClassName)}drainQueuedTransitions(t){let e=[];return this._queue.forEach(i=>{let r=i.player;if(r.destroyed)return;let a=i.element,o=this._elementListeners.get(a);o&&o.forEach(s=>{if(s.name==i.triggerName){let l=Oh(a,i.triggerName,i.fromState.value,i.toState.value);l._data=t,Rh(i.player,s.phase,l,s.callback)}}),r.markedForDestroy?this._engine.afterFlush(()=>{r.destroy()}):e.push(i)}),this._queue=[],e.sort((i,r)=>{let a=i.transition.ast.depCount,o=r.transition.ast.depCount;return a==0||o==0?a-o:this._engine.driver.containsElement(i.element,r.element)?1:-1})}destroy(t){this.players.forEach(e=>e.destroy()),this._signalRemovalForInnerTriggers(this.hostElement,t)}},Gy=class{bodyNode;driver;_normalizer;players=[];newHostElements=new Map;playersByElement=new Map;playersByQueriedElement=new Map;statesByElement=new Map;disabledNodes=new Set;totalAnimations=0;totalQueuedPlayers=0;_namespaceLookup={};_namespaceList=[];_flushFns=[];_whenQuietFns=[];namespacesByHostElement=new Map;collectedEnterElements=[];collectedLeaveElements=[];onRemovalComplete=(t,e)=>{};_onRemovalComplete(t,e){this.onRemovalComplete(t,e)}constructor(t,e,i){this.bodyNode=t,this.driver=e,this._normalizer=i}get queuedPlayers(){let t=[];return this._namespaceList.forEach(e=>{e.players.forEach(i=>{i.queued&&t.push(i)})}),t}createNamespace(t,e){let i=new $y(t,e,this);return this.bodyNode&&this.driver.containsElement(this.bodyNode,e)?this._balanceNamespaceList(i,e):(this.newHostElements.set(e,i),this.collectEnterElement(e)),this._namespaceLookup[t]=i}_balanceNamespaceList(t,e){let i=this._namespaceList,r=this.namespacesByHostElement;if(i.length-1>=0){let o=!1,s=this.driver.getParentElement(e);for(;s;){let l=r.get(s);if(l){let c=i.indexOf(l);i.splice(c+1,0,t),o=!0;break}s=this.driver.getParentElement(s)}o||i.unshift(t)}else i.push(t);return r.set(e,t),t}register(t,e){let i=this._namespaceLookup[t];return i||(i=this.createNamespace(t,e)),i}registerTrigger(t,e,i){let r=this._namespaceLookup[t];r&&r.register(e,i)&&this.totalAnimations++}destroy(t,e){t&&(this.afterFlush(()=>{}),this.afterFlushAnimationsDone(()=>{let i=this._fetchNamespace(t);this.namespacesByHostElement.delete(i.hostElement);let r=this._namespaceList.indexOf(i);r>=0&&this._namespaceList.splice(r,1),i.destroy(e),delete this._namespaceLookup[t]}))}_fetchNamespace(t){return this._namespaceLookup[t]}fetchNamespacesByElement(t){let e=new Set,i=this.statesByElement.get(t);if(i){for(let r of i.values())if(r.namespaceId){let a=this._fetchNamespace(r.namespaceId);a&&e.add(a)}}return e}trigger(t,e,i,r){if(Hh(e)){let a=this._fetchNamespace(t);if(a)return a.trigger(e,i,r),!0}return!1}insertNode(t,e,i,r){if(!Hh(e))return;let a=e[yi];if(a&&a.setForRemoval){a.setForRemoval=!1,a.setForMove=!0;let o=this.collectedLeaveElements.indexOf(e);o>=0&&this.collectedLeaveElements.splice(o,1)}if(t){let o=this._fetchNamespace(t);o&&o.insertNode(e,i)}r&&this.collectEnterElement(e)}collectEnterElement(t){this.collectedEnterElements.push(t)}markElementAsDisabled(t,e){e?this.disabledNodes.has(t)||(this.disabledNodes.add(t),Xn(t,Ry)):this.disabledNodes.has(t)&&(this.disabledNodes.delete(t),xs(t,Ry))}removeNode(t,e,i){if(Hh(e)){let r=t?this._fetchNamespace(t):null;r?r.removeNode(e,i):this.markElementAsRemoved(t,e,!1,i);let a=this.namespacesByHostElement.get(e);a&&a.id!==t&&a.removeNode(e,i)}else this._onRemovalComplete(e,i)}markElementAsRemoved(t,e,i,r,a){this.collectedLeaveElements.push(e),e[yi]={namespaceId:t,setForRemoval:r,hasAnimation:i,removedBeforeQueried:!1,previousTriggersValues:a}}listen(t,e,i,r,a){return Hh(e)?this._fetchNamespace(t).listen(e,i,r,a):()=>{}}_buildInstruction(t,e,i,r,a){return t.transition.build(this.driver,t.element,t.fromState.value,t.toState.value,i,r,t.fromState.options,t.toState.options,e,a)}destroyInnerAnimations(t){let e=this.driver.query(t,Ac,!0);e.forEach(i=>this.destroyActiveAnimationsForElement(i)),this.playersByQueriedElement.size!=0&&(e=this.driver.query(t,Lh,!0),e.forEach(i=>this.finishActiveQueriedAnimationOnElement(i)))}destroyActiveAnimationsForElement(t){let e=this.playersByElement.get(t);e&&e.forEach(i=>{i.queued?i.markedForDestroy=!0:i.destroy()})}finishActiveQueriedAnimationOnElement(t){let e=this.playersByQueriedElement.get(t);e&&e.forEach(i=>i.finish())}whenRenderingDone(){return new Promise(t=>{if(this.players.length)return yr(this.players).onDone(()=>t());t()})}processLeaveNode(t){let e=t[yi];if(e&&e.setForRemoval){if(t[yi]=AN,e.namespaceId){this.destroyInnerAnimations(t);let i=this._fetchNamespace(e.namespaceId);i&&i.clearElementCache(t)}this._onRemovalComplete(t,e.setForRemoval)}t.classList?.contains(Ry)&&this.markElementAsDisabled(t,!1),this.driver.query(t,Fj,!0).forEach(i=>{this.markElementAsDisabled(i,!1)})}flush(t=-1){let e=[];if(this.newHostElements.size&&(this.newHostElements.forEach((i,r)=>this._balanceNamespaceList(i,r)),this.newHostElements.clear()),this.totalAnimations&&this.collectedEnterElements.length)for(let i=0;i<this.collectedEnterElements.length;i++){let r=this.collectedEnterElements[i];Xn(r,Lj)}if(this._namespaceList.length&&(this.totalQueuedPlayers||this.collectedLeaveElements.length)){let i=[];try{e=this._flushAnimations(i,t)}finally{for(let r=0;r<i.length;r++)i[r]()}}else for(let i=0;i<this.collectedLeaveElements.length;i++){let r=this.collectedLeaveElements[i];this.processLeaveNode(r)}if(this.totalQueuedPlayers=0,this.collectedEnterElements.length=0,this.collectedLeaveElements.length=0,this._flushFns.forEach(i=>i()),this._flushFns=[],this._whenQuietFns.length){let i=this._whenQuietFns;this._whenQuietFns=[],e.length?yr(e).onDone(()=>{i.forEach(r=>r())}):i.forEach(r=>r())}}reportError(t){throw mN(t)}_flushAnimations(t,e){let i=new Pc,r=[],a=new Map,o=[],s=new Map,l=new Map,c=new Map,d=new Set;this.disabledNodes.forEach(q=>{d.add(q);let ne=this.driver.query(q,Pj,!0);for(let de=0;de<ne.length;de++)d.add(ne[de])});let m=this.bodyNode,p=Array.from(this.statesByElement.keys()),h=DN(p,this.collectedEnterElements),f=new Map,b=0;h.forEach((q,ne)=>{let de=Iy+b++;f.set(ne,de),q.forEach(Re=>Xn(Re,de))});let w=[],N=new Set,k=new Set;for(let q=0;q<this.collectedLeaveElements.length;q++){let ne=this.collectedLeaveElements[q],de=ne[yi];de&&de.setForRemoval&&(w.push(ne),N.add(ne),de.hasAnimation?this.driver.query(ne,Bj,!0).forEach(Re=>N.add(Re)):k.add(ne))}let L=new Map,ve=DN(p,Array.from(N));ve.forEach((q,ne)=>{let de=Fh+b++;L.set(ne,de),q.forEach(Re=>Xn(Re,de))}),t.push(()=>{h.forEach((q,ne)=>{let de=f.get(ne);q.forEach(Re=>xs(Re,de))}),ve.forEach((q,ne)=>{let de=L.get(ne);q.forEach(Re=>xs(Re,de))}),w.forEach(q=>{this.processLeaveNode(q)})});let Je=[],ke=[];for(let q=this._namespaceList.length-1;q>=0;q--)this._namespaceList[q].drainQueuedTransitions(e).forEach(de=>{let Re=de.player,Bt=de.element;if(Je.push(Re),this.collectedEnterElements.length){let Jt=Bt[yi];if(Jt&&Jt.setForMove){if(Jt.previousTriggersValues&&Jt.previousTriggersValues.has(de.triggerName)){let Yr=Jt.previousTriggersValues.get(de.triggerName),Bn=this.statesByElement.get(de.element);if(Bn&&Bn.has(de.triggerName)){let Vc=Bn.get(de.triggerName);Vc.value=Yr,Bn.set(de.triggerName,Vc)}}Re.destroy();return}}let wi=!m||!this.driver.containsElement(m,Bt),In=L.get(Bt),wr=f.get(Bt),at=this._buildInstruction(de,i,wr,In,wi);if(at.errors&&at.errors.length){ke.push(at);return}if(wi){Re.onStart(()=>Kr(Bt,at.fromStyles)),Re.onDestroy(()=>_i(Bt,at.toStyles)),r.push(Re);return}if(de.isFallbackTransition){Re.onStart(()=>Kr(Bt,at.fromStyles)),Re.onDestroy(()=>_i(Bt,at.toStyles)),r.push(Re);return}let Yy=[];at.timelines.forEach(Jt=>{Jt.stretchStartingKeyframe=!0,this.disabledNodes.has(Jt.element)||Yy.push(Jt)}),at.timelines=Yy,i.append(Bt,at.timelines);let jN={instruction:at,player:Re,element:Bt};o.push(jN),at.queriedElements.forEach(Jt=>Dn(s,Jt,[]).push(Re)),at.preStyleProps.forEach((Jt,Yr)=>{if(Jt.size){let Bn=l.get(Yr);Bn||l.set(Yr,Bn=new Set),Jt.forEach((Vc,Jh)=>Bn.add(Jh))}}),at.postStyleProps.forEach((Jt,Yr)=>{let Bn=c.get(Yr);Bn||c.set(Yr,Bn=new Set),Jt.forEach((Vc,Jh)=>Bn.add(Jh))})});if(ke.length){let q=[];ke.forEach(ne=>{q.push(uN(ne.triggerName,ne.errors))}),Je.forEach(ne=>ne.destroy()),this.reportError(q)}let Ge=new Map,nt=new Map;o.forEach(q=>{let ne=q.element;i.has(ne)&&(nt.set(ne,ne),this._beforeAnimationBuild(q.player.namespaceId,q.instruction,Ge))}),r.forEach(q=>{let ne=q.element;this._getPreviousPlayers(ne,!1,q.namespaceId,q.triggerName,null).forEach(Re=>{Dn(Ge,ne,[]).push(Re),Re.destroy()})});let bt=w.filter(q=>EN(q,l,c)),oe=new Map;kN(oe,this.driver,k,c,vi).forEach(q=>{EN(q,l,c)&&bt.push(q)});let D=new Map;h.forEach((q,ne)=>{kN(D,this.driver,new Set(q),l,Nc)}),bt.forEach(q=>{let ne=oe.get(q),de=D.get(q);oe.set(q,new Map([...ne?.entries()??[],...de?.entries()??[]]))});let Ne=[],Lt=[],Bc={};o.forEach(q=>{let{element:ne,player:de,instruction:Re}=q;if(i.has(ne)){if(d.has(ne)){de.onDestroy(()=>_i(ne,Re.toStyles)),de.disabled=!0,de.overrideTotalTime(Re.totalTime),r.push(de);return}let Bt=Bc;if(nt.size>1){let In=ne,wr=[];for(;In=In.parentNode;){let at=nt.get(In);if(at){Bt=at;break}wr.push(In)}wr.forEach(at=>nt.set(at,Bt))}let wi=this._buildAnimation(de.namespaceId,Re,Ge,a,D,oe);if(de.setRealPlayer(wi),Bt===Bc)Ne.push(de);else{let In=this.playersByElement.get(Bt);In&&In.length&&(de.parentPlayer=yr(In)),r.push(de)}}else Kr(ne,Re.fromStyles),de.onDestroy(()=>_i(ne,Re.toStyles)),Lt.push(de),d.has(ne)&&r.push(de)}),Lt.forEach(q=>{let ne=a.get(q.element);if(ne&&ne.length){let de=yr(ne);q.setRealPlayer(de)}}),r.forEach(q=>{q.parentPlayer?q.syncPlayerEvents(q.parentPlayer):q.destroy()});for(let q=0;q<w.length;q++){let ne=w[q],de=ne[yi];if(xs(ne,Fh),de&&de.hasAnimation)continue;let Re=[];if(s.size){let wi=s.get(ne);wi&&wi.length&&Re.push(...wi);let In=this.driver.query(ne,Lh,!0);for(let wr=0;wr<In.length;wr++){let at=s.get(In[wr]);at&&at.length&&Re.push(...at)}}let Bt=Re.filter(wi=>!wi.destroyed);Bt.length?$j(this,ne,Bt):this.processLeaveNode(ne)}return w.length=0,Ne.forEach(q=>{this.players.push(q),q.onDone(()=>{q.destroy();let ne=this.players.indexOf(q);this.players.splice(ne,1)}),q.play()}),Ne}afterFlush(t){this._flushFns.push(t)}afterFlushAnimationsDone(t){this._whenQuietFns.push(t)}_getPreviousPlayers(t,e,i,r,a){let o=[];if(e){let s=this.playersByQueriedElement.get(t);s&&(o=s)}else{let s=this.playersByElement.get(t);if(s){let l=!a||a==Oc;s.forEach(c=>{c.queued||!l&&c.triggerName!=r||o.push(c)})}}return(i||r)&&(o=o.filter(s=>!(i&&i!=s.namespaceId||r&&r!=s.triggerName))),o}_beforeAnimationBuild(t,e,i){let r=e.triggerName,a=e.element,o=e.isRemovalTransition?void 0:t,s=e.isRemovalTransition?void 0:r;for(let l of e.timelines){let c=l.element,d=c!==a,m=Dn(i,c,[]);this._getPreviousPlayers(c,d,o,s,e.toState).forEach(h=>{let f=h.getRealPlayer();f.beforeDestroy&&f.beforeDestroy(),h.destroy(),m.push(h)})}Kr(a,e.fromStyles)}_buildAnimation(t,e,i,r,a,o){let s=e.triggerName,l=e.element,c=[],d=new Set,m=new Set,p=e.timelines.map(f=>{let b=f.element;d.add(b);let w=b[yi];if(w&&w.removedBeforeQueried)return new _r(f.duration,f.delay);let N=b!==l,k=Gj((i.get(b)||Vj).map(Ge=>Ge.getRealPlayer())).filter(Ge=>{let nt=Ge;return nt.element?nt.element===b:!1}),L=a.get(b),ve=o.get(b),Je=Sy(this._normalizer,f.keyframes,L,ve),ke=this._buildPlayer(f,Je,k);if(f.subTimeline&&r&&m.add(b),N){let Ge=new Lc(t,s,b);Ge.setRealPlayer(ke),c.push(Ge)}return ke});c.forEach(f=>{Dn(this.playersByQueriedElement,f.element,[]).push(f),f.onDone(()=>jj(this.playersByQueriedElement,f.element,f))}),d.forEach(f=>Xn(f,My));let h=yr(p);return h.onDestroy(()=>{d.forEach(f=>xs(f,My)),_i(l,e.toStyles)}),m.forEach(f=>{Dn(r,f,[]).push(h)}),h}_buildPlayer(t,e,i){return e.length>0?this.driver.animate(t.element,e,t.duration,t.delay,t.easing,i):new _r(t.duration,t.delay)}},Lc=class{namespaceId;triggerName;element;_player=new _r;_containsRealPlayer=!1;_queuedCallbacks=new Map;destroyed=!1;parentPlayer=null;markedForDestroy=!1;disabled=!1;queued=!0;totalTime=0;constructor(t,e,i){this.namespaceId=t,this.triggerName=e,this.element=i}setRealPlayer(t){this._containsRealPlayer||(this._player=t,this._queuedCallbacks.forEach((e,i)=>{e.forEach(r=>Rh(t,i,void 0,r))}),this._queuedCallbacks.clear(),this._containsRealPlayer=!0,this.overrideTotalTime(t.totalTime),this.queued=!1)}getRealPlayer(){return this._player}overrideTotalTime(t){this.totalTime=t}syncPlayerEvents(t){let e=this._player;e.triggerCallback&&t.onStart(()=>e.triggerCallback("start")),t.onDone(()=>this.finish()),t.onDestroy(()=>this.destroy())}_queueEvent(t,e){Dn(this._queuedCallbacks,t,[]).push(e)}onDone(t){this.queued&&this._queueEvent("done",t),this._player.onDone(t)}onStart(t){this.queued&&this._queueEvent("start",t),this._player.onStart(t)}onDestroy(t){this.queued&&this._queueEvent("destroy",t),this._player.onDestroy(t)}init(){this._player.init()}hasStarted(){return this.queued?!1:this._player.hasStarted()}play(){!this.queued&&this._player.play()}pause(){!this.queued&&this._player.pause()}restart(){!this.queued&&this._player.restart()}finish(){this._player.finish()}destroy(){this.destroyed=!0,this._player.destroy()}reset(){!this.queued&&this._player.reset()}setPosition(t){this.queued||this._player.setPosition(t)}getPosition(){return this.queued?0:this._player.getPosition()}triggerCallback(t){let e=this._player;e.triggerCallback&&e.triggerCallback(t)}};function jj(n,t,e){let i=n.get(t);if(i){if(i.length){let r=i.indexOf(e);i.splice(r,1)}i.length==0&&n.delete(t)}return i}function Hj(n){return n??null}function Hh(n){return n&&n.nodeType===1}function Uj(n){return n=="start"||n=="done"}function CN(n,t){let e=n.style.display;return n.style.display=t??"none",e}function kN(n,t,e,i,r){let a=[];e.forEach(l=>a.push(CN(l)));let o=[];i.forEach((l,c)=>{let d=new Map;l.forEach(m=>{let p=t.computeStyle(c,m,r);d.set(m,p),(!p||p.length==0)&&(c[yi]=zj,o.push(c))}),n.set(c,d)});let s=0;return e.forEach(l=>CN(l,a[s++])),o}function DN(n,t){let e=new Map;if(n.forEach(s=>e.set(s,[])),t.length==0)return e;let i=1,r=new Set(t),a=new Map;function o(s){if(!s)return i;let l=a.get(s);if(l)return l;let c=s.parentNode;return e.has(c)?l=c:r.has(c)?l=i:l=o(c),a.set(s,l),l}return t.forEach(s=>{let l=o(s);l!==i&&e.get(l).push(s)}),e}function Xn(n,t){n.classList?.add(t)}function xs(n,t){n.classList?.remove(t)}function $j(n,t,e){yr(e).onDone(()=>n.processLeaveNode(t))}function Gj(n){let t=[];return RN(n,t),t}function RN(n,t){for(let e=0;e<n.length;e++){let i=n[e];i instanceof _s?RN(i.players,t):t.push(i)}}function Wj(n,t){let e=Object.keys(n),i=Object.keys(t);if(e.length!=i.length)return!1;for(let r=0;r<e.length;r++){let a=e[r];if(!Object.hasOwn(t,a)||n[a]!==t[a])return!1}return!0}function EN(n,t,e){let i=e.get(n);if(!i)return!1;let r=t.get(n);return r?i.forEach(a=>r.add(a)):t.set(n,i),e.delete(n),!0}var ks=class{_driver;_normalizer;_transitionEngine;_timelineEngine;_triggerCache={};onRemovalComplete=(t,e)=>{};constructor(t,e,i){this._driver=e,this._normalizer=i,this._transitionEngine=new Gy(t.body,e,i),this._timelineEngine=new Uy(t.body,e,i),this._transitionEngine.onRemovalComplete=(r,a)=>this.onRemovalComplete(r,a)}registerTrigger(t,e,i,r,a){let o=t+"-"+r,s=this._triggerCache[o];if(!s){let l=[],c=[],d=MN(this._driver,a,l,c);if(l.length)throw nN(r,l);s=Aj(r,d,this._normalizer),this._triggerCache[o]=s}this._transitionEngine.registerTrigger(e,r,s)}register(t,e){this._transitionEngine.register(t,e)}destroy(t,e){this._transitionEngine.destroy(t,e)}onInsert(t,e,i,r){this._transitionEngine.insertNode(t,e,i,r)}onRemove(t,e,i){this._transitionEngine.removeNode(t,e,i)}disableAnimations(t,e){this._transitionEngine.markElementAsDisabled(t,e)}process(t,e,i,r){if(i.charAt(0)=="@"){let[a,o]=Cy(i),s=r;this._timelineEngine.command(a,e,o,s)}else this._transitionEngine.trigger(t,e,i,r)}listen(t,e,i,r,a){if(i.charAt(0)=="@"){let[o,s]=Cy(i);return this._timelineEngine.listen(o,e,s,a)}return this._transitionEngine.listen(t,e,i,r,a)}flush(t=-1){this._transitionEngine.flush(t)}get players(){return[...this._transitionEngine.players,...this._timelineEngine.players]}whenRenderingDone(){return this._transitionEngine.whenRenderingDone()}afterFlushAnimationsDone(t){this._transitionEngine.afterFlushAnimationsDone(t)}};function qj(n,t){let e=null,i=null;return Array.isArray(t)&&t.length?(e=Py(t[0]),t.length>1&&(i=Py(t[t.length-1]))):t instanceof Map&&(e=Py(t)),e||i?new Kj(n,e,i):null}var Kj=(()=>{class n{_element;_startStyles;_endStyles;static initialStylesByElement=new WeakMap;_state=0;_initialStyles;constructor(e,i,r){this._element=e,this._startStyles=i,this._endStyles=r;let a=n.initialStylesByElement.get(e);a||n.initialStylesByElement.set(e,a=new Map),this._initialStyles=a}start(){this._state<1&&(this._startStyles&&_i(this._element,this._startStyles,this._initialStyles),this._state=1)}finish(){this.start(),this._state<2&&(_i(this._element,this._initialStyles),this._endStyles&&(_i(this._element,this._endStyles),this._endStyles=null),this._state=1)}destroy(){this.finish(),this._state<3&&(n.initialStylesByElement.delete(this._element),this._startStyles&&(Kr(this._element,this._startStyles),this._endStyles=null),this._endStyles&&(Kr(this._element,this._endStyles),this._endStyles=null),_i(this._element,this._initialStyles),this._state=3)}}return n})();function Py(n){let t=null;return n.forEach((e,i)=>{Yj(i)&&(t=t||new Map,t.set(i,e))}),t}function Yj(n){return n==="display"||n==="position"}var Yh=class{element;keyframes;options;_specialStyles;_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_duration;_delay;_initialized=!1;_finished=!1;_started=!1;_destroyed=!1;_finalKeyframe;_originalOnDoneFns=[];_originalOnStartFns=[];domPlayer=null;time=0;parentPlayer=null;currentSnapshot=new Map;constructor(t,e,i,r){this.element=t,this.keyframes=e,this.options=i,this._specialStyles=r,this._duration=i.duration,this._delay=i.delay||0,this.time=this._duration+this._delay}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(t=>t()),this._onDoneFns=[])}init(){this._buildPlayer()&&this._preparePlayerBeforeStart()}_buildPlayer(){if(this._initialized)return this.domPlayer;this._initialized=!0;let t=this.keyframes,e=this._triggerWebAnimation(this.element,t,this.options);if(!e)return this._onFinish(),null;this.domPlayer=e,this._finalKeyframe=t.length?t[t.length-1]:new Map;let i=()=>this._onFinish();return e.addEventListener("finish",i),this.onDestroy(()=>{e.removeEventListener("finish",i)}),e}_preparePlayerBeforeStart(){this._delay?this._resetDomPlayerState():this.domPlayer?.pause()}_convertKeyframesToObject(t){let e=[];return t.forEach(i=>{e.push(Object.fromEntries(i))}),e}_triggerWebAnimation(t,e,i){let r=this._convertKeyframesToObject(e);try{return t.animate(r,i)}catch(a){return null}}onStart(t){this._originalOnStartFns.push(t),this._onStartFns.push(t)}onDone(t){this._originalOnDoneFns.push(t),this._onDoneFns.push(t)}onDestroy(t){this._onDestroyFns.push(t)}play(){let t=this._buildPlayer();t&&(this.hasStarted()||(this._onStartFns.forEach(e=>e()),this._onStartFns=[],this._started=!0,this._specialStyles&&this._specialStyles.start()),t.play())}pause(){this.init(),this.domPlayer?.pause()}finish(){this.init(),this.domPlayer&&(this._specialStyles&&this._specialStyles.finish(),this._onFinish(),this.domPlayer.finish())}reset(){this._resetDomPlayerState(),this._destroyed=!1,this._finished=!1,this._started=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}_resetDomPlayerState(){this.domPlayer?.cancel()}restart(){this.reset(),this.play()}hasStarted(){return this._started}destroy(){this._destroyed||(this._destroyed=!0,this._resetDomPlayerState(),this._onFinish(),this._specialStyles&&this._specialStyles.destroy(),this._onDestroyFns.forEach(t=>t()),this._onDestroyFns=[])}setPosition(t){this.domPlayer||this.init(),this.domPlayer&&(this.domPlayer.currentTime=t*this.time)}getPosition(){return this.domPlayer?+(this.domPlayer.currentTime??0)/this.time:this._initialized?1:0}get totalTime(){return this._delay+this._duration}beforeDestroy(){let t=new Map;this.hasStarted()&&this._finalKeyframe.forEach((i,r)=>{r!=="offset"&&t.set(r,this._finished?i:Vh(this.element,r))}),this.currentSnapshot=t}triggerCallback(t){let e=t==="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},Qh=class{validateStyleProperty(t){return!0}validateAnimatableStyleProperty(t){return!0}containsElement(t,e){return ky(t,e)}getParentElement(t){return Ph(t)}query(t,e,i){return Dy(t,e,i)}computeStyle(t,e,i){return Vh(t,e)}animate(t,e,i,r,a,o=[]){let s=r==0?"both":"forwards",l={duration:i,delay:r,fill:s};a&&(l.easing=a);let c=new Map,d=o.filter(h=>h instanceof Yh);gN(i,r)&&d.forEach(h=>{h.currentSnapshot.forEach((f,b)=>c.set(b,f))});let m=pN(e).map(h=>new Map(h));m=bN(t,m,c);let p=qj(t,m);return new Yh(t,m,l,p)}};var Uh="@",ON="@.disabled",Zh=class{namespaceId;delegate;engine;_onDestroy;\u0275type=0;constructor(t,e,i,r){this.namespaceId=t,this.delegate=e,this.engine=i,this._onDestroy=r}get data(){return this.delegate.data}destroyNode(t){this.delegate.destroyNode?.(t)}destroy(){this.engine.destroy(this.namespaceId,this.delegate),this.engine.afterFlushAnimationsDone(()=>{queueMicrotask(()=>{this.delegate.destroy()})}),this._onDestroy?.()}createElement(t,e){return this.delegate.createElement(t,e)}createComment(t){return this.delegate.createComment(t)}createText(t){return this.delegate.createText(t)}appendChild(t,e){this.delegate.appendChild(t,e),this.engine.onInsert(this.namespaceId,e,t,!1)}insertBefore(t,e,i,r=!0){this.delegate.insertBefore(t,e,i),this.engine.onInsert(this.namespaceId,e,t,r)}removeChild(t,e,i,r){if(r){this.delegate.removeChild(t,e,i,r);return}this.parentNode(e)&&this.engine.onRemove(this.namespaceId,e,this.delegate)}selectRootElement(t,e){return this.delegate.selectRootElement(t,e)}parentNode(t){return this.delegate.parentNode(t)}nextSibling(t){return this.delegate.nextSibling(t)}setAttribute(t,e,i,r){this.delegate.setAttribute(t,e,i,r)}removeAttribute(t,e,i){this.delegate.removeAttribute(t,e,i)}addClass(t,e){this.delegate.addClass(t,e)}removeClass(t,e){this.delegate.removeClass(t,e)}setStyle(t,e,i,r){this.delegate.setStyle(t,e,i,r)}removeStyle(t,e,i){this.delegate.removeStyle(t,e,i)}setProperty(t,e,i){e.charAt(0)==Uh&&e==ON?this.disableAnimations(t,!!i):this.delegate.setProperty(t,e,i)}setValue(t,e){this.delegate.setValue(t,e)}listen(t,e,i,r){return this.delegate.listen(t,e,i,r)}disableAnimations(t,e){this.engine.disableAnimations(t,e)}},Wy=class extends Zh{factory;constructor(t,e,i,r,a){super(e,i,r,a),this.factory=t,this.namespaceId=e}setProperty(t,e,i){e.charAt(0)==Uh?e.charAt(1)=="."&&e==ON?(i=i===void 0?!0:!!i,this.disableAnimations(t,i)):this.engine.process(this.namespaceId,t,e.slice(1),i):this.delegate.setProperty(t,e,i)}listen(t,e,i,r){if(e.charAt(0)==Uh){let a=Qj(t),o=e.slice(1),s="";return o.charAt(0)!=Uh&&([o,s]=Zj(o)),this.engine.listen(this.namespaceId,a,o,s,l=>{let c=l._data||-1;this.factory.scheduleListenerCallback(c,i,l)})}return this.delegate.listen(t,e,i,r)}};function Qj(n){switch(n){case"body":return document.body;case"document":return document;case"window":return window;default:return n}}function Zj(n){let t=n.indexOf("."),e=n.substring(0,t),i=n.slice(t+1);return[e,i]}var Xh=class{delegate;engine;_zone;_currentId=0;_microtaskId=1;_animationCallbacksBuffer=[];_rendererCache=new Map;_cdRecurDepth=0;constructor(t,e,i){this.delegate=t,this.engine=e,this._zone=i,e.onRemovalComplete=(r,a)=>{a?.removeChild(null,r)}}createRenderer(t,e){let i=this.delegate.createRenderer(t,e);if(!t||!e?.data?.animation)return Xj(i,this.engine,this._rendererCache);let r=e.id,a=e.id+"-"+this._currentId;this._currentId++,this.engine.register(a,t);let o=e.data.animation;return PN(this.engine,r,a,t,o),new Wy(this,a,i,this.engine)}begin(){this._cdRecurDepth++,this.delegate.begin&&this.delegate.begin()}_scheduleCountTask(){queueMicrotask(()=>{this._microtaskId++})}scheduleListenerCallback(t,e,i){if(t>=0&&t<this._microtaskId){this._zone.run(()=>e(i));return}let r=this._animationCallbacksBuffer;r.length==0&&queueMicrotask(()=>{this._zone.run(()=>{r.forEach(a=>{let[o,s]=a;o(s)}),this._animationCallbacksBuffer=[]})}),r.push([e,i])}end(){this._cdRecurDepth--,this._cdRecurDepth==0&&this._zone.runOutsideAngular(()=>{this._scheduleCountTask(),this.engine.flush(this._microtaskId)}),this.delegate.end&&this.delegate.end()}whenRenderingDone(){return this.engine.whenRenderingDone()}componentReplaced(t){this.engine.flush(),this.delegate.componentReplaced?.(t)}};function PN(n,t,e,i,r){for(let a of r)Array.isArray(a)?PN(n,t,e,i,a):n.registerTrigger(t,e,i,a.name,a)}function Xj(n,t,e){let i=e.get(n);if(!i){let r=()=>e.delete(n);i=new Zh("",n,t,r),e.set(n,i)}return i}var Jj=(()=>{class n extends ks{constructor(e,i,r){super(e,i,r)}ngOnDestroy(){this.flush()}static \u0275fac=function(i){return new(i||n)(F(G),F(Ss),F(Cs))};static \u0275prov=X({token:n,factory:n.\u0275fac})}return n})();function eH(){return new $h}function tH(){return new Xh(u(Pl),u(ks),u(T))}var LN=[{provide:Cs,useFactory:eH},{provide:ks,useClass:Jj},{provide:ct,useFactory:tH}],nH=[{provide:Ss,useClass:qy},{provide:Fr,useValue:"NoopAnimations"},...LN],FN=[{provide:Ss,useFactory:()=>new Qh},{provide:Fr,useFactory:()=>"BrowserAnimations"},...LN],BN=(()=>{class n{static withConfig(e){return{ngModule:n,providers:e.disableAnimations?nH:FN}}static \u0275fac=function(i){return new(i||n)};static \u0275mod=I({type:n});static \u0275inj=E({providers:FN,imports:[Ll]})}return n})();var VN=(()=>{class n{static{this.\u0275fac=function(i){return new(i||n)}}static{this.\u0275mod=I({type:n,bootstrap:[RE]})}static{this.\u0275inj=E({providers:[qb(Yb(),Kb())],imports:[Ll,JD,BM,BN]})}}return n})();var zN={production:!0};zN.production&&void 0;Hb().bootstrapModule(VN,{applicationProviders:[LC()]}).catch(n=>console.error(n));
