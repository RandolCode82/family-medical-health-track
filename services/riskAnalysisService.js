/**
 * Hereditary risk analysis service
 * 
 * Analysis of family medical conditions to identify recurring hereditary health risks.
 */

/**
 * Counts how often each medical condition appears throughout the family tree.
 * 
 * Data Structure:
 * -Uses a hash map (JavaScript object) to store condition frequencies.)
 * 
 * Time Complexity: O(n)
 */
export const analyzeConditionFrequencies = (
    members
) => {

    // Store condition name and occurrence count.
    const conditionMap = {};

    // Examine every family member.
    members.forEach((member) => {

        // Skip members without conditions.
        if (!member.conditions) {
            return;
        }

        // Process each medical condition.
        member.conditions.forEach(condition => {

            const name = condition.name;

            // Increment frequency count.
            conditionMap[name] = (conditionMap[name] || 0) + 1;
        });
    });

    // Return condition frequency table.
    return conditionMap;
};

/**
 * Traverse the family tree recursively.
 * 
 * Data Structure:
 * - Graph/Tree relationship structure.
 * 
 * Algorithm:
 * -Recursive depth-first traversal.
 * 
 * Demonstrates recursive searching required for Enhancement Two.
 */
export const traverseFamilyTree = (
    memberId,
    familyTree,
    visited = []
) => {

    // Prevent duplicate processing.
    if (visited.includes(memberId)) {
        return visited;
    }

    // Record current member.
    visited.push(memberId);

    // Examine every relationship.
    familyTree.forEach(link => {

        // Traverse child relationships.
        if (
            link.member_id === memberId
        ) {

            traverseFamilyTree(
                link.relative_id,
                familyTree,
                visited
            );
        }

        // Traverse parent relationships.
        if (
            link.relative_id === memberId
        ) {

            traverseFamilyTree(
                link.member_id,
                familyTree,
                visited
            );
        }
    });

    // Return all connected relatives.
    return visited;
};

/**
 * Identifies hereditary conditions that appear multiple times throught a family.
 * 
 * Algorithm:
 * -Frequency analysis
 * -Risk classification
 * 
 * Returns a hereditary risk report.
 */
export const identifyHereditaryRisks = (
    members
) => {

    // Count all medical conditions.
    const frequencies = analyzeConditionFrequencies(
        members
    );

    // Convert frequency data into risk assessments.
    return Object.entries(frequencies)

        // Only conditions appearing more than once are considered hereditary risks.
        .filter(
            ([condition, count]) =>
                count >= 2
        )

        // Create a formatted risk result.
        .map(
            ([condition, count]) => ({

                // Condition name.
                condition,

                // Total number of occurrences.
                occurrences: count,

                // Assign risk level based on frequency.
                riskLevel:
                    count >= 4
                        ? "High"
                        : count >= 3
                            ? "Moderate"
                            : "Elevated",
            })
        );
};
        