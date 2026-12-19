import * as THREE from 'three';
import { ct } from './external-vendor/tex2';
import { tm } from './external-vendor/tex3';

/** Warm seasoned chestnut/walnut tabletop texture so grain & sheen read richly in morning light. */
export const oakTableTex = (): THREE.Texture =>
  ct('raisin_oak_table_v2', 512, 512, (g, r) => {
    g.fillStyle = '#4a2e1d';
    g.fillRect(0, 0, 512, 512);

    // Subtle board planks
    for (let y = 0; y < 512; y += 128) {
      g.fillStyle = `rgba(${68 + Math.floor(r() * 22)},${42 + Math.floor(r() * 14)},${26 + Math.floor(r() * 10)},0.65)`;
      g.fillRect(0, y, 512, 125);
      g.fillStyle = '#24150c';
      g.fillRect(0, y + 125, 512, 3);
    }

    // Flowing organic timber grain lines
    for (let i = 0; i < 460; i++) {
      const y0 = r() * 512;
      const alpha = 0.08 + r() * 0.16;
      g.strokeStyle = r() > 0.35 ? `rgba(34,19,10,${alpha})` : `rgba(140,89,52,${alpha * 0.72})`;
      g.lineWidth = 0.9 + r() * 2.4;
      g.beginPath();
      g.moveTo(0, y0);
      const amp = 2 + r() * 5.5;
      const phase = r() * Math.PI * 2;
      for (let x = 32; x <= 512; x += 32) {
        g.lineTo(x, y0 + Math.sin(x * 0.014 + phase) * amp);
      }
      g.stroke();
    }

    for (let i = 0; i < 800; i++) {
      g.fillStyle = `rgba(18,9,4,${0.06 + r() * 0.12})`;
      g.fillRect(r() * 512, r() * 512, 5 + r() * 14, 1.2);
    }
  });

/** Deep teal interior kitchen wall texture with rich plaster tonal depth. */
export const tealWallTex = (): THREE.Texture =>
  ct('raisin_teal_wall_v2', 512, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 512, 512);
    grd.addColorStop(0, '#225d72');
    grd.addColorStop(0.5, '#133b4a');
    grd.addColorStop(1, '#0b222c');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = r() > 0.5 ? `rgba(68,148,172,${r() * 0.06})` : `rgba(6,22,30,${r() * 0.08})`;
      const rad = 12 + r() * 38;
      g.beginPath();
      g.arc(r() * 512, r() * 512, rad, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Soft window sky gradient texture so window panes emit natural warm diffused daylight. */
export const windowLightTex = (): THREE.Texture =>
  ct('window_daylight_grad', 256, 256, (g) => {
    const grd = g.createRadialGradient(120, 96, 18, 128, 128, 175);
    grd.addColorStop(0, '#fff9e6');
    grd.addColorStop(0.45, '#ffdf9e');
    grd.addColorStop(0.85, '#eba858');
    grd.addColorStop(1, '#b67432');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

/** Rich dried-fruit leather micro-grain & muted satin crease bump map for organic raisins. */
export const raisinMicroBumpTex = (): THREE.Texture =>
  ct('raisin_micro_bump_v3', 256, 256, (g, r) => {
    g.fillStyle = '#7e7e7e';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2200; i++) {
      const shade = Math.floor(82 + r() * 88);
      g.fillStyle = `rgb(${shade},${shade},${shade})`;
      const x = r() * 256;
      const y = r() * 256;
      g.beginPath();
      g.ellipse(x, y, 1.4 + r() * 4.2, 0.9 + r() * 2.1, r() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Soft radial shadow sprite grounded beneath glass base. */
export const contactShadowTex = (): THREE.Texture =>
  ct('glass_contact_shadow_v2', 256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 16, 128, 128, 124);
    grd.addColorStop(0, 'rgba(6, 5, 4, 0.85)');
    grd.addColorStop(0.5, 'rgba(12, 10, 8, 0.48)');
    grd.addColorStop(0.82, 'rgba(18, 12, 8, 0.16)');
    grd.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

/** Warm golden-amber sunlight caustic spot projected on the oak table rightward of glass. */
export const causticLightTex = (): THREE.Texture =>
  ct('amber_caustic_pool_v2', 256, 256, (g) => {
    const grd = g.createRadialGradient(128, 128, 12, 128, 128, 120);
    grd.addColorStop(0, 'rgba(255, 232, 178, 0.65)');
    grd.addColorStop(0.36, 'rgba(255, 184, 92, 0.36)');
    grd.addColorStop(0.74, 'rgba(218, 124, 42, 0.11)');
    grd.addColorStop(1, 'rgba(218, 124, 42, 0.0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  });

export const buildTableMaterial = (): THREE.MeshStandardMaterial => {
  const m = tm('tableFloor', oakTableTex(), {
    rough: 0.28,
    metal: 0.05,
    bump: 0.012,
    rep: [3.5, 3.5],
  });
  m.name = 'tableFloor';
  return m;
};

export const buildWallMaterial = (): THREE.MeshStandardMaterial =>
  tm('tealWall', tealWallTex(), {
    rough: 0.85,
    metal: 0.0,
    bump: 0.008,
    rep: [1.5, 1.5],
  });
