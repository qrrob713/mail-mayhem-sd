document.addEventListener("keydown",(e)=>{
drawHud()
ctx.fillText(
    "Double Envelope: " +
    (upgrades.doubleEnvelope ? "OWNED" : "LOCKED"),
    20,
    120
);

ctx.fillText(
    "Mail Truck: " +
    (upgrades.mailTruck ? "OWNED" : "LOCKED"),
    20,
    150
);

ctx.fillText(
    "[U] Buy Double Envelope (100)",
    20,
    180
);

ctx.fillText(
    "[M] Buy Mail Truck (250)",
    20,
    210
);

ctx.fillText(
    "[T] Activate Mail Truck",
    20,
    240
);
    if(
        e.key.toLowerCase() === "u" &&
        envelopes >= 100 &&
        !doubleEnvelopeUnlocked
    ){
        envelopes -= 100;
        doubleEnvelopeUnlocked = true;
    }

    if(player.envelopes >= 500) {

    player.envelopes -= 500;

    doubleEnvelopeUnlocked = true;
}
});