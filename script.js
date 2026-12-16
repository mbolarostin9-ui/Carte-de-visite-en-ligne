
document.addEventListener("DOMContentLoaded", function () {

    // INFORMATIONS PERSONNELLES
    const contact = {
        name: "MBOLA ROSTIN",
        job: "Développeur Web",
        phone: "+261385865466",
        email: "mbolarostin9@gmail.com"
    };

    // GENERATION QR CODE (VCARD)
    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${contact.name}
TITLE:${contact.job}
TEL;TYPE=CELL:${contact.phone}
EMAIL:${contact.email}
END:VCARD`;

    const qrContainer = document.getElementById("qrcode");

    if (qrContainer && typeof QRCode !== "undefined") {
        new QRCode(qrContainer, {
            text: vcard,
            width: 125,
            height: 125,
            colorDark: "#071426",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    }

    // PARTAGER LA CARTE
    const shareBtn = document.getElementById("shareBtn");

    shareBtn.addEventListener("click", async function () {

        const shareData = {
            title: "MBOLA ROSTIN",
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

    // TELECHARGER EN PDF
    const downloadBtn = document.getElementById("downloadBtn");

    downloadBtn.addEventListener("click", function () {
        window.print();
    });

});
