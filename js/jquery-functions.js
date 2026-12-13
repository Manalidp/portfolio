$(function () {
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
});