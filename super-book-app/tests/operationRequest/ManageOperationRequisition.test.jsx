import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import ManageOperationRequisition from "../../src/components/operationRequest/ManageOperationRequisition.jsx";

global.fetch = vi.fn();

describe("ManageOperationRequisition Component", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    it("renders loading state initially", () => {
        fetch.mockReturnValue(new Promise(() => {})); // Simula fetch pendente
        render(<ManageOperationRequisition />);
        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
    });

    it("displays error message when fetch fails", async () => {
        fetch.mockRejectedValueOnce(new Error("Failed to fetch operations"));
        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(screen.getByText(/Failed to fetch operations/i)).toBeInTheDocument();
        });
    });

    it("displays 'No operation requests found' if no data is returned", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve([]),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve([]),
            });

        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(
                screen.getByText(/No operation requests found/i)
            ).toBeInTheDocument();
        });
    });

    it("renders operation cards when data is available", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            patientId: 101,
                            doctorId: 202,
                            operationTypeId: 1,
                            deadLineDate: new Date().toISOString(),
                            priority: 1,
                            status: 1,
                        },
                    ]),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation Type 1",
                        },
                    ]),
            });

        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(screen.getByText(/Operation ID: 1/i)).toBeInTheDocument();
            expect(screen.getByText(/High/i)).toBeInTheDocument();
            expect(screen.getByText(/Active/i)).toBeInTheDocument();
        });
    });

    it("opens edit modal when 'Edit' is clicked", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            patientId: 101,
                            doctorId: 202,
                            operationTypeId: 1,
                            deadLineDate: new Date().toISOString(),
                            priority: 1,
                            status: 1,
                        },
                    ]),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation Type 1",
                        },
                    ]),
            });

        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(screen.getByText(/Operation ID: 1/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Edit/i));

        expect(screen.getByText(/Edit Operation Request/i)).toBeInTheDocument();
    });

    it("opens warning modal when trying to delete active operation", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            patientId: 101,
                            doctorId: 202,
                            operationTypeId: 1,
                            deadLineDate: new Date().toISOString(),
                            priority: 1,
                            status: 1, // Active
                        },
                    ]),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation Type 1",
                        },
                    ]),
            });

        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(screen.getByText(/Operation ID: 1/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Delete/i));

        expect(screen.getByText(/Cannot delete an operation with Active status/i)).toBeInTheDocument();
    });

    it("deletes inactive operation successfully", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            patientId: 101,
                            doctorId: 202,
                            operationTypeId: 1,
                            deadLineDate: new Date().toISOString(),
                            priority: 2,
                            status: 0, // Inactive
                        },
                    ]),
            })
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            id: 1,
                            name: "Operation Type 1",
                        },
                    ]),
            })
            .mockResolvedValueOnce({ ok: true }) // DELETE request
            .mockResolvedValueOnce({
                ok: true,
                json: () => Promise.resolve([]), // Fetch after delete
            });

        render(<ManageOperationRequisition />);

        await waitFor(() => {
            expect(screen.getByText(/Operation ID: 1/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Delete/i));

        await waitFor(() => {
            expect(
                screen.getByText(/No operation requests found/i)
            ).toBeInTheDocument();
        });
    });
});
