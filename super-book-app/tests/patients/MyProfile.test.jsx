import { render, screen, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import MyProfile from "../../src/components/patients/MyProfile.jsx";
import { useAuth } from "../../src/components/auth/AuthProvider.jsx";

vi.mock("../../src/components/auth/AuthProvider.jsx", () => ({
    useAuth: vi.fn(),
}));

global.fetch = vi.fn();

describe("MyProfile Component", () => {
    const mockUserName = "john.doe@example.com";

    beforeEach(() => {
        vi.clearAllMocks();
        useAuth.mockReturnValue({ userName: mockUserName });
        fetch.mockClear();
    });

    it("renders the loading state initially", () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () => new Promise(() => {}),
        });

        render(<MyProfile />);
        expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
    });

    it("renders an error message if the fetch fails", async () => {
        fetch.mockRejectedValueOnce(new Error("Failed to fetch user data"));

        render(<MyProfile />);

        await waitFor(() => {
            expect(screen.getByText(/Failed to fetch user data/i)).toBeInTheDocument();
        });
    });

    it("renders a warning message if no user data is found", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => [],
        });

        render(<MyProfile />);

        await waitFor(() => {
            expect(
                screen.getByText(/No information was found for the user/i)
            ).toBeInTheDocument();
        });
    });

});
