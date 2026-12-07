package com.ecosort.test;

import com.ecosort.model.EWasteItem;
import com.ecosort.model.WasteCategory;
import com.ecosort.model.WasteItem;
import com.ecosort.service.WasteClassificationEngine;

import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Automated Test Suite for EcoSort Java Solution.
 * Evaluates OOP polymorphism, functional stream queries, fuzzy matching, and edge cases.
 */
public class EcoSortTestSuite {

    private static int passed = 0;
    private static int failed = 0;

    public static void main(String[] args) {
        WasteClassificationEngine engine = new WasteClassificationEngine();

        System.out.println("=== EcoSort Automated Java Test Suite ===");

        // TC-01: Exact item search
        List<WasteItem> tc1 = engine.search("Plastic Bottle", Optional.empty());
        assertCondition("TC-01 Exact Search ('Plastic Bottle')",
                tc1.size() == 1 && tc1.get(0).getCategory() == WasteCategory.RECYCLABLE,
                "Found " + tc1.size() + " match(es)");

        // TC-02: Alias search (case-insensitive)
        List<WasteItem> tc2 = engine.search("usb cable", Optional.empty());
        assertCondition("TC-02 Alias Search ('usb cable')",
                tc2.size() == 1 && tc2.get(0).getName().equals("Phone Charger"),
                "Resolved alias to " + (tc2.isEmpty() ? "none" : tc2.get(0).getName()));

        // TC-03: Category filter (Segregation -> E_WASTE)
        List<WasteItem> tc3 = engine.filterByCategory(WasteCategory.E_WASTE);
        assertCondition("TC-03 Category Filter (E_WASTE)",
                tc3.size() == 3,
                "E_WASTE count = " + tc3.size());

        // TC-04: OOP Polymorphism on EWasteItem vs standard WasteItem
        WasteItem phone = engine.search("Old Smartphone", Optional.empty()).get(0);
        WasteItem banana = engine.search("Banana Peel", Optional.empty()).get(0);
        assertCondition("TC-04 OOP Polymorphism (EWasteItem protocol & impact score)",
                phone instanceof EWasteItem
                        && phone.getHandlingProtocol().contains("factory reset")
                        && phone.calculateEnvironmentalImpactScore() > banana.calculateEnvironmentalImpactScore(),
                "Phone score=" + phone.calculateEnvironmentalImpactScore() + ", Banana score=" + banana.calculateEnvironmentalImpactScore());

        // TC-05: Fuzzy "Did You Mean?" typo tolerance
        Optional<WasteItem> tc5 = engine.suggestClosestMatch("Banan Peel");
        assertCondition("TC-05 Fuzzy Typo Suggestion ('Banan Peel')",
                tc5.isPresent() && tc5.get().getName().equals("Banana Peel"),
                "Suggested: " + tc5.map(WasteItem::getName).orElse("none"));

        // TC-06: Empty/Null query handling
        List<WasteItem> tc6 = engine.search("   ", Optional.of(WasteCategory.HAZARDOUS));
        assertCondition("TC-06 Blank Query with Category Filter (HAZARDOUS)",
                tc6.size() == 2,
                "Returned " + tc6.size() + " hazardous items");

        // TC-07: Declarative Stream Aggregation
        Map<WasteCategory, Long> counts = engine.getCategoryCounts();
        assertCondition("TC-07 Stream Grouping Analytics",
                counts.get(WasteCategory.E_WASTE) == 3L && counts.get(WasteCategory.HAZARDOUS) == 2L,
                "Counts map = " + counts);

        System.out.println("-----------------------------------------");
        System.out.printf("SUMMARY: %d Passed, %d Failed (Total: %d)%n", passed, failed, passed + failed);
        if (failed > 0) {
            System.exit(1);
        }
    }

    private static void assertCondition(String testName, boolean condition, String details) {
        if (condition) {
            passed++;
            System.out.println("[PASS] " + testName + " -> " + details);
        } else {
            failed++;
            System.out.println("[FAIL] " + testName + " -> " + details);
        }
    }
}
