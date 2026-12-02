import { useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
export default function LegacyPage({page}:{page:string}){const navigate=useNavigate();useLayoutEffect(()=>{if(!window.nexoraActivate?.(page)) navigate('/',{replace:true});},[page,navigate]);return null;}
