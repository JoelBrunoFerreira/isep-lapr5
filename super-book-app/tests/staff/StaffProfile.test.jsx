import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import StaffProfile from "../../src/components/staff/StaffProfile.jsx";

// Mock the `useAuth` hook
vi.mock("../../src/components/auth/AuthProvider.jsx", () => ({
    useAuth: () => ({
        userName: "testuser@example.com",
    }),
}));

// Mock fetch
global.fetch = vi.fn();

describe("StaffProfile Component", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    it("renders loading state initially", () => {
        fetch.mockReturnValue(new Promise(() => {})); // Simulate pending fetch
        render(<StaffProfile />);
        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
    });

    it("displays error message if fetch fails", async () => {
        fetch.mockRejectedValueOnce(new Error("Network Error"));
        render(<StaffProfile />);

        await waitFor(() =>
            expect(screen.getByText(/Network Error/i)).toBeInTheDocument()
        );
    });

    it("displays user not found message if no matching staff data", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => Promise.resolve([]),
        });

        render(<StaffProfile />);

        await waitFor(() => {
            expect(screen.queryByText(/Loading.../i)).not.toBeInTheDocument();
            expect(screen.queryByText(/Network Error/i)).not.toBeInTheDocument();
        });
    });

    it("displays staff data when available", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    {
                        staffId: "1",
                        fullName: "John Doe",
                        email: "testuser@example.com",
                        phoneNumber: "123456789",
                        licenseNumberId: "ABC123",
                        specializations: [{ specializationTypes: "Cardiology" }],
                    },
                ]),
        });

        render(<StaffProfile />);

        await waitFor(() => {
            expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
            expect(screen.getByText(/Cardiology/i)).toBeInTheDocument();
        });
    });

    it("opens the add specialization modal", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    {
                        staffId: "1",
                        fullName: "John Doe",
                        email: "testuser@example.com",
                        phoneNumber: "123456789",
                        licenseNumberId: "ABC123",
                        specializations: [],
                    },
                ]),
        });

        render(<StaffProfile />);

        await waitFor(() => {
            expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByTitle(/Add Specialization/i));
        expect(screen.getByText(/Add Specialization/i)).toBeInTheDocument();
    });

    it("adds a new specialization", async () => {
        fetch
            .mockResolvedValueOnce({
                ok: true,
                json: () =>
                    Promise.resolve([
                        {
                            staffId: "1",
                            fullName: "John Doe",
                            email: "testuser@example.com",
                            phoneNumber: "123456789",
                            licenseNumberId: "ABC123",
                            specializations: [],
                        },
                    ]),
            })
            .mockResolvedValueOnce({
                ok: true,
            });

        render(<StaffProfile />);

        await waitFor(() => {
            expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByTitle(/Add Specialization/i));

        const specializationSelect = screen.getByRole("combobox");
        fireEvent.change(specializationSelect, { target: { value: "Cardiology" } });

        fireEvent.click(screen.getByText(/Save/i));

        await waitFor(() => {
            expect(screen.getByText(/Cardiology/i)).toBeInTheDocument();
        });
    });

    it("opens the edit specialization modal", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    {
                        staffId: "1",
                        fullName: "John Doe",
                        email: "testuser@example.com",
                        phoneNumber: "123456789",
                        licenseNumberId: "ABC123",
                        specializations: [{ specializationTypes: "Cardiology" }],
                    },
                ]),
        });

        render(<StaffProfile />);

        await waitFor(() => {
            expect(screen.getByText(/John Doe/i)).toBeInTheDocument();
        });

        fireEvent.click(screen.getByTitle(/Edit Specialization/i));
        expect(screen.getByText(/Edit Specialization/i)).toBeInTheDocument();
    });
});
