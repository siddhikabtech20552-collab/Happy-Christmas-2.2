// =====================================
// HAPPY CHRISTMAS
// STEP 4 - FALLING SNOW ANIMATION
// =====================================

const snowContainer = document.getElementById("snowContainer");
const totalSnowflakes = 60;

for (let i = 0; i < totalSnowflakes; i++) {
    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");

    const snowSymbols = ["❄", "❅", "❆", "✧"];
    snowflake.innerHTML =
        snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snowflake.style.animationDelay = Math.random() * 5 + "s";
    snowflake.style.fontSize = (Math.random() * 12 + 10) + "px";
    snowflake.style.opacity = Math.random();

    snowContainer.appendChild(snowflake);
}

// =====================================
// STEP 6 - INTERACTIVE CHRISTMAS GIFT
// =====================================

const openGiftBtn = document.getElementById("openGiftBtn");
const giftBox = document.querySelector(".gift-box");
const surprisePopup = document.getElementById("surprisePopup");
const continueGiftBtn = document.getElementById("continueGiftBtn");

openGiftBtn.addEventListener("click", function () {
    giftBox.classList.add("gift-open");
    openGiftBtn.textContent = "Your Surprise is Here! 💗";

    setTimeout(function () {
        surprisePopup.classList.add("show");
    }, 900);
});

// =====================================
// STEP 8 - ENTER GIFT EXPERIENCE
// =====================================

continueGiftBtn.addEventListener("click", function () {
    surprisePopup.classList.remove("show");

    document.querySelector(".christmas-decor").style.display = "none";
    document.querySelector("h1").style.display = "none";
    document.querySelector(".subtitle").style.display = "none";
    document.querySelector(".gift-message").style.display = "none";
    document.querySelector(".gift-wrapper").style.display = "none";
    document.querySelector(".open-gift-btn").style.display = "none";
    document.querySelector(".bottom-message").style.display = "none";
    document.getElementById("createGiftBtn").style.display = "none";

    const giftExperience = document.getElementById("giftExperience");
    giftExperience.style.display = "block";

    giftExperience.scrollIntoView({
        behavior: "smooth"
    });
});

// =====================================
// STEP 9 - SEQUENTIAL GIFT OPENING
// =====================================

let currentGift = 1;
const giftButtons = document.querySelectorAll(".open-box-btn");

giftButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const giftNumber = Number(button.dataset.number);

        if (giftNumber !== currentGift) {
            return;
        }

        const currentGiftElement = document.querySelector(
            `[data-gift="${giftNumber}"]`
        );

        const giftIcon = currentGiftElement.querySelector(
            ".individual-gift"
        );

        giftIcon.classList.add("opened");

        const message = document.getElementById(`message${giftNumber}`);

        setTimeout(function () {
            message.classList.add("show-message");
        }, 500);

        if (giftNumber < 6) {
            button.textContent = "Open Next Gift 💗";
        } else {
            button.textContent = "All Gifts Opened! 🎄";
        }

        button.onclick = function () {
            currentGiftElement.classList.remove("active");

            if (currentGift < 6) {
                currentGift++;

                const nextGift = document.querySelector(
                    `[data-gift="${currentGift}"]`
                );

                nextGift.classList.add("active");

                document.getElementById("giftProgress").textContent =
                    `Gift ${currentGift} of 6 🎁`;

                nextGift.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            } else {
                document.getElementById("giftProgress").style.display = "none";
                document.getElementById("completionMessage").style.display = "block";

                document.getElementById("completionMessage").scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        };
    }, { once: true });
});

// =====================================
// GIFT IMAGE UPLOAD AND PREVIEW
// =====================================

for (let i = 1; i <= 6; i++) {
    const imageInput = document.getElementById(`image${i}`);
    const imagePreview = document.getElementById(`preview${i}`);

    if (!imageInput || !imagePreview) continue;

    imageInput.addEventListener("change", function () {
        const file = this.files[0];

        if (!file) {
            imagePreview.src = "";
            imagePreview.style.display = "none";
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image!");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {
            imagePreview.src = event.target.result;
            imagePreview.style.display = "block";
        };

        reader.readAsDataURL(file);
    });
}

// =====================================
// SAVE AND RESTORE CUSTOM GIFT MESSAGES
// =====================================

const saveMessagesBtn = document.getElementById("saveMessagesBtn");
const storageKey = "christmasGiftMessages";

function saveGiftMessages() {
    const messages = {};

    for (let i = 1; i <= 6; i++) {
        messages[i] = document
            .getElementById(`customMessage${i}`)
            .value;
    }

    const giftData = {
        messages: messages,
        recipient: document.getElementById("recipientName").value,
        sender: document.getElementById("senderName").value
    };

    localStorage.setItem(storageKey, JSON.stringify(giftData));
    updatePersonalGreeting();

    alert("Your draft has been saved locally! 🎄💗");
}

function loadGiftMessages() {
    const savedData = localStorage.getItem(storageKey);

    if (!savedData) return;

    const giftData = JSON.parse(savedData);
    const messages = giftData.messages || giftData;

    for (let i = 1; i <= 6; i++) {
        if (messages[i] !== undefined) {
            const input = document.getElementById(`customMessage${i}`);
            const messageElement = document.getElementById(`message${i}`);
            const preview = document.getElementById(`previewMessage${i}`);

            input.value = messages[i];

            if (messages[i].trim() !== "") {
                messageElement.querySelector("p").textContent = messages[i];
                preview.textContent = messages[i];
            }
        }
    }

    if (giftData.recipient) {
        document.getElementById("recipientName").value = giftData.recipient;
    }

    if (giftData.sender) {
        document.getElementById("senderName").value = giftData.sender;
    }

    updatePersonalGreeting();
}

saveMessagesBtn.addEventListener("click", saveGiftMessages);
loadGiftMessages();

// =====================================
// OPEN THE GIFT CREATOR DASHBOARD
// =====================================

const createGiftBtn = document.getElementById("createGiftBtn");

createGiftBtn.addEventListener("click", function () {
    document.querySelector(".christmas-decor").style.display = "none";
    document.querySelector("h1").style.display = "none";
    document.querySelector(".subtitle").style.display = "none";
    document.querySelector(".gift-message").style.display = "none";
    document.querySelector(".gift-wrapper").style.display = "none";
    document.querySelector(".open-gift-btn").style.display = "none";
    document.querySelector(".bottom-message").style.display = "none";
    createGiftBtn.style.display = "none";

    const dashboard = document.getElementById("customizationSection");
    dashboard.style.display = "block";

    renderGiftLibrary();
    renderManagedGifts();

    dashboard.scrollIntoView({
        behavior: "smooth"
    });
});

// =====================================
// LIVE GIFT MESSAGE PREVIEW
// =====================================

for (let i = 1; i <= 6; i++) {
    const messageInput = document.getElementById(`customMessage${i}`);
    const previewText = document.getElementById(`previewMessage${i}`);

    messageInput.addEventListener("input", function () {
        const text = messageInput.value.trim();
        previewText.textContent = text || `Your message ${i} will appear here...`;
    });
}

// =====================================
// UPDATE PERSONAL GREETING
// =====================================

function updatePersonalGreeting() {
    const recipient = document.getElementById("recipientName").value.trim();
    const sender = document.getElementById("senderName").value.trim();

    const recipientGreeting = document.getElementById("recipientGreeting");
    const senderGreeting = document.getElementById("senderGreeting");

    recipientGreeting.textContent = recipient
        ? `Merry Christmas, ${recipient}! 🎄`
        : "Merry Christmas! 🎄";

    senderGreeting.textContent = sender
        ? `With love, ${sender} 💗`
        : "A special gift for you 💗";
}

// =====================================
// START A NEW GIFT
// =====================================

const newGiftBtn = document.getElementById("newGiftBtn");

newGiftBtn.addEventListener("click", function () {
    const confirmReset = confirm(
        "Are you sure? Your currently saved gift will be cleared."
    );

    if (confirmReset) {
        localStorage.removeItem(storageKey);
        location.reload();
    }
});

// =====================================
// SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://knucaxvzcbquebmcbixp.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_q8y6jR_WDzSd1cZ5wJKw5w_8pTm9X0a";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase connection initialized! 🎄");

// =====================================
// SEND GIFT & SAVE TO SUPABASE
// =====================================

const libraryKey = "christmasGiftLibrary";
const savedGiftList = document.getElementById("savedGiftList");

function getGiftLibrary() {
    return JSON.parse(localStorage.getItem(libraryKey)) || [];
}

async function hashManageToken(token) {
    const encoder = new TextEncoder();
    const data = encoder.encode(token);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

async function sendAndSaveGift() {
    const messages = {};
    const images = {};

    const recipient = document.getElementById("recipientName").value.trim();
    const sender = document.getElementById("senderName").value.trim();

    if (!recipient || !sender) {
        alert("Please enter both recipient and sender names!");
        return;
    }

    const shareToken = crypto.randomUUID().replaceAll("-", "");
    const manageToken = crypto.randomUUID().replaceAll("-", "");

    try {
        sendGiftBtn.disabled = true;
        sendGiftBtn.textContent = "Uploading Images... ⏳";

        const manageTokenHash = await hashManageToken(manageToken);

        // Collect custom messages
        for (let i = 1; i <= 6; i++) {
            messages[i] = document
                .getElementById(`customMessage${i}`)
                .value.trim();
        }

        // Upload selected images
        for (let i = 1; i <= 6; i++) {
            const imageInput = document.getElementById(`image${i}`);
            if (!imageInput) continue;

            const file = imageInput.files[0];
            if (!file) continue;

            if (!file.type.startsWith("image/")) {
                throw new Error(`Gift ${i}: Invalid image file.`);
            }

            if (file.size > 5 * 1024 * 1024) {
                throw new Error(`Gift ${i}: Image must be smaller than 5 MB.`);
            }

            const filePath = `${shareToken}/gift-${i}-${crypto.randomUUID()}`;

            const { error: uploadError } = await supabaseClient
                .storage
                .from("christmas-images")
                .upload(filePath, file, {
                    contentType: file.type,
                    upsert: false
                });

            if (uploadError) {
                throw uploadError;
            }

            const { data } = supabaseClient
                .storage
                .from("christmas-images")
                .getPublicUrl(filePath);

            images[i] = data.publicUrl;
        }

        sendGiftBtn.textContent = "Preparing Gift Link... 🎁";

        // Get selected gift expiry
        const expiryOption = document.getElementById("giftExpiry").value;
        let expiryDate = null;

        if (expiryOption !== "never") {
            const expiry = new Date();
            expiry.setDate(expiry.getDate() + Number(expiryOption));
            expiryDate = expiry.toISOString();
        }

        // Save gift and image URLs in Supabase database
        const giftData = {
            share_token: shareToken,
            recipient_name: recipient,
            sender_name: sender,
            messages: messages,
            images: images,
            manage_token_hash: manageTokenHash,
            expires_at: expiryDate
        };

        const { error } = await supabaseClient
            .from("gifts")
            .insert([giftData]);

        if (error) {
            throw error;
        }

        // Save private management key locally
        const managedGifts = JSON.parse(
            localStorage.getItem("managedChristmasGifts") || "[]"
        );

        managedGifts.push({
            shareToken: shareToken,
            manageToken: manageToken,
            recipientName: recipient
        });

        localStorage.setItem(
            "managedChristmasGifts",
            JSON.stringify(managedGifts)
        );

        renderManagedGifts();

        // Generate the unique shareable gift link
        const giftLink = new URL(window.location.href);
        giftLink.search = "";
        giftLink.hash = "";
        giftLink.searchParams.set("gift", shareToken);

        const finalGiftLink = giftLink.toString();

        // Show the link box on screen
        const shareBox = document.getElementById("shareResultBox");
        const linkInput = document.getElementById("generatedGiftLinkInput");
        linkInput.value = finalGiftLink;
        shareBox.style.display = "block";
        shareBox.scrollIntoView({ behavior: "smooth" });

        document.getElementById("creatorWhatsAppBtn").onclick = function () {
            const message =
                `🎄 Hey ${recipient}! ${sender} has prepared a special Christmas surprise for you! 💗\n\nOpen your gift here:\n` +
                finalGiftLink;
            window.open("https://wa.me/?text=" + encodeURIComponent(message), "_blank");
        };

        document.getElementById("creatorCopyBtn").onclick = async function () {
            try {
                await navigator.clipboard.writeText(finalGiftLink);
                alert("Gift link copied! 🎁");
            } catch (err) {
                linkInput.select();
                document.execCommand("copy");
                alert("Gift link copied! 🎁");
            }
        };

        sendGiftBtn.disabled = false;
        sendGiftBtn.textContent = "Send Your Gift 🎁";

    } catch (error) {
        console.error("Failed to send gift:", error);
        alert(error.message || "Something went wrong while preparing your gift.");
        sendGiftBtn.disabled = false;
        sendGiftBtn.textContent = "Send Your Gift 🎁";
    }
}

function renderGiftLibrary() {
    const library = getGiftLibrary();
    savedGiftList.innerHTML = "";

    if (library.length === 0) {
        savedGiftList.innerHTML =
            "<p>No saved gifts yet. Create your first gift! 💗</p>";
        return;
    }

    library.forEach(function (gift) {
        const card = document.createElement("div");
        card.className = "saved-gift-card";

        const heading = document.createElement("h3");
        heading.textContent =
            gift.recipient
                ? `Gift for ${gift.recipient} 🎁`
                : "Untitled Christmas Gift 🎁";

        const sender = document.createElement("p");
        sender.textContent =
            `Created by: ${gift.sender || "Anonymous"}`;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit Gift ✏️";
        editButton.addEventListener("click", function () {
            loadLibraryGift(gift.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete 🗑️";
        deleteButton.className = "delete-saved-gift";
        deleteButton.addEventListener("click", function () {
            deleteLibraryGift(gift.id);
        });

        card.appendChild(heading);
        card.appendChild(sender);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        savedGiftList.appendChild(card);
    });
}

function loadLibraryGift(giftId) {
    const library = getGiftLibrary();
    const gift = library.find(function (item) {
        return item.id === giftId;
    });

    if (!gift) return;

    localStorage.setItem(storageKey, JSON.stringify(gift));
    loadGiftMessages();

    document.getElementById("customizationSection").style.display = "block";
    document.getElementById("giftExperience").style.display = "none";

    document.getElementById("customizationSection").scrollIntoView({
        behavior: "smooth"
    });
}

function deleteLibraryGift(giftId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this gift?"
    );

    if (!confirmDelete) return;

    const updatedLibrary = getGiftLibrary().filter(function (gift) {
        return gift.id !== giftId;
    });

    localStorage.setItem(
        libraryKey,
        JSON.stringify(updatedLibrary)
    );

    renderGiftLibrary();
    alert("Gift deleted successfully! 🎄");
}

// Create "Send Your Gift" button right above the gift library
const sendGiftBtn = document.createElement("button");
sendGiftBtn.textContent = "Send Your Gift 🎁";
sendGiftBtn.className = "main-button";

document.querySelector(".gift-library").before(sendGiftBtn);
sendGiftBtn.addEventListener("click", sendAndSaveGift);

renderGiftLibrary();

// =====================================
// SHARED CHRISTMAS GIFT VIEWER
// =====================================

async function openSharedGift() {
    const urlParams = new URLSearchParams(window.location.search);
    const giftToken = urlParams.get("gift");

    if (!giftToken) return;

    document.querySelector(".home-container").style.display = "none";
    document.getElementById("customizationSection").style.display = "none";
    document.getElementById("giftExperience").style.display = "none";
    document.querySelector(".winter-scene").style.display = "none";

    const viewer = document.getElementById("sharedGiftViewer");
    const content = document.getElementById("sharedGiftContent");

    viewer.style.display = "block";
    content.textContent = "Opening your Christmas surprise... 🎁";

    try {
        const { data, error } = await supabaseClient.rpc(
            "get_shared_gift",
            {
                p_token: giftToken
            }
        );

        if (error) throw error;

        if (!data || data.length === 0) {
            content.textContent =
                "Sorry! This gift does not exist or has expired. 💔";
            return;
        }

        const gift = data[0];
        content.innerHTML = "";

        const greeting = document.createElement("h2");
        greeting.textContent =
            `Merry Christmas, ${gift.recipient_name || "Friend"}! 🎄`;
        content.appendChild(greeting);

        const sender = document.createElement("p");
        sender.textContent =
            `A special gift from ${gift.sender_name || "Someone special"} 💗`;
        content.appendChild(sender);

        let currentSharedGift = 1;

        function showGift(number) {
            const card = document.createElement("div");
            card.className = "shared-gift-card";

            const heading = document.createElement("h2");
            heading.textContent = `🎁 Gift ${number}`;
            card.appendChild(heading);

            const message = document.createElement("p");
            message.textContent =
                gift.messages[number] || "A special surprise for you! 💗";
            card.appendChild(message);

            const imageUrl = gift.images?.[number];

            if (imageUrl) {
                const image = document.createElement("img");
                image.src = imageUrl;
                image.alt = `Picture for gift ${number}`;
                image.className = "shared-gift-image";
                image.loading = "lazy";
                card.appendChild(image);
            }

            const button = document.createElement("button");
            button.className = "shared-gift-button";
            button.textContent =
                number < 6 ? "Open Next Gift 💗" : "Finish 🎄";

            button.addEventListener("click", function () {
                if (number < 6) {
                    currentSharedGift++;
                    showGift(currentSharedGift);
                } else {
                    card.innerHTML = "";

                    const finalMessage = document.createElement("h2");
                    finalMessage.textContent =
                        "You opened all six gifts! Merry Christmas! 🎄💗";
                    card.appendChild(finalMessage);
                }
            });

            card.appendChild(button);
            content.appendChild(card);
        }

        showGift(currentSharedGift);

    } catch (error) {
        console.error("Shared gift error:", error);
        content.textContent =
            "Unable to open this gift. Please try again later.";
    }
}

if (new URLSearchParams(window.location.search).has("gift")) {
    openSharedGift();
}

// =====================================
// MANAGED ONLINE GIFTS
// =====================================

function renderManagedGifts() {
    const container = document.getElementById("managedGiftList");
    if (!container) return;

    const managedGifts = JSON.parse(
        localStorage.getItem("managedChristmasGifts") || "[]"
    );

    container.innerHTML = "";

    if (managedGifts.length === 0) {
        container.textContent = "You haven't created any online gifts yet. 🎁";
        return;
    }

    managedGifts.forEach(function (gift) {
        const card = document.createElement("div");
        card.className = "managed-gift-card";

        const name = document.createElement("p");
        name.textContent = `Gift for ${gift.recipientName}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-gift-btn";
        deleteButton.textContent = "Delete Gift 🗑️";

        deleteButton.addEventListener("click", function () {
            deleteManagedGift(gift.shareToken);
        });

        card.appendChild(name);
        card.appendChild(deleteButton);
        container.appendChild(card);
    });
}

renderManagedGifts();

// =====================================
// DELETE MANAGED ONLINE GIFT
// =====================================

async function deleteManagedGift(shareToken) {
    const confirmed = confirm(
        "Are you sure you want to permanently delete this Christmas gift? 🎁"
    );

    if (!confirmed) return;

    try {
        const managedGifts = JSON.parse(
            localStorage.getItem("managedChristmasGifts") || "[]"
        );

        const gift = managedGifts.find(function (item) {
            return item.shareToken === shareToken;
        });

        if (!gift) {
            alert("Management key not found. Unable to delete this gift.");
            return;
        }

        const manageTokenHash = await hashManageToken(gift.manageToken);

        const { data, error } = await supabaseClient.rpc(
            "delete_shared_gift",
            {
                p_token: shareToken,
                p_manage_token_hash: manageTokenHash
            }
        );

        if (error) throw error;

        if (!data) {
            alert("Unable to delete this gift. Please try again.");
            return;
        }

        const updatedGifts = managedGifts.filter(function (item) {
            return item.shareToken !== shareToken;
        });

        localStorage.setItem(
            "managedChristmasGifts",
            JSON.stringify(updatedGifts)
        );

        renderManagedGifts();
        alert("Your Christmas gift has been deleted successfully! 🎄");

    } catch (error) {
        console.error("Gift deletion error:", error);
        alert("Something went wrong while deleting the gift.");
    }
}

// =====================================
// WHATSAPP GIFT SHARING
// =====================================

function getCurrentGiftLink() {
    const params = new URLSearchParams(window.location.search);
    const existingToken = params.get("gift");

    if (existingToken) {
        return window.location.href;
    }

    return null;
}

document.getElementById("copyGiftLinkBtn")?.addEventListener(
    "click",
    async function () {
        const link = getCurrentGiftLink();

        if (!link) {
            alert("Open a shared gift first!");
            return;
        }

        try {
            await navigator.clipboard.writeText(link);
            alert("Gift link copied successfully! 🎁");
        } catch (error) {
            alert("Unable to copy the link. Please copy it manually.");
        }
    }
);

document.getElementById("shareWhatsAppBtn")?.addEventListener(
    "click",
    function () {
        const link = getCurrentGiftLink();

        if (!link) {
            alert("Open a shared gift first!");
            return;
        }

        const message =
            "🎄 Someone has created a special Christmas surprise for you! 💗\n\nOpen your gift here:\n" +
            link;

        const whatsappURL =
            "https://wa.me/?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    }
);