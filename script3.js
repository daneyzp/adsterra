// --- Load Adsterra bottom invoke.js dynamically ---
(function () {
    let adKey = window.bottomAdKey || "0e9c11fccc14f7f03191a97857d0652e";

    // Load the Adsterra invoke script
    let script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = "//deteriorateensuedlaptop.com/" + adKey + "/invoke.js";

    // Append into bottomAdBlock
    document.getElementById("bottomAdBlock").appendChild(script);

    // Create container div
    let container = document.createElement("div");
    container.id = "container-" + adKey;

    document.getElementById("bottomAdBlock").appendChild(container);
})();