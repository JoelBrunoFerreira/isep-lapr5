import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import DeleteMyAccount from "../../src/components/patients/DeleteMyAccount.jsx";
import { useAuth } from "../../src/components/auth/AuthProvider.jsx";

vi.mock("../../src/components/auth/AuthProvider.jsx", () => ({
    useAuth: vi.fn(),
}));

global.fetch = vi.fn();

describe("DeleteMyAccount Component", () => {
    beforeEach(() => {
        fetch.mockClear();
        vi.clearAllMocks();
        useAuth.mockReturnValue({ userName: "testuser@example.com" });
    });

    it("renders loading state initially", () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([]),
        });

        render(<DeleteMyAccount />);

        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
    });

    it("displays error message when fetching user fails", async () => {
        fetch.mockRejectedValueOnce(new Error("Failed to fetch"));

        render(<DeleteMyAccount />);

        await waitFor(() => {
            expect(screen.getByText(/Failed to fetch/i)).toBeInTheDocument();
        });
    });

    it("shows modal and handles account deletion successfully", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            email: "testuser@example.com",
                            medicalRecordNumber: "12345",
                        },
                    ]),
            })
            .mockResolvedValueOnce({ ok: true }) // DELETE patient
            .mockResolvedValueOnce({ ok: true }); // DELETE account

        render(<DeleteMyAccount />);

        await waitFor(() => {
            expect(screen.getByText(/Warning/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Confirm/i));

        await waitFor(() => {
            expect(
                screen.getByText(/Your account was deleted successfully/i)
            ).toBeInTheDocument();
        });
    });

    it("closes the modal when cancel is clicked", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    {
                        email: "testuser@example.com",
                        medicalRecordNumber: "12345",
                    },
                ]),
        });

        render(<DeleteMyAccount />);

        await waitFor(() => {
            expect(screen.getByText(/Warning/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByText(/Cancel/i));

        expect(screen.queryByText(/Warning/i)).not.toBeInTheDocument();
    });
});
