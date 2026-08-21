export const domainAnalyzer = (state) => {
    return {
        analysis: {
            ...state.analysis.domains,
            domains: ["business"],
        },
    };
};