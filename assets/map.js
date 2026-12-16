// Map helper — vẽ tuyến OSRM + marker đánh số + tương tác 2 chiều với danh sách điểm dừng
// Trang chính dùng initIndexApp: tab Tổng quan / Ngày 1 / 2 / 3 — chuyển map tại chỗ, không cần trang riêng
const OSRM = 'https://router.project-osrm.org/route/v1/driving/';

function popupHtml(stop, dayNum){
  const dir = stop.dirQuery
    ? `https://www.google.com/maps/search/?api=1&query=${stop.dirQuery}`
    : `https://www.google.com/maps/dir/?api=1&destination=${stop.c[0]},${stop.c[1]}&travelmode=driving`;
  const more = dayNum ? `<div class="pp-more"><a href="#" onclick="selectDay(${dayNum});return false;">→ Xem chi tiết ${DAYS[dayNum].name}</a></div>` : '';
  return `<div class="pp"><b>${stop.name}</b>
    <div class="pp-time">${stop.time} · ${stop.fee}</div>
    <div class="pp-desc">${stop.desc}</div>
    <div class="pp-actions">
      <a href="${dir}" target="_blank" rel="noopener">🧭 Chỉ đường (Google Maps)</a>
      <button onclick="copyCoords(${stop.c[0]},${stop.c[1]},this)">📋 Copy tọa độ</button>
    </div>${more}</div>`;
}
function copyCoords(lat,lng,btn){
  navigator.clipboard.writeText(`${lat},${lng}`).then(()=>{
    btn.textContent='✅ Đã copy';
    setTimeout(()=>btn.textContent='📋 Copy tọa độ',1500);
  });
}
function numIcon(n,color){
  return L.divIcon({className:'', html:`<div class="num-pin" style="background:${color}">${n}</div>`, iconSize:[28,28], iconAnchor:[14,14], popupAnchor:[0,-14]});
}
function haversine(a, b){ // [lng,lat]
  const toR = d=>d*Math.PI/180;
  const dLat = toR(b[1]-a[1]), dLng = toR(b[0]-a[0]);
  const s = Math.sin(dLat/2)**2 + Math.cos(toR(a[1]))*Math.cos(toR(b[1]))*Math.sin(dLng/2)**2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1-s));
}
function busIcon(){
  return L.divIcon({className:'', html:`<div class="num-pin bus-pin">🚌</div>`, iconSize:[30,30], iconAnchor:[15,15], popupAnchor:[0,-14]});
}

// Nhiều router dự phòng — OSRM demo hay rate-limit giờ cao điểm
const ROUTERS = [
  'https://router.project-osrm.org/route/v1/driving/',
  'https://routing.openstreetmap.de/routed-car/route/v1/driving/'
];
async function fetchRoute(coords, signal){
  for(const base of ROUTERS){
    try{
      const ctl = new AbortController();
      const to = setTimeout(()=>ctl.abort(), 8000);
      const r = await fetch(`${base}${coords}?overview=full&geometries=geojson`, {signal: ctl.signal});
      clearTimeout(to);
      const j = await r.json();
      if(j.code==='Ok' && j.routes && j.routes[0]) return j.routes[0];
    }catch(e){ /* thử router kế tiếp */ }
  }
  return null;
}
async function drawRoute2(map, coords, color, label){
  const cs = coords.map(c=>c[1]+','+c[0]).join(';');
  const route = await fetchRoute(cs);
  if(route){
    L.geoJSON(route.geometry,{style:{color,weight:5,opacity:.85}})
      .bindTooltip(label,{sticky:true}).addTo(map);
    return {ok:true, geometry: route.geometry, distance: route.distance, duration: route.duration};
  }
  L.polyline(coords,{color,weight:4,opacity:.85,dashArray:'6 6'}).addTo(map).bindTooltip(label,{sticky:true});
  return {ok:false};
}
const drawRoute = drawRoute2; // tương thích tên cũ

function makeStopEntry(map, list, stop, n, color, dayNum, measure){
  const m = stop.noPin ? null : L.marker(stop.c,{icon:numIcon(n,color)}).addTo(map);
  if(m) m.bindPopup(popupHtml(stop, dayNum),{maxWidth:320});
  const row = document.createElement('div');
  row.className='stop-row';
  row.innerHTML=`<span class="stop-num" style="background:${color}">${n}</span>
    <span class="stop-body"><b>${stop.name}</b><small>${stop.time} · ${stop.fee}</small></span>
    <button class="measure-btn" title="Chọn điểm để đo khoảng cách">📏</button>`;
  row.addEventListener('click',(e)=>{
    if(e.target.classList.contains('measure-btn')) return;
    list.querySelectorAll('.stop-row').forEach(r=>r.classList.remove('active'));
    row.classList.add('active');
    if(m){ map.flyTo(stop.c, 13, {duration:.8}); m.openPopup(); }
  });
  if(m) m.on('click',()=>{
    if(window.__measureMode){ measure({name:stop.name, c:stop.c}); return; }
    list.querySelectorAll('.stop-row').forEach(r=>r.classList.remove('active'));
    row.classList.add('active');
    row.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
  if(measure){
    row.querySelector('.measure-btn').addEventListener('click',()=>measure({name:stop.name, c:stop.c}, row));
  }
  list.appendChild(row);
  return m;
}

function clearMap(map){
  map.eachLayer(l=>{ if(!(l instanceof L.TileLayer) && !l.__keep) map.removeLayer(l); });
}

function stayTitlesFor(n){ return n===1 ? '🏡 Ở đêm 1 — Lô Lô Chải (chọn 1)' : '🏡 Ở đêm 2 — Mèo Vạc / Pả Vi (chọn 1)'; }

function renderDayPanel(dayNum){
  const p = document.getElementById('dayPanel');
  const wrap = document.getElementById('dayPanelWrap');
  if(!dayNum){ wrap.style.display='none'; return; }
  const d = DAYS[dayNum];
  wrap.style.display='';
  document.getElementById('dp-title').textContent = `${d.name} — ${d.title}`;
  document.getElementById('dp-km').textContent = `~${d.km}km`;
  document.getElementById('dp-color').style.background = d.color;
  document.getElementById('dp-constraint').textContent = d.constraint;
  document.getElementById('dp-cut').textContent = d.cut;
  const stayBox = document.getElementById('dp-stay');
  stayBox.style.display='';
  if(d.stays.length){
    stayBox.querySelector('h4').textContent = stayTitlesFor(dayNum);
    stayBox.querySelector('ul').innerHTML = d.stays.map(s=>
      `<li><span class="stay-name">${s.name}</span> — <span class="rate">${s.rate}</span><br>
       <span class="price">${s.price}</span>
       <div class="stay-links">${s.links.map(l=>`<a class="stay-link" href="${l.u}" target="_blank" rel="noopener">${l.l}</a>`).join('')}</div></li>`).join('');
  } else {
    stayBox.querySelector('h4').textContent = '🏍️ Thuê xe máy — bảng giá theo hagiang.wiki/costs';
    stayBox.querySelector('ul').innerHTML = `
      <li><b>Vision / Future 125 / PG-1</b> — <span class="rate">300k/ngày → khuyến nghị</span></li>
      <li><b>XR150</b> — <span class="rate">550k/ngày → an toàn nhất cho tháng 1</span></li>
      <li>Wave/Blade 180k/ngày — chở 2 người + balo lên đèo là quá tải</li>
      <li>Nhóm 6 người → thuê 3 xe (2 người/xe) · gửi balo miễn phí tại shop</li>
      <li>Xăng ~150k/xe/ngày (đèo hao hơn) · giá theo bảng hagiang.wiki/costs — cần GPLX A1/A2 gốc</li>`;
  }
  document.getElementById('dp-warn').innerHTML = d.warnings.map(w=>`<li>${w}</li>`).join('');
}

// Trang chính: tab Tổng quan / Ngày 1 / 2 / 3 — chuyển map tại chỗ
async function initIndexApp(mapId, listId, noteId){
  const map = L.map(mapId).setView([23.1,105.2], 9);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
  const list = document.getElementById(listId);

  // ---- Đo km: chọn A/B trên bản đồ HOẶC qua nút 📏 trong danh sách ----
  const sel = {a:null, b:null};
  const kmBar = document.getElementById('kmBar');
  const measureLayer = L.layerGroup().addTo(map);
  measureLayer.__keep = true; // không bị clearMap gỡ khi chuyển ngày
  window.__measureMode = false;
  function paintSel(){
    list.querySelectorAll('.stop-row').forEach(r=>r.classList.remove('sel-a','sel-b'));
    if(sel.a?.row) sel.a.row.classList.add('sel-a');
    if(sel.b?.row) sel.b.row.classList.add('sel-b');
  }
  function kmText(){
    if(!sel.a && !sel.b) return window.__measureMode
      ? '<span class="pick">📏 Chế độ đo đang bật — bấm 2 điểm trên bản đồ (hoặc 2 marker điểm dừng)</span>'
      : '<span class="pick">📏 Bấm nút 📏 trên bản đồ hoặc bên cạnh 2 điểm dừng để tính km</span>';
    const a = sel.a? `<b style="color:var(--day3)">A: ${sel.a.name}</b>` : '<span class="pick">A: …</span>';
    const b = sel.b? `<b style="color:var(--day2)">B: ${sel.b.name}</b>` : '<span class="pick">B: …</span>';
    return `${a} → ${b}`;
  }
  function renderKmBar(){ kmBar.innerHTML = kmText(); }
  function pinIcon(letter,color){
    return L.divIcon({className:'', html:`<div class="num-pin" style="background:${color}">${letter}</div>`, iconSize:[26,26], iconAnchor:[13,13]});
  }
  function resetMeasure(keepBar){
    sel.a=null; sel.b=null;
    measureLayer.clearLayers();
    paintSel();
    if(!keepBar) renderKmBar();
  }
  async function measure(stop, row){
    if(!stop.c){ kmBar.innerHTML = '<span class="pick">⚠️ Điểm này chưa có tọa độ kiểm chứng — không đo được. Xem link Google Maps trong popup/mô tả.</span>'; return; }
    if(sel.a && sel.b) resetMeasure(true);
    const slot = !sel.a ? 'a' : (!sel.b ? 'b' : null);
    if(!slot) return;
    sel[slot] = {name: stop.name, c: stop.c, row};
    // ghim A/B lên bản đồ
    if(!map.hasLayer(measureLayer)) measureLayer.addTo(map);
    measureLayer.clearLayers();
    if(sel.a) L.marker(sel.a.c,{icon:pinIcon('A',getComputedStyle(document.documentElement).getPropertyValue('--day3').trim()||'#3B6EA5')}).addTo(measureLayer);
    if(sel.b) L.marker(sel.b.c,{icon:pinIcon('B',getComputedStyle(document.documentElement).getPropertyValue('--day2').trim()||'#2F7D4F')}).addTo(measureLayer);
    renderKmBar(); paintSel();
    if(!(sel.a && sel.b)) return;
    kmBar.innerHTML = kmText() + ' <span class="pick">⏳ đang đo…</span>';
    try{
      let km, min, mid, measureCoords;
      const R = window.__currentRoute;
      const nearest = (pt) => {
        const cs = R.geometry.coordinates; let bi=0, bd=Infinity;
        cs.forEach((c,i)=>{ const dx=c[0]-pt[1], dy=c[1]-pt[0]; const d=dx*dx+dy*dy; if(d<bd){bd=d; bi=i;} });
        return bd < 0.0004 ? bi : -1; // gần hơn ~630m tính là nằm trên tuyến
      };
      if(R){
        const ia = nearest(sel.a.c), ib = nearest(sel.b.c);
        if(ia>=0 && ib>=0 && ia!==ib){
          const cs = R.geometry.coordinates;
          const seg = cs.slice(Math.min(ia,ib), Math.max(ia,ib)+1);
          let segLen = 0; for(let i=1;i<seg.length;i++){ segLen += haversine(seg[i-1], seg[i]); }
          km = (segLen/1000).toFixed(1); // km thực theo line lộ trình
          min = Math.round(R.duration * segLen / R.distance / 60); // duration là giây
          measureCoords = seg;
          mid = seg[Math.floor(seg.length/2)];
        }
      }
      if(km === undefined){
        const cs = [sel.a.c, sel.b.c].map(c=>c[1]+','+c[0]).join(';');
        const route = await fetchRoute(cs);
        if(!route) throw new Error('no route');
        km = (route.distance/1000).toFixed(1);
        min = Math.round(route.duration/60);
        mid = route.geometry.coordinates[Math.floor(route.geometry.coordinates.length/2)];
      }
      const h = Math.floor(min/60), mm = min%60;
      const dur = h? `${h}h${String(mm).padStart(2,'0')}` : `${mm} phút`;
      // vẽ đường đo
      L.geoJSON({type:'LineString',coordinates: measureCoords},{style:{color:'#9333ea',weight:4,opacity:.9,dashArray:'8 6'}}).addTo(measureLayer);
      // popup số km ngay giữa tuyến trên bản đồ
      const coords = measureCoords;
      const kmIcon = L.divIcon({className:'', html:`<div class="km-badge">🛣️ ${km} km · ~${dur}</div>`, iconSize:[10,10], iconAnchor:[0,0]});
      const kmMarker = L.marker([mid[1],mid[0]],{icon:kmIcon}).addTo(measureLayer);
      kmMarker.bindPopup(`<b>🛣️ ${km} km</b><br><span style="color:#666">${sel.a.name} → ${sel.b.name}<br>Xe máy ~${dur} (OSRM)</span>`).openPopup();
      kmBar.innerHTML = kmText() + ` <span class="res">🛣️ ${km} km · xe máy ~${dur}</span>`;
    }catch(e){
      kmBar.innerHTML = kmText() + ' <span class="res" style="color:var(--warn)">⚠️ Không đo được đường đi (OSRM lỗi)</span>';
    }
    kmBar.insertAdjacentHTML('beforeend','<button id="kmReset">✕ Xóa</button>');
    document.getElementById('kmReset').onclick = ()=>resetMeasure(false);
  }
  renderKmBar();

  // nút bật/tắt chế độ đo trên bản đồ
  const MeasureControl = L.Control.extend({
    onAdd(){
      const div = L.DomUtil.create('div','measure-ctl');
      const btn = L.DomUtil.create('button','measure-toggle',div);
      btn.innerHTML = '📏 Đo khoảng cách';
      btn.onclick = ()=>{
        window.__measureMode = !window.__measureMode;
        btn.classList.toggle('on', window.__measureMode);
        btn.innerHTML = window.__measureMode ? '📏 Đang đo — bấm 2 điểm' : '📏 Đo khoảng cách';
        document.getElementById(mapId).classList.toggle('measuring', window.__measureMode);
        renderKmBar();
        if(!window.__measureMode) resetMeasure(false);
      };
      L.DomEvent.disableClickPropagation(div);
      return div;
    }
  });
  map.addControl(new MeasureControl({position:'topleft'}));
  map.on('click', e=>{
    if(!window.__measureMode) return;
    measure({name:`Điểm trên map (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`, c:[e.latlng.lat, e.latlng.lng]});
  });

  async function showDay(n){
    resetMeasure(false); clearMap(map);
    const d = DAYS[n];
    list.innerHTML='';
    d.stops.forEach((s,i)=>makeStopEntry(map, list, s, i+1, d.color, n, measure));
    const drawn = await drawRoute2(map, d.stops.filter(s=>s.c).map(s=>s.c), d.color, `${d.name} · ~${d.km}km`);
    const ok = drawn.ok;
    window.__currentRoute = drawn.ok ? {geometry: drawn.geometry, distance: drawn.distance, duration: drawn.duration, coords: d.stops.filter(s=>s.c)} : null;
    document.getElementById(noteId).textContent = ok
      ? `✅ ${d.name} · ~${d.km}km · đường xế thực tế (OSRM/OpenStreetMap) — bấm điểm dừng để xem giờ, vé cửa và chỉ đường`
      : '⚠️ Không lấy được đường thật — đang hiển thị đường nối minh họa';
    map.fitBounds(L.latLngBounds(d.stops.filter(s=>s.c).map(s=>s.c)).pad(0.15));
    renderDayPanel(n);
  }

  async function showOverview(){
    resetMeasure(false); clearMap(map);
    list.innerHTML='';
    for(const n of [1,2,3]){
      const d = DAYS[n];
      d.stops.forEach((s,i)=>{
        makeStopEntry(map, list, {...s, name:`[N${n}] ${s.name}`}, i+1, d.color, n, measure);
      });
      await drawRoute2(map, d.stops.filter(s=>s.c).map(s=>s.c), d.color, `${d.name} · ~${d.km}km`);
      window.__currentRoute = null;
    }
    BUS.forEach(b=>{
      L.marker(b.c,{icon:busIcon()}).addTo(map).bindPopup(popupHtml(b, null),{maxWidth:320});
    });
    const all = [].concat(...[1,2,3].map(n=>DAYS[n].stops.map(s=>s.c)));
    map.fitBounds(L.latLngBounds(all).pad(0.08));
    document.getElementById(noteId).textContent = '✅ Tổng quan cả 3 ngày (~433km) — chọn một ngày phía trên để xem tuyến riêng và danh sách điểm dừng';
    renderDayPanel(null);
  }

  window.selectDay = function(n){
    document.querySelectorAll('.day-tab').forEach(b=>b.classList.toggle('on', +b.dataset.day===n));
    history.replaceState(null,'',n?`#day${n}`:'#');
    return n ? showDay(n) : showOverview();
  };

  const tabs = document.getElementById('dayTabs');
  [['ov','🗓️ Tổng quan'],[1,'1 · 9/1'],[2,'2 · 10/1'],[3,'3 · 11/1']].forEach(([k,label])=>{
    const b = document.createElement('button');
    b.className='day-tab'; b.dataset.day=k; b.textContent=label;
    b.addEventListener('click',()=>window.selectDay(k==='ov'?0:k));
    tabs.appendChild(b);
  });

  setTimeout(()=>map.invalidateSize(),300);
  const h = parseInt((location.hash||'').replace('#day',''),10);
  await window.selectDay([1,2,3].includes(h)?h:0);
  return map;
}
