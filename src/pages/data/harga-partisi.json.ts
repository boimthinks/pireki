import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const tipeEntries = await getCollection('tipe');
  const products = tipeEntries
    .map((entry) => ({
      slug: entry.data.slug,
      name: entry.data.title,
      system: entry.data.sistem ?? null,
      pricePerM2: parseInt(entry.data.price, 10),
      currency: 'IDR',
      unit: 'm2',
      url: `https://pireki.id/tipe/${entry.data.slug}/`,
      calculatorUrl: `https://pireki.id/tipe/${entry.data.slug}/#kalkulator-estimasi`,
      description: entry.data.description,
      specifications: entry.data.specifications,
    }))
    .sort((a, b) => a.pricePerM2 - b.pricePerM2);

  const data = {
    schemaVersion: '1.0',
    updatedAt: new Date().toISOString().slice(0, 10),
    source: 'https://pireki.id/tipe/',
    company: {
      name: 'CV. Pireki Asia',
      website: 'https://pireki.id',
      whatsapp: '0823-7673-7701',
      email: 'sales@pireki.id',
    },
    currency: 'IDR',
    unit: 'm2',
    priceNote: 'Harga referensi per m2. Harga akhir dikonfirmasi setelah survei lokasi.',
    excludes: [
      'Bahan Penunjang + Rel',
      'Finishing Standar',
      'Jasa Install',
      'Ongkos Kirim',
      'Tiket & Akomodasi Teknisi',
    ],
    products,
  };

  return new Response(JSON.stringify(data, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    },
  });
};
