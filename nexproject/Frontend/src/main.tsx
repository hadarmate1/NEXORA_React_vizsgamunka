import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LegacyPage from './pages/LegacyPage';
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/NotFound';
import { paths } from './routes';
import './style.css';
createRoot(document.getElementById('root')!).render(<BrowserRouter><Routes><Route element={<Layout/>}>{Object.entries(paths).map(([page,path])=>path==='/'?<Route key={page} index element={<LegacyPage page={page}/>}/>:<Route key={page} path={path.slice(1)} element={<LegacyPage page={page}/>}/>)}<Route path="termekek/:id" element={<ProductDetail/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></BrowserRouter>);
