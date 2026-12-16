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

// Grilla del nombre: se marca con el lápiz y una serpiente se come las marcas.
(() => {
  const svg = document.querySelector('.grilla');
  const boton = document.querySelector('[data-serpiente]');
  if (!svg || !boton) return;
  const NS = 'http://www.w3.org/2000/svg';
  const d = svg.dataset, COL = +d.col, FILA = +d.fila, ARRIBA = +d.arriba, C = +d.columnas, F = +d.filas;
  const capa = svg.querySelector('.g-marcas');
  const clave = (c, f) => c + ',' + f;
  const nombre = [...capa.children].map(m => [+m.dataset.c, +m.dataset.f]);
  const marcas = new Map([...capa.children].map(m => [clave(+m.dataset.c, +m.dataset.f), m]));

  const ovalo = (c, f, clase) => {
    const el = document.createElementNS(NS, 'ellipse');
    el.setAttribute('cx', c * COL + COL / 2 + 1);
    el.setAttribute('cy', ARRIBA + f * FILA + FILA / 2);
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

  // Lápiz: con el mouse se marca al hacer clic o arrastrar; en el celular, con un toque.
  const celda = ev => {
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const c = Math.floor((p.x - 1) / COL), f = Math.floor((p.y - ARRIBA) / FILA);
    return c >= 0 && c < C && f >= 0 && f < F ? [c, f] : null;
  };
  const fantasma = ovalo(0, 0, 'g-fantasma');
  fantasma.style.display = 'none';
  capa.before(fantasma);
  let trazo = null, juego = null, tipo = 'mouse';
  const aplicar = x => { if (x) trazo === 'borrar' ? borrar(clave(...x)) : marcar(...x); };
  svg.addEventListener('pointerdown', ev => {
    tipo = ev.pointerType;
    const x = celda(ev);
    if (!x || tipo !== 'mouse') return;
    trazo = marcas.has(clave(...x)) && !juego ? 'borrar' : 'marcar';
    aplicar(x);
  });
  svg.addEventListener('click', ev => {
    if (tipo === 'mouse' || ev.detail === 0) return;
    const x = celda(ev);
    if (!x) return;
    trazo = marcas.has(clave(...x)) && !juego ? 'borrar' : 'marcar';
    aplicar(x); trazo = null;
  });
  svg.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse') return;
    const x = celda(ev);
    fantasma.style.display = x ? '' : 'none';
    if (x) { fantasma.setAttribute('cx', x[0] * COL + COL / 2 + 1); fantasma.setAttribute('cy', ARRIBA + x[1] * FILA + FILA / 2); }
    if (trazo && ev.buttons) aplicar(x);
  });
  svg.addEventListener('pointerleave', () => { fantasma.style.display = 'none'; });
  addEventListener('pointerup', () => { trazo = null; });

  // Serpiente: sola va hacia la marca más cercana; con flechas, WASD o deslizando, la guía quien juega.
  const cuerpoG = document.createElementNS(NS, 'g');
  cuerpoG.setAttribute('class', 'g-serpiente');
  svg.append(cuerpoG);
  const vecinos = (c, f) => [[c + 1, f], [c - 1, f], [c, f + 1], [c, f - 1]].filter(([x, y]) => x >= 0 && x < C && y >= 0 && y < F);

  const rumbo = cuerpo => {
    const cabeza = cuerpo[0], kc = clave(...cabeza);
    const ocupado = new Set(cuerpo.slice(0, -1).map(p => clave(...p)));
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
    return libres.length ? [libres[0][0] - cabeza[0], libres[0][1] - cabeza[1]] : juego.dir;
  };

  const dibujar = () => {
    while (cuerpoG.children.length < juego.cuerpo.length) cuerpoG.append(ovalo(0, 0));
    juego.cuerpo.forEach(([c, f], i) => {
      cuerpoG.children[i].setAttribute('cx', c * COL + COL / 2 + 1);
      cuerpoG.children[i].setAttribute('cy', ARRIBA + f * FILA + FILA / 2);
    });
  };

  const terminar = () => {
    if (!juego) return;
    clearInterval(juego.reloj);
    juego = null;
    svg.classList.remove('jugando');
    boton.textContent = 'Soltar la serpiente';
    setTimeout(() => {
      cuerpoG.classList.add('se-va');
      setTimeout(() => {
        cuerpoG.replaceChildren(); cuerpoG.classList.remove('se-va');
        [...marcas.keys()].forEach(borrar);
        nombre.forEach(([c, f]) => {
          const el = ovalo(c, f, 'g-marca');
          el.style.setProperty('--c', c);
          capa.append(el); marcas.set(clave(c, f), el);
        });
      }, 320);
    }, 500);
  };

  const paso = () => {
    const j = juego;
    if (j.manual) {
      const giro = j.giros.shift();
      if (giro && (giro[0] !== -j.dir[0] || giro[1] !== -j.dir[1])) j.dir = giro;
    } else j.dir = rumbo(j.cuerpo);
    const n = [j.cuerpo[0][0] + j.dir[0], j.cuerpo[0][1] + j.dir[1]];
    const fuera = n[0] < 0 || n[0] >= C || n[1] < 0 || n[1] >= F;
    if (fuera || j.cuerpo.slice(0, -1).some(p => p[0] === n[0] && p[1] === n[1]) || ++j.pasos > 1500) return terminar();
    j.cuerpo.unshift(n);
    if (marcas.has(clave(...n))) { borrar(clave(...n)); j.crecer += 1; }
    if (j.crecer > 0) j.crecer -= 1; else j.cuerpo.pop();
    dibujar();
    if (!marcas.size) terminar();
  };

  const soltar = () => {
    const libre = [...Array(C).keys()].find(c => !nombre.some(([x]) => x === c)) ?? 0;
    juego = { cuerpo: [[libre, F - 1]], dir: [0, -1], crecer: 2, pasos: 0, manual: false, giros: [] };
    svg.classList.add('jugando');
    boton.textContent = 'Detener';
    dibujar();
    juego.reloj = setInterval(paso, 110);
  };
  boton.addEventListener('click', () => (juego ? terminar() : soltar()));

  const DIRECCION = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0],
    w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  const girar = dir => { if (juego && juego.giros.length < 3) { juego.manual = true; juego.giros.push(dir); } };
  addEventListener('keydown', ev => {
    if (!juego) return;
    if (ev.key === 'Escape') return terminar();
    const dir = DIRECCION[ev.key.length === 1 ? ev.key.toLowerCase() : ev.key];
    if (dir) { ev.preventDefault(); girar(dir); }
  });
  let toque = null;
  svg.addEventListener('touchstart', ev => { toque = ev.touches[0]; }, { passive: true });
  svg.addEventListener('touchend', ev => {
    if (!juego || !toque) return;
    const dx = ev.changedTouches[0].clientX - toque.clientX, dy = ev.changedTouches[0].clientY - toque.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 24) girar(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
    toque = null;
  });
})();
