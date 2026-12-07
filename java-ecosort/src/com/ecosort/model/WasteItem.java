package com.ecosort.model;

import java.util.Collections;
import java.util.List;

/**
 * Base Object-Oriented model representing a household or civic waste item.
 * Demonstrates encapsulation, immutability of collections, and polymorphic behavior.
 */
public class WasteItem {
    private final String id;
    private final String name;
    private final WasteCategory category;
    private final String subcategory;
    private final List<String> aliases;
    private final List<String> instructions;
    private final List<String> avoidActions;

    public WasteItem(
            String id,
            String name,
            WasteCategory category,
            String subcategory,
            List<String> aliases,
            List<String> instructions,
            List<String> avoidActions) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.subcategory = subcategory;
        this.aliases = Collections.unmodifiableList(aliases);
        this.instructions = Collections.unmodifiableList(instructions);
        this.avoidActions = Collections.unmodifiableList(avoidActions);
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public WasteCategory getCategory() {
        return category;
    }

    public String getSubcategory() {
        return subcategory;
    }

    public List<String> getAliases() {
        return aliases;
    }

    public List<String> getInstructions() {
        return instructions;
    }

    public List<String> getAvoidActions() {
        return avoidActions;
    }

    /**
     * Polymorphic method overridden by specialized waste subclasses.
     */
    public String getHandlingProtocol() {
        return "Standard Segregation: Place in " + category.getBinColor() + " (" + category.getStreamSummary() + ").";
    }

    /**
     * Calculates an environmental impact priority score (1-100) for SDG 11 reporting.
     */
    public int calculateEnvironmentalImpactScore() {
        return category.getRiskLevel() * 15;
    }

    @Override
    public String toString() {
        return String.format("%s [%s -> %s]", name, category.name(), category.getBinColor());
    }
}
