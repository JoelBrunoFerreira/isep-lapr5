import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import RequestOperation from "../../src/components/operationRequest/RequestOperation.jsx";

global.fetch = vi.fn();

describe("RequestOperation Component", () => {
    beforeEach(() => {
        fetch.mockClear();
    });

    it("renders the form and fields correctly", () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    { id: 1, name: "Surgery" },
                    { id: 2, name: "Cardiology" },
                ]),
        });

        render(<RequestOperation />);

        expect(screen.getByText(/Request an Operation/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Patient ID/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Doctor ID/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Operation Type/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Deadline Date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Priority/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Status/i)).toBeInTheDocument();
        expect(screen.getByText(/Submit Request/i)).toBeInTheDocument();
    });

    it("fetches and displays operation types", async () => {
        fetch.mockResolvedValueOnce({
            ok: true,
            json: () =>
                Promise.resolve([
                    { id: 1, name: "Surgery" },
                    { id: 2, name: "Cardiology" },
                ]),
        });

        render(<RequestOperation />);

        await waitFor(() => {
            expect(screen.getByText(/Surgery/i)).toBeInTheDocument();
            expect(screen.getByText(/Cardiology/i)).toBeInTheDocument();
        });
    });
});
