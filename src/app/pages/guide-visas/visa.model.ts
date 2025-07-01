export interface Visa {
    id: string;
    country: string;
    flag: string;
    continent: string;
    summary: string;
    requirements: {
        passport: string;
        visaType: string;
        duration: string;
        entry: string;
        documents: string[];
        additionalInfo: string;
    };
}
