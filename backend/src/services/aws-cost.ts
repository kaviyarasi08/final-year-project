import {
    CostExplorerClient,
    GetCostAndUsageCommand,
} from "@aws-sdk/client-cost-explorer";

/**
 * AWS Cost Service
 * Fetches AWS Cost Explorer data
 */
export class AWSCostService {
    private client: CostExplorerClient;

    constructor() {
        this.client = new CostExplorerClient({
            region: process.env.AWS_REGION || "ap-south-1",
            credentials: {
                accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
                secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
            },
        });
    }

    /**
     * Get total AWS cost for the last 30 days
     */
    async getCostSummary() {
        try {
            const endDate = new Date();
            const startDate = new Date();

            startDate.setDate(endDate.getDate() - 30);

            const command = new GetCostAndUsageCommand({
                TimePeriod: {
                    Start: startDate.toISOString().split("T")[0],
                    End: endDate.toISOString().split("T")[0],
                },
                Granularity: "DAILY",
                Metrics: ["UnblendedCost"],
            });

            const response = await this.client.send(command);

            return {
                success: true,
                data: response.ResultsByTime || [],
            };
        } catch (error: any) {
            console.error("AWS Cost Explorer Error:", error);

            return {
                success: false,
                message: error.message,
            };
        }
    }
}