<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brunys</title>
  <link rel="icon" type="image/x-icon" href="https://cdn.jsdelivr.net/gh/SzaUzus/asfzff@main/brunyssignedpfp.png">
  <meta property="og:title" content="Bruno">
  <meta property="og:description" content="🦾">
  <meta property="og:image" content="https://cdn.jsdelivr.net/gh/SzaUzus/asfzff@main/brunyssignedpfp.png">
  <meta name="theme-color" content="#000000">
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <style>
    :root {
      --bg:      #000000;
      --surface: #111111;
      --surface2:#1a1a1a;
      --border:  #2a2a2a;
      --border2: #444444;
      --text:    #ffffff;
      --muted:   #000000;
      --glass:   rgba(255,255,255,0.05);
      --glass-b: rgba(255,255,255,0.12);
      --glow:    rgba(255,255,255,0.22);
      --radius:  10px;
      /* ── Frogiee-style triple white glow ── */
      --btn-glow: 0 0 10px #fff, 0 0 20px #fff, 0 0 30px #fff;
      --btn-bg-hover: rgba(255,255,255,0.15);
    }
    /* ── GLOBAL SATISFYING CLICK (frogiee style) ── */
    button, a, .card, .zone-item, .social-link, .nav-btn,
    .settings-btn, .zone-ctrl-btn, .popup-btn, .fx-btn,
    .stat-box, .about-card, .contact-link, .t-row,
    #music-fab, #mini-play-btn, .ctl, .tag {
      transition: all ease-in-out .15s, transform 0.15s cubic-bezier(.77,0,.175,1) !important;
    }
    button:active, a:active, .card:active, .zone-item:active,
    .social-link:active, .nav-btn:active, .settings-btn:active,
    .zone-ctrl-btn:active, .popup-btn:active, .fx-btn:active,
    .stat-box:active, .about-card:active, .contact-link:active,
    .t-row:active, #music-fab:active, #mini-play-btn:active,
    .ctl:active, .tag:active {
      transform: scale(0.8) !important;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }

    html { scrollbar-width: none; -ms-overflow-style: none; }
    html::-webkit-scrollbar { display: none; }

    body {
      font-family: 'DM Sans', sans-serif;
      background: var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    body::-webkit-scrollbar { display: none; }

    #vanta {
      position: fixed; inset: 0;
      width: 100%; height: 100%;
      z-index: 0;
      background: #000;
    }

    #layer-viz {
      position: fixed; inset: 0; pointer-events: none;
      z-index: 1;
    }

    #scene-dim {
      position: fixed; inset: 0; pointer-events: none; z-index: 2;
      background: #000; opacity: 0; will-change: opacity;
    }
    .noise-overlay {
      position: fixed; inset: 0; z-index: 3; pointer-events: none; opacity: .04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E");
    }
    .vignette {
      position: fixed; inset: 0; z-index: 4; pointer-events: none;
      background: radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,.75) 100%);
    }

    /* ── INTRO ── */
    #intro-screen {
      position: fixed; inset: 0;
      background: #000;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      z-index: 9999; cursor: pointer;
      transition: opacity 0.8s ease, visibility 0.8s ease;
    }
    #intro-screen.hidden { opacity: 0; visibility: hidden; pointer-events: none; }
    #intro-screen h1 {
      font-family: 'Bebas Neue', sans-serif;
      font-size: clamp(3rem, 9vw, 7rem);
      color: #fff; letter-spacing: 0.12em;
      animation: blinkpulse 1.8s ease-in-out infinite;
    }
    #intro-screen p { color: #444; font-size: 0.9rem; margin-top: 1rem; letter-spacing: 0.1em; }
    @keyframes blinkpulse { 0%,100%{opacity:1}50%{opacity:0.25} }

    /* ── HEADER ── */
    header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: rgba(255,255,255,0.06);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      border-bottom: 5px solid rgba(255,255,255,0.18);
    }
    .header-inner {
      max-width: 1100px; margin: 0 auto;
      padding: 0.7rem 1.5rem;
      display: flex; align-items: center; justify-content: space-between; gap: 1rem;
    }
    .logo {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 1.8rem; color: #fff;
      letter-spacing: 0.1em;
      text-shadow: 0 0 24px rgba(255,255,255,0.2);
      user-select: none;
    }
    .header-nav { display: flex; gap: 0.45rem; align-items: center; }

    /* ── NAV BUTTONS ── */
    .nav-btn {
      background: rgba(255,255,255,0.05); height: 42px; padding: 0 1rem;
      outline: none; border: solid 5px rgba(255,255,255,0.18); color: #fff;
      font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.87rem;
      border-radius: 13px; cursor: pointer;
      display: flex; align-items: center; gap: 0.45rem;
      transition: all ease-in-out .15s; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    }
    .nav-btn:hover, .nav-btn.active {
      background: var(--btn-bg-hover);
      border: solid 5px #ffffff;
      box-shadow: var(--btn-glow);
    }


    /* ── SETTINGS BUTTON ── */
    .settings-btn {
      background: rgba(255,255,255,0.05); width: 38px; height: 38px;
      border: solid 5px rgba(255,255,255,0.18); color: #fff; border-radius: 50%;
      cursor: pointer; font-size: 0.9rem;
      display: flex; align-items: center; justify-content: center;
      transition: all ease-in-out .15s; flex-shrink: 0;
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    }
    .settings-btn:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #fff;
      box-shadow: var(--btn-glow);
      transform: rotate(90deg);
    }

    main { position: relative; z-index: 10; max-width: 1100px; margin: 0 auto; padding: 5.5rem 1.5rem 5rem; }

    /* ── HERO ── */
    .hero { display: flex; align-items: center; gap: 3rem; padding: 2.5rem 0 1.5rem; animation: fadeUp 0.8s ease both; }
    @keyframes fadeUp { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
    .hero-avatar-wrap { position: relative; flex-shrink: 0; }
    .hero-ring1 { position: absolute; inset: -8px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.5); animation: spin 7s linear infinite; border-top-color: transparent; border-left-color: transparent; }
    .hero-ring2 { position: absolute; inset: -16px; border-radius: 50%; border: 1px dashed rgba(255,255,255,0.12); animation: spin 13s linear infinite reverse; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hero-avatar { width: 140px; height: 140px; border-radius: 50%; object-fit: cover; display: block; box-shadow: 0 0 40px rgba(255,255,255,0.1), 0 8px 32px rgba(0,0,0,0.9); border: 5px solid var(--border2); }
    .hero-info { flex: 1; }
    .hero-name { font-family: 'Bebas Neue', sans-serif; font-size: clamp(3.5rem,7vw,6rem); line-height: 0.95; letter-spacing: 0.04em; color: #fff; }
    .hero-name span { color: transparent; -webkit-text-stroke: 1.5px #fff; }
    .hero-bio { margin: 1rem 0 1.5rem; color: var(--muted); font-size: 1rem; line-height: 1.7; max-width: 460px; }
    .hero-tags { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 1.5rem; }
    .tag {
      background: rgba(255,255,255,0.06); border: 5px solid rgba(255,255,255,0.18);
      color: var(--muted); font-size: 0.78rem; padding: 0.28rem 0.75rem;
      border-radius: 999px; font-weight: 600; letter-spacing: 0.04em;
      transition: all .15s; backdrop-filter: blur(8px);
    }
    .tag:hover { border-color: #fff; color: #fff; box-shadow: var(--btn-glow); }

    /* ── SOCIALS ── */
    .socials { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .social-link {
      display: flex; align-items: center; gap: 0.5rem;
      background: rgba(255,255,255,0.05); border: solid 5px rgba(255,255,255,0.18);
      color: #fff; text-decoration: none; padding: 0 1.1rem; height: 44px; border-radius: 13px;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem; font-weight: 600;
      transition: all ease-in-out .15s; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    }
    .social-link:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #ffffff;
      box-shadow: var(--btn-glow);
      transform: translateY(-2px);
    }


    .sec-heading { font-family: 'Bebas Neue', sans-serif; font-size: 2rem; letter-spacing: 0.08em; color: #fff; margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.75rem; }

    /* ── STATS ── */
    .stats-row { display: grid; grid-template-columns: repeat(auto-fit,minmax(120px,1fr)); gap: 1rem; margin-bottom: 2rem; animation: fadeUp 0.9s ease both; }
    .stat-box {
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      border-radius: var(--radius); padding: 1.2rem 1rem; text-align: center;
      transition: all .15s; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    .stat-box:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #fff;
      box-shadow: var(--btn-glow);
    }
    .stat-num { font-family: 'Bebas Neue', sans-serif; font-size: 2.2rem; color: #fff; line-height: 1; }
    .stat-label { font-size: 0.75rem; color: var(--muted); margin-top: 0.3rem; font-weight: 600; letter-spacing: 0.05em; }

    /* ── CARDS ── */
    .cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px,1fr)); gap: 1rem; animation: fadeUp 0.9s ease both; }
    .card {
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      border-radius: var(--radius); overflow: hidden; cursor: pointer;
      transition: all .15s; display: flex; flex-direction: column;
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    .card:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #ffffff;
      transform: translateY(-4px);
      box-shadow: var(--btn-glow);
    }

    .card-thumb { width: 100%; aspect-ratio: 16/9; background: var(--surface2); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; }
    .card-body { padding: 0.85rem 1rem; flex: 1; display: flex; flex-direction: column; gap: 0.3rem; }
    .card-title { font-weight: 600; font-size: 0.95rem; color: #fff; }
    .card-sub { font-size: 0.78rem; color: var(--muted); }
    .card-badge { display: inline-block; background: rgba(255,255,255,0.08); color: #fff; font-size: 0.7rem; font-weight: 700; padding: 0.15rem 0.55rem; border-radius: 999px; border: 1px solid var(--border2); margin-top: auto; width: fit-content; }

    /* ── GAMES ── */
    .games-search-row { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; animation: fadeUp 0.8s ease both; position: sticky; top: 64px; z-index: 50; padding: 0.5rem 0; }
    #gamesSearch {
      flex: 1; background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      color: #fff; padding: 0.65rem 1rem; border-radius: 13px;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      transition: all .15s; outline: none; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    #gamesSearch:focus { border: solid 5px #fff; box-shadow: var(--btn-glow); }
    #gamesSearch::placeholder { color: rgba(255,255,255,0.3); }
    #gamesSortOptions {
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      color: #fff; padding: 0.65rem 0.9rem; border-radius: 13px;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      cursor: pointer; outline: none; transition: all .15s;
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    #gamesSortOptions:focus { border: solid 5px #fff; box-shadow: var(--btn-glow); }
    #gamesSortOptions option { background: rgba(20,20,20,0.95); color: #fff; }
    details > summary { font-family: 'Bebas Neue', sans-serif; font-size: 1.5rem; letter-spacing: 0.07em; color: #fff; cursor: pointer; margin-bottom: 1rem; outline: none; list-style: none; display: flex; align-items: center; gap: 0.6rem; user-select: none; animation: fadeUp 0.8s ease both; }
    details > summary::-webkit-details-marker { display: none; }
    details > summary::before { content:'▸'; font-size:0.9rem; color:var(--muted); transition:transform .2s; display:inline-block; }
    details[open] > summary::before { transform: rotate(90deg); }
    .zone-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(165px,1fr)); gap: 1rem; margin-bottom: 1.5rem; animation: fadeUp 0.8s ease both; }
    .zone-item {
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      border-radius: var(--radius); overflow: hidden; cursor: pointer;
      display: flex; flex-direction: column; transition: all .15s;
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    .zone-item:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #ffffff;
      transform: translateY(-3px);
      box-shadow: var(--btn-glow);
    }

    .zone-item img { width: 100%; aspect-ratio: 1; object-fit: cover; background: var(--surface2); display: block; }
    .zone-item-btn { background: transparent; border: none; color: #fff; padding: 0.7rem 0.5rem; cursor: pointer; font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: 0.85rem; text-align: center; display: flex; align-items: center; justify-content: center; min-height: 52px; }

    /* ── ZONE VIEWER ── */
    #zoneViewer { position: fixed; inset: 0; background: #000; z-index: 5000; display: none; flex-direction: column; }
    .zone-header { display: flex; align-items: center; justify-content: space-between; background: #111; border-bottom: 5px solid #333; padding: 0.6rem 1rem; gap: 1rem; flex-shrink: 0; }
    .zone-title-wrap { display: flex; flex-direction: column; flex: 1; }
    #zoneName { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; letter-spacing: 0.06em; color: #fff; }
    #zoneAuthor { font-size: 0.8rem; color: var(--muted); text-decoration: none; transition: color .15s; }
    #zoneAuthor:hover { color: #fff; }
    .zone-controls { display: flex; gap: 0.45rem; flex-wrap: wrap; }
    .zone-ctrl-btn {
      background: rgba(255,255,255,0.05); border: solid 5px rgba(255,255,255,0.18);
      color: #fff; padding: 0.38rem 0.85rem; border-radius: 10px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 0.82rem; font-weight: 600;
      transition: all .15s; backdrop-filter: blur(10px);
    }
    .zone-ctrl-btn:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #fff;
      box-shadow: var(--btn-glow);
    }


    /* ── ABOUT ── */
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; animation: fadeUp 0.75s ease both; }
    .about-card {
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      border-radius: var(--radius); padding: 1.5rem;
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); transition: all .15s;
    }
    .about-card:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #ffffff;
      box-shadow: var(--btn-glow);
    }
    .about-card h3 { font-family: 'Bebas Neue', sans-serif; font-size: 1.3rem; letter-spacing: 0.06em; color: #fff; margin-bottom: 1rem; }
    .skill-row { margin-bottom: 0.75rem; }
    .skill-label { display: flex; justify-content: space-between; font-size: 0.83rem; margin-bottom: 0.3rem; color: var(--muted); }
    .skill-track { height: 4px; background: var(--surface2); border-radius: 2px; }
    .skill-fill { height: 100%; background: #fff; border-radius: 2px; }
    .contact-link {
      display: flex; align-items: center; gap: 0.6rem; color: #fff; text-decoration: none;
      font-size: 0.87rem; padding: 0.6rem 0.75rem; border-radius: 10px;
      background: rgba(255,255,255,0.06); margin-bottom: 0.5rem;
      border: solid 5px rgba(255,255,255,0.15); transition: all .15s;
      font-family: 'DM Sans', sans-serif; font-weight: 600;
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    }
    .contact-link:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #fff;
      box-shadow: var(--btn-glow);
    }

    /* ── MUSIC PANEL ── */
    #music-panel {
      position: fixed; bottom: 0; left: 50%; transform: translateX(-50%) translateY(100%);
      width: min(520px, 96vw);
      background: rgba(255,255,255,0.07);
      backdrop-filter: blur(40px); -webkit-backdrop-filter: blur(40px);
      border: 5px solid rgba(255,255,255,0.15); border-radius: 24px 24px 0 0;
      z-index: 15000; padding: 0 0 28px;
      box-shadow: none; transition: transform .5s cubic-bezier(.77,0,.175,1), box-shadow .5s ease;
    }
    #music-panel.open { transform: translateX(-50%) translateY(0); box-shadow: 0 -12px 70px rgba(255,255,255,0.1); }
    .mp-drag { width: 44px; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.18); margin: 14px auto 0; cursor: pointer; }
    .mp-drag:hover { background: rgba(255,255,255,0.4); }
    .mp-wave { height: 40px; padding: 0 22px; display: flex; align-items: flex-end; gap: 1.5px; margin-bottom: -6px; }
    .mp-wave-bar { flex: 1; background: linear-gradient(to top, #aaa, #fff); border-radius: 2px 2px 0 0; animation: waveIdle 1.8s ease-in-out infinite alternate paused; opacity: 0.25; transform-origin: bottom; transition: height .1s; }
    .mp-wave-bar.live { animation-play-state: running; opacity: 0.7; }
    @keyframes waveIdle { from{transform:scaleY(.2)} to{transform:scaleY(1)} }
    .mp-top { display: flex; align-items: center; gap: 16px; padding: 18px 22px 14px; }
    #mp-cover { width: 64px; height: 64px; border-radius: 14px; object-fit: cover; flex-shrink: 0; box-shadow: 0 8px 30px rgba(0,0,0,0.8); transition: border-radius .4s; }
    #mp-cover.spinning { border-radius: 50%; animation: spinCover 12s linear infinite; }
    @keyframes spinCover { to{transform:rotate(360deg)} }
    .mp-info { flex: 1; min-width: 0; }
    #mp-title { font-size: 0.94rem; font-weight: 700; color: #fff; font-family: 'DM Sans', sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #mp-artist { font-size: 0.72rem; color: var(--muted); margin-top: 3px; }
    .mp-eq { display: flex; align-items: flex-end; gap: 2px; height: 20px; }
    .mp-eq-b { width: 3px; border-radius: 2px; background: #fff; animation: eqB .9s ease-in-out infinite alternate paused; }
    .mp-eq-b:nth-child(1){height:35%;animation-delay:.0s} .mp-eq-b:nth-child(2){height:80%;animation-delay:.15s}
    .mp-eq-b:nth-child(3){height:55%;animation-delay:.07s} .mp-eq-b:nth-child(4){height:95%;animation-delay:.22s}
    .mp-eq-b:nth-child(5){height:45%;animation-delay:.12s}
    .mp-eq-b.live { animation-play-state: running; }
    @keyframes eqB { from{transform:scaleY(.2)} to{transform:scaleY(1)} }
    .mp-prog { padding: 12px 22px 6px; }
    .prog-bar { width: 100%; height: 4px; background: rgba(255,255,255,0.08); border-radius: 4px; cursor: pointer; position: relative; overflow: visible; }
    .prog-fill { height: 100%; width: 0%; background: linear-gradient(90deg,#aaa,#fff); border-radius: 4px; position: relative; transition: width .12s linear; }
    .prog-fill::after { content:''; position: absolute; right: -5px; top: 50%; transform: translateY(-50%); width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 0 10px rgba(255,255,255,0.5); opacity: 0; transition: opacity .2s; }
    .prog-bar:hover .prog-fill::after { opacity: 1; }
    .prog-times { display: flex; justify-content: space-between; font-size: 0.62rem; color: var(--muted); margin-top: 6px; font-family: monospace; }
    .mp-ctrl { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 6px 22px; }
    .ctl { background: none; border: none; color: var(--muted); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1rem; transition: all .2s; cursor: pointer; }
    .ctl:hover { color: #fff; background: rgba(255,255,255,0.07); transform: scale(1.18); }
    .ctl.play-btn { background: #fff; color: #000; width: 52px; height: 52px; font-size: 1.2rem; box-shadow: 0 0 24px rgba(255,255,255,0.35); }
    .ctl.play-btn:hover { transform: scale(1.1); box-shadow: var(--btn-glow); }
    .ctl.on { color: #fff; }
    .mp-vol { display: flex; align-items: center; gap: 10px; padding: 8px 22px 0; }
    .mp-vol i { color: var(--muted); font-size: .85rem; flex-shrink: 0; }
    .vol-range { flex: 1; -webkit-appearance: none; appearance: none; height: 5px; border-radius: 6px; background: linear-gradient(90deg,#fff var(--vol-fill,80%),rgba(255,255,255,.1) var(--vol-fill,80%)); outline: none; cursor: pointer; }
    .vol-range::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 0 10px rgba(255,255,255,0.5), 0 2px 6px rgba(0,0,0,.5); cursor: pointer; border: 2px solid rgba(255,255,255,0.4); transition: transform .15s; }
    .vol-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
    .vol-range::-moz-range-thumb { width: 16px; height: 16px; border-radius: 50%; background: #fff; cursor: pointer; border: 2px solid rgba(255,255,255,0.4); }
    .fx-row { display: flex; align-items: center; justify-content: center; gap: 10px; padding: 10px 22px 4px; }
    .fx-label { font-size: 8px; color: var(--muted); letter-spacing: 2px; margin-right: 4px; flex-shrink: 0; font-family: monospace; }
    .fx-btn {
      font-size: 8px; letter-spacing: 1.5px; padding: 7px 16px; border-radius: 20px;
      border: solid 5px rgba(255,255,255,0.18); background: rgba(255,255,255,0.05);
      color: var(--muted); transition: all .25s ease; display: flex; align-items: center; gap: 7px;
      cursor: pointer; font-family: monospace; backdrop-filter: blur(10px);
    }
    .fx-btn i { font-size: .75rem; transition: transform .3s ease; }
    .fx-btn:hover {
      border: solid 5px #fff; color: #fff;
      background: var(--btn-bg-hover);
      box-shadow: var(--btn-glow);
    }
    .fx-btn.on {
      border: solid 5px #fff; color: #000; background: #fff;
      box-shadow: var(--btn-glow);
    }
    .fx-btn.on i { transform: rotate(-12deg) scale(1.15); }
    #b-slow.on { background: linear-gradient(135deg,#ddd,#fff); }
    #b-reverb.on { background: linear-gradient(135deg,#ccc,#fff); }
    .fx-slider-row { display: none; align-items: center; gap: 10px; padding: 4px 22px 6px; animation: fadeSlideIn .25s ease; }
    .fx-slider-row.vis { display: flex; }
    @keyframes fadeSlideIn { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
    .fx-slider-label { font-size: 8px; color: var(--muted); letter-spacing: 1.5px; min-width: 66px; flex-shrink: 0; font-family: monospace; }
    .fx-slider-val { font-size: 8px; color: #fff; min-width: 38px; text-align: right; flex-shrink: 0; font-family: monospace; }
    .fx-range { flex: 1; -webkit-appearance: none; appearance: none; height: 4px; border-radius: 6px; outline: none; cursor: pointer; }
    #slow-range   { background: linear-gradient(90deg,#ddd var(--slow-fill,60%),rgba(255,255,255,.1) var(--slow-fill,60%)); }
    #reverb-range { background: linear-gradient(90deg,#aaa var(--rev-fill,45%),rgba(255,255,255,.1) var(--rev-fill,45%)); }
    .fx-range::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 0 8px rgba(255,255,255,.5),0 2px 6px rgba(0,0,0,.5); cursor: pointer; border: 2px solid rgba(255,255,255,0.4); transition: transform .15s; }
    .fx-range::-webkit-slider-thumb:hover { transform: scale(1.22); }
    .fx-range::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; cursor: pointer; border: 2px solid rgba(255,255,255,0.4); }
    .mp-tracklist { max-height: 220px; overflow-y: auto; padding: 10px 12px 0; scrollbar-width: thin; scrollbar-color: #fff transparent; }
    .mp-tracklist::-webkit-scrollbar { width: 4px; }
    .mp-tracklist::-webkit-scrollbar-thumb { background: #fff; border-radius: 2px; }
    .t-row {
      display: flex; align-items: center; gap: 12px; padding: 9px 10px;
      border-radius: 10px; cursor: pointer; border: 5px solid transparent;
      margin-bottom: 5px; transition: background .2s, border-color .2s, box-shadow .2s;
    }
    .t-row:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.3); box-shadow: var(--btn-glow); }
    .t-row.active { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.4); }
    .t-n { width: 20px; text-align: center; font-size: 0.64rem; color: var(--muted); flex-shrink: 0; font-family: monospace; }
    .t-row.active .t-n { color: #fff; }
    .t-img { width: 42px; height: 42px; border-radius: 8px; object-fit: cover; flex-shrink: 0; box-shadow: 0 3px 12px rgba(0,0,0,.5); }
    .t-inf { flex: 1; min-width: 0; }
    .t-name { font-size: .85rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'DM Sans', sans-serif; }
    .t-art { font-size: .70rem; color: var(--muted); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .t-eq { display: flex; align-items: flex-end; gap: 2px; height: 14px; opacity: 0; }
    .t-row.active .t-eq { opacity: 1; }
    .t-eb { width: 2px; background: #fff; border-radius: 1px; animation: eqB .7s ease-in-out infinite alternate; }
    .t-eb:nth-child(1){height:30%;animation-delay:0s} .t-eb:nth-child(2){height:80%;animation-delay:.14s} .t-eb:nth-child(3){height:50%;animation-delay:.07s}

    /* ── MINI BAR ── */
    #mini-bar {
      position: fixed; bottom: 0; left: 0; right: 0;
      background: rgba(255,255,255,0.07); backdrop-filter: blur(30px); -webkit-backdrop-filter: blur(30px);
      border-top: 5px solid rgba(255,255,255,0.15); z-index: 13000;
      display: flex; align-items: center; gap: 12px; padding: 10px 18px;
      transform: translateY(100%); transition: transform .45s cubic-bezier(.77,0,.175,1), opacity .35s ease; cursor: pointer;
    }
    #mini-bar.vis { transform: translateY(0); }
    #mini-cover { width: 42px; height: 42px; border-radius: 8px; object-fit: cover; flex-shrink: 0; box-shadow: 0 3px 14px rgba(0,0,0,.6); transition: border-radius .3s; }
    #mini-cover.spin { border-radius: 50%; animation: spinCover 14s linear infinite; }
    .mini-inf { flex: 1; min-width: 0; }
    #mini-title { font-size: .84rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: 'DM Sans', sans-serif; }
    #mini-artist { font-size: .68rem; color: var(--muted); margin-top: 1px; }
    .mini-eq-wrap { display: flex; align-items: flex-end; gap: 2px; height: 18px; margin-right: 8px; }
    .mini-eq-bar { width: 3px; background: #fff; border-radius: 2px; animation: eqB .9s ease-in-out infinite alternate paused; }
    .mini-eq-bar:nth-child(1){height:35%;animation-delay:.0s} .mini-eq-bar:nth-child(2){height:80%;animation-delay:.18s} .mini-eq-bar:nth-child(3){height:55%;animation-delay:.08s}
    .mini-eq-bar.live { animation-play-state: running; }
    #mini-play-btn { background: none; border: none; color: #fff; font-size: 1.3rem; flex-shrink: 0; transition: transform .18s; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; }
    #mini-play-btn:hover { transform: scale(1.15); }

    /* ── MUSIC FAB ── */
    #music-fab {
      position: fixed; bottom: 78px; right: 22px; width: 56px; height: 56px; border-radius: 50%;
      background: rgba(255,255,255,0.12); border: 5px solid rgba(255,255,255,0.3);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 1.3rem; z-index: 14000;
      box-shadow: 0 0 24px rgba(255,255,255,0.15), 0 8px 22px rgba(0,0,0,.3);
      transition: transform .3s, box-shadow .3s; opacity: 0; pointer-events: none; cursor: pointer;
    }
    #music-fab.vis { opacity: 1; pointer-events: all; }
    #music-fab:hover { transform: scale(1.13) rotate(-10deg); box-shadow: var(--btn-glow); }
    #music-fab.open-state { background: rgba(255,255,255,0.2); }

    /* ── TOAST ── */
    #toast {
      position: fixed; bottom: 78px; left: 50%; transform: translateX(-50%) translateY(20px) scale(.9);
      background: rgba(255,255,255,0.08); color: #fff; padding: 12px 24px; border-radius: 32px; z-index: 99999;
      font-size: 10px; border: 5px solid rgba(255,255,255,0.2); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      box-shadow: 0 0 28px rgba(255,255,255,0.1); letter-spacing: 1px; opacity: 0; pointer-events: none;
      transition: all .35s cubic-bezier(.34,1.56,.64,1); font-family: monospace;
    }
    #toast.show { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }

    /* ── POPUP ── */
    #popup-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.78); backdrop-filter: blur(6px); display: none; align-items: center; justify-content: center; z-index: 8000; }
    #popup-overlay.open { display: flex; }
    .popup {
      background: rgba(255,255,255,0.07); border: solid 5px rgba(255,255,255,0.18);
      border-radius: 16px; width: 90%; max-width: 450px; max-height: 85vh;
      display: flex; flex-direction: column;
      box-shadow: 0 0 30px rgba(255,255,255,0.07), 0 20px 60px rgba(0,0,0,0.5);
      overflow: hidden; animation: popIn .25s ease; backdrop-filter: blur(30px); -webkit-backdrop-filter: blur(30px);
    }
    @keyframes popIn { from{opacity:0;transform:scale(0.9) translateY(12px)} to{opacity:1;transform:scale(1) translateY(0)} }
    .popup-head { background: rgba(255,255,255,0.05); border-bottom: 5px solid rgba(255,255,255,0.12); padding: 1rem 1.25rem; display: flex; align-items: center; justify-content: space-between; }
    .popup-head h3 { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; letter-spacing: 0.06em; color: #fff; }
    .popup-close { background: transparent; border: none; color: #fff; font-size: 1.4rem; cursor: pointer; opacity: 0.55; transition: opacity .2s; line-height: 1; }
    .popup-close:hover { opacity: 1; }
    .popup-body { padding: 1.25rem; overflow-y: auto; flex: 1; }
    .popup-btn {
      display: flex; align-items: center; gap: 0.75rem; width: 100%;
      background: rgba(255,255,255,0.05); border: solid 5px rgba(255,255,255,0.15);
      color: #fff; padding: 0 1rem; height: 50px; border-radius: 13px; cursor: pointer;
      font-family: 'DM Sans', sans-serif; font-size: 0.92rem; font-weight: 600;
      margin-bottom: 0.65rem; text-align: left; transition: all ease-in-out .15s;
    }
    .popup-btn:hover {
      background: var(--btn-bg-hover);
      border: solid 5px #fff;
      box-shadow: var(--btn-glow);
    }

    .popup-btn i { font-size: 1rem; width: 1.2rem; text-align: center; opacity: 0.65; }
    .popup-label { font-size: 0.8rem; font-weight: 600; color: var(--muted); margin-bottom: 0.4rem; display: block; letter-spacing: 0.04em; }
    .popup-input {
      width: 100%; padding: 0.65rem 1rem;
      background: rgba(255,255,255,0.06); border: solid 5px rgba(255,255,255,0.15);
      border-radius: 13px; color: #fff; font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      margin-bottom: 1rem; outline: none; transition: all .15s; backdrop-filter: blur(10px);
    }
    .popup-input:focus { border: solid 5px #fff; box-shadow: var(--btn-glow); }

    @media (max-width: 640px) {
      .hero { flex-direction: column; align-items: flex-start; gap: 1.5rem; padding-top: 1.5rem; }
      .hero-avatar { width: 100px; height: 100px; }
      .hero-ring1 { inset: -6px; } .hero-ring2 { inset: -12px; }
      .about-grid { grid-template-columns: 1fr; }
      .nav-btn span { display: none; }
      .header-inner { padding: 0.6rem 1rem; }
      .zone-controls { gap: 0.3rem; }
      .zone-ctrl-btn { padding: 0.38rem 0.55rem; font-size: 0.76rem; }
    }
  </style>
</head>
<body>

<div id="vanta"></div>
<canvas id="layer-viz"></canvas>
<div id="scene-dim"></div>
<div class="noise-overlay"></div>
<div class="vignette"></div>

<div id="intro-screen">
  <h1>CLICK TO ENTER</h1>
  <p>brunys.io — click anywhere</p>
</div>

<audio id="audio" preload="none" crossorigin="anonymous"></audio>

<header>
  <div class="header-inner">
    <div class="logo">Brunys</div>
    <nav class="header-nav">
      <button class="nav-btn active" onclick="showSection('home')"><i class="fa-solid fa-house"></i> <span>Home</span></button>
      <button class="nav-btn" onclick="showSection('games')"><i class="fa-solid fa-gamepad"></i> <span>Games</span></button>
      <button class="nav-btn" onclick="showSection('projects')"><i class="fa-solid fa-code"></i> <span>Projects</span></button>
      <button class="nav-btn" onclick="showSection('about')"><i class="fa-solid fa-user"></i> <span>About</span></button>
    </nav>
    <button class="settings-btn" id="settings-btn" title="Settings"><i class="fa-solid fa-gear"></i></button>
  </div>
</header>

<main>
  <!-- HOME -->
  <section id="section-home">
    <div class="hero">
      <div class="hero-avatar-wrap">
        <div class="hero-ring1"></div>
        <div class="hero-ring2"></div>
        <img class="hero-avatar" src="https://cdn.jsdelivr.net/gh/SzaUzus/asfzff@main/brunyssignedpfp.png" alt="Brunys">
      </div>
      <div class="hero-info">
        <h1 class="hero-name">BRU<span>NYS</span></h1>
        <p class="hero-bio">A sick frontend web developer. I also like to draw. Building cool things on the internet since forever.</p>
        <div class="hero-tags">
          <span class="tag">🎨 Design</span>
          <span class="tag">💻 Frontend</span>
          <span class="tag">✏️ Art</span>
          <span class="tag">🎵 Music</span>
        </div>
        <div class="socials">
          <a class="social-link" href="https://discord.gg/qVgKmXBnrx" target="_blank"><i class="fa-brands fa-discord"></i> Discord</a>
          <a class="social-link" href="https://youtube.com/@brunys1" target="_blank"><i class="fa-brands fa-youtube"></i> YouTube</a>
          <a class="social-link" href="https://tiktok.com/@brunys.mp4" target="_blank"><i class="fa-brands fa-tiktok"></i> TikTok</a>
          <a class="social-link" href="https://afilite.app" target="_blank"><i class="fa-solid fa-link"></i> Website</a>
        </div>
      </div>
    </div>
    <div style="background:rgba(255,255,255,0.06);border:solid 5px rgba(255,255,255,0.15);border-radius:14px;padding:1rem 1.4rem;display:flex;align-items:center;gap:1rem;margin-bottom:2rem;cursor:pointer;transition:all .15s;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:fadeUp 0.9s ease both;" onclick="openMusicPanel()" onmouseover="this.style.border='solid 5px #fff';this.style.background='rgba(255,255,255,0.15)';this.style.boxShadow='0 0 10px #fff,0 0 20px #fff,0 0 30px #fff'" onmouseout="this.style.border='solid 5px rgba(255,255,255,0.15)';this.style.background='rgba(255,255,255,0.06)';this.style.boxShadow=''">
      <div id="home-music-icon" style="width:42px;height:42px;border-radius:50%;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0;"><i class="fa-solid fa-music"></i></div>
      <div style="flex:1;overflow:hidden;">
        <div id="home-music-title" style="font-size:0.9rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">—</div>
        <div id="home-music-artist" style="font-size:0.78rem;color:var(--muted);">Click to open music player</div>
      </div>
      <div style="display:flex;align-items:flex-end;gap:3px;height:30px;">
        <div class="mp-wave-bar" style="height:8px"></div>
        <div class="mp-wave-bar" style="height:14px"></div>
        <div class="mp-wave-bar" style="height:20px"></div>
        <div class="mp-wave-bar" style="height:10px"></div>
        <div class="mp-wave-bar" style="height:18px"></div>
        <div class="mp-wave-bar" style="height:7px"></div>
        <div class="mp-wave-bar" style="height:24px"></div>
      </div>
    </div>
    <div class="stats-row">
      <div class="stat-box"><div class="stat-num">50+</div><div class="stat-label">Projects</div></div>
      <div class="stat-box"><div class="stat-num">3K+</div><div class="stat-label">Discord</div></div>
      <div class="stat-box"><div class="stat-num">2+</div><div class="stat-label">Yrs Coding</div></div>
      <div class="stat-box"><div class="stat-num">∞</div><div class="stat-label">Good Vibes</div></div>
    </div>
  </section>

  <!-- GAMES -->
  <section id="section-games" style="display:none">
    <h2 class="sec-heading">Games</h2>
    <div class="games-search-row">
      <input type="text" id="gamesSearch" placeholder="Search games..." oninput="filterZones()">
      <select id="gamesSortOptions" onchange="sortZones()">
        <option value="name">A–Z</option>
        <option value="id">Newest</option>
        <option value="popular">Popular</option>
      </select>
    </div>
    <details id="featuredZonesWrapper" open>
      <summary id="featuredSummary">Featured</summary>
      <div id="featuredZones" class="zone-grid"></div>
    </details>
    <details id="allZonesWrapper" open>
      <summary id="allSummary">All Games</summary>
      <div id="gamesContainer" class="zone-grid">
        <p style="color:var(--muted);font-size:0.9rem;padding:0.5rem 0">Loading games...</p>
      </div>
    </details>
  </section>

  <!-- PROJECTS -->
  <section id="section-projects" style="display:none">
    <h2 class="sec-heading">Projects</h2>
    <div class="cards-grid">
      <div class="card"><div class="card-thumb">🎨</div><div class="card-body"><div class="card-title">Portfolio Site</div><div class="card-sub">Personal website & showcase</div><div class="card-badge">HTML / CSS</div></div></div>
      <div class="card"><div class="card-thumb">🤖</div><div class="card-body"><div class="card-title">Discord Bot</div><div class="card-sub">Multipurpose server utility</div><div class="card-badge">JavaScript</div></div></div>
      <div class="card"><div class="card-thumb">🎮</div><div class="card-body"><div class="card-title">Web Games</div><div class="card-sub">Browser-based game collection</div><div class="card-badge">Canvas / JS</div></div></div>
      <div class="card"><div class="card-thumb">✏️</div><div class="card-body"><div class="card-title">Digital Art</div><div class="card-sub">Illustrations & character design</div><div class="card-badge">Art</div></div></div>
      <div class="card"><div class="card-thumb">📱</div><div class="card-body"><div class="card-title">UI Components</div><div class="card-sub">Reusable web components</div><div class="card-badge">CSS / React</div></div></div>
      <div class="card" style="border-style:dashed;opacity:0.35;cursor:default;"><div class="card-thumb">➕</div><div class="card-body"><div class="card-title">More coming...</div><div class="card-sub">Stay tuned</div></div></div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="section-about" style="display:none">
    <h2 class="sec-heading">About</h2>
    <div class="about-grid">
      <div class="about-card">
        <h3>Skills</h3>
        <div class="skill-row"><div class="skill-label"><span>HTML / CSS</span><span>95%</span></div><div class="skill-track"><div class="skill-fill" style="width:95%"></div></div></div>
        <div class="skill-row"><div class="skill-label"><span>JavaScript</span><span>80%</span></div><div class="skill-track"><div class="skill-fill" style="width:80%"></div></div></div>
        <div class="skill-row"><div class="skill-label"><span>Digital Art</span><span>85%</span></div><div class="skill-track"><div class="skill-fill" style="width:85%"></div></div></div>
        <div class="skill-row"><div class="skill-label"><span>React</span><span>60%</span></div><div class="skill-track"><div class="skill-fill" style="width:60%"></div></div></div>
      </div>
      <div class="about-card">
        <h3>Contact</h3>
        <p style="color:var(--muted);font-size:0.9rem;line-height:1.7;margin-bottom:1rem;">Want to collab or just chat? Hit me up — always down to build something cool.</p>
        <a class="contact-link" href="https://discord.gg/qVgKmXBnrx" target="_blank"><i class="fa-brands fa-discord"></i> discord.gg/qVgKmXBnrx</a>
        <a class="contact-link" href="https://youtube.com/@brunys1" target="_blank"><i class="fa-brands fa-youtube"></i> @brunys1</a>
        <a class="contact-link" href="https://tiktok.com/@brunys.mp4" target="_blank"><i class="fa-brands fa-tiktok"></i> @brunys.mp4</a>
      </div>
    </div>
  </section>
</main>

<!-- ZONE VIEWER -->
<div id="zoneViewer">
  <div class="zone-header">
    <div class="zone-title-wrap">
      <span id="zoneName">Zone</span>
      <span id="zoneId" style="display:none"></span>
      <a id="zoneAuthor" href="#" target="_blank">by Author</a>
    </div>
    <div class="zone-controls">
      <button class="zone-ctrl-btn" onclick="fullscreenZone()"><i class="fa-solid fa-expand"></i> Fullscreen</button>
      <button class="zone-ctrl-btn" onclick="openInNewTab()"><i class="fa-solid fa-arrow-up-right-from-square"></i> New Tab</button>
      <button class="zone-ctrl-btn" onclick="downloadZone()"><i class="fa-solid fa-download"></i> Download</button>
      <button class="zone-ctrl-btn" onclick="closeZone()"><i class="fa-solid fa-xmark"></i> Close</button>
    </div>
  </div>
</div>

<!-- FULL MUSIC PANEL -->
<div id="music-panel">
  <div class="mp-drag" onclick="closeMusicPanel()"></div>
  <div class="mp-wave" id="mp-wave"></div>
  <div class="mp-top">
    <img id="mp-cover" src="" alt=""/>
    <div class="mp-info"><div id="mp-title">—</div><div id="mp-artist">—</div></div>
    <div class="mp-eq">
      <div class="mp-eq-b"></div><div class="mp-eq-b"></div><div class="mp-eq-b"></div>
      <div class="mp-eq-b"></div><div class="mp-eq-b"></div>
    </div>
  </div>
  <div class="mp-prog">
    <div class="prog-bar" id="prog-bar"><div class="prog-fill" id="prog-fill"></div></div>
    <div class="prog-times"><span id="t-cur">0:00</span><span id="t-tot">—</span></div>
  </div>
  <div class="mp-ctrl">
    <button class="ctl" id="b-shuf"><i class="fa-solid fa-shuffle"></i></button>
    <button class="ctl" id="b-prev"><i class="fa-solid fa-backward-step"></i></button>
    <button class="ctl play-btn" id="b-play"><i class="fa-solid fa-play"></i></button>
    <button class="ctl" id="b-next"><i class="fa-solid fa-forward-step"></i></button>
    <button class="ctl" id="b-loop"><i class="fa-solid fa-repeat"></i></button>
  </div>
  <div class="mp-vol">
    <i class="fa-solid fa-volume-low"></i>
    <input class="vol-range" type="range" id="vol-range" min="0" max="100" value="80"/>
    <i class="fa-solid fa-volume-high"></i>
  </div>
  <div class="fx-row">
    <span class="fx-label">FX</span>
    <button class="fx-btn" id="b-slow"><i class="fas fa-gauge-simple-low"></i> SLOWED</button>
    <button class="fx-btn" id="b-reverb"><i class="fas fa-water"></i> REVERB</button>
  </div>
  <div class="fx-slider-row" id="slow-slider-row">
    <span class="fx-slider-label">⏱ SPEED</span>
    <input class="fx-range" type="range" id="slow-range" min="50" max="100" value="80"/>
    <span class="fx-slider-val" id="slow-val">0.80×</span>
  </div>
  <div class="fx-slider-row" id="reverb-slider-row">
    <span class="fx-slider-label">〰 WET MIX</span>
    <input class="fx-range" type="range" id="reverb-range" min="0" max="100" value="45"/>
    <span class="fx-slider-val" id="reverb-val">45%</span>
  </div>
  <div class="mp-tracklist" id="tracklist"></div>
</div>

<!-- MINI BAR -->
<div id="mini-bar" onclick="toggleMusicPanel()">
  <img id="mini-cover" src="" alt=""/>
  <div class="mini-inf"><div id="mini-title">—</div><div id="mini-artist">—</div></div>
  <div class="mini-eq-wrap">
    <div class="mini-eq-bar"></div><div class="mini-eq-bar"></div><div class="mini-eq-bar"></div>
  </div>
  <button id="mini-play-btn" onclick="event.stopPropagation();togglePlay()"><i class="fas fa-play"></i></button>
</div>

<!-- MUSIC FAB -->
<div id="music-fab" onclick="toggleMusicPanel()"><i class="fas fa-music"></i></div>

<!-- POPUP -->
<div id="popup-overlay" onclick="closePupIfBg(event)">
  <div class="popup">
    <div class="popup-head">
      <h3 id="popup-title">Settings</h3>
      <button class="popup-close" onclick="closePopup()">×</button>
    </div>
    <div class="popup-body" id="popup-body"></div>
  </div>
</div>

<div id="toast" role="status"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.cells.min.js"></script>

<script>
VANTA.CELLS({
  el: "#vanta",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  scale: 1.00,
  color1: 0xffffff,
  color2: 0xcccccc,
  speed: 2.5
});

const TRACKS=[
  {id:1,title:'TEMPO',artist:'SUPXR',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/tempo.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/temposlashtransfer.png'},
  {id:2,title:'SHE TRYNNA!',artist:'W4ddles, SaveTheWorld!, Bryansanon',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/shetrynna.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/shetrynna.png'},
  {id:3,title:'BLAME HER',artist:'SUPXR, QKReign',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/blameher.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/blameher.png'},
  {id:4,title:'LATELY',artist:'SUPXR',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/lately.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/lately.png'},
  {id:5,title:"we aint frens no mo lol.",artist:'shteppi',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/take-a-guess-why-this-song-doesnt-have-its-actual-name-in-the-filename.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/are-these-w-hints-question-mark-question-mark.png'},
  {id:6,title:'IN MY HEAD',artist:'SUPXR',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/inmyhead-ok-yup-these-are-w-hints.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/inmyhead-ok-back-to-normal-tracks-ig.png'},
  {id:7,title:'high with u!',artist:'BroA$taR, ezzie4em, angst!, prodkaz',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/highwitu.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/highwithu.png'},
  {id:8,title:'Soul Tie',artist:'jalenrekt, QKReign',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/aoiaia@main/soultie.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/zsljoijz@main/soultie.png'},
  {id:9,title:'INSIDE',artist:'SUPXR',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/dsrgsdfdx@main/inside.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/inside.png'},
  {id:10,title:'LEMON MELON COOKIE',artist:'TAK, Hatsune Miku',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/qaszsz@main/lemonmeloncookie.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/lemonmeloncookie.png'},
  {id:11,title:'Medicine',artist:'Sasuke Haraguchi',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/dsrgsdfdx@main/medicine.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/medicine.png'},
  {id:12,title:'Overide',artist:'Wshida Yasei',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/qaszsz@main/overide.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/overide.png'},
  {id:13,title:'PYKE',artist:'SUPXR, soraxleblanc',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/qaszsz@main/pyke.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/pyke.png'},
  {id:14,title:'Retry Now',artist:'NAKISO',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/qaszsz@main/retrynow.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/retrynow.png'},
  {id:15,title:'HEARTS',artist:'SUPXR',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/dsrgsdfdx@main/she-reacted-with-blue-hearts.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/they-can-be-blue-too.png'},
  {id:16,title:'WHAT YOU WANT!',artist:'asteria',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/dsrgsdfdx@main/whatyouwant.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/ertrdz@main/whatyouwant.png'},
  {id:17,title:'Tell Em',artist:'Cochise, $NOT',audio:'https://cdn.jsdelivr.net/gh/SzaUzus/dgrdd@main/Tell%20Em_s.mp3',cover:'https://cdn.jsdelivr.net/gh/SzaUzus/dgrdd@main/tell%20em.jpg'},
];
const audioEl = document.getElementById('audio');

let audioCtx, analyser, dataArray, bufLen, vizReady = false;
let dryGain, wetGain, reverbConv;
let slowedOn = false, reverbOn = false;
let currentSlowRate = 0.80, currentWetLevel = 0.45;

const vizCanvas = document.getElementById('layer-viz');
const vizCtx    = vizCanvas.getContext('2d');
const sceneDim  = document.getElementById('scene-dim');

function resizeViz(){ vizCanvas.width = innerWidth; vizCanvas.height = innerHeight; }
resizeViz(); addEventListener('resize', resizeViz);

function renderViz(){
  requestAnimationFrame(renderViz);
  if (!vizReady) return;
  analyser.getByteFrequencyData(dataArray);
  vizCtx.clearRect(0, 0, vizCanvas.width, vizCanvas.height);
  const W = vizCanvas.width, H = vizCanvas.height;
  const barWidth = (W / analyser.frequencyBinCount) * 1.5;
  let x = 0;
  for (let i = 0; i < analyser.frequencyBinCount; i++) {
    const barHeight = dataArray[i] * 1.5;
    vizCtx.fillStyle = `rgba(255,255,255,1)`;
    vizCtx.fillRect(x, H - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
}

function buildIR(ctx, dur, decay) {
  const sr = ctx.sampleRate, len = Math.floor(sr * dur);
  const ir = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len / dur, decay);
  }
  return ir;
}

function setupAudio() {
  if (audioCtx) return;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume();
    analyser = audioCtx.createAnalyser(); analyser.fftSize = 256;
    bufLen = analyser.frequencyBinCount; dataArray = new Uint8Array(bufLen);
    dryGain = audioCtx.createGain(); wetGain = audioCtx.createGain();
    dryGain.gain.value = 1.0; wetGain.gain.value = 0.0;
    reverbConv = audioCtx.createConvolver();
    reverbConv.buffer = buildIR(audioCtx, 3.0, 2.5);
    try {
      const src = audioCtx.createMediaElementSource(audioEl);
      src.connect(analyser); analyser.connect(dryGain); dryGain.connect(audioCtx.destination);
      analyser.connect(reverbConv); reverbConv.connect(wetGain); wetGain.connect(audioCtx.destination);
      vizReady = true;
      renderViz();
      const BASS_BINS = 20, MAX_OPACITY = 0.45, MIN_OPACITY = 0.0;
      setInterval(() => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < BASS_BINS; i++) sum += dataArray[i];
        const bass = Math.pow(Math.min(1, (sum / BASS_BINS) / 255), 1.6);
        sceneDim.style.opacity = (MAX_OPACITY - bass * (MAX_OPACITY - MIN_OPACITY)).toFixed(3);
        const waveBars = document.querySelectorAll('.mp-wave-bar');
        if (waveBars.length){
          const step = Math.floor(analyser.frequencyBinCount / waveBars.length);
          waveBars.forEach((b, i) => { const v = dataArray[i * step] || 0; b.style.height = Math.max(8, (v/255)*100)+'%'; });
        }
      }, 8);
    } catch(e) { console.warn('WebAudio CORS:', e); }
  } catch(e) { console.warn('WebAudio:', e); }
}

function applySlowed() {
  audioEl.playbackRate = slowedOn ? currentSlowRate : 1.0;
  audioEl.preservesPitch = !slowedOn;
  audioEl.mozPreservesPitch = !slowedOn;
  audioEl.webkitPreservesPitch = !slowedOn;
}
function applyReverb() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const TW = reverbOn ? currentWetLevel : 0.0;
  const TD = reverbOn ? Math.max(0.6, 1.0 - currentWetLevel * 0.45) : 1.0;
  wetGain.gain.cancelScheduledValues(now); dryGain.gain.cancelScheduledValues(now);
  wetGain.gain.setValueAtTime(wetGain.gain.value, now); dryGain.gain.setValueAtTime(dryGain.gain.value, now);
  wetGain.gain.linearRampToValueAtTime(TW, now + 0.35); dryGain.gain.linearRampToValueAtTime(TD, now + 0.35);
}
function toggleSlowed() {
  slowedOn = !slowedOn;
  document.getElementById('b-slow').classList.toggle('on', slowedOn);
  document.getElementById('slow-slider-row').classList.toggle('vis', slowedOn);
  applySlowed();
  showToast(slowedOn ? 'SLOWED ✧ ' + currentSlowRate.toFixed(2) + '× on' : 'SLOWED off · normal speed');
}
function toggleReverb() {
  if (!audioCtx) { showToast('Start playback first to use FX'); return; }
  reverbOn = !reverbOn;
  document.getElementById('b-reverb').classList.toggle('on', reverbOn);
  document.getElementById('reverb-slider-row').classList.toggle('vis', reverbOn);
  applyReverb();
  showToast(reverbOn ? 'REVERB ✧ ON · dream space' : 'REVERB OFF');
}
document.getElementById('b-slow').addEventListener('click', toggleSlowed);
document.getElementById('b-reverb').addEventListener('click', toggleReverb);
document.getElementById('slow-range').addEventListener('input', function() {
  currentSlowRate = this.value / 100;
  const fp = ((this.value - 50) / 50 * 100).toFixed(1) + '%';
  this.style.setProperty('--slow-fill', fp);
  document.getElementById('slow-val').textContent = currentSlowRate.toFixed(2) + '×';
  if (slowedOn) applySlowed();
});
document.getElementById('reverb-range').addEventListener('input', function() {
  currentWetLevel = this.value / 100;
  this.style.setProperty('--rev-fill', this.value + '%');
  document.getElementById('reverb-val').textContent = this.value + '%';
  if (reverbOn) applyReverb();
});
document.getElementById('slow-range').value = 80; document.getElementById('slow-range').style.setProperty('--slow-fill','60%');
document.getElementById('reverb-range').value = 45; document.getElementById('reverb-range').style.setProperty('--rev-fill','45%');

(function(){
  const wrap = document.getElementById('mp-wave');
  for (let i = 0; i < 40; i++) { const b = document.createElement('div'); b.className = 'mp-wave-bar'; b.style.animationDelay = `${i * .05}s`; b.style.height = '30%'; wrap.appendChild(b); }
})();

let cur = Math.floor(Math.random() * TRACKS.length), playing = false, looping = false, shuffling = false;
audioEl.src = TRACKS[cur].audio;

function syncUI(idx) {
  const t = TRACKS[idx];
  ['mp-cover','mini-cover'].forEach(id => { const el = document.getElementById(id); if (el) el.src = t.cover; });
  document.getElementById('mp-title').textContent = t.title;
  document.getElementById('mp-artist').textContent = t.artist;
  document.getElementById('mini-title').textContent = t.title;
  document.getElementById('mini-artist').textContent = t.artist;
  const ht = document.getElementById('home-music-title'), ha = document.getElementById('home-music-artist');
  if (ht) ht.textContent = t.title; if (ha) ha.textContent = t.artist;
  document.querySelectorAll('.t-row').forEach((el, i) => el.classList.toggle('active', i === idx));
}
function pick(idx, autoplay) {
  cur = idx; audioEl.src = TRACKS[idx].audio; syncUI(idx);
  audioEl.addEventListener('canplay', function onCP() {
    audioEl.removeEventListener('canplay', onCP); applySlowed(); if (reverbOn && audioCtx) applyReverb();
  }, {once:true});
  if (autoplay) { if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); audioEl.play().catch(()=>{}); setPlayState(true); }
  else setPlayState(false);
  showToast('▶  ' + TRACKS[idx].title + '  ·  ' + TRACKS[idx].artist);
}
function setPlayState(val) {
  playing = val;
  document.querySelector('#b-play i').className = val ? 'fa-solid fa-pause' : 'fa-solid fa-play';
  document.getElementById('mp-cover').classList.toggle('spinning', val);
  document.getElementById('mini-cover').classList.toggle('spin', val);
  document.getElementById('mini-play-btn').innerHTML = val ? '<i class="fas fa-pause"></i>' : '<i class="fas fa-play"></i>';
  const homeIcon = document.getElementById('home-music-icon');
  if (homeIcon) homeIcon.innerHTML = val ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-music"></i>';
  document.querySelectorAll('.mp-eq-b, .mini-eq-bar').forEach(b => b.classList.toggle('live', val));
  document.querySelectorAll('.mp-wave-bar').forEach(b => b.classList.toggle('live', val));
}
function togglePlay() {
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  if (playing) { audioEl.pause(); setPlayState(false); }
  else { audioEl.play().catch(()=>{}); setPlayState(true); }
}
function nextTrack() {
  const n = shuffling ? (()=>{let x;do{x=Math.floor(Math.random()*TRACKS.length);}while(x===cur&&TRACKS.length>1);return x;})() : (cur+1)%TRACKS.length;
  pick(n, playing);
}
function prevTrack() {
  if (audioEl.currentTime > 3) { audioEl.currentTime = 0; return; }
  pick(shuffling ? Math.floor(Math.random()*TRACKS.length) : (cur-1+TRACKS.length)%TRACKS.length, playing);
}
audioEl.addEventListener('ended', () => looping ? audioEl.play() : nextTrack());

const progFill = document.getElementById('prog-fill');
const progBar  = document.getElementById('prog-bar');
audioEl.addEventListener('timeupdate', () => {
  if (!audioEl.duration) return;
  progFill.style.width = `${(audioEl.currentTime / audioEl.duration) * 100}%`;
  document.getElementById('t-cur').textContent = fmt(audioEl.currentTime);
  document.getElementById('t-tot').textContent = fmt(audioEl.duration);
});
progBar.addEventListener('click', e => {
  const r = progBar.getBoundingClientRect();
  audioEl.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (audioEl.duration || 0);
});
function fmt(s) { s = Math.floor(s || 0); return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; }

document.getElementById('b-play').addEventListener('click', togglePlay);
document.getElementById('b-next').addEventListener('click', nextTrack);
document.getElementById('b-prev').addEventListener('click', prevTrack);
document.getElementById('b-loop').addEventListener('click', function(){ looping=!looping; this.classList.toggle('on',looping); });
document.getElementById('b-shuf').addEventListener('click', function(){ shuffling=!shuffling; this.classList.toggle('on',shuffling); });
document.getElementById('vol-range').addEventListener('input', function(){ audioEl.volume=this.value/100; this.style.setProperty('--vol-fill',this.value+'%'); });
document.getElementById('vol-range').style.setProperty('--vol-fill','80%');
audioEl.volume = 0.8;

(function(){
  const list = document.getElementById('tracklist');
  TRACKS.forEach((t, i) => {
    const el = document.createElement('div');
    el.className = 't-row' + (i === cur ? ' active' : '');
    el.innerHTML = `<div class="t-n">${i+1}</div><img class="t-img" src="${t.cover}" loading="lazy" alt=""/><div class="t-inf"><div class="t-name">${t.title}</div><div class="t-art">${t.artist}</div></div><div class="t-eq"><div class="t-eb"></div><div class="t-eb"></div><div class="t-eb"></div></div>`;
    el.addEventListener('click', () => { if (audioCtx && audioCtx.state==='suspended') audioCtx.resume(); pick(i, true); });
    list.appendChild(el);
  });
  syncUI(cur);
})();

const musicPanel = document.getElementById('music-panel');
const musicFab   = document.getElementById('music-fab');
const panelBg = document.createElement('div');
panelBg.style.cssText = 'position:fixed;inset:0;z-index:14999;display:none;';
panelBg.addEventListener('click', closeMusicPanel);
document.body.appendChild(panelBg);
function openMusicPanel()  { musicPanel.classList.add('open'); musicFab.classList.add('open-state'); panelBg.style.display='block'; }
function closeMusicPanel() { musicPanel.classList.remove('open'); musicFab.classList.remove('open-state'); panelBg.style.display='none'; }
function toggleMusicPanel(){ musicPanel.classList.contains('open') ? closeMusicPanel() : openMusicPanel(); }

document.getElementById('intro-screen').addEventListener('click', function() {
  this.classList.add('hidden');
  document.getElementById('mini-bar').classList.add('vis');
  musicFab.classList.add('vis');
  setupAudio();
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  audioEl.play().then(() => setPlayState(true)).catch(() => { setPlayState(false); showToast('Tap ▶ to start music'); });
  showToast('Welcome to Brunys! 🦾');
});

const SECS = ['home','games','projects','about'];
function showSection(id) {
  SECS.forEach(s => document.getElementById('section-' + s).style.display = s === id ? '' : 'none');
  document.querySelectorAll('.nav-btn').forEach((b, i) => b.classList.toggle('active', SECS[i] === id));
  if (id === 'games' && !zonesLoaded) listZones();
}

document.getElementById('settings-btn').addEventListener('click', () => openPopup('settings'));

const popupOverlay = document.getElementById('popup-overlay');
const popupTitle   = document.getElementById('popup-title');
const popupBody    = document.getElementById('popup-body');
function closePopup() { popupOverlay.classList.remove('open'); }
function closePupIfBg(e) { if (e.target === popupOverlay) closePopup(); }
function openPopup(type) {
  popupOverlay.classList.add('open');
  if (type === 'settings') {
    popupTitle.textContent = 'Settings';
    popupBody.innerHTML = `
      <button class="popup-btn" onclick="openPopup('cloak')"><i class="fa-solid fa-mask"></i> Tab Cloak</button>
      <button class="popup-btn" onclick="openMusicPanel();closePopup()"><i class="fa-solid fa-music"></i> Open Music Player</button>
      <button class="popup-btn" onclick="openPopup('contact')"><i class="fa-solid fa-envelope"></i> Contact</button>
      <button class="popup-btn" onclick="saveData()"><i class="fa-solid fa-download"></i> Export Data</button>`;
  } else if (type === 'cloak') {
    popupTitle.textContent = 'Tab Cloak';
    popupBody.innerHTML = `
      <label class="popup-label">Tab Title</label>
      <input class="popup-input" type="text" placeholder="e.g. Google Docs" oninput="document.title=this.value||'Brunys'">
      <label class="popup-label">Tab Icon URL</label>
      <input class="popup-input" type="text" placeholder="https://..." oninput="setCloakIcon(this.value)">
      <p style="font-size:0.78rem;color:var(--muted)">Disguise this tab from prying eyes.</p>`;
  } else if (type === 'contact') {
    popupTitle.textContent = 'Contact';
    popupBody.innerHTML = `
      <button class="popup-btn" onclick="window.open('https://discord.gg/qVgKmXBnrx','_blank')"><i class="fa-brands fa-discord"></i> discord.gg/qVgKmXBnrx</button>
      <button class="popup-btn" onclick="window.open('https://youtube.com/@brunys1','_blank')"><i class="fa-brands fa-youtube"></i> @brunys1</button>
      <button class="popup-btn" onclick="window.open('https://tiktok.com/@brunys.mp4','_blank')"><i class="fa-brands fa-tiktok"></i> @brunys.mp4</button>`;
  } else if (type === 'privacy') {
    popupTitle.textContent = 'Privacy Policy';
    popupBody.innerHTML = `<p style="font-size:0.87rem;color:var(--muted);line-height:1.75;">This site does not collect or store personal information. No tracking cookies are used. Third-party services have their own privacy policies. Game content is from the gn-math CDN. Questions? Contact via Discord.</p>`;
  }
}
function setCloakIcon(url) { const l = document.querySelector("link[rel='icon']"); if(l) l.href = url.trim()||'https://cdn.jsdelivr.net/gh/SzaUzus/asfzff@main/brunyssignedpfp.png'; }

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

function saveData() { const d=JSON.stringify(localStorage)+'\n\n|\n\n'+document.cookie; const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([d],{type:'text/plain'})); a.download=`brunys-${Date.now()}.data`; document.body.appendChild(a); a.click(); document.body.removeChild(a); }

const zonesURL    = 'https://cdn.jsdelivr.net/gh/gn-math/assets@main/zones.json';
const coverURL    = 'https://cdn.jsdelivr.net/gh/gn-math/covers@main';
const htmlURL     = 'https://cdn.jsdelivr.net/gh/gn-math/html@main';
const gamesContainer    = document.getElementById('gamesContainer');
const featuredContainer = document.getElementById('featuredZones');
const zoneViewer  = document.getElementById('zoneViewer');
let zones = [], popularityData = {}, zonesLoaded = false, zoneFrame = null;

async function listZones() {
  zonesLoaded = true;
  try {
    const res = await fetch(zonesURL + '?t=' + Date.now());
    zones = await res.json();
    if (zones.length) zones[0].featured = true;
    await fetchPopularity();
    sortZones();
    const id = new URLSearchParams(window.location.search).get('id');
    if (id) { const z = zones.find(z => z.id+'' === id); if (z) { showSection('games'); openZone(z); } }
  } catch(e) { gamesContainer.innerHTML = `<p style="color:var(--muted)">Error: ${e}</p>`; }
}
async function fetchPopularity() {
  try { const res=await fetch('https://data.jsdelivr.com/v1/stats/packages/gh/gn-math/html@main/files?period=year'); const data=await res.json(); data.forEach(f=>{const m=f.name.match(/\/(\d+)\.html$/);if(m)popularityData[parseInt(m[1])]=f.hits.total;}); } catch {}
}
function sortZones() {
  const by = document.getElementById('gamesSortOptions').value;
  if (by==='name') zones.sort((a,b)=>a.name.localeCompare(b.name));
  if (by==='id')   zones.sort((a,b)=>b.id-a.id);
  if (by==='popular') zones.sort((a,b)=>(popularityData[b.id]||0)-(popularityData[a.id]||0));
  zones.sort((a,b)=>a.id===-1?-1:b.id===-1?1:0);
  displayFeaturedZones(zones.filter(z=>z.featured)); displayZones(zones);
}
function filterZones() {
  const q=document.getElementById('gamesSearch').value.toLowerCase();
  if(q) document.getElementById('featuredZonesWrapper').removeAttribute('open');
  displayZones(zones.filter(z=>z.name.toLowerCase().includes(q)));
}
function makeZoneItem(file) {
  const item=document.createElement('div'); item.className='zone-item'; item.onclick=()=>openZone(file);
  const img=document.createElement('img'); img.dataset.src=file.cover.replace('{COVER_URL}',coverURL).replace('{HTML_URL}',htmlURL); img.alt=file.name; img.loading='lazy'; img.className='lazy-img';
  const btn=document.createElement('button'); btn.className='zone-item-btn'; btn.textContent=file.name; btn.onclick=e=>{e.stopPropagation();openZone(file);};
  item.appendChild(img); item.appendChild(btn); return item;
}
function lazyObserve(root) {
  const obs=new IntersectionObserver((entries,o)=>{entries.forEach(en=>{if(en.isIntersecting){const img=en.target;img.src=img.dataset.src;img.classList.remove('lazy-img');o.unobserve(img);}});},{rootMargin:'120px',threshold:0.1});
  root.querySelectorAll('img.lazy-img').forEach(i=>obs.observe(i));
}
function displayFeaturedZones(featured) {
  featuredContainer.innerHTML=''; featured.forEach(f=>featuredContainer.appendChild(makeZoneItem(f)));
  if(!featured.length) featuredContainer.innerHTML='<p style="color:var(--muted);font-size:0.85rem;">None.</p>';
  else document.getElementById('featuredSummary').textContent=`Featured (${featured.length})`;
  lazyObserve(featuredContainer);
}
function displayZones(list) {
  gamesContainer.innerHTML=''; list.forEach(f=>gamesContainer.appendChild(makeZoneItem(f)));
  if(!list.length) gamesContainer.innerHTML='<p style="color:var(--muted);font-size:0.85rem;">No games found.</p>';
  else document.getElementById('allSummary').textContent=`All Games (${list.length})`;
  lazyObserve(gamesContainer);
}
function createZoneFrame() { const f=document.createElement('iframe'); f.style.cssText='flex:1;border:none;width:100%;height:100%;'; zoneViewer.appendChild(f); return f; }
function openZone(file) {
  if(file.url.startsWith('http')){window.open(file.url,'_blank');return;}
  const url=file.url.replace('{COVER_URL}',coverURL).replace('{HTML_URL}',htmlURL);
  fetch(url+'?t='+Date.now()).then(r=>r.text()).then(html=>{
    if(zoneFrame&&zoneFrame.parentNode)zoneFrame.parentNode.removeChild(zoneFrame);
    zoneFrame=createZoneFrame(); zoneFrame.contentDocument.open(); zoneFrame.contentDocument.write(html); zoneFrame.contentDocument.close();
    document.getElementById('zoneName').textContent=file.name; document.getElementById('zoneId').textContent=file.id;
    document.getElementById('zoneAuthor').textContent='by '+file.author; if(file.authorLink)document.getElementById('zoneAuthor').href=file.authorLink;
    zoneViewer.style.display='flex';
    const mb=document.getElementById('mini-bar'); mb.style.opacity='0'; mb.style.pointerEvents='none';
    const u=new URL(window.location);u.searchParams.set('id',file.id);history.pushState(null,'',u.toString());
  }).catch(e=>alert('Failed to load game: '+e));
}
function closeZone() { zoneViewer.style.display='none'; if(zoneFrame&&zoneFrame.parentNode)zoneFrame.parentNode.removeChild(zoneFrame); zoneFrame=null; const u=new URL(window.location);u.searchParams.delete('id');history.pushState(null,'',u.toString()); const mb=document.getElementById('mini-bar'); mb.style.opacity='1'; mb.style.pointerEvents=''; }
function fullscreenZone() { if(!zoneFrame)return; (zoneFrame.requestFullscreen||zoneFrame.webkitRequestFullscreen||zoneFrame.mozRequestFullScreen||(()=>{})).call(zoneFrame); }
function openInNewTab() { const id=document.getElementById('zoneId').textContent; const zone=zones.find(z=>z.id+''===id+''); if(!zone)return; const url=zone.url.replace('{COVER_URL}',coverURL).replace('{HTML_URL}',htmlURL); const win=window.open('about:blank','_blank'); fetch(url+'?t='+Date.now()).then(r=>r.text()).then(html=>{win.document.open();win.document.write(html);win.document.close();}); }
function downloadZone() { const id=document.getElementById('zoneId').textContent; const zone=zones.find(z=>z.id+''===id+''); if(!zone)return; fetch(zone.url.replace('{HTML_URL}',htmlURL)+'?t='+Date.now()).then(r=>r.text()).then(text=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/html'}));a.download=zone.name+'.html';document.body.appendChild(a);a.click();document.body.removeChild(a);}); }
</script>

<script>
(function oneko(){
  const nekoEl = document.createElement("div");
  let nekoPosX = 32, nekoPosY = 32, mousePosX = 0, mousePosY = 0;
  let frameCount = 0, idleTime = 0, idleAnimation = null, idleAnimationFrame = 0;
  const nekoSpeed = 10;
  const spriteSets = {
    idle:[[-3,-3]],alert:[[-7,-3]],scratchSelf:[[-5,0],[-6,0],[-7,0]],
    scratchWallN:[[0,0],[0,-1]],scratchWallS:[[-7,-1],[-6,-2]],scratchWallE:[[-2,-2],[-2,-3]],scratchWallW:[[-4,0],[-4,-1]],
    tired:[[-3,-2]],sleeping:[[-2,0],[-2,-1]],
    N:[[-1,-2],[-1,-3]],NE:[[0,-2],[0,-3]],E:[[-3,0],[-3,-1]],SE:[[-5,-1],[-5,-2]],
    S:[[-6,-3],[-7,-2]],SW:[[-5,-3],[-6,-1]],W:[[-4,-2],[-4,-3]],NW:[[-1,0],[-1,-1]],
  };
  nekoEl.id="oneko"; nekoEl.ariaHidden=true;
  nekoEl.style.cssText="width:32px;height:32px;position:fixed;pointer-events:none;image-rendering:pixelated;z-index:9999999;";
  nekoEl.style.backgroundImage=`url(https://cdn.jsdelivr.net/gh/SzaUzus/smstas@main/oneko.gif)`;
  nekoEl.style.left=`${nekoPosX-16}px`; nekoEl.style.top=`${nekoPosY-16}px`;
  document.body.appendChild(nekoEl);
  document.addEventListener("mousemove",e=>{mousePosX=e.clientX;mousePosY=e.clientY;});
  let lastFrameTimestamp;
  function onAnimationFrame(timestamp){
    if(!nekoEl.isConnected)return;
    if(!lastFrameTimestamp)lastFrameTimestamp=timestamp;
    if(timestamp-lastFrameTimestamp>100){lastFrameTimestamp=timestamp;frame();}
    window.requestAnimationFrame(onAnimationFrame);
  }
  function setSprite(name,f){const sprite=spriteSets[name][f%spriteSets[name].length];nekoEl.style.backgroundPosition=`${sprite[0]*32}px ${sprite[1]*32}px`;}
  function resetIdleAnimation(){idleAnimation=null;idleAnimationFrame=0;}
  function idle(){
    idleTime+=1;
    if(idleTime>10&&Math.floor(Math.random()*200)===0&&idleAnimation==null){
      let choices=["sleeping","scratchSelf"];
      if(nekoPosX<32)choices.push("scratchWallW");
      if(nekoPosY<32)choices.push("scratchWallN");
      if(nekoPosX>window.innerWidth-32)choices.push("scratchWallE");
      if(nekoPosY>window.innerHeight-32)choices.push("scratchWallS");
      idleAnimation=choices[Math.floor(Math.random()*choices.length)];
    }
    switch(idleAnimation){
      case"sleeping":if(idleAnimationFrame<8){setSprite("tired",0);break;}setSprite("sleeping",Math.floor(idleAnimationFrame/4));if(idleAnimationFrame>192)resetIdleAnimation();break;
      case"scratchWallN":case"scratchWallS":case"scratchWallE":case"scratchWallW":case"scratchSelf":setSprite(idleAnimation,idleAnimationFrame);if(idleAnimationFrame>9)resetIdleAnimation();break;
      default:setSprite("idle",0);return;
    }
    idleAnimationFrame+=1;
  }
  function frame(){
    frameCount+=1;
    const diffX=nekoPosX-mousePosX,diffY=nekoPosY-mousePosY;
    const distance=Math.sqrt(diffX**2+diffY**2);
    if(distance<nekoSpeed||distance<48){idle();return;}
    idleAnimation=null;idleAnimationFrame=0;
    if(idleTime>1){setSprite("alert",0);idleTime=Math.min(idleTime,7);idleTime-=1;return;}
    let dir="";
    dir+=diffY/distance>0.5?"N":"";
    dir+=diffY/distance<-0.5?"S":"";
    dir+=diffX/distance>0.5?"W":"";
    dir+=diffX/distance<-0.5?"E":"";
    setSprite(dir,frameCount);
    nekoPosX-=(diffX/distance)*nekoSpeed;
    nekoPosY-=(diffY/distance)*nekoSpeed;
    nekoPosX=Math.min(Math.max(16,nekoPosX),window.innerWidth-16);
    nekoPosY=Math.min(Math.max(16,nekoPosY),window.innerHeight-16);
    nekoEl.style.left=`${nekoPosX-16}px`;
    nekoEl.style.top=`${nekoPosY-16}px`;
  }
  window.requestAnimationFrame(onAnimationFrame);
})();
</script>
</body>
</html>
