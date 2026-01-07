export function generateSuggestions(original, cf) {
    const suggestions = [];

    const getLevelByPercentage = (originalVal, cfVal) => {
        if (originalVal === 0) return 'too hard';  // Prevent division by 0
        const pctChange = Math.abs((cfVal - originalVal) / originalVal) * 100;

        if (pctChange <= 5) return 'too easy';
        if (pctChange <= 15) return 'easy';
        if (pctChange <= 30) return 'normal';
        if (pctChange <= 60) return 'hard';
        return 'too hard';
    };

    const getCategoricalLevel = (key, originalVal, cfVal) => {
        const categoryLevels = {
            collateral_provided: {
                'Nothing': 1,
                'Car': 2,
                'FD / Investments': 3,
                'Property / Gold': 4,
            },
            employment_status: {
                'Unemployed': 1,
                'Part Time Employee': 2,
                'Self Employed': 3,
                'Full Time Employee': 4,
            },
            loan_purpose: {
                'Debt Consolidation': 2,
                'Renovation/Personal Loan': 2,
                'Car': 3,
                'Marriage/Business': 3,
                'HomeEducation/Medical': 4,
            },
            credit_card_user: {
                'No': 1,
                'Yes': 2,
            },
            city_tier: {
                'Rural': 1,
                'Semi-Urban': 2,
                'Urban': 3,
                'Metropolitan': 4,
            },
            residence_type: {
                'No permanent residence': 1,
                'Rented': 2,
                'Family-owned': 3,
                'Own house/apartment': 4,
            },
            educational_status: {
                'Illiterate': 1,
                '10th Pass': 2,
                'Diploma': 3,
                'Graduate': 4,
                'Postgraduate & Above': 5,
            },
            marital_status: {
                'Single': 1,
                'Divorced / Separated': 2,
                'Married': 3,
            },
        };

        const oldRank = categoryLevels[key]?.[originalVal];
        const newRank = categoryLevels[key]?.[cfVal];

        if (oldRank === undefined || newRank === undefined) return 'normal';

        const diff = Math.abs(newRank - oldRank);

        if (diff === 0) return 'too easy';
        if (diff === 1) return 'easy';
        if (diff === 2) return 'normal';
        if (diff === 3) return 'hard';
        return 'too hard';
    };

    for (const key in cf) {
        if (key === 'approval_status') continue;

        const originalVal = original[key];
        const cfVal = cf[key];

        if (String(originalVal) !== String(cfVal)) {
            let message = '';
            let level = 'normal';

            if (typeof cfVal === 'number') {
                level = getLevelByPercentage(Number(originalVal), cfVal);
                message = `Change ${key.replace(/_/g, ' ')} from ${originalVal} to ${cfVal}`;
            } else {
                level = getCategoricalLevel(key, originalVal, cfVal);
                message = `Change ${key.replace(/_/g, ' ')} from "${originalVal}" to "${cfVal}"`;
            }

            suggestions.push({ message, level });
        }
    }

    return suggestions;
}