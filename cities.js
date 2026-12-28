'use strict';

const cities = [
  {
    "name": "Antalya",
    "country": "TR",
    "slug": "antalya",
    "cover": "photo-antalya-1",
    "images": [
      "photo-antalya-1",
      "photo-antalya-2",
      "photo-antalya-3",
      "photo-antalya-4"
    ]
  },
  {
    "name": "Barcelona",
    "country": "ES",
    "slug": "barcelona",
    "cover": "photo-barcelona-1",
    "images": [
      "photo-barcelona-1",
      "photo-barcelona-2",
      "photo-barcelona-3",
      "photo-barcelona-4",
      "photo-barcelona-5",
      "photo-barcelona-6",
      "photo-barcelona-7",
      "photo-barcelona-8",
      "photo-barcelona-9",
      "photo-barcelona-10",
      "photo-barcelona-11",
      "photo-barcelona-12",
      "photo-barcelona-13",
      "photo-barcelona-14",
      "photo-barcelona-15"
    ]
  },
  {
    "name": "Brighton",
    "country": "UK",
    "slug": "brighton",
    "cover": "photo-brighton-1",
    "images": [
      "photo-brighton-1",
      "photo-brighton-2",
      "photo-brighton-3",
      "photo-brighton-4"
    ]
  },
  {
    "name": "Cappadocia",
    "country": "TR",
    "slug": "cappadocia",
    "cover": "photo-cappadocia-1",
    "images": [
      "photo-cappadocia-1",
      "photo-cappadocia-2",
      "photo-cappadocia-3",
      "photo-cappadocia-4",
      "photo-cappadocia-5",
      "photo-cappadocia-6",
      "photo-cappadocia-7",
      "photo-cappadocia-8",
      "photo-cappadocia-9",
      "photo-cappadocia-10",
      "photo-cappadocia-11",
      "photo-cappadocia-12"
    ]
  },
  {
    "name": "Edinburgh",
    "country": "UK",
    "slug": "edinburgh",
    "cover": "photo-edinburgh-1",
    "images": [
      "photo-edinburgh-1",
      "photo-edinburgh-2",
      "photo-edinburgh-3",
      "photo-edinburgh-4"
    ]
  },
  {
    "name": "Huizhou",
    "country": "CN",
    "slug": "huizhou",
    "cover": "photo-huizhou-1",
    "images": [
      "photo-huizhou-1",
      "photo-huizhou-2",
      "photo-huizhou-3",
      "photo-huizhou-4",
      "photo-huizhou-5",
      "photo-huizhou-6",
      "photo-huizhou-7",
      "photo-huizhou-8",
      "photo-huizhou-9",
      "photo-huizhou-10",
      "photo-huizhou-11",
      "photo-huizhou-12"
    ]
  },
  {
    "name": "Istanbul",
    "country": "TR",
    "slug": "istanbul",
    "cover": "photo-istanbul-1",
    "images": [
      "photo-istanbul-1",
      "photo-istanbul-2",
      "photo-istanbul-3",
      "photo-istanbul-4",
      "photo-istanbul-5",
      "photo-istanbul-6",
      "photo-istanbul-7",
      "photo-istanbul-8"
    ]
  },
  {
    "name": "Madrid",
    "country": "ES",
    "slug": "madrid",
    "cover": "photo-madrid-1",
    "images": [
      "photo-madrid-1",
      "photo-madrid-2",
      "photo-madrid-3",
      "photo-madrid-4",
      "photo-madrid-5",
      "photo-madrid-6",
      "photo-madrid-7",
      "photo-madrid-8"
    ]
  },
  {
    "name": "Mallorca",
    "country": "ES",
    "slug": "mallorca",
    "cover": "photo-mallorca-1",
    "images": [
      "photo-mallorca-1",
      "photo-mallorca-2",
      "photo-mallorca-3",
      "photo-mallorca-4",
      "photo-mallorca-5",
      "photo-mallorca-6"
    ]
  },
  {
    "name": "Marseilles",
    "country": "FR",
    "slug": "marseilles",
    "cover": "photo-marseilles-1",
    "images": [
      "photo-marseilles-1",
      "photo-marseilles-2",
      "photo-marseilles-3",
      "photo-marseilles-4",
      "photo-marseilles-5",
      "photo-marseilles-6",
      "photo-marseilles-7",
      "photo-marseilles-8",
      "photo-marseilles-9",
      "photo-marseilles-10",
      "photo-marseilles-11",
      "photo-marseilles-12"
    ]
  },
  {
    "name": "Milan",
    "country": "IT",
    "slug": "milan",
    "cover": "photo-milan-1",
    "images": [
      "photo-milan-1",
      "photo-milan-2",
      "photo-milan-3",
      "photo-milan-4",
      "photo-milan-5",
      "photo-milan-6",
      "photo-milan-7",
      "photo-milan-8",
      "photo-milan-9",
      "photo-milan-10",
      "photo-milan-11",
      "photo-milan-12"
    ]
  },
  {
    "name": "Modena",
    "country": "IT",
    "slug": "modena",
    "cover": "photo-modena-1",
    "images": [
      "photo-modena-1",
      "photo-modena-2",
      "photo-modena-3",
      "photo-modena-4",
      "photo-modena-5",
      "photo-modena-6",
      "photo-modena-7",
      "photo-modena-8",
      "photo-modena-9",
      "photo-modena-10"
    ]
  },
  {
    "name": "Oxford",
    "country": "UK",
    "slug": "oxford",
    "cover": "photo-oxford-1",
    "images": [
      "photo-oxford-1",
      "photo-oxford-2",
      "photo-oxford-3",
      "photo-oxford-4",
      "photo-oxford-5",
      "photo-oxford-6"
    ]
  },
  {
    "name": "Paris",
    "country": "FR",
    "slug": "paris",
    "cover": "photo-paris-1",
    "images": [
      "photo-paris-1",
      "photo-paris-2",
      "photo-paris-3",
      "photo-paris-4",
      "photo-paris-5",
      "photo-paris-6",
      "photo-paris-7",
      "photo-paris-8",
      "photo-paris-9",
      "photo-paris-10",
      "photo-paris-11",
      "photo-paris-12",
      "photo-paris-13",
      "photo-paris-14",
      "photo-paris-15",
      "photo-paris-16",
      "photo-paris-17",
      "photo-paris-18"
    ]
  },
  {
    "name": "Rotterdam",
    "country": "NL",
    "slug": "rotterdam",
    "cover": "r8",
    "images": [
      "r8",
      "r1",
      "r2",
      "r3",
      "r4",
      "r5",
      "r6",
      "r7",
      "r9",
      "r10"
    ]
  },
  {
    "name": "Sevilla",
    "country": "ES",
    "slug": "sevilla",
    "cover": "photo-sevilla-1",
    "images": [
      "photo-sevilla-1",
      "photo-sevilla-2",
      "photo-sevilla-3",
      "photo-sevilla-4",
      "photo-sevilla-5",
      "photo-sevilla-6",
      "photo-sevilla-7",
      "photo-sevilla-8",
      "photo-sevilla-9",
      "photo-sevilla-10"
    ]
  },
  {
    "name": "Windermere",
    "country": "UK",
    "slug": "windermere",
    "cover": "photo-windermere-1",
    "images": [
      "photo-windermere-1",
      "photo-windermere-2",
      "photo-windermere-3",
      "photo-windermere-4",
      "photo-windermere-5",
      "photo-windermere-6",
      "photo-windermere-7",
      "photo-windermere-8"
    ]
  }
];

for(const [key, item] of Object.entries({
  "photo-antalya-1": {
    "ratio": 0.75,
    "en": "Antalya · 1",
    "zh": "Antalya · 1"
  },
  "photo-antalya-2": {
    "ratio": 0.75,
    "en": "Antalya · 2",
    "zh": "Antalya · 2"
  },
  "photo-antalya-3": {
    "ratio": 0.75,
    "en": "Antalya · 3",
    "zh": "Antalya · 3"
  },
  "photo-antalya-4": {
    "ratio": 0.75,
    "en": "Antalya · 4",
    "zh": "Antalya · 4"
  },
  "photo-barcelona-1": {
    "ratio": 0.75,
    "en": "Barcelona · 1",
    "zh": "Barcelona · 1"
  },
  "photo-barcelona-2": {
    "ratio": 0.75,
    "en": "Barcelona · 2",
    "zh": "Barcelona · 2"
  },
  "photo-barcelona-3": {
    "ratio": 0.75,
    "en": "Barcelona · 3",
    "zh": "Barcelona · 3"
  },
  "photo-barcelona-4": {
    "ratio": 0.75,
    "en": "Barcelona · 4",
    "zh": "Barcelona · 4"
  },
  "photo-barcelona-5": {
    "ratio": 0.75,
    "en": "Barcelona · 5",
    "zh": "Barcelona · 5"
  },
  "photo-barcelona-6": {
    "ratio": 0.75,
    "en": "Barcelona · 6",
    "zh": "Barcelona · 6"
  },
  "photo-barcelona-7": {
    "ratio": 1.333333,
    "en": "Barcelona · 7",
    "zh": "Barcelona · 7"
  },
  "photo-barcelona-8": {
    "ratio": 0.75,
    "en": "Barcelona · 8",
    "zh": "Barcelona · 8"
  },
  "photo-barcelona-9": {
    "ratio": 0.75,
    "en": "Barcelona · 9",
    "zh": "Barcelona · 9"
  },
  "photo-barcelona-10": {
    "ratio": 0.75,
    "en": "Barcelona · 10",
    "zh": "Barcelona · 10"
  },
  "photo-barcelona-11": {
    "ratio": 0.75,
    "en": "Barcelona · 11",
    "zh": "Barcelona · 11"
  },
  "photo-barcelona-12": {
    "ratio": 0.75,
    "en": "Barcelona · 12",
    "zh": "Barcelona · 12"
  },
  "photo-barcelona-13": {
    "ratio": 0.75,
    "en": "Barcelona · 13",
    "zh": "Barcelona · 13"
  },
  "photo-barcelona-14": {
    "ratio": 0.75,
    "en": "Barcelona · 14",
    "zh": "Barcelona · 14"
  },
  "photo-barcelona-15": {
    "ratio": 0.75,
    "en": "Barcelona · 15",
    "zh": "Barcelona · 15"
  },
  "photo-brighton-1": {
    "ratio": 1.464286,
    "en": "Brighton · 1",
    "zh": "Brighton · 1"
  },
  "photo-brighton-2": {
    "ratio": 1.5,
    "en": "Brighton · 2",
    "zh": "Brighton · 2"
  },
  "photo-brighton-3": {
    "ratio": 1.5,
    "en": "Brighton · 3",
    "zh": "Brighton · 3"
  },
  "photo-brighton-4": {
    "ratio": 1.5,
    "en": "Brighton · 4",
    "zh": "Brighton · 4"
  },
  "photo-cappadocia-1": {
    "ratio": 0.75,
    "en": "Cappadocia · 1",
    "zh": "Cappadocia · 1"
  },
  "photo-cappadocia-2": {
    "ratio": 1.333333,
    "en": "Cappadocia · 2",
    "zh": "Cappadocia · 2"
  },
  "photo-cappadocia-3": {
    "ratio": 1.333333,
    "en": "Cappadocia · 3",
    "zh": "Cappadocia · 3"
  },
  "photo-cappadocia-4": {
    "ratio": 0.75,
    "en": "Cappadocia · 4",
    "zh": "Cappadocia · 4"
  },
  "photo-cappadocia-5": {
    "ratio": 0.75,
    "en": "Cappadocia · 5",
    "zh": "Cappadocia · 5"
  },
  "photo-cappadocia-6": {
    "ratio": 0.75,
    "en": "Cappadocia · 6",
    "zh": "Cappadocia · 6"
  },
  "photo-cappadocia-7": {
    "ratio": 0.75,
    "en": "Cappadocia · 7",
    "zh": "Cappadocia · 7"
  },
  "photo-cappadocia-8": {
    "ratio": 0.75,
    "en": "Cappadocia · 8",
    "zh": "Cappadocia · 8"
  },
  "photo-cappadocia-9": {
    "ratio": 1.333333,
    "en": "Cappadocia · 9",
    "zh": "Cappadocia · 9"
  },
  "photo-cappadocia-10": {
    "ratio": 0.75,
    "en": "Cappadocia · 10",
    "zh": "Cappadocia · 10"
  },
  "photo-cappadocia-11": {
    "ratio": 0.75,
    "en": "Cappadocia · 11",
    "zh": "Cappadocia · 11"
  },
  "photo-cappadocia-12": {
    "ratio": 0.75,
    "en": "Cappadocia · 12",
    "zh": "Cappadocia · 12"
  },
  "photo-edinburgh-1": {
    "ratio": 0.749875,
    "en": "Edinburgh · 1",
    "zh": "Edinburgh · 1"
  },
  "photo-edinburgh-2": {
    "ratio": 0.725203,
    "en": "Edinburgh · 2",
    "zh": "Edinburgh · 2"
  },
  "photo-edinburgh-3": {
    "ratio": 1.333114,
    "en": "Edinburgh · 3",
    "zh": "Edinburgh · 3"
  },
  "photo-edinburgh-4": {
    "ratio": 0.742205,
    "en": "Edinburgh · 4",
    "zh": "Edinburgh · 4"
  },
  "photo-huizhou-1": {
    "ratio": 0.726423,
    "en": "Huizhou · 1",
    "zh": "Huizhou · 1"
  },
  "photo-huizhou-2": {
    "ratio": 1.776173,
    "en": "Huizhou · 2",
    "zh": "Huizhou · 2"
  },
  "photo-huizhou-3": {
    "ratio": 1.5,
    "en": "Huizhou · 3",
    "zh": "Huizhou · 3"
  },
  "photo-huizhou-4": {
    "ratio": 1.776173,
    "en": "Huizhou · 4",
    "zh": "Huizhou · 4"
  },
  "photo-huizhou-5": {
    "ratio": 1.776173,
    "en": "Huizhou · 5",
    "zh": "Huizhou · 5"
  },
  "photo-huizhou-6": {
    "ratio": 1.776173,
    "en": "Huizhou · 6",
    "zh": "Huizhou · 6"
  },
  "photo-huizhou-7": {
    "ratio": 0.713008,
    "en": "Huizhou · 7",
    "zh": "Huizhou · 7"
  },
  "photo-huizhou-8": {
    "ratio": 1.776173,
    "en": "Huizhou · 8",
    "zh": "Huizhou · 8"
  },
  "photo-huizhou-9": {
    "ratio": 1.777457,
    "en": "Huizhou · 9",
    "zh": "Huizhou · 9"
  },
  "photo-huizhou-10": {
    "ratio": 1.776173,
    "en": "Huizhou · 10",
    "zh": "Huizhou · 10"
  },
  "photo-huizhou-11": {
    "ratio": 1.777457,
    "en": "Huizhou · 11",
    "zh": "Huizhou · 11"
  },
  "photo-huizhou-12": {
    "ratio": 0.60122,
    "en": "Huizhou · 12",
    "zh": "Huizhou · 12"
  },
  "photo-istanbul-1": {
    "ratio": 0.75,
    "en": "Istanbul · 1",
    "zh": "Istanbul · 1"
  },
  "photo-istanbul-2": {
    "ratio": 0.75,
    "en": "Istanbul · 2",
    "zh": "Istanbul · 2"
  },
  "photo-istanbul-3": {
    "ratio": 0.750644,
    "en": "Istanbul · 3",
    "zh": "Istanbul · 3"
  },
  "photo-istanbul-4": {
    "ratio": 0.75,
    "en": "Istanbul · 4",
    "zh": "Istanbul · 4"
  },
  "photo-istanbul-5": {
    "ratio": 0.75,
    "en": "Istanbul · 5",
    "zh": "Istanbul · 5"
  },
  "photo-istanbul-6": {
    "ratio": 1.333333,
    "en": "Istanbul · 6",
    "zh": "Istanbul · 6"
  },
  "photo-istanbul-7": {
    "ratio": 0.750733,
    "en": "Istanbul · 7",
    "zh": "Istanbul · 7"
  },
  "photo-istanbul-8": {
    "ratio": 0.75,
    "en": "Istanbul · 8",
    "zh": "Istanbul · 8"
  },
  "photo-madrid-1": {
    "ratio": 1.264164,
    "en": "Madrid · 1",
    "zh": "Madrid · 1"
  },
  "photo-madrid-2": {
    "ratio": 0.999417,
    "en": "Madrid · 2",
    "zh": "Madrid · 2"
  },
  "photo-madrid-3": {
    "ratio": 0.997706,
    "en": "Madrid · 3",
    "zh": "Madrid · 3"
  },
  "photo-madrid-4": {
    "ratio": 0.77138,
    "en": "Madrid · 4",
    "zh": "Madrid · 4"
  },
  "photo-madrid-5": {
    "ratio": 0.649414,
    "en": "Madrid · 5",
    "zh": "Madrid · 5"
  },
  "photo-madrid-6": {
    "ratio": 0.879972,
    "en": "Madrid · 6",
    "zh": "Madrid · 6"
  },
  "photo-madrid-7": {
    "ratio": 0.998238,
    "en": "Madrid · 7",
    "zh": "Madrid · 7"
  },
  "photo-madrid-8": {
    "ratio": 1,
    "en": "Madrid · 8",
    "zh": "Madrid · 8"
  },
  "photo-mallorca-1": {
    "ratio": 0.722277,
    "en": "Mallorca · 1",
    "zh": "Mallorca · 1"
  },
  "photo-mallorca-2": {
    "ratio": 0.847838,
    "en": "Mallorca · 2",
    "zh": "Mallorca · 2"
  },
  "photo-mallorca-3": {
    "ratio": 0.834239,
    "en": "Mallorca · 3",
    "zh": "Mallorca · 3"
  },
  "photo-mallorca-4": {
    "ratio": 0.763077,
    "en": "Mallorca · 4",
    "zh": "Mallorca · 4"
  },
  "photo-mallorca-5": {
    "ratio": 0.651855,
    "en": "Mallorca · 5",
    "zh": "Mallorca · 5"
  },
  "photo-mallorca-6": {
    "ratio": 0.761006,
    "en": "Mallorca · 6",
    "zh": "Mallorca · 6"
  },
  "photo-marseilles-1": {
    "ratio": 1.603651,
    "en": "Marseilles · 1",
    "zh": "Marseilles · 1"
  },
  "photo-marseilles-2": {
    "ratio": 1.060802,
    "en": "Marseilles · 2",
    "zh": "Marseilles · 2"
  },
  "photo-marseilles-3": {
    "ratio": 0.75,
    "en": "Marseilles · 3",
    "zh": "Marseilles · 3"
  },
  "photo-marseilles-4": {
    "ratio": 0.75,
    "en": "Marseilles · 4",
    "zh": "Marseilles · 4"
  },
  "photo-marseilles-5": {
    "ratio": 0.744083,
    "en": "Marseilles · 5",
    "zh": "Marseilles · 5"
  },
  "photo-marseilles-6": {
    "ratio": 0.75,
    "en": "Marseilles · 6",
    "zh": "Marseilles · 6"
  },
  "photo-marseilles-7": {
    "ratio": 0.75,
    "en": "Marseilles · 7",
    "zh": "Marseilles · 7"
  },
  "photo-marseilles-8": {
    "ratio": 1.50643,
    "en": "Marseilles · 8",
    "zh": "Marseilles · 8"
  },
  "photo-marseilles-9": {
    "ratio": 1.330449,
    "en": "Marseilles · 9",
    "zh": "Marseilles · 9"
  },
  "photo-marseilles-10": {
    "ratio": 1.333333,
    "en": "Marseilles · 10",
    "zh": "Marseilles · 10"
  },
  "photo-marseilles-11": {
    "ratio": 0.75,
    "en": "Marseilles · 11",
    "zh": "Marseilles · 11"
  },
  "photo-marseilles-12": {
    "ratio": 1.414515,
    "en": "Marseilles · 12",
    "zh": "Marseilles · 12"
  },
  "photo-milan-1": {
    "ratio": 0.666667,
    "en": "Milan · 1",
    "zh": "Milan · 1"
  },
  "photo-milan-2": {
    "ratio": 0.666667,
    "en": "Milan · 2",
    "zh": "Milan · 2"
  },
  "photo-milan-3": {
    "ratio": 1.5,
    "en": "Milan · 3",
    "zh": "Milan · 3"
  },
  "photo-milan-4": {
    "ratio": 0.666667,
    "en": "Milan · 4",
    "zh": "Milan · 4"
  },
  "photo-milan-5": {
    "ratio": 1.5,
    "en": "Milan · 5",
    "zh": "Milan · 5"
  },
  "photo-milan-6": {
    "ratio": 1.5,
    "en": "Milan · 6",
    "zh": "Milan · 6"
  },
  "photo-milan-7": {
    "ratio": 0.66626,
    "en": "Milan · 7",
    "zh": "Milan · 7"
  },
  "photo-milan-8": {
    "ratio": 0.666667,
    "en": "Milan · 8",
    "zh": "Milan · 8"
  },
  "photo-milan-9": {
    "ratio": 0.666667,
    "en": "Milan · 9",
    "zh": "Milan · 9"
  },
  "photo-milan-10": {
    "ratio": 1.5,
    "en": "Milan · 10",
    "zh": "Milan · 10"
  },
  "photo-milan-11": {
    "ratio": 1.5,
    "en": "Milan · 11",
    "zh": "Milan · 11"
  },
  "photo-milan-12": {
    "ratio": 0.666667,
    "en": "Milan · 12",
    "zh": "Milan · 12"
  },
  "photo-modena-1": {
    "ratio": 1.5,
    "en": "Modena · 1",
    "zh": "Modena · 1"
  },
  "photo-modena-2": {
    "ratio": 0.666667,
    "en": "Modena · 2",
    "zh": "Modena · 2"
  },
  "photo-modena-3": {
    "ratio": 1.5,
    "en": "Modena · 3",
    "zh": "Modena · 3"
  },
  "photo-modena-4": {
    "ratio": 1.5,
    "en": "Modena · 4",
    "zh": "Modena · 4"
  },
  "photo-modena-5": {
    "ratio": 0.666667,
    "en": "Modena · 5",
    "zh": "Modena · 5"
  },
  "photo-modena-6": {
    "ratio": 0.666667,
    "en": "Modena · 6",
    "zh": "Modena · 6"
  },
  "photo-modena-7": {
    "ratio": 0.666667,
    "en": "Modena · 7",
    "zh": "Modena · 7"
  },
  "photo-modena-8": {
    "ratio": 1.5,
    "en": "Modena · 8",
    "zh": "Modena · 8"
  },
  "photo-modena-9": {
    "ratio": 0.666667,
    "en": "Modena · 9",
    "zh": "Modena · 9"
  },
  "photo-modena-10": {
    "ratio": 1.5,
    "en": "Modena · 10",
    "zh": "Modena · 10"
  },
  "photo-oxford-1": {
    "ratio": 0.75,
    "en": "Oxford · 1",
    "zh": "Oxford · 1"
  },
  "photo-oxford-2": {
    "ratio": 1.333333,
    "en": "Oxford · 2",
    "zh": "Oxford · 2"
  },
  "photo-oxford-3": {
    "ratio": 0.75,
    "en": "Oxford · 3",
    "zh": "Oxford · 3"
  },
  "photo-oxford-4": {
    "ratio": 0.75,
    "en": "Oxford · 4",
    "zh": "Oxford · 4"
  },
  "photo-oxford-5": {
    "ratio": 0.75,
    "en": "Oxford · 5",
    "zh": "Oxford · 5"
  },
  "photo-oxford-6": {
    "ratio": 0.75,
    "en": "Oxford · 6",
    "zh": "Oxford · 6"
  },
  "photo-paris-1": {
    "ratio": 0.75,
    "en": "Paris · 1",
    "zh": "Paris · 1"
  },
  "photo-paris-2": {
    "ratio": 0.75,
    "en": "Paris · 2",
    "zh": "Paris · 2"
  },
  "photo-paris-3": {
    "ratio": 1.333333,
    "en": "Paris · 3",
    "zh": "Paris · 3"
  },
  "photo-paris-4": {
    "ratio": 0.714013,
    "en": "Paris · 4",
    "zh": "Paris · 4"
  },
  "photo-paris-5": {
    "ratio": 0.75,
    "en": "Paris · 5",
    "zh": "Paris · 5"
  },
  "photo-paris-6": {
    "ratio": 0.75,
    "en": "Paris · 6",
    "zh": "Paris · 6"
  },
  "photo-paris-7": {
    "ratio": 0.75,
    "en": "Paris · 7",
    "zh": "Paris · 7"
  },
  "photo-paris-8": {
    "ratio": 0.75,
    "en": "Paris · 8",
    "zh": "Paris · 8"
  },
  "photo-paris-9": {
    "ratio": 0.75,
    "en": "Paris · 9",
    "zh": "Paris · 9"
  },
  "photo-paris-10": {
    "ratio": 1.333333,
    "en": "Paris · 10",
    "zh": "Paris · 10"
  },
  "photo-paris-11": {
    "ratio": 0.75,
    "en": "Paris · 11",
    "zh": "Paris · 11"
  },
  "photo-paris-12": {
    "ratio": 1.333333,
    "en": "Paris · 12",
    "zh": "Paris · 12"
  },
  "photo-paris-13": {
    "ratio": 0.75,
    "en": "Paris · 13",
    "zh": "Paris · 13"
  },
  "photo-paris-14": {
    "ratio": 0.75,
    "en": "Paris · 14",
    "zh": "Paris · 14"
  },
  "photo-paris-15": {
    "ratio": 0.75,
    "en": "Paris · 15",
    "zh": "Paris · 15"
  },
  "photo-paris-16": {
    "ratio": 0.75,
    "en": "Paris · 16",
    "zh": "Paris · 16"
  },
  "photo-paris-17": {
    "ratio": 0.75,
    "en": "Paris · 17",
    "zh": "Paris · 17"
  },
  "photo-paris-18": {
    "ratio": 0.562602,
    "en": "Paris · 18",
    "zh": "Paris · 18"
  },
  "r8": {
    "ratio": 0.666667
  },
  "r1": {
    "ratio": 1.5
  },
  "r2": {
    "ratio": 1.5
  },
  "r3": {
    "ratio": 1.5
  },
  "r4": {
    "ratio": 1.5
  },
  "r5": {
    "ratio": 0.666667
  },
  "r6": {
    "ratio": 0.666667
  },
  "r7": {
    "ratio": 0.666667
  },
  "r9": {
    "ratio": 0.666667
  },
  "r10": {
    "ratio": 0.666667
  },
  "photo-sevilla-1": {
    "ratio": 0.75,
    "en": "Sevilla · 1",
    "zh": "Sevilla · 1"
  },
  "photo-sevilla-2": {
    "ratio": 0.828479,
    "en": "Sevilla · 2",
    "zh": "Sevilla · 2"
  },
  "photo-sevilla-3": {
    "ratio": 0.562606,
    "en": "Sevilla · 3",
    "zh": "Sevilla · 3"
  },
  "photo-sevilla-4": {
    "ratio": 0.731491,
    "en": "Sevilla · 4",
    "zh": "Sevilla · 4"
  },
  "photo-sevilla-5": {
    "ratio": 0.686859,
    "en": "Sevilla · 5",
    "zh": "Sevilla · 5"
  },
  "photo-sevilla-6": {
    "ratio": 0.742447,
    "en": "Sevilla · 6",
    "zh": "Sevilla · 6"
  },
  "photo-sevilla-7": {
    "ratio": 0.678318,
    "en": "Sevilla · 7",
    "zh": "Sevilla · 7"
  },
  "photo-sevilla-8": {
    "ratio": 0.704878,
    "en": "Sevilla · 8",
    "zh": "Sevilla · 8"
  },
  "photo-sevilla-9": {
    "ratio": 0.993743,
    "en": "Sevilla · 9",
    "zh": "Sevilla · 9"
  },
  "photo-sevilla-10": {
    "ratio": 1.400534,
    "en": "Sevilla · 10",
    "zh": "Sevilla · 10"
  },
  "photo-windermere-1": {
    "ratio": 1.5,
    "en": "Windermere · 1",
    "zh": "Windermere · 1"
  },
  "photo-windermere-2": {
    "ratio": 1.5,
    "en": "Windermere · 2",
    "zh": "Windermere · 2"
  },
  "photo-windermere-3": {
    "ratio": 1.5,
    "en": "Windermere · 3",
    "zh": "Windermere · 3"
  },
  "photo-windermere-4": {
    "ratio": 1.5,
    "en": "Windermere · 4",
    "zh": "Windermere · 4"
  },
  "photo-windermere-5": {
    "ratio": 1.5,
    "en": "Windermere · 5",
    "zh": "Windermere · 5"
  },
  "photo-windermere-6": {
    "ratio": 1.5,
    "en": "Windermere · 6",
    "zh": "Windermere · 6"
  },
  "photo-windermere-7": {
    "ratio": 0.666667,
    "en": "Windermere · 7",
    "zh": "Windermere · 7"
  },
  "photo-windermere-8": {
    "ratio": 0.666667,
    "en": "Windermere · 8",
    "zh": "Windermere · 8"
  }
})) media[key]={...media[key], ...item};
