from pathlib import Path
p=Path('public/assets/icons');p.mkdir(exist_ok=True)
icons={
'home':'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
'teachers':'<circle cx="12" cy="7" r="3"/><circle cx="4.5" cy="9" r="2"/><circle cx="19.5" cy="9" r="2"/><path d="M6 21v-3a6 6 0 0 1 12 0v3H6ZM2 20v-3a4 4 0 0 1 3-4M22 20v-3a4 4 0 0 0-3-4"/>',
'school':'<path d="M3 21V10l5-3v14M16 21V7l5 3v11M8 21V5l4-3 4 3v16H3M12 21v-5m-1-7h2"/>',
'bars':'<path fill="currentColor" stroke="none" d="M3 14h4v7H3zM10 9h4v12h-4zM17 3h4v18h-4z"/>',
'user':'<circle cx="12" cy="7" r="4"/><path d="M3 21v-2a9 9 0 0 1 18 0v2z"/>',
'layers':'<path d="m2 8 10-5 10 5-10 5zM2 13l10 5 10-5M2 18l10 5 10-5"/>',
'calendar':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18M7 14h1m3 0h1m3 0h1M7 17h1m3 0h1m3 0h1"/>',
'grid':'<rect x="2.5" y="3" width="19" height="18" rx="2"/><path d="M12 3v18M2.5 12h19"/>',
'arrow':'<path d="M5 19 19 5M8 5h11v11"/>',
'chevron':'<path d="m5 9 7 7 7-7"/>',
'growth':'<path d="m3 19 7-8 4 4 7-10M15 5h6v6"/>',
'clipboard':'<rect x="5" y="5" width="14" height="17" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="M8 11h8m-8 4h8m-8 4h8"/>',
'assessment':'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M7 8h2m3 0h5M7 13h2m3 0h5M7 17h2m3 0h5"/>',
'book':'<path d="M12 5C8 2 4 3 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-1-6-2-10 1Zm0 0v15"/>',
'search':'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'
}
for n,body in icons.items():
    (p/f'{n}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">{body}</svg>')
