package com.ecosort.service;

import com.ecosort.model.EWasteItem;
import com.ecosort.model.HazardousWasteItem;
import com.ecosort.model.WasteCategory;
import com.ecosort.model.WasteItem;

import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Predicate;
import java.util.stream.Collectors;

/**
 * Classification & Search Engine demonstrating Functional and Declarative Programming in Java.
 * Uses Streams, Lambdas, Predicates, Method References, Optional, and Collectors.
 */
public class WasteClassificationEngine {

    private final List<WasteItem> catalog;

    public WasteClassificationEngine() {
        this.catalog = buildDefaultCatalog();
    }

    public List<WasteItem> getCatalog() {
        return catalog;
    }

    /**
     * Declarative search using functional Predicate composition and Java Streams.
     */
    public List<WasteItem> search(String rawQuery, Optional<WasteCategory> categoryFilter) {
        if (rawQuery == null || rawQuery.trim().isEmpty()) {
            return categoryFilter
                    .map(this::filterByCategory)
                    .orElse(catalog);
        }

        final String query = rawQuery.trim().toLowerCase();

        Predicate<WasteItem> matchesText = item ->
                item.getName().toLowerCase().contains(query)
                        || item.getSubcategory().toLowerCase().contains(query)
                        || item.getAliases().stream().anyMatch(alias -> alias.toLowerCase().contains(query));

        Predicate<WasteItem> matchesCategory = item ->
                categoryFilter.map(cat -> item.getCategory() == cat).orElse(true);

        return catalog.stream()
                .filter(matchesText.and(matchesCategory))
                .sorted(Comparator.comparingInt(item -> scoreRelevance(item, query)))
                .collect(Collectors.toList());
    }

    /**
     * Declarative category filtering using Stream.filter.
     */
    public List<WasteItem> filterByCategory(WasteCategory category) {
        return catalog.stream()
                .filter(item -> item.getCategory() == category)
                .collect(Collectors.toList());
    }

    /**
     * Declarative analytics: aggregates item counts per WasteCategory using Collectors.groupingBy.
     */
    public Map<WasteCategory, Long> getCategoryCounts() {
        return catalog.stream()
                .collect(Collectors.groupingBy(WasteItem::getCategory, Collectors.counting()));
    }

    /**
     * Functional pipeline to identify high-priority items (impact score >= threshold).
     */
    public List<WasteItem> getHighImpactItems(int minImpactScore) {
        return catalog.stream()
                .filter(item -> item.calculateEnvironmentalImpactScore() >= minImpactScore)
                .sorted(Comparator.comparingInt(WasteItem::calculateEnvironmentalImpactScore).reversed())
                .collect(Collectors.toList());
    }

    /**
     * Fuzzy "Did You Mean?" suggestion using Levenshtein edit distance inside a Stream pipeline.
     */
    public Optional<WasteItem> suggestClosestMatch(String rawQuery) {
        if (rawQuery == null || rawQuery.trim().isEmpty()) {
            return Optional.empty();
        }
        String query = rawQuery.trim().toLowerCase();

        return catalog.stream()
                .min(Comparator.comparingInt(item -> levenshteinDistance(query, item.getName().toLowerCase())))
                .filter(item -> levenshteinDistance(query, item.getName().toLowerCase()) <= 3);
    }

    private int scoreRelevance(WasteItem item, String query) {
        String lowerName = item.getName().toLowerCase();
        if (lowerName.equals(query)) return 0;
        if (lowerName.startsWith(query)) return 1;
        if (item.getAliases().stream().anyMatch(a -> a.equalsIgnoreCase(query))) return 2;
        return 3;
    }

    /**
     * Classic procedural dynamic-programming algorithm for Levenshtein edit distance.
     */
    public static int levenshteinDistance(String a, String b) {
        int[][] dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 0; i <= a.length(); i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j <= b.length(); j++) {
            dp[0][j] = j;
        }
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                int cost = (a.charAt(i - 1) == b.charAt(j - 1)) ? 0 : 1;
                dp[i][j] = Math.min(
                        Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1),
                        dp[i - 1][j - 1] + cost
                );
            }
        }
        return dp[a.length()][b.length()];
    }

    private List<WasteItem> buildDefaultCatalog() {
        return Arrays.asList(
                new WasteItem(
                        "wet-banana",
                        "Banana Peel",
                        WasteCategory.WET,
                        "Fruit & Kitchen Scraps",
                        Arrays.asList("fruit peel", "organic scrap", "compost"),
                        Arrays.asList("Place in Green Bin", "Compost at home if available"),
                        Arrays.asList("Do not mix with plastic bags")
                ),
                new WasteItem(
                        "dry-cardboard",
                        "Cardboard Box",
                        WasteCategory.DRY,
                        "Paper & Packaging",
                        Arrays.asList("carton", "shipping box", "paperboard"),
                        Arrays.asList("Flatten box to save bin space", "Keep dry and place in Blue Bin"),
                        Arrays.asList("Do not place food-soaked pizza boxes here")
                ),
                new WasteItem(
                        "rec-pet-bottle",
                        "Plastic Bottle",
                        WasteCategory.RECYCLABLE,
                        "PET Plastic",
                        Arrays.asList("pet bottle", "water bottle", "soda bottle"),
                        Arrays.asList("Empty and rinse bottle", "Crush and place in Yellow Bin"),
                        Arrays.asList("Do not leave liquid inside")
                ),
                new EWasteItem(
                        "ew-smartphone",
                        "Old Smartphone",
                        "Mobile Devices",
                        Arrays.asList("phone", "mobile", "android", "iphone"),
                        Arrays.asList("Back up and factory reset device", "Drop at authorized E-Waste center"),
                        Arrays.asList("Never throw in household dustbin", "Do not puncture battery"),
                        true,
                        true
                ),
                new EWasteItem(
                        "ew-charger",
                        "Phone Charger",
                        "Cables & Adapters",
                        Arrays.asList("usb cable", "power adapter", "wire"),
                        Arrays.asList("Coil cable neatly", "Place in Orange E-Waste Bin"),
                        Arrays.asList("Do not burn wires to extract copper"),
                        true,
                        false
                ),
                new EWasteItem(
                        "ew-laptop",
                        "Broken Laptop",
                        "Computing Hardware",
                        Arrays.asList("notebook", "computer", "pc"),
                        Arrays.asList("Wipe SSD/HDD data", "Submit to certified E-Waste recycler"),
                        Arrays.asList("Do not dismantle CRT/LCD screens"),
                        true,
                        true
                ),
                new HazardousWasteItem(
                        "haz-battery",
                        "Lithium Battery",
                        "Batteries & Cells",
                        Arrays.asList("li-ion", "aa battery", "cell"),
                        Arrays.asList("Tape terminals to prevent short-circuit", "Place in Red Hazardous Bin"),
                        Arrays.asList("Never crush or expose to heat"),
                        "Risk of thermal runaway, fire, and toxic electrolyte leakage."
                ),
                new HazardousWasteItem(
                        "haz-medicine",
                        "Expired Medicine",
                        "Pharmaceutical Waste",
                        Arrays.asList("tablets", "syrup", "pills"),
                        Arrays.asList("Keep in original blister pack", "Return to pharmacy take-back or Red Bin"),
                        Arrays.asList("Never flush down toilets or sinks"),
                        "Contaminates municipal water tables and harms aquatic life."
                )
        );
    }
}
