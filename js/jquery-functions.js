$(function () {
    // Typing effect on the Home page
    const roles = ["Software Developer", "CSE Student", "Technology Enthusiast"];
    let role = 0, letters = roles[0].length, deleting = true;

    function type() {
        letters += deleting ? -1 : 1;
        $("#typing").text(roles[role].substring(0, letters));
        let delay = deleting ? 50 : 100;

        if (!deleting && letters === roles[role].length) {
            deleting = true;
            delay = 1500;
        } else if (deleting && letters === 0) {
            deleting = false;
            role = (role + 1) % roles.length;
        }
        setTimeout(type, delay);
    }

    if ($("#typing").length) setTimeout(type, 1500);

    // Show/hide project details
    $(".toggle-btn").on("click", function () {
        const button = $(this);
        const details = $("#" + button.attr("aria-controls"));
        const open = button.attr("aria-expanded") === "false";

        if (open) {
            details.prop("hidden", false).hide().slideDown();
        } else {
            details.slideUp();
        }
        button.attr("aria-expanded", String(open)).text(open ? "Hide details" : "Show details");
    });
});