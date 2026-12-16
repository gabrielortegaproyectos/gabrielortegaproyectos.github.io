// Tema claro u oscuro: respeta el sistema y recuerda la elección. Sin dependencias.
(() => {
  const root = document.documentElement;
  try { const t = localStorage.getItem('tema'); if (t) root.dataset.theme = t; } catch (e) {}
  document.querySelectorAll('[data-tema]').forEach(btn => btn.addEventListener('click', () => {
    const oscuro = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = oscuro ? 'light' : 'dark';
    try { localStorage.setItem('tema', root.dataset.theme); } catch (e) {}
  }));
})();

// Grilla del nombre: se marca con el lápiz; el botón entre nombre y apellido abre dos juegos.
(() => {
  const svg = document.querySelector('.grilla');
  const boton = document.querySelector('[data-jugar]');
  const menu = document.getElementById('juegos');
  const marcador = document.querySelector('.marcador');
  if (!svg || !boton || !menu || !marcador) return;
  const NS = 'http://www.w3.org/2000/svg';
  const d = svg.dataset, COL = +d.col, FILA = +d.fila, ARRIBA = +d.arriba, C = +d.columnas, F = +d.filas;
  const capa = svg.querySelector('.g-marcas');
  const clave = (c, f) => c + ',' + f;
  const nombre = [...capa.children].map(m => [+m.dataset.c, +m.dataset.f]);
  const marcas = new Map([...capa.children].map(m => [clave(+m.dataset.c, +m.dataset.f), m]));
  const cx = c => c * COL + COL / 2 + 1, cy = f => ARRIBA + f * FILA + FILA / 2;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');

  const ovalo = (c, f, clase) => {
    const el = document.createElementNS(NS, 'ellipse');
    el.setAttribute('cx', cx(c)); el.setAttribute('cy', cy(f));
    el.setAttribute('rx', 8.6); el.setAttribute('ry', 7.2);
    if (clase) el.setAttribute('class', clase);
    return el;
  };
  const marcar = (c, f) => {
    if (marcas.has(clave(c, f))) return;
    const el = ovalo(c, f, 'g-marca nueva');
    capa.append(el); marcas.set(clave(c, f), el);
  };
  const borrar = k => { const el = marcas.get(k); if (el) { el.remove(); marcas.delete(k); } };
  const limpiar = () => [...marcas.keys()].forEach(borrar);
  const restaurar = () => {
    limpiar();
    nombre.forEach(([c, f]) => {
      const el = ovalo(c, f, 'g-marca');
      el.style.setProperty('--c', c);
      capa.append(el); marcas.set(clave(c, f), el);
    });
  };
  const vecinos = (c, f) => [[c + 1, f], [c - 1, f], [c, f + 1], [c, f - 1]].filter(([x, y]) => x >= 0 && x < C && y >= 0 && y < F);
  const capaJuego = document.createElementNS(NS, 'g');
  capaJuego.setAttribute('class', 'g-juego');
  svg.append(capaJuego);
  let juego = null;

  // Lápiz: con el mouse se marca al hacer clic o arrastrar; en el celular, con un toque.
  const punto = ev => new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const columna = ev => Math.max(0, Math.min(C - 1, Math.floor((punto(ev).x - 1) / COL)));
  const celda = ev => {
    const p = punto(ev), c = Math.floor((p.x - 1) / COL), f = Math.floor((p.y - ARRIBA) / FILA);
    return c >= 0 && c < C && f >= 0 && f < F ? [c, f] : null;
  };
  const fantasma = ovalo(0, 0, 'g-fantasma');
  fantasma.style.display = 'none';
  capa.before(fantasma);
  let trazo = null, tipo = 'mouse';
  const aplicar = x => { if (x) trazo === 'borrar' ? borrar(clave(...x)) : marcar(...x); };
  svg.addEventListener('pointerdown', ev => {
    tipo = ev.pointerType;
    if (tipo !== 'mouse') return;
    if (juego?.puntero) return juego.puntero(ev, true);
    const x = celda(ev);
    if (!x) return;
    trazo = marcas.has(clave(...x)) && !juego ? 'borrar' : 'marcar';
    aplicar(x);
  });
  svg.addEventListener('click', ev => {
    if (tipo === 'mouse' || ev.detail === 0) return;
    if (juego?.puntero) return juego.puntero(ev, true);
    const x = celda(ev);
    if (!x) return;
    trazo = marcas.has(clave(...x)) && !juego ? 'borrar' : 'marcar';
    aplicar(x); trazo = null;
  });
  svg.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse') return;
    if (juego?.puntero) { fantasma.style.display = 'none'; return juego.puntero(ev, false); }
    const x = celda(ev);
    fantasma.style.display = x ? '' : 'none';
    if (x) { fantasma.setAttribute('cx', cx(x[0])); fantasma.setAttribute('cy', cy(x[1])); }
    if (trazo && ev.buttons) aplicar(x);
  });
  svg.addEventListener('pointerleave', () => { fantasma.style.display = 'none'; });
  addEventListener('pointerup', () => { trazo = null; });

  // Serpiente: sola va hacia la marca más cercana; con flechas, WASD o deslizando, la guía quien juega.
  // Cuando no quedan marcas aparece una nueva, hasta que la serpiente choca.
  const DIRECCION = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
    w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  const serpiente = () => {
    const libre = [...Array(C).keys()].find(c => !nombre.some(([x]) => x === c)) ?? 0;
    const j = { cuerpo: [[libre, F - 1]], dir: [0, -1], crecer: 2, manual: false, giros: [] };
    const rumbo = () => {
      const cabeza = j.cuerpo[0], kc = clave(...cabeza);
      const ocupado = new Set(j.cuerpo.slice(0, -1).map(p => clave(...p)));
      const previo = new Map([[kc, null]]), cola = [cabeza];
      while (cola.length) {
        const p = cola.shift();
        if (p !== cabeza && marcas.has(clave(...p))) {
          let q = p;
          while (clave(...previo.get(clave(...q))) !== kc) q = previo.get(clave(...q));
          return [q[0] - cabeza[0], q[1] - cabeza[1]];
        }
        for (const n of vecinos(...p)) {
          const k = clave(...n);
          if (!previo.has(k) && !ocupado.has(k)) { previo.set(k, p); cola.push(n); }
        }
      }
      const libres = vecinos(...cabeza).filter(n => !ocupado.has(clave(...n)));
      const espacio = n => vecinos(...n).filter(m => !ocupado.has(clave(...m))).length;
      libres.sort((a, b) => espacio(b) - espacio(a));
      return libres.length ? [libres[0][0] - cabeza[0], libres[0][1] - cabeza[1]] : j.dir;
    };
    const dibujar = () => {
      while (capaJuego.children.length < j.cuerpo.length) capaJuego.append(ovalo(0, 0, 'g-cuerpo'));
      j.cuerpo.forEach(([c, f], i) => {
        capaJuego.children[i].setAttribute('cx', cx(c));
        capaJuego.children[i].setAttribute('cy', cy(f));
      });
    };
    const aparecer = () => {
      const ocupado = new Set(j.cuerpo.map(p => clave(...p)));
      const libres = [];
      for (let c = 0; c < C; c++) for (let f = 0; f < F; f++) if (!ocupado.has(clave(c, f))) libres.push([c, f]);
      if (!libres.length) return false;
      marcar(...libres[Math.floor(Math.random() * libres.length)]);
      return true;
    };
    const paso = () => {
      if (j.manual) {
        const giro = j.giros.shift();
        if (giro && (giro[0] !== -j.dir[0] || giro[1] !== -j.dir[1])) j.dir = giro;
      } else j.dir = rumbo();
      const n = [j.cuerpo[0][0] + j.dir[0], j.cuerpo[0][1] + j.dir[1]];
      const fuera = n[0] < 0 || n[0] >= C || n[1] < 0 || n[1] >= F;
      if (fuera || j.cuerpo.slice(0, -1).some(p => p[0] === n[0] && p[1] === n[1])) return terminar();
      j.cuerpo.unshift(n);
      if (marcas.has(clave(...n))) { borrar(clave(...n)); j.crecer += 1; }
      if (j.crecer > 0) j.crecer -= 1; else j.cuerpo.pop();
      dibujar();
      if (!marcas.size && !aparecer()) terminar();
    };
    const girar = dir => { if (j.giros.length < 3) { j.manual = true; j.giros.push(dir); } };
    j.tecla = ev => {
      const dir = DIRECCION[ev.key.length === 1 ? ev.key.toLowerCase() : ev.key];
      if (dir) { ev.preventDefault(); girar(dir); }
    };
    j.deslizar = (dx, dy) => girar(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
    j.parar = () => clearInterval(j.reloj);
    dibujar();
    j.reloj = setInterval(paso, 110);
    return j;
  };

  // Bolitas: se apunta arriba y se suelta; la bolita rebota entre las burbujas, se apila donde cae
  // y marca esa burbuja. Con 10 bolitas, cuatro marcas en línea ganan.
  const BOLITAS = 10;
  const bolitas = () => {
    limpiar();
    const j = { quedan: BOLITAS, apunta: Math.floor(C / 2), cayendo: false, fin: null };
    const mira = ovalo(j.apunta, 0, 'g-mira');
    capaJuego.append(mira);
    const contar = () => { marcador.textContent = j.quedan === 1 ? 'Queda 1 bolita' : `Quedan ${j.quedan} bolitas`; };
    const apuntar = c => {
      j.apunta = Math.max(0, Math.min(C - 1, c));
      mira.setAttribute('cx', cx(j.apunta));
      mira.classList.toggle('llena', marcas.has(clave(j.apunta, 0)));
    };
    const cuatro = () => {
      for (const k of marcas.keys()) {
        const [c, f] = k.split(',').map(Number);
        for (const [dc, df] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
          const l = [0, 1, 2, 3].map(i => [c + i * dc, f + i * df]);
          if (l.every(p => marcas.has(clave(...p)))) return l;
        }
      }
      return null;
    };
    const cerrar = texto => { marcador.textContent = texto; j.fin = setTimeout(terminar, 2200); };
    const soltar = () => {
      if (j.cayendo || j.fin || !j.quedan || marcas.has(clave(j.apunta, 0))) return;
      j.cayendo = true; j.quedan -= 1; contar();
      const camino = [[j.apunta, 0]];
      let c = j.apunta, f = 0;
      while (f < F - 1) {
        const m = Math.random(), nc = Math.max(0, Math.min(C - 1, c + (m < 1 / 6 ? -1 : m > 5 / 6 ? 1 : 0)));
        if (marcas.has(clave(nc, f + 1))) break;
        c = nc; f += 1; camino.push([c, f]);
      }
      const bola = ovalo(...camino[0], 'g-bolita');
      capaJuego.append(bola);
      const ms = quieto.matches ? 0 : 32, t0 = performance.now();
      const cuadro = t => {
        if (juego !== j) return bola.remove();
        const k = ms ? Math.max(0, (t - t0) / ms) : camino.length, i = Math.min(Math.floor(k), camino.length - 1);
        const a = camino[i], b = camino[Math.min(i + 1, camino.length - 1)], u = Math.min(k - i, 1);
        bola.setAttribute('cx', cx(a[0]) + (cx(b[0]) - cx(a[0])) * u);
        bola.setAttribute('cy', cy(a[1]) + (cy(b[1]) - cy(a[1])) * u);
        if (k < camino.length - 1) return requestAnimationFrame(cuadro);
        bola.remove(); marcar(c, f); j.cayendo = false; apuntar(j.apunta);
        const l = cuatro();
        if (l) {
          const raya = document.createElementNS(NS, 'line');
          raya.setAttribute('class', 'g-raya');
          raya.setAttribute('x1', cx(l[0][0])); raya.setAttribute('y1', cy(l[0][1]));
          raya.setAttribute('x2', cx(l[3][0])); raya.setAttribute('y2', cy(l[3][1]));
          capaJuego.append(raya);
          cerrar('Cuatro en línea');
        } else if (!j.quedan) cerrar('Sin cuatro en línea');
      };
      requestAnimationFrame(cuadro);
    };
    j.puntero = (ev, suelta) => { apuntar(columna(ev)); if (suelta) soltar(); };
    j.tecla = ev => {
      const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
      const enBoton = ev.target.closest && ev.target.closest('button, a');
      if (k === 'ArrowLeft' || k === 'a') { ev.preventDefault(); apuntar(j.apunta - 1); }
      else if (k === 'ArrowRight' || k === 'd') { ev.preventDefault(); apuntar(j.apunta + 1); }
      else if (k === 'ArrowDown' || k === 's' || (!enBoton && (k === ' ' || k === 'Enter'))) { ev.preventDefault(); soltar(); }
    };
    j.parar = () => clearTimeout(j.fin);
    contar();
    return j;
  };

  // Menú y fin de los juegos.
  const abrirMenu = (abrir, foco) => {
    menu.hidden = !abrir;
    boton.setAttribute('aria-expanded', String(abrir));
    if (abrir && foco) menu.querySelector('button').focus();
  };
  const empezar = cual => {
    capaJuego.replaceChildren(); capaJuego.classList.remove('se-va'); marcador.textContent = '';
    if (!marcas.size) restaurar();
    juego = cual === 'bolitas' ? bolitas() : serpiente();
    svg.classList.add('jugando'); boton.classList.add('jugando');
    boton.setAttribute('aria-label', 'Detener el juego');
  };
  const terminar = () => {
    if (!juego) return;
    juego.parar();
    juego = null;
    svg.classList.remove('jugando'); boton.classList.remove('jugando');
    boton.setAttribute('aria-label', 'Jugar');
    setTimeout(() => {
      if (juego) return;
      capaJuego.classList.add('se-va');
      setTimeout(() => {
        if (juego) return;
        capaJuego.replaceChildren(); capaJuego.classList.remove('se-va');
        marcador.textContent = '';
        restaurar();
      }, 320);
    }, 500);
  };
  boton.addEventListener('click', ev => (juego ? terminar() : abrirMenu(menu.hidden, ev.detail === 0)));
  menu.addEventListener('click', ev => {
    const b = ev.target.closest('[data-juego]');
    if (!b) return;
    abrirMenu(false);
    empezar(b.dataset.juego);
  });
  document.addEventListener('click', ev => {
    if (!menu.hidden && !menu.contains(ev.target) && !boton.contains(ev.target)) abrirMenu(false);
  });
  addEventListener('keydown', ev => {
    if (ev.key === 'Escape') {
      if (!menu.hidden) { abrirMenu(false); boton.focus(); return; }
      if (juego) return terminar();
    }
    if (juego) juego.tecla(ev);
  });
  let toque = null;
  svg.addEventListener('touchstart', ev => { toque = ev.touches[0]; }, { passive: true });
  svg.addEventListener('touchend', ev => {
    if (!juego?.deslizar || !toque) return;
    const dx = ev.changedTouches[0].clientX - toque.clientX, dy = ev.changedTouches[0].clientY - toque.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) juego.deslizar(dx, dy);
    toque = null;
  });
})();
