package com.ecosort.model;

import java.util.List;

/**
 * Specialized OOP subclass for Electronic Waste (E-Waste).
 * Demonstrates inheritance and runtime polymorphism.
 */
public class EWasteItem extends WasteItem {
    private final boolean containsHeavyMetals;
    private final boolean dataWipeRequired;

    public EWasteItem(
            String id,
            String name,
            String subcategory,
            List<String> aliases,
            List<String> instructions,
            List<String> avoidActions,
            boolean containsHeavyMetals,
            boolean dataWipeRequired) {
        super(id, name, WasteCategory.E_WASTE, subcategory, aliases, instructions, avoidActions);
        this.containsHeavyMetals = containsHeavyMetals;
        this.dataWipeRequired = dataWipeRequired;
    }

    public boolean isContainsHeavyMetals() {
        return containsHeavyMetals;
    }

    public boolean isDataWipeRequired() {
        return dataWipeRequired;
    }

    @Override
    public String getHandlingProtocol() {
        StringBuilder protocol = new StringBuilder("Certified E-Waste Drop-Off Required (")
                .append(getCategory().getBinColor())
                .append(").");
        if (dataWipeRequired) {
            protocol.append(" Perform factory reset / wipe personal data before drop-off.");
        }
        if (containsHeavyMetals) {
            protocol.append(" Contains lead/mercury/lithium — do NOT crush or incinerate.");
        }
        return protocol.toString();
    }

    @Override
    public int calculateEnvironmentalImpactScore() {
        return super.calculateEnvironmentalImpactScore() + (containsHeavyMetals ? 25 : 10);
    }
}
