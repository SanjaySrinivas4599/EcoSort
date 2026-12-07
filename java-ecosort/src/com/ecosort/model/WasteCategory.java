package com.ecosort.model;

/**
 * Enum representing municipal waste streams aligned with UN SDG 11.
 * Demonstrates encapsulation of domain metadata (bin color and risk level) within an enum.
 */
public enum WasteCategory {
    WET("Green Bin", "Organic & Compostable", 1),
    DRY("Blue Bin", "Paper & Non-Recyclable Dry", 2),
    RECYCLABLE("Yellow Bin", "Clean Plastics, Glass & Metals", 2),
    E_WASTE("Orange / Grey Bin", "Discarded Electronics & Cables", 4),
    HAZARDOUS("Red Bin", "Toxic, Chemical & Bio-Medical", 5);

    private final String binColor;
    private final String streamSummary;
    private final int riskLevel;

    WasteCategory(String binColor, String streamSummary, int riskLevel) {
        this.binColor = binColor;
        this.streamSummary = streamSummary;
        this.riskLevel = riskLevel;
    }

    public String getBinColor() {
        return binColor;
    }

    public String getStreamSummary() {
        return streamSummary;
    }

    public int getRiskLevel() {
        return riskLevel;
    }
}
