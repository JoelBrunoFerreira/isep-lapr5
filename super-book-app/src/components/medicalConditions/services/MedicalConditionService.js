class MedicalConditionService {
    constructor(apiBaseUrl) {
        this.apiBaseUrl = apiBaseUrl;
    }

    async getAll() {
        const response = await fetch(`${this.apiBaseUrl}/medicalCondition`);
        if (!response.ok) {
            throw new Error("Failed to fetch medical conditions.");
        }
        return response.json();
    }

    async create(data) {
        const response = await fetch(`${this.apiBaseUrl}/medicalCondition`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            throw new Error("Failed to create medical condition.");
        }
        return response.json();
    }

    async update(id, data) {
        const response = await fetch(`${this.apiBaseUrl}/medicalCondition/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`Failed to update medical condition with ID: ${id}`);
        }

        return response.json();
    }
    async delete(id) {
        const response = await fetch(`${this.apiBaseUrl}/medicalCondition/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            throw new Error(`Failed to delete medical condition with ID: ${id}`);
        }
    }
}

export default MedicalConditionService;
