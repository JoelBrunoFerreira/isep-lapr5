import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest";
import EditMyProfile from "../../src/components/patients/EditMyProfile.jsx";

global.fetch = vi.fn();

describe("EditMyProfile Component", () => {
    const mockSetUserData = vi.fn();
    const mockUserData = {
        firstName: "John",
        lastName: "Doe",
        dateOfBirth: "1990-01-01",
        phoneNumber: "123456789",
        email: "john.doe@example.com",
        gender: "Male",
        emergencyContact: "987654321",
        medicalRecordNumber: "MR12345",
    };

    beforeEach(() => {
        vi.clearAllMocks();
        fetch.mockClear();
    });

    it("renders the modal with pre-filled user data", () => {
        render(
            <EditMyProfile userData={mockUserData} setUserData={mockSetUserData} />
        );

        // Modal fields should have pre-filled values
        expect(screen.getByLabelText(/Full Name/i)).toHaveValue("John Doe");
        expect(screen.getByLabelText(/Date of Birth/i)).toHaveValue("1990-01-01");
        expect(screen.getByLabelText(/Phone Number/i)).toHaveValue("123456789");
        expect(screen.getByLabelText(/Email/i)).toHaveValue("john.doe@example.com");
        expect(screen.getByLabelText(/Gender/i)).toHaveValue("Male");
        expect(screen.getByLabelText(/Emergency Contact/i)).toHaveValue("987654321");
    });

    it("displays an error message when the API call fails", async () => {
        fetch.mockRejectedValueOnce(new Error("Failed to update profile"));

        render(
            <EditMyProfile userData={mockUserData} setUserData={mockSetUserData} />
        );

        // Submit the form
        fireEvent.click(screen.getByText(/Save Changes/i));

        // Wait for the error message
        await waitFor(() => {
            expect(screen.getByText(/Error: Failed to update profile/i)).toBeInTheDocument();
        });
    });

});
