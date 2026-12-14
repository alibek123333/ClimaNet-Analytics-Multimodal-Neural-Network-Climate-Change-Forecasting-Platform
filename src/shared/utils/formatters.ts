import { ClimateModality, ClimateRegion, Language } from '@/shared/types/common';

export function formatModalityLabel(modality: ClimateModality, lang: Language): string {
  const map: Record<ClimateModality, { en: string; ru: string }> = {
    satellite_imagery: { en: 'Satellite (MODIS/S3)', ru: 'Спутник (MODIS/S3)' },
    era5_reanalysis: { en: 'ERA5 Reanalysis', ru: 'Реанализ ERA5' },
    ground_stations: { en: 'Ground Stations', ru: 'Метеостанции' },
    ghg_concentrations: { en: 'GHG / CO₂-CH₄', ru: 'ПГ / CO₂-CH₄' },
    ocean_sst: { en: 'Ocean SST/ENSO', ru: 'ТПО / ENSO' },
  };
  return map[modality][lang];
}

export function formatRegionLabel(region: ClimateRegion, lang: Language): string {
  const map: Record<ClimateRegion, { en: string; ru: string }> = {
    central_asia: { en: 'Central Asia & Kazakhstan', ru: 'Центральная Азия и Казахстан' },
    global: { en: 'Global Mean Surface', ru: 'Глобальная поверхность' },
    arctic: { en: 'Arctic Amplification Zone', ru: 'Арктическая зона' },
    eurasia: { en: 'Northern Eurasia', ru: 'Северная Евразия' },
  };
  return map[region][lang];
}

export function formatRelativeTime(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleString(undefined, {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}
