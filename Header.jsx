import Music from './Music'
import React from 'react'
export default function Header({open}){return (<header><aside><svg width="36" height="32" viewBox="0 0 18 16"><path fill="#ff8045" d="M1 2h3v2h2v2h6V4h2V2h3v12h-2v2H3v-2H1z"/><path fill="#121827" d="M5 9h2v3H5zm6 0h2v3h-2z"/></svg>PomoCat</aside>
<nav><Music/><button onClick={open} aria-label="Timer settings"><svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 6h20M2 17h20"/><g fill="#283249"><circle cx="8" cy="6" r="3"/><circle cx="16" cy="17" r="3"/></g></svg></button></nav></header>)}
