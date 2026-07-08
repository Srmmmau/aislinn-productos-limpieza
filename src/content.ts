export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: 'droplet' | 'building' | 'car' | 'shirt' | 'shield' | 'waves' | 'sparkles' | 'broom' | 'dispenser' | 'paper' | 'box';
}

export const categories: Category[] = [
  {
    slug: 'limpieza',
    name: 'Limpieza',
    description: 'Productos para la limpieza diaria del hogar, oficina y negocio.',
    icon: 'droplet',
  },
  {
    slug: 'industrial',
    name: 'Industrial',
    description: 'Químicos y soluciones de alto rendimiento para uso industrial y comercial.',
    icon: 'building',
  },
  {
    slug: 'autos',
    name: 'Autos',
    description: 'Productos para el lavado, cuidado y detallado automotriz.',
    icon: 'car',
  },
  {
    slug: 'lavanderia',
    name: 'Lavandería',
    description: 'Detergentes y productos para el cuidado de la ropa.',
    icon: 'shirt',
  },
  {
    slug: 'desinfectantes',
    name: 'Desinfectantes',
    description: 'Desinfección y sanitización para todo tipo de espacios.',
    icon: 'shield',
  },
  {
    slug: 'albercas',
    name: 'Albercas',
    description: 'Productos para el mantenimiento y cuidado de albercas.',
    icon: 'waves',
  },
  {
    slug: 'cosmeticos',
    name: 'Cosméticos',
    description: 'Línea de productos cosméticos.',
    icon: 'sparkles',
  },
  {
    slug: 'jarcieria',
    name: 'Jarciería',
    description: 'Trapeadores, escobas, cubetas y accesorios de limpieza.',
    icon: 'broom',
  },
  {
    slug: 'dispensadores',
    name: 'Dispensadores',
    description: 'Dispensadores para jabón, gel y papel institucional.',
    icon: 'dispenser',
  },
  {
    slug: 'papel',
    name: 'Papel',
    description: 'Papel higiénico, toallas y productos de papel institucional.',
    icon: 'paper',
  },
  {
    slug: 'envases',
    name: 'Envases',
    description: 'Envases y contenedores para tus productos.',
    icon: 'box',
  },
];

export const sectors = [
  { name: 'Industria alimentaria', description: 'Higiene y sanitización para procesos de alimentos.' },
  { name: 'Hospitales', description: 'Desinfección de grado hospitalario para áreas críticas.' },
  { name: 'Bares y restaurantes', description: 'Limpieza y sanitización para cocina y área de servicio.' },
  { name: 'Comercios y oficinas', description: 'Mantenimiento e higiene para espacios de trabajo.' },
];

export const officePhones = ['5539069964', '5539080089', '5539023242', '5538411098'];

export const address = {
  street: 'Av. Ayuntamiento 156',
  colony: 'Centro Industrial Tlalnepantla',
  city: 'Tlalnepantla de Baz, Estado de México',
  zip: 'CP 54030',
  full: 'Av. Ayuntamiento 156, Centro Industrial Tlalnepantla, Tlalnepantla de Baz, Estado de México, CP 54030',
};
