import { memo, useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { header, overlays, pages } from '../legacy/markup';
import { paths } from '../routes';
const LegacyMarkup = memo(function LegacyMarkup({html}:{html:string}){return <div dangerouslySetInnerHTML={{__html:html}}/>});
export default function Layout(){const navigate=useNavigate();const [ready,setReady]=useState(false);const [failed,setFailed]=useState(false);
useEffect(()=>{window.nexoraNavigate=(page)=>navigate(paths[page]||'/');window.nexoraDetail=(id)=>navigate(`/termekek/${id}`);},[navigate]);
useEffect(()=>{const done=()=>setReady(true);window.addEventListener('nexora-ready',done);const script=document.createElement('script');script.src=import.meta.env.BASE_URL+'legacy.js';script.onerror=()=>setFailed(true);document.body.appendChild(script);return()=>{window.removeEventListener('nexora-ready',done);script.remove();};},[]);
return <><div className="app-layout"><Navbar/><main className="main-content"><LegacyMarkup html={header}/><div className="page-container"><LegacyMarkup html={Object.values(pages).join('').replace('class="page active"','class="page"')}/>{failed?<p role="alert">A felület betöltése sikertelen.</p>:ready?<Outlet/>:<p role="status">Betöltés…</p>}</div><Footer/></main></div><LegacyMarkup html={overlays}/></>}
