import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import ManageOperationTypes from "../../src/components/operationTypes/ManageOperationTypes";

describe("ManageOperationTypes Component", () => {
    beforeEach(() => {
        // Mock the API base URL
        import.meta.env.VITE_API_BASE_URL = "http://localhost:5212/api/v1";
    });

    afterEach(() => {
        // Clear all mocks after each test
        vi.restoreAllMocks();
    });

    test("renders the component with operation types", async () => {
        // Mock fetch
        global.fetch = vi.fn(() =>
            Promise.resolve({
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation A",
                            anaesthesiaPreparationDuration: 15,
                            surgeryProcessDuration: 60,
                            cleaningDuration: 20,
                            requiredStaff: [
                                { role: "Nurse", quantity: 2, requiredPhases: ["Preparation"] },
                            ],
                        },
                    ]),
            })
        );

        render(<ManageOperationTypes />);

        // Check initial loading state
        expect(screen.getByText(/Manage Operation Types/i)).toBeInTheDocument();

        // Wait for data to be loaded
        await waitFor(() =>
            expect(screen.getByText(/Operation A/i)).toBeInTheDocument()
        );
    });

    test("opens and closes the edit modal", async () => {
        // Mock fetch
        global.fetch = vi.fn(() =>
            Promise.resolve({
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation A",
                            anaesthesiaPreparationDuration: 15,
                            surgeryProcessDuration: 60,
                            cleaningDuration: 20,
                            requiredStaff: [
                                { role: "Nurse", quantity: 2, requiredPhases: ["Preparation"] },
                            ],
                        },
                    ]),
            })
        );

        render(<ManageOperationTypes />);

        // Wait for data to load
        await waitFor(() =>
            expect(screen.getByText(/Operation A/i)).toBeInTheDocument()
        );

        // Open edit modal
        fireEvent.click(screen.getByText(/Edit/i));

        // Check if modal is displayed
        expect(screen.getByText(/Edit Operation Type/i)).toBeInTheDocument();

        // Close modal
        fireEvent.click(screen.getByText(/Cancel/i));
        expect(screen.queryByText(/Edit Operation Type/i)).not.toBeInTheDocument();
    });

});
