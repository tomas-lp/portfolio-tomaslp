import type { ImageMetadata } from 'astro';
import type { ProjectBackgroundId } from '../components/backgrounds/ProjectBackground.astro';

import capturaHervie from '../assets/captura-hervie.webp';
import capturaMateriasUtn from '../assets/captura-materiasutn.webp';
import capturaGestionSeguros from '../assets/captura-gestionseguros.webp';
import capturaGisLab from '../assets/captura-gislab.webp';
import capturaLabadmin from '../assets/captura-labadmin.webp';

export interface ProjectLink {
  type: 'demo' | 'figma' | 'github';
  href: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  titleVariant: 'large' | 'medium';
  tags: string[];
  description: string;
  imagePosition: 'left' | 'right';
  mediaVariant: 'hervie' | 'standard';
  screenshot: ImageMetadata;
  screenshotAlt: string;
  background: ProjectBackgroundId;
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: 'hervie',
    title: 'Hervie',
    titleVariant: 'large',
    tags: ['React', 'React Native Expo', 'Supabase'],
    description:
      'Una app pensada para que puedas seguir una dieta de forma rápida. ¿Podés comerlo? Descubrilo en un sólo paso.',
    imagePosition: 'left',
    mediaVariant: 'hervie',
    screenshot: capturaHervie,
    screenshotAlt: 'Captura de pantalla de la aplicación móvil Hervie',
    background: 'hervie',
    links: [
      {
        type: 'figma',
        href: 'https://www.figma.com/design/DKozcCEgSEVvLHumkwyCJl/App?m=auto&t=ddMm7MDOBCYWUHcR-1',
        label: 'Ver diseño de Hervie en Figma',
      },
      {
        type: 'github',
        href: 'https://github.com/herviehq/hervie',
        label: 'Ver repositorio de Hervie en GitHub',
      },
    ],
  },
  {
    id: 'materias-utn',
    title: 'Materias UTN',
    titleVariant: 'large',
    tags: ['React', 'Vite', 'Tailwind 4', 'shadcn'],
    description:
      'Un gestor de asignaturas con un creador de horarios para tener siempre tu estado académico actualizado.',
    imagePosition: 'right',
    mediaVariant: 'standard',
    screenshot: capturaMateriasUtn,
    screenshotAlt: 'Captura de pantalla de la aplicación web Materias UTN',
    background: 'materias-utn',
    links: [
      {
        type: 'demo',
        href: 'https://materias-utn.vercel.app',
        label: 'Abrir sitio web de Materias UTN',
      },
      {
        type: 'figma',
        href: 'https://www.figma.com/design/WzUuHZZ5Lfglce3XRWZHHZ/Materias-UTN?m=auto&t=ddMm7MDOBCYWUHcR-6',
        label: 'Ver diseño de Materias UTN en Figma',
      },
      {
        type: 'github',
        href: 'https://github.com/tomas-lp/materias-utn',
        label: 'Ver repositorio de Materias UTN en GitHub',
      },
    ],
  },
  {
    id: 'gestion-seguros',
    title: 'Gestión de seguros',
    titleVariant: 'medium',
    tags: ['React', 'Vite', 'Tauri', 'Rust', 'Tailwind 4'],
    description:
      'Un administrador de clientes creado para una asesora de seguros, con manejo de archivos locales e implementación como desktop app.',
    imagePosition: 'left',
    mediaVariant: 'standard',
    screenshot: capturaGestionSeguros,
    screenshotAlt:
      'Captura de pantalla de la aplicación de escritorio Gestión de seguros',
    background: 'gestion-seguros',
    links: [
      {
        type: 'figma',
        href: 'https://www.figma.com/design/CiKwHxcwYucO520PpYUJfL/Gestion-de-Seguros?m=auto&t=ddMm7MDOBCYWUHcR-1',
        label: 'Ver diseño de Gestión de seguros en Figma',
      },
      {
        type: 'github',
        href: 'https://github.com/tomas-lp/gestion-de-seguros',
        label: 'Ver repositorio de Gestión de seguros en GitHub',
      },
    ],
  },
  {
    id: 'gis-lab',
    title: 'GIS Lab',
    titleVariant: 'large',
    tags: ['React', 'Vite', 'OpenLayers'],
    description:
      'Un visualizador de mapas conectado a servidores WMS. Creado como parte de un proyecto de la universidad.',
    imagePosition: 'right',
    mediaVariant: 'standard',
    screenshot: capturaGisLab,
    screenshotAlt: 'Captura de pantalla del visualizador de mapas GIS Lab',
    background: 'gis-lab',
    links: [
      {
        type: 'figma',
        href: 'https://www.figma.com/design/dwuSuhw0HLxPpU2ec5xYpj/Lab-GIS?m=auto&t=ddMm7MDOBCYWUHcR-6',
        label: 'Ver diseño de GIS Lab en Figma',
      },
      {
        type: 'github',
        href: 'https://github.com/tomas-lp/gis-tpi',
        label: 'Ver repositorio de GIS Lab en GitHub',
      },
    ],
  },
  {
    id: 'labadmin',
    title: 'Labadmin',
    titleVariant: 'large',
    tags: ['React', 'Vite', 'Tailwind 4', 'shadcn'],
    description:
      'Una app para administrar los laboratorios de informática de la universidad.',
    imagePosition: 'left',
    mediaVariant: 'standard',
    screenshot: capturaLabadmin,
    screenshotAlt: 'Captura de pantalla de la aplicación web Labadmin',
    background: 'labadmin',
    links: [
      {
        type: 'github',
        href: 'https://github.com/tomas-lp/labadmin',
        label: 'Ver repositorio de Labadmin en GitHub',
      },
    ],
  },
];
