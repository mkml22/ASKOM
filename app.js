<!doctype html>
<html lang="id">
 <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Promosi Musim Panas - Atha Sejahtera Komputindo</title>
  <script src="/_sdk/element_sdk.js"></script>
  <style>
        body {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            height: 100%;
            overflow: hidden;
            font-family: 'Arial', sans-serif;
        }

        html {
            height: 100%;
        }

        .galaxy-background {
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0B1426 0%, #1A0B3D 30%, #2D1B69 60%, #4A148C 100%);
            position: relative;
            overflow: hidden;
        }

        .galaxy-background::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: 
                radial-gradient(2px 2px at 20px 30px, #eee, transparent),
                radial-gradient(2px 2px at 40px 70px, rgba(255,255,255,0.8), transparent),
                radial-gradient(1px 1px at 90px 40px, #fff, transparent),
                radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.6), transparent),
                radial-gradient(2px 2px at 160px 30px, #fff, transparent);
            background-repeat: repeat;
            background-size: 200px 100px;
            animation: twinkle 4s ease-in-out infinite alternate;
        }

        .nebula {
            position: absolute;
            top: 10%;
            right: 10%;
            width: 300px;
            height: 200px;
            background: radial-gradient(ellipse, rgba(138, 43, 226, 0.4) 0%, rgba(75, 0, 130, 0.3) 40%, transparent 70%);
            border-radius: 50%;
            animation: float 6s ease-in-out infinite;
        }

        .planet {
            position: absolute;
            top: 15%;
            left: 10%;
            width: 100px;
            height: 100px;
            background: radial-gradient(circle at 30% 30%, #FF6B35, #8B4513);
            border-radius: 50%;
            box-shadow: 0 0 30px rgba(255, 107, 53, 0.5);
            animation: rotate 20s linear infinite;
        }

        @keyframes twinkle {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 1; }
        }

        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        .palm-tree {
            position: absolute;
            bottom: 0;
        }

        .palm-left {
            left: 5%;
        }

        .palm-right {
            right: 5%;
        }

        .content-wrapper {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 1200px;
            text-align: center;
        }

        .store-header {
            background: rgba(255, 255, 255, 0.95);
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            margin-bottom: 40px;
            backdrop-filter: blur(10px);
        }

        .store-logo {
            width: 120px;
            height: 120px;
            background: linear-gradient(135deg, #4A148C, #2D1B69);
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px auto;
            box-shadow: 0 8px 25px rgba(74, 20, 140, 0.4);
            border: 3px solid rgba(255, 255, 255, 0.3);
        }

        .store-logo-text {
            font-size: 36px;
            font-weight: bold;
            color: white;
            text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
        }

        .store-title {
            font-size: 48px;
            font-weight: bold;
            color: #4A148C;
            margin: 0 0 10px 0;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .store-tagline {
            font-size: 24px;
            color: #2D1B69;
            margin: 0;
            font-weight: 600;
        }

        .marquee-container {
            background: rgba(255, 255, 255, 0.95);
            padding: 40px 0;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            overflow: hidden;
            position: relative;
            margin-bottom: 30px;
        }

        .promo-marquee {
            background: linear-gradient(135deg, #4A148C, #2D1B69);
            padding: 25px 0;
            border-radius: 15px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 8px 30px rgba(74, 20, 140, 0.3);
        }

        .promo-marquee-content {
            display: flex;
            align-items: center;
            animation: scrollPromo 25s linear infinite;
            white-space: nowrap;
        }

        @keyframes scrollPromo {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }

        .promo-item {
            display: inline-flex;
            align-items: center;
            padding: 0 80px;
            color: white;
            font-size: 28px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .promo-emoji {
            font-size: 32px;
            margin: 0 15px;
            animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        .marquee-content {
            display: flex;
            align-items: center;
            animation: scroll 20s linear infinite;
            white-space: nowrap;
        }

        @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }

        .marquee-item {
            display: inline-flex;
            align-items: center;
            padding: 0 60px;
        }

        .logo-placeholder {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #4A148C, #2D1B69);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 30px;
            flex-shrink: 0;
            box-shadow: 0 4px 15px rgba(74, 20, 140, 0.4);
        }

        .logo-text {
            font-size: 32px;
            font-weight: bold;
            color: white;
        }

        .promo-text {
            font-size: 36px;
            font-weight: bold;
            color: #333;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .services-grid {
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
            justify-content: center;
            max-width: 90%;
        }

        .service-badge {
            background: rgba(255, 255, 255, 0.9);
            padding: 15px 30px;
            border-radius: 50px;
            font-size: 18px;
            font-weight: 600;
            color: #4A148C;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(10px);
        }

        .wave {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            opacity: 0.3;
        }
    </style>
  <style>@view-transition { navigation: auto; }</style>
  <script src="/_sdk/data_sdk.js" type="text/javascript"></script>
  <script src="https://cdn.tailwindcss.com" type="text/javascript"></script>
 </head>
 <body>
  <div class="galaxy-background">
   <div class="nebula"></div>
   <div class="planet"></div>
   <div class="content-wrapper">
    <div class="store-header">
     <div class="store-logo"><span class="store-logo-text">ASK</span>
     </div>
     <h1 class="store-title" id="storeName">ATHA SEJAHTERA KOMPUTINDO</h1>
     <p class="store-tagline" id="tagline">🌌 Promo Spesial Galaxy Tech! 🚀</p>
    </div>
    <div class="marquee-container">
     <div class="marquee-content" id="marqueeContent">
      <div class="marquee-item">
       <div class="logo-placeholder"><span class="logo-text">ASK</span>
       </div><span class="promo-text" id="promoText1">🚀 Penjualan &amp; Service Laptop, Printer, dan Aksesories 🌌</span>
      </div>
      <div class="marquee-item">
       <div class="logo-placeholder"><span class="logo-text">ASK</span>
       </div><span class="promo-text" id="promoText2">🚀 Penjualan &amp; Service Laptop, Printer, dan Aksesories 🌌</span>
      </div>
      <div class="marquee-item">
       <div class="logo-placeholder"><span class="logo-text">ASK</span>
       </div><span class="promo-text" id="promoText3">🚀 Penjualan &amp; Service Laptop, Printer, dan Aksesories 🌌</span>
      </div>
      <div class="marquee-item">
       <div class="logo-placeholder"><span class="logo-text">ASK</span>
       </div><span class="promo-text" id="promoText4">🚀 Penjualan &amp; Service Laptop, Printer, dan Aksesories 🌌</span>
      </div>
     </div>
    </div>
    <div class="promo-marquee">
     <div class="promo-marquee-content">
      <div class="promo-item"><span class="promo-emoji">💥</span> DISKON BESAR-BESARAN HINGGA 50% <span class="promo-emoji">💥</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">⚡</span> GARANSI RESMI &amp; SERVICE TERPERCAYA <span class="promo-emoji">⚡</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">🎯</span> HARGA TERBAIK SE-KOTA! <span class="promo-emoji">🎯</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">🚀</span> CICILAN 0% TERSEDIA! <span class="promo-emoji">🚀</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">🔥</span> STOK TERBATAS - BURUAN DATANG! <span class="promo-emoji">🔥</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">💎</span> KUALITAS PREMIUM HARGA EKONOMIS <span class="promo-emoji">💎</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">💥</span> DISKON BESAR-BESARAN HINGGA 50% <span class="promo-emoji">💥</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">⚡</span> GARANSI RESMI &amp; SERVICE TERPERCAYA <span class="promo-emoji">⚡</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">🎯</span> HARGA TERBAIK SE-KOTA! <span class="promo-emoji">🎯</span>
      </div>
      <div class="promo-item"><span class="promo-emoji">🚀</span> CICILAN 0% TERSEDIA! <span class="promo-emoji">🚀</span>
      </div>
     </div>
    </div>
   </div>
   <div class="services-grid">
    <div class="service-badge">
     💻 Laptop
    </div>
    <div class="service-badge">
     🖨️ Printer
    </div>
    <div class="service-badge">
     🖱️ Aksesories
    </div>
    <div class="service-badge">
     🔧 Service
    </div>
   </div>
   <svg class="wave" viewbox="0 0 1200 100" preserveaspectratio="none"><path d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z" fill="rgba(255,255,255,0.2)" />
   </svg>
  </div>
  <script>
        const defaultConfig = {
            store_name: "ATHA SEJAHTERA KOMPUTINDO",
            promo_text: "🚀 Penjualan & Service Laptop, Printer, dan Aksesories 🌌",
            tagline: "🌌 Promo Spesial Galaxy Tech! 🚀",
            background_color: "#0B1426",
            accent_color: "#4A148C",
            text_color: "#333333",
            highlight_color: "#2D1B69",
            surface_color: "#FFFFFF",
            font_family: "Arial",
            font_size: 16
        };

        async function onConfigChange(config) {
            const storeName = config.store_name || defaultConfig.store_name;
            const promoText = config.promo_text || defaultConfig.promo_text;
            const tagline = config.tagline || defaultConfig.tagline;
            const fontFamily = config.font_family || defaultConfig.font_family;
            const fontSize = config.font_size || defaultConfig.font_size;

            document.getElementById('storeName').textContent = storeName;
            document.getElementById('tagline').textContent = tagline;
            document.getElementById('promoText1').textContent = promoText;
            document.getElementById('promoText2').textContent = promoText;
            document.getElementById('promoText3').textContent = promoText;
            document.getElementById('promoText4').textContent = promoText;

            document.body.style.fontFamily = `${fontFamily}, Arial, sans-serif`;
            document.querySelector('.store-title').style.fontSize = `${fontSize * 3}px`;
            document.querySelector('.store-tagline').style.fontSize = `${fontSize * 1.5}px`;
            document.querySelector('.promo-text').style.fontSize = `${fontSize * 2.25}px`;
        }

        function mapToCapabilities(config) {
            return {
                recolorables: [
                    {
                        get: () => config.background_color || defaultConfig.background_color,
                        set: (value) => {
                            config.background_color = value;
                            window.elementSdk.setConfig({ background_color: value });
                        }
                    },
                    {
                        get: () => config.accent_color || defaultConfig.accent_color,
                        set: (value) => {
                            config.accent_color = value;
                            window.elementSdk.setConfig({ accent_color: value });
                        }
                    },
                    {
                        get: () => config.text_color || defaultConfig.text_color,
                        set: (value) => {
                            config.text_color = value;
                            window.elementSdk.setConfig({ text_color: value });
                        }
                    },
                    {
                        get: () => config.highlight_color || defaultConfig.highlight_color,
                        set: (value) => {
                            config.highlight_color = value;
                            window.elementSdk.setConfig({ highlight_color: value });
                        }
                    },
                    {
                        get: () => config.surface_color || defaultConfig.surface_color,
                        set: (value) => {
                            config.surface_color = value;
                            window.elementSdk.setConfig({ surface_color: value });
                        }
                    }
                ],
                borderables: [],
                fontEditable: {
                    get: () => config.font_family || defaultConfig.font_family,
                    set: (value) => {
                        config.font_family = value;
                        window.elementSdk.setConfig({ font_family: value });
                    }
                },
                fontSizeable: {
                    get: () => config.font_size || defaultConfig.font_size,
                    set: (value) => {
                        config.font_size = value;
                        window.elementSdk.setConfig({ font_size: value });
                    }
                }
            };
        }

        function mapToEditPanelValues(config) {
            return new Map([
                ["store_name", config.store_name || defaultConfig.store_name],
                ["promo_text", config.promo_text || defaultConfig.promo_text],
                ["tagline", config.tagline || defaultConfig.tagline]
            ]);
        }

        if (window.elementSdk) {
            window.elementSdk.init({
                defaultConfig,
                onConfigChange,
                mapToCapabilities,
                mapToEditPanelValues
            });
        }
    </script>
 <script>(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'999a232bf424fd9b',t:'MTc2MjMyMjQ5NS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();</script></body>
</html>