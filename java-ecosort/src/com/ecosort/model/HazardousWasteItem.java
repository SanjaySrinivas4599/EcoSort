package com.ecosort.model;

import java.util.List;

/**
 * Specialized OOP subclass for Hazardous & Bio-Medical Waste.
 * Demonstrates inheritance and specialized safety protocol polymorphism.
 */
public class HazardousWasteItem extends WasteItem {
    private final String hazardWarning;

    public HazardousWasteItem(
            String id,
            String name,
            String subcategory,
            List<String> aliases,
            List<String> instructions,
            List<String> avoidActions,
            String hazardWarning) {
        super(id, name, WasteCategory.HAZARDOUS, subcategory, aliases, instructions, avoidActions);
        this.hazardWarning = hazardWarning;
    }

    public String getHazardWarning() {
        return hazardWarning;
    }

    @Override
    public String getHandlingProtocol() {
        return "HAZARDOUS ISOLATION (" + getCategory().getBinColor() + "): " + hazardWarning;
    }

    @Override
    public int calculateEnvironmentalImpactScore() {
        return 95;
    }
}
