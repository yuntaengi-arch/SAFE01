import { LostItem } from '../types';
import { INITIAL_LOST_ITEMS } from '../data/mockData';

const STORAGE_KEY = 'seongnam_lost_found_items_v1';
const FONT_SIZE_KEY = 'seongnam_font_size_mode';

export function getStoredItems(): LostItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LOST_ITEMS));
      return INITIAL_LOST_ITEMS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load items from localStorage:', err);
    return INITIAL_LOST_ITEMS;
  }
}

export function saveItems(items: LostItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error('Failed to save items to localStorage:', err);
  }
}

export function resetToInitialData(): LostItem[] {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LOST_ITEMS));
  return INITIAL_LOST_ITEMS;
}

export function incrementItemView(id: string): void {
  try {
    const items = getStoredItems();
    const updated = items.map(item => 
      item.id === id ? { ...item, views: (item.views || 0) + 1 } : item
    );
    saveItems(updated);
  } catch (err) {
    console.error(err);
  }
}

export function getStoredFontSizeMode(): boolean {
  try {
    return localStorage.getItem(FONT_SIZE_KEY) === 'large';
  } catch {
    return false;
  }
}

export function saveStoredFontSizeMode(isLarge: boolean): void {
  try {
    localStorage.setItem(FONT_SIZE_KEY, isLarge ? 'large' : 'normal');
  } catch (err) {
    console.error(err);
  }
}

// Calculate days stored from today (or foundDate)
export function getDaysSinceFound(foundDateStr: string): number {
  const foundDate = new Date(foundDateStr);
  const now = new Date('2026-08-30'); // Using consistent app date
  const diffTime = Math.abs(now.getTime() - foundDate.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}
