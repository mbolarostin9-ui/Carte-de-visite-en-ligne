
document.addEventListener("DOMContentLoaded", function () {

    // INFORMATIONS PERSONNELLES
    const contact = {
        name: "MBOLA ROSTIN",
        job: "Développeur Web",
        phone: "+261385865466",
        email: "mbolarostin9@gmail.com"
    };

    // QR CODE : LIEN DE LA CARTE
    const qrContainer = document.getElementById("qrcode");

    if (qrContainer && typeof QRCode !== "undefined") {

        qrContainer.innerHTML = "";

        new QRCode(qrContainer, {
            text: "https://mbolarostin9-ui.github.io/Carte-de-visite-en-ligne/",
            width: 150,
            height: 150,
            colorDark: "#071426",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });

    }

    // PARTAGER LA CARTE
    const shareBtn = document.getElementById("shareBtn");

    if (shareBtn) {
        shareBtn.addEventListener("click", async function () {

            const shareData = {
                title: contact.name,
                text: "Découvrez ma carte de visite numérique - Développeur Web",
                url: window.location.href
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else {
                    await navigator.clipboard.writeText(window.location.href);
                    alert("Lien copié !");
                }
            } catch (error) {
                console.log("Partage annulé ou indisponible.");
            }

        });
    }

    // TELECHARGER EN PDF
    const downloadBtn = document.getElementById("downloadBtn");

    if (downloadBtn) {
        downloadBtn.addEventListener("click", function () {
            window.print();
        });
    }

});
