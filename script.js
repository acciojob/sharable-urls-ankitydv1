        const form = document.getElementById("myForm");
        const nameInput = document.getElementById("name");
        const yearInput = document.getElementById("year");
        const url = document.getElementById("url");

        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const params = new URLSearchParams();

            if (nameInput.value.trim() !== "") {
                params.append("name", nameInput.value.trim());
            }
			
            if (yearInput.value !== "") {
                params.append("year", yearInput.value);
            }

            url.textContent = "https://localhost:8080/" +
                (params.toString() ? "?" + params.toString() : "");
        });
