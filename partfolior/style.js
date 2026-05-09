function order(service) {
    document.getElementById("message").value =
        service + " xizmati kerak";
}

function send() {

    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    if (name === "" || message === "") {
        alert("Ma'lumot kiriting!");
        return;
    }

    let telegram =
        "https://t.me/asadbekdev?text=" +
        encodeURIComponent(
            "Ism: " + name + "\nZakaz: " + message
        );

    window.open(telegram);

}