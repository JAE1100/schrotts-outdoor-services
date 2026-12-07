const API_URL = "https://f97tj2tn4d.execute-api.us-east-1.amazonaws.com";

document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("#quoteForm");
    const formStatus = document.querySelector("#form-status");

    if (!form) {
        console.error("Quote form not found.");
        return;
    }

    if (!formStatus) {
        console.error("Form status element not found.");
        return;
    }

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const formData = new FormData(form);

        const quote = {
            name: formData.get("name")?.trim() || "",
            phone: formData.get("phone")?.trim() || "",
            email: formData.get("email")?.trim() || "",
            address: formData.get("address")?.trim() || "",
            service: formData.get("service")?.trim() || "",
            details: formData.get("details")?.trim() || ""
        };

        const submitButton = form.querySelector('button[type="submit"]');

        // Show sending message
        formStatus.textContent = "Sending your quote request...";
        formStatus.className = "form-status sending";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {

            const result = await fetch(`${API_URL}/quotes`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(quote)
            });

            const data = await result.json();

            if (!result.ok) {
                throw new Error(
                    data.error || "Unable to submit your quote request."
                );
            }

            // Successful submission
            form.reset();

            formStatus.textContent =
                "Your quote request was submitted successfully! We'll be in touch soon.";

            formStatus.className = "form-status success";

            console.log("Quote submitted:", data.quoteId);

        } catch (error) {

            // Failed submission
            console.error("Quote submission error:", error);

            formStatus.textContent =
                error.message ||
                "Something went wrong. Please try again or contact us by phone.";

            formStatus.className = "form-status error";

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Quote Request";
            }

        }

    });

});