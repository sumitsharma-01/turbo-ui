import{jsxs as e,jsx as l}from"react/jsx-runtime";import{useState as t,useRef as r,useEffect as a}from"react";import{clsx as s}from"clsx";import{extendTailwindMerge as i}from"tailwind-merge";import n from"@cspl/tooltip";import{DirhamOutlineIcon as o,DollarOutlineIcon as c}from"../icons.js";const d=e=>e.startsWith("lego-"),f=i({extend:{classGroups:{"font-size":[{text:[e=>/^fs-\d+$/.test(e)]}],"bg-color":[{bg:[d]}],"text-color":[{text:[d]}],"border-color":[{border:[d]}],"ring-color":[{ring:[d]}],fill:[{fill:[d]}],stroke:[{stroke:[d]}],rounded:[{rounded:[d]}]}}});function m(...e){return f(s(e))}const h=({label:s,value:i,min:d,max:f,step:h,prefix:u="",suffix:p="",icon:x,showTooltip:g=!1,tooltipText:v,onChange:w,className:N,hideInput:y=!1})=>{const[b,k]=t(i.toString()),S=r(null);a(()=>{k(i.toString())},[i]);const B=(i-d)/(f-d)*100,_=e=>{const l=e.toLocaleString("en-US");return`${u}${l}${p}`};/* @__PURE__ */
return e("div",{className:m("flex flex-col gap-100 items-start w-full",N),children:[
/* @__PURE__ */e("div",{className:"flex gap-80 items-center w-full",children:[
/* @__PURE__ */e("div",{className:"flex flex-1 gap-40 h-240 items-center min-h-px min-w-px",children:[
/* @__PURE__ */l("p",{className:"font-medium text-fs-150 text-slate-900 md:text-base",children:s}),g&&v&&/* @__PURE__ */l(n,{content:v,children:/* @__PURE__ */l("i",{className:"info-outline text-slate-400 text-fs-240"})})]}),!y&&/* @__PURE__ */l("div",{className:"flex flex-col gap-60 items-start justify-center w-1260 shrink-0",children:/* @__PURE__ */e("div",{className:"bg-white border border-slate-300 border-solid flex gap-0 h-400 items-center p-80 relative rounded-120 shadow-input w-full",children:[x&&/* @__PURE__ */l("div",{className:"flex gap-0 items-start pl-40 pr-0 py-0 relative shrink-0",children:/* @__PURE__ */l("div",{className:"overflow-clip relative size-240",children:(()=>{if(!x)return null;switch(x){case"currency-dollar-money-filled":/* @__PURE__ */
return l("div",{className:"size-240",children:/* @__PURE__ */l(c,{className:"w-full h-full"})});case"currency-dirham-money-filled":/* @__PURE__ */
return l("div",{className:"size-240",children:/* @__PURE__ */l(o,{className:"w-full h-full"})});default:/* @__PURE__ */
return l("i",{className:m(x,"text-slate-900 text-fs-240")})}})()})}),
/* @__PURE__ */l("div",{className:"flex flex-1 gap-0 items-center justify-end min-h-px min-w-px px-80 py-20 relative",children:/* @__PURE__ */l("input",{ref:S,type:"text",value:b,onChange:e=>{const l=e.target.value.replace(/[^0-9.]/g,"");k(l)},onBlur:()=>{let e=parseFloat(b);e=isNaN(e)?d:Math.max(d,Math.min(f,e)),w(e),k(e.toString())},onKeyDown:e=>{var l;"Enter"===e.key&&(null==(l=S.current)||l.blur())},className:"font-normal leading-140 text-fs-140 text-slate-900 text-right bg-transparent border-none outline-none w-full md:text-sm","aria-label":s})})]})})]}),
/* @__PURE__ */e("div",{className:"flex flex-col gap-60 items-start w-full",children:[
/* @__PURE__ */l("div",{className:"flex items-start relative w-full",children:/* @__PURE__ */e("div",{className:"bg-slate-200 flex-1 h-80 min-h-px min-w-px relative rounded-full",children:[
/* @__PURE__ */l("div",{className:"absolute bg-brand-blue-300 inset-0 rounded-full",style:{right:100-B+"%"},children:/* @__PURE__ */l("div",{className:"absolute right-[-13px] top-1/2 translate-y-[-50%]",children:/* @__PURE__ */e("svg",{width:"26",height:"26",viewBox:"0 0 26 26",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[
/* @__PURE__ */e("g",{filter:"url(#filter0_dd_slider_handle)",children:[
/* @__PURE__ */l("circle",{cx:"13",cy:"12",r:"10",className:"fill-white-500"}),
/* @__PURE__ */l("circle",{cx:"13",cy:"12",r:"9.5",className:"stroke-slate-300"})]}),
/* @__PURE__ */l("path",{d:"M10 9L10 15",className:"stroke-slate-200",strokeLinecap:"round"}),
/* @__PURE__ */l("path",{d:"M13 8L13 16",className:"stroke-slate-200",strokeLinecap:"round"}),
/* @__PURE__ */l("path",{d:"M16 9L16 15",className:"stroke-slate-200",strokeLinecap:"round"}),
/* @__PURE__ */l("defs",{children:/* @__PURE__ */e("filter",{id:"filter0_dd_slider_handle",x:"0",y:"0",width:"26",height:"26",filterUnits:"userSpaceOnUse",colorInterpolationFilters:"sRGB",children:[
/* @__PURE__ */l("feFlood",{floodOpacity:"0",result:"BackgroundImageFix"}),
/* @__PURE__ */l("feColorMatrix",{in:"SourceAlpha",type:"matrix",values:"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",result:"hardAlpha"}),
/* @__PURE__ */l("feOffset",{dy:"1"}),
/* @__PURE__ */l("feGaussianBlur",{stdDeviation:"1"}),
/* @__PURE__ */l("feColorMatrix",{type:"matrix",values:"0 0 0 0 0.0705882 0 0 0 0 0.0705882 0 0 0 0 0.0901961 0 0 0 0.06 0"}),
/* @__PURE__ */l("feBlend",{mode:"normal",in2:"BackgroundImageFix",result:"effect1_dropShadow"}),
/* @__PURE__ */l("feColorMatrix",{in:"SourceAlpha",type:"matrix",values:"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",result:"hardAlpha"}),
/* @__PURE__ */l("feOffset",{dy:"1"}),
/* @__PURE__ */l("feGaussianBlur",{stdDeviation:"1.5"}),
/* @__PURE__ */l("feColorMatrix",{type:"matrix",values:"0 0 0 0 0.0705882 0 0 0 0 0.0705882 0 0 0 0 0.0901961 0 0 0 0.1 0"}),
/* @__PURE__ */l("feBlend",{mode:"normal",in2:"effect1_dropShadow",result:"effect2_dropShadow"}),
/* @__PURE__ */l("feBlend",{mode:"normal",in:"SourceGraphic",in2:"effect2_dropShadow",result:"shape"})]})})]})})}),
/* @__PURE__ */l("input",{type:"range",min:d,max:f,step:h,value:i,onChange:e=>{const l=parseFloat(e.target.value);w(l)},className:"absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10","aria-label":s})]})}),
/* @__PURE__ */l("div",{className:"flex items-center justify-between w-full",children:(()=>{const e=[];for(let t=0;6>t;t++)e.push(
/* @__PURE__ */l("div",{className:"flex h-80 items-center justify-center relative shrink-0 w-0",children:/* @__PURE__ */l("div",{className:"flex-none rotate-90",children:/* @__PURE__ */l("div",{className:"h-0 relative w-80",children:/* @__PURE__ */l("div",{className:"absolute inset-[-0.5px_0]",children:/* @__PURE__ */l("svg",{width:"8",height:"1",viewBox:"0 0 8 1",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:/* @__PURE__ */l("line",{x1:"0",y1:"0.5",x2:"8",y2:"0.5",className:"stroke-slate-200",strokeWidth:"1"})})})})})},t));return e})()}),
/* @__PURE__ */e("div",{className:"flex font-medium items-center justify-between leading-none text-fs-110 text-slate-400 text-center w-full whitespace-nowrap",children:[
/* @__PURE__ */l("div",{className:"flex flex-col justify-center",children:/* @__PURE__ */l("p",{className:"leading-170",children:_(d)})}),
/* @__PURE__ */l("div",{className:"flex flex-col justify-center",children:/* @__PURE__ */l("p",{className:"leading-170",children:_(f)})})]})]})]})};export{h as R,m as c};//# sourceMappingURL=RangeInput-DpCxgIRM.js.map
