package com.ecosort.app;

import com.ecosort.model.WasteCategory;
import com.ecosort.model.WasteItem;
import com.ecosort.service.WasteClassificationEngine;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Scanner;

/**
 * Procedural Driver Application for EcoSort (SDG 11 Smart Waste & E-Waste Management).
 * Built by Pallavi CJ, Sanjay S, and Salma H H.
 * Demonstrates Procedural Programming (structured menu loop, step-by-step I/O, switch dispatch)
 * coordinating OOP models and Functional stream services.
 */
public class EcoSortProceduralApp {

    public static void main(String[] args) {
        WasteClassificationEngine engine = new WasteClassificationEngine();

        if (args.length > 0 && "--demo".equalsIgnoreCase(args[0])) {
            runNonInteractiveDemo(engine);
            return;
        }

        Scanner scanner = new Scanner(System.in);
        boolean running = true;

        printBanner();

        while (running) {
            printMenu();
            System.out.print("Enter choice (1-5): ");
            String choice = scanner.nextLine().trim();

            switch (choice) {
                case "1":
                    handleSearchProcedure(scanner, engine);
                    break;
                case "2":
                    handleCategoryBrowseProcedure(scanner, engine);
                    break;
                case "3":
                    handleHighImpactReportProcedure(engine);
                    break;
                case "4":
                    handleDatasetSummaryProcedure(engine);
                    break;
                case "5":
                    running = false;
                    System.out.println("Exiting EcoSort. Sort responsibly for SDG 11!");
                    break;
                default:
                    System.out.println("Invalid option. Please enter a number between 1 and 5.");
            }
            System.out.println();
        }
        scanner.close();
    }

    private static void printBanner() {
        System.out.println("============================================================");
        System.out.println("   ECOSORT - SMART WASTE & E-WASTE MANAGEMENT SYSTEM (JAVA) ");
        System.out.println("   SDG 11: Sustainable Cities & Communities                 ");
        System.out.println("   Team: Pallavi CJ | Sanjay S | Salma H H                  ");
        System.out.println("============================================================");
    }

    private static void printMenu() {
        System.out.println("1. Search Waste Item & Disposal Guide");
        System.out.println("2. Explore Waste by Category (Segregation Streams)");
        System.out.println("3. View High-Risk E-Waste & Hazardous Priority Report");
        System.out.println("4. View Dataset Category Analytics");
        System.out.println("5. Exit");
    }

    private static void handleSearchProcedure(Scanner scanner, WasteClassificationEngine engine) {
        System.out.print("Enter item name or keyword (e.g., phone, battery, bottle): ");
        String query = scanner.nextLine();
        List<WasteItem> matches = engine.search(query, Optional.empty());

        if (matches.isEmpty()) {
            System.out.println("No exact match found for \"" + query + "\".");
            engine.suggestClosestMatch(query).ifPresent(suggestion ->
                    System.out.println("Did you mean: " + suggestion.getName() + " (" + suggestion.getCategory() + ")?")
            );
            return;
        }

        for (WasteItem item : matches) {
            printItemDetails(item);
        }
    }

    private static void handleCategoryBrowseProcedure(Scanner scanner, WasteClassificationEngine engine) {
        System.out.println("Select Category: 1=WET, 2=DRY, 3=RECYCLABLE, 4=E_WASTE, 5=HAZARDOUS");
        String input = scanner.nextLine().trim();
        WasteCategory category;
        switch (input) {
            case "1": category = WasteCategory.WET; break;
            case "2": category = WasteCategory.DRY; break;
            case "3": category = WasteCategory.RECYCLABLE; break;
            case "4": category = WasteCategory.E_WASTE; break;
            case "5": category = WasteCategory.HAZARDOUS; break;
            default:
                System.out.println("Unknown category selection.");
                return;
        }

        List<WasteItem> items = engine.filterByCategory(category);
        System.out.println("--- " + category.name() + " (" + category.getBinColor() + ") ---");
        items.forEach(item -> System.out.println(" - " + item.getName() + " | " + item.getHandlingProtocol()));
    }

    private static void handleHighImpactReportProcedure(WasteClassificationEngine engine) {
        System.out.println("--- High-Priority E-Waste & Hazardous Items (Score >= 70) ---");
        engine.getHighImpactItems(70).forEach(item ->
                System.out.printf(" [Score %d] %s -> %s%n",
                        item.calculateEnvironmentalImpactScore(),
                        item.getName(),
                        item.getHandlingProtocol())
        );
    }

    private static void handleDatasetSummaryProcedure(WasteClassificationEngine engine) {
        System.out.println("--- Catalog Summary by Waste Stream ---");
        Map<WasteCategory, Long> counts = engine.getCategoryCounts();
        counts.forEach((cat, count) ->
                System.out.printf(" %-12s (%-18s): %d item(s)%n", cat.name(), cat.getBinColor(), count)
        );
    }

    private static void printItemDetails(WasteItem item) {
        System.out.println("------------------------------------------------------------");
        System.out.println("Item        : " + item.getName() + " (" + item.getSubcategory() + ")");
        System.out.println("Category    : " + item.getCategory().name() + " -> " + item.getCategory().getBinColor());
        System.out.println("Impact Score: " + item.calculateEnvironmentalImpactScore() + "/100");
        System.out.println("Protocol    : " + item.getHandlingProtocol());
        System.out.println("Do          : " + String.join("; ", item.getInstructions()));
        System.out.println("Avoid       : " + String.join("; ", item.getAvoidActions()));
    }

    private static void runNonInteractiveDemo(WasteClassificationEngine engine) {
        printBanner();
        System.out.println("[DEMO] Searching for 'smartphone':");
        engine.search("smartphone", Optional.empty()).forEach(EcoSortProceduralApp::printItemDetails);
        System.out.println();
        handleHighImpactReportProcedure(engine);
        System.out.println();
        handleDatasetSummaryProcedure(engine);
    }
}
