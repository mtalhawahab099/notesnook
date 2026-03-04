/*
This file is part of the Notesnook project (https://notesnook.com/)

Copyright (C) 2023 Streetwriters (Private) Limited

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

import { create } from "zustand";
import { MMKV } from "../common/database/mmkv";

const RECENT_SEARCHES_KEY = "recentSearches";
const MAX_RECENT_SEARCHES = 10;

function loadRecentSearches(): string[] {
  try {
    const stored = MMKV.getString(RECENT_SEARCHES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveRecentSearches(searches: string[]) {
  MMKV.setString(RECENT_SEARCHES_KEY, JSON.stringify(searches));
}

export interface SearchStore {
  searchResults: object[];
  searching: boolean;
  searchStatus: string | null;
  recentSearches: string[];
  setSearchResults: (results: object[]) => void;
  setSearchStatus: (searching: boolean, status: string | null) => void;
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchStore>((set, get) => ({
  searchResults: [],
  searching: false,
  searchStatus: null,
  recentSearches: loadRecentSearches(),
  setSearchResults: (results) => set({ searchResults: results }),
  setSearchStatus: (searching, status) =>
    set({ searching, searchStatus: status }),
  addRecentSearch: (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const current = get().recentSearches.filter((s) => s !== trimmed);
    const updated = [trimmed, ...current].slice(0, MAX_RECENT_SEARCHES);
    saveRecentSearches(updated);
    set({ recentSearches: updated });
  },
  removeRecentSearch: (query: string) => {
    const updated = get().recentSearches.filter((s) => s !== query);
    saveRecentSearches(updated);
    set({ recentSearches: updated });
  },
  clearRecentSearches: () => {
    saveRecentSearches([]);
    set({ recentSearches: [] });
  }
}));
