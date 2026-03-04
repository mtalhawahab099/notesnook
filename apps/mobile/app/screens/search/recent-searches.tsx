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

import { strings } from "@notesnook/intl";
import { useThemeColors } from "@notesnook/theme";
import React from "react";
import { FlatList, View } from "react-native";
import { IconButton } from "../../components/ui/icon-button";
import { Pressable } from "../../components/ui/pressable";
import Paragraph from "../../components/ui/typography/paragraph";
import { useSearchStore } from "../../stores/use-search-store";
import { AppFontSize } from "../../utils/size";
import { DefaultAppStyles } from "../../utils/styles";

interface RecentSearchesProps {
  onSelectSearch: (query: string) => void;
}

export const RecentSearches = ({ onSelectSearch }: RecentSearchesProps) => {
  const { colors } = useThemeColors();
  const recentSearches = useSearchStore((state) => state.recentSearches);
  const removeRecentSearch = useSearchStore(
    (state) => state.removeRecentSearch
  );
  const clearRecentSearches = useSearchStore(
    (state) => state.clearRecentSearches
  );

  if (recentSearches.length === 0) return null;

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: DefaultAppStyles.GAP
      }}
    >
      {/* Header row */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: DefaultAppStyles.GAP_SMALL
        }}
      >
        <Paragraph
          style={{
            fontSize: AppFontSize.xs,
            color: colors.secondary.paragraph,
            textTransform: "uppercase",
            letterSpacing: 0.5
          }}
        >
          {strings.recentSearches()}
        </Paragraph>
        <Pressable
          type="transparent"
          onPress={clearRecentSearches}
          style={{
            paddingHorizontal: DefaultAppStyles.GAP_SMALL,
            paddingVertical: 4,
            width: "auto"
          }}
        >
          <Paragraph
            style={{
              fontSize: AppFontSize.xs,
              color: colors.primary.accent
            }}
          >
            {strings.clearRecentSearches()}
          </Paragraph>
        </Pressable>
      </View>

      {/* List of recent searches */}
      <FlatList
        data={recentSearches}
        keyExtractor={(item) => item}
        keyboardShouldPersistTaps="always"
        renderItem={({ item }) => (
          <Pressable
            type="plain"
            onPress={() => onSelectSearch(item)}
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 10,
              paddingHorizontal: DefaultAppStyles.GAP_SMALL,
              width: "100%",
              justifyContent: "space-between"
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flexShrink: 1
              }}
            >
              <View style={{ marginRight: DefaultAppStyles.GAP_SMALL }}>
                <IconButton
                  name="history"
                  size={AppFontSize.md}
                  color={colors.secondary.paragraph}
                  type="plain"
                />
              </View>
              <Paragraph
                style={{
                  fontSize: AppFontSize.sm,
                  color: colors.primary.paragraph,
                  flexShrink: 1
                }}
                numberOfLines={1}
              >
                {item}
              </Paragraph>
            </View>
            <IconButton
              name="close"
              size={AppFontSize.md}
              color={colors.secondary.paragraph}
              type="plain"
              onPress={() => removeRecentSearch(item)}
              testID={`remove-recent-search-${item}`}
            />
          </Pressable>
        )}
      />
    </View>
  );
};
