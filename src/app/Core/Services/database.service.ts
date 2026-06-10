import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DatabaseService {

  private readonly memoryCache = new Map<string, unknown>();

  private get storage(): Storage | undefined {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  }

  get<T>(key: string, fallbackValue: T): T {


    // Try cache first (fastest)
    if (this.memoryCache.has(key)) {
      return this.memoryCache.get(key) as T;
    }

    // Try browser Storage
    const value = this.storage?.getItem(key);
    if (!value) {
      return fallbackValue;
    }

    // if value, get it parsed value
    try {
      const parsedValue = JSON.parse(value) as T;
      // Cache it in memory for next time
      this.memoryCache.set(key, parsedValue);
      return parsedValue;
    } catch (error) {
      console.warn(`StorageService: Failed to parse key "${key}"`, error);
      return fallbackValue;


    }
  }

  write<T>(key: string, value: T): void {

    this.memoryCache.set(key, value);

    try {
      this.storage?.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`StorageService: Failed to write key "${key}" to storage`, error);
    }
  }


  remove(key: string): void {
    this.memoryCache.delete(key);
    try {
      this.storage?.removeItem(key);
    } catch (error) {
      console.warn(`StorageService: Failed to remove key "${key}" from storage`, error);
    }
  }

  clear(): void {
    this.memoryCache.clear();
    try {
      this.storage?.clear();
    } catch (error) {
      console.warn(`StorageService: Failed to clear storage`, error);
    }
  }

}
