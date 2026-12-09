# geonames-countries-cities

## Description

- Export geonames countries to JSON.
- Export combined geonames countries and main cities (population > 15000) to JSON.

No runtime dependencies, only Node.js built-ins.

## Requirements

- Node.js 26.14+ (see `.nvmrc`, run `nvm use`)
- `make`, `curl`, `unzip`

## Install

`make`

Creates the `data` and `build` directories, downloads the geonames data files into `data`, and installs dev dependencies.

## Run

`npm start`

Writes the output to:

- `build/countries.json`
- `build/countries-with-cities.json`

## Lint

`npm run eslint`

## Customize output

Comment/uncomment fields at `src/util/geonames.js`.  
Please note that `country.name` and `city.asciiname` fields are used for sorting.

## Field info

https://download.geonames.org/export/dump/
