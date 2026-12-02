import type { TranslationKey } from '../i18n/translations';

export interface DocumentItem {
  id: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  categoryKey: TranslationKey;
  category: 'Brochures' | 'Data Sheets' | 'Other';
  fileType: string;
  fileSize: string;
  fileName: string;
}

export interface DownloadLog {
  id: string;
  documentId: string;
  documentTitle: string;
  name: string;
  phone: string;
  email: string;
  timestamp: string;
}

export interface LeadInfo {
  name: string;
  phone: string;
  email: string;
}

export const CATEGORIES = ['Brochures', 'Data Sheets', 'Other'] as const;
export type Category = typeof CATEGORIES[number];

export const CATEGORY_KEYS: Record<Category, TranslationKey> = {
  'Brochures': 'catBrochures',
  'Data Sheets': 'catDataSheets',
  'Other': 'catOther',
};

export const documents: DocumentItem[] = [
  {
    id: 'etera-t780-brochure',
    titleKey: 'docT780BrochureTitle',
    descriptionKey: 'docT780BrochureDesc',
    categoryKey: 'catBrochures',
    category: 'Brochures',
    fileType: 'PDF',
    fileSize: '2.4 MB',
    fileName: 'Etera-T780-Brochure.pdf',
  },
  {
    id: 'telo-te320-brochure',
    titleKey: 'docTE320BrochureTitle',
    descriptionKey: 'docTE320BrochureDesc',
    categoryKey: 'catBrochures',
    category: 'Brochures',
    fileType: 'PDF',
    fileSize: '1.8 MB',
    fileName: 'Telo-TE320-Brochure.pdf',
  },
  {
    id: 'telo-te590-brochure',
    titleKey: 'docTE590BrochureTitle',
    descriptionKey: 'docTE590BrochureDesc',
    categoryKey: 'catBrochures',
    category: 'Brochures',
    fileType: 'PDF',
    fileSize: '2.1 MB',
    fileName: 'Telo-TE590-Brochure.pdf',
  },
  {
    id: 'm6l-brochure',
    titleKey: 'docM6LBrochureTitle',
    descriptionKey: 'docM6LBrochureDesc',
    categoryKey: 'catBrochures',
    category: 'Brochures',
    fileType: 'PDF',
    fileSize: '1.5 MB',
    fileName: 'M6L-Vehicle-Unit-Brochure.pdf',
  },
  {
    id: 'etera-t780-datasheet',
    titleKey: 'docT780DataSheetTitle',
    descriptionKey: 'docT780DataSheetDesc',
    categoryKey: 'catDataSheets',
    category: 'Data Sheets',
    fileType: 'PDF',
    fileSize: '420 KB',
    fileName: 'Etera-T780-DataSheet.pdf',
  },
  {
    id: 'telo-te320-datasheet',
    titleKey: 'docTE320DataSheetTitle',
    descriptionKey: 'docTE320DataSheetDesc',
    categoryKey: 'catDataSheets',
    category: 'Data Sheets',
    fileType: 'PDF',
    fileSize: '380 KB',
    fileName: 'Telo-TE320-DataSheet.pdf',
  },
  {
    id: 'telo-te590-datasheet',
    titleKey: 'docTE590DataSheetTitle',
    descriptionKey: 'docTE590DataSheetDesc',
    categoryKey: 'catDataSheets',
    category: 'Data Sheets',
    fileType: 'PDF',
    fileSize: '450 KB',
    fileName: 'Telo-TE590-DataSheet.pdf',
  },
  {
    id: 'm6l-datasheet',
    titleKey: 'docM6LDataSheetTitle',
    descriptionKey: 'docM6LDataSheetDesc',
    categoryKey: 'catDataSheets',
    category: 'Data Sheets',
    fileType: 'PDF',
    fileSize: '350 KB',
    fileName: 'M6L-DataSheet.pdf',
  },
  {
    id: 'dispatcher-software-guide',
    titleKey: 'docDispatcherGuideTitle',
    descriptionKey: 'docDispatcherGuideDesc',
    categoryKey: 'catOther',
    category: 'Other',
    fileType: 'PDF',
    fileSize: '5.2 MB',
    fileName: 'Dispatcher-Software-Guide.pdf',
  },
  {
    id: 'poc-network-overview',
    titleKey: 'docNetworkOverviewTitle',
    descriptionKey: 'docNetworkOverviewDesc',
    categoryKey: 'catOther',
    category: 'Other',
    fileType: 'PDF',
    fileSize: '3.1 MB',
    fileName: 'PoC-Network-Coverage.pdf',
  },
  {
    id: 'comparison-traditional-poc',
    titleKey: 'docComparisonTitle',
    descriptionKey: 'docComparisonDesc',
    categoryKey: 'catOther',
    category: 'Other',
    fileType: 'PDF',
    fileSize: '1.2 MB',
    fileName: 'Radio-vs-PoC-Comparison.pdf',
  },
];

export function getDocumentById(id: string): DocumentItem | undefined {
  return documents.find((doc) => doc.id === id);
}
