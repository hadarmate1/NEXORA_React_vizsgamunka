import { useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
export default function NotFound(){useLayoutEffect(()=>{document.querySelectorAll('.page').forEach(el=>el.classList.remove('active'));const title=document.getElementById('breadcrumbTitle');if(title)title.textContent='404';document.getElementById('sidebar')?.classList.remove('open');},[]);return <section className="route-detail"><h1>404 – Az oldal nem található</h1><p>Úgy tűnik, ez az oldal nem létezik.</p><Link className="primary-button" to="/">Vissza a főoldalra</Link></section>}
