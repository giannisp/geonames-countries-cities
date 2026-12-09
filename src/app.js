import { writeFile } from 'node:fs/promises';
import path from 'node:path';

import { getCities, getCountries } from './util/geonames.js';

// stable sort by a string field, using plain code point comparison
const sortBy = (items, key) =>
  items.toSorted((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));

const exportData = async (countries, filename) => {
  const filepath = path.join(import.meta.dirname, `../build/${filename}`);
  await writeFile(filepath, JSON.stringify({ countries }, null, 2), 'utf8');

  console.log(`Exported data to build/${filename}`);
};

const rawCountries = await getCountries();
const countries = sortBy(rawCountries, 'name');

await exportData(countries, 'countries.json');

const cities = await getCities();

const countriesWithCities = countries.map((country) => {
  const countryCities = cities.filter(
    ({ country_code: countryCode }) => countryCode === country.iso,
  );

  return {
    ...country,
    cities: sortBy(
      countryCities.map(({ name, asciiname }) => ({ name, asciiname })),
      'asciiname',
    ),
  };
});

await exportData(countriesWithCities, 'countries-with-cities.json');
